import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  InstancedMesh,
  BoxGeometry,
  Matrix4,
  Mesh,
  Points,
  Quaternion,
  SRGBColorSpace,
  ShapeUtils,
  Sphere,
  Vector2,
  Vector3,
  type Material,
  type Scene
} from 'three'
import { loadPack, type Assets, type Pack } from './data'
import { buildingMaterial, groundMaterial, lampMaterial, roadMaterial, signMaterial, signTexture, waterMaterial, SIGN_ROWS } from './shade'

const APT = 1
const GLASS = 2
const HANOK = 5
const GROUND = { grass: 0, forest: 1, water: 2, pitch: 3, plaza: 4, sand: 5, farm: 6, yard: 7, play: 8, rail: 9, river: 10 }
const GROUND_COLOR = ['#8fa96b', '#647f56', '#4f8ea8', '#cdb08a', '#cfc8b8', '#bdb39c', '#a8b27c', '#b3b59c', '#bd8a6c', '#a19a90', '#3a7f9c']
const BASE = '#b5b0a5'

const hex = (list: string[]) => list.map((c) => { const k = new Color(c); return [k.r * 255, k.g * 255, k.b * 255] as const })
const WALL = [
  hex(['#b5694c', '#c58a68', '#d9c6a8', '#a85a45', '#cfc3b0', '#e0d5c2', '#bd7a5b', '#c9b295']),
  hex(['#f0ece2', '#e8e0d0', '#efe6d6', '#dfe3e4', '#f3efe8', '#e9dcc8']),
  hex(['#8fa3b0', '#a7b4bb', '#6f8796', '#b9bdbd', '#7d8d94', '#c4beb2']),
  hex(['#d8cfc0', '#c9b8a2', '#e3ddd0', '#b9b3aa', '#cdb59a', '#dcd6cc', '#bfa78e']),
  hex(['#e9dcbc', '#e6cfa6', '#dfe0cf', '#e8d5c0']),
  hex(['#e7dcc6', '#dccdb2']),
  hex(['#b9c0c2', '#9fb0b5', '#c8c5bc', '#7fa0b3'])
]
const ROOF = [
  // 서울 다세대 옥상의 초록 방수칠
  hex(['#5f9377', '#6d9f83', '#5f9377', '#84877e', '#98968b', '#5a8c80', '#a66f58', '#888a83', '#9f988c', '#757a76']),
  hex(['#93968f', '#a3a39a', '#868f87', '#7f9581']),
  hex(['#8d9496', '#a2a6a5', '#7c8588']),
  hex(['#8b8c83', '#6d9f83', '#9b998e', '#787c77', '#8f8c83', '#82867d', '#a6a194']),
  hex(['#739f86', '#a6a59a', '#6a929c']),
  hex(['#4b535c', '#525a61', '#454c54']),
  hex(['#6f9db8', '#a8adad', '#8a9a9f', '#5f8fae'])
]
const ROAD = hex(['#54575d', '#565960', '#5c5f64', '#66686b', '#7c7c7a', '#8d8b85', '#cbb894', '#66686b', '#8d8377'])
const WALK = hex(['#c2baab'])[0]
const DECK = hex(['#b9b6ac'])[0]
const WIDTH = [22, 20, 14, 9, 6, 4, 2.4, 4, 3]
const WIDTH_ONE = [11, 11, 8.5, 6, 4.6, 4, 2.4, 4, 3]

/** 자동차와 사람이 따라가는 길 */
export type Road = { k: number; one: boolean; half: number; pts: Float32Array; at: Float32Array; length: number; from: string; to: string; bridge: boolean }

/** 꼭짓점을 이어 담는 큰 그릇. 칸마다 새로 만들지 않고 함께 씁니다. */
class Mold {
  p = new Float32Array(3 * 900000)
  n = new Int8Array(3 * 900000)
  c = new Uint8Array(4 * 900000)
  a = new Float32Array(4 * 900000)
  b = new Uint8Array(4 * 900000)
  i = new Uint32Array(6 * 450000)
  v = 0
  t = 0
  reset() {
    this.v = this.t = 0
  }
  vert(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: readonly [number, number, number], a0 = 0, a1 = 0, a2 = 0, a3 = 0) {
    const { v } = this
    this.p[v * 3] = x
    this.p[v * 3 + 1] = y
    this.p[v * 3 + 2] = z
    this.n[v * 3] = nx * 127
    this.n[v * 3 + 1] = ny * 127
    this.n[v * 3 + 2] = nz * 127
    this.c[v * 4] = c[0]
    this.c[v * 4 + 1] = c[1]
    this.c[v * 4 + 2] = c[2]
    this.c[v * 4 + 3] = 255
    this.a[v * 4] = a0
    this.a[v * 4 + 1] = a1
    this.a[v * 4 + 2] = a2
    this.a[v * 4 + 3] = a3
    return this.v++
  }
  info(from: number, kind: number, seed: number, height: number, roof: number) {
    for (let v = from; v < this.v; v++) {
      this.b[v * 4] = kind
      this.b[v * 4 + 1] = seed
      this.b[v * 4 + 2] = height
      this.b[v * 4 + 3] = roof
    }
  }
  tri(a: number, b: number, c: number) {
    this.i[this.t++] = a
    this.i[this.t++] = b
    this.i[this.t++] = c
  }
  quad(a: number, b: number, c: number, d: number) {
    this.tri(a, b, c)
    this.tri(a, c, d)
  }
  make(aux: '' | 'aWall' | 'aRoad' | 'uv') {
    const g = new BufferGeometry()
    const { v } = this
    g.setAttribute('position', new BufferAttribute(this.p.slice(0, v * 3), 3))
    g.setAttribute('normal', new BufferAttribute(this.n.slice(0, v * 3), 3, true))
    g.setAttribute('color', new BufferAttribute(aux === 'aRoad' || aux === 'aWall' ? drop(this.c, v) : this.c.slice(0, v * 4), aux === 'aRoad' || aux === 'aWall' ? 3 : 4, true))
    if (aux === 'aRoad') g.setAttribute('aRoad', new BufferAttribute(this.a.slice(0, v * 4), 4))
    if (aux === 'aWall' || aux === 'uv') {
      const uv = new Float32Array(v * 2)
      for (let i = 0; i < v; i++) {
        uv[i * 2] = this.a[i * 4]
        uv[i * 2 + 1] = this.a[i * 4 + 1]
      }
      g.setAttribute(aux, new BufferAttribute(uv, 2))
    }
    if (aux === 'aWall') g.setAttribute('aInfo', new BufferAttribute(this.b.slice(0, v * 4), 4, true))
    g.setIndex(new BufferAttribute(this.i.slice(0, this.t), 1))
    g.computeBoundingSphere()
    return g
  }
}
const PARTS = 3
/** 한 칸(2km)을 아홉으로 나눠, 화면 밖이나 뒤쪽의 건물과 길은 그리지 않게 한다. 꼭짓점은 함께 쓴다. */
function split(whole: BufferGeometry, half: number) {
  const { array: at } = whole.attributes.position
  const index = whole.index!.array
  const cell = (v: number) => Math.min(PARTS - 1, Math.max(0, Math.floor(((at[v] + half) / (half * 2)) * PARTS)))
  const lists: number[][] = Array.from({ length: PARTS * PARTS }, () => [])
  for (let i = 0; i < index.length; i += 3) lists[cell(index[i] * 3 + 2) * PARTS + cell(index[i] * 3)].push(index[i], index[i + 1], index[i + 2])
  return lists
    .filter((list) => list.length)
    .map((list) => {
      const part = new BufferGeometry()
      for (const name in whole.attributes) part.setAttribute(name, whole.attributes[name])
      part.setIndex(new BufferAttribute(new Uint32Array(list), 1))
      const box = new Box3()
      for (const v of list) box.expandByPoint(corner.fromArray(at, v * 3))
      part.boundingSphere = box.getBoundingSphere(new Sphere())
      return part
    })
}
const corner = new Vector3()
const drop = (c: Uint8Array, n: number) => {
  const out = new Uint8Array(n * 3)
  for (let i = 0; i < n; i++) {
    out[i * 3] = c[i * 4]
    out[i * 3 + 1] = c[i * 4 + 1]
    out[i * 3 + 2] = c[i * 4 + 2]
  }
  return out
}

export type Tile = {
  i: number
  j: number
  cx: number
  cy: number
  group: Group
  signs: Mesh | null
  lamps: Points | null
  roads: Road[]
  /** 8m 칸마다 땅 종류(나무 심기용), 4m 칸마다 건물 높이(m/2) */
  kind: Uint8ClampedArray
  tall: Uint8ClampedArray
  street: Float32Array
}
const KIND_N = 250
const TALL_N = 500

type Slot = { i: number; j: number; cx: number; cy: number; far: Mesh; sky: InstancedMesh | null; state: 'none' | 'loading' | 'ready'; pack?: Pack; tile?: Tile; failed?: number }

export class City {
  readonly slots: Slot[] = []
  readonly tiles = new Set<Tile>()
  private mold = new Mold()
  private job: { slot: Slot; run: Generator<void, Tile> } | null = null
  private loading = 0
  private road = roadMaterial(true)
  private deck = roadMaterial(false)
  private building = buildingMaterial()
  private water = waterMaterial()
  private sign
  private lamp = lampMaterial()
  private far
  private disposed = false
  version = 0
  reach: number

  constructor(
    private scene: Scene,
    private assets: Assets,
    private lite: boolean
  ) {
    this.reach = lite ? 2000 : 3400
    this.sign = signMaterial(signTexture(assets.info.shops))
    const { info, map } = assets
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 4
    this.far = groundMaterial(map as CanvasTexture, true)
    const sky = this.skyline()
    for (let i = 0; i < info.cols; i++)
      for (let j = 0; j < info.rows; j++) {
        const cx = info.x0 + (i + 0.5) * info.tile
        const cy = info.y0 + (j + 0.5) * info.tile
        const far = new Mesh(this.sheet(cx, cy, 20, true), this.far)
        far.position.set(cx, 0, -cy)
        scene.add(far)
        const tall = sky.get(`${i}_${j}`) ?? null
        if (tall) scene.add(tall)
        this.slots.push({ i, j, cx, cy, far, sky: tall, state: 'none' })
      }
  }

  /** 땅 한 장. 가장자리는 아래로 접어 틈을 가립니다. */
  private sheet(cx: number, cy: number, n: number, far: boolean) {
    const { terrain, info } = this.assets
    const size = info.tile
    const step = size / n
    const W = info.cols * size
    const H = info.rows * size
    const pos: number[] = []
    const uv: number[] = []
    const index: number[] = []
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++) {
        const x = cx - size / 2 + i * step
        const y = cy - size / 2 + j * step
        pos.push(x - cx, terrain.at(x, y) - (far ? 1 : 0), cy - y)
        if (far) uv.push((x - info.x0) / W, (y - info.y0) / H)
        else uv.push(i / n, j / n)
      }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const a = j * (n + 1) + i
        index.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1)
      }
    const edge = (at: (k: number) => number, flip: boolean) => {
      for (let k = 0; k <= n; k++) {
        const o = at(k)
        pos.push(pos[o * 3], pos[o * 3 + 1] - 30, pos[o * 3 + 2])
        uv.push(uv[o * 2], uv[o * 2 + 1])
        const m = pos.length / 3 - 1
        if (k < n) index.push(...(flip ? [o, at(k + 1), m, at(k + 1), m + 1, m] : [o, m, at(k + 1), at(k + 1), m, m + 1]))
      }
    }
    edge((k) => k, false)
    edge((k) => n * (n + 1) + k, true)
    edge((k) => k * (n + 1), true)
    edge((k) => k * (n + 1) + n, false)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
    g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
    g.setIndex(index)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }

  /** 아직 불러오지 않은 먼 동네의 높은 건물 */
  private skyline() {
    const { skyline: s, info, terrain } = this.assets
    const [x, y, w, l, a, h] = [s.num('x', 1), s.num('y', 1), s.num('w', 0.1), s.num('l', 0.1), s.num('a', 0.001), s.num('h', 0.1)]
    const k = s.num('k', 1)
    const lists = new Map<string, number[]>()
    for (let n = 0; n < x.length; n++) {
      const key = `${Math.floor((x[n] - info.x0) / info.tile)}_${Math.floor((y[n] - info.y0) / info.tile)}`
      if (!lists.has(key)) lists.set(key, [])
      if (!this.lite || h[n] > 60) lists.get(key)!.push(n)
    }
    const out = new Map<string, InstancedMesh>()
    const m = new Matrix4()
    const q = new Quaternion()
    const up = new Vector3(0, 1, 0)
    for (const [key, list] of lists) {
      if (!list.length) continue
      const box = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
      const info4 = new Uint8Array(24 * 4)
      const wall = new Float32Array(48)
      const white = new Uint8Array(72).fill(255)
      const nor = box.attributes.normal
      const at = box.attributes.position
      for (let v = 0; v < 24; v++) {
        info4.set([APT, 40, 255, Math.abs(nor.getY(v)) > 0.5 ? 255 : 0], v * 4)
        wall[v * 2] = (at.getX(v) + at.getZ(v) + 1) * 26
        wall[v * 2 + 1] = at.getY(v) * 76 + 4
      }
      box.setAttribute('aInfo', new BufferAttribute(info4, 4, true))
      box.setAttribute('aWall', new BufferAttribute(wall, 2))
      box.setAttribute('color', new BufferAttribute(white, 3, true))
      const mesh = new InstancedMesh(box, this.building, list.length)
      const color = new Color()
      list.forEach((n, i) => {
        mesh.setMatrixAt(i, m.compose(new Vector3(x[n], terrain.at(x[n], y[n]) - 2, -y[n]), q.setFromAxisAngle(up, a[n]), new Vector3(w[n], h[n] + 2, l[n])))
        const c = WALL[k[n]][n % WALL[k[n]].length]
        mesh.setColorAt(i, color.setRGB(c[0] / 255, c[1] / 255, c[2] / 255))
      })
      mesh.computeBoundingSphere()
      out.set(key, mesh)
    }
    return out
  }

  private distance(slot: Slot, x: number, y: number) {
    const half = this.assets.info.tile / 2
    return Math.hypot(Math.max(0, Math.abs(x - slot.cx) - half), Math.max(0, Math.abs(y - slot.cy) - half))
  }

  /** 가까운 칸을 불러오고 먼 칸을 치웁니다. budget: 이번 프레임에 쓸 시간(ms) */
  update(x: number, y: number, budget: number) {
    const wanted = this.slots.map((slot) => [this.distance(slot, x, y), slot] as const).sort((a, b) => a[0] - b[0])
    for (const [d, slot] of wanted) {
      if (d > this.reach + 700 && slot.tile) this.unload(slot)
      else if (d > this.reach + 700 && slot.pack) {
        slot.pack = undefined
        slot.state = 'none'
      }
      if (slot.tile) {
        if (slot.tile.signs) slot.tile.signs.visible = d < (this.lite ? 450 : 900)
        if (slot.tile.lamps) slot.tile.lamps.visible = d < 3000
      }
      if (d < this.reach && slot.state === 'none' && this.loading < 4 && (!slot.failed || slot.failed < performance.now())) {
        slot.state = 'loading'
        this.loading++
        loadPack(`${slot.i}_${slot.j}.bin`)
          .then((pack) => (slot.pack = pack))
          .catch(() => {
            slot.state = 'none'
            slot.failed = performance.now() + 5000
          })
          .finally(() => this.loading--)
      }
    }
    const end = performance.now() + budget
    while (performance.now() < end) {
      if (!this.job) {
        const next = wanted.find(([d, s]) => s.pack && !s.tile && d < this.reach + 700)?.[1]
        if (!next) return
        this.job = { slot: next, run: this.build(next, next.pack!) }
      }
      const step = this.job.run.next()
      if (!step.done) continue
      const { slot } = this.job
      this.job = null
      slot.tile = step.value
      slot.pack = undefined
      slot.state = 'ready'
      slot.far.visible = false
      if (slot.sky) slot.sky.visible = false
      this.tiles.add(step.value)
      this.scene.add(step.value.group)
      this.version++
    }
  }

  /** 가까운 칸이 모두 준비되었는지(0~1) */
  ready(x: number, y: number, radius: number) {
    const near = this.slots.filter((s) => this.distance(s, x, y) < radius)
    return near.filter((s) => s.tile).length / Math.max(1, near.length)
  }

  private unload(slot: Slot) {
    const { tile } = slot
    if (!tile) return
    this.scene.remove(tile.group)
    tile.group.traverse((node) => {
      if (!(node instanceof Mesh || node instanceof Points)) return
      node.geometry.dispose()
      if (node.userData.own) {
        ;(node.material as Material & { map?: CanvasTexture }).map?.dispose()
        ;(node.material as Material).dispose()
      }
    })
    this.tiles.delete(tile)
    slot.tile = undefined
    slot.state = 'none'
    slot.far.visible = true
    if (slot.sky) slot.sky.visible = true
    this.version++
  }

  private find(x: number, y: number) {
    const { info } = this.assets
    const i = Math.floor((x - info.x0) / info.tile)
    const j = Math.floor((y - info.y0) / info.tile)
    return i < 0 || j < 0 || i >= info.cols || j >= info.rows ? undefined : this.slots[i * info.rows + j].tile
  }
  /** 건물 높이(땅 위 m) */
  roofAt(x: number, y: number) {
    const tile = this.find(x, y)
    if (!tile) return 0
    const s = TALL_N / this.assets.info.tile
    const u = Math.floor((x - tile.cx) * s + TALL_N / 2)
    const v = Math.floor(TALL_N / 2 - (y - tile.cy) * s)
    return tile.tall[v * TALL_N + u] * 2
  }
  groundAt(x: number, y: number) {
    return this.assets.terrain.at(x, y)
  }
  kindAt(x: number, y: number) {
    const tile = this.find(x, y)
    if (!tile) return 255
    const s = KIND_N / this.assets.info.tile
    return tile.kind[Math.floor(KIND_N / 2 - (y - tile.cy) * s) * KIND_N + Math.floor((x - tile.cx) * s + KIND_N / 2)]
  }

  private *build(slot: Slot, pack: Pack): Generator<void, Tile> {
    const { mold: m, lite } = this
    const { terrain, info } = this.assets
    const { cx, cy } = slot
    const size = info.tile
    const group = new Group()
    group.position.set(cx, 0, -cy)
    const ground = (x: number, y: number) => terrain.at(cx + x, cy + y)

    // ---- 땅 ----
    const gn = pack.num('gn', 1)
    const gk = pack.u8('gk')
    const gx = pack.num('gx', 0.1)
    const gy = pack.num('gy', 0.1)
    const rn = pack.u8('rn')
    const rk = pack.u8('rk')
    const rx = pack.num('rx', 0.1)
    const ry = pack.num('ry', 0.1)
    const rz = pack.num('rz')
    const bn = pack.u8('bn')
    const bk = pack.u8('bk')
    const bh = pack.num('bh', 0.1)
    const bx = pack.num('bx')
    const by = pack.num('by')
    yield
    const px = lite ? 768 : 1024
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = px
    const g = canvas.getContext('2d')!
    const small = document.createElement('canvas')
    small.width = small.height = KIND_N
    const k = small.getContext('2d', { willReadFrequently: true })!
    g.fillStyle = BASE
    g.fillRect(0, 0, px, px)
    k.fillStyle = '#f00'
    k.fillRect(0, 0, KIND_N, KIND_N)
    for (const [c, n] of [[g, px], [k, KIND_N]] as const) c.setTransform(n / size, 0, 0, -n / size, n / 2, n / 2)
    const wet: { ring: Vector2[]; holes: Vector2[][]; lift: number }[] = []
    for (let i = 0, o = 0; i < gn.length; ) {
      const kind = gk[i] & 127
      const shape = new Path2D()
      const rings: Vector2[][] = []
      do {
        const ring: Vector2[] = []
        for (let v = 0; v < gn[i]; v++, o++) {
          ring.push(new Vector2(gx[o], gy[o]))
          if (v) shape.lineTo(gx[o], gy[o])
          else shape.moveTo(gx[o], gy[o])
        }
        shape.closePath()
        rings.push(ring)
        i++
      } while (i < gn.length && gk[i] & 128)
      g.fillStyle = GROUND_COLOR[kind]
      g.fill(shape, 'evenodd')
      if (kind === GROUND.pitch) {
        g.strokeStyle = 'rgba(255,255,255,0.75)'
        g.lineWidth = 2
        g.stroke(shape)
      }
      k.fillStyle = `rgb(${kind * 20},0,0)`
      k.fill(shape, 'evenodd')
      if (kind === GROUND.water || kind === GROUND.river) wet.push({ ring: rings[0], holes: rings.slice(1), lift: kind === GROUND.river ? 1.4 : 0.35 })
    }
    yield
    k.strokeStyle = k.fillStyle = '#f00'
    for (let i = 0, o = 0; i < rn.length; o += rn[i++]) {
      if ((rk[i] & 15) > 5) continue
      k.lineWidth = Math.max(9, WIDTH[rk[i] & 15] + 5)
      k.beginPath()
      for (let v = 0; v < rn[i]; v++) k.lineTo(rx[o + v], ry[o + v])
      k.stroke()
    }
    // 건물이 선 자리의 높이. 부딪히지 않게 나는 데 씁니다.
    const plan = document.createElement('canvas')
    plan.width = plan.height = TALL_N
    const t = plan.getContext('2d', { willReadFrequently: true })!
    t.fillRect(0, 0, TALL_N, TALL_N)
    t.setTransform(TALL_N / size, 0, 0, -TALL_N / size, TALL_N / 2, TALL_N / 2)
    k.lineWidth = 4
    for (let i = 0, o = 0; i < bn.length; o += bn[i++]) {
      const shape = new Path2D()
      for (let v = 0; v < bn[i]; v++) shape.lineTo(bx[o + v], by[o + v])
      shape.closePath()
      k.fill(shape)
      k.stroke(shape)
      t.fillStyle = `rgb(${Math.min(255, Math.ceil(bh[i] / 2))},0,0)`
      t.fill(shape)
      // 건물 둘레 땅은 조금 어둡게
      g.fillStyle = 'rgba(60,58,52,0.28)'
      g.fill(shape)
      if (i % 500 === 499) yield
    }
    const red = (c: CanvasRenderingContext2D, n: number) => {
      const { data } = c.getImageData(0, 0, n, n)
      const out = new Uint8ClampedArray(n * n)
      for (let i = 0; i < out.length; i++) out[i] = data[i * 4]
      return out
    }
    const kind = red(k, KIND_N)
    yield
    const tall = red(t, TALL_N)
    yield
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = lite ? 2 : 8
    const land = new Mesh(this.sheet(cx, cy, size / info.cell, false), groundMaterial(texture))
    land.userData.own = true
    land.receiveShadow = true
    land.renderOrder = -3
    group.add(land)
    yield

    // ---- 물 ----
    if (wet.length) {
      m.reset()
      const white = [255, 255, 255] as const
      for (const { ring, holes, lift } of wet) {
        if (ring.length < 3) continue
        // 큰 물은 바닥을 따라가도록 둘레 점의 높이를 씁니다.
        const all = [ring, ...holes].flat()
        const base = m.v
        for (const p of all) m.vert(p.x, ground(p.x, p.y) + lift, -p.y, 0, 1, 0, white)
        for (const [a, b, c] of ShapeUtils.triangulateShape(ring, holes)) {
          const [p, q, r] = [all[a], all[b], all[c]]
          if ((q.x - p.x) * (r.y - p.y) - (r.x - p.x) * (q.y - p.y) > 0) m.tri(base + a, base + b, base + c)
          else m.tri(base + a, base + c, base + b)
        }
      }
      const water = new Mesh(m.make(''), this.water)
      water.renderOrder = -1
      group.add(water)
      yield
    }

    // ---- 길 ----
    const roads: Road[] = []
    const lamps: number[] = []
    const street: number[] = []
    const order: number[][] = Array.from({ length: 9 }, () => [])
    const starts: number[] = []
    const tops: number[] = []
    for (let i = 0, o = 0, z = 0; i < rn.length; i++) {
      starts.push(o)
      tops.push(rk[i] & 16 ? z : -1)
      if (rk[i] & 16) z += rn[i]
      order[rk[i] & 15].push(i)
      o += rn[i]
    }
    type Strip = { xs: number[]; ys: number[]; zs: number[]; at: number[] }
    const strip = (i: number): Strip => {
      const o = starts[i]
      const top = tops[i]
      const s: Strip = { xs: [], ys: [], zs: [], at: [] }
      let run = 0
      for (let v = 0; v < rn[i]; v++) {
        const x = rx[o + v]
        const y = ry[o + v]
        if (v) {
          const ax = rx[o + v - 1]
          const ay = ry[o + v - 1]
          const l = Math.hypot(x - ax, y - ay)
          const parts = top < 0 ? Math.max(1, Math.ceil(l / 18)) : 1
          for (let p = 1; p < parts; p++) {
            const u = p / parts
            s.xs.push(ax + (x - ax) * u)
            s.ys.push(ay + (y - ay) * u)
            s.zs.push(ground(ax + (x - ax) * u, ay + (y - ay) * u))
            s.at.push(run + l * u)
          }
          run += l
        }
        s.xs.push(x)
        s.ys.push(y)
        s.zs.push(top < 0 ? ground(x, y) : Math.max(rz[top + v], ground(x, y)))
        s.at.push(run)
      }
      return s
    }
    const ribbon = (s: Strip, half: number, lift: number, color: readonly [number, number, number], type: number, extend: number, drape: boolean) => {
      const n = s.xs.length
      let last = -1
      for (let v = 0; v < n; v++) {
        const a = Math.max(0, v - 1)
        const b = Math.min(n - 1, v + 1)
        let dx = s.xs[b] - s.xs[a]
        let dy = s.ys[b] - s.ys[a]
        const l = Math.hypot(dx, dy) || 1
        dx /= l
        dy /= l
        // 꺾인 곳에서 폭이 줄지 않게 넓힌다.
        let w = half
        if (v && v < n - 1) {
          const ex = s.xs[v] - s.xs[a]
          const ey = s.ys[v] - s.ys[a]
          w = half / Math.max(0.5, Math.abs((ex * dx + ey * dy) / (Math.hypot(ex, ey) || 1)))
        }
        const e = v === 0 ? -extend : v === n - 1 ? extend : 0
        const x = s.xs[v] + dx * e
        const y = s.ys[v] + dy * e
        const lx = x - dy * w
        const ly = y + dx * w
        const qx = x + dy * w
        const qy = y - dx * w
        const left = m.vert(lx, (drape ? ground(lx, ly) : s.zs[v]) + lift, -ly, 0, 1, 0, color, -half, s.at[v] + e, half, type)
        m.vert(qx, (drape ? ground(qx, qy) : s.zs[v]) + lift, -qy, 0, 1, 0, color, half, s.at[v] + e, half, type)
        if (last >= 0) m.quad(last + 1, left + 1, left, last)
        last = left
      }
    }
    const strips = starts.map((_, i) => strip(i))
    yield
    const widthOf = (i: number) => (rk[i] & 32 ? WIDTH_ONE : WIDTH)[rk[i] & 15] / 2
    m.reset()
    for (const c of [3, 2, 1, 0]) for (const i of order[c]) if (!(rk[i] & 16)) ribbon(strips[i], widthOf(i) + 3, 0.28, WALK, 0, 2, true)
    yield
    for (const c of [6, 5, 4, 3, 2, 1, 0, 8, 7])
      for (const i of order[c]) {
        if (rk[i] & 16) continue
        const type = c < 4 ? (rk[i] & 32 ? 2 : 1) : c === 7 ? 4 : c === 8 ? 5 : 0
        ribbon(strips[i], widthOf(i), 0.3, ROAD[c], type, c < 5 ? widthOf(i) * 0.4 : 0, true)
      }
    yield
    if (m.v) {
      for (const part of split(m.make('aRoad'), size / 2)) {
        const mesh = new Mesh(part, this.road)
        mesh.receiveShadow = true
        mesh.renderOrder = -2
        group.add(mesh)
      }
    }
    yield
    m.reset()
    for (let i = 0; i < rn.length; i++) {
      if (!(rk[i] & 16)) continue
      const c = rk[i] & 15
      const s = strips[i]
      const half = widthOf(i) + (c < 4 ? 1 : 0.3)
      ribbon(s, half, 0.32, ROAD[c], c < 4 ? (rk[i] & 32 ? 2 : 1) : c === 7 ? 4 : c === 8 ? 5 : 0, 0.4, false)
      const thick = c < 5 || c === 8 ? 2 : 0.8
      for (let v = 1; v < s.xs.length; v++) {
        const dx = s.xs[v] - s.xs[v - 1]
        const dy = s.ys[v] - s.ys[v - 1]
        const l = Math.hypot(dx, dy) || 1
        for (const side of [-1, 1]) {
          const ox = (dy / l) * half * side
          const oy = (-dx / l) * half * side
          const p = [v - 1, v].map((n) => [s.xs[n] + ox, s.ys[n] + oy, s.zs[n]] as const)
          const a = m.vert(p[0][0], p[0][2] - thick, -p[0][1], ox / half, 0, -oy / half, DECK)
          m.vert(p[1][0], p[1][2] - thick, -p[1][1], ox / half, 0, -oy / half, DECK)
          m.vert(p[1][0], p[1][2] + 1, -p[1][1], ox / half, 0, -oy / half, DECK)
          m.vert(p[0][0], p[0][2] + 1, -p[0][1], ox / half, 0, -oy / half, DECK)
          m.quad(a, a + 1, a + 2, a + 3)
        }
        // 교각
        const x = s.xs[v]
        const y = s.ys[v]
        const low = ground(x, y)
        if ((c < 5 || c === 8) && v % 2 === 0 && s.zs[v] - low > 5) {
          const r = Math.min(3, half * 0.5)
          const corner = [[-r, -1.2], [r, -1.2], [r, 1.2], [-r, 1.2]].map(([u, w]) => [x + (dy / l) * u + (dx / l) * w, y - (dx / l) * u + (dy / l) * w])
          for (let e = 0; e < 4; e++) {
            const [ax, ay] = corner[e]
            const [qx, qy] = corner[(e + 1) % 4]
            const a = m.vert(ax, low - 3, -ay, 0, 0.2, 0.9, DECK)
            m.vert(qx, low - 3, -qy, 0, 0.2, 0.9, DECK)
            m.vert(qx, s.zs[v] - 1, -qy, 0, 0.2, 0.9, DECK)
            m.vert(ax, s.zs[v] - 1, -ay, 0, 0.2, 0.9, DECK)
            m.quad(a, a + 1, a + 2, a + 3)
          }
        }
      }
    }
    if (m.v) {
      const mesh = new Mesh(m.make('aRoad'), this.deck)
      mesh.receiveShadow = mesh.castShadow = true
      group.add(mesh)
    }
    yield
    const key = (x: number, y: number) => `${Math.round((cx + x) * 2)},${Math.round((cy + y) * 2)}`
    for (let i = 0; i < rn.length; i++) {
      const c = rk[i] & 15
      if (c === 6 || c === 7) continue
      const s = strips[i]
      const n = s.xs.length
      const half = widthOf(i)
      const length = s.at[n - 1]
      const pts = new Float32Array(n * 3)
      for (let v = 0; v < n; v++) pts.set([cx + s.xs[v], s.zs[v] + 0.3, -(cy + s.ys[v])], v * 3)
      roads.push({ k: c, one: !!(rk[i] & 32), half, pts, at: new Float32Array(s.at), length, from: key(s.xs[0], s.ys[0]), to: key(s.xs[n - 1], s.ys[n - 1]), bridge: !!(rk[i] & 16) })
      if (c > 4) continue
      // 가로등과 가로수
      const gap = c < 4 ? 34 : 46
      for (let d = gap / 2, v = 1; d < length; d += gap) {
        while (s.at[v] < d) v++
        const u = (d - s.at[v - 1]) / (s.at[v] - s.at[v - 1] || 1)
        const x = s.xs[v - 1] + (s.xs[v] - s.xs[v - 1]) * u
        const y = s.ys[v - 1] + (s.ys[v] - s.ys[v - 1]) * u
        const z = s.zs[v - 1] + (s.zs[v] - s.zs[v - 1]) * u
        const dx = s.xs[v] - s.xs[v - 1]
        const dy = s.ys[v] - s.ys[v - 1]
        const l = Math.hypot(dx, dy) || 1
        for (const side of c < 3 && !(rk[i] & 32) ? [-1, 1] : [1]) {
          lamps.push(x + (dy / l) * half * side, z + 8, -(y - (dx / l) * half * side))
          if (c < 4 && !(rk[i] & 16))
            for (const along of [-11, 0, 11]) street.push(cx + x + (dy / l) * (half + 1.6) * side + (dx / l) * along, cy + y - (dx / l) * (half + 1.6) * side + (dy / l) * along)
        }
      }
    }
    if (lamps.length) {
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(lamps), 3))
      geometry.boundingSphere = new Sphere(new Vector3(0, 60, 0), size * 0.75)
      const points = new Points(geometry, this.lamp)
      points.renderOrder = 5
      group.add(points)
    }
    yield

    // ---- 건물 ----
    m.reset()
    for (let i = 0, o = 0; i < bn.length; o += bn[i++]) {
      if (i % 220 === 219) yield
      const n = bn[i]
      const kindOf = bk[i]
      const h = bh[i]
      let mx = 0
      let my = 0
      let area = 0
      let low = 1e9
      for (let v = 0; v < n; v++) {
        const x = bx[o + v]
        const y = by[o + v]
        const w = (v + 1) % n
        mx += x / n
        my += y / n
        area += (x * by[o + w] - bx[o + w] * y) / 2
        low = Math.min(low, ground(x, y))
      }
      const base = ground(mx, my)
      const top = base + h
      const seed = (Math.abs(Math.round(mx * 7.3 + my * 13.7)) * 37 + i) % 256
      const wall = WALL[kindOf][seed % WALL[kindOf].length]
      const cap = ROOF[kindOf][(seed >> 2) % ROOF[kindOf].length]
      const from = m.v
      let run = 0
      for (let v = 0; v < n; v++) {
        const w = (v + 1) % n
        const ax = bx[o + v]
        const ay = by[o + v]
        const qx = bx[o + w]
        const qy = by[o + w]
        const l = Math.hypot(qx - ax, qy - ay)
        if (l < 0.3) continue
        const nx = (qy - ay) / l
        const nz = (qx - ax) / l
        const a = m.vert(ax, low - 1, -ay, nx, 0, nz, wall, run, low - 1 - base)
        m.vert(qx, low - 1, -qy, nx, 0, nz, wall, run + l, low - 1 - base)
        m.vert(qx, top, -qy, nx, 0, nz, wall, run + l, h)
        m.vert(ax, top, -ay, nx, 0, nz, wall, run, h)
        m.quad(a, a + 1, a + 2, a + 3)
        run += Math.ceil(l / 2.7) * 2.7
      }
      m.info(from, kindOf, seed, Math.min(255, h / 2), 0)
      const roof = m.v
      if (kindOf === HANOK && n === 4) {
        // 기와지붕: 긴 쪽으로 용마루를 놓는다.
        const s = Math.hypot(bx[o + 1] - bx[o], by[o + 1] - by[o]) >= Math.hypot(bx[o + 2] - bx[o + 1], by[o + 2] - by[o + 1]) ? 0 : 1
        const c = [0, 1, 2, 3].map((v) => {
          const x = bx[o + ((v + s) % 4)]
          const y = by[o + ((v + s) % 4)]
          const d = Math.hypot(x - mx, y - my) || 1
          return [x + ((x - mx) / d) * 1.3, y + ((y - my) / d) * 1.3]
        })
        const depth = Math.hypot(c[2][0] - c[1][0], c[2][1] - c[1][1])
        const up = top + Math.min(5, depth * 0.34)
        const r0 = [(c[0][0] + c[3][0]) / 2, (c[0][1] + c[3][1]) / 2]
        const r1 = [(c[1][0] + c[2][0]) / 2, (c[1][1] + c[2][1]) / 2]
        const inset = 0.2
        const e0 = [r0[0] + (r1[0] - r0[0]) * inset, r0[1] + (r1[1] - r0[1]) * inset]
        const e1 = [r1[0] + (r0[0] - r1[0]) * inset, r1[1] + (r0[1] - r1[1]) * inset]
        const face = (list: number[][], high: boolean[]) => {
          const mid = [(list[0][0] + list[1][0]) / 2 - mx, (list[0][1] + list[1][1]) / 2 - my]
          const d = Math.hypot(mid[0], mid[1]) || 1
          const first = m.v
          list.forEach((p, q) => m.vert(p[0], high[q] ? up : top - 0.2, -p[1], (mid[0] / d) * 0.55, 0.83, (-mid[1] / d) * 0.55, cap, p[0], p[1]))
          for (let q = 2; q < list.length; q++) m.tri(first, first + q - 1, first + q)
        }
        face([c[0], c[1], e1, e0], [false, false, true, true])
        face([c[2], c[3], e0, e1], [false, false, true, true])
        face([c[1], c[2], e1], [false, false, true])
        face([c[3], c[0], e0], [false, false, true])
        m.info(roof, HANOK, seed, 255, 255)
        continue
      }
      for (let v = 0; v < n; v++) m.vert(bx[o + v], top, -by[o + v], 0, 1, 0, cap, bx[o + v], by[o + v])
      if (n === 4) m.quad(roof, roof + 1, roof + 2, roof + 3)
      else {
        const ring = Array.from({ length: n }, (_, v) => new Vector2(bx[o + v], by[o + v]))
        for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) m.tri(roof + a, roof + b, roof + c)
      }
      // 옥탑방, 계단실, 물탱크
      if (area > 75 && (kindOf < 5) && (!lite || area > 200)) {
        const dx = bx[o + 1] - bx[o]
        const dy = by[o + 1] - by[o]
        const l = Math.hypot(dx, dy) || 1
        const r = Math.min(kindOf === APT || kindOf === GLASS ? 5 : 2.6, Math.sqrt(area) * 0.2)
        const tower = kindOf === APT ? 4.5 : kindOf === GLASS ? 4 : 2.6
        const count = kindOf === APT && area > 500 ? 2 : 1
        for (let q = 0; q < count; q++) {
          const shift = count > 1 ? (q - 0.5) * Math.sqrt(area) * 0.75 : ((seed % 7) - 3) * 0.06 * Math.sqrt(area)
          const along = kindOf === APT && l < Math.sqrt(area) ? [-dy / l, dx / l] : [dx / l, dy / l]
          const ox = mx + along[0] * shift
          const oy = my + along[1] * shift
          const corner = [[-1, -0.7], [1, -0.7], [1, 0.7], [-1, 0.7]].map(([u, w]) => [ox + ((dx * u - dy * w) / l) * r, oy + ((dy * u + dx * w) / l) * r])
          const first = m.v
          for (let e = 0; e < 4; e++) {
            const a0 = corner[e]
            const b0 = corner[(e + 1) % 4]
            const d = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) || 1
            const nx = (b0[1] - a0[1]) / d
            const nz = (b0[0] - a0[0]) / d
            const a = m.vert(a0[0], top, -a0[1], nx, 0, nz, wall, 0, 0)
            m.vert(b0[0], top, -b0[1], nx, 0, nz, wall, 0, 0)
            m.vert(b0[0], top + tower, -b0[1], nx, 0, nz, wall, 0, 0)
            m.vert(a0[0], top + tower, -a0[1], nx, 0, nz, wall, 0, 0)
            m.quad(a, a + 1, a + 2, a + 3)
          }
          const a = m.v
          for (const p of corner) m.vert(p[0], top + tower, -p[1], 0, 1, 0, cap, p[0], p[1])
          m.quad(a, a + 1, a + 2, a + 3)
          m.info(first, kindOf, seed, 0, 255)
        }
      }
      m.info(roof, kindOf, seed, 0, 255)
    }
    yield
    if (m.v) {
      const whole = m.make('aWall')
      yield
      for (const part of split(whole, size / 2)) {
        const mesh = new Mesh(part, this.building)
        mesh.castShadow = mesh.receiveShadow = true
        group.add(mesh)
      }
    }
    yield

    // ---- 간판과 차양 ----
    m.reset()
    const sx = pack.num('px')
    const sy = pack.num('py')
    const sa = pack.u8('pa')
    const sk = pack.u8('pk')
    const sf = pack.u8('pf')
    const sw = pack.u8('pw')
    const white = [255, 255, 255] as const
    for (let i = 0; i < sx.length; i++) {
      if (i % 600 === 599) yield
      const a = (sa[i] / 256) * Math.PI * 2
      const nx = Math.cos(a)
      const ny = Math.sin(a)
      const tx = -ny
      const ty = nx
      const half = sw[i] / 20
      const z = ground(sx[i], sy[i]) + 3.3 + sf[i] * 3.15
      const shade = (i * 7 + sk[i]) % 4
      const u0 = shade / 4 + 0.004
      const v0 = 1 - (sk[i] + 1) / SIGN_ROWS + 0.001
      const v1 = 1 - sk[i] / SIGN_ROWS - 0.001
      const board = (ax: number, ay: number, bx2: number, by2: number, z0: number, z1: number, onx: number, ony: number) => {
        const o = m.vert(ax, z0, -ay, onx, 0.2, -ony, white, u0, v0)
        m.vert(bx2, z0, -by2, onx, 0.2, -ony, white, u0 + 0.242, v0)
        m.vert(bx2, z1, -by2, onx, 0.2, -ony, white, u0 + 0.242, v1)
        m.vert(ax, z1, -ay, onx, 0.2, -ony, white, u0, v1)
        m.quad(o, o + 1, o + 2, o + 3)
      }
      const w = Math.min(half, 2.6)
      const x = sx[i] + nx * 0.25
      const y = sy[i] + ny * 0.25
      board(x - tx * w, y - ty * w, x + tx * w, y + ty * w, z, z + Math.min(1.5, w * 0.5), nx, ny)
      if (i % 3 === 0 && sf[i] < 3) {
        // 벽에서 튀어나온 간판
        const e = tx * half * 0.95
        const f = ty * half * 0.95
        board(x + e, y + f, x + e + nx * 1.9, y + f + ny * 1.9, z - 0.2, z + 0.5, tx, ty)
      }
      if (sf[i] === 0) {
        // 차양: 글자가 없는 간판 가장자리 색을 쓴다.
        const o = m.v
        const c = i % 2 ? [150, 150, 150] as const : [135, 135, 135] as const
        for (const [u, d, e] of [[-half, 0, 3.15], [half, 0, 3.15], [half, 1.7, 2.6], [-half, 1.7, 2.6]] as const)
          m.vert(sx[i] + tx * u + nx * d, z - 3.3 + e, -(sy[i] + ty * u + ny * d), nx * 0.4, 0.9, -ny * 0.4, c, u0 + 0.008, v0 + 0.004)
        m.quad(o, o + 1, o + 2, o + 3)
      }
    }
    let signs: Mesh | null = null
    if (m.v) {
      signs = new Mesh(m.make('uv'), this.sign)
      signs.visible = false
      group.add(signs)
    }
    group.updateMatrixWorld(true)
    group.traverse((node) => (node.matrixAutoUpdate = false))
    return { i: slot.i, j: slot.j, cx, cy, group, signs, lamps: group.children.find((c) => c instanceof Points) as Points | null ?? null, roads, kind, tall, street: new Float32Array(street) }
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.reach = -1
    for (const slot of this.slots) {
      this.unload(slot)
      slot.far.geometry.dispose()
      slot.sky?.geometry.dispose()
      slot.sky?.dispose()
    }
    this.sign.map?.dispose()
    for (const m of [this.road, this.deck, this.building, this.water, this.sign, this.lamp, this.far]) m.dispose()
  }
}
