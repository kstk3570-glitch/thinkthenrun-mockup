import { ACESFilmicToneMapping, Color, Group, HalfFloatType, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer, AdditiveBlending, type Object3D } from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { Tuner } from '../lib/tuner'
import { loadAssets, type Assets } from './assets'
import { Sound } from './audio'
import { Crowd } from './crowd'
import { Effects } from './effects'
import { Squad, type Enemy, type Kind } from './enemies'
import { HAZARDS, Hazards, KINDS, type Hazard, type HazardKind } from './hazards'
import { dress } from './shading'
import { Router, along, lengthOf, type Point } from './route'
import { MOST, STOPS, type Stop } from './stops'
import { Traffic, type Car } from './traffic'
import { PLACES, World, at, type Spot } from './world'

export type Phase = 'ready' | 'play' | 'paused' | 'down' | 'end' | 'walk'
export type Result = { clock: string; score: number; accuracy: number; kills: number; total: number; cleared: number; gifts: number; stops: string[]; meters: number }
export type Trip = { meters: number; minutes: number }

/** 화면 위 표시를 바꾸는 창구. React 쪽에서 채웁니다. */
export type Hud = {
  phase: (phase: Phase, result?: Result) => void
  text: (key: 'clock' | 'score' | 'ammo' | 'reserve' | 'goal' | 'distance' | 'place' | 'placeNote' | 'prompt', value: string) => void
  say: (who: string, line: string) => void
  toast: (line: string) => void
  bar: (key: 'heat' | 'boss' | 'hold', ratio: number) => void
  flag: (key: 'thermal' | 'aim' | 'armed' | 'boss' | 'prompt' | 'place' | 'hurt' | 'brisk' | 'dash', on: boolean) => void
  hit: (critical: boolean, kill: boolean) => void
  hurtFrom: (angle: number) => void
  marker: (x: number, y: number, visible: boolean) => void
  map: (draw: (g: CanvasRenderingContext2D, size: number) => void) => void
}

type Stage = {
  kind: 'out' | 'walk' | 'power' | 'boss' | 'stop' | 'back' | 'home'
  goal: string
  target: Point
  from: Point
  /** 목표까지의 길. 작은 지도에 그리고 표지를 세웁니다. */
  path: Point[]
  /** 목표에 이만큼 가까워지면 끝 */
  reach: number
  /** 오래 눌러 작동 */
  use?: string
  spot?: Spot
  last?: boolean
  spawn: [Kind, number, number][]
  lines: [string, string][]
}

/** 총을 쓰지 않는 구간 */
const CALM = ['out', 'stop', 'back', 'home']

const GIFTS: [number, number, string][] = [[-244, -162, '하루가 잃어버린 장갑 한 짝'], [228, -158, '하루가 아끼는 팽이'], [57, 137, '하루가 그린 비행기 그림']]
const CRATES: [number, number][] = [[292, -150], [250, -176], [180, -160], [110, -144], [335, -32], [318, 60], [352, 150], [300, 250], [270, 8], [168, 30], [60, 62], [-90, 160], [-118, 232], [-190, 158], [-262, 120], [-330, -4], [-190, -84], [322, -170], [392, -150], [450, -140], [418, -262], [-151, -140], [-136, -86], [-88, -14], [-50, 30], [-30, 8], [60, 4], [128, -40], [40, -84], [-14, 66], [14, 128], [-12, 156]]
const DRUMS: [number, number][] = [[280, -182], [212, -164], [146, -150], [326, 20], [330, 96], [240, 14], [120, 46], [-104, 196], [-136, 268], [-210, 150], [-278, 100], [-176, -70], [312, -206], [452, -170], [-162, -152], [-167, -131], [-110, -48], [-82, 2], [10, -20], [90, -52], [66, -70], [8, 114], [26, 142], [-16, 142], [12, 160]]

const EYE = 1.62
const MAG = 30
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const damp = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt))

type Pickup = { kind: 'ammo' | 'heal' | 'gift'; object: Object3D; p: Vector3; name?: string; wait: number }
type Drum = { object: Object3D; p: Vector3; hp: number; circle: ReturnType<World['ground']['addCircle']> }

export type Pace = 'normal' | 'brisk' | 'dash'
/** 1초에 가는 미터. 괄호 안 뒤쪽은 하루와 함께일 때 */
const SPEED = { normal: [4.5, 3.8], brisk: [6, 5], run: [7, 6.6], dash: [9.5, 9] } as const

/** 그래픽 단계. ratio: 화면 배율, shade: 그림자를 몇 번에 한 번 새로 그리나, reach: 나무와 차가 보이는 거리(m), bloom: 빛 번짐 */
const LOOKS = {
  lite: [
    { ratio: 1.25, shade: 2, reach: 130, bloom: false },
    { ratio: 1, shade: 3, reach: 130, bloom: false },
    { ratio: 0.8, shade: 4, reach: 110, bloom: false },
    { ratio: 0.65, shade: 6, reach: 95, bloom: false }
  ],
  full: [
    { ratio: 1.5, shade: 1, reach: 190, bloom: true },
    { ratio: 1, shade: 1, reach: 190, bloom: true },
    { ratio: 1, shade: 1, reach: 190, bloom: false },
    { ratio: 0.75, shade: 1, reach: 160, bloom: false }
  ]
}

export class Game {
  phase: Phase = 'ready'
  readonly sound = new Sound()
  readonly input = { x: 0, y: 0, sprint: false, fire: false, aim: false, use: false }
  /** 켜 두는 걸음. 빠르게 걷기는 총을 쏘며 어느 쪽으로나, 빠르게 달리기는 앞으로만 */
  pace: Pace = 'normal'
  readonly p = new Vector3()
  yaw = 0
  pitch = 0
  private velocity = new Vector3()
  private heat = 100
  private sinceHurt = 9
  private stages: Stage[] = []
  private stage = 0
  private route: string[] = ['care']
  private router: Router
  private total = 0
  private meters = 0
  private goal: Point = [0, 0]
  private done = 0
  private clock = 0
  private time = 0
  private score = 0
  private shots = 0
  private hits = 0
  private kills = 0
  private cleared = 0
  private warned = -9
  private blocks: [HazardKind, number, number, number][] = []
  private gifts = new Set<string>()
  private ammo = MAG
  private reserve = 120
  private reloading = 0
  private cool = 0
  private recoil = 0
  private kick = 0
  private aimed = 0
  private bob = 0
  private lastStep = 0
  private rushing = false
  private sway = new Vector2()
  private thermal = false
  private thermalMix = 0
  private lowered = 0
  private hold = 0
  private shake = 0
  private lines: [string, string, number][] = []
  private lineWait = 0
  private frame = 0
  private passed = 0
  private last = 0
  private tuner: Tuner
  private beat = 0
  private ended = 0
  private boss: Enemy | null = null
  private bossLeft = 0
  private pickups: Pickup[] = []
  private drums: Drum[] = []
  private mapBase: HTMLCanvasElement
  private place = ''
  private companion: Object3D | null = null
  private trail: Vector3[] = []
  private view = new Group()
  private gun = new Group()
  private flash: Mesh<PlaneGeometry, MeshBasicMaterial>
  private flashLight = new PointLight('#ffb050', 0, 14, 1.6)
  private dot: Mesh<PlaneGeometry, MeshBasicMaterial>
  private magazine = new Vector3()
  private composer: EffectComposer | null = null
  private bloom: UnrealBloomPass | null = null
  private size = { w: 1, h: 1 }
  private people: Record<string, Object3D> = {}
  readonly squad: Squad
  readonly hazards: Hazards
  readonly traffic: Traffic
  readonly crowd: Crowd
  readonly camera = new PerspectiveCamera(72, 1, 0.02, 900)
  private effects: Effects

  static async create(canvas: HTMLCanvasElement, hud: Hud, lite: boolean, onProgress: (ratio: number) => void) {
    // 3D를 쓸 수 없는 기기라면 모델을 받기 전에 알려 줍니다.
    const renderer = new WebGLRenderer({ canvas, antialias: lite, powerPreference: 'high-performance' })
    try {
      const assets = await loadAssets(lite, onProgress)
      return new Game(renderer, assets, hud, lite)
    } catch (error) {
      renderer.dispose()
      throw error
    }
  }

  readonly world: World

  private constructor(private renderer: WebGLRenderer, private assets: Assets, private hud: Hud, private lite: boolean) {
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFShadowMap
    this.world = new World(assets, renderer, lite)
    const { scene } = this.world
    this.effects = new Effects(scene, this.world.glow, lite)
    this.squad = new Squad(assets, this.world, this.effects, this.sound)
    this.squad.onHurt = (damage, from) => this.hurt(damage, from)
    this.squad.onRam = (damage, dir) => {
      this.hurt(damage, dir)
      this.velocity.addScaledVector(dir, 14)
      this.shake = 1
    }

    this.hazards = new Hazards(assets, this.world)
    this.crowd = new Crowd(assets, this.world, lite)
    this.traffic = new Traffic(assets, this.world, lite ? 5 : 9)
    this.traffic.onHit = (car, speed) => {
      const dir = new Vector3(-Math.sin(car.yaw), 0, -Math.cos(car.yaw))
      this.hurt(18 + speed * 2, dir.clone().negate())
      this.velocity.addScaledVector(dir, 11)
      this.shake = 1
      this.hud.toast('고장 난 차에 부딪혔습니다')
    }
    this.traffic.onNear = (distance) => this.sound.honk(1 - distance / 34)
    this.traffic.onCrash = (car, p) => {
      const dir = new Vector3(-Math.sin(car.yaw), 0, -Math.cos(car.yaw))
      for (const item of this.hazards.near(p, 0.4)) if (!item.car) this.clear(item, 999, dir, false)
      this.wreck(car, 45, dir, false)
    }

    const rifle = dress(assets.models.rifle, { snow: 0, shadow: false })
    rifle.traverse((node) => {
      // 총은 벽 속에 파묻히지 않게 늘 앞에 그립니다.
      if (node instanceof Mesh) {
        node.renderOrder = 10
        node.castShadow = node.receiveShadow = false
        node.frustumCulled = false
      }
    })
    this.gun.add(rifle)
    this.flash = new Mesh(new PlaneGeometry(0.34, 0.34), new MeshBasicMaterial({ map: this.world.glow, color: new Color(6, 2.9, 0.9), transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false }))
    this.flash.position.set(0, 0.048, -0.72)
    this.flash.visible = false
    this.dot = new Mesh(new PlaneGeometry(0.0034, 0.0034), new MeshBasicMaterial({ map: this.world.glow, color: new Color(7, 0.5, 0.2), transparent: true, blending: AdditiveBlending, depthWrite: false, depthTest: false, fog: false }))
    this.dot.position.set(0, 0.1295, -0.061)
    this.dot.renderOrder = 12
    this.gun.add(this.flash, this.dot)
    this.view.add(this.gun)
    this.camera.add(this.view)
    this.camera.rotation.order = 'YXZ'
    scene.add(this.camera, this.flashLight)

    for (const name of ['haru', 'kidb', 'kidc']) {
      const person = assets.models.people.getObjectByName(name)!
      this.people[name] = person
      scene.add(person)
    }

    if (!lite) {
      const target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 })
      this.composer = new EffectComposer(renderer, target)
      this.composer.addPass(new RenderPass(scene, this.camera))
      this.bloom = new UnrealBloomPass(new Vector2(4, 4), 0.42, 0.55, 1)
      this.composer.addPass(this.bloom)
      this.composer.addPass(new OutputPass())
    }

    this.tuner = new Tuner('boramae', LOOKS[lite ? 'lite' : 'full'].length, lite, this.adapt)
    this.adapt(this.tuner.level)
    // 휴대폰은 그림자를 render()에서 몇 번에 한 번만 새로 그립니다.
    renderer.shadowMap.autoUpdate = !lite

    const { map } = assets
    const road = this.world.onRoad
    this.router = new Router(this.world.ground, map.x0, map.y0, map.size, (x, n) => this.world.onPath(x, -n) || road(x, -n))

    // 작은 지도의 바탕
    const { mask, maskSize } = this.world
    this.mapBase = document.createElement('canvas')
    const m = (this.mapBase.width = this.mapBase.height = 1300)
    const g = this.mapBase.getContext('2d')!
    const image = g.createImageData(m, m)
    const step = maskSize / m
    for (let y = 0; y < m; y++)
      for (let x = 0; x < m; x++) {
        const k = (Math.floor(y * step) * maskSize + Math.floor(x * step)) * 4
        const wx = assets.map.x0 + ((x + 0.5) / m) * assets.map.size
        const wn = assets.map.y0 + assets.map.size - ((y + 0.5) / m) * assets.map.size
        const color = mask[k + 2] > 110 ? [52, 108, 138] : this.world.ground.wall(wx, -wn) ? [22, 23, 31] : road(wx, -wn) ? [128, 132, 146] : mask[k] > 110 ? [196, 198, 210] : mask[k + 1] > 50 ? [104, 88, 92] : [74, 78, 94]
        image.data.set([...color, 255], (y * m + x) * 4)
      }
    g.putImageData(image, 0, 0)

    this.reset()
    document.addEventListener('visibilitychange', this.onHide)
    void renderer.compileAsync(scene, this.camera).catch(() => {})
    this.frame = requestAnimationFrame(this.tick)
  }

  private onHide = () => {
    if (document.hidden) this.pause()
  }

  resize(w: number, h: number) {
    if (!w || !h) return
    this.size = { w, h }
    this.beat = -1
    this.camera.aspect = w / h
    this.renderer.setSize(w, h, false)
    this.composer?.setPixelRatio(this.renderer.getPixelRatio())
    this.composer?.setSize(w, h)
  }

  // ---- 진행

  /** 아파트에서 고른 곳들을 차례로 들렀다 돌아오는 길을 구간으로 나눕니다. */
  private plan() {
    const { world } = this
    const flat = (v: Vector3): Point => [v.x, -v.z]
    const door = flat(world.homeAt(11.1, 20.7))
    const inside = flat(world.homeAt(0, 2.4))
    const front = world.homeFront
    const turns: Point[] = [door, flat(world.homeAt(0, 20.6)), inside, front]
    const hall: Point[] = [door]
    for (let d = 2; d < lengthOf(turns); d += 2) hall.push(along(turns, d).p)
    hall.push(front)
    const spots = this.route.map((id) => world.spots.find((spot) => spot.stop.id === id)!)
    const stages: Stage[] = [
      { kind: 'out', goal: '1층 복도를 지나 밖으로', target: front, from: door, path: hall, reach: 2.6, spawn: [], lines: [['나', `하루가 ${spots[spots.length - 1].stop.name}에서 기다린다. 가자.`]] }
    ]
    const near = ([x, n]: Point, [a, b]: readonly [number, number], r: number) => Math.hypot(x - a, n - b) < r
    const quiet = (p: Point) => near(p, front, 34) || spots.some((spot) => near(p, spot.front, 20))
    const events = [
      { kind: 'power' as const, at: this.router.find(front, [...PLACES.power] as Point).slice(-1)[0], range: 62, used: false },
      { kind: 'boss' as const, at: [...PLACES.lawn] as Point, range: 125, used: false }
    ]
    let bots = 0
    const blocks: typeof this.blocks = (this.blocks = [])
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) % 10000) / 10000
    const event = (): Point => events[0].at
    const leg = (from: Point, to: Point, goal: string, end: Partial<Stage>, lines: [string, string][], calm = false) => {
      const path = this.router.find(from, to)
      const length = lengthOf(path)
      const parts = Math.max(1, Math.round(length / 92))
      let start = from
      for (let i = 0; i < parts; i++) {
        const [d0, d1] = [(length * i) / parts, (length * (i + 1)) / parts]
        const last = i === parts - 1
        const piece = [start]
        for (let d = d0 + 4; d < d1; d += 4) piece.push(along(path, d).p)
        const target = last ? to : along(path, d1).p
        piece.push(target)
        const spawn: Stage['spawn'] = []
        if (!calm) {
          const want = Math.min(5, Math.max(2, Math.round((d1 - d0) / 20)))
          for (let j = 0; j < want && bots < 34; j++) {
            const { p, dir } = along(path, d0 + (d1 - d0) * (0.38 + (0.6 * (j + 0.5)) / want))
            const side = (rnd() < 0.5 ? -1 : 1) * (1.5 + rnd() * 5)
            const at: Point = [p[0] - dir[1] * side, p[1] + dir[0] * side]
            if (quiet(at) || near(at, start, 20)) continue
            spawn.push([(j + i) % 3 === 2 ? 'drone' : 'bot', ...at])
            bots++
          }
        }
        if (!calm) {
          // 길을 가로막는 장애물 한두 줄. 쏘아서 치우거나 돌아갑니다.
          for (let d = d0 + 24 + rnd() * 8; d < d1 - 9; d += 40 + rnd() * 12) {
            const { p, dir } = along(path, d)
            if (quiet(p) || near(p, event(), 9)) continue
            const turn = Math.atan2(-dir[0], dir[1])
            for (let side = -3.4 - rnd(); side < 3.2; ) {
              const kind = KINDS[Math.floor(rnd() * KINDS.length)]
              const { wide } = HAZARDS[kind]
              side += wide
              const slip = (rnd() - 0.5) * 0.9
              blocks.push([kind, p[0] + dir[1] * side + dir[0] * slip, p[1] - dir[0] * side + dir[1] * slip, turn + (rnd() - 0.5) * 0.3])
              side += wide + 0.15 + rnd() * 0.7
            }
          }
        }
        stages.push({ kind: calm ? 'back' : 'walk', goal, target, from: start, path: piece, reach: 7, spawn, lines: i ? [] : lines, ...(last ? end : {}) })
        start = target
      }
    }
    let here = front
    spots.forEach((spot, i) => {
      const { stop } = spot
      const last = i === spots.length - 1
      const path = this.router.find(here, spot.front)
      const found = events
        .filter((event) => !event.used)
        .map((event) => ({ event, k: path.reduce((best, p, j) => (Math.hypot(p[0] - event.at[0], p[1] - event.at[1]) < Math.hypot(path[best][0] - event.at[0], path[best][1] - event.at[1]) ? j : best), 0) }))
        .filter(({ event, k }) => near(path[k], event.at, event.range))
        .sort((a, b) => a.k - b.k)
      const opening: [string, string][] = i ? [] : [[stop.who[1], '하루는 잘 있어요. 동네 제설 로봇들이 고장 났다니 조심히 오세요.'], ['나', '길을 막은 건 쏘아서 치우면 돼요. 빨간 불이 깜박이는 무인차도 조심하고요.']]
      for (const { event } of found) {
        event.used = true
        if (event.kind === 'power') {
          leg(here, event.at, '정전된 길을 지나 배전함 켜기', { kind: 'power', reach: 3, use: '전기 켜기' }, [...opening.splice(0), ['나', '여기부터 불이 다 나갔네. 열화상 안경을 쓰면 로봇이 보일 거야.']])
          here = event.at
        } else {
          const way = this.router.find(here, event.at)
          const length = lengthOf(way)
          const edge = along(way, Math.max(0, length - 46)).p
          if (length > 70) {
            leg(here, edge, '잔디광장으로', {}, opening.splice(0))
            here = edge
          }
          stages.push({
            kind: 'boss', goal: '폭주한 제설차 멈추기', target: event.at, from: here, path: [here, event.at], reach: 0,
            spawn: [['plow', 62, -30], ['bot', 20, -12], ['bot', 84, -60]],
            lines: [...opening.splice(0), ['나', '제설차까지 고장 났네. 눈 더미 뒤로 피하고, 주황색 경광등이나 뒤쪽 송풍기를 노리자.']]
          })
          here = event.at
        }
      }
      leg(here, spot.front, `${stop.name}까지`, { kind: 'stop', reach: 3, use: last ? '하루 만나기' : `${stop.item} 받기`, spot, last }, opening)
      here = spot.front
    })
    leg(here, front, '하루와 함께 집으로', { reach: 2.5 }, [], true)
    const back = [...hall].reverse()
    stages.push({ kind: 'home', goal: '1층 안쪽 집 문 앞으로', target: door, from: front, path: back, reach: 1.9, use: '문 열기', spawn: [], lines: [['하루', '우리 집이다! 내가 먼저 벨 누를래.']] })
    this.stages = stages
    this.total = stages.reduce((n, stage) => n + stage.spawn.length, 0)
    this.meters = stages.reduce((n, stage) => n + lengthOf(stage.path), 0)
    this.world.setPower(!events[0].used)
  }

  /** 고른 차례대로 걸을 때의 길이 */
  trip(route: string[]): Trip {
    this.route = route
    this.plan()
    const { meters } = this
    return { meters: Math.round(meters / 10) * 10, minutes: Math.max(2, Math.round(meters / 170 + this.total * 0.05 + route.length * 0.3)) }
  }

  choose(route: string[]) {
    this.route = route.slice(0, MOST)
    this.reset()
  }

  /** 들를 곳을 고르는 화면의 지도. 북쪽이 위입니다. 길은 trip()이 짜 둔 것을 그립니다. */
  overview(canvas: HTMLCanvasElement, route: string[]) {
    const g = canvas.getContext('2d')!
    const { x0, y0, size } = this.assets.map
    const w = canvas.width
    const k = w / size
    const put = ([x, n]: Point): Point => [(x - x0) * k, (y0 + size - n) * k]
    g.clearRect(0, 0, w, w)
    g.drawImage(this.mapBase, 0, 0, w, w)
    g.lineWidth = w / 110
    g.lineJoin = 'round'
    g.strokeStyle = '#ffc21a'
    for (const stage of route.length ? this.stages : []) {
      g.beginPath()
      stage.path.forEach((p, i) => (i ? g.lineTo(...put(p)) : g.moveTo(...put(p))))
      g.stroke()
    }
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    const dot = (p: Point, r: number, fill: string, label = '', ink = '#15161c') => {
      const [x, y] = put(p)
      g.fillStyle = fill
      g.strokeStyle = '#15161c'
      g.lineWidth = w / 260
      g.beginPath()
      g.arc(x, y, r, 0, 7)
      g.fill()
      g.stroke()
      if (!label) return
      g.fillStyle = ink
      g.font = `800 ${r * 1.15}px "Gothic A1", sans-serif`
      g.fillText(label, x, y + r * 0.08)
    }
    for (const spot of this.world.spots) if (!route.includes(spot.stop.id)) dot(spot.front, w / 95, '#ffffff')
    dot(this.world.homeFront, w / 36, '#f2308b', '집', '#ffffff')
    route.forEach((id, i) => dot(this.world.spots.find((spot) => spot.stop.id === id)!.front, w / 36, '#ffc21a', String(i + 1)))
  }

  /** 지도에서 누른 곳과 가장 가까운 들를 곳 */
  pick(u: number, v: number): Stop | null {
    const { x0, y0, size } = this.assets.map
    const x = x0 + u * size
    const n = y0 + size - v * size
    const near = this.world.spots.map((spot) => ({ spot, d: Math.hypot(spot.front[0] - x, spot.front[1] - n) })).sort((a, b) => a.d - b.d)[0]
    return near.d < 45 ? near.spot.stop : null
  }

  private reset() {
    this.score = this.shots = this.hits = this.kills = this.cleared = this.clock = this.done = 0
    this.gifts.clear()
    this.ended = 0
    this.companion = null
    this.world.doorOpen = 0
    this.plan()
    this.seat()
    this.hazards.reset()
    this.layItems()
    for (const block of this.blocks) this.hazards.put(...block)
    this.enter(0)
    const start = at(...this.world.homeFront)
    this.crowd.reset(start)
    this.traffic.reset(start)
    this.hud.text('score', '0')
  }

  /** 하루는 마지막으로 들를 곳에서 기다리고, 다른 아이들은 돌봄교실 앞에 있습니다. */
  private seat() {
    const spots: [string, number, number, number][] = [['kidb', -1.15, 194.4, Math.PI - 0.15], ['kidc', 2.1, 194.45, Math.PI + 0.25]]
    for (const [name, x, n, turn] of spots) {
      this.people[name].position.copy(at(x, n, 0.16))
      this.people[name].rotation.set(0, turn, 0)
    }
    const spot = this.world.spots.find((s) => s.stop.id === this.route[this.route.length - 1])!
    const { haru } = this.people
    if (spot.stop.kind === 'school') haru.position.copy(at(-0.1, 194.05, 0.16))
    else haru.position.copy(spot.p)
    haru.rotation.set(0, spot.turn, 0)
  }

  private layItems() {
    for (const item of this.pickups) item.object.removeFromParent()
    for (const drum of this.drums) {
      drum.object.removeFromParent()
      this.world.ground.removeCircle(drum.circle)
    }
    this.pickups = []
    this.drums = []
    const open = (x: number, n: number, r: number) => this.world.open(x, n, r)
    CRATES.forEach(([x, n], i) => this.drop(i % 3 === 2 ? 'heal' : 'ammo', ...open(x, n, 0.5)))
    for (const [x, n, name] of GIFTS) this.drop('gift', ...open(x, n, 0.5), name)
    for (const spot of DRUMS) {
      const [x, n] = open(...spot, 0.6)
      const object = this.world.prop('drum')
      object.position.copy(at(x, n))
      this.world.scene.add(object)
      this.drums.push({ object, p: at(x, n, 0.5), hp: 40, circle: this.world.ground.addCircle(x, -n, 0.3, 0.9) })
    }
  }

  private drop(kind: Pickup['kind'], x: number, n: number, name?: string) {
    const object = this.world.prop('crate')
    object.position.copy(at(x, n))
    object.rotation.y = x * 3
    if (kind !== 'ammo') {
      object.scale.setScalar(kind === 'gift' ? 0.55 : 0.75)
      object.traverse((node) => {
        if (!(node instanceof Mesh)) return
        const material = (node.material as MeshStandardMaterial).clone()
        if (material.name === 'crate') material.color.set(kind === 'gift' ? '#f2308b' : '#c8342a')
        if (material.name === 'cratelight') material.emissive.set(kind === 'gift' ? '#ff5cab' : '#ff3d2e')
        node.material = material
      })
      dress(object, { snow: 0.4, heat: kind === 'gift' ? 0.5 : 0.3 })
    }
    this.world.scene.add(object)
    this.pickups.push({ kind, object, p: at(x, n), name, wait: 0 })
  }

  private enter(index: number, again = false) {
    this.stage = index
    const stage = this.stages[index]
    // 지나친 로봇이 가까이 있으면 계속 따라옵니다.
    if (again || index === 0 || (CALM.includes(stage.kind) && stage.kind !== 'stop') || stage.kind === 'boss') this.squad.clear()
    else this.squad.leave(this.p, 60)
    if (!again) this.bossLeft = Infinity
    this.boss = null
    if (again || index === 0) {
      const [x, n] = stage.from
      this.p.copy(at(x, n, EYE))
      const [tx, tn] = along(stage.path, 6).p
      this.yaw = Math.atan2(-(tx - x), tn - n)
      this.pitch = 0
      this.velocity.set(0, 0, 0)
      this.heat = 100
      this.ammo = MAG
      this.reserve = Math.max(this.reserve, 120)
      this.reloading = 0
      if (index === 0) {
        this.reserve = 120
        this.lowered = 1
      }
    }
    for (const [kind, x, n] of stage.spawn) {
      const enemy = this.squad.spawn(kind, x, n, kind === 'plow')
      if (kind === 'plow') {
        this.boss = enemy
        // 다시 도전하면 앞서 준 피해의 대부분이 남아 있습니다.
        if (again) enemy.hp = Math.min(enemy.max, this.bossLeft + enemy.max * 0.06)
      }
    }
    this.hud.flag('boss', !!this.boss)
    this.hud.bar('boss', this.boss ? this.boss.hp / this.boss.max : 1)
    this.hud.text('goal', stage.goal)
    this.goal = stage.target
    if (!again && stage.lines.length) {
      this.lines = stage.lines.map(([who, line]) => [who, line, 2.2 + line.length * 0.07])
      this.lineWait = index === 0 ? 1 : 0.3
    }
    this.showAmmo()
  }

  private next() {
    const stage = this.stages[this.stage]
    if (stage.kind === 'power') {
      this.world.setPower(true)
      this.sound.power()
    }
    if (stage.kind === 'home') return this.finish()
    this.enter(this.stage + 1)
    if (stage.kind !== 'stop') return
    const { stop } = stage.spot!
    this.done++
    this.sound.pickup()
    if (!stage.last) {
      this.hud.toast(`${stop.item} 챙김 (${this.done}/${this.route.length})`)
      this.lines = [[stop.who[1], stop.say, 2.2 + stop.say.length * 0.07]]
    } else {
      // 여기부터 집까지는 총과 로봇 없이 하루와 걷습니다.
      this.squad.clear()
      this.hazards.clearRoad()
      this.traffic.settle()
      this.world.setPower(true)
      this.companion = this.people.haru
      this.trail = []
      this.thermal = false
      this.hud.flag('thermal', false)
      this.hud.toast('하루를 만났습니다')
      this.lines = [[stop.who[1], stop.meet, 2.2 + stop.meet.length * 0.07], ['하루', '나 진짜 오래 기다렸어! 눈 엄청 많이 왔지?', 4], ['나', '로봇도 다 멈췄어. 이제 천천히 집에 가자.', 3.6]]
    }
    this.lineWait = 0.2
  }

  private finish() {
    this.ended = 0.001
    this.setPhase('end', this.result())
    this.sound.bell()
    this.hud.flag('thermal', (this.thermal = false))
    this.release?.()
  }

  private result(): Result {
    return { clock: this.clockText(), score: this.score, accuracy: this.shots ? Math.round((this.hits / this.shots) * 100) : 0, kills: this.kills, total: this.total, cleared: this.cleared, gifts: this.gifts.size, stops: this.route.map((id) => STOPS.find((stop) => stop.id === id)!.name), meters: Math.round(this.meters / 10) * 10 }
  }

  private strolling = false

  /** 마우스 잠금을 풀 때 부르는 함수 */
  release: (() => void) | null = null

  private setPhase(phase: Phase, result?: Result) {
    this.phase = phase
    this.hud.phase(phase, result)
  }

  start() {
    this.sound.start()
    if (this.phase === 'down') this.enter(this.stage, true)
    this.setPhase(this.strolling ? 'walk' : 'play')
  }

  restart() {
    this.sound.start()
    this.effects.clear()
    this.thermal = false
    this.hud.flag('thermal', false)
    this.strolling = false
    this.reset()
    this.setPhase('play')
  }

  /** 들를 곳을 다시 고르는 화면으로 */
  again() {
    this.effects.clear()
    this.thermal = this.strolling = false
    this.hud.flag('thermal', false)
    this.reset()
    this.setPhase('ready')
  }

  /** 총과 로봇 없이 하루와 동네를 걷습니다. */
  walk() {
    this.sound.start()
    this.squad.clear()
    this.hazards.clearRoad()
    this.traffic.settle()
    this.effects.clear()
    this.world.setPower(true)
    for (const item of this.pickups) item.object.visible = false
    this.companion = this.people.haru
    this.ended = 0
    this.strolling = true
    this.world.doorOpen = 0
    const [hx, hn] = this.world.homeFront
    this.p.copy(at(hx, hn, EYE))
    this.yaw = this.world.home.rotation.y + Math.PI
    this.pitch = 0
    this.trail = []
    this.companion.position.copy(this.world.homeAt(1.1, -3.6))
    this.lines = [['하루', '조금만 더 놀다 들어가요. 비행기 보러 갈래!', 4], ['나', '그래, 천천히 걸어가자.', 3]]
    this.lineWait = 0.8
    this.hud.text('goal', '하루와 함께 동네 산책')
    this.setPhase('walk')
  }

  pause() {
    if (this.phase !== 'play' && this.phase !== 'walk') return
    this.input.fire = this.input.sprint = this.input.use = false
    this.input.x = this.input.y = 0
    this.sound.pause()
    this.setPhase('paused')
  }

  /** 같은 걸음을 다시 고르면 보통 걸음으로 돌아갑니다. */
  togglePace(pace: Pace) {
    this.pace = this.pace === pace ? 'normal' : pace
    this.hud.flag('brisk', this.pace === 'brisk')
    this.hud.flag('dash', this.pace === 'dash')
  }

  get active() {
    return this.phase === 'play' || this.phase === 'walk'
  }

  // ---- 조작

  look(dx: number, dy: number) {
    const k = 1 - this.aimed * 0.45
    this.yaw -= dx * k
    this.pitch = clamp(this.pitch - dy * k, -1.35, 1.35)
    this.sway.x = clamp(this.sway.x + dx * 0.35, -0.05, 0.05)
    this.sway.y = clamp(this.sway.y + dy * 0.35, -0.05, 0.05)
  }

  jump() {
    if (this.active && this.p.y <= EYE + 0.01) this.velocity.y = 4.6
  }

  reload() {
    if (this.phase !== 'play' || this.reloading > 0 || this.ammo === MAG || this.reserve < 1 || this.lowered > 0.3) return
    this.reloading = 1.5
    this.sound.reload()
  }

  toggleThermal() {
    if (!this.active) return
    this.thermal = !this.thermal
    this.sound.thermal(this.thermal)
    this.hud.flag('thermal', this.thermal)
  }

  // ---- 전투

  private showAmmo() {
    this.hud.text('ammo', String(this.ammo))
    this.hud.text('reserve', String(Math.floor(this.reserve)))
  }

  private addScore(n: number) {
    this.score += n
    this.hud.text('score', this.score.toLocaleString('ko-KR'))
  }

  private shoot() {
    if (!this.ammo) {
      if (this.reserve >= 1) this.reload()
      else this.sound.empty()
      this.cool = 0.25
      return
    }
    const aim = new Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion)
    const person = this.crowd.hit(this.p, aim, 90)
    if (person < this.world.ground.ray(this.p, aim, 90) + 0.4) {
      // 사람이 겨냥되면 방아쇠가 잠깁니다.
      this.cool = 0.2
      if (this.time - this.warned > 1.6) {
        this.warned = this.time
        this.sound.deny()
        this.hud.toast('사람이 있어 쏘지 않습니다')
      }
      return
    }
    this.ammo--
    this.shots++
    this.cool = 0.092
    this.crowd.startle(this.p, 24)
    this.sound.shot()
    const moving = Math.hypot(this.velocity.x, this.velocity.z) / 6
    const spread = (0.004 + moving * 0.014 + this.recoil * 0.012) * (1 - this.aimed * 0.82)
    const dir = new Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion)
    const right = new Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion)
    const up = new Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion)
    if (this.assist) {
      // 터치 조작에서는 조준점 가까이의 로봇 쪽으로 조금 당깁니다.
      let best = 0.994
      for (const enemy of this.squad.enemies) {
        const to = enemy.center.sub(this.p)
        const d = to.length()
        to.divideScalar(d)
        const dot = to.dot(dir)
        if (d < 50 && dot > best) {
          best = dot
          dir.copy(to)
        }
      }
    }
    dir.addScaledVector(right, (Math.random() - 0.5) * spread * 2).addScaledVector(up, (Math.random() - 0.5) * spread * 2).normalize()
    this.recoil = Math.min(1, this.recoil + 0.16)
    this.kick = 1
    this.pitch = clamp(this.pitch + (0.0052 + Math.random() * 0.003) * (1 - this.aimed * 0.35), -1.35, 1.35)
    this.yaw += (Math.random() - 0.5) * 0.006

    const from = this.p.clone()
    const wall = this.world.ground.ray(from, dir, 140)
    let t = wall
    let target: Enemy | null = null
    let critical = false
    for (const enemy of this.squad.enemies) {
      const hit = enemy.hit(from, dir, t)
      if (hit) [t, target, critical] = [hit.t, enemy, hit.critical]
    }
    let drum: Drum | null = null
    for (const item of this.drums) {
      const o = item.p.clone().sub(from)
      const a = o.dot(dir)
      if (a > 0 && a < t + 0.5 && o.lengthSq() - a * a < 0.15) [t, target, drum] = [a - 0.3, null, item]
    }
    let car: Car | null = null
    let block: Hazard | null = null
    const ride = this.traffic.hit(from, dir, t)
    if (ride) [t, target, drum, car] = [ride.t, null, null, ride.car]
    const thing = this.hazards.hit(from, dir, t + (target || drum || car ? 0 : 0.7))
    if (thing) [t, target, drum, car, block] = [thing.t, null, null, null, thing.item]
    // 흩어진 총알이 사람 쪽으로 가면 그 앞에서 사라집니다.
    if (this.crowd.hit(from, dir, t) < t) [t, target, drum, car, block] = [0.5, null, null, null, null]
    const end = from.clone().addScaledVector(dir, t)
    const muzzle = new Vector3()
    this.flash.getWorldPosition(muzzle)
    this.effects.tracer(muzzle, end)
    this.flash.visible = true
    this.flash.rotation.z = Math.random() * 6
    this.flash.scale.setScalar(0.7 + Math.random() * 0.7)
    this.flashLight.position.copy(muzzle)
    this.flashLight.intensity = 30
    if (target) {
      this.hits++
      this.effects.sparks(end, critical ? 14 : 7)
      this.sound.hit(critical)
      this.strike(target, critical ? 52 : 21, dir, critical)
    } else if (drum) {
      this.hits++
      this.effects.sparks(end, 10)
      this.hurtDrum(drum, 21)
    } else if (car) {
      this.hits++
      this.effects.sparks(end, 9)
      this.sound.hit(false)
      this.wreck(car, 21, dir, true)
    } else if (block) {
      this.hits++
      if (block.soft) this.effects.snow(end, 7)
      else this.effects.sparks(end, 7, 4)
      this.sound.hit(false)
      this.clear(block, 21, dir, true)
    } else if (t < 139 && t > 0.6) {
      if (end.y < 0.3) this.effects.snow(end.setY(0.05), 6)
      else {
        this.effects.sparks(end, 4, 3)
        this.effects.snow(end, 3)
      }
    }
    this.showAmmo()
    if (!this.ammo) setTimeout(() => this.reload(), 180)
  }

  private strike(enemy: Enemy, damage: number, dir: Vector3, critical: boolean) {
    const dead = enemy.damage(damage, dir)
    this.hud.hit(critical, dead)
    for (const mate of this.squad.enemies) if (!mate.awake && mate.p.distanceTo(enemy.p) < 16) mate.awake = true
    if (enemy === this.boss) {
      this.bossLeft = enemy.hp
      this.hud.bar('boss', Math.max(0, enemy.hp / enemy.max))
    }
    if (!dead) return
    this.kills++
    this.addScore(enemy.score + (critical ? 50 : 0))
    const near = clamp(1 - enemy.p.distanceTo(this.p) / 60, 0.12, 1)
    this.sound.explode(enemy === this.boss ? 1 : near * 0.55)
    this.squad.kill(enemy)
    if (enemy === this.boss) {
      this.boss = null
      this.shake = 1
      this.hud.flag('boss', false)
      this.hud.toast('제설차를 멈췄습니다')
      for (const mate of [...this.squad.enemies]) this.strike(mate, 999, dir, false)
    } else if (enemy.kind === 'bot' && Math.random() < 0.3) this.drop('ammo', enemy.p.x, -enemy.p.z)
  }

  private hurtDrum(drum: Drum, damage: number) {
    drum.hp -= damage
    if (drum.hp > 0 || !this.drums.includes(drum)) return
    this.drums = this.drums.filter((d) => d !== drum)
    drum.object.removeFromParent()
    this.world.ground.removeCircle(drum.circle)
    this.blast(drum.p, 1.25)
  }

  /** 터지면서 가까운 로봇과 장애물을 함께 부숩니다. 행인은 놀라기만 합니다. */
  private blast(p: Vector3, scale: number) {
    this.effects.explosion(p, scale)
    this.crowd.startle(p, 34)
    const d = p.distanceTo(this.p)
    this.sound.explode(clamp(1.1 - d / 60, 0.15, 1))
    this.shake = Math.max(this.shake, clamp(1 - d / 22, 0, 1))
    for (const enemy of [...this.squad.enemies]) {
      const e = enemy.center.distanceTo(p)
      if (e < 7.5) this.strike(enemy, enemy.kind === 'plow' ? 160 : 150 * (1 - e / 10), enemy.center.sub(p).normalize(), false)
    }
    if (d < 6) this.hurt(45 * (1 - d / 7), this.p.clone().sub(p))
    for (const other of [...this.drums]) if (other.p.distanceTo(p) < 6) setTimeout(() => this.hurtDrum(other, 99), 160)
    for (const item of this.hazards.near(p, 3.4)) setTimeout(() => this.clear(item, 110, item.p.clone().sub(p).setY(0).normalize(), true), 90)
    for (const car of this.traffic.cars) if (car.p.distanceTo(p) < 6) setTimeout(() => this.wreck(car, 90, car.p.clone().sub(p).setY(0).normalize(), true), 180)
  }

  /** 장애물을 깎고, 다 깎이면 없앱니다. */
  private clear(item: Hazard, damage: number, dir: Vector3, mine: boolean) {
    if (!this.hazards.damage(item, damage, dir)) return
    const near = clamp(1 - item.p.distanceTo(this.p) / 55, 0.1, 1)
    if (item.car) this.blast(item.p.clone().setY(0.8), 1.5)
    else {
      this.sound.smash(near, item.soft)
      for (const circle of item.circles) this.effects.snow(new Vector3(circle.x, item.h * 0.5, circle.z), item.soft ? 9 : 4, 4)
    }
    if (mine) this.count(item.name, item.score)
  }

  private wreck(car: Car, damage: number, dir: Vector3, mine: boolean) {
    if (car.hp <= 0) return
    car.hp -= damage
    car.jolt = 1
    if (car.hp > 0) return
    this.traffic.remove(car)
    const spots = [-1, 0, 1].map((k) => ({ x: car.p.x + Math.sin(car.yaw) * k * 1.5, z: car.p.z + Math.cos(car.yaw) * k * 1.5, r: 0.9 }))
    this.hazards.burst(car.p, car.half.y, spots, [car.tint, '#22242a', '#8a8f98', '#b9d2dd'], 28, dir)
    this.blast(car.p.clone().setY(0.8), 1.5)
    if (mine) this.count(car.name, car.score)
  }

  private count(name: string, score: number) {
    this.cleared++
    this.addScore(score)
    this.hud.hit(false, true)
    this.hud.toast(`${name} 치움 +${score}`)
  }

  private hurt(damage: number, dir: Vector3) {
    if (this.phase !== 'play') return
    this.heat -= damage
    this.sinceHurt = 0
    this.shake = Math.max(this.shake, 0.35)
    this.sound.hurt()
    this.hud.hurtFrom(Math.atan2(-dir.x, dir.z) + this.yaw)
    if (this.heat > 0) return
    this.heat = 0
    this.release?.()
    this.setPhase('down')
  }

  // ---- 매 프레임

  /** 터치 조작이면 조준을 돕습니다. */
  assist = false

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick)
    if (this.tuner.skip(now)) return
    // 멈췄거나 들를 곳을 고르는 동안은 메뉴가 화면을 덮으므로 가끔만 그립니다.
    if ((this.phase === 'paused' || this.phase === 'ready') && ++this.beat % 15) return
    const elapsed = this.last ? (now - this.last) / 1000 : 0
    this.last = now
    if (this.active) this.tuner.note(elapsed)
    else this.tuner.rest()
    this.step(Math.min(elapsed, 0.05))
    this.render()
  }

  /** 그래픽 단계(LOOKS)를 적용합니다. */
  private adapt = (level: number) => {
    const look = LOOKS[this.lite ? 'lite' : 'full'][level]
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, look.ratio))
    this.shade = look.shade
    this.world.reach = look.reach
    if (!look.bloom) {
      this.composer?.dispose()
      this.composer = null
    }
    this.resize(this.size.w, this.size.h)
  }
  private shade = 1

  step(dt: number) {
    if (this.phase === 'paused' || this.phase === 'down') return
    this.time += dt
    this.passed = dt
    if (this.phase === 'play') this.clock += dt
    if (this.active) this.move(dt)
    if (this.phase === 'play') {
      this.fight(dt)
      this.squad.update(dt, this.p, true)
      if (this.phase === 'play') this.progress(dt)
    }
    if (this.companion && this.active) this.stroll(dt)
    this.hazards.update(dt, this.p)
    if (this.active || this.ended) {
      const eye = this.p
      const feet = this.crowd.walkers.map((w) => w.p)
      if (this.companion) feet.push(this.companion.position)
      this.crowd.update(dt, eye)
      this.traffic.update(dt, eye, feet, [...this.hazards.items.flatMap((item) => item.circles.map((c) => new Vector3(c.x, 0, c.z))), ...this.squad.enemies.map((enemy) => enemy.p)])
    }
    this.talk(dt)
    this.pose(dt)
    for (const fire of this.world.fires) {
      if (fire.distanceTo(this.p) > 45) continue
      if (Math.random() < dt * 16) this.effects.flame(fire)
      if (Math.random() < dt * 1.3) this.effects.smoke(fire.clone().setY(1.5), 0.5)
    }
    const wave = Math.sin(this.time * 7) * 0.35
    const haru = this.people.haru.getObjectByName('haru_arm_r')
    if (haru) haru.rotation.set(0, 0, !this.companion || this.ended ? 2.5 + wave : 0)
  }

  private move(dt: number) {
    const { input } = this
    const length = Math.hypot(input.x, input.y)
    const k = length > 1 ? 1 / length : 1
    const dash = this.pace === 'dash' && !input.aim
    const sprint = (input.sprint || dash) && input.y > 0.4 && !input.fire && this.aimed < 0.3
    this.rushing = sprint
    const gait = sprint ? (dash ? 'dash' : 'run') : this.pace === 'brisk' ? 'brisk' : 'normal'
    const full = SPEED[gait][this.companion ? 1 : 0]
    // 조준하면 어느 걸음이든 같은 속도로 느려집니다.
    const speed = sprint || this.companion ? full : full + (2.6 - full) * this.aimed
    const s = Math.sin(this.yaw)
    const c = Math.cos(this.yaw)
    const wx = (input.x * c - input.y * s) * k * speed
    const wz = (-input.x * s - input.y * c) * k * speed
    this.velocity.x = damp(this.velocity.x, wx, 11, dt)
    this.velocity.z = damp(this.velocity.z, wz, 11, dt)
    const before = this.p.clone()
    const feet = new Vector3(this.p.x, this.p.y - EYE, this.p.z)
    this.world.ground.move(feet, this.velocity.x * dt, this.velocity.z * dt, 0.34)
    this.traffic.push(feet, 0.34)
    for (const w of this.crowd.walkers) {
      const ox = feet.x - w.p.x
      const oz = feet.z - w.p.z
      const d = Math.hypot(ox, oz)
      if (d < 0.6 && d > 0.01) this.world.ground.move(feet, (ox / d) * (0.6 - d), (oz / d) * (0.6 - d), 0.34)
    }
    for (const person of this.companion ? [] : Object.values(this.people)) {
      const ox = feet.x - person.position.x
      const oz = feet.z - person.position.z
      const d = Math.hypot(ox, oz)
      if (d < 0.75 && d > 0.01) feet.set(person.position.x + (ox / d) * 0.75, feet.y, person.position.z + (oz / d) * 0.75)
    }
    this.velocity.y -= 13 * dt
    let y = this.p.y + this.velocity.y * dt
    if (y <= EYE) {
      y = EYE
      this.velocity.y = 0
    }
    this.p.set(feet.x, y, feet.z)
    const gone = Math.hypot(this.p.x - before.x, this.p.z - before.z)
    if (y === EYE) this.bob += gone
    if (this.bob - this.lastStep > (gait === 'dash' ? 2.9 : sprint ? 2.3 : gait === 'brisk' ? 1.75 : 1.55)) {
      this.lastStep = this.bob
      this.sound.step(this.world.onPath(this.p.x, this.p.z))
    }
    this.aimed = damp(this.aimed, input.aim && !sprint && this.phase === 'play' && this.reloading <= 0 && this.lowered < 0.3 ? 1 : 0, 15, dt)
    this.hud.flag('aim', this.aimed > 0.5)
    this.near()
  }

  private fight(dt: number) {
    this.cool -= dt
    this.recoil = Math.max(0, this.recoil - dt * 2.2)
    const stage = this.stages[this.stage]
    // 들를 곳과 집 앞에서는 총을 내립니다.
    const [fx, fn] = stage.spot?.front ?? this.world.homeFront
    const safe = (CALM.includes(stage.kind) && stage.kind !== 'stop') || !!this.companion || Math.hypot(fx - this.p.x, fn + this.p.z) < 17
    this.lowered = damp(this.lowered, safe ? 1 : 0, 4, dt)
    this.hud.flag('armed', !safe)
    if (this.reloading > 0) {
      this.reloading -= dt
      if (this.reloading <= 0) {
        const n = Math.min(MAG - this.ammo, Math.floor(this.reserve))
        this.ammo += n
        this.reserve -= n
        this.showAmmo()
      }
    } else if (this.input.fire && this.cool <= 0 && !safe) this.shoot()
    // 탄이 바닥나면 총이 천천히 스스로 충전합니다.
    if (this.reserve < MAG) {
      this.reserve = Math.min(MAG, this.reserve + dt * 3)
      this.showAmmo()
    }
    this.sinceHurt += dt
    const warm = this.world.fires.some((fire) => Math.hypot(fire.x - this.p.x, fire.z - this.p.z) < 3.2)
    if (this.heat < 100 && (this.sinceHurt > 4.5 || warm)) this.heat = Math.min(100, this.heat + dt * (warm ? 30 : 11))
    this.hud.bar('heat', this.heat / 100)
    this.hud.flag('hurt', this.heat < 35)
    for (const item of [...this.pickups]) {
      if (Math.hypot(item.p.x - this.p.x, item.p.z - this.p.z) > 1.5) continue
      if (item.kind === 'ammo') {
        if (this.reserve >= 240) continue
        this.reserve = Math.min(240, this.reserve + 60)
        this.hud.toast('배터리 탄창 +60')
        this.showAmmo()
      } else if (item.kind === 'heal') {
        if (this.heat > 92) continue
        this.heat = 100
        this.hud.toast('핫팩으로 체온을 되찾았습니다')
      } else {
        this.gifts.add(item.name!)
        this.addScore(300)
        this.hud.toast(`${item.name} 찾음 (${this.gifts.size}/3)`)
      }
      this.sound.pickup()
      item.object.removeFromParent()
      this.pickups = this.pickups.filter((p) => p !== item)
    }
  }

  private progress(dt: number) {
    const stage = this.stages[this.stage]
    const here: Point = [this.p.x, -this.p.z]
    // 길에서 가장 가까운 자리를 찾아, 그 조금 앞에 표지를 세웁니다.
    let best = 0
    let gap = Infinity
    stage.path.forEach(([x, n], i) => {
      const d = Math.hypot(x - here[0], n - here[1])
      if (d < gap) [best, gap] = [i, d]
    })
    const rest = lengthOf([here, ...stage.path.slice(best + 1)])
    let d = this.boss ? Math.hypot(this.boss.p.x - here[0], this.boss.p.z + here[1]) : Math.hypot(stage.target[0] - here[0], stage.target[1] - here[1])
    // 벽에 가리지 않고 보이는 가장 먼 자리
    const way = [here, ...stage.path.slice(Math.min(best + 1, stage.path.length - 1))]
    let ahead = along(way, 2).p
    for (let far = Math.min(26, rest); far > 2; far -= 3) {
      const { p } = along(way, far)
      const dx = p[0] - here[0]
      const dn = p[1] - here[1]
      const wide = 0.5 / (Math.hypot(dx, dn) || 1)
      // 몸 너비만큼 양옆도 트여 있어야 걸어갈 수 있습니다.
      if ([-1, 0, 1].some((side) => !this.world.ground.sees(at(here[0] - dn * wide * side * 0.6, here[1] + dx * wide * side * 0.6, 1.2), at(p[0] - dn * wide * side, p[1] + dx * wide * side, 1.2)))) continue
      ahead = p
      break
    }
    this.goal = this.boss ? [this.boss.p.x, -this.boss.p.z] : ahead
    const [tx, tn] = this.goal
    // 이어지는 걷기 구간까지 더한 거리
    let meters = this.boss ? d : Math.max(d, rest)
    for (let i = this.stage; this.stages[i].goal === this.stages[i + 1]?.goal; i++) meters += lengthOf(this.stages[i + 1].path)
    this.hud.text('distance', `${Math.round(meters)}m`)
    // 길을 앞질러 갔으면 다음 구간으로 넘깁니다.
    if (stage.kind === 'walk' || stage.kind === 'back') {
      const after = this.stages[this.stage + 1]
      if (after && after.goal === stage.goal && after.path.slice(2, 12).some(([x, n]) => Math.hypot(x - here[0], n - here[1]) < 7)) d = 0
    }
    const spot = at(tx, tn, this.boss ? 4.6 : stage.kind === 'home' || stage.kind === 'out' ? 1.3 : 2.3).project(this.camera)
    const behind = spot.z > 1
    let x = behind ? -spot.x : spot.x
    let y = behind ? -1 : spot.y
    const out = Math.max(Math.abs(x) / 0.9, Math.abs(y) / 0.76)
    if (out > 1 || behind) {
      x = behind ? Math.sign(x || 1) * 0.9 : x / out
      y = clamp(behind ? -0.3 : y / out, -0.76, 0.76)
    }
    this.hud.marker((x * 0.5 + 0.5) * 100, (0.5 - y * 0.5) * 100, d > 3)
    this.hud.text('clock', this.clockText())
    this.hud.flag('prompt', !!stage.use && d < stage.reach)
    if (stage.use && d < stage.reach) {
      this.hud.text('prompt', stage.use)
      this.hold = this.input.use ? this.hold + dt : Math.max(0, this.hold - dt * 2)
      this.hud.bar('hold', clamp(this.hold / 1.4, 0, 1))
      if (this.hold > 1.4) {
        this.hold = 0
        this.hud.flag('prompt', false)
        this.addScore(500)
        this.next()
      }
    } else if (stage.kind === 'boss') {
      if (!this.boss) this.next()
    } else if (!stage.use && d < stage.reach) this.next()
  }

  private clockText() {
    const s = 18 * 3600 + 40 * 60 + Math.floor(this.clock)
    return [s / 3600, (s / 60) % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':')
  }

  /** 가까운 명소의 이름 */
  private near() {
    const spot = this.world.landmarks.filter((l) => Math.hypot(l.x - this.p.x, l.n + this.p.z) < l.r + (this.phase === 'walk' ? 4 : 0)).sort((a, b) => a.r - b.r)[0]
    const name = spot?.name ?? ''
    if (name === this.place) return
    this.place = name
    if (spot) {
      this.hud.text('place', spot.name)
      this.hud.text('placeNote', spot.note)
    }
    this.hud.flag('place', !!spot)
  }

  private stroll(dt: number) {
    const kid = this.companion!
    const last = this.trail[this.trail.length - 1]
    if (!last || last.distanceTo(this.p) > 0.4) this.trail.push(this.p.clone())
    if (this.trail.length > 90) this.trail.shift()
    const gap = Math.hypot(kid.position.x - this.p.x, kid.position.z - this.p.z)
    // 지나온 자국을 따라 조금 뒤에서 걷습니다.
    while (this.trail.length > 1 && Math.hypot(this.trail[0].x - kid.position.x, this.trail[0].z - kid.position.z) < 0.5) this.trail.shift()
    const goal = this.trail[0]
    let pace = 0
    if (goal && gap > 1.9) {
      const dir = new Vector3(goal.x - kid.position.x, 0, goal.z - kid.position.z)
      const d = dir.length()
      pace = Math.min(10, 1.5 + (gap - 1.9) * 2.4)
      if (d > 0.05) {
        kid.position.addScaledVector(dir.divideScalar(d), Math.min(d, pace * dt))
        kid.rotation.y = Math.atan2(-dir.x, -dir.z)
      }
    } else kid.rotation.y = Math.atan2(-(this.p.x - kid.position.x), -(this.p.z - kid.position.z))
    kid.position.y = pace ? Math.abs(Math.sin(this.time * 9)) * 0.06 : 0
    kid.rotation.z = pace ? Math.sin(this.time * 9) * 0.05 : 0
    const swing = pace ? Math.sin(this.time * 9) * 0.6 : 0
    kid.getObjectByName('haru_arm_l')?.rotation.set(swing, 0, 0)
    if (this.phase !== 'walk') return
    this.lowered = 1
    this.hud.marker(0, 0, false)
    this.hud.text('distance', '')
  }

  private talk(dt: number) {
    if (!this.active) return
    this.lineWait -= dt
    if (this.lineWait > 0) return
    const line = this.lines.shift()
    this.hud.say(line?.[0] ?? '', line?.[1] ?? '')
    this.lineWait = line ? line[2] : 1e9
    if (!line) this.lineWait = 0.25
  }

  private pose(dt: number) {
    const { camera } = this
    this.thermalMix = damp(this.thermalMix, this.thermal ? 1 : 0, 12, dt)
    this.shake = Math.max(0, this.shake - dt * 1.8)
    const moving = clamp(Math.hypot(this.velocity.x, this.velocity.z) / 5, 0, 1.4)
    const fov = (this.size.w < this.size.h ? 84 : 72) - this.aimed * 26 + (moving > 1.2 ? 4 : 0)
    camera.fov = damp(camera.fov, fov, 12, dt)
    camera.updateProjectionMatrix()
    this.effects.resize(this.size.h * this.renderer.getPixelRatio(), camera.fov)
    if (this.ended) {
      this.ended += dt
      // 마지막에는 총을 내린 채 아이들을 바라봅니다.
      const t = clamp(this.ended / 2.4, 0, 1)
      const e = t * t * (3 - 2 * t)
      this.world.doorOpen = e
      const from = this.p
      camera.position.lerpVectors(from, this.world.homeAt(10.2, 20.62, 1.38), e)
      const want = this.world.homeAt(13.4, 20.75, 1.1)
      const yaw = Math.atan2(-(want.x - camera.position.x), -(want.z - camera.position.z))
      // 하루가 먼저 현관에 들어가 돌아봅니다.
      this.people.haru.position.copy(this.world.homeAt(12.3 + e * 0.75, 20.78, 0.06))
      this.people.haru.rotation.set(0, this.world.home.rotation.y + Math.PI / 2, 0)
      let turn = ((yaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      if (turn < -Math.PI) turn += Math.PI * 2
      camera.rotation.set(this.pitch * (1 - e) - 0.1 * e, this.yaw + turn * e, 0)
      this.lowered = 1
    } else {
      const bobY = Math.abs(Math.sin((this.bob * Math.PI) / 1.55)) * 0.035 * moving * (1 - this.aimed * 0.8)
      camera.position.set(this.p.x, this.p.y - 0.018 + bobY, this.p.z)
      const s = this.shake * this.shake * 0.05
      camera.rotation.set(this.pitch + (Math.random() - 0.5) * s, this.yaw + (Math.random() - 0.5) * s, (Math.random() - 0.5) * s)
    }
    camera.updateMatrixWorld()

    // 눈앞의 총
    this.kick = Math.max(0, this.kick - dt * 11)
    this.sway.multiplyScalar(Math.max(0, 1 - dt * 9))
    const a = this.aimed
    const walk = (this.bob * Math.PI) / 1.55
    const r = this.reloading > 0 ? Math.sin(clamp(1 - this.reloading / 1.5, 0, 1) * Math.PI) : 0
    const run = this.rushing && moving > 1 && this.phase === 'play' && a < 0.3 ? 1 : 0
    this.magazine.x = damp(this.magazine.x, run, 9, dt)
    const q = this.magazine.x
    const low = this.lowered
    this.gun.position.set(
      0.15 * (1 - a) + Math.cos(walk) * 0.007 * moving * (1 - a * 0.85) - this.sway.x * 0.35 * (1 - a) - q * 0.03,
      -0.185 * (1 - a) - 0.1295 * a - Math.abs(Math.sin(walk)) * 0.009 * moving * (1 - a * 0.85) + this.sway.y * 0.3 * (1 - a) - r * 0.07 - q * 0.05 - low * 0.55 + Math.sin(this.time * 1.5) * 0.0015 * (1 - a),
      -0.4 * (1 - a) - 0.2 * a + this.kick * (0.035 - a * 0.013) + q * 0.04
    )
    this.gun.rotation.set(this.kick * 0.035 * (1 - a * 0.7) + r * 0.35 - q * 0.22 - low * 0.9, this.sway.x * 0.7 * (1 - a) + q * 0.55 + 0.015 * (1 - a), -r * 0.5 + q * 0.2)
    this.gun.visible = low < 0.97
    this.dot.visible = a > 0.35
    if (this.cool < 0.055) this.flash.visible = false
    this.flashLight.intensity = Math.max(0, this.flashLight.intensity - dt * 480)
  }

  render() {
    this.world.update(this.camera.position, this.time, this.thermalMix)
    this.effects.sheltered = this.world.ground.inside(this.camera.position.x, this.camera.position.z)
    this.effects.update(this.phase === 'paused' || this.phase === 'down' ? 0 : this.passed, this.time, this.camera.position, this.thermalMix)
    if (this.bloom) this.bloom.strength = (this.effects.sheltered ? 0.16 : 0.42) + this.thermalMix * 0.15
    if (this.lite) this.renderer.shadowMap.needsUpdate = this.beat++ % this.shade === 0
    if (this.composer) this.composer.render()
    else this.renderer.render(this.world.scene, this.camera)
    this.hud.map(this.drawMap)
  }

  private drawMap = (g: CanvasRenderingContext2D, size: number) => {
    const { x0, y0, size: span } = this.assets.map
    const scale = size / 120
    g.save()
    g.clearRect(0, 0, size, size)
    g.translate(size / 2, size / 2)
    g.rotate(this.yaw)
    g.scale(scale, scale)
    g.drawImage(this.mapBase, x0 - this.p.x, -(y0 + span) - this.p.z, span, span)
    const dot = (x: number, z: number, r: number, color: string) => {
      const ox = x - this.p.x
      const oz = z - this.p.z
      const d = Math.hypot(ox, oz)
      const k = d > 54 ? 54 / d : 1
      g.fillStyle = color
      g.beginPath()
      g.arc(ox * k, oz * k, r, 0, 7)
      g.fill()
    }
    for (const car of this.traffic.cars) if (car.p.distanceTo(this.p) < 54) dot(car.p.x, car.p.z, 2.6, car.rogue ? '#ff4a3a' : '#8fb7ff')
    if (this.phase !== 'walk') {
      for (const item of this.hazards.items) if (item.p.distanceTo(this.p) < 54) dot(item.p.x, item.p.z, 1.7, '#cfeaff')
      for (const enemy of this.squad.enemies) if (enemy.awake && enemy.p.distanceTo(this.p) < 56) dot(enemy.p.x, enemy.p.z, enemy.kind === 'plow' ? 4.5 : 2.6, '#ff4a3a')
      for (const item of this.pickups) if (item.p.distanceTo(this.p) < 40) dot(item.p.x, item.p.z, 1.9, item.kind === 'gift' ? '#ff7fbc' : item.kind === 'heal' ? '#ff8a72' : '#ffc21a')
      if (!this.boss) {
        g.strokeStyle = '#ffc21a'
        g.lineWidth = 1.8
        g.lineJoin = 'round'
        g.beginPath()
        for (let i = this.stage, first = true; i < this.stages.length && i < this.stage + 3; i++) {
          for (const [x, n] of this.stages[i].path) {
            if (first) g.moveTo(x - this.p.x, -n - this.p.z)
            else g.lineTo(x - this.p.x, -n - this.p.z)
            first = false
          }
          if (this.stages[i + 1]?.goal !== this.stages[i].goal) break
        }
        g.stroke()
        const { target } = this.stages[this.stage]
        dot(target[0], -target[1], 4, '#ffc21a')
      }
    }
    g.rotate(-this.yaw)
    g.fillStyle = '#ffffff'
    g.beginPath()
    g.moveTo(0, -5)
    g.lineTo(3.6, 4.2)
    g.lineTo(0, 2.2)
    g.lineTo(-3.6, 4.2)
    g.fill()
    g.restore()
  }

  dispose() {
    cancelAnimationFrame(this.frame)
    document.removeEventListener('visibilitychange', this.onHide)
    this.sound.stop()
    this.squad.dispose()
    this.hazards.dispose()
    this.crowd.dispose()
    this.traffic.dispose()
    this.effects.dispose()
    this.world.dispose()
    this.assets.dispose()
    this.flash.geometry.dispose()
    this.flash.material.dispose()
    this.dot.geometry.dispose()
    this.dot.material.dispose()
    this.composer?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}
