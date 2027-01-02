import { ACESFilmicToneMapping, Color, Group, HalfFloatType, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer, AdditiveBlending, type Object3D } from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { loadAssets, type Assets } from './assets'
import { Sound } from './audio'
import { Effects } from './effects'
import { Squad, type Enemy, type Kind } from './enemies'
import { dress } from './shading'
import { PLACES, World, at } from './world'

export type Phase = 'ready' | 'play' | 'paused' | 'down' | 'end' | 'walk'
export type Result = { clock: string; score: number; accuracy: number; kills: number; total: number; gifts: number; late: boolean }

/** 화면 위 표시를 바꾸는 창구. React 쪽에서 채웁니다. */
export type Hud = {
  phase: (phase: Phase, result?: Result) => void
  text: (key: 'clock' | 'score' | 'ammo' | 'reserve' | 'goal' | 'distance' | 'place' | 'placeNote' | 'prompt', value: string) => void
  say: (who: string, line: string) => void
  toast: (line: string) => void
  bar: (key: 'heat' | 'boss' | 'hold', ratio: number) => void
  flag: (key: 'thermal' | 'aim' | 'armed' | 'boss' | 'prompt' | 'place' | 'hurt', on: boolean) => void
  hit: (critical: boolean, kill: boolean) => void
  hurtFrom: (angle: number) => void
  marker: (x: number, y: number, visible: boolean) => void
  map: (draw: (g: CanvasRenderingContext2D, size: number) => void) => void
}

type Stage = {
  goal: string
  target: readonly [number, number]
  from: readonly [number, number]
  /** 목표에 이만큼 가까워지면 끝 */
  reach?: number
  /** 적을 모두 멈춰야 끝 */
  clear?: boolean
  /** 오래 눌러 작동 */
  use?: string
  spawn: [Kind, number, number][]
  lines: [string, string][]
}

const STAGES: Stage[] = [
  {
    goal: '연못 길을 따라 잔디광장 쪽으로',
    target: PLACES.pondGate, from: PLACES.start, reach: 7,
    spawn: [['bot', -163, -176], ['bot', -158, -150], ['bot', -166, -128], ['drone', -152, -118]],
    lines: [['돌봄 선생님', '하루가 창문에 붙어서 기다리고 있어요. 공원 제설 로봇들이 고장 났다니 조심히 오세요.'], ['나', '공원만 가로지르면 돼요. 금방 갈게요.']]
  },
  {
    goal: '정전된 길을 지나 배전함 켜기',
    target: PLACES.power, from: [-142, -96], reach: 3, use: '전기 켜기',
    spawn: [['bot', -124, -66], ['bot', -106, -46], ['bot', -98, -22], ['drone', -92, -34], ['bot', -76, 4], ['drone', -70, 18]],
    lines: [['나', '여기부터 불이 다 나갔네. 열화상 안경을 쓰면 로봇이 보일 거야.']]
  },
  {
    goal: '폭주한 제설차 멈추기',
    target: PLACES.lawn, from: [-52, 38], clear: true,
    spawn: [['plow', 62, -30], ['bot', 20, -12], ['bot', 84, -60]],
    lines: [['돌봄 선생님', '불이 다시 들어왔어요! 그런데 잔디광장 쪽에서 큰 소리가 나요.'], ['나', '제설차까지 고장 났네. 눈 더미 뒤로 피하고, 주황색 경광등이나 뒤쪽 송풍기를 노리자.']]
  },
  {
    goal: '에어파크를 지나 돌봄교실로',
    target: [-3, 172], from: PLACES.lawnExit, reach: 6,
    spawn: [['bot', -10, 92], ['bot', 12, 112], ['drone', 20, 122], ['bot', 30, 140], ['bot', -14, 140], ['drone', 2, 150], ['bot', 14, 164], ['bot', -18, 160]],
    lines: [['나', '저기 비행기들이 보인다. 에어파크만 지나면 돌봄교실이야.']]
  },
  {
    goal: '돌봄교실로 들어가기',
    target: [0, 190.5], from: [-3, 170], reach: 3,
    spawn: [],
    lines: [['나', '이제 총은 내려도 되겠다.']]
  }
]
const TOTAL = STAGES.reduce((n, s) => n + s.spawn.length, 0) + 2

const GIFTS: [number, number, string][] = [[-244, -162, '하루가 잃어버린 장갑 한 짝'], [118, -84, '하루가 아끼는 팽이'], [57, 137, '하루가 그린 비행기 그림']]
const CRATES: [number, number][] = [[-151, -140], [-136, -86], [-88, -14], [-50, 30], [-30, 8], [60, 4], [128, -40], [40, -84], [-14, 66], [14, 128], [-12, 156]]
const DRUMS: [number, number][] = [[-162, -152], [-167, -131], [-110, -48], [-82, 2], [10, -20], [90, -52], [66, -70], [8, 114], [26, 142], [-16, 142], [12, 160]]

const EYE = 1.62
const MAG = 30
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const damp = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt))

type Pickup = { kind: 'ammo' | 'heal' | 'gift'; object: Object3D; p: Vector3; name?: string; wait: number }
type Drum = { object: Object3D; p: Vector3; hp: number; circle: ReturnType<World['ground']['addCircle']> }

export class Game {
  phase: Phase = 'ready'
  readonly sound = new Sound()
  readonly input = { x: 0, y: 0, sprint: false, fire: false, aim: false, use: false }
  readonly p = new Vector3()
  yaw = 0
  pitch = 0
  private velocity = new Vector3()
  private heat = 100
  private sinceHurt = 9
  private stage = 0
  private clock = 0
  private time = 0
  private score = 0
  private shots = 0
  private hits = 0
  private kills = 0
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
  private slow = { sum: 0, count: 0, level: 0 }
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
  readonly camera = new PerspectiveCamera(72, 1, 0.02, 900)
  private effects: Effects

  static async create(canvas: HTMLCanvasElement, hud: Hud, lite: boolean, onProgress: (ratio: number) => void) {
    // 3D를 쓸 수 없는 기기라면 모델을 받기 전에 알려 줍니다.
    const renderer = new WebGLRenderer({ canvas, antialias: lite, powerPreference: 'high-performance' })
    try {
      const assets = await loadAssets(onProgress)
      return new Game(renderer, assets, hud, lite)
    } catch (error) {
      renderer.dispose()
      throw error
    }
  }

  readonly world: World

  private constructor(private renderer: WebGLRenderer, private assets: Assets, private hud: Hud, lite: boolean) {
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

    for (const name of ['haru', 'kidb', 'kidc', 'teacher']) {
      const person = assets.models.people.getObjectByName(name)!
      this.people[name] = person
      scene.add(person)
    }

    const pixels = lite ? 1.25 : 1.5
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixels))
    if (!lite) {
      const target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 })
      this.composer = new EffectComposer(renderer, target)
      this.composer.addPass(new RenderPass(scene, this.camera))
      this.bloom = new UnrealBloomPass(new Vector2(4, 4), 0.42, 0.55, 1)
      this.composer.addPass(this.bloom)
      this.composer.addPass(new OutputPass())
    }

    // 작은 지도의 바탕
    const { mask, maskSize } = this.world
    this.mapBase = document.createElement('canvas')
    const m = (this.mapBase.width = this.mapBase.height = 1024)
    const g = this.mapBase.getContext('2d')!
    const image = g.createImageData(m, m)
    const step = maskSize / m
    for (let y = 0; y < m; y++)
      for (let x = 0; x < m; x++) {
        const k = (Math.floor(y * step) * maskSize + Math.floor(x * step)) * 4
        const wx = assets.map.x0 + ((x + 0.5) / m) * assets.map.size
        const wn = assets.map.y0 + assets.map.size - ((y + 0.5) / m) * assets.map.size
        const color = mask[k + 2] > 110 ? [52, 108, 138] : this.world.ground.wall(wx, -wn) ? [22, 23, 31] : mask[k] > 110 ? [196, 198, 210] : mask[k + 1] > 50 ? [104, 88, 92] : [74, 78, 94]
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
    this.camera.aspect = w / h
    this.renderer.setSize(w, h, false)
    this.composer?.setPixelRatio(this.renderer.getPixelRatio())
    this.composer?.setSize(w, h)
  }

  // ---- 진행

  private reset() {
    this.score = this.shots = this.hits = this.kills = this.clock = 0
    this.gifts.clear()
    this.ended = 0
    this.companion = null
    this.seat()
    this.world.setPower(false)
    this.layItems()
    this.enter(0)
    this.hud.text('score', '0')
  }

  /** 선생님과 아이들을 돌봄교실 앞에 세웁니다. */
  private seat() {
    const spots: [string, number, number, number][] = [['teacher', 0.95, 194.35, Math.PI + 0.12], ['haru', -0.1, 194.05, Math.PI], ['kidb', -1.15, 194.4, Math.PI - 0.15], ['kidc', 2.1, 194.45, Math.PI + 0.25]]
    for (const [name, x, n, turn] of spots) {
      this.people[name].position.copy(at(x, n, 0.16))
      this.people[name].rotation.set(0, turn, 0)
    }
  }

  private layItems() {
    for (const item of this.pickups) item.object.removeFromParent()
    for (const drum of this.drums) {
      drum.object.removeFromParent()
      this.world.ground.removeCircle(drum.circle)
    }
    this.pickups = []
    this.drums = []
    const open = (x: number, n: number, r: number): [number, number] => {
      for (let i = 0; i < 80 && !this.world.ground.free(x, -n, r); i++) {
        x += Math.cos(i * 2.4) * 0.3 * Math.sqrt(i + 1)
        n += Math.sin(i * 2.4) * 0.3 * Math.sqrt(i + 1)
      }
      return [x, n]
    }
    CRATES.forEach(([x, n], i) => this.drop(i % 3 === 2 ? 'heal' : 'ammo', ...open(x, n, 0.5)))
    for (const [x, n, name] of GIFTS) this.drop('gift', ...open(x, n, 0.5), name)
    for (const spot of DRUMS) {
      const [x, n] = open(...spot, 0.5)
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
    const stage = STAGES[index]
    this.squad.clear()
    if (!again) this.bossLeft = Infinity
    this.boss = null
    if (again || index === 0) {
      const [x, n] = stage.from
      this.p.copy(at(x, n, EYE))
      const [tx, tn] = index === 0 ? [-164, -180] : stage.target
      this.yaw = Math.atan2(-(tx - x), tn - n)
      this.pitch = 0
      this.velocity.set(0, 0, 0)
      this.heat = 100
      this.ammo = MAG
      this.reserve = Math.max(this.reserve, 120)
      this.reloading = 0
      if (index === 0) this.reserve = 120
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
    if (!again) {
      this.lines = stage.lines.map(([who, line]) => [who, line, 2.2 + line.length * 0.07])
      this.lineWait = index === 0 ? 1 : 0.3
    }
    this.showAmmo()
  }

  private next() {
    if (this.stage === 1) {
      this.world.setPower(true)
      this.sound.power()
    }
    if (this.stage === STAGES.length - 1) return this.finish()
    this.enter(this.stage + 1)
  }

  private finish() {
    this.ended = 0.001
    this.setPhase('end', this.result())
    this.sound.bell()
    this.hud.flag('thermal', (this.thermal = false))
    this.release?.()
  }

  private result(): Result {
    return { clock: this.clockText(), score: this.score, accuracy: this.shots ? Math.round((this.hits / this.shots) * 100) : 0, kills: this.kills, total: TOTAL, gifts: this.gifts.size, late: this.clock > 720 }
  }

  /** 마우스 잠금을 풀 때 부르는 함수 */
  release: (() => void) | null = null

  private setPhase(phase: Phase, result?: Result) {
    this.phase = phase
    this.hud.phase(phase, result)
  }

  start() {
    this.sound.start()
    if (this.phase === 'down') this.enter(this.stage, true)
    this.setPhase(this.companion ? 'walk' : 'play')
  }

  restart() {
    this.sound.start()
    this.effects.clear()
    this.thermal = false
    this.hud.flag('thermal', false)
    this.reset()
    this.setPhase('play')
  }

  /** 총과 로봇 없이 하루와 공원을 걷습니다. */
  walk() {
    this.sound.start()
    this.squad.clear()
    this.effects.clear()
    this.world.setPower(true)
    for (const item of this.pickups) item.object.visible = false
    this.companion = this.people.haru
    this.ended = 0
    this.p.copy(at(0, 188, EYE))
    this.yaw = Math.PI
    this.pitch = -0.06
    this.trail = []
    this.companion.position.copy(at(0.9, 189, 0))
    this.lines = [['하루', '와, 눈이다! 우리 비행기 보고 가요.', 4], ['나', '그래, 천천히 걸어가자.', 3]]
    this.lineWait = 0.8
    this.hud.text('goal', '하루와 함께 공원 산책')
    this.setPhase('walk')
  }

  pause() {
    if (this.phase !== 'play' && this.phase !== 'walk') return
    this.input.fire = this.input.sprint = this.input.use = false
    this.input.x = this.input.y = 0
    this.sound.pause()
    this.setPhase('paused')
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
    this.ammo--
    this.shots++
    this.cool = 0.092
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
    } else if (t < 139) {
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
    this.effects.explosion(drum.p, 1.25)
    const d = drum.p.distanceTo(this.p)
    this.sound.explode(clamp(1.1 - d / 60, 0.15, 1))
    this.shake = Math.max(this.shake, clamp(1 - d / 22, 0, 1))
    for (const enemy of [...this.squad.enemies]) {
      const e = enemy.center.distanceTo(drum.p)
      if (e < 7.5) this.strike(enemy, enemy.kind === 'plow' ? 160 : 150 * (1 - e / 10), enemy.center.sub(drum.p).normalize(), false)
    }
    if (d < 6) this.hurt(45 * (1 - d / 7), this.p.clone().sub(drum.p))
    for (const other of [...this.drums]) if (other.p.distanceTo(drum.p) < 6) setTimeout(() => this.hurtDrum(other, 99), 160)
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
    const elapsed = this.last ? (now - this.last) / 1000 : 0
    this.last = now
    this.adapt(elapsed)
    this.step(Math.min(elapsed, 0.05))
    this.render()
  }

  /** 프레임이 밀리면 해상도, 번짐, 그림자 순으로 줄입니다. */
  private adapt(elapsed: number) {
    if (!elapsed || elapsed > 0.5 || !this.active || this.slow.level >= 3) return
    this.slow.sum += elapsed
    if (++this.slow.count < 75) return
    if (this.slow.sum / this.slow.count > 1 / 34) {
      this.slow.level++
      if (this.slow.level === 1) this.renderer.setPixelRatio(1)
      if (this.slow.level === 2) {
        this.composer?.dispose()
        this.composer = null
      }
      if (this.slow.level === 3) this.renderer.setPixelRatio(0.75)
      this.resize(this.size.w, this.size.h)
    }
    this.slow.sum = this.slow.count = 0
  }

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
    if (this.phase === 'walk') this.stroll(dt)
    this.talk(dt)
    this.pose(dt)
    for (const fire of this.world.fires) {
      if (fire.distanceTo(this.p) > 45) continue
      if (Math.random() < dt * 16) this.effects.flame(fire)
      if (Math.random() < dt * 1.3) this.effects.smoke(fire.clone().setY(1.5), 0.5)
    }
    const wave = Math.sin(this.time * 7) * 0.35
    const haru = this.people.haru.getObjectByName('haru_arm_r')
    if (haru) haru.rotation.set(0, 0, this.stage === STAGES.length - 1 && !this.companion ? 2.5 + wave : 0)
  }

  private move(dt: number) {
    const { input } = this
    const length = Math.hypot(input.x, input.y)
    const k = length > 1 ? 1 / length : 1
    const sprint = input.sprint && input.y > 0.4 && !input.fire && this.aimed < 0.3
    const speed = this.phase === 'walk' ? (sprint ? 6 : 3) : sprint ? 7 : 4.5 - this.aimed * 1.9
    const s = Math.sin(this.yaw)
    const c = Math.cos(this.yaw)
    const wx = (input.x * c - input.y * s) * k * speed
    const wz = (-input.x * s - input.y * c) * k * speed
    this.velocity.x = damp(this.velocity.x, wx, 11, dt)
    this.velocity.z = damp(this.velocity.z, wz, 11, dt)
    const before = this.p.clone()
    const feet = new Vector3(this.p.x, this.p.y - EYE, this.p.z)
    this.world.ground.move(feet, this.velocity.x * dt, this.velocity.z * dt, 0.34)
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
    if (this.bob - this.lastStep > (sprint ? 2.3 : 1.55)) {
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
    const safe = this.stage === STAGES.length - 1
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
    const stage = STAGES[this.stage]
    const [tx, tn] = this.boss ? [this.boss.p.x, -this.boss.p.z] : stage.target
    const d = Math.hypot(tx - this.p.x, tn + this.p.z)
    this.hud.text('distance', `${Math.round(d)}m`)
    const spot = at(tx, tn, this.boss ? 4.6 : 2.3).project(this.camera)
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
    this.hud.flag('prompt', !!stage.use && d < stage.reach!)
    if (stage.use && d < stage.reach!) {
      this.hud.text('prompt', stage.use)
      this.hold = this.input.use ? this.hold + dt : Math.max(0, this.hold - dt * 2)
      this.hud.bar('hold', clamp(this.hold / 1.4, 0, 1))
      if (this.hold > 1.4) {
        this.hold = 0
        this.hud.flag('prompt', false)
        this.addScore(500)
        this.next()
      }
    } else if (stage.clear) {
      if (!this.boss) this.next()
    } else if (!stage.use && d < stage.reach!) this.next()
  }

  private clockText() {
    const s = 19 * 3600 + 48 * 60 + Math.floor(this.clock)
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
    this.lowered = 1
    const kid = this.companion!
    const last = this.trail[this.trail.length - 1]
    if (!last || last.distanceTo(this.p) > 0.4) this.trail.push(this.p.clone())
    if (this.trail.length > 60) this.trail.shift()
    const gap = Math.hypot(kid.position.x - this.p.x, kid.position.z - this.p.z)
    // 지나온 자국을 따라 조금 뒤에서 걷습니다.
    while (this.trail.length > 1 && Math.hypot(this.trail[0].x - kid.position.x, this.trail[0].z - kid.position.z) < 0.5) this.trail.shift()
    const goal = this.trail[0]
    let pace = 0
    if (goal && gap > 1.9) {
      const dir = new Vector3(goal.x - kid.position.x, 0, goal.z - kid.position.z)
      const d = dir.length()
      pace = Math.min(7, 1.5 + (gap - 1.9) * 2.4)
      if (d > 0.05) {
        kid.position.addScaledVector(dir.divideScalar(d), Math.min(d, pace * dt))
        kid.rotation.y = Math.atan2(-dir.x, -dir.z)
      }
    } else kid.rotation.y = Math.atan2(-(this.p.x - kid.position.x), -(this.p.z - kid.position.z))
    kid.position.y = pace ? Math.abs(Math.sin(this.time * 9)) * 0.06 : 0
    kid.rotation.z = pace ? Math.sin(this.time * 9) * 0.05 : 0
    const swing = pace ? Math.sin(this.time * 9) * 0.6 : 0
    kid.getObjectByName('haru_arm_l')?.rotation.set(swing, 0, 0)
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
      const from = this.p
      camera.position.lerpVectors(from, at(-0.15, 190.6, 1.42), e)
      const want = at(0.35, 194.2, 1.18)
      const yaw = Math.atan2(-(want.x - camera.position.x), -(want.z - camera.position.z))
      let turn = ((yaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      if (turn < -Math.PI) turn += Math.PI * 2
      camera.rotation.set(this.pitch * (1 - e) - 0.17 * e, this.yaw + turn * e, 0)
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
    const run = this.input.sprint && moving > 1 && this.phase === 'play' && a < 0.3 ? 1 : 0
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
    this.effects.update(this.phase === 'paused' || this.phase === 'down' ? 0 : this.passed, this.time, this.camera.position, this.thermalMix)
    if (this.bloom) this.bloom.strength = 0.42 + this.thermalMix * 0.15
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
    if (this.phase !== 'walk') {
      for (const enemy of this.squad.enemies) if (enemy.awake && enemy.p.distanceTo(this.p) < 56) dot(enemy.p.x, enemy.p.z, enemy.kind === 'plow' ? 4.5 : 2.6, '#ff4a3a')
      for (const item of this.pickups) if (item.p.distanceTo(this.p) < 40) dot(item.p.x, item.p.z, 1.9, item.kind === 'gift' ? '#ff7fbc' : item.kind === 'heal' ? '#ff8a72' : '#ffc21a')
      if (!this.boss) dot(STAGES[this.stage].target[0], -STAGES[this.stage].target[1], 4, '#ffc21a')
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
