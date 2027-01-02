import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, ExtrudeGeometry, Group, HalfFloatType, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, NormalBlending, PCFShadowMap, PerspectiveCamera,
  Points, Quaternion, Scene, ShaderMaterial, Shape, SpotLight, TorusGeometry, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer, BoxGeometry
} from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Car, collide, type Drive } from './car'
import { CARS, COLORS, RIVAL_NAMES, TRAFFIC, carOf, clockOf, type Course } from './cars'
import { IslandMap, Track, random, type Edge } from './map'
import { Tuner } from '../lib/tuner'
import { CarView, loadModels, type Model } from './models'
import { Sky, shared, type Hour } from './sky'
import { Sound } from './sound'
import { World } from './world'

export type Result = { place: number; time: number; best: number; rows: { name: string; time: number | null; me: boolean }[] }
export type Hud = {
  text: (key: string, value: string) => void
  bar: (key: string, ratio: number, on: boolean) => void
  pop: (text: string, big?: boolean) => void
  /** 가운데 큰 글씨 */
  call: (text: string) => void
  show: (key: string, on: boolean) => void
  earn: (shells: number) => void
  gate: (index: number, kmh: number) => void
  done: (course: Course, result: Result) => void
  map: (x: number, z: number, turn: number, dots: { x: number; z: number; color: string }[], track: Track | null) => void
}
export type Input = Drive & { back: boolean }

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
/** 빠르게 지나면 상을 주는 바람문. [길 시작, 길 끝, 이름] */
export const GATES: [string, string, string][] = [['g43', 'e3', '큰다리'], ['g23', 'g33', '바닷가 큰길'], ['w2', 'w3', '서쪽 해안'], ['m2', 'n2', '풍차 고개'], ['e1', 'e2', '부두 큰길'], ['g20', 'g21', '빌딩숲']]
export const GATE_STEPS = [110, 150, 190]
export const GATE_PRIZE = 80
type Rival = { car: Car; view: CarView; name: string; color: string; at: number; lane: number; stuck: number; time: number | null; skill: number; phase: number }
type Traffic = { car: Car; view: CarView; edge: Edge; out: boolean; s: number; wait: number; hurt: number; passed: boolean; on: boolean }

/** 그래픽 단계. ratio: 화면 배율, shade: 도시의 그림자(끄면 차 그림자만 남는다), bloom: 빛 번짐 */
const LOOKS = {
  lite: [
    { ratio: 1.4, shade: true, bloom: false },
    { ratio: 1.1, shade: true, bloom: false },
    { ratio: 0.9, shade: false, bloom: false },
    { ratio: 0.7, shade: false, bloom: false }
  ],
  full: [
    { ratio: 1.6, shade: true, bloom: true },
    { ratio: 1, shade: true, bloom: true },
    { ratio: 1, shade: true, bloom: false },
    { ratio: 1, shade: false, bloom: false }
  ]
}

export class Game {
  readonly input: Input = { gas: 0, steer: 0, hand: false, boost: false, back: false }
  readonly sound = new Sound()
  readonly map = new IslandMap()
  mode: 'garage' | 'free' | 'race' = 'garage'
  cam = 0
  private scene = new Scene()
  private camera = new PerspectiveCamera(60, 16 / 9, 0.3, 9000)
  private composer: EffectComposer | null = null
  private sky: Sky
  private world: World
  private me!: Car
  private view!: CarView
  private rivals: Rival[] = []
  private traffic: Traffic[] = []
  private course: Course | null = null
  private track: Track | null = null
  private at = 0
  private clock = 0
  private count = 0
  private ended = false
  private records: Record<string, number> = {}
  private lost = 0
  private shells!: InstancedMesh
  private shellAt: { x: number; y: number; z: number; gone: number }[] = []
  private chevrons!: InstancedMesh
  private arch = new Group()
  private gates: { x: number; z: number; tx: number; tz: number; half: number; side: number; group: Group }[] = []
  private lamp = new SpotLight('#ffeccb', 0, 90, 0.5, 0.6, 1.1)
  private puffs!: Puffs
  private skids!: Skids
  private look = new Vector3()
  private eye = new Vector3()
  private shake = 0
  private drift = 0
  private orbit = 0.6
  private time = 0
  private last = 0
  private frame = 0
  private tuner: Tuner
  private ratio = 1
  private size = [1, 1]
  private disposed = false
  private m = new Matrix4()
  private q = new Quaternion()
  private v = new Vector3()
  private one = new Vector3(1, 1, 1)
  private far = 0
  running = false

  static async create(canvas: HTMLCanvasElement, hud: Hud, lite: boolean, onProgress: (ratio: number) => void) {
    const renderer = new WebGLRenderer({ canvas, antialias: lite, powerPreference: 'high-performance' })
    try {
      const models = await loadModels(lite, (r) => onProgress(r * 0.7))
      await new Promise((r) => setTimeout(r, 30))
      const game = new Game(renderer, models, hud, lite)
      onProgress(0.9)
      return game
    } catch (error) {
      renderer.dispose()
      renderer.forceContextLoss()
      throw error
    }
  }

  private constructor(private renderer: WebGLRenderer, private models: Record<string, Model>, private hud: Hud, private lite: boolean) {
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFShadowMap
    this.sky = new Sky(this.scene, renderer, lite)
    this.world = new World(this.scene, this.map, lite)
    this.puffs = new Puffs(this.scene, lite ? 90 : 220)
    this.skids = new Skids(this.scene, this.map)
    if (!lite) {
      this.composer = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 }))
      this.composer.addPass(new RenderPass(this.scene, this.camera))
      this.composer.addPass(new UnrealBloomPass(new Vector2(4, 4), 0.28, 0.5, 0.95))
      this.composer.addPass(new OutputPass())
    }
    this.tuner = new Tuner('race', LOOKS[lite ? 'lite' : 'full'].length, lite, this.adapt)
    this.adapt(this.tuner.level)
    this.scene.add(this.lamp, this.lamp.target)
    this.makeShells()
    this.makeGuides()
    this.makeTraffic()
    this.setHour('dusk')
    this.setCar('pebble', CARS[0].color)
    this.garage()
  }

  setHour(hour: Hour) {
    this.sky.set(hour)
  }
  setCar(id: string, color: string) {
    const old = this.me
    if (this.view) this.scene.remove(this.view.group)
    this.view = new CarView(this.models[id], color)
    this.me = new Car(carOf(id), this.map, this.view.length / 2)
    if (old) this.me.put(old.x, old.z, old.turn)
    this.view.update(this.me)
    this.scene.add(this.view.group)
  }
  setColor = (color: string) => this.view.setColor(color)

  /** 바닷가 전망 자리에 차를 세워 놓고 둘러본다 */
  garage() {
    this.mode = 'garage'
    this.clearRace()
    this.me.put(-178, 694, 2.05)
    for (const t of this.traffic) this.hide(t)
    this.skids.clear()
  }
  free() {
    this.mode = 'free'
    this.clearRace()
    const [x, z] = [-250, 644.5]
    this.me.put(x, z, -Math.PI / 2)
    this.me.boost = 1
    this.settle()
  }
  race(course: Course) {
    this.clearRace()
    this.mode = 'race'
    this.course = course
    const track = (this.track = new Track(this.map, course.nodes))
    // 출발선은 곧은 곳에 둔다.
    let start = 0
    let calm = 1e9
    for (let i = 0; i < track.n; i += 2) {
      let bend = 0
      for (let k = -14; k < 20; k++) bend += Math.abs(track.bend[(i + k + track.n) % track.n])
      if (bend < calm - 0.02) (calm = bend), (start = i)
    }
    this.begin = start
    const grid = (row: number, side: number, car: Car) => {
      const i = (start - 3 - row * 2 + track.n) % track.n
      const o = side * 2.7
      car.put(track.x[i] - track.tz[i] * o, track.z[i] + track.tx[i] * o, Math.atan2(-track.tx[i], -track.tz[i]))
      return i - start - (i > start ? track.n : 0)
    }
    course.rivals.forEach((id, k) => {
      const color = COLORS[(k * 3 + course.id.length) % COLORS.length]
      const view = new CarView(this.models[id], color)
      const car = new Car(carOf(id), this.map, view.length / 2)
      car.boost = 0
      const at = grid(Math.floor(k / 2), k % 2 ? 1 : -1, car)
      this.rivals.push({ car, view, name: RIVAL_NAMES[k], color, at, lane: k % 2 ? 2 : -2, stuck: 0, time: null, skill: course.skill * (1.035 - k * 0.02), phase: k * 2.1 })
      this.scene.add(view.group)
      view.update(car)
    })
    this.at = grid(2, 1, this.me)
    this.me.boost = 0.6
    this.count = 3.6
    this.clock = 0
    this.ended = false
    this.lost = 0
    for (const t of this.traffic) this.hide(t)
    this.arch.visible = true
    this.arch.position.set(track.x[start], this.map.ground(track.x[start], track.z[start], this.map.near(track.x[start], track.z[start])), track.z[start])
    this.arch.rotation.y = Math.atan2(-track.tx[start], -track.tz[start])
    this.skids.clear()
    this.settle()
  }
  private begin = 0
  private clearRace() {
    for (const r of this.rivals) this.scene.remove(r.view.group)
    this.rivals = []
    this.course = this.track = null
    this.arch.visible = false
    this.chevrons.visible = false
    this.drift = 0
  }
  private settle() {
    this.view.update(this.me)
    const { x, z, y, turn } = this.me
    this.eye.set(x + Math.sin(turn) * 7, y + 3, z + Math.cos(turn) * 7)
    this.look.set(x, y + 1, z)
    this.far = 0
  }

  // ───────── 준비물
  private makeShells() {
    // 가리비 모양 조개
    const s = new Shape()
    s.moveTo(-0.16, -0.5)
    const fine = this.lite ? 14 : 28
    for (let i = 0; i <= fine; i++) {
      const a = Math.PI * (1.08 - (i / fine) * 1.16)
      const r = 0.56 + 0.035 * Math.cos(i * (this.lite ? 3.6 : 1.8))
      s.lineTo(Math.cos(a) * r, -0.1 + Math.sin(a) * r)
    }
    s.lineTo(0.16, -0.5)
    const g = new ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: this.lite ? 1 : 2 }).translate(0, 0, -0.05)
    const ribs = [-0.9, -0.45, 0, 0.45, 0.9].flatMap((a) => [-1, 1].map((d) => new BoxGeometry(0.045, 0.74, 0.03).translate(0, 0.32, 0).rotateZ(-a * 0.72).translate(0, -0.42, d * 0.13).toNonIndexed()))
    const geo = mergeGeometries([g, ...ribs])
    const rnd = random(31)
    for (const e of this.map.edges) {
      for (let s0 = 36; s0 < e.length - 60; s0 += 110 + rnd() * 70) {
        const lane = (rnd() - 0.5) * e.half * 1.1
        for (let k = 0; k < 5; k++) {
          const i = Math.round((s0 + k * 7) / 5)
          const [x, z, tx, tz] = this.map.at(e, i)
          const px = x - tz * lane
          const pz = z + tx * lane
          this.shellAt.push({ x: px, z: pz, y: this.map.ground(px, pz, this.map.near(px, pz)) + 0.95, gone: 0 })
        }
      }
    }
    // 발판 너머와 모래밭
    for (const r of this.map.ramps) for (let k = 1; k < 6; k++) this.shellAt.push({ x: r.x - Math.sin(r.turn) * (4 + k * 5), z: r.z - Math.cos(r.turn) * (4 + k * 5), y: this.map.height(r.x, r.z) + 3.2 + Math.sin((k / 6) * Math.PI) * 2, gone: 0 })
    this.shells = new InstancedMesh(geo, new MeshStandardMaterial({ color: '#ff9f8a', roughness: 0.3, metalness: 0.1, emissive: '#ff6a55', emissiveIntensity: 0.45 }), this.shellAt.length)
    this.shells.instanceMatrix.setUsage(DynamicDrawUsage)
    this.shells.frustumCulled = false
    this.scene.add(this.shells)
  }
  private makeGuides() {
    const arrow = new Shape()
    ;[[-1.5, -1.9], [0, 0.6], [1.5, -1.9], [1.5, -0.5], [0, 2.1], [-1.5, -0.5]].forEach(([x, y], i) => (i ? arrow.lineTo(x, y) : arrow.moveTo(x, y)))
    const flat = new ExtrudeGeometry(arrow, { depth: 0.01, bevelEnabled: false }).rotateX(-Math.PI / 2)
    this.chevrons = new InstancedMesh(flat, new MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false }), 22)
    this.chevrons.frustumCulled = false
    for (let i = 0; i < 22; i++) this.chevrons.setColorAt(i, new Color('#fff'))
    this.scene.add(this.chevrons)
    // 출발과 도착 문: 물결무늬 띠
    const dark = new MeshStandardMaterial({ color: '#1d2336', roughness: 0.5 })
    const coral = new MeshStandardMaterial({ color: '#ef5b4c', emissive: '#ef5b4c', emissiveIntensity: 0.35, roughness: 0.5 })
    const white = new MeshStandardMaterial({ color: '#f6f2e8', emissive: '#f6f2e8', emissiveIntensity: 0.25, roughness: 0.5 })
    const post = new BoxGeometry(0.7, 8, 0.7)
    for (const x of [-10.5, 10.5]) this.arch.add(new Mesh(post.clone().translate(x, 4, 0), coral))
    this.arch.add(new Mesh(new BoxGeometry(22, 1.8, 0.7).translate(0, 7.6, 0), dark))
    for (let k = 0; k < 11; k++) for (const s of [-1, 1]) this.arch.add(new Mesh(new TorusGeometry(0.75, 0.15, 6, 14, Math.PI).translate(-9 + k * 1.8, 7.35, s * 0.4), k % 2 ? coral : white))
    for (let k = 0; k < 18; k++) for (const j of [0, 1]) if ((k + j) % 2) this.arch.add(new Mesh(new BoxGeometry(1, 0.02, 1).translate(-8.5 + k, 0.03, j - 0.5), white))
    this.arch.traverse((o) => (o.castShadow = true))
    this.scene.add(this.arch)
    // 바람문: 바람개비 달린 고리
    GATES.forEach(([a, b]) => {
      const e = this.map.edges.find((v) => (v.a === a && v.b === b) || (v.a === b && v.b === a))!
      const i = Math.floor(e.n / 2)
      const [x, z, tx, tz] = this.map.at(e, i)
      const group = new Group()
      const teal = new MeshStandardMaterial({ color: '#35c9bb', emissive: '#25b7ab', emissiveIntensity: 0.7, roughness: 0.4 })
      group.add(new Mesh(new TorusGeometry(e.half + 1.2, 0.35, 8, 40, Math.PI), teal))
      for (const s of [-1, 1]) {
        const pin = new Group()
        for (let k = 0; k < 4; k++) pin.add(new Mesh(new BoxGeometry(0.7, 1.9, 0.08).translate(0.35, 1, 0).rotateZ((k * Math.PI) / 2), k % 2 ? white : coral))
        pin.position.set(s * (e.half + 1.2) * 0.72, (e.half + 1.2) * 0.72, 0)
        pin.name = 'pin'
        group.add(pin)
      }
      group.position.set(x, this.map.ground(x, z, this.map.near(x, z)), z)
      group.rotation.y = Math.atan2(tx, tz)
      this.scene.add(group)
      this.gates.push({ x, z, tx, tz, half: e.half, side: 0, group })
    })
  }
  private makeTraffic() {
    const rnd = random(12)
    const tones = ['#c9ced6', '#5b6472', '#e9e4da', '#8a3b3b', '#3f5f7a', '#d9b25a', '#4f7a62']
    for (let i = 0; i < (this.lite ? 9 : 18); i++) {
      const id = TRAFFIC[i % TRAFFIC.length]
      const view = new CarView(this.models[id], tones[Math.floor(rnd() * tones.length)])
      const car = new Car(CARS[0], this.map, view.length / 2)
      const t: Traffic = { car, view, edge: this.map.edges[0], out: true, s: 0, wait: 0, hurt: 0, passed: false, on: false }
      this.hide(t)
      this.scene.add(view.group)
      this.traffic.push(t)
    }
  }
  private hide(t: Traffic) {
    t.on = false
    t.view.group.visible = false
  }

  // ───────── 한 걸음
  /** 길을 벗어났을 때 길 위로 되돌린다 */
  rescue() {
    const { me, track } = this
    if (track) {
      const i = ((this.begin + this.at) % track.n + track.n) % track.n
      me.put(track.x[i], track.z[i], Math.atan2(-track.tx[i], -track.tz[i]))
    } else {
      let best = 1e12
      let spot: [number, number, number, number] = [-250, 640, 1, 0]
      for (const e of this.map.edges) for (let i = 2; i < e.n - 2; i += 2) {
        const d = (e.pts[i * 3] - me.x) ** 2 + (e.pts[i * 3 + 2] - me.z) ** 2
        if (d < best) (best = d), (spot = this.map.at(e, i))
      }
      const way = -Math.sin(me.turn) * spot[2] - Math.cos(me.turn) * spot[3] < 0 ? -1 : 1
      me.put(spot[0] - spot[3] * 3 * way, spot[1] + spot[2] * 3 * way, Math.atan2(-spot[2] * way, -spot[3] * way))
    }
    this.lost = 0
    this.settle()
  }

  step(dt: number) {
    this.time += dt
    shared.uTime.value = this.time
    const { me } = this
    if (this.mode === 'garage') {
      this.orbit += dt * 0.16
      this.view.update(me)
      this.world.update(dt, me.x, me.z)
      this.spinThings(dt)
      return
    }
    if (this.input.back) {
      this.input.back = false
      this.rescue()
    }
    const wait = this.count > 0
    if (this.mode === 'race' && wait) {
      const before = Math.ceil(this.count)
      this.count -= dt
      const now = Math.ceil(this.count)
      if (now !== before) {
        this.hud.call(now > 0 ? String(now) : '출발')
        this.sound.count(now <= 0)
      }
    }
    const idle: Drive = { gas: 0, steer: 0, hand: true, boost: false }
    // 물리 계산은 잘게 나눠 프레임이 느려도 같은 움직임이 되게 한다.
    const n = Math.max(1, Math.ceil(dt / 0.0085))
    for (let k = 0; k < n; k++) {
      me.step(dt / n, wait ? idle : this.ended ? this.autopilot() : this.input)
      for (const r of this.rivals) r.car.step(dt / n, wait ? idle : this.think(r, dt / n))
      for (const r of this.rivals) {
        const hit = collide(me, r.car)
        if (hit > 1.5) this.hit(hit)
        for (const o of this.rivals) if (o !== r && o.phase > r.phase) collide(r.car, o.car)
      }
    }
    if (me.bump > 2.5) this.hit(me.bump)
    me.bump = 0
    if (me.landed > 6) {
      this.sound.crash(0.15)
      this.shake = Math.max(this.shake, 0.18)
      this.puff(3, '#cbb58f')
    }
    me.landed = 0
    if (me.grounded && Math.abs(me.fwd) > 5) {
      const s = Math.sin(me.turn)
      const c = Math.cos(me.turn)
      if (me.near && Math.abs(me.near.dist - me.near.edge.half - 1.5) < 2.6 && this.world.knock(me.x - s * 1.4, me.z - c * 1.4, me.vx, me.vz)) {
        this.sound.crash(0.3)
        this.shake = 0.15
      }
    }
    if (me.y < 0.2 && this.map.inland(me.x, me.z) < -4 && me.near?.edge.kind !== 'bridge') this.rescue(), this.hud.pop('바다에서 건져 드렸어요')
    if (Math.abs(me.x) > 1480 || me.y < -5) this.rescue()

    if (this.mode === 'race') this.racing(dt, wait)
    else {
      this.drive(dt)
      this.passGates()
    }
    this.score(dt)
    this.collect()
    this.spinThings(dt)
    this.effects(dt)
    this.view.update(me)
    for (const r of this.rivals) r.view.update(r.car)
    this.world.update(dt, me.x, me.z)
    this.chase(dt)
    this.sound.drive(me.fwd / me.top, wait ? 0 : Math.max(0, this.input.gas), me.grounded ? Math.abs(me.slip) : 0, me.boosting, me.spec.id === 'bolt')
    this.show()
  }

  private hit(power: number) {
    const k = clamp(power / 22, 0, 1)
    if (this.shake < 0.05 || k > 0.3) this.sound.crash(k)
    this.shake = Math.max(this.shake, k * 0.7)
    if (this.drift > 0) {
      this.drift = 0
      this.hud.show('drift', false)
    }
  }

  /** 길 가운데 선을 따라가는 운전. lane은 오른쪽으로 비켜 달리는 거리 */
  private follow(car: Car, at: number, lane: number, skill: number): Drive {
    const t = this.track!
    const n = t.n
    const v = Math.max(0, car.fwd)
    const base = this.begin + at
    const i = (((base + Math.round(2 + v * 0.13)) % n) + n) % n
    const gx = t.x[i] - t.tz[i] * lane
    const gz = t.z[i] + t.tx[i] * lane
    const want = Math.atan2(-(gx - car.x), -(gz - car.z))
    const steer = clamp(-wrap(want - car.turn) * 2.7, -1, 1)
    // 앞으로 굽은 곳에서 낼 수 있는 속도와 거기까지 줄일 수 있는 속도를 견준다.
    let limit = 200
    for (let k = 0; k < 44; k += 2) {
      const b = Math.abs(t.bend[(((base + k) % n) + n) % n])
      const corner = Math.sqrt((car.spec.grip * 0.95 * skill) / Math.max(b, 0.0012))
      limit = Math.min(limit, Math.sqrt(corner * corner + 2 * 13 * Math.max(0, k * t.step - 6)))
    }
    return { gas: v > limit + 1.5 ? -1 : v > limit ? 0 : 1, steer, hand: false, boost: false }
  }
  private autopilot() {
    return this.follow(this.me, this.at, 0, 0.75)
  }
  private think(r: Rival, dt: number): Drive {
    const t = this.track!
    r.at = t.follow(this.begin + r.at, r.car.x, r.car.z, 2, 6).at - this.begin
    // 너무 멀어지면 조금 기다려 주고, 뒤처지면 조금 서두른다.
    const gap = (this.at - r.at) * t.step
    r.car.tune = (0.9 + 0.1 * r.skill) * (1 + clamp(gap / 900, -0.07, 0.07))
    // 앞차는 비켜 간다.
    let lane = Math.sin(this.time * 0.13 + r.phase) * 2.4
    for (const o of [this.me, ...this.rivals.map((v) => v.car)]) {
      if (o === r.car) continue
      const dx = o.x - r.car.x
      const dz = o.z - r.car.z
      const ahead = -Math.sin(r.car.turn) * dx - Math.cos(r.car.turn) * dz
      const side = Math.cos(r.car.turn) * dx - Math.sin(r.car.turn) * dz
      if (ahead > 1 && ahead < 16 && Math.abs(side) < 2.6) lane = r.lane + (side > 0 ? -3.4 : 3.4)
    }
    r.lane += (clamp(lane, -4.6, 4.6) - r.lane) * (1 - Math.exp(-dt * 2.2))
    const d = this.follow(r.car, r.at, r.lane, r.skill + clamp(gap / 1500, -0.05, 0.06))
    r.stuck = Math.abs(r.car.fwd) < 2 ? r.stuck + dt : 0
    if (r.stuck > 2.2) {
      const i = (((this.begin + r.at) % t.n) + t.n) % t.n
      r.car.put(t.x[i], t.z[i], Math.atan2(-t.tx[i], -t.tz[i]))
      r.stuck = 0
    }
    return d
  }

  private racing(dt: number, wait: boolean) {
    const t = this.track!
    const course = this.course!
    const total = t.n * course.laps
    if (!wait) this.clock += dt
    const near = t.follow(this.begin + this.at, this.me.x, this.me.z)
    const off = near.dist > 32
    if (!off) this.at = near.at - this.begin
    const i = ((near.at % t.n) + t.n) % t.n
    const wrong = !wait && this.me.fwd > 4 && -Math.sin(this.me.turn) * t.tx[i] - Math.cos(this.me.turn) * t.tz[i] < -0.5
    this.lost = off || wrong ? this.lost + dt : 0
    this.hud.show('lost', this.lost > 1.2 && !this.ended)
    for (const r of this.rivals) if (r.time === null && r.at >= total) r.time = this.clock
    if (!this.ended && this.at >= total) {
      this.ended = true
      const place = 1 + this.rivals.filter((r) => r.time !== null).length
      const old = this.records[course.id]
      const rows = [
        ...this.rivals.filter((r) => r.time !== null).sort((a, b) => a.time! - b.time!).map((r) => ({ name: r.name, time: r.time, me: false })),
        { name: '나', time: this.clock, me: true },
        ...this.rivals.filter((r) => r.time === null).sort((a, b) => b.at - a.at).map((r) => ({ name: r.name, time: null, me: false }))
      ]
      this.records[course.id] = Math.min(old ?? 1e9, this.clock)
      this.sound.finish()
      this.hud.call(`${place}등`)
      this.hud.done(course, { place, time: this.clock, best: this.records[course.id], rows })
    }
    // 길바닥 화살표: 굽은 곳이 빠를수록 붉어진다.
    this.chevrons.visible = !this.ended
    const from = Math.ceil((this.begin + this.at + 3) / 3) * 3
    const v = Math.max(18, this.me.fwd)
    for (let k = 0; k < 22; k++) {
      const a = (((from + k * 3) % t.n) + t.n) % t.n
      let bend = 0
      for (let j = -2; j < 5; j++) bend = Math.max(bend, Math.abs(t.bend[(a + j + t.n) % t.n]))
      const safe = Math.sqrt(this.me.spec.grip / Math.max(bend, 0.0005))
      const x = t.x[a]
      const z = t.z[a]
      this.q.setFromAxisAngle(this.v.set(0, 1, 0), Math.atan2(-t.tx[a], -t.tz[a]))
      this.m.compose(this.v.set(x, this.map.ground(x, z, this.map.near(x, z)) + 0.06, z), this.q, this.one)
      this.chevrons.setMatrixAt(k, this.m)
      this.chevrons.setColorAt(k, paint.set(v > safe * 1.25 ? '#ff4a3a' : v > safe * 0.95 ? '#ffb52e' : '#37e0c8'))
    }
    this.chevrons.instanceMatrix.needsUpdate = true
    this.chevrons.instanceColor!.needsUpdate = true
  }
  setRecords(records: Record<string, number>) {
    this.records = { ...records }
  }

  /** 자유 주행 때 길에 다니는 차 */
  private drive(dt: number) {
    const { me } = this
    for (const t of this.traffic) {
      const gap = Math.hypot(t.car.x - me.x, t.car.z - me.z)
      if (!t.on || gap > 330) {
        this.spawn(t)
        continue
      }
      const c = t.car
      if (t.hurt > 0) {
        t.hurt -= dt
        c.step(dt, { gas: 0, steer: 0, hand: true, boost: false })
      } else {
        // 오른쪽 차로의 8m 앞을 보고 간다.
        const e = t.edge
        t.s += Math.max(0, c.fwd) * dt
        if (t.s > e.length - 7) {
          const name = t.out ? e.b : e.a
          const links = this.map.links[name].filter((l) => l.edge !== e)
          const next = links[Math.floor(Math.random() * links.length)] ?? { edge: e, out: !t.out }
          t.edge = next.edge
          t.out = next.out
          t.s = 0
        }
        const s = Math.min(t.edge.length, t.s + 9)
        const i = Math.round((t.out ? s : t.edge.length - s) / 5)
        const [x, z, tx, tz] = this.map.at(t.edge, i)
        const way = t.out ? 1 : -1
        const o = t.edge.half * 0.5 * way
        const want = Math.atan2(-(x - tz * o - c.x), -(z + tx * o - c.z))
        const diff = wrap(want - c.turn)
        let limit = Math.abs(diff) > 0.35 ? 6 : 12.5
        for (const other of [me, ...this.traffic.filter((v) => v.on && v !== t).map((v) => v.car)]) {
          const dx = other.x - c.x
          const dz = other.z - c.z
          const ahead = -Math.sin(c.turn) * dx - Math.cos(c.turn) * dz
          const side = Math.cos(c.turn) * dx - Math.sin(c.turn) * dz
          if (ahead > 0 && ahead < 15 && Math.abs(side) < 1.9) limit = Math.min(limit, t.wait > 4 ? 3 : Math.max(0, (ahead - 6.5) * 1.1))
        }
        t.wait = limit < 1 ? t.wait + dt : Math.max(0, t.wait - dt * 0.5)
        c.step(dt, { gas: clamp((limit - c.fwd) * 0.5, -0.7, 0.45), steer: clamp(-diff * 2.4, -1, 1), hand: false, boost: false })
      }
      c.bump = 0
      t.view.update(c)
      const hit = collide(me, c)
      if (hit > 2) {
        this.hit(hit)
        t.hurt = 2.6
        t.passed = true
      } else if (!t.passed && gap < 3.6 && Math.abs(me.fwd) > 23 && Math.hypot(me.vx - c.vx, me.vz - c.vz) > 12) {
        t.passed = true
        this.hud.pop('아슬아슬 +5')
        this.hud.earn(5)
      } else if (gap > 30) t.passed = false
    }
  }
  private spawn(t: Traffic) {
    const { me } = this
    for (let k = 0; k < 8; k++) {
      const e = this.map.edges[Math.floor(Math.random() * this.map.edges.length)]
      const i = 3 + Math.floor(Math.random() * (e.n - 6))
      const [x, z, tx, tz] = this.map.at(e, i)
      const d = Math.hypot(x - me.x, z - me.z)
      const front = -Math.sin(me.turn) * (x - me.x) - Math.cos(me.turn) * (z - me.z)
      if (d > 310 || d < (front > 0 ? 190 : 90)) continue
      const out = Math.random() < 0.5
      const way = out ? 1 : -1
      const px = x - tz * e.half * 0.5 * way
      const pz = z + tx * e.half * 0.5 * way
      if (this.traffic.some((o) => o.on && o !== t && Math.hypot(o.car.x - px, o.car.z - pz) < 14)) continue
      t.car.put(px, pz, Math.atan2(-tx * way, -tz * way))
      t.car.vx = tx * way * 10
      t.car.vz = tz * way * 10
      Object.assign(t, { edge: e, out, s: out ? i * 5 : e.length - i * 5, on: true, wait: 0, hurt: 0, passed: false })
      t.view.group.visible = true
      t.view.update(t.car)
      return
    }
    this.hide(t)
  }

  private passGates() {
    const { me } = this
    this.gates.forEach((g, i) => {
      const dx = me.x - g.x
      const dz = me.z - g.z
      const side = Math.sign(dx * g.tx + dz * g.tz) || 1
      if (g.side && side !== g.side && Math.hypot(dx, dz) < g.half + 2) {
        const kmh = Math.round(Math.hypot(me.vx, me.vz) * 3.6)
        this.hud.pop(`${GATES[i][2]} 바람문 ${kmh}km/h`, true)
        this.hud.gate(i, kmh)
      }
      g.side = side
    })
  }

  private score(dt: number) {
    const { me } = this
    if (this.ended) return
    if (me.drifting && me.grounded && Math.abs(me.slip) > 3) {
      this.drift += Math.min(Math.abs(me.slip), 14) * dt * 3.2
      if (this.drift > 8) {
        this.hud.show('drift', true)
        this.hud.text('drift', `드리프트 ${Math.round(this.drift)}`)
      }
    } else if (!me.drifting && this.drift > 0) {
      const shells = Math.floor(this.drift / 12)
      if (shells > 0) {
        this.hud.pop(`드리프트 +${shells}`)
        this.hud.earn(shells)
      }
      this.drift = 0
      this.hud.show('drift', false)
    }
    if (me.air > 0.55) this.flew = Math.max(this.flew, me.air)
    else if (me.grounded && this.flew) {
      const shells = Math.round(this.flew * 12)
      this.hud.pop(`날아오르기 ${this.flew.toFixed(1)}초 +${shells}`)
      this.hud.earn(shells)
      this.flew = 0
    }
  }
  private flew = 0

  private collect() {
    const { me } = this
    for (const s of this.shellAt) {
      if (s.gone > this.time || Math.abs(s.x - me.x) > 2.5 || Math.abs(s.z - me.z) > 2.5 || Math.abs(s.y - me.y - 0.8) > 2.4) continue
      s.gone = this.time + 75
      this.sound.shell()
      this.hud.earn(2)
      this.puffs.add(s.x, s.y, s.z, 0, 2, 0, 0.5, 0.5, '#ffb7a4')
    }
  }
  private spinThings(dt: number) {
    const a = this.time * 2.2
    const { me } = this
    const far = (this.lite ? 150 : 240) ** 2
    // 가까이 남아 있는 조개만 앞에서부터 채워 그린다.
    let n = 0
    for (let i = 0; i < this.shellAt.length; i++) {
      const s = this.shellAt[i]
      if (s.gone > this.time || (s.x - me.x) ** 2 + (s.z - me.z) ** 2 > far) continue
      this.q.setFromAxisAngle(this.v.set(0, 1, 0), a + i * 0.5)
      this.m.compose(this.v.set(s.x, s.y + Math.sin(a + i * 0.5) * 0.12, s.z), this.q, this.one)
      this.shells.setMatrixAt(n++, this.m)
    }
    this.shells.count = n
    this.shells.instanceMatrix.needsUpdate = true
    for (const g of this.gates) {
      g.group.visible = this.mode !== 'race'
      for (const c of g.group.children) if (c.name === 'pin') c.rotation.z += dt * 2.4
    }
  }

  private puff(n: number, color: string) {
    const { me } = this
    const [track, , rear] = this.view.tires
    for (let k = 0; k < n; k++) {
      const s = k % 2 ? 1 : -1
      const x = me.x - Math.sin(me.turn) * rear + Math.cos(me.turn) * track * s
      const z = me.z - Math.cos(me.turn) * rear - Math.sin(me.turn) * track * s
      this.puffs.add(x, me.y + 0.25, z, me.vx * 0.25 + (Math.random() - 0.5) * 2, 0.6 + Math.random(), me.vz * 0.25 + (Math.random() - 0.5) * 2, 0.9, 1.1 + Math.random() * 0.9, color)
    }
  }
  private effects(dt: number) {
    const { me } = this
    const slide = me.grounded && Math.abs(me.slip) > 3.6
    const hard = me.grounded && ((me.braking && me.fwd > 12) || slide)
    if (slide && Math.random() < dt * 60) this.puff(2, me.offroad ? '#c9ad80' : '#e9e9ee')
    else if (me.offroad && me.grounded && Math.abs(me.fwd) > 9 && Math.random() < dt * 26) this.puff(1, '#c2a878')
    const [track, , rear, r] = this.view.tires
    for (const s of [-1, 1]) {
      const x = me.x - Math.sin(me.turn) * rear + Math.cos(me.turn) * track * s
      const z = me.z - Math.cos(me.turn) * rear - Math.sin(me.turn) * track * s
      this.skids.mark(s < 0 ? 0 : 1, x, z, me.near, hard && !me.offroad)
      if (me.boosting && Math.random() < dt * 90) {
        const back = this.view.length / 2
        this.puffs.add(me.x + Math.sin(me.turn) * back + Math.cos(me.turn) * 0.45 * s, me.y + r * 0.9, me.z + Math.cos(me.turn) * back - Math.sin(me.turn) * 0.45 * s, me.vx * 0.7, 0.1, me.vz * 0.7, 0.16, 0.5, '#5fe3ff', true)
      }
    }
    this.puffs.update(dt)
    const night = shared.uNight.value
    this.lamp.intensity = night * 260
    this.lamp.visible = night > 0
    const fx = -Math.sin(me.turn)
    const fz = -Math.cos(me.turn)
    this.lamp.position.set(me.x + fx * 1.6, me.y + 1, me.z + fz * 1.6)
    this.lamp.target.position.set(me.x + fx * 20, me.y + Math.sin(me.pitch) * 18, me.z + fz * 20)
  }

  private chase(dt: number) {
    const { me } = this
    const v = Math.hypot(me.vx, me.vz)
    const fast = clamp(v / 62, 0, 1)
    if (this.cam === 1) {
      // 보닛 위
      const s = Math.sin(me.turn)
      const c = Math.cos(me.turn)
      this.eye.set(me.x - s * 0.35, me.y + 1.42, me.z - c * 0.35)
      this.look.set(me.x - s * 12, me.y + 1.1 + Math.sin(me.pitch) * 12, me.z - c * 12)
    } else {
      // 가는 방향과 차가 보는 방향의 사이를 뒤에서 본다.
      let dir = me.turn
      if (me.fwd > 4) dir = me.turn + wrap(Math.atan2(-me.vx, -me.vz) - me.turn) * 0.45
      const back = (me.boosting ? 7.4 : 6.5) + fast * 1.1 + this.view.length * 0.15
      this.far += (back - (this.far || back)) * (1 - Math.exp(-dt * 3))
      if (!this.far) this.far = back
      const now = Math.atan2(this.eye.x - me.x, this.eye.z - me.z)
      const a = now + wrap(dir - now) * (1 - Math.exp(-dt * 5.5))
      const h = 2.35 + fast * 0.25
      const ex = me.x + Math.sin(a) * this.far
      const ez = me.z + Math.cos(a) * this.far
      const floor = this.map.ground(ex, ez, this.map.near(ex, ez)) + 0.9
      const ey = Math.max(floor, me.y + h - Math.sin(me.pitch) * 2.5)
      this.eye.set(ex, this.eye.y + (ey - this.eye.y) * (1 - Math.exp(-dt * 9)), ez)
      this.look.set(me.x - Math.sin(dir) * 3.5, me.y + 1.15, me.z - Math.cos(dir) * 3.5)
    }
    this.shake *= Math.exp(-dt * 6)
    const j = this.shake + (me.boosting ? 0.018 : 0) + (me.offroad ? fast * 0.05 : 0)
    this.camera.position.copy(this.eye)
    this.camera.position.x += (Math.random() - 0.5) * j
    this.camera.position.y += (Math.random() - 0.5) * j
    this.camera.lookAt(this.look)
    const tall = this.size[1] > this.size[0] ? 14 : 0
    const fov = 58 + tall + fast * 15 + (me.boosting ? 7 : 0)
    this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-dt * 4))
    this.camera.updateProjectionMatrix()
  }

  private tick = 0
  private show() {
    const { me, hud } = this
    hud.text('speed', String(Math.round(Math.hypot(me.vx, me.vz) * 3.6)))
    hud.bar('boost', me.boost, me.boosting)
    if (this.track && this.course) {
      const t = this.track
      const laps = this.course.laps
      const place = 1 + this.rivals.filter((r) => r.at > this.at || r.time !== null).length
      if (!this.ended) {
        hud.text('place', String(place))
        hud.text('clock', clockOf(this.clock))
      }
      hud.text('lap', laps > 1 ? `${clamp(Math.floor(this.at / t.n) + 1, 1, laps)}/${laps}바퀴` : `${clamp(Math.round((this.at / t.n) * 100), 0, 100)}%`)
    }
    if (this.tick++ % 3 === 0)
      hud.map(me.x, me.z, me.turn, this.track ? this.rivals.map((r) => ({ x: r.car.x, z: r.car.z, color: r.color })) : this.gates.map((g) => ({ x: g.x, z: g.z, color: '#35c9bb' })), this.track)
  }

  // ───────── 그리기
  draw() {
    const { me, camera } = this
    if (this.mode === 'garage') {
      const wide = this.size[0] > this.size[1] * 1.15
      const d = wide ? 7.6 : 9.6
      const a = 1.62 + Math.sin(this.orbit) * 0.42
      camera.position.set(me.x - Math.sin(a) * d * 0.95, me.y + 1.5, me.z + Math.cos(a) * d)
      // 차가 메뉴 옆 빈자리에 오도록 시선을 비킨다.
      const side = wide ? 1.5 : 0
      camera.lookAt(me.x - Math.cos(a) * side, me.y + (wide ? 1.25 : -1.5), me.z - Math.sin(a) * side)
      camera.fov = wide ? 46 : 56
      camera.updateProjectionMatrix()
      this.lamp.visible = false
    }
    this.sky.follow(me.x, me.y, me.z)
    if (this.composer) this.composer.render()
    else this.renderer.render(this.scene, camera)
  }
  start() {
    if (this.running || this.disposed) return
    this.running = true
    this.last = performance.now()
    this.tuner.rest()
    const loop = (now: number) => {
      if (!this.running) return
      this.frame = requestAnimationFrame(loop)
      if (this.tuner.skip(now)) return
      const raw = (now - this.last) / 1000
      this.last = now
      this.step(Math.min(0.05, raw))
      this.draw()
      this.tuner.note(raw)
    }
    this.frame = requestAnimationFrame(loop)
  }
  pause() {
    this.running = false
    cancelAnimationFrame(this.frame)
    this.sound.pause()
  }
  /** 그래픽 단계(LOOKS)를 적용한다. */
  private adapt = (level: number) => {
    const look = LOOKS[this.lite ? 'lite' : 'full'][level]
    this.ratio = Math.min(window.devicePixelRatio || 1, look.ratio)
    if (!look.bloom) {
      this.composer?.dispose()
      this.composer = null
    }
    this.world.shade(look.shade)
    if (this.running) this.resize(...(this.size as [number, number]))
  }
  resize(w: number, h: number) {
    if (w < 2 || h < 2) return
    this.size = [w, h]
    this.renderer.setPixelRatio(this.ratio)
    this.renderer.setSize(w, h, false)
    this.composer?.setPixelRatio(this.ratio)
    this.composer?.setSize(w, h)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    if (!this.running) this.draw()
  }
  dispose() {
    this.pause()
    this.disposed = true
    this.sound.stop()
    this.world.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}

const paint = new Color()

/** 먼지, 타이어 연기, 부스터 불꽃 */
class Puffs {
  private data: { life: number; max: number; size: number; v: Vector3 }[]
  private geo = new BufferGeometry()
  private next = 0
  private glow: boolean[]
  constructor(scene: Scene, private n: number) {
    this.data = Array.from({ length: n }, () => ({ life: 0, max: 1, size: 1, v: new Vector3() }))
    this.glow = Array(n).fill(false)
    this.geo.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3))
    this.geo.setAttribute('color', new BufferAttribute(new Float32Array(n * 3), 3))
    this.geo.setAttribute('aInfo', new BufferAttribute(new Float32Array(n * 2), 2))
    const points = new Points(this.geo, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: NormalBlending,
      vertexShader: 'attribute vec2 aInfo; attribute vec3 color; varying vec3 vC; varying float vA; void main(){ vC = color; vA = aInfo.y; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = min(260., aInfo.x * 620. / max(.5, -p.z)); }',
      fragmentShader: 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC, vA * smoothstep(1., .1, d)); }'
    }))
    points.frustumCulled = false
    scene.add(points)
  }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, color: string, glow = false) {
    const i = (this.next = (this.next + 1) % this.n)
    Object.assign(this.data[i], { life, max: life, size })
    this.data[i].v.set(vx, vy, vz)
    this.glow[i] = glow
    ;(this.geo.attributes.position as BufferAttribute).setXYZ(i, x, y, z)
    paint.set(color).multiplyScalar(glow ? 1.8 : 1 - shared.uNight.value * 0.55)
    ;(this.geo.attributes.color as BufferAttribute).setXYZ(i, paint.r, paint.g, paint.b)
  }
  update(dt: number) {
    const p = this.geo.attributes.position as BufferAttribute
    const info = this.geo.attributes.aInfo as BufferAttribute
    this.data.forEach((d, i) => {
      if (d.life <= 0) return
      d.life -= dt
      const k = clamp(d.life / d.max, 0, 1)
      p.setXYZ(i, p.getX(i) + d.v.x * dt, p.getY(i) + d.v.y * dt, p.getZ(i) + d.v.z * dt)
      d.v.multiplyScalar(Math.exp(-dt * 1.5))
      info.setXY(i, d.size * (this.glow[i] ? k : 1.7 - k), this.glow[i] ? k * 0.9 : k * 0.42)
    })
    p.needsUpdate = info.needsUpdate = this.geo.attributes.color.needsUpdate = true
  }
}

/** 타이어 자국. 오래된 것부터 지운다. */
class Skids {
  private n = 420
  private geo = new BufferGeometry()
  private next = 0
  private prev: ([number, number, number, number, number, number] | null)[] = [null, null]
  constructor(scene: Scene, private map: IslandMap) {
    this.geo.setAttribute('position', new BufferAttribute(new Float32Array(this.n * 18), 3).setUsage(DynamicDrawUsage))
    const mesh = new Mesh(this.geo, new MeshBasicMaterial({ color: '#0c0c10', transparent: true, opacity: 0.42, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }))
    mesh.frustumCulled = false
    scene.add(mesh)
  }
  clear() {
    ;(this.geo.attributes.position.array as Float32Array).fill(0)
    this.geo.attributes.position.needsUpdate = true
    this.prev = [null, null]
  }
  private old = [[0, 0], [0, 0]]
  mark(w: number, x: number, z: number, near: Car['near'], on: boolean) {
    if (!on) return void (this.prev[w] = null)
    const [ox, oz] = this.old[w]
    const d = Math.hypot(x - ox, z - oz)
    if (this.prev[w] && d < 0.45) return
    this.old[w] = [x, z]
    const nx = (-(z - oz) / (d || 1)) * 0.12
    const nz = ((x - ox) / (d || 1)) * 0.12
    const y = this.map.ground(x, z, near) + 0.03
    const now: [number, number, number, number, number, number] = [x + nx, y, z + nz, x - nx, y, z - nz]
    const p = this.prev[w]
    if (p && d < 4) {
      const i = this.next
      this.next = (this.next + 1) % this.n
      ;(this.geo.attributes.position.array as Float32Array).set([p[0], p[1], p[2], p[3], p[4], p[5], now[0], now[1], now[2], p[3], p[4], p[5], now[3], now[4], now[5], now[0], now[1], now[2]], i * 18)
      this.geo.attributes.position.needsUpdate = true
    }
    this.prev[w] = now
  }
}
