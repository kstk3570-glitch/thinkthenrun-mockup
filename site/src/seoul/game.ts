import { ACESFilmicToneMapping, AdditiveBlending, CylinderGeometry, DoubleSide, Group, HalfFloatType, Mesh, PCFShadowMap, PerspectiveCamera, Scene, ShaderMaterial, TorusGeometry, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer } from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { City } from './city'
import { Tuner } from '../lib/tuner'
import { loadAssets, type Assets } from './data'
import { Battle, type BattleHud, type Tally } from './drones'
import { SMOKE, SPARK } from './fire'
import { LEVELS, startOf, type Level } from './levels'
import { Life } from './life'
import { LANDMARKS, PLACES, spot, type Course, type Place } from './places'
import { modelMaterial, shared } from './shade'
import { Sky } from './sky'
import { Sound } from './sound'
import { Steed } from './steed'

export type Input = { turn: number; push: number; rise: number; boost: boolean; fire: boolean }
export type Summary = { minutes: number; km: number; stops: number; score: number; kills: number; chain: number }
export type Hud = BattleHud & {
  marker: (x: number, y: number, visible: boolean, behind: boolean) => void
  /** quiet: 도장만 찍고 설명은 띄우지 않는다 */
  stamp: (place: Place, quiet: boolean) => void
  level: (n: number) => void
  /** 단계 도전이 끝났다: 열 단계를 마쳤거나, 떨어졌다 */
  levelEnd: (n: number, won: boolean, summary: Summary) => void
  done: (course: Course, summary: Summary) => void
  cover: (on: boolean) => void
  map: (x: number, y: number, heading: number, goal: { x: number; y: number } | null) => void
}

const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
/** 명소는 지도 건물과 따로 놓이므로 높이를 적어 둡니다. [반지름, 높이] */
const SOLID: Record<string, [number, number]> = { ntower: [16, 236], lotte: [42, 556], b63: [36, 254], assembly: [66, 62], palace: [24, 26], ddp: [100, 30], olympic: [138, 44], worldcup: [125, 62], peace: [32, 30] }
const TOP = 1150
/** 단계 도전에서는 높이 달아나지 못하게 한다. */
const LEVEL_TOP = 480
const GRAVITY = 20

/** 그래픽 단계. ratio: 화면 배율, reach: 건물을 불러오는 거리(m), bloom: 빛 번짐 */
const LOOKS = {
  lite: [
    { ratio: 1.4, reach: 2000, bloom: false },
    { ratio: 1.1, reach: 1600, bloom: false },
    { ratio: 0.85, reach: 1300, bloom: false },
    { ratio: 0.7, reach: 1000, bloom: false }
  ],
  full: [
    { ratio: 1.75, reach: 3400, bloom: true },
    { ratio: 1, reach: 2550, bloom: false },
    { ratio: 0.75, reach: 1900, bloom: false }
  ]
}

export class Game {
  readonly input: Input = { turn: 0, push: 0, rise: 0, boost: false, fire: false }
  readonly sound = new Sound()
  readonly stamps = new Set<string>()
  running = false
  hour = 11
  /** 1초에 흐르는 게임 속 시간(시) */
  flow = 1 / 75
  top = false

  private scene = new Scene()
  private camera = new PerspectiveCamera(56, 16 / 9, 1, 60000)
  private renderer: WebGLRenderer
  private composer: EffectComposer | null = null
  private bloom: UnrealBloomPass | null = null
  private city: City
  private sky: Sky
  private life: Life
  private hero = new Group()
  private steed: Steed
  private battle: Battle
  /** 여행 중에 드론이 나타나게 할지 */
  drones = true
  private move = new Vector3()
  private mouth = new Vector3()
  private bird = new Group()
  private beacon: Mesh<CylinderGeometry, ShaderMaterial>
  private rings: Mesh<TorusGeometry, ShaderMaterial>[] = []
  private pos = new Vector3()
  private x = 0
  private y = 0
  private z = 300
  private heading = 0
  private speed = 40
  private bank = 0
  private tilt = 0
  private yaw = 0
  private pitch = 0.56
  private view = { yaw: 0, pitch: 0.56, far: 25 }
  private boost = 0
  private course: Course | null = null
  private level: Level | null = null
  /** 이 단계를 시작할 때의 점수. 다시 도전하면 여기로 돌아간다. */
  private saved: Tally | null = null
  private dawn: number | null = null
  private fall: { t: number; v: number; g: number; hit: number; side: number } | null = null
  private next = 0
  private goalPlace: Place | null = null
  private spent = 0
  private flown = 0
  private time = 0
  private last = 0
  private frame = 0
  private tuner: Tuner
  private lowered = false
  private ratio = 1
  private width = 1
  private height = 1
  private busy = false
  private disposed = false
  private clickable = 0
  private materials = [modelMaterial('hero', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * uNight * .34;' }, { side: DoubleSide }), modelMaterial('landmark', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .82, .58) * uNight * .42;' }, { side: DoubleSide })]

  static async create(canvas: HTMLCanvasElement, hud: Hud, lite: boolean, onProgress: (ratio: number) => void) {
    const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false })
    try {
      await document.fonts?.load('800 64px "Gothic A1"', '음식점카페').catch(() => {})
      const assets = await loadAssets(lite, (r) => onProgress(r * 0.6))
      return new Game(renderer, assets, hud, lite)
    } catch (error) {
      renderer.dispose()
      renderer.forceContextLoss()
      throw error
    }
  }

  private constructor(
    renderer: WebGLRenderer,
    private assets: Assets,
    private hud: Hud,
    private lite: boolean
  ) {
    this.renderer = renderer
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.shadowMap.enabled = !lite
    renderer.shadowMap.type = PCFShadowMap
    this.city = new City(this.scene, assets, lite)
    this.sky = new Sky(this.scene, renderer, lite)
    this.life = new Life(this.scene, assets, this.city, lite)
    if (!lite) {
      this.composer = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 }))
      this.bloom = new UnrealBloomPass(new Vector2(4, 4), 0.4, 0.5, 0.9)
      this.composer.addPass(new RenderPass(this.scene, this.camera))
      this.composer.addPass(this.bloom)
      this.composer.addPass(new OutputPass())
    }

    this.tuner = new Tuner('seoul', LOOKS[lite ? 'lite' : 'full'].length, lite, this.adapt)
    this.adapt(this.tuner.level)

    const [skin, stone] = this.materials
    const { models, terrain } = assets
    this.steed = new Steed(models, skin)
    this.steed.onBeat = (power) => this.sound.flap(power)
    this.hero.add(this.steed.group)
    this.battle = new Battle(this.scene, assets, this.sound, hud, lite, (rammed) => this.drop(rammed))
    for (const name of ['magpie', 'wingL', 'wingR']) {
      models[name].material = skin
      this.bird.add(models[name])
    }
    this.bird.scale.setScalar(1.9)
    this.hero.rotation.order = this.bird.rotation.order = 'YXZ'
    this.scene.add(this.hero, this.bird)
    for (const [name, x, y, turn] of LANDMARKS) {
      const mesh = new Mesh(models[name].geometry, stone)
      mesh.position.set(x, terrain.at(x, y) - 0.3, -y)
      mesh.rotation.y = (turn * Math.PI) / 180
      mesh.castShadow = mesh.receiveShadow = true
      this.scene.add(mesh)
    }

    // 여행지를 알리는 빛기둥
    this.beacon = new Mesh(
      new CylinderGeometry(1, 1, 1, 40, 1, true).translate(0, 0.5, 0),
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        blending: AdditiveBlending,
        uniforms: shared,
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: 'uniform float uTime, uNight; varying vec2 vUv; void main() { float a = pow(1. - vUv.y, 1.6); float s = .6 + .4 * sin(vUv.x * 75.4 + uTime * 1.4) ; float w = smoothstep(.06, .0, abs(fract(vUv.y * 5. - uTime * .35) - .5)); gl_FragColor = vec4(vec3(1., .74, .16) * (a * s * .24 + w * a * .3) * (1. - uNight * .25), 1.); }'
      })
    )
    this.beacon.renderOrder = 7
    this.beacon.visible = false
    this.scene.add(this.beacon)
    const hoop = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: shared,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform float uTime; varying vec2 vUv; void main() { float s = smoothstep(.15, .5, abs(fract(vUv.x * 10. - uTime * .7) - .5)); gl_FragColor = vec4(mix(vec3(1., .97, .88), vec3(1., .6, .08), s) * 1.15, .88); }'
    })
    for (let i = 0; i < 5; i++) {
      const ring = new Mesh(new TorusGeometry(15, 0.8, 8, 48), hoop)
      ring.visible = false
      this.rings.push(ring)
      this.scene.add(ring)
    }
  }

  // ---------- 여행 ----------
  begin(course: Course) {
    this.level = this.fall = this.dawn = null
    this.course = course.stops.length ? course : null
    this.next = 0
    this.spent = this.flown = 0
    this.hour = course.hour
    this.place(course.from[0], course.from[1], 260, course.heading)
    this.aim(course.stops.length ? PLACES.find((p) => p.id === course.stops[0])! : null)
    this.battle.begin(this.drones ? 'trip' : 'off', course.heading)
  }

  setDrones(on: boolean) {
    this.drones = on
    if (!this.level) this.battle.begin(on ? 'trip' : 'off', this.heading)
  }

  // ---------- 단계 도전 ----------
  /** again: 떨어진 단계를 그때의 점수로 다시 시작한다. */
  beginLevel(n: number, again = false) {
    const level = LEVELS[n - 1]
    const from = startOf(level)
    this.course = this.fall = this.dawn = null
    this.spent = this.flown = 0
    this.hour = level.hour
    this.place(from.x, from.y, 250, from.heading)
    const tally = again ? this.saved : null
    this.enter(level, false, tally)
  }

  private enter(level: Level, keep: boolean, tally: Tally | null) {
    this.level = level
    this.aim(level.place)
    this.battle.enter(level.rules, this.heading, tally, keep)
    this.saved = { ...this.battle.tally }
    this.hud.level(level.n)
    this.hud.banner(`${level.n}단계, ${level.place.name}까지`, level.note)
  }

  /** 목적지에 닿으면 멈추지 않고 다음 단계로 이어진다. */
  private clearLevel(level: Level) {
    this.stamps.add(level.place.id)
    this.hud.stamp(level.place, true)
    this.battle.bonus(level.n * 500 + Math.round(this.battle.life) * 10)
    const next = LEVELS[level.n]
    if (next) {
      this.sound.stamp()
      this.dawn = next.hour
      return this.enter(next, true, null)
    }
    this.sound.finish()
    this.battle.stop()
    this.aim(null)
    this.hud.banner('열 단계를 모두 마쳤습니다', `${level.place.name}에 도착했습니다`)
    const summary = this.summary(LEVELS.length)
    this.level = null
    this.hud.levelEnd(level.n, true, summary)
  }

  private drop(rammed: boolean) {
    if (!this.level || this.fall) return
    // 어느 높이에서든 3초쯤 떨어지도록 중력을 맞춘다.
    const h = Math.max(30, this.z - this.solid(this.x, this.y))
    this.fall = { t: 0, v: 12, g: Math.max(GRAVITY, (2 * (h + 12 * 3)) / 9), hit: 0, side: Math.random() < 0.5 ? -1 : 1 }
    this.battle.stop()
    this.battle.fire.boom(this.pos, this.move, 2.4, ['#ffffff', '#20242c', '#e8edf2'], this.lite)
    this.sound.boom(0.6)
    this.sound.plunge()
    this.hud.banner(rammed ? '들이받혔습니다' : '나래가 힘이 빠졌습니다', '나래가 떨어집니다')
  }

  /** 이긴 뒤에 여행으로 이어 간다. */
  carryOn() {
    this.battle.begin(this.drones ? 'trip' : 'off', this.heading)
  }

  private summary(stops = 0): Summary {
    return { minutes: this.spent / 60, km: this.flown / 1000, stops, ...this.battle.tally }
  }

  private place(x: number, y: number, above: number, heading: number) {
    this.x = x
    this.y = y
    this.heading = heading
    this.z = this.assets.terrain.at(x, y) + above
    this.speed = 30
    this.view.yaw = this.yaw = 0
    this.pos.set(x, this.z, -y)
    this.camera.position.set(x, this.z + 20, -y + 20)
  }

  /** 지도에서 고른 곳으로 구름을 지나 옮겨 간다. */
  async travel(place: Place) {
    if (this.busy || this.level) return
    this.busy = true
    this.hud.cover(true)
    await new Promise((r) => setTimeout(r, 420))
    if (this.disposed) return
    const { x, y } = spot(place)
    const a = Math.random() * 6.28
    this.place(x - Math.sin(a) * 620, y - Math.cos(a) * 620, place.id === 'lotte' ? 330 : 240, a)
    this.aim(place)
    this.battle.scatter()
    await this.settle()
    this.hud.cover(false)
    this.busy = false
  }

  /** 눈앞의 동네가 준비될 때까지 기다린다. */
  async settle(onProgress?: (ratio: number) => void) {
    const until = performance.now() + 20000
    const radius = this.lite ? 900 : 1500
    while (!this.disposed && performance.now() < until) {
      this.city.update(this.x, this.y, 30)
      const r = this.city.ready(this.x, this.y, radius)
      onProgress?.(r)
      if (r >= 1) break
      await new Promise((r2) => setTimeout(r2, 0))
    }
    for (let i = 0; i < 30; i++) this.life.update(0.05, this.time, this.x, this.y, 200, this.hour)
    this.last = performance.now()
  }

  aim(place: Place | null) {
    this.goalPlace = place
    this.beacon.visible = !!place
    this.hud.text('goal', place ? place.name : '자유롭게 나는 중')
    this.hud.text('count', this.level ? `${this.level.n}/${LEVELS.length}단계` : this.course ? `${Math.min(this.next + 1, this.course.stops.length)}/${this.course.stops.length}` : '')
    this.hud.text('distance', '')
    if (!place) {
      for (const ring of this.rings) ring.visible = false
      return
    }
    const g = spot(place)
    const ground = this.assets.terrain.at(g.x, g.y)
    this.beacon.position.set(g.x, ground, -g.y)
    this.beacon.scale.set(place.r * 0.42, 900, place.r * 0.42)
    // 가는 길에 바람 고리를 띄운다.
    const dx = g.x - this.x
    const dy = g.y - this.y
    const d = Math.hypot(dx, dy)
    const n = d < 900 ? 0 : Math.min(this.rings.length, Math.floor(d / 620))
    this.rings.forEach((ring, i) => {
      ring.visible = i < n
      if (i >= n) return
      const u = (i + 1) / (n + 1)
      const sway = Math.sin(i * 2.1 + d) * Math.min(160, d * 0.05)
      const x = this.x + dx * u - (dy / d) * sway
      const y = this.y + dy * u + (dx / d) * sway
      ring.position.set(x, this.assets.terrain.at(x, y) + 210 + 50 * Math.sin(i * 1.7), -y)
      ring.rotation.y = -Math.atan2(dx, dy)
    })
  }

  private arrive(place: Place) {
    this.stamps.add(place.id)
    this.sound.stamp()
    this.hud.stamp(place, false)
    if (this.course && place.id === this.course.stops[this.next]) {
      this.next++
      if (this.next >= this.course.stops.length) {
        const course = this.course
        this.course = null
        this.aim(null)
        this.sound.finish()
        this.hud.done(course, this.summary(course.stops.length))
      } else this.aim(PLACES.find((p) => p.id === this.course!.stops[this.next])!)
    } else if (place === this.goalPlace) this.aim(null)
  }

  // ---------- 조작 ----------
  start() {
    if (this.running || this.disposed) return
    this.sound.start()
    this.running = true
    this.last = performance.now()
    this.tuner.rest()
    cancelAnimationFrame(this.frame)
    this.frame = requestAnimationFrame(this.loop)
  }
  pause() {
    this.running = false
    this.sound.pause()
  }
  look(dx: number, dy: number) {
    this.yaw = clamp(this.yaw + dx, -Math.PI, Math.PI)
    this.pitch = clamp(this.pitch + dy, 0.12, 1.45)
    this.clickable = 2.5
  }
  flip() {
    this.top = !this.top
    this.pitch = this.top ? 1.3 : 0.56
  }
  lift(step: number) {
    this.z = clamp(this.z + step, 0, 3000)
  }

  async photo(): Promise<Blob | null> {
    this.sound.shutter()
    this.draw()
    return new Promise((resolve) => this.renderer.domElement.toBlob(resolve, 'image/jpeg', 0.92))
  }

  resize(width: number, height: number) {
    if (!width || !height) return
    this.width = width
    this.height = height
    this.camera.aspect = width / height
    this.camera.fov = width < height ? 68 : 56
    this.renderer.setSize(width, height, false)
    this.composer?.setPixelRatio(this.ratio)
    this.composer?.setSize(width, height)
    if (!this.running) this.draw()
  }

  // ---------- 한 프레임 ----------
  private loop = (now: number) => {
    if (!this.running || this.disposed) return
    this.frame = requestAnimationFrame(this.loop)
    if (this.tuner.skip(now)) return
    const real = (now - this.last) / 1000
    this.last = now
    this.step(clamp(real, 0.001, 0.06))
    this.draw()
    this.tuner.note(real)
  }

  /** 그래픽 단계(LOOKS)를 적용한다. */
  private adapt = (level: number) => {
    const look = LOOKS[this.lite ? 'lite' : 'full'][level]
    this.ratio = Math.min(window.devicePixelRatio || 1, look.ratio)
    this.renderer.setPixelRatio(this.ratio)
    this.city.reach = look.reach
    if (!look.bloom) {
      this.composer?.dispose()
      this.bloom?.dispose()
      this.composer = this.bloom = null
    }
    if (this.running) this.resize(this.width, this.height)
  }

  private solid(x: number, y: number) {
    let h = this.city.roofAt(x, y)
    for (const [name, lx, ly] of LANDMARKS) {
      const s = SOLID[name]
      if (s && Math.hypot(x - lx, y - ly) < s[0]) h = Math.max(h, s[1])
    }
    return this.assets.terrain.at(x, y) + h
  }

  step(dt: number) {
    const { hero, bird, view, fall, level } = this
    const input = fall ? { turn: 0, push: 0, rise: 0, boost: false, fire: false } : this.input
    // 부딪히는 순간은 잠깐 느리게 보여 준다.
    if (fall && fall.t < 0.16) dt *= 0.3
    const { terrain, models, info } = this.assets
    this.time += dt
    shared.uTime.value = this.time % 3600
    this.hour = (this.hour + this.flow * dt) % 24
    if (this.dawn !== null) {
      // 다음 단계의 시각까지 하늘이 빠르게 흐른다.
      if (this.hour < this.dawn) this.hour = Math.min(this.dawn, this.hour + dt * 0.3)
      else this.dawn = null
    }
    this.spent += dt

    const ground = terrain.at(this.x, this.y)
    const above = this.z - ground
    // 높이 날수록 땅이 천천히 지나가 보이므로 더 빠르게 난다.
    const cruise = 24 + Math.min(above, level ? 220 : 900) * 0.16
    this.boost = Math.max(0, this.boost - dt)
    const want = cruise * (input.push > 0 ? 0.7 + input.push * (level ? 0.6 : 1.1) : input.push < 0 ? 0.7 * (1 + input.push) : 0.7) * (input.boost ? (level ? 1.5 : 2.7) : 1) * (this.boost > 0 ? (level ? 1.5 : 2.2) : 1)
    this.speed += ((fall ? (fall.hit ? 0 : 16) : want) - this.speed) * damp(fall ? 4 : 1.5, dt)
    this.bank += (input.turn - this.bank) * damp(4, dt)
    this.heading += this.bank * dt * 1.05
    const sin = Math.sin(this.heading)
    const cos = Math.cos(this.heading)
    const ox = this.x
    const oy = this.y
    const oz = this.z
    this.x = clamp(this.x + sin * this.speed * dt, info.x0 + 900, info.x0 + info.cols * info.tile - 900)
    this.y = clamp(this.y + cos * this.speed * dt, info.y0 + 900, info.y0 + info.rows * info.tile - 900)
    this.flown += Math.hypot(this.x - ox, this.y - oy)
    this.z += input.rise * (18 + above * 0.32) * dt
    // 앞쪽 지붕보다 낮으면 바람이 밀어 올린다.
    let floor = 0
    for (const a of [0, 0.6, 1.3]) {
      const d = this.speed * a
      floor = Math.max(floor, this.solid(this.x + sin * d, this.y + cos * d) + 11)
    }
    // 날개가 옆 건물에 닿지 않게 양쪽도 살핀다.
    for (const s of [-6, 6]) floor = Math.max(floor, this.solid(this.x + cos * s, this.y - sin * s) + 6)
    if (this.z < floor) this.z += (floor - this.z) * damp(3.2, dt) + 4 * dt
    const roof = this.solid(this.x, this.y)
    this.z = clamp(this.z, roof + 6, Math.max(roof + 20, terrain.at(this.x, this.y) + (level ? LEVEL_TOP : TOP)))
    if (fall) {
      // 골목 사이에 끼지 않고 둘레에서 가장 높은 지붕에 내려앉는다.
      let top = roof
      for (let i = 0; i < 8; i++) top = Math.max(top, this.solid(this.x + Math.cos(i * 0.785) * 11, this.y + Math.sin(i * 0.785) * 11))
      this.z = this.sink(fall, dt, oz, top + 2.5)
    }
    const rising = input.rise
    this.tilt += ((rising > 0 ? 0.28 : rising < 0 ? -0.32 : 0) - (this.speed / 400) * 0.25 - this.tilt) * damp(3, dt)

    this.pos.set(this.x, this.z, -this.y)
    hero.position.copy(this.pos)
    hero.rotation.set(this.tilt, -this.heading, -this.bank * 0.62)
    if (fall) {
      // 처음에는 뒤로 젖혀졌다가 빙글빙글 돌며 머리부터 떨어진다.
      const u = Math.min(1, fall.t / 1.1)
      const still = fall.hit ? 1 : 0
      hero.rotation.set(still ? -0.12 : 0.9 * Math.sin(u * Math.PI) - u * 0.75, -this.heading - fall.side * fall.t * 2.1, still ? 0.35 * fall.side : fall.side * fall.t * 2.6)
    }
    this.steed.update(dt, { time: this.time, speed: this.speed, rise: input.rise, bank: this.bank, push: input.push, boost: input.boost || this.boost > 0, aim: this.battle.aim, fall: fall ? Math.min(1, fall.t * 3) : 0 })
    hero.updateMatrixWorld()
    this.move.set((this.x - ox) / dt, clamp((this.z - oz) / dt, -200, 200), -(this.y - oy) / dt)

    // 까치는 목적지 쪽으로 앞장선다.
    const g = this.goalPlace ? spot(this.goalPlace) : null
    const toward = g ? Math.atan2(g.x - this.x, g.y - this.y) : this.heading + Math.sin(this.time * 0.4) * 0.5
    const off = clamp(Math.atan2(Math.sin(toward - this.heading), Math.cos(toward - this.heading)), -1.2, 1.2)
    const bx = this.x + Math.sin(this.heading + off * 0.8 + 0.42) * 10.5
    const by = this.y + Math.cos(this.heading + off * 0.8 + 0.42) * 10.5
    const k = damp(7, dt)
    if (bird.position.distanceTo(this.pos) > 45) bird.position.set(bx, this.z, -by)
    bird.position.x += this.x - ox + (bx - bird.position.x) * k
    bird.position.z += -(this.y - oy) + (-by - bird.position.z) * k
    bird.position.y += (this.z + 3 + Math.sin(this.time * 2.3) * 0.25 - bird.position.y) * k
    bird.rotation.set(0.05, -(this.heading + off), -off * 0.3)
    const flap = Math.sin(this.time * 11) * (0.35 + 0.35 * Math.max(0, Math.sin(this.time * 0.9)))
    models.wingL.rotation.y = flap
    models.wingR.rotation.y = -flap
    models.wingL.rotation.z = -flap
    models.wingR.rotation.z = flap

    for (const ring of this.rings) {
      if (!ring.visible || ring.position.distanceTo(this.pos) > 26) continue
      ring.visible = false
      this.boost = 3.2
      this.battle.heal(12)
      this.sound.ring()
    }

    // 카메라
    this.clickable = Math.max(0, this.clickable - dt)
    const fighting = this.battle.fighting
    // 드론과 싸울 때는 앞쪽 하늘이 보이게 눈높이를 낮춘다.
    if (fall) {
      this.pitch += (0.82 - this.pitch) * damp(1.8, dt)
      this.lowered = true
    } else if (!this.clickable && !this.top && (fighting || this.lowered)) {
      this.pitch += ((fighting ? 0.2 : 0.56) - this.pitch) * damp(1.6, dt)
      this.lowered = fighting || this.pitch < 0.54
    }
    if (!this.clickable && (fighting || Math.abs(input.turn) > 0.1)) this.yaw += (0 - this.yaw) * damp(1.2, dt)
    view.yaw += (this.yaw - view.yaw) * damp(8, dt)
    view.pitch += (this.pitch - view.pitch) * damp(6, dt)
    const far = (fall ? 23 : this.top ? 42 : 25 + Math.min(7, this.speed * 0.022)) * (this.width < this.height ? 1.3 : 1)
    view.far += (far - view.far) * damp(3, dt)
    const a = this.heading + view.yaw - this.bank * 0.12
    const flat = Math.cos(view.pitch) * view.far
    const eye = this.camera.position
    eye.set(this.x - Math.sin(a) * flat, this.z + 1.2 + Math.sin(view.pitch) * view.far, -(this.y - Math.cos(a) * flat))
    eye.y = Math.max(eye.y, terrain.at(eye.x, -eye.z) + 4)
    const ahead = this.top ? 0 : 7
    this.camera.up.set(0, 1, 0)
    this.camera.lookAt(this.x + Math.sin(a) * ahead, this.z + (this.top ? 0 : 1.6), -(this.y + Math.cos(a) * ahead))
    this.camera.rotateZ(-this.bank * 0.06)
    const { shake } = this.battle
    if (shake > 0.01) {
      this.camera.rotateX(Math.sin(this.time * 61) * shake * 0.014)
      this.camera.rotateY(Math.sin(this.time * 53 + 1) * shake * 0.014)
    }
    this.camera.near = clamp(above * 0.012, 0.8, 4)
    this.camera.updateProjectionMatrix()
    this.camera.updateMatrixWorld()
    if (fall) this.trail(fall, dt)
    this.battle.update(dt, this.time, { x: this.x, y: this.y, z: this.z, heading: this.heading, speed: this.move, mouth: this.steed.mouth(this.mouth), fire: input.fire, camera: this.camera, solid: (x, y) => this.solid(x, y) })

    // 화면 가운데가 비추는 땅 둘레에 차와 사람을 둔다.
    const reach = clamp(above / Math.tan(clamp(view.pitch, 0.35, 1.4)), 0, 520)
    const fx = this.x + Math.sin(a) * reach
    const fy = this.y + Math.cos(a) * reach
    this.sky.focus.set(fx, terrain.at(fx, fy), -fy)
    this.sky.set(this.hour)
    this.sky.update(this.camera, this.time, above < 220 ? 420 : above < 550 ? 800 : 1400)
    this.city.update(this.x, this.y, 5)
    this.life.update(dt, this.time, fx, fy, above, this.hour)
    if (this.bloom) this.bloom.strength = 0.12 + shared.uNight.value * 0.5

    if (level) {
      const s = spot(level.place)
      if (!fall && this.level && Math.hypot(s.x - this.x, s.y - this.y) < level.place.r) this.clearLevel(level)
      return this.report(above)
    }
    if (fall) return
    for (const p of PLACES) {
      if (this.stamps.has(p.id) && p !== this.goalPlace) continue
      const s = spot(p)
      if (Math.hypot(s.x - this.x, s.y - this.y) < p.r && above < 620) {
        this.arrive(p)
        break
      }
    }
    this.report(above)
  }

  // ---------- 추락 ----------
  private sink(fall: NonNullable<Game['fall']>, dt: number, z: number, floor: number) {
    fall.t += dt
    if (fall.hit) {
      fall.hit += dt
      if (fall.hit > 1.3 && this.level) {
        const { n } = this.level
        this.level = null
        this.hud.levelEnd(n, false, this.summary(n - 1))
      }
      return floor
    }
    fall.v += fall.g * dt
    const next = z - fall.v * dt
    if (next > floor && fall.t < 5) return next
    // 땅에 닿으면 흙먼지가 인다. 나래는 다치지 않고 다시 난다.
    fall.hit = 0.001
    this.battle.shake = 1
    this.sound.boom(0.9)
    for (let i = 0; i < (this.lite ? 22 : 44); i++) {
      const a = (i / 44) * 12.57 + Math.random()
      const v = 9 + Math.random() * 16
      this.battle.fire.add(SMOKE, this.x + Math.cos(a) * 3, floor, -this.y + Math.sin(a) * 3, Math.cos(a) * v, 2 + Math.random() * 7, Math.sin(a) * v, 1.2 + Math.random() * 0.9, 3, 9, 1.4, 1)
    }
    return floor
  }

  private trail(fall: NonNullable<Game['fall']>, dt: number) {
    if (fall.hit) return
    const { fire } = this.battle
    const { x, y, z } = this.pos
    const r = () => (Math.random() - 0.5) * 5
    if (Math.random() < dt * 20) fire.add(SMOKE, x + r(), y + 5, z + r(), 0, -fall.v * 0.1, 0, 1.3, 1, 4, 0.8, 3)
    if (Math.random() < dt * 22) fire.add(SPARK, x + r(), y + r(), z + r(), r() * 3, -fall.v * 0.5, r() * 3, 0.8, 0.5, 0.15, 0.5, -6)
  }

  private report(above: number) {
    const { hud } = this
    const h = Math.floor(this.hour)
    hud.text('clock', `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(Math.floor(((this.hour % 1) * 60) / 5) * 5).padStart(2, '0')}`)
    hud.text('height', `${Math.round(above / 5) * 5}m`)
    hud.text('speed', `${Math.round((this.speed * 3.6) / 5) * 5}km/h`)
    this.sound.blow(clamp(this.speed / 320, 0, 1))
    const g = this.goalPlace ? spot(this.goalPlace) : null
    if (g && this.goalPlace && !this.fall) {
      const d = Math.hypot(g.x - this.x, g.y - this.y)
      hud.text('distance', d < 1000 ? `${Math.round(d / 10) * 10}m` : `${(d / 1000).toFixed(1)}km`)
      const v = new Vector3(g.x, this.beacon.position.y + Math.max(40, Math.min(this.z - this.beacon.position.y, 160)), -g.y).project(this.camera)
      const behind = v.z > 1
      hud.marker(clamp((v.x * 0.5 + 0.5) * (behind ? -1 : 1) + (behind ? 1 : 0), 0.05, 0.95), behind ? 0.9 : clamp(0.5 - v.y * 0.5, 0.14, 0.9), true, behind)
    } else hud.marker(0, 0, false, false)
    hud.map(this.x, this.y, this.heading, g)
  }

  draw() {
    if (this.disposed) return
    if (this.composer) this.composer.render()
    else this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.running = false
    cancelAnimationFrame(this.frame)
    this.sound.stop()
    this.life.dispose()
    this.battle.dispose()
    this.city.dispose()
    this.sky.dispose()
    for (const mesh of [this.beacon, ...this.rings]) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    for (const mesh of Object.values(this.assets.models)) mesh.geometry.dispose()
    for (const m of this.materials) m.dispose()
    this.assets.map.dispose()
    this.bloom?.dispose()
    this.composer?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}
