import { DoubleSide, Group, Matrix4, Mesh, Vector3, type Material, type PerspectiveCamera, type Scene } from 'three'
import type { Assets } from './data'
import { FLAME, Fire, SMOKE, SPARK } from './fire'
import type { Rules } from './levels'
import { Rotors, type Rotor } from './rotors'
import { modelMaterial } from './shade'
import type { Sound } from './sound'

const TAU = Math.PI * 2
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt)
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

export type Kind = 'quad' | 'wing' | 'spray' | 'cam' | 'train' | 'heli' | 'cargo' | 'coax' | 'tilt' | 'boss' | 'pod'
/** 이름, 체력, 맞는 범위(m), 점수, 부서질 때 나오는 조각 색 */
export const KINDS: Record<Kind, { name: string; hp: number; r: number; score: number; colors: string[] }> = {
  quad: { name: '레이싱 드론', hp: 34, r: 5.5, score: 100, colors: ['#1c2029', '#e8442f', '#ffc21a'] },
  wing: { name: '날개형 드론', hp: 84, r: 7.5, score: 200, colors: ['#eef1f4', '#ff6a1f', '#1b2a44'] },
  spray: { name: '방제 드론', hp: 76, r: 6.5, score: 150, colors: ['#2f8a57', '#ffc21a', '#dff0ef'] },
  cam: { name: '촬영 드론', hp: 50, r: 6, score: 250, colors: ['#dfe4ea', '#178f8f', '#2b3040'] },
  coax: { name: '기둥 드론', hp: 62, r: 6, score: 200, colors: ['#7a4fc0', '#eef1f4', '#57c7ff'] },
  heli: { name: '헬기형 드론', hp: 92, r: 6.5, score: 300, colors: ['#c8372f', '#eef1f4', '#16202e'] },
  tilt: { name: '틸트로터 드론', hp: 80, r: 7, score: 300, colors: ['#26406e', '#ffc21a', '#eef1f4'] },
  cargo: { name: '택배 드론', hp: 150, r: 7, score: 350, colors: ['#c79a63', '#3a5fc8', '#eef1f4'] },
  train: { name: '행렬 드론', hp: 330, r: 7, score: 800, colors: ['#e2702a', '#2b3040', '#eef1f4'] },
  pod: { name: '모함의 호위', hp: 105, r: 5, score: 300, colors: ['#c8372f', '#39405a', '#eef1f4'] },
  boss: { name: '모함 드론', hp: 760, r: 12, score: 3000, colors: ['#39405a', '#c8372f', '#ffc21a', '#eef1f4'] }
}
/** 여행 중에 차례로 나타나는 무리 */
const TRIP: Kind[][] = [
  ['quad', 'quad', 'quad'],
  ['wing', 'wing'],
  ['spray', 'coax', 'quad', 'quad'],
  ['cam', 'cam', 'heli'],
  ['train'],
  ['cargo', 'tilt', 'cam'],
  ['boss']
]
/** 멀리서도 생김새가 보이도록 키운다. */
const SCALE: Record<Kind, number> = { quad: 1.5, wing: 1.5, spray: 1.45, cam: 1.5, coax: 1.45, heli: 1.5, tilt: 1.5, cargo: 1.35, train: 1.5, pod: 1.5, boss: 1.15 }

const four = (x: number, front: number, back: number, y: number, r: number, blades: 2 | 3 = 2, rear = y): Rotor[] => [
  { at: [x, y, -front], r, blades, turn: 1, axis: 'y' },
  { at: [-x, y, -front], r, blades, turn: -1, axis: 'y' },
  { at: [x, rear, back], r, blades, turn: -1, axis: 'y' },
  { at: [-x, rear, back], r, blades, turn: 1, axis: 'y' }
]
const six = (radius: number, y: number, r: number, blades: 2 | 3): Rotor[] =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((i + 0.5) / 6) * TAU
    return { at: [Math.cos(a) * radius, y, -Math.sin(a) * radius], r, blades, turn: i % 2 ? 1 : -1, axis: 'y' } as Rotor
  })
/** 부품마다 달린 프로펠러. 자리는 blender/seoul/drones.py의 모터와 맞춘다. */
const ROTORS: Record<string, Rotor[]> = {
  quadBody: four(2.35, 2.1, 2.1, 0.67, 1.55, 3),
  wingBody: [{ at: [0, 0.1, 2.85], r: 1.5, blades: 2, turn: 1, axis: 'z' }],
  sprayBody: six(3.7, 0.92, 1.7, 2),
  camBody: four(2.9, 2.3, 2.2, 0.97, 1.75, 2, 0.72),
  trainHead: four(2.62, 2.17, 2.17, 0.72, 1.7, 3),
  trainCar: four(1.75, 1.45, 1.45, 0.72, 1.15, 2),
  heliBody: [
    { at: [0, 2.28, -0.1], r: 4.9, blades: 2, turn: 1, axis: 'y' },
    { at: [0.52, 0.9, 5.3], r: 0.95, blades: 3, turn: 1, axis: 'x' }
  ],
  cargoBody: [...four(3.1, 3.1, 3.1, 1.27, 1.9), ...four(3.1, 3.1, 3.1, -0.14, 1.9).map((o) => ({ ...o, turn: -o.turn as 1 | -1 }))],
  coaxBody: [
    { at: [0, 2.2, 0], r: 3.4, blades: 3, turn: 1, axis: 'y' },
    { at: [0, 1.5, 0], r: 3.4, blades: 3, turn: -1, axis: 'y' }
  ],
  tiltPodR: [{ at: [0, 0, -1.12], r: 2.3, blades: 3, turn: 1, axis: 'z' }],
  tiltPodL: [{ at: [0, 0, -1.12], r: 2.3, blades: 3, turn: -1, axis: 'z' }],
  bossCore: six(8.9, 0.45, 2.95, 3),
  bossPod: [{ at: [0, 0.62, 0], r: 1.75, blades: 3, turn: 1, axis: 'y' }]
}
const RANGE = 165
const SEGMENTS = 8

type Enemy = {
  kind: Kind
  group: Group
  parts: Record<string, Mesh | Mesh[]>
  hp: number
  max: number
  r: number
  t: number
  seed: number
  /** 나래와 함께 움직이는 자리: x 오른쪽, y 위, z 앞 */
  at: Vector3
  v: Vector3
  goal: Vector3
  world: Vector3
  was: Vector3
  speed: Vector3
  wait: number
  move: number
  shots: number
  burn: number
  dying: number
  spin: number
  /** 프로펠러가 돈 각도 */
  prop: number
  /** 행렬 드론이 지나온 길 */
  trail: Vector3[]
  owner: Enemy | null
  /** 들이받기: 알리고 나서 지난 시간(초). 0이면 평소처럼 난다. */
  ram: number
  rush: Vector3 | null
  drift: Vector3
  /** 물러나기 시작한 뒤의 시간(초) */
  away: number
}
type Bolt = { at: Vector3; v: Vector3; age: number; size: number; seed: number }

export type Mode = 'off' | 'trip' | 'level'
export type Flyer = { x: number; y: number; z: number; heading: number; speed: Vector3; mouth: Vector3; fire: boolean; camera: PerspectiveCamera; solid: (x: number, y: number) => number }
export type Tally = { score: number; kills: number; chain: number }
export type BattleHud = {
  text: (key: string, value: string) => void
  bar: (key: 'life' | 'heat' | 'foe', ratio: number, alert: boolean) => void
  lock: (x: number, y: number, size: number, show: boolean, hot: boolean) => void
  seek: (angle: number, show: boolean) => void
  pop: (x: number, y: number, text: string) => void
  banner: (title: string, note: string) => void
  /** 들이받으러 오는 드론. left는 돌진까지 남은 비율이고 0이면 오는 중이다. */
  danger: (i: number, x: number, y: number, left: number, show: boolean) => void
  hurt: () => void
}

/** 하늘의 드론과 나래의 불: 무리 내보내기, 종류마다 다른 비행, 조준, 피해와 점수 */
export class Battle {
  mode: Mode = 'off'
  life = 100
  tally: Tally = { score: 0, kills: 0, chain: 0 }
  /** 나래가 고개를 돌릴 방향과 불의 세기 */
  readonly aim = { yaw: 0, pitch: 0, breath: 0 }
  shake = 0
  readonly fire: Fire
  private rotors: Rotors

  private skin = modelMaterial('drone', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * (uNight * .42 + .06) + diffuseColor.rgb * vGlow * .5;' }, { side: DoubleSide })
  private hot = modelMaterial('drone-hot', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * .3 + vec3(.95, .26, .04);' }, { side: DoubleSide })
  private enemies: Enemy[] = []
  private bolts: Bolt[] = []
  private target: Enemy | null = null
  private heat = 100
  private tired = false
  private chain = 0
  private calm = 0
  private wave = 0
  private next = 0
  private heading = 0
  private emit = 0
  private rules: Rules | null = null
  private ramIn = 0
  private told = false
  /** 단계가 끝나 더 나타나지 않는다 */
  private over = false
  private tmp = new Vector3()
  private dir = new Vector3(0, 0, -1)

  constructor(
    private scene: Scene,
    private assets: Assets,
    private sound: Sound,
    private hud: BattleHud,
    private lite: boolean,
    /** 단계 도전 중에 들이받히거나 체력이 다했을 때 */
    private onFall: (rammed: boolean) => void
  ) {
    this.fire = new Fire(scene, lite ? 260 : 560)
    this.fire.dress(this.skin)
    this.rotors = new Rotors(scene, assets.models.prop2.geometry, assets.models.prop3.geometry, this.skin)
  }

  get fighting() {
    return this.enemies.some((e) => !e.away)
  }

  /** 단계를 시작한다. 이어서 넘어올 때(keep)는 점수를 두고, 남은 드론은 물러나게 한다. */
  enter(rules: Rules, heading: number, tally: Tally | null, keep: boolean) {
    if (keep) this.disperse()
    else this.begin('level', heading)
    this.mode = 'level'
    this.rules = rules
    this.over = this.told = false
    this.wave = 0
    this.next = keep ? 4.5 : 3.5
    this.ramIn = rules.ram.gap * 0.5
    this.life = this.heat = 100
    if (tally) this.tally = { ...tally }
    this.hud.text('score', `${this.tally.score.toLocaleString('ko-KR')}점`)
  }

  bonus(points: number) {
    this.tally.score += points
    this.hud.text('score', `${this.tally.score.toLocaleString('ko-KR')}점`)
  }

  heal(amount: number) {
    if (this.life > 0) this.life = Math.min(100, this.life + amount)
  }

  /** 남은 드론이 물러난다. */
  disperse() {
    for (const e of this.enemies) if (!e.dying && !e.away) this.leave(e)
    this.bolts = []
    this.target = null
  }
  private leave(e: Enemy) {
    e.away = 0.001
    e.ram = 0
    e.rush = null
  }
  stop() {
    this.over = true
    this.disperse()
  }

  begin(mode: Mode, heading: number) {
    this.clear()
    this.rules = null
    this.over = false
    this.mode = mode
    this.heading = heading
    this.tally = { score: 0, kills: 0, chain: 0 }
    this.life = this.heat = 100
    this.tired = false
    this.chain = this.wave = this.shake = this.calm = 0
    this.next = 7
    this.hud.text('score', '0점')
    this.hud.text('chain', '')
    this.hud.text('foes', '')
    this.hud.bar('life', 1, false)
    this.hud.bar('heat', 1, false)
    this.hud.bar('foe', 0, false)
  }

  /** 다른 동네로 옮겨 가면 따라오던 드론은 흩어진다. */
  scatter() {
    if (this.enemies.length) this.wave = Math.max(0, this.wave - 1)
    this.clear()
    this.next = 6
  }

  private clear() {
    for (const e of this.enemies) this.scene.remove(e.group)
    this.enemies = []
    this.bolts = []
    this.target = null
    this.fire.clear()
    this.rotors.clear()
    this.hud.lock(0, 0, 0, false, false)
    this.hud.seek(0, false)
    for (let i = 0; i < 2; i++) this.hud.danger(i, 0, 0, 0, false)
  }

  // ---------- 무리 ----------
  private call() {
    const { rules } = this
    const waves = rules?.waves ?? TRIP
    const list = waves[this.wave % waves.length]
    const round = Math.floor(this.wave / waves.length)
    this.wave++
    const boss = list[0] === 'boss'
    if (boss || !rules) this.hud.banner(boss ? '모함 드론이 나타났습니다' : '드론이 나타났습니다', boss ? '호위 넷을 먼저 떨어뜨리세요' : '')
    this.sound.alarm(boss)
    // 작은 기기에서는 수를 조금 줄인다.
    const crew = this.lite && list.length > 6 ? list.filter((_, i) => i % 4 !== 3) : list
    const side = Math.random() < 0.5 ? -1 : 1
    crew.forEach((kind, i) => this.spawn(kind, i, side, rules ? rules.tough : 0.65 + round * 0.3))
  }

  private part(name: string) {
    return new Mesh(this.assets.models[name].geometry, this.skin as Material)
  }

  private spawn(kind: Kind, i: number, side: number, tough: number, owner: Enemy | null = null) {
    const group = new Group()
    const parts: Enemy['parts'] = {}
    const put = (key: string, model: string, x = 0, y = 0, z = 0, into: Group = group) => {
      const mesh = this.part(model)
      mesh.position.set(x, y, z)
      into.add(mesh)
      mesh.userData.rotors = ROTORS[key] ?? ROTORS[model]
      parts[key] = mesh
      return mesh
    }
    if (kind === 'train') {
      put('body', 'trainHead')
      parts.cars = Array.from({ length: SEGMENTS }, () => put('car', 'trainCar'))
    } else if (kind === 'boss') {
      put('body', 'bossCore')
      put('radar', 'bossRadar')
    } else if (kind === 'pod') put('body', 'bossPod')
    else put('body', `${kind}Body`)
    if (kind === 'tilt') {
      put('tiltPodR', 'tiltPod', 3.9, 0.85, -0.1)
      put('tiltPodL', 'tiltPod', -3.9, 0.85, -0.1)
    }
    group.rotation.order = 'YXZ'
    group.scale.setScalar(SCALE[kind])
    this.scene.add(group)
    const info = KINDS[kind]
    const at = kind === 'boss' ? new Vector3(0, 90, 330) : new Vector3(side * (150 + i * 16), 40 + i * 7, 150 + (i % 3) * 30)
    const hp = info.hp * tough
    const e: Enemy = { kind, group, parts, hp, max: hp, r: info.r, t: i * 0.9, seed: Math.random() * 100, at, v: new Vector3(), goal: at.clone(), world: new Vector3(), was: new Vector3(), speed: new Vector3(), wait: rand(2.5, 5) + i * 0.5, move: 0, shots: 0, burn: 0, dying: 0, spin: i, prop: Math.random() * 6, trail: [], owner, ram: 0, rush: null, drift: new Vector3(), away: 0 }
    this.enemies.push(e)
    if (kind === 'boss') for (let k = 0; k < 4; k++) this.spawn('pod', k, 1, tough, e)
    return e
  }

  // ---------- 종류마다 다른 비행 ----------
  private steer(e: Enemy, dt: number) {
    const { goal, seed: s } = e
    const t = (e.t += dt)
    let pull = 3
    let drag = 2.6
    e.move -= dt
    if (e.kind === 'quad') {
      // 레이싱: 떼를 지어 맴돌다가 하나씩 들이받으러 온다.
      if (!this.rules && e.move < -7 - (s % 5)) e.move = 2.1
      if (e.move > 0.9) {
        goal.set(0, 1, 6)
        pull = 5.5
      } else {
        const r = 15 + 6 * Math.sin(t * 0.7 + s)
        goal.set(Math.sin(t * 0.33) * 26 + Math.cos(t * 1.9 + s) * r, 8 + Math.sin(t * 1.9 + s) * r * 0.55, 66 + Math.sin(t * 0.5) * 16)
        pull = 6
      }
    } else if (e.kind === 'wing') {
      // 날개형: 커다란 8자를 그리며 미끄러진다.
      const u = t * 0.62 + s
      goal.set(Math.sin(u) * 56, 9 + Math.sin(u * 2) * 14, 68 + Math.cos(u) * 30)
      pull = 4
    } else if (e.kind === 'spray') {
      // 방제: 밭을 훑듯 옆으로 길게 오가며 내려앉았다 떠오른다.
      goal.set(Math.asin(Math.sin(t * 0.55 + s)) * 30, 12 + Math.sin(t * 1.1 + s * 2) * 8, 62 + Math.sin(t * 0.27 + s) * 18)
      pull = 2.6
    } else if (e.kind === 'cam') {
      // 촬영: 제자리에 딱 멈췄다가 다른 자리로 쏜살같이 옮긴다.
      if (e.move <= 0) {
        e.move = rand(0.9, 1.9)
        goal.set(rand(-52, 52), rand(-7, 23), rand(42, 84))
      }
      pull = 17
      drag = 6.2
    } else if (e.kind === 'coax') {
      // 기둥: 나사처럼 돌며 솟았다 가라앉는다.
      const r = 20 + 9 * Math.sin(t * 0.6 + s)
      goal.set(Math.sin(s) * 24 + Math.cos(t * 2.3 + s) * r, 8 + Math.sin(t * 0.9 + s) * 19, 66 + Math.sin(t * 2.3 + s) * r * 0.8)
      pull = 8
      drag = 3.4
    } else if (e.kind === 'heli') {
      // 헬기형: 옆으로 크게 휘돌며 앞을 가로지른다.
      const u = t * 0.5 + s
      goal.set(Math.sin(u) * 62, 15 - Math.cos(u * 2) * 9, 72 - Math.abs(Math.cos(u)) * 18)
      pull = 5
    } else if (e.kind === 'tilt') {
      // 틸트로터: 프로펠러를 세워 떠 있다가 눕혀서 반대쪽으로 내달린다.
      if (e.move <= 0) {
        e.move = rand(2.6, 3.8)
        goal.set(-Math.sign(goal.x || 1) * rand(44, 66), rand(-4, 24), rand(52, 88))
      }
      pull = 7
      drag = 3.6
    } else if (e.kind === 'cargo') {
      // 택배: 무거워서 천천히 떠가며 좌우로 출렁인다.
      goal.set(Math.sin(t * 0.3 + s) * 36, 10 + Math.sin(t * 0.45 + s) * 9, 76 + Math.cos(t * 0.3 + s) * 14)
      pull = 1.8
      drag = 2
    } else if (e.kind === 'train') {
      goal.set(Math.sin(t * 0.55 + s) * 72, 10 + Math.sin(t * 1.5) * 16, 72 + Math.cos(t * 0.95) * 30)
      pull = 5
    } else if (e.kind === 'boss') {
      goal.set(Math.sin(t * 0.3) * 34, 16 + Math.sin(t * 0.52) * 9, 100 + Math.sin(t * 0.21) * 16)
      pull = 1.6
    } else {
      const o = e.owner!
      const a = t * 1.1
      const r = 21 + 3 * Math.sin(t * 1.7)
      goal.set(o.at.x + Math.cos(a) * r, o.at.y + Math.sin(a) * r * 0.8, o.at.z - 5 + Math.sin(a * 2) * 5)
      pull = 20
      drag = 7
    }
    if (e.ram) {
      // 들이받기 전에 앞에 멈춰 몸을 떤다.
      goal.set(clamp(e.at.x, -26, 26) + Math.sin(t * 31) * 3, clamp(e.at.y, 0, 16) + Math.cos(t * 37) * 2, 74)
      pull = 16
      drag = 6
    }
    // 불에 닿으면 몸을 뒤튼다.
    if (e.burn > 0 && e.kind !== 'boss' && e.kind !== 'pod') e.v.addScaledVector(this.tmp.set(Math.sin(t * 9 + s), Math.cos(t * 7 + s), 0), 55 * dt)
    e.v.addScaledVector(this.tmp.subVectors(goal, e.at), pull * dt).multiplyScalar(Math.exp(-drag * dt))
    const top = e.kind === 'boss' ? 90 : 190
    if (e.v.length() > top) e.v.setLength(top)
    e.at.addScaledVector(e.v, dt)
  }

  private pose(e: Enemy, dt: number) {
    const { group, parts, t } = e
    const one = (name: string) => parts[name] as Mesh
    // 기울기는 나래와 견준 움직임에서 얻는다.
    const lean = clamp(e.v.x / 70, -0.9, 0.9)
    const face = Math.atan2(e.at.x, e.at.z) + Math.PI
    let yaw = face
    let pitch = clamp(-e.v.y / 90, -0.5, 0.5)
    let roll = lean
    // 여러 프로펠러로 뜨는 기체는 가려는 쪽으로 몸을 기울인다.
    const hover = (k: number) => {
      pitch = clamp(e.v.z / k, -0.75, 0.75)
      roll = clamp(e.v.x / k, -1.1, 1.1)
    }
    const shiver = Math.sin(t * 13 + e.seed) * 0.02
    if (e.kind === 'quad') {
      hover(46)
      roll += Math.sin(t * 3.1) * 0.12
    } else if (e.kind === 'wing') {
      // 나는 쪽을 보고 깊게 기울여 돈다. 들이받을 때는 나래를 마주 본다.
      if (!e.ram) yaw = Math.atan2(e.v.x * 1.5, e.v.z + 20)
      roll = clamp(e.v.x / 44, -1.15, 1.15) * (e.ram ? 1 : -1)
      pitch = clamp(e.v.y / 70, -0.45, 0.45)
    } else if (e.kind === 'spray') {
      hover(60)
      roll += shiver
    } else if (e.kind === 'cam') {
      hover(50)
      pitch += shiver
    } else if (e.kind === 'coax') {
      hover(64)
      one('body').rotation.y = Math.sin(t * 0.8) * 0.5
    } else if (e.kind === 'heli') {
      hover(58)
      yaw += clamp(e.v.x / 90, -0.6, 0.6)
      pitch -= 0.1
    } else if (e.kind === 'tilt') {
      const run = clamp(Math.hypot(e.v.x, e.v.z) / 46, 0, 1)
      yaw = face + wrap(Math.atan2(e.v.x, e.v.z) - face) * run * (e.ram ? 0 : 0.85)
      // 프로펠러 축: 떠 있을 때는 위, 달릴 때는 앞
      for (const side of ['tiltPodR', 'tiltPodL']) one(side).rotation.x = (Math.PI / 2) * (1 - run)
      roll = clamp(e.v.x / 60, -0.9, 0.9) * (1 - run)
      pitch = clamp(e.v.y / 80, -0.4, 0.4)
    } else if (e.kind === 'cargo') {
      hover(44)
      roll += Math.sin(t * 1.7 + e.seed) * 0.1
    } else if (e.kind === 'train') {
      yaw = Math.atan2(e.v.x, e.v.z)
      pitch = Math.atan2(e.v.y, Math.hypot(e.v.x, e.v.z) + 1) * 0.5
      roll = Math.sin(t * 2) * 0.3
    } else if (e.kind === 'boss') {
      one('radar').rotation.y = t * 1.6
      pitch = 0.16 + Math.sin(t * 0.6) * 0.05
      roll = Math.sin(t * 0.8) * 0.1
    } else {
      hover(40)
      one('body').rotation.y = Math.sin(t * 1.3) * 0.6
    }
    if (e.dying) {
      e.spin += dt * 9
      roll += e.spin
      pitch += e.spin * 0.4
    }
    group.rotation.set(pitch, -(this.heading + yaw), e.kind === 'train' ? -roll : roll)
  }

  /** 드론에 달린 프로펠러를 모두 돌린다. */
  private whirl(e: Enemy, dt: number) {
    e.prop += dt * (e.dying ? 7 : 25)
    for (const child of e.group.children) {
      const rotors = child.userData.rotors as Rotor[] | undefined
      if (!rotors || !child.visible) continue
      child.updateMatrix()
      this.whole.multiplyMatrices(e.group.matrix, child.matrix)
      for (let i = 0; i < rotors.length; i++) this.rotors.add(this.whole, rotors[i], e.prop * (rotors[i].r > 3 ? 0.7 : 1) + i, !e.dying)
    }
  }
  private whole = new Matrix4()

  private follow(e: Enemy) {
    // 뒤따르는 기체는 앞장선 기체가 지나온 길을 그대로 밟는다.
    const { trail } = e
    if (!trail.length || trail[0].distanceTo(e.at) > 0.6) trail.unshift(e.at.clone())
    if (trail.length > 260) trail.length = 260
    const body = e.parts.cars as Mesh[]
    const inverse = e.group.matrixWorld.copy(e.group.matrix).invert()
    let k = 0
    let run = 0
    body.forEach((seg, i) => {
      const want = 4.6 + (i + 0.5) * 4.2
      while (k < trail.length - 1 && run < want) run += trail[k].distanceTo(trail[++k])
      const p = this.toWorld(trail[k] ?? e.at, new Vector3())
      const ahead = this.toWorld(trail[Math.max(0, k - 3)] ?? e.at, new Vector3())
      seg.position.copy(p.applyMatrix4(inverse))
      ahead.applyMatrix4(inverse)
      if (ahead.distanceToSquared(seg.position) > 0.04) {
        seg.up.set(0, 1, 0)
        seg.rotation.set(0.4 * Math.atan2(ahead.y - seg.position.y, Math.hypot(ahead.x - seg.position.x, ahead.z - seg.position.z)), Math.atan2(-(ahead.x - seg.position.x), -(ahead.z - seg.position.z)), Math.sin(e.t * 3 - i * 0.7) * 0.35, 'YXZ')
      }
      seg.visible = i < Math.ceil((e.hp / e.max) * SEGMENTS) || !!e.dying
    })
  }

  private me = { x: 0, y: 0, z: 0 }
  private toWorld(p: Vector3, out: Vector3) {
    const s = Math.sin(this.heading)
    const c = Math.cos(this.heading)
    return out.set(this.me.x + p.z * s + p.x * c, this.me.z + p.y, -(this.me.y + p.z * c - p.x * s))
  }

  private toMine(w: Vector3, out: Vector3) {
    const s = Math.sin(this.heading)
    const c = Math.cos(this.heading)
    const dx = w.x - this.me.x
    const dn = -w.z - this.me.y
    return out.set(dx * c - dn * s, w.y - this.me.z, dx * s + dn * c)
  }

  // ---------- 들이받기 ----------
  private pickRam(dt: number) {
    const { rules } = this
    if (!rules || this.over) return
    this.ramIn -= dt
    if (this.ramIn > 0) return
    const ready = this.enemies.filter((e) => !e.dying && !e.away && !e.ram && !e.owner && e.kind !== 'boss' && e.at.z > 30 && e.at.length() < 125)
    if (!ready.length || this.enemies.some((e) => e.ram)) return
    for (let i = 0; i < Math.min(rules.ram.crew, ready.length); i++) {
      // 레이싱 드론이 가장 자주 들이받는다.
      const tops = ready.filter((e) => e.kind === 'quad' && !e.ram)
      const pool = tops.length && Math.random() < 0.7 ? tops : ready.filter((e) => !e.ram)
      const e = pool[Math.floor(Math.random() * pool.length)]
      e.ram = 0.001 + i * -0.8
    }
    this.ramIn = rules.ram.gap * rand(0.8, 1.2)
    this.sound.dive()
    if (!this.told) {
      this.told = true
      this.hud.banner('들이받으러 옵니다', '돌거나 오르내려 피하고, 불로 떨어뜨려도 됩니다')
    }
  }

  /** 알린 뒤에는 쏜 화살처럼 날아든다. 조금씩만 꺾으므로 제때 비키면 빗나간다. */
  private charge(e: Enemy, f: Flyer, dt: number) {
    const { warn, pace, turn } = this.rules!.ram
    e.ram += dt
    if (!e.rush) {
      if (e.ram < warn) return false
      e.rush = new Vector3(f.x, f.z, -f.y).sub(e.world).normalize()
      // 이미 오르내리던 중이어도 비킬 수 있게 위아래 움직임은 거의 따라가지 않는다.
      e.drift.copy(f.speed)
      e.drift.y *= 0.2
    }
    const to = this.tmp.set(f.x, f.z, -f.y).sub(e.world)
    const gap = to.length()
    const past = to.dot(e.rush) < 0
    if (!past) {
      to.divideScalar(gap || 1)
      const off = Math.acos(clamp(to.dot(e.rush), -1, 1))
      if (off > 0.001) e.rush.lerp(to, Math.min(1, (turn * dt) / off)).normalize()
    }
    e.world.addScaledVector(e.rush, pace * dt).addScaledVector(e.drift, dt)
    this.toMine(e.world, e.at)
    e.t += dt
    if (Math.random() < dt * 30) this.fire.add(SPARK, e.world.x, e.world.y, e.world.z, e.drift.x, e.drift.y, e.drift.z, 0.5, 1.6, 0.3)
    if (gap < 3.6 + e.r * 0.75) {
      this.down(e, false)
      e.dying = 9
      this.life = 0
      this.shake = 1
      this.hud.hurt()
      this.onFall(true)
      return true
    }
    e.v.set(0, 0, -pace)
    if ((past && gap > 34) || e.ram > warn + 4.5) {
      e.ram = 0
      e.rush = null
      e.v.set(rand(-40, 40), 50, 30)
    }
    return true
  }

  // ---------- 적의 공격 ----------
  private shoot(from: Enemy, f: Flyer, spread: number, pace: number, size = 1.5) {
    if (this.bolts.length > (this.lite ? 24 : 44)) return
    const at = from.world.clone()
    // 쏘는 순간의 나래를 겨눈다. 돌거나 오르내리면 빗나간다.
    const v = new Vector3(f.x, f.z, -f.y).sub(at).normalize()
    v.x += rand(-spread, spread)
    v.y += rand(-spread, spread)
    v.z += rand(-spread, spread)
    v.normalize().multiplyScalar(pace).add(f.speed)
    this.bolts.push({ at, v, age: 0, size, seed: Math.random() })
    this.sound.zap()
  }

  private attack(e: Enemy, f: Flyer, dt: number) {
    if (e.ram || e.at.length() > 175 || e.kind === 'pod') return
    e.wait -= dt
    if (e.wait > 0) return
    const trip = this.rules?.calm ?? 1.35
    if (e.kind === 'wing') {
      for (const s of [0.02, 0.07]) this.shoot(e, f, s, 58)
      e.wait = rand(3, 4.6) * trip
    } else if (e.kind === 'cam') {
      this.shoot(e, f, 0.03, 76, 1.2)
      e.wait = ++e.shots % 3 ? 0.16 : rand(3, 4.8) * trip
    } else if (e.kind === 'heli') {
      // 기관포처럼 다섯 발을 잇달아 쏜다.
      this.shoot(e, f, 0.045, 70, 1.1)
      e.wait = ++e.shots % 5 ? 0.13 : rand(3.6, 5) * trip
    } else if (e.kind === 'tilt') {
      this.shoot(e, f, 0.02, 84, 1.4)
      e.wait = ++e.shots % 2 ? 0.25 : rand(3, 4.2) * trip
    } else if (e.kind === 'coax') {
      for (let i = 0; i < 3; i++) this.shoot(e, f, 0.14, 48, 1.4)
      e.wait = rand(3.6, 5) * trip
    } else if (e.kind === 'cargo') {
      // 느리지만 크고 아픈 탄
      this.shoot(e, f, 0.03, 42, 2.9)
      e.wait = rand(3.4, 4.8) * trip
    } else if (e.kind === 'spray') {
      for (let i = 0; i < 4; i++) this.shoot(e, f, 0.22, 34, 1.9)
      e.wait = rand(4.4, 6) * trip
    } else if (e.kind === 'train') {
      this.shoot(e, f, 0.05, 62, 1.7)
      e.wait = ++e.shots % 4 ? 0.3 : 3.4 * trip
    } else if (e.kind === 'boss') {
      if (++e.shots % 9 === 0 && this.enemies.length < (this.lite ? 7 : 10)) {
        for (let i = 0; i < 2; i++) {
          const child = this.spawn('quad', i, i ? 1 : -1, this.rules?.tough ?? 1)
          child.at.copy(e.at)
          child.v.set(i ? 60 : -60, 30, -20)
        }
      }
      this.shoot(e, f, 0.05 + (e.shots % 3) * 0.05, 60, 2.1)
      e.wait = (e.shots % 6 ? 0.28 : 2.6) * trip
    } else e.wait = 99
  }

  private hit(amount: number) {
    if (this.life <= 0 || this.over) return
    this.life = Math.max(0, this.life - amount)
    this.calm = 0
    this.shake = Math.min(1, this.shake + 0.35 + amount * 0.02)
    this.chain = 0
    this.hud.text('chain', '')
    this.hud.hurt()
    this.sound.hurt()
    if (this.life > 0) return
    if (this.rules) return this.onFall(false)
    // 여행 중에는 게임이 끝나지 않는다. 드론이 물러나고 기운을 되찾는다.
    this.disperse()
    this.life = 60
    this.next = 16
    this.wave = Math.max(0, this.wave - 1)
    this.hud.banner('나래가 숨을 고릅니다', '드론이 물러났습니다. 곧 다시 옵니다')
  }

  private down(e: Enemy, scored = true) {
    e.ram = 0
    e.rush = null
    if (!scored) return void (e.hp = 0)
    const info = KINDS[e.kind]
    this.calm = Math.min(this.calm, 2)
    this.chain++
    this.tally.kills++
    this.tally.chain = Math.max(this.tally.chain, this.chain)
    const times = Math.min(5, 1 + Math.floor(this.chain / 3))
    const points = info.score * times
    this.tally.score += points
    this.hud.text('score', `${this.tally.score.toLocaleString('ko-KR')}점`)
    this.hud.text('chain', this.chain > 1 ? `${this.chain}연속${times > 1 ? `, 점수 ${times}배` : ''}` : '')
    if (this.chain % 5 === 0) this.life = Math.min(100, this.life + 15)
    e.dying = 0.001
    e.hp = 0
    this.pop = { at: e.world.clone(), text: `+${points}` }
    if (e.kind === 'boss') {
      for (const o of this.enemies) if (o !== e && !o.dying) o.dying = 0.2 + Math.random() * 0.5
    }
  }
  private pop: { at: Vector3; text: string } | null = null

  // ---------- 한 프레임 ----------
  update(dt: number, time: number, f: Flyer) {
    this.me.x = f.x
    this.me.y = f.y
    this.me.z = f.z
    // 무리는 나래의 방향을 조금 늦게 따라온다. 급히 돌면 옆으로 흐른다.
    this.heading += wrap(f.heading - this.heading) * damp(1.5, dt)
    this.shake *= Math.exp(-4 * dt)
    this.calm += dt
    if (this.calm > 5 && this.life > 0 && this.life < 100 && !this.rules) this.life = Math.min(100, this.life + 6 * dt)

    if (this.mode !== 'off' && !this.over && !this.fighting) {
      this.next -= dt
      if (this.next <= 0) this.call()
    }
    this.pickRam(dt)

    this.rotors.clear()
    let alive = 0
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i]
      e.was.copy(e.world)
      if (e.dying) {
        // 불붙은 채 돌며 떨어지다가 터진다.
        e.dying += dt
        e.v.y -= 30 * dt
        e.at.addScaledVector(e.v, dt)
      } else if (e.away) {
        e.away += dt
        e.t += dt
        e.goal.set(e.at.x * 2 + 40, 220, 420)
        e.v.addScaledVector(this.tmp.subVectors(e.goal, e.at), 1.2 * dt)
        e.at.addScaledVector(e.v, dt)
      } else if (!e.ram || !this.charge(e, f, dt)) this.steer(e, dt)
      this.toWorld(e.at, e.world)
      const floor = f.solid(e.world.x, -e.world.z) + e.r + 3
      if (e.world.y < floor) {
        e.at.y += floor - e.world.y
        e.v.y = Math.max(0, e.v.y)
        e.world.y = floor
      }
      if (e.was.lengthSq()) e.speed.subVectors(e.world, e.was).divideScalar(dt)
      e.group.position.copy(e.world)
      this.pose(e, dt)
      e.group.updateMatrix()
      if (e.kind === 'train') this.follow(e)
      this.whirl(e, dt)
      e.burn = Math.max(0, e.burn - dt)
      const material = e.burn > 0 || e.dying || e.rush || (e.ram > 0 && Math.sin(e.ram * 26) > 0) ? this.hot : this.skin
      for (const child of e.group.children) (child as Mesh).material = material
      if (e.dying) {
        if (Math.random() < dt * 40) this.fire.add(Math.random() < 0.5 ? FLAME : SMOKE, e.world.x, e.world.y, e.world.z, e.speed.x * 0.7, e.speed.y * 0.5, e.speed.z * 0.7, 0.8, e.r * 0.5, e.r * 1.5, 0.5, 6)
        const long = e.kind === 'boss' ? 2.4 : e.kind === 'train' ? 1.4 : 0.75
        if (e.kind === 'boss' && Math.random() < dt * 7) this.fire.boom(this.tmp.copy(e.world).add(new Vector3(rand(-7, 7), rand(-7, 7), rand(-7, 7))), e.speed, 3.5, KINDS.boss.colors, true)
        if (e.dying > long) {
          this.fire.boom(e.world, this.tmp.copy(e.speed), e.kind === 'boss' ? 13 : e.dying >= 9 ? e.r * 0.4 : e.r, KINDS[e.kind].colors, this.lite)
          this.sound.boom(e.kind === 'boss' ? 1 : e.kind === 'train' ? 0.7 : 0.45)
          if (e.kind === 'boss') this.shake = 1
          this.scene.remove(e.group)
          this.enemies.splice(i, 1)
          if (!this.fighting) this.next = this.rules?.rest ?? rand(13, 20)
        }
        continue
      }
      if (e.away) {
        if (e.away > 3) {
          this.scene.remove(e.group)
          this.enemies.splice(i, 1)
        }
        continue
      }
      alive++
      this.attack(e, f, dt)
      if (!this.rules && e.kind === 'quad' && e.move > 0 && e.at.length() < 9) {
        this.hit(9)
        e.move = 0
        e.v.set(rand(-60, 60), 50, 70)
      }
    }

    this.rotors.flush()
    this.aimAt(f, dt)
    this.breathe(f, dt)
    this.fly(f, dt)
    this.fire.update(dt, this.bolts, time)
    this.report(f, alive)
  }

  /** 앞쪽에서 가장 가까이 겨눌 수 있는 드론을 고른다. */
  private aimAt(f: Flyer, dt: number) {
    let best = Infinity
    let pick: Enemy | null = null
    for (const e of this.enemies) {
      if (e.dying || e.away || (e.kind === 'boss' && this.enemies.some((o) => o.owner === e && !o.dying))) continue
      const dx = e.world.x - f.x
      const dy = -e.world.z - f.y
      const d = Math.hypot(dx, dy, e.world.y - f.z)
      const off = Math.abs(wrap(Math.atan2(dx, dy) - f.heading))
      if (d > RANGE || off > 1.15) continue
      const cost = off * 70 + d * 0.45 - (e === this.target ? 22 : 0) - (e.burn > 0 ? 10 : 0) - (e.ram ? 30 : 0)
      if (cost < best) {
        best = cost
        pick = e
      }
    }
    this.target = pick
    const want = this.tmp
    if (pick) want.copy(pick.world).addScaledVector(pick.speed, 0).sub(f.mouth).normalize()
    else want.set(Math.sin(f.heading), -0.12, -Math.cos(f.heading)).normalize()
    // 고개를 돌리는 데 시간이 걸린다.
    this.dir.lerp(want, damp(7.5, dt)).normalize()
    this.aim.yaw = clamp(wrap(Math.atan2(this.dir.x, -this.dir.z) - f.heading), -1.2, 1.2)
    this.aim.pitch = clamp(Math.asin(clamp(this.dir.y, -1, 1)), -0.8, 0.8)
  }

  private breathe(f: Flyer, dt: number) {
    const { aim, dir } = this
    const on = f.fire && !this.tired && this.life > 0 && !this.over
    aim.breath += ((on ? 1 : 0) - aim.breath) * damp(on ? 14 : 7, dt)
    this.heat = clamp(this.heat + (on ? -21 : 36) * dt, 0, 100)
    if (this.heat <= 0) this.tired = true
    if (this.tired && this.heat > 45) this.tired = false
    this.sound.roar(on ? 1 : 0)
    if (!on) return
    this.emit += dt * (this.lite ? 62 : 120)
    const pace = 205
    while (this.emit > 1) {
      this.emit--
      const back = Math.random() * dt
      const s = 0.05
      const vx = (dir.x + rand(-s, s)) * pace + f.speed.x
      const vy = (dir.y + rand(-s, s)) * pace + f.speed.y
      const vz = (dir.z + rand(-s, s)) * pace + f.speed.z
      this.fire.add(FLAME, f.mouth.x + dir.x * pace * back, f.mouth.y + dir.y * pace * back, f.mouth.z + dir.z * pace * back, vx, vy, vz, rand(0.6, 0.86), 0.7, rand(6, 10), 0.25, 9)
      if (Math.random() < 0.2) this.fire.add(SPARK, f.mouth.x, f.mouth.y, f.mouth.z, vx * 1.02 + rand(-12, 12), vy + rand(-12, 12), vz + rand(-12, 12), rand(0.4, 0.8), 0.5, 0.25, 0.4, -14)
      if (Math.random() < 0.07) this.fire.add(SMOKE, f.mouth.x + dir.x * 90, f.mouth.y + dir.y * 90, f.mouth.z + dir.z * 90, f.speed.x + dir.x * 60, f.speed.y + 8, f.speed.z + dir.z * 60, rand(0.9, 1.5), 4, 11, 1, 8)
    }
    // 불줄기에 닿은 것은 모두 탄다.
    const from = f.mouth
    for (const e of this.enemies) {
      if (e.dying || e.away) continue
      const spots = e.kind === 'train' ? [e.world, ...(e.parts.cars as Mesh[]).filter((m, i) => m.visible && i % 2 === 1).map((m) => m.position.clone().applyMatrix4(e.group.matrix))] : [e.world]
      for (const p of spots) {
        const along = (p.x - from.x) * dir.x + (p.y - from.y) * dir.y + (p.z - from.z) * dir.z
        if (along < 0 || along > RANGE) continue
        const miss = Math.hypot(p.x - from.x - dir.x * along, p.y - from.y - dir.y * along, p.z - from.z - dir.z * along)
        if (miss > e.r + 1.5 + along * 0.035) continue
        const shield = e.kind === 'boss' && this.enemies.some((o) => o.owner === e && !o.dying)
        if (shield) break
        e.burn = 0.14
        // 들이받으러 오는 드론은 불을 잘 버틴다. 쏘기보다 비키는 편이 낫다.
        e.hp -= 62 * dt * aim.breath * (e.ram ? 0.24 : 1)
        if (Math.random() < dt * 24) this.fire.add(FLAME, p.x + rand(-2, 2), p.y + rand(-2, 2), p.z + rand(-2, 2), e.speed.x, e.speed.y + 6, e.speed.z, 0.5, 1.5, 4.5, 0, 8)
        if (e.hp <= 0) this.down(e)
        break
      }
    }
    // 적의 탄도 불에 녹는다.
    this.bolts = this.bolts.filter(({ at }) => {
      const along = (at.x - from.x) * dir.x + (at.y - from.y) * dir.y + (at.z - from.z) * dir.z
      return along < 0 || along > 70 || Math.hypot(at.x - from.x - dir.x * along, at.y - from.y - dir.y * along, at.z - from.z - dir.z * along) > 1.6 + along * 0.02
    })
  }

  private fly(f: Flyer, dt: number) {
    let keep = 0
    for (const b of this.bolts) {
      b.age += dt
      b.at.addScaledVector(b.v, dt)
      if (b.age > 4) continue
      if (Math.hypot(b.at.x - f.x, b.at.y - f.z, b.at.z + f.y) < 3.6 + b.size * 0.5) {
        this.hit(this.rules ? (b.size > 2 ? 10 : 8) * this.rules.hurt : 6)
        this.fire.add(SPARK, b.at.x, b.at.y, b.at.z, f.speed.x, f.speed.y, f.speed.z, 0.3, 1.4, 3)
        // 쓰러지면 남은 탄은 이미 지워졌다.
        if (!this.bolts.length) return
        continue
      }
      this.bolts[keep++] = b
    }
    this.bolts.length = keep
  }

  private report(f: Flyer, alive: number) {
    const { hud, target } = this
    hud.bar('life', this.life / 100, this.life < 30)
    hud.bar('heat', this.heat / 100, this.tired)
    hud.text('foes', alive ? `남은 드론 ${alive}` : '')
    const v = new Vector3()
    const project = (p: Vector3) => {
      v.copy(p).project(f.camera)
      return { x: v.x * 0.5 + 0.5, y: 0.5 - v.y * 0.5, on: v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.98 }
    }
    if (target && !target.dying) {
      const s = project(target.world)
      const size = clamp((target.r * 2.6) / (target.world.distanceTo(f.camera.position) * Math.tan((f.camera.fov * Math.PI) / 360) * 2), 0.05, 0.5)
      hud.lock(s.x, s.y, size, s.on, target.burn > 0)
      hud.text('foe', KINDS[target.kind].name)
      hud.bar('foe', target.hp / target.max, false)
    } else {
      hud.lock(0, 0, 0, false, false)
      hud.bar('foe', 0, false)
    }
    // 화면 밖에만 드론이 있으면 어느 쪽인지 알려 준다.
    let near: Enemy | null = null
    let seen = false
    for (const e of this.enemies) {
      if (e.dying || e.away) continue
      if (project(e.world).on) seen = true
      else if (!near || e.at.lengthSq() < near.at.lengthSq()) near = e
    }
    const rams = this.enemies.filter((e) => e.ram && !e.dying)
    for (let i = 0; i < 2; i++) {
      const e = rams[i]
      const s = e && project(e.world)
      hud.danger(i, clamp(s?.x ?? 0, 0.08, 0.92), clamp(s?.y ?? 0, 0.12, 0.8), e && !e.rush ? clamp(1 - e.ram / this.rules!.ram.warn, 0, 1) : 0, !!s && v.z < 1)
    }
    if (near && !seen) hud.seek(wrap(Math.atan2(near.world.x - f.x, -near.world.z - f.y) - f.heading), true)
    else hud.seek(0, false)
    if (this.pop) {
      const s = project(this.pop.at)
      if (s.on) hud.pop(s.x, s.y, this.pop.text)
      this.pop = null
    }
  }

  dispose() {
    this.clear()
    this.fire.dispose()
    this.rotors.dispose()
    this.skin.dispose()
    this.hot.dispose()
  }
}
