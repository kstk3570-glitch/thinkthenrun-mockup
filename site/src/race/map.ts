/** 지어낸 섬 도시 너울시의 땅, 길, 건물 자리. x는 동쪽, z는 남쪽(m). 화면 없이 계산만 합니다. */

export type Lot = { x: number; z: number; w: number; d: number; h: number; turn: number; kind: 'tower' | 'house' | 'shed' | 'box'; seed: number; tint: number }
export type Edge = { id: number; a: string; b: string; pts: Float32Array; n: number; length: number; half: number; kind: Kind }
type Kind = 'city' | 'town' | 'wild' | 'port' | 'bridge'
export type Near = { edge: Edge; i: number; lat: number; dist: number; tx: number; tz: number; y: number }

export const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

// 섬의 바깥선
const COAST: [number, number][] = [
  [-980, 700], [-500, 765], [0, 750], [430, 745], [500, 640], [525, 450], [560, 250], [612, 185], [668, 250], [700, 430], [735, 580], [800, 700], [920, 745], [1150, 650], [1245, 350], [1235, -100], [1160, -400],
  [960, -640], [700, -810], [300, -890], [-100, -810], [-450, -910], [-850, -960], [-1150, -720], [-1310, -350], [-1270, 100], [-1250, 400], [-1140, 630]
]
const HILLS: [number, number, number, number][] = [[-800, -560, 74, 330], [150, -740, 40, 250], [640, -430, 26, 210], [-960, 140, 16, 190]]

export const NODES: Record<string, [number, number]> = {
  w1: [-900, 560], w2: [-1100, 250], w3: [-1050, -150], w4: [-900, -560], n1: [-450, -740], n2: [0, -600], n3: [450, -660], n4: [850, -450],
  e1: [1100, -100], e2: [1120, 300], e3: [900, 600], h1: [800, 300], h2: [800, 50], m1: [-400, -150], m2: [0, -180], m3: [400, -150]
}
for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) NODES[`g${i}${j}`] = [-400 + 200 * i, 100 + 180 * j]

const ROADS: [string, string, Kind, [number, number][]?][] = [
  ['g03', 'w1', 'town', [[-650, 655]]], ['w1', 'w2', 'town', [[-1065, 430]]], ['w2', 'w3', 'town', [[-1130, 50]]],
  ['w3', 'w4', 'wild', [[-1150, -290], [-1010, -350], [-1120, -490], [-1020, -610]]], ['w4', 'n1', 'wild', [[-790, -660], [-620, -820]]],
  ['n1', 'n2', 'wild', [[-220, -610]]], ['n2', 'n3', 'wild', [[220, -740]]], ['n3', 'n4', 'wild', [[680, -650]]], ['n4', 'e1', 'wild', [[1030, -320]]],
  ['e1', 'e2', 'port'], ['e2', 'e3', 'port', [[1070, 500]]], ['g43', 'e3', 'bridge', [[560, 655], [740, 645]]],
  ['h1', 'e2', 'port'], ['h2', 'e1', 'port', [[960, 10]]], ['h1', 'h2', 'port'], ['h1', 'e3', 'port', [[800, 470]]], ['g40', 'h2', 'town', [[600, 60]]],
  ['g00', 'm1', 'town'], ['g20', 'm2', 'town'], ['g40', 'm3', 'town'], ['m1', 'm2', 'town', [[-200, -195]]], ['m2', 'm3', 'town', [[200, -120]]],
  ['m1', 'w3', 'town', [[-720, -90]]], ['m2', 'n2', 'wild', [[70, -380]]], ['m3', 'n4', 'wild', [[610, -230]]], ['n1', 'm1', 'wild', [[-560, -560], [-350, -430], [-440, -290]]], ['w2', 'g01', 'town', [[-750, 190]]]
]
for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) ROADS.push([`g${i}${j}`, `g${i + 1}${j}`, 'city'])
for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) ROADS.push([`g${i}${j}`, `g${i}${j + 1}`, 'city'])
const HALF: Record<Kind, number> = { city: 9, town: 7.5, wild: 7, port: 8, bridge: 8 }
export const WALK = 4

export const GRID = { x0: -1500, z0: -1200, step: 10, nx: 301, nz: 221 }

function spline(p: [number, number][], out: [number, number][], closed = false, steps = 16) {
  const n = p.length
  const at = (i: number) => (closed ? p[(i + n) % n] : i < 0 ? [2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]] : i >= n ? [2 * p[n - 1][0] - p[n - 2][0], 2 * p[n - 1][1] - p[n - 2][1]] : p[i])
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 0; k < steps; k++) {
      const t = k / steps
      const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)
      out.push([f(0), f(1)])
    }
  }
  if (!closed) out.push(p[n - 1])
}

/** 일정한 간격으로 다시 찍는다 */
export function resample(p: [number, number][], step: number): [number, number][] {
  const s = [0]
  for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  const n = Math.max(1, Math.round(s[s.length - 1] / step))
  const out: [number, number][] = []
  let j = 0
  for (let i = 0; i <= n; i++) {
    const at = (s[s.length - 1] * i) / n
    while (j < p.length - 2 && s[j + 1] < at) j++
    const t = (at - s[j]) / (s[j + 1] - s[j] || 1)
    out.push([p[j][0] + (p[j + 1][0] - p[j][0]) * t, p[j][1] + (p[j + 1][1] - p[j][1]) * t])
  }
  return out
}

const CELL = 24
const key = (i: number, j: number) => (i + 200) * 1000 + j + 200

export class IslandMap {
  readonly heights = new Float32Array(GRID.nx * GRID.nz)
  /** 물가까지의 거리. 안쪽이 + */
  readonly shore = new Float32Array(GRID.nx * GRID.nz)
  readonly edges: Edge[] = []
  readonly links: Record<string, { edge: Edge; out: boolean }[]> = {}
  readonly lots: Lot[] = []
  readonly trees: { x: number; z: number; s: number; kind: 0 | 1 | 2 }[] = []
  readonly lamps: { x: number; z: number; turn: number }[] = []
  /** 뛰어오르는 발판: 가운데, 방향, 길이, 높이 */
  readonly ramps = [
    { x: -520, z: 712, turn: Math.PI / 2, l: 13, w: 7, h: 2.3 }, { x: 180, z: 700, turn: -Math.PI / 2, l: 13, w: 7, h: 2.3 }, { x: 960, z: 180, turn: 0, l: 15, w: 8, h: 2.9 }, { x: -560, z: -330, turn: 0.9, l: 15, w: 8, h: 2.7 }
  ]
  readonly coast: [number, number][] = []
  private roads = new Map<number, number[]>()
  private solids = new Map<number, number[]>()
  private trunks = new Map<number, number[]>()

  constructor() {
    spline(COAST, this.coast, true, 6)
    this.land()
    ROADS.forEach(([a, b, kind, mids], id) => this.road(id, a, b, kind, mids ?? []))
    this.place()
  }

  private land() {
    const c = this.coast
    for (let j = 0; j < GRID.nz; j++)
      for (let i = 0; i < GRID.nx; i++) {
        const x = GRID.x0 + i * GRID.step
        const z = GRID.z0 + j * GRID.step
        let best = 1e12
        let inside = false
        for (let k = 0, l = c.length - 1; k < c.length; l = k++) {
          const [ax, az] = c[l]
          const [bx, bz] = c[k]
          const dx = bx - ax
          const dz = bz - az
          const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1)
          best = Math.min(best, (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2)
          if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside
        }
        const d = Math.sqrt(best) * (inside ? 1 : -1)
        let h = -8 + 8.6 * smooth(-45, 4, d) + 2.6 * smooth(4, 42, d)
        for (const [hx, hz, a, r] of HILLS) h += a * Math.exp(-((x - hx) ** 2 + (z - hz) ** 2) / (r * r)) * smooth(15, 190, d)
        this.heights[j * GRID.nx + i] = h
        this.shore[j * GRID.nx + i] = d
      }
  }

  private sample(field: Float32Array, x: number, z: number) {
    const u = clamp((x - GRID.x0) / GRID.step, 0, GRID.nx - 1.001)
    const v = clamp((z - GRID.z0) / GRID.step, 0, GRID.nz - 1.001)
    const i = Math.floor(u)
    const j = Math.floor(v)
    const a = u - i
    const b = v - j
    const k = j * GRID.nx + i
    return (field[k] * (1 - a) + field[k + 1] * a) * (1 - b) + (field[k + GRID.nx] * (1 - a) + field[k + GRID.nx + 1] * a) * b
  }
  height = (x: number, z: number) => this.sample(this.heights, x, z)
  inland = (x: number, z: number) => this.sample(this.shore, x, z)

  private road(id: number, a: string, b: string, kind: Kind, mids: [number, number][]) {
    const raw: [number, number][] = []
    spline([NODES[a], ...mids, NODES[b]], raw)
    const pts = resample(raw, 5)
    const data = new Float32Array(pts.length * 3)
    pts.forEach(([x, z], i) => {
      const t = i / (pts.length - 1)
      const ground = this.height(x, z)
      data.set([x, kind === 'bridge' ? Math.max(ground, this.height(...NODES[a]) * (1 - t) + this.height(...NODES[b]) * t + 10 * Math.sin(Math.PI * t) ** 1.5) : ground, z], i * 3)
    })
    const edge: Edge = { id, a, b, pts: data, n: pts.length, length: (pts.length - 1) * 5, half: HALF[kind], kind }
    this.edges.push(edge)
    ;(this.links[a] ??= []).push({ edge, out: true })
    ;(this.links[b] ??= []).push({ edge, out: false })
    pts.forEach(([x, z], i) => this.put(this.roads, x, z, id * 1000 + i))
  }
  private put(map: Map<number, number[]>, x: number, z: number, v: number) {
    const k = key(Math.floor(x / CELL), Math.floor(z / CELL))
    const list = map.get(k)
    if (list) list.push(v)
    else map.set(k, [v])
  }
  private around(map: Map<number, number[]>, x: number, z: number, reach: number, each: (v: number) => void) {
    const i = Math.floor(x / CELL)
    const j = Math.floor(z / CELL)
    for (let a = -reach; a <= reach; a++) for (let b = -reach; b <= reach; b++) map.get(key(i + a, j + b))?.forEach(each)
  }

  /** 가장 가까운 길. 48m 안에 없으면 null */
  near(x: number, z: number, skip?: Edge): Near | null {
    let best = 1e9
    let found = -1
    this.around(this.roads, x, z, 2, (v) => {
      const e = this.edges[Math.floor(v / 1000)]
      if (e === skip) return
      const i = v % 1000
      const d = (e.pts[i * 3] - x) ** 2 + (e.pts[i * 3 + 2] - z) ** 2
      if (d < best) {
        best = d
        found = v
      }
    })
    if (found < 0) return null
    const edge = this.edges[Math.floor(found / 1000)]
    const at = found % 1000
    const i = clamp(at, 1, edge.n - 2)
    const p = edge.pts
    const dx = p[i * 3 + 3] - p[i * 3 - 3]
    const dz = p[i * 3 + 5] - p[i * 3 - 1]
    const l = Math.hypot(dx, dz) || 1
    const tx = dx / l
    const tz = dz / l
    const ox = x - p[at * 3]
    const oz = z - p[at * 3 + 2]
    const along = clamp((ox * tx + oz * tz) / 5, -1, 1)
    const to = clamp(at + Math.sign(along), 0, edge.n - 1)
    const lat = -ox * tz + oz * tx
    const over = (at === 0 && along < 0) || (at === edge.n - 1 && along > 0) ? Math.abs(along) * 5 : 0
    return { edge, i: at, lat, dist: Math.hypot(lat, over), tx, tz, y: p[at * 3 + 1] + (p[to * 3 + 1] - p[at * 3 + 1]) * Math.abs(along) }
  }

  /** 바퀴가 닿는 높이 */
  ground(x: number, z: number, n: Near | null) {
    if (n?.edge.kind === 'bridge' && Math.abs(n.lat) < n.edge.half + 1) return n.y + 0.08
    let y = this.height(x, z) + 0.06
    for (const r of this.ramps) {
      const dx = x - r.x
      const dz = z - r.z
      const along = -Math.sin(r.turn) * dx - Math.cos(r.turn) * dz + r.l / 2
      const side = Math.cos(r.turn) * dx - Math.sin(r.turn) * dz
      if (along > 0 && along < r.l && Math.abs(side) < r.w / 2) y += (r.h * along) / r.l
    }
    return y
  }

  solidsNear(x: number, z: number, each: (lot: Lot) => void) {
    this.around(this.solids, x, z, 0, (v) => each(this.lots[v]))
  }
  treesNear(x: number, z: number, each: (t: { x: number; z: number; s: number }) => void) {
    this.around(this.trunks, x, z, 1, (v) => each(this.trees[v]))
  }

  addLot(lot: Lot) {
    const v = this.lots.push(lot) - 1
    const r = Math.hypot(lot.w, lot.d) / 2 + 4
    for (let i = Math.floor((lot.x - r) / CELL); i <= Math.floor((lot.x + r) / CELL); i++)
      for (let j = Math.floor((lot.z - r) / CELL); j <= Math.floor((lot.z + r) / CELL); j++) {
        const list = this.solids.get(key(i, j))
        if (list) list.push(v)
        else this.solids.set(key(i, j), [v])
      }
  }
  /** 길과 다른 건물에서 떨어져 있는지 */
  private free(x: number, z: number, r: number, gap: number) {
    for (const [ox, oz] of r < 4 ? [[0, 0]] : [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
      const n = this.near(x + ox, z + oz)
      if (n && n.dist < n.edge.half + gap) return false
    }
    let ok = true
    this.around(this.solids, x, z, 1, (v) => {
      const l = this.lots[v]
      if (Math.hypot(l.x - x, l.z - z) < r + Math.hypot(l.w, l.d) * 0.42) ok = false
    })
    return ok && !this.ramps.some((p) => Math.hypot(p.x - x, p.z - z) < r + 34)
  }
  private plant(x: number, z: number, s: number, kind: 0 | 1 | 2) {
    const v = this.trees.push({ x, z, s, kind }) - 1
    this.put(this.trunks, x, z, v)
  }

  private place() {
    const rnd = random(77)
    // 도심 구역
    const PARK = ['1,1']
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3; j++) {
        const x0 = -400 + 200 * i + 9 + WALK + 2
        const z0 = 100 + 180 * j + 9 + WALK + 2
        const w = 200 - 30
        const d = 180 - 30
        if (PARK.includes(`${i},${j}`)) {
          for (let k = 0; k < 90; k++) {
            const x = x0 + rnd() * w
            const z = z0 + rnd() * d
            if (Math.hypot(x - x0 - w / 2, z - z0 - d / 2) > 26) this.plant(x, z, 0.8 + rnd() * 0.5, 0)
          }
          continue
        }
        const nx = 4
        const nz = 3
        for (let a = 0; a < nx; a++)
          for (let b = 0; b < nz; b++) {
            const middle = a > 0 && a < nx - 1 && b === 1
            if (middle && rnd() < 0.6) continue
            const cw = w / nx
            const cd = d / nz
            const bw = cw - 3 - rnd() * 6
            const bd = cd - 3 - rnd() * 7
            const x = x0 + cw * (a + 0.5)
            const z = z0 + cd * (b + 0.5)
            const core = Math.exp(-((x - 60) ** 2 + (z - 250) ** 2) / 210 ** 2)
            this.addLot({ x, z, w: bw, d: bd, h: 12 + rnd() * 16 + core * (20 + rnd() * 105), turn: 0, kind: 'tower', seed: rnd(), tint: rnd() })
          }
      }
    for (const e of this.edges) {
      if (e.kind === 'bridge') continue
      const step = e.kind === 'city' ? 36 : e.kind === 'town' ? 40 : e.kind === 'port' ? 44 : 52
      for (let s = 24, side = 1; s < e.length - 22; s += step / 2, side = -side) {
        const i = Math.round(s / 5)
        const [x, z, tx, tz] = this.at(e, i)
        const o = e.half + (e.kind === 'city' ? 1.4 : 1.8)
        this.lamps.push({ x: x - tz * o * side, z: z + tx * o * side, turn: Math.atan2(tx, tz) + (side > 0 ? Math.PI : 0) })
      }
      if (e.kind === 'town')
        for (let s = 26; s < e.length - 24; s += 23)
          for (const side of [1, -1]) {
            const [x, z, tx, tz] = this.at(e, Math.round(s / 5))
            const o = e.half + 15 + rnd() * 5
            const px = x - tz * o * side
            const pz = z + tx * o * side
            const w = 10 + rnd() * 5
            if (rnd() < 0.18 || this.inland(px, pz) < 34 || !this.free(px, pz, 8, 5)) continue
            this.addLot({ x: px, z: pz, w, d: 9 + rnd() * 3, h: 4.2 + (rnd() < 0.5 ? 3 : 0), turn: Math.atan2(-tz, tx), kind: 'house', seed: rnd(), tint: rnd() })
          }
      if (e.kind === 'port')
        for (let s = 34; s < e.length - 30; s += 40)
          for (const side of [1, -1]) {
            const [x, z, tx, tz] = this.at(e, Math.round(s / 5))
            const shed = rnd() < 0.42
            const o = e.half + (shed ? 24 : 16)
            const px = x - tz * o * side
            const pz = z + tx * o * side
            const turn = Math.atan2(-tz, tx)
            if (this.inland(px, pz) < 22) continue
            if (shed) {
              if (this.free(px, pz, 17, 5)) this.addLot({ x: px, z: pz, w: 32, d: 22, h: 9 + rnd() * 4, turn, kind: 'shed', seed: rnd(), tint: rnd() })
            } else if (this.free(px, pz, 12, 4))
              for (let a = -1; a <= 1; a++) for (let b = 0; b < 3; b++) this.addLot({ x: px + tx * a * 13 - tz * (b * 2.9 - 3) * side, z: pz + tz * a * 13 + tx * (b * 2.9 - 3) * side, w: 12.2, d: 2.5, h: 2.6 * (1 + Math.floor(rnd() * 4)), turn, kind: 'box', seed: rnd(), tint: rnd() })
          }
    }
    // 나무: 길가와 언덕, 바닷가 야자수
    for (let k = 0; k < 9000 && this.trees.length < 2300; k++) {
      const x = -1300 + rnd() * 2560
      const z = -960 + rnd() * 1740
      const d = this.inland(x, z)
      if (d < 14) continue
      const beach = z > 655 && x < 440
      const urban = x > -395 && x < 395 && z > 105 && z < 640
      if (urban || (x > 560 && z > -60)) continue
      if (beach ? rnd() > 0.35 : d < 34) continue
      if (!this.free(x, z, 2, beach ? 6 : 4.5)) continue
      this.plant(x, z, 0.75 + rnd() * 0.75, beach ? 2 : this.height(x, z) > 22 && rnd() < 0.75 ? 1 : 0)
    }
    for (const e of this.edges)
      if (e.kind === 'city')
        for (let s = 30; s < e.length - 26; s += 18)
          for (const side of [1, -1]) {
            const [x, z, tx, tz] = this.at(e, Math.round(s / 5))
            const o = e.half + 2.9
            this.plant(x - tz * o * side, z + tx * o * side, 0.62 + rnd() * 0.2, 0)
          }
  }
  /** 길 위 i번째 점과 방향 */
  at(e: Edge, i: number): [number, number, number, number] {
    const a = clamp(i, 1, e.n - 2)
    const dx = e.pts[a * 3 + 3] - e.pts[a * 3 - 3]
    const dz = e.pts[a * 3 + 5] - e.pts[a * 3 - 1]
    const l = Math.hypot(dx, dz)
    const k = clamp(i, 0, e.n - 1)
    return [e.pts[k * 3], e.pts[k * 3 + 2], dx / l, dz / l]
  }
}

/** 코스가 지나는 가운데 선. 4m마다 [x, z]이고 마지막은 처음과 이어진다. */
export class Track {
  readonly n: number
  readonly step: number
  readonly length: number
  readonly x: Float32Array
  readonly z: Float32Array
  readonly tx: Float32Array
  readonly tz: Float32Array
  /** 굽은 정도(1/반지름). 오른쪽이 + */
  readonly bend: Float32Array

  constructor(map: IslandMap, nodes: string[]) {
    const raw: [number, number][] = []
    nodes.forEach((a, i) => {
      const b = nodes[(i + 1) % nodes.length]
      const link = map.links[a].find(({ edge, out }) => (out ? edge.b : edge.a) === b)
      if (!link) throw new Error(`${a}에서 ${b}로 가는 길이 없습니다.`)
      const { edge, out } = link
      for (let k = 0; k < edge.n - 1; k++) {
        const j = out ? k : edge.n - 1 - k
        raw.push([edge.pts[j * 3], edge.pts[j * 3 + 2]])
      }
    })
    raw.push(raw[0])
    const even = resample(raw, 4)
    even.pop()
    const n = (this.n = even.length)
    // 모퉁이를 둥글게 다듬는다.
    let p = even
    for (let round = 0; round < 2; round++)
      p = p.map((_, i) => {
        let sx = 0
        let sz = 0
        for (let k = -3; k <= 3; k++) {
          const q = p[(i + k + n) % n]
          sx += q[0]
          sz += q[1]
        }
        return [sx / 7, sz / 7]
      })
    this.x = Float32Array.from(p, (q) => q[0])
    this.z = Float32Array.from(p, (q) => q[1])
    this.tx = new Float32Array(n)
    this.tz = new Float32Array(n)
    this.bend = new Float32Array(n)
    let total = 0
    for (let i = 0; i < n; i++) {
      const a = (i + n - 1) % n
      const b = (i + 1) % n
      const dx = this.x[b] - this.x[a]
      const dz = this.z[b] - this.z[a]
      const l = Math.hypot(dx, dz) || 1
      this.tx[i] = dx / l
      this.tz[i] = dz / l
      total += Math.hypot(this.x[b] - this.x[i], this.z[b] - this.z[i])
    }
    this.length = total
    this.step = total / n
    for (let i = 0; i < n; i++) {
      const a = (i + n - 2) % n
      const b = (i + 2) % n
      this.bend[i] = Math.asin(clamp(this.tx[a] * this.tz[b] - this.tz[a] * this.tx[b], -1, 1)) / (4 * this.step)
    }
  }
  /** 지난 자리 둘레에서만 찾는다. 길을 가로질러도 건너뛰지 않는다. */
  follow(from: number, x: number, z: number, back = 6, ahead = 14) {
    let best = 1e9
    let at = from
    for (let k = -back; k <= ahead; k++) {
      const i = (((from + k) % this.n) + this.n) % this.n
      const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2
      if (d < best) {
        best = d
        at = from + k
      }
    }
    return { at, dist: Math.sqrt(best) }
  }
}
