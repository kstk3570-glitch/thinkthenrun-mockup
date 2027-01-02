import {
  AdditiveBlending,
  Box3,
  type BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  SRGBColorSpace,
  Scene,
  Sphere,
  Sprite,
  SpriteMaterial,
  Vector3,
  type WebGLRenderer
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Assets, ModelName } from './assets'
import { STOPS, type Stop } from './stops'
import { FOG, dress, makeGlow, makeNoise, makeSky, patch, random, shared } from './shading'

/** 지도 좌표 [동쪽, 북쪽]을 3D 좌표로. 북쪽이 -z입니다. */
export const at = (x: number, n: number, y = 0) => new Vector3(x, y, -n)

export const PLACES = { power: [-58, 36], lawn: [52, -36] } as const

type Circle = { x: number; z: number; r: number; h: number }

/** 걸을 수 있는 곳과 총알이 막히는 곳 */
export class Ground {
  private solid: Uint8Array
  /** 비스듬히 놓인 실내. 격자 대신 네모난 방들로 판정합니다. */
  private room: { x: number; z: number; c: number; s: number; area: number[]; open: number[][] } | null = null
  private bins = new Map<number, Circle[]>()

  constructor(private x0: number, private y0: number, private size: number, private cells: number, rows: number[][]) {
    const CELLS = cells
    this.solid = new Uint8Array(CELLS * CELLS)
    rows.forEach((runs, row) => {
      let i = row * CELLS
      let value = 0
      for (const run of runs) {
        if (value) this.solid.fill(1, i, i + run)
        i += run
        value ^= 1
      }
    })
  }

  private index(x: number, z: number) {
    const CELLS = this.cells
    const i = Math.floor(((x - this.x0) / this.size) * CELLS)
    const j = Math.floor(((z + this.y0 + this.size) / this.size) * CELLS)
    return i < 0 || j < 0 || i >= CELLS || j >= CELLS ? -1 : j * CELLS + i
  }

  block(x: number, n: number, w: number, d: number) {
    for (let a = -w / 2; a <= w / 2; a += 0.4) for (let b = -d / 2; b <= d / 2; b += 0.4) {
      const k = this.index(x + a, -(n + b))
      if (k >= 0) this.solid[k] = 1
    }
  }

  /** 놓인 물건의 좌표로 네모를 막거나 엽니다. */
  fill(spot: Object3D, x0: number, x1: number, y0: number, y1: number, value: 0 | 1) {
    const p = new Vector3()
    for (let a = x0; a <= x1; a += 0.3) for (let b = y0; b <= y1; b += 0.3) {
      spot.localToWorld(p.set(a, 0, -b))
      const k = this.index(p.x, p.z)
      if (k >= 0) this.solid[k] = value
    }
  }

  indoors(spot: Object3D, area: number[], open: number[][]) {
    this.room = { x: spot.position.x, z: spot.position.z, c: Math.cos(spot.rotation.y), s: Math.sin(spot.rotation.y), area, open }
  }

  private inRoom(x: number, z: number) {
    const { room } = this
    if (!room) return 0
    const dx = x - room.x
    const dz = z - room.z
    const a = dx * room.c - dz * room.s
    const b = -(dx * room.s + dz * room.c)
    const hit = ([x0, x1, y0, y1]: number[]) => a >= x0 && a <= x1 && b >= y0 && b <= y1
    return hit(room.area) ? (room.open.some(hit) ? 1 : 2) : 0
  }

  inside(x: number, z: number) {
    return this.inRoom(x, z) > 0
  }

  wall(x: number, z: number) {
    const inner = this.inRoom(x, z)
    if (inner) return inner === 2
    const k = this.index(x, z)
    return k < 0 || this.solid[k] === 1
  }

  addCircle(x: number, z: number, r: number, h: number) {
    const circle = { x, z, r, h }
    for (let i = Math.floor((x - r - 1) / 8); i <= Math.floor((x + r + 1) / 8); i++)
      for (let j = Math.floor((z - r - 1) / 8); j <= Math.floor((z + r + 1) / 8); j++) {
        const key = i * 4096 + j
        const bin = this.bins.get(key)
        if (bin) bin.push(circle)
        else this.bins.set(key, [circle])
      }
    return circle
  }

  removeCircle(circle: Circle) {
    circle.r = -99
  }

  private near(x: number, z: number) {
    return this.bins.get(Math.floor(x / 8) * 4096 + Math.floor(z / 8)) ?? []
  }

  free(x: number, z: number, r: number) {
    for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (this.wall(x + a, z + b)) return false
    return !this.near(x, z).some((c) => c.r > 0 && Math.hypot(c.x - x, c.z - z) < c.r + r)
  }

  /** 벽을 따라 미끄러지며 움직입니다. */
  move(p: Vector3, dx: number, dz: number, r: number) {
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.25))
    for (let s = 0; s < steps; s++) {
      const clear = (x: number, z: number) => ![[r, 0], [-r, 0], [0, r], [0, -r]].some(([a, b]) => this.wall(x + a, z + b))
      const ux = dx / steps
      const uz = dz / steps
      // 비스듬한 벽에서도 걸리지 않게, 막히면 방향을 조금씩 틀어 봅니다.
      for (const turn of [0, 0.35, -0.35, 0.8, -0.8, 1.25, -1.25, 1.65, -1.65]) {
        const c = Math.cos(turn)
        const q = Math.sin(turn)
        const k = Math.max(c, 0.3)
        const nx = p.x + (ux * c - uz * q) * k
        const nz = p.z + (ux * q + uz * c) * k
        if (!clear(nx, nz)) continue
        p.set(nx, p.y, nz)
        break
      }
      for (const c of this.near(p.x, p.z)) {
        if (c.r <= 0 || p.y > c.h) continue
        const ox = p.x - c.x
        const oz = p.z - c.z
        const d = Math.hypot(ox, oz)
        if (d >= c.r + r || d < 1e-4) continue
        const nx = c.x + (ox / d) * (c.r + r)
        const nz = c.z + (oz / d) * (c.r + r)
        if (clear(nx, nz)) p.set(nx, p.y, nz)
      }
    }
  }

  /** 막히는 곳까지의 거리. 건물은 높이를 따지지 않습니다. */
  ray(from: Vector3, dir: Vector3, max: number, ignoreWater = true) {
    const flat = Math.hypot(dir.x, dir.z)
    if (dir.y < -1e-4) max = Math.min(max, -from.y / dir.y)
    const step = 0.35
    for (let t = step; t < max; t += step) {
      const x = from.x + dir.x * t
      const y = from.y + dir.y * t
      const z = from.z + dir.z * t
      if (y > 60) return max
      if (this.wall(x, z) && !(ignoreWater && this.pond(x, z))) return t
      for (const c of this.near(x, z)) {
        if (c.r <= 0 || y > c.h) continue
        if (Math.hypot(c.x - x, c.z - z) < c.r + (flat * step) / 2) return t
      }
    }
    return max
  }

  sees(a: Vector3, b: Vector3) {
    const d = b.clone().sub(a)
    const length = d.length()
    return this.ray(a, d.divideScalar(length), length - 0.4) >= length - 0.45
  }

  water: Uint8Array | null = null
  pond(x: number, z: number) {
    const k = this.index(x, z)
    return k >= 0 && this.water !== null && this.water[k] === 1
  }

  /** 대상 쪽으로 가는 길을 2m 칸으로 미리 계산합니다. */
  field(target: Vector3, reach = 36) {
    const n = reach * 2 + 1
    const cost = new Int16Array(n * n).fill(-1)
    const ox = target.x - reach * 2
    const oz = target.z - reach * 2
    const queue = [reach * n + reach]
    cost[queue[0]] = 0
    for (let head = 0; head < queue.length; head++) {
      const k = queue[head]
      const i = k % n
      const j = (k / n) | 0
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const u = i + a
        const v = j + b
        if (u < 0 || v < 0 || u >= n || v >= n || cost[v * n + u] >= 0) continue
        if (!this.free(ox + u * 2, oz + v * 2, 0.7)) continue
        cost[v * n + u] = cost[k] + 1
        queue.push(v * n + u)
      }
    }
    /** 다음 칸의 방향. 길이 없으면 null */
    return (x: number, z: number, out: Vector3) => {
      const i = Math.round((x - ox) / 2)
      const j = Math.round((z - oz) / 2)
      let best = Infinity
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const u = i + a
        const v = j + b
        if (u < 0 || v < 0 || u >= n || v >= n) continue
        const c = cost[v * n + u]
        if (c < 0 || c >= best) continue
        best = c
        out.set(ox + u * 2 - x, 0, oz + v * 2 - z)
      }
      return best < Infinity && out.lengthSq() > 0.01 ? out.normalize() : null
    }
  }
}

/** 세워 둔 차 한 대. refs는 화면에 그리는 묶음 속 자리입니다. */
export type Parked = { kind: 'sedan' | 'suv' | 'van' | 'bus'; p: Vector3; tint: Color; circles: Circle[]; size: number[]; refs: { mesh: InstancedMesh; i: number; m: Matrix4 }[]; gone: boolean }

type Lamp = { p: Vector3; on: boolean; dark: boolean; power: number; bare?: boolean }
export type Spot = { stop: Stop; root: Group; /** 사람이 서는 자리 */ p: Vector3; turn: number; /** 플레이어가 다가갈 자리 */ front: [number, number] }

const WINDOWS = {
  apt: { w: 3.2, h: 2.9, lit: 0.42, tint: '0.95, 0.56, 0.24' },
  apt2: { w: 3.2, h: 2.9, lit: 0.36, tint: '0.95, 0.5, 0.2' },
  block: { w: 2.6, h: 3.3, lit: 0.22, tint: '0.75, 0.8, 0.95' },
  public: { w: 2.8, h: 3.4, lit: 0.18, tint: '0.9, 0.75, 0.5' },
  villa: { w: 2.9, h: 2.9, lit: 0.34, tint: '0.95, 0.6, 0.28' },
  tower: { w: 3.0, h: 3.6, lit: 0.34, tint: '0.95, 0.6, 0.3' },
  glass: { w: 1.7, h: 3.6, lit: 0.2, tint: '0.8, 0.82, 0.9' }
}

const signTexture = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) => {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d')!, w, h)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
const FONT = '"Gothic A1", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'

export type Landmark = { name: string; note: string; x: number; n: number; r: number }

export class World {
  readonly scene = new Scene()
  readonly ground: Ground
  readonly glow = makeGlow()
  readonly lamps: Lamp[] = []
  readonly fires: Vector3[] = []
  readonly landmarks: Landmark[] = []
  readonly school = new Group()
  readonly home = new Group()
  readonly spots: Spot[] = []
  private slides: Object3D[] = []
  private homeDoor!: Object3D
  doorOpen = 0
  private slide = 0
  /** 지도 그림을 읽은 값. [길, 광장, 물] */
  readonly mask: Uint8ClampedArray
  readonly maskSize: number
  private sun = new DirectionalLight('#8fa4d8', 1.15)
  private sky = makeSky()
  private near: number
  /** 나무와 차, 등이 보이는 거리(m). 느린 기기에서는 game.ts가 줄입니다. */
  reach: number
  private lights: PointLight[] = []
  private pools!: InstancedMesh
  private halos: Sprite[] = []
  private disposables: { dispose: () => void }[] = []

  constructor(private assets: Assets, renderer: WebGLRenderer, lite: boolean) {
    const { map, models } = assets
    const { scene } = this
    this.near = lite ? 2 : 14
    this.reach = lite ? 130 : 190
    scene.fog = new FogExp2(FOG, 0.0082)
    const noise = makeNoise()
    this.disposables.push(noise, this.glow)

    const image = assets.ground.image as HTMLImageElement
    const canvas = document.createElement('canvas')
    this.maskSize = canvas.width = canvas.height = image.width
    const g = canvas.getContext('2d', { willReadFrequently: true })!
    g.drawImage(image, 0, 0)
    this.mask = g.getImageData(0, 0, canvas.width, canvas.height).data

    const lanes = assets.road.image as HTMLImageElement
    canvas.width = canvas.height = lanes.width
    g.drawImage(lanes, 0, 0)
    this.lanes = { data: g.getImageData(0, 0, lanes.width, lanes.width).data, size: lanes.width }

    this.ground = new Ground(map.x0, map.y0, map.size, map.cells, map.block)
    const CELLS = map.cells
    const water = new Uint8Array(CELLS * CELLS)
    for (let j = 0; j < CELLS; j++)
      for (let i = 0; i < CELLS; i++) {
        const k = Math.floor((j / CELLS) * this.maskSize) * this.maskSize + Math.floor((i / CELLS) * this.maskSize)
        water[j * CELLS + i] = this.mask[k * 4 + 2] > 110 ? 1 : 0
      }
    this.ground.water = water

    // 하늘을 반사광으로 씁니다.
    const pmrem = new PMREMGenerator(renderer)
    const sky = new Scene()
    sky.add(this.sky)
    const environment = pmrem.fromScene(sky, 0.02, 1, 1000)
    scene.environment = environment.texture
    scene.environmentIntensity = 1.25
    pmrem.dispose()
    this.disposables.push(environment)
    scene.add(this.sky)

    scene.add(new HemisphereLight('#7f88b5', '#6a4a42', 0.75))
    const { sun } = this
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(lite ? 1024 : 2048)
    Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 150 })
    sun.shadow.bias = -0.0006
    sun.shadow.normalBias = 0.05
    scene.add(sun, sun.target)
    for (let i = 0; i < (lite ? 3 : 6); i++) {
      const light = new PointLight('#ffb066', 0, 21, 1.7)
      light.position.y = 4.1
      scene.add(light)
      this.lights.push(light)
    }

    this.buildGround()
    this.buildCity()
    this.buildPlanes()
    this.buildHome()
    this.buildSchool()
    this.buildStops()
    this.buildProps(lite)
    dress(models.people, { snow: 0, heat: 0.75 })
    dress(models.folk, { snow: 0, heat: 0.75 })
  }

  private sample(x: number, n: number) {
    const { x0, y0, size } = this.assets.map
    const i = Math.floor(((x - x0) / size) * this.maskSize)
    const j = Math.floor(((y0 + size - n) / size) * this.maskSize)
    if (i < 0 || j < 0 || i >= this.maskSize || j >= this.maskSize) return [0, 0, 0]
    const k = (j * this.maskSize + i) * 4
    return [this.mask[k], this.mask[k + 1], this.mask[k + 2]]
  }

  private lanes!: { data: Uint8ClampedArray; size: number }
  onRoad = (x: number, z: number) => {
    const { x0, y0, size } = this.assets.map
    const i = Math.floor(((x - x0) / size) * this.lanes.size)
    const j = Math.floor(((y0 + size + z) / size) * this.lanes.size)
    return i >= 0 && j >= 0 && i < this.lanes.size && j < this.lanes.size && this.lanes.data[(j * this.lanes.size + i) * 4] > 120
  }

  onPath = (x: number, z: number) => this.sample(x, -z)[0] > 120

  private buildGround() {
    const { map, ground, road } = this.assets
    ground.anisotropy = road.anisotropy = 4
    const material = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 })
    patch(material, {
      uniforms: { uMask: { value: ground }, uRoad: { value: road } },
      head: `uniform sampler2D uMask; uniform sampler2D uRoad; float gPath; float gIce; float gSnow; float gWet;
        float gH(vec2 p){ return texture2D(uNoise, p * 0.045).r * 1.6 + texture2D(uNoise, p * 0.21).r * 0.42 + texture2D(uNoise, p * 0.9).g * 0.07; }`,
      color: `
        vec2 mUv = (vAt.xz - vec2(${map.x0.toFixed(1)}, ${(-map.y0 - map.size).toFixed(1)})) / ${map.size.toFixed(1)};
        vec3 m = (mUv.x > 0.0 && mUv.y > 0.0 && mUv.x < 1.0 && mUv.y < 1.0) ? texture2D(uMask, vec2(mUv.x, 1.0 - mUv.y)).rgb : vec3(0.0);
        float rd = (mUv.x > 0.0 && mUv.y > 0.0 && mUv.x < 1.0 && mUv.y < 1.0) ? texture2D(uRoad, vec2(mUv.x, 1.0 - mUv.y)).r : 0.0;
        vec4 n1 = texture2D(uNoise, vAt.xz * 0.09);
        vec4 n2 = texture2D(uNoise, vAt.xz * 0.34 + 0.37);
        vec4 n3 = texture2D(uNoise, vAt.xz * 1.9);
        float edge = (n2.r - 0.5) * 0.55 + (n3.r - 0.5) * 0.18;
        float asphalt = smoothstep(0.44, 0.54, rd + edge * 0.35);
        gPath = max(smoothstep(0.42, 0.56, m.r + edge), asphalt);
        float plaza = smoothstep(0.42, 0.56, m.g + edge) * (1.0 - gPath);
        gIce = smoothstep(0.44, 0.52, m.b + edge * 0.4);
        float patchy = smoothstep(0.5, 0.62, n1.r * 0.6 + n2.r * 0.4 + (n3.r - 0.5) * 0.16);
        gSnow = mix(1.0, patchy * 0.92, gPath);
        gSnow = mix(gSnow, smoothstep(0.5, 0.66, n1.r * 0.7 + n2.r * 0.3 + (n3.r - 0.5) * 0.2) * 0.72, asphalt);
        gSnow = mix(gSnow, 0.82 + patchy * 0.18, plaza);
        gSnow = mix(gSnow, smoothstep(0.55, 0.64, n1.r + (n3.r - 0.5) * 0.12) * 0.85, gIce);
        gWet = gPath * (1.0 - gSnow);
        vec3 stone = mix(vec3(0.085, 0.082, 0.088), vec3(0.15, 0.135, 0.13), n2.g) * (0.75 + n1.r * 0.5);
        vec2 tile = abs(fract(vAt.xz * 1.1) - 0.5);
        stone *= 1.0 - 0.45 * smoothstep(0.455, 0.49, max(tile.x, tile.y)) * (1.0 - asphalt);
        stone = mix(stone, vec3(0.05, 0.051, 0.058) * (0.7 + n3.g * 0.6), asphalt);
        vec3 under = mix(stone, vec3(0.16, 0.07, 0.05), plaza);
        under = mix(under, mix(vec3(0.012, 0.04, 0.065), vec3(0.06, 0.13, 0.18), smoothstep(0.49, 0.53, n2.r)), gIce);
        vec3 snowC = vec3(0.6, 0.66, 0.79) * (0.82 + n1.r * 0.26 + n3.g * 0.1);
        diffuseColor.rgb = mix(under, snowC, gSnow);`,
      rough: 'roughnessFactor = mix(mix(0.3 + n2.r * 0.35, 0.34, gIce), 0.95, gSnow);',
      glow: 'totalEmissiveRadiance += gIce * (1.0 - gSnow) * vec3(0.006, 0.034, 0.06);',
      normal: `
        {
          float e = 0.07; vec2 p = vAt.xz; float k = mix(0.12, 1.0, gSnow) * (1.0 - smoothstep(18.0, 60.0, length(vViewPosition)));
          float h0 = gH(p); vec3 bump = vec3(h0 - gH(p + vec2(e, 0.0)), e / max(k, 0.02) * 0.55, h0 - gH(p + vec2(0.0, e)));
          normal = normalize((viewMatrix * vec4(normalize(bump), 0.0)).xyz);
        }`
    })
    // 한 장으로 두면 화면 크기에 따라 깊이 계산이 어긋나 실내 바닥 위로 눈 덮인 땅이 비친다. 50m씩 나눈다.
    const floor = new Mesh(new PlaneGeometry(2400, 2400, 48, 48), material)
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.scene.add(floor)
    this.disposables.push(floor.geometry, material)
  }

  private blocks: { object: Object3D; ball: Sphere }[] = []
  private buildCity() {
    const city = this.assets.models.city
    for (const object of city.children) this.blocks.push({ object, ball: new Box3().setFromObject(object).getBoundingSphere(new Sphere()) })
    city.traverse((node) => {
      if (!(node instanceof Mesh)) return
      const material = node.material as MeshStandardMaterial
      const spec = WINDOWS[material.name.replace(/_s$/, '') as keyof typeof WINDOWS]
      const shop = material.name.endsWith('_s')
      node.receiveShadow = false
      node.castShadow = false
      if (!spec) return void patch(material, { snow: 0.85 })
      // glTF의 uv는 attribute로만 오므로 벽의 가로 위치와 높이를 직접 넘깁니다.
      material.defines = { ...material.defines, USE_UV: '' }
      patch(material, {
        head: 'float wLit; float wGlass; vec3 wShop;',
        color: `
          vec2 wall = vec2(vUv.x, 1.0 - vUv.y) / vec2(${spec.w.toFixed(2)}, ${spec.h.toFixed(2)});
          vec2 cell = floor(wall); vec2 f = fract(wall); vec2 aa = fwidth(wall) * 0.8 + 0.01;
          float seen = 1.0 - smoothstep(0.35, 0.9, max(aa.x, aa.y));
          vec2 inA = smoothstep(vec2(0.14, 0.28) - aa, vec2(0.14, 0.28) + aa, f) * (1.0 - smoothstep(vec2(0.86, 0.84) - aa, vec2(0.86, 0.84) + aa, f));
          float r1 = fract(sin(dot(cell, vec2(12.99, 78.23))) * 43758.5); float r2 = fract(r1 * 91.7);
          wGlass = inA.x * inA.y * step(1.0, cell.y + 1.0) * mix(0.55, 1.0, seen);
          float mull = smoothstep(0.018, 0.018 + aa.x, abs(f.x - 0.5));
          wGlass *= mix(1.0, mull, seen);
          wLit = wGlass * step(r1, ${spec.lit}) * (0.35 + r2 * 0.9);
          diffuseColor.rgb *= (0.82 + 0.3 * texture2D(uNoise, vAt.xz * 0.05 + vAt.y * 0.06).r) * (1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.08, f.y)));
          wShop = vec3(0.0);
          ${
            shop
              ? `if (vAt.y < 4.3) {
            // 1층 가게: 불 켜진 유리와 간판 띠
            float u = vUv.x / 6.4; float id = floor(u); float k = fract(u) * 6.4; float y = vAt.y;
            float ra = fract(sin(id * 127.1) * 43758.5); float rb = fract(ra * 57.3);
            float pillar = 1.0 - smoothstep(0.28, 0.3, min(k, 6.4 - k));
            float pane = step(0.35, y) * step(y, 2.95) * (1.0 - pillar);
            float bar = max(1.0 - smoothstep(0.03, 0.05, abs(fract(k / 1.45) - 0.5) * 1.45), 1.0 - smoothstep(0.03, 0.05, abs(y - 2.3)));
            pane *= 1.0 - bar;
            float open = step(0.24, ra);
            float band = step(3.1, y) * step(y, 4.05) * (1.0 - pillar);
            vec3 inside = mix(vec3(1.0, 0.72, 0.42), vec3(0.85, 0.92, 1.0), step(0.62, rb)) * (0.35 + 0.65 * smoothstep(3.2, 0.4, abs(k - 3.2))) * (0.5 + 0.5 * texture2D(uNoise, vec2(vUv.x, y) * 0.35 + rb).r);
            diffuseColor.rgb = mix(vec3(0.1, 0.095, 0.095), vec3(0.03), pane);
            wGlass = pane; wLit = 0.0;
            wShop = pane * open * inside * 0.85 + band * open * vec3(0.02);
          }`
              : ''
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.035, 0.05), wGlass);`,
        rough: 'roughnessFactor = mix(roughnessFactor, 0.16, wGlass);',
        glow: `totalEmissiveRadiance += wLit * mix(vec3(${spec.tint}), vec3(0.85, 0.85, 0.95), step(0.8, r2)) * (0.55 + 0.45 * f.y) * 1.05 + wShop;`
      })
    })
    this.scene.add(city)
  }

  private buildPlanes() {
    const spots: [ModelName, number, number, number, string, string][] = [
      ['c123', -28, 113, 2.5, 'C-123K 수송기', '중거리 전술 수송기'],
      ['f4', 2, 146, -1.9, 'F-4D 팬텀', '전천후 전투기'],
      ['t33', 21.8, 134, -2.3, 'T-33A', '조종사 훈련기'],
      ['f86', 36, 158, 2.6, 'F-86F 세이버', '공중전에 쓰인 전투기'],
      ['uh1', 57, 130, 0.8, 'UH-1B 헬리콥터', '사람과 짐을 나르는 다용도 헬리콥터'],
      ['f5', 62, 155, 2.9, 'F-5B 프리덤 파이터', '공중전에 쓰인 전투기']
    ]
    for (const [name, x, n, turn, title, note] of spots) {
      const plane = dress(this.assets.models[name], { snow: 0.9 })
      plane.position.copy(at(x, n))
      plane.rotation.y = turn
      this.scene.add(plane)
      const big = name === 'c123'
      // 동체와 바퀴 자리만 막아 날개 아래로 지나갈 수 있습니다.
      const fx = -Math.sin(turn)
      const fz = -Math.cos(turn)
      for (let d = big ? -11 : -5; d <= (big ? 10 : 6); d += big ? 1.5 : 1.1) this.ground.addCircle(x + fx * d, -n + fz * d, big ? 1.5 : 0.75, big ? 4.6 : 3)
      this.landmarks.push({ name: title, note, x, n, r: big ? 17 : 9 })
    }
    this.landmarks.push(
      { name: '옥만호', note: '보라매공원의 연못. 따뜻한 계절에는 음악분수가 나옵니다.', x: -205, n: -160, r: 52 },
      { name: '보람중앙잔디광장', note: '트랙이 둘러싼 넓은 잔디밭', x: 52, n: -36, r: 90 },
      { name: '장미원', note: '둥근 길이 난 장미 정원', x: -190, n: -206, r: 16 }
    )
  }

  private instance(source: Object3D, spots: Matrix4[], light?: Object3D, area = 64, tints?: Color[], owners?: Parked[]) {
    // 지역별로 나눠 담으면 보이지 않는 묶음은 그리지 않습니다.
    const groups = new Map<string, { m: Matrix4; tint?: Color; owner?: Parked }[]>()
    spots.forEach((m, i) => {
      const key = `${Math.round(m.elements[12] / area)},${Math.round(m.elements[14] / area)}`
      const item = { m, tint: tints?.[i], owner: owners?.[i] }
      const group = groups.get(key)
      if (group) group.push(item)
      else groups.set(key, [item])
    })
    for (const model of light ? [source, light] : [source]) {
      model.updateMatrixWorld(true)
      model.traverse((node) => {
        if (!(node instanceof Mesh)) return
        const base = new Matrix4().copy(model.matrixWorld).invert().multiply(node.matrixWorld)
        for (const list of groups.values()) {
          const mesh = new InstancedMesh(node.geometry, node.material, list.length)
          const painted = tints && (node.material as MeshStandardMaterial).name === 'carpaint'
          list.forEach(({ m, tint, owner }, i) => {
            const whole = m.clone().multiply(base)
            mesh.setMatrixAt(i, whole)
            owner?.refs.push({ mesh, i, m: whole })
            if (painted && tint) mesh.setColorAt(i, tint)
          })
          // 차의 작은 부품은 그림자를 따로 만들지 않습니다.
          mesh.castShadow = model === source && (!owners || painted === true)
          mesh.receiveShadow = true
          mesh.computeBoundingSphere()
          this.scene.add(mesh)
          this.far.push({ mesh, from: model === light ? this.near : 0, to: light && model === source ? this.near : Infinity })
          this.disposables.push(mesh)
        }
      })
    }
  }

  readonly parked: Parked[] = []
  /** 세워 둔 차를 없애거나 되돌립니다. */
  showParked(car: Parked, on: boolean) {
    car.gone = !on
    car.circles.forEach((circle, i) => (circle.r = on ? car.size[i] : -99))
    const none = new Matrix4().makeScale(0, 0, 0)
    for (const { mesh, i, m } of car.refs) {
      mesh.setMatrixAt(i, on ? m : none)
      mesh.instanceMatrix.needsUpdate = true
    }
  }

  /** 거리에 따라 보이는 묶음. from보다 가깝거나 to보다 멀면 숨깁니다. */
  private far: { mesh: InstancedMesh; from: number; to: number }[] = []

  private buildProps(lite: boolean) {
    const rnd = random(77)
    const { ground } = this
    const props = this.assets.models.props
    dress(props, { snow: 0.9 })
    dress(this.assets.models.trees, { snow: 1 })
    const spot = (x: number, n: number, turn: number, scale = 1, y = 0) => new Matrix4().compose(at(x, n, y), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), turn), new Vector3(scale, scale, scale))
    const clear = (x: number, n: number, r: number) => {
      if (!ground.free(x, -n, r)) return false
      for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
        const [p, q, w] = this.sample(x + a, n + b)
        if (p > 70 || q > 60 || w > 60) return false
      }
      return true
    }
    const closed = (x: number, n: number) =>
      Math.hypot(x, n - 196) < 15 || (Math.abs(x) < 4.5 && n > 160 && n < 200) || Math.hypot(x + 28, n - 113) < 21 || this.landmarks.some((l) => l.r < 12 && Math.hypot(x - l.x, n - l.n) < l.r) || Math.hypot(x + 252, n + 170) < 8 || Math.hypot(x + 58, n - 36) < 5 || this.spots.some((s) => Math.hypot(x - s.front[0], n - s.front[1]) < 8 || Math.hypot(x - s.root.position.x, n + s.root.position.z) < 7) || Math.hypot(x - this.homeFront[0], n - this.homeFront[1]) < 9

    const { x0, y0, size } = this.assets.map
    const inMap = (x: number, n: number) => x > x0 + 14 && n > y0 + 14 && x < x0 + size - 14 && n < y0 + size - 14
    const trees: Matrix4[][] = [[], [], [], []]
    const lamps: Matrix4[] = []
    const benches: Matrix4[] = []
    const piles: Matrix4[] = []
    const plant = (kind: number, x: number, n: number, scale: number) => {
      trees[kind].push(spot(x, n, rnd() * 6.3, scale))
      ground.addCircle(x, -n, 0.24 * scale, 5)
    }
    for (const path of this.assets.map.paths) {
      let carry = 3
      let side = 1
      let count = 0
      for (let i = 0; i + 1 < path.length; i++) {
        const [x, n] = path[i]
        const dx = path[i + 1][0] - x
        const dn = path[i + 1][1] - n
        const length = Math.hypot(dx, dn)
        for (; carry < length; carry += 5) {
          const t = carry / length
          side = -side
          count++
          const reach = count % 5 === 0 ? 3.1 : 4.1 + rnd() * 1.4
          const px = x + dx * t + (-dn / length) * side * reach
          const pn = n + dn * t + (dx / length) * side * reach
          if (!inMap(px, pn) || closed(px, pn)) continue
          if (count % 5 === 0) {
            if (!ground.free(px, -pn, 0.3) || this.sample(px, pn)[2] > 60 || this.lamps.some((l) => Math.hypot(l.p.x - px, l.p.z + pn) < 15)) continue
            // 등이 길 쪽을 비춥니다. 모델의 앞은 -z입니다.
            const toX = (dn / length) * side
            const toZ = (dx / length) * side
            const aim = Math.atan2(-toX, -toZ)
            lamps.push(spot(px, pn, aim))
            const head = new Vector3(0, 4.4, -0.8).applyMatrix4(lamps[lamps.length - 1])
            ground.addCircle(px, -pn, 0.14, 4.6)
            const dark = px > -150 && px < -36 && pn > -92 && pn < 62
            this.lamps.push({ p: head, on: !dark, dark, power: 1 })
            if (rnd() < 0.55) {
              const bx = px + (dx / length) * 2.2
              const bn = pn + (dn / length) * 2.2
              if (clear(bx, bn, 0.5)) {
                benches.push(spot(bx, bn, aim))
                ground.addCircle(bx, -bn, 0.6, 0.9)
              }
            }
          } else if (rnd() < 0.2 && clear(px, pn, 0.6)) {
            const s = 0.6 + rnd() * 0.7
            piles.push(spot(px, pn, rnd() * 6, s))
            ground.addCircle(px, -pn, 0.75 * s, 0.6 * s)
          }
        }
        carry -= length
      }
    }
    // 나무 높이 자료에서 뽑은 자리에 심습니다. 숲에는 소나무를 섞습니다.
    const list = this.assets.map.trees
    const crowd = new Map<string, number>()
    const plot = (x: number, n: number) => `${Math.round(x / 20)},${Math.round(n / 20)}`
    for (let i = 0; i < list.length; i += 3) crowd.set(plot(list[i], list[i + 1]), (crowd.get(plot(list[i], list[i + 1])) ?? 0) + 1)
    for (let i = 0; i < list.length; i += 3) {
      const [x, n, h] = [list[i] + rnd() - 0.5, list[i + 1] + rnd() - 0.5, list[i + 2]]
      const wood = (crowd.get(plot(x, n)) ?? 0) > 6
      if (closed(x, n) || !ground.free(x, -n, 0.5) || (lite && wood && i % 2)) continue
      plant(wood && rnd() < 0.45 ? 2 + (i % 2) : rnd() < 0.5 ? 0 : 1, x, n, Math.min(1.75, Math.max(0.62, h / 9)))
    }
    this.buildStreets(rnd, spot, closed)
    const names = ['zelkova0', 'zelkova1', 'pine0', 'pine1']
    names.forEach((name, i) => this.instance(this.assets.models.trees.getObjectByName(name)!, trees[i], this.assets.models.trees.getObjectByName(`${name}far`)))
    const prop = (name: string) => props.getObjectByName(name)!
    this.instance(prop('lamp'), lamps)
    this.instance(prop('bench'), benches)
    this.instance(prop('pile'), piles)

    const pavilion = prop('pavilion')
    pavilion.position.copy(at(-252, -170))
    pavilion.rotation.y = -1.2
    this.scene.add(pavilion)
    for (let a = 0; a < 6.28; a += 0.4) ground.addCircle(-252 + Math.cos(a) * 3.9, 170 + Math.sin(a) * 3.9, 0.5, 0.6)
    this.landmarks.push({ name: '연못가 정자', note: '건너편 산책로에서 연못이 한눈에 보입니다.', x: -252, n: -170, r: 9 })

    // 눈으로 막힌 길목과 몸을 숨길 곳
    const fires: [number, number][] = [[-160, -196], [-149, -112], [-66, 30], [-20, 58], [8, 104], [-9, 171], [290, -172], [176, -152], [100, -138], [262, 2], [150, 24], [-70, 148], [-120, 240], [-222, 160], [-300, 84], [352, 92], [330, 214], [470, -150]]
      .map(([x, n]) => this.open(x, n, 0.7))
    this.instance(prop('brazier'), fires.map(([x, n]) => spot(x, n, 0)))
    for (const [x, n] of fires) {
      ground.addCircle(x, -n, 0.35, 1)
      this.fires.push(at(x, n, 0.95))
    }
    const rails: [number, number, number][] = []
    for (const [x, n, turn, count] of [[-136, -60, 0.9, 2], [-96, -10, 2.4, 2], [-14, 44, 0.2, 2], [20, 40, -0.2, 2], [-16, 92, 0.3, 2], [-12, 163, 0.1, 2], [10, 163, -0.1, 2]])
      for (let i = 0; i < count; i++) {
        const d = (i - (count - 1) / 2) * 2.05
        rails.push([x + Math.cos(turn) * d, n + Math.sin(turn) * d, turn])
      }
    this.instance(prop('rail'), rails.map(([x, n, turn]) => spot(x, n, turn)))
    for (const [x, n, turn] of rails) for (const d of [-0.7, 0, 0.7]) ground.addCircle(x + Math.cos(turn) * d, -(n + Math.sin(turn) * d), 0.32, 1.05)

    // 잔디광장의 큰 눈 더미. 숨을 곳이자 제설차의 돌진을 막는 벽입니다.
    const heaps: [number, number, number][] = [[-22, 6, 2], [4, -34, 2.3], [30, 8, 1.9], [36, -62, 2.2], [66, -6, 2.2], [78, -84, 2], [104, -28, 2.3], [128, -68, 2], [-34, -44, 1.9]]
    this.instance(prop('pile'), heaps.map(([x, n, s]) => spot(x, n, x, s)))
    for (const [x, n, s] of heaps) ground.addCircle(x, -n, s * 0.9, s * 0.6)

    const board = prop('sign')
    const face = new Mesh(
      new PlaneGeometry(1.9, 1.05),
      new MeshStandardMaterial({
        roughness: 0.7,
        map: signTexture((c, w, h) => {
          c.fillStyle = '#3a2415'
          c.fillRect(0, 0, w, h)
          c.fillStyle = '#f4e9d4'
          c.textAlign = 'center'
          c.font = `800 74px ${FONT}`
          c.fillText('보라매공원', w / 2, 112)
          c.font = `700 34px ${FONT}`
          c.fillText('↑ 잔디광장   에어파크 ↑', w / 2, 186)
          c.fillText('보라매병원역 ←  연못 →', w / 2, 240)
        }, 512, 283)
      })
    )
    face.position.set(0, 1.45, 0.045)
    patch(face.material, {})
    board.add(face)
    board.position.copy(at(-163.5, -215))
    board.rotation.y = -0.25
    this.scene.add(board)
    for (const d of [-0.9, 0, 0.9]) ground.addCircle(-163.5 + d, 215 + d * 0.25, 0.25, 2)
    this.disposables.push(face.geometry, face.material, face.material.map!)

    // 등불 둘레의 번짐과 바닥에 떨어진 빛
    const poolMaterial = new MeshBasicMaterial({ map: this.glow, color: new Color('#ff9b4a').multiplyScalar(0.55), transparent: true, blending: AdditiveBlending, depthWrite: false })
    this.pools = new InstancedMesh(new PlaneGeometry(15, 15), poolMaterial, this.lamps.length)
    this.pools.frustumCulled = false
    this.scene.add(this.pools)
    const haloMaterial = new SpriteMaterial({ map: this.glow, color: new Color('#ffb066').multiplyScalar(0.55), transparent: true, blending: AdditiveBlending, depthWrite: false })
    for (const lamp of this.lamps) {
      const halo = new Sprite(haloMaterial)
      halo.scale.setScalar(1.6)
      halo.position.copy(lamp.p)
      this.scene.add(halo)
      this.halos.push(halo)
    }
    this.disposables.push(this.pools, this.pools.geometry, poolMaterial, haloMaterial)
    this.refreshLamps()
  }

  /** 길을 막지 않는 가장 가까운 빈자리 */
  open(x: number, n: number, r: number): [number, number] {
    for (let i = 0; i < 160 && !this.ground.free(x, -n, r); i++) {
      x += Math.cos(i * 2.4) * 0.3 * Math.sqrt(i + 1)
      n += Math.sin(i * 2.4) * 0.3 * Math.sqrt(i + 1)
    }
    return [x, n]
  }

  homeFront: [number, number] = [0, 0]
  /** 아파트 안의 자리. 입구가 (0, 0), 안쪽이 +y입니다. */
  homeAt(x: number, y: number, height = 0) {
    return this.home.localToWorld(new Vector3(x, height, -y))
  }

  private text(lines: [string, number, string?][], w: number, h: number, back: string | null, ppm = 130) {
    const map = signTexture((c, W, H) => {
      if (back) {
        c.fillStyle = back
        c.fillRect(0, 0, W, H)
      }
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      const total = lines.reduce((sum, line) => sum + line[1] * 1.25, 0)
      let y = H / 2 - (total * ppm) / 2
      for (const [line, size, color] of lines) {
        c.font = `800 ${size * ppm}px ${FONT}`
        c.fillStyle = color ?? '#ffffff'
        y += size * ppm * 0.625
        c.fillText(line, W / 2, y)
        y += size * ppm * 0.625
      }
    }, Math.round(w * ppm), Math.round(h * ppm))
    const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: !back }))
    this.disposables.push(mesh.geometry, mesh.material, map)
    return mesh
  }

  /** 보라매 현대아파트 1층. 실제 윤곽의 서쪽 벽 가운데에 공동현관을 냅니다. */
  private buildHome() {
    const ring = this.assets.map.home
    // 공원을 보는 서쪽 변
    let side = 0
    for (let i = 1; i < ring.length; i++) {
      const mid = (k: number) => ring[k][0] + ring[(k + 1) % ring.length][0]
      if (mid(i) < mid(side)) side = i
    }
    const [a, b] = [ring[side], ring[(side + 1) % ring.length]]
    const length = Math.hypot(b[0] - a[0], b[1] - a[1])
    let nx = (b[1] - a[1]) / length
    let ny = -(b[0] - a[0]) / length
    if (nx > 0) [nx, ny] = [-nx, -ny]
    const { home, ground } = this
    home.position.copy(at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))
    home.rotation.y = Math.atan2(nx, -ny)
    home.add(dress(this.assets.models.home, { snow: 0 }))
    home.updateMatrixWorld(true)
    this.scene.add(home)
    this.slides = ['slide_l', 'slide_r'].map((name) => home.getObjectByName(name)!)
    this.homeDoor = home.getObjectByName('homedoor')!
    ground.fill(home, -3.2, 3.2, -3, 1, 0)
    ground.indoors(home, [-5.6, 12.6, -0.2, 22.4], [[-1.45, 1.45, -0.3, 0.7], [-4.85, 4.85, 0.35, 8.85], [-1.15, 1.15, 8.5, 21.85], [-1.15, 12.15, 19.6, 21.85]])
    const post = (x: number, y: number, r: number, h = 2) => {
      const p = this.homeAt(x, y)
      ground.addCircle(p.x, p.z, r, h)
    }
    for (const x of [-3.3, 3.3]) post(x, -2.5, 0.32, 4)
    for (const x of [-4.1, -3.3, -2.5]) post(x, 7.9, 0.42)
    for (const x of [2.8, 3.5, 4.2]) post(x, 8.5, 0.32)
    for (const [x, y] of [[-4.5, 0.6], [4.5, 0.6], [1.75, 8.5]]) post(x, y, 0.32)
    for (let y = 2; y < 6.4; y += 0.5) post(-4.75, y, 0.24)
    for (const x of [9.85, 10.2, 10.55]) post(x, 21.6, 0.16)
    post(11.7, 19.75, 0.22)
    for (const [x, y, power] of [[-2.3, 3, 0.08], [2.3, 5.6, 0.08], [0, 12, 0.13], [0, 18, 0.13], [5, 20.7, 0.13], [10.4, 20.7, 0.13]]) this.lamps.push({ p: this.homeAt(x, y, 2.95), on: true, dark: false, power, bare: true })
    this.lamps.push({ p: this.homeAt(0, -1.6, 3.4), on: true, dark: false, power: 0.45, bare: true })
    const front = this.homeAt(0, -4.6)
    this.homeFront = [front.x, -front.z]

    const put = (mesh: Object3D, x: number, y: number, z: number, turn = 0) => {
      mesh.position.set(x, z, -y)
      mesh.rotation.y = turn
      home.add(mesh)
    }
    put(this.text([['보라매 현대아파트', 0.42, '#ffe2b0']], 5.2, 0.62, '#15110f'), 0, -2.97, 3.66 + 0.02)
    put(this.text([['눈 오는 날 안내', 0.085, '#ffe28a'], ['제설 로봇 고장. 밤길 조심하세요.', 0.062]], 1.7, 0.26, null, 420), 3.1, 8.815, 2.28)
    put(this.text([['하루네', 0.1, '#20201f']], 0.36, 0.15, '#efe6d2', 500), 12.19, 19.9, 1.62, -Math.PI / 2)
    put(this.text([['1층', 0.3, '#5b4634']], 0.8, 0.4, null, 260), 0.75, 21.885, 1.9)
    for (const y of [3, 5.9]) put(this.text([['1', 0.11, '#ff7a4a']], 0.18, 0.14, null, 420), 4.655, y, 2.62, -Math.PI / 2)
    this.landmarks.push({ name: '보라매 현대아파트', note: '하루네 집이 있는 곳. 1층 안쪽은 지어낸 모습입니다.', x: this.homeFront[0], n: this.homeFront[1], r: 15 })
  }

  private buildStops() {
    const { map, models } = this.assets
    const { ground } = this
    dress(models.gates, { snow: 0.9 })
    for (const stop of STOPS) {
      if (stop.kind === 'school') continue
      const [x, n, facing] = stop.spot ?? map.stops[stop.id]
      const root = new Group()
      root.position.copy(at(x, n))
      root.rotation.y = Math.atan2(Math.cos(facing), -Math.sin(facing))
      root.updateMatrixWorld()
      const model = { gate: 'entrance', station: 'station', kiosk: 'kiosk', open: '', school: '' }[stop.kind]
      if (model) root.add(models.gates.getObjectByName(model)!.clone())
      if (stop.sign) {
        const wide = stop.kind === 'station' ? 3.7 : stop.kind === 'kiosk' ? 4.6 : 6.2
        const sign = this.text([[stop.sign, stop.kind === 'station' ? 0.4 : 0.66, stop.kind === 'station' ? '#ffffff' : '#fff1d6']], wide, stop.kind === 'gate' ? 0.95 : 0.62, stop.kind === 'station' ? '#2b4f9e' : (stop.tint ?? '#17171c'))
        sign.position.set(0, { gate: 4.3, station: 2.85, kiosk: 3.45, open: 0, school: 0 }[stop.kind], { gate: 2.79, station: 0.71, kiosk: 1.34, open: 0, school: 0 }[stop.kind])
        root.add(sign)
        if (stop.kind === 'station') {
          const pole = this.text([['지하철', 0.13, '#ffe28a'], ['신', 0.34], ['림', 0.34], ['선', 0.34]], 0.5, 1.9, '#2b4f9e', 240)
          pole.position.set(2.75, 3.3, 0.79)
          root.add(pole)
        }
      }
      const local = (a: number, b: number, y = 0) => root.localToWorld(new Vector3(a, y, -b))
      if (stop.kind === 'station') ground.fill(root, -1.9, 1.9, 0, 8.7, 1)
      if (stop.kind === 'station') ground.fill(root, 2.4, 3.1, -0.8, -0.2, 1)
      if (stop.kind === 'kiosk') ground.fill(root, -2.5, 2.5, -0.1, 3.2, 1)
      if (stop.kind === 'gate') for (const a of [-3.65, 3.65]) {
        const p = local(a, -2.6)
        ground.addCircle(p.x, p.z, 0.3, 3.5)
        const q = local(Math.sign(a) * 3, -3)
        ground.addCircle(q.x, q.z, 0.5, 1)
      }
      const [px, py, h] = { gate: [1.3, -2.1, 0.12], station: [1.1, -1.7, 0], kiosk: [0.4, 1.0, 0.2], open: [0, 0, 0], school: [0, 0, 0] }[stop.kind]
      const p = local(px, py, h)
      const person = (stop.who[0] === 'teacher' ? models.people : models.folk).getObjectByName(stop.who[0])!.clone()
      person.position.copy(p)
      person.rotation.y = root.rotation.y + Math.PI
      this.scene.add(person)
      this.crowd.push(person)
      if (stop.kind !== 'kiosk') ground.addCircle(p.x, p.z, 0.3, 2)
      const f = local(stop.kind === 'open' ? -0.5 : 0, stop.kind === 'kiosk' ? -2.4 : stop.kind === 'open' ? -2.6 : -4.6)
      this.spots.push({ stop, root, p: local(stop.kind === 'kiosk' ? -1.2 : px - 1.3, stop.kind === 'kiosk' ? -1 : py, stop.kind === 'kiosk' ? 0 : h), turn: root.rotation.y + Math.PI, front: [f.x, -f.z] })
      if (model) this.lamps.push({ p: local(0, stop.kind === 'station' ? 1.5 : -1.5, 3.1), on: true, dark: false, power: 0.4, bare: true })
      this.scene.add(root)
      this.crowd.push(root)
      if (stop.kind !== 'open') this.landmarks.push({ name: stop.name, note: stop.note, x, n, r: 13 })
    }
  }
  /** 멀면 그리지 않는 사람과 입구 */
  private crowd: Object3D[] = []

  /** 차도의 선과 가로등, 세워 둔 차, 신호등, 가게 간판 */
  private buildStreets(rnd: () => number, spot: (x: number, n: number, turn: number, scale?: number, y?: number) => Matrix4, closed: (x: number, n: number) => boolean) {
    const { map, models } = this.assets
    const { ground } = this
    const street = models.street
    dress(street, { snow: 0.9 })
    const part = (name: string) => street.getObjectByName(name)!
    const inMap = (x: number, n: number, m = 14) => x > map.x0 + m && n > map.y0 + m && x < map.x0 + map.size - m && n < map.y0 + map.size - m
    const white: Matrix4[] = []
    const yellow: Matrix4[] = []
    const poles: Matrix4[] = []
    const cars: Record<'sedan' | 'suv' | 'van' | 'bus', Matrix4[]> = { sedan: [], suv: [], van: [], bus: [] }
    const tints: Record<keyof typeof cars, Color[]> = { sedan: [], suv: [], van: [], bus: [] }
    const PAINT = ['#f2f2f2', '#f2f2f2', '#aab0b8', '#4a4f58', '#22242a', '#22242a', '#8c2f2a', '#2c4a78', '#c9b98e']
    const mark = (list: Matrix4[], x: number, n: number, turn: number, w: number, l: number) => list.push(new Matrix4().compose(at(x, n, 0.018), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), turn), new Vector3(w, 1, l)))
    const park = (kind: keyof typeof cars, x: number, n: number, turn: number) => {
      const reach = kind === 'bus' ? 5 : 1.9
      const wide = kind === 'bus' ? 1.3 : 0.98
      const dx = Math.sin(turn)
      const dn = -Math.cos(turn)
      for (let d = -reach; d <= reach; d += reach / 2) if (!inMap(x, n) || closed(x + dx * d, n + dn * d) || !ground.free(x + dx * d, -(n + dn * d), wide + 0.25)) return
      cars[kind].push(spot(x, n, turn))
      tints[kind].push(new Color(kind === 'bus' ? (rnd() < 0.5 ? '#2f7a4a' : '#2d5fa8') : PAINT[Math.floor(rnd() * PAINT.length)]))
      const circles: Circle[] = []
      for (let d = -reach; d <= reach; d += reach / (kind === 'bus' ? 4 : 2)) circles.push(ground.addCircle(x + dx * d, -(n + dn * d), wide, kind === 'bus' ? 3.2 : 1.5))
      this.parked.push({ kind, p: at(x, n), tint: tints[kind][tints[kind].length - 1], circles, size: circles.map((circle) => circle.r), refs: [], gone: false })
    }
    const arms = new Map<string, { x: number; n: number; w: number; dx: number; dn: number }[]>()
    for (const [w, points] of map.roads) {
      points.forEach(([x, n], i) => {
        for (const other of [points[i - 1], points[i + 1]]) {
          if (!other) continue
          const l = Math.hypot(other[0] - x, other[1] - n)
          const key = `${Math.round(x)},${Math.round(n)}`
          arms.set(key, [...(arms.get(key) ?? []), { x, n, w, dx: (other[0] - x) / l, dn: (other[1] - n) / l }])
        }
      })
      let run = 0
      for (let i = 0; i + 1 < points.length; i++) {
        const [x, n] = points[i]
        const l = Math.hypot(points[i + 1][0] - x, points[i + 1][1] - n)
        const dx = (points[i + 1][0] - x) / l
        const dn = (points[i + 1][1] - n) / l
        const turn = Math.atan2(dx, -dn)
        for (let d = 0; d < l; d += 1, run += 1) {
          const r = Math.round(run)
          const px = x + dx * d
          const pn = n + dn * d
          if (!inMap(px, pn, 2)) continue
          if (w === 9 && r % 4 === 0) mark(yellow, px, pn, turn, 0.15, 4.1)
          if (w > 9 && r % 8 === 0) for (const o of w > 12 ? [-3.25, 0, 3.25] : [-1.8, 1.8]) mark(o === 0 && w > 12 ? yellow : white, px - dn * o, pn + dx * o, turn, 0.14, 3)
          if (w > 8 && r % 30 === 7) {
            const s = (r / 30) % 2 < 1 ? 1 : -1
            const o = (w / 2 + 1.1) * s
            const [lx, ln] = [px - dn * o, pn + dx * o]
            if (inMap(lx, ln) && ground.free(lx, -ln, 0.3) && !closed(lx, ln) && !this.lamps.some((lamp) => Math.hypot(lamp.p.x - lx, lamp.p.z + ln) < 14)) {
              // 등이 차도 쪽을 비춥니다. 모델의 앞은 -z입니다.
              const aim = Math.atan2(-dn * s, -dx * s)
              const m = spot(lx, ln, aim)
              poles.push(m)
              ground.addCircle(lx, -ln, 0.18, 8)
              this.lamps.push({ p: new Vector3(0, 8.1, -2.1).applyMatrix4(m), on: true, dark: false, power: 1.5 })
            }
          }
          if (r % 7 === 3) {
            const dice = rnd()
            const s = rnd() < 0.5 ? 1 : -1
            if (w < 10 && dice < 0.34) park(dice < 0.15 ? 'sedan' : dice < 0.26 ? 'suv' : 'van', px - dn * (w / 2 - 1.15) * s, pn + dx * (w / 2 - 1.15) * s, turn + (s > 0 ? Math.PI : 0))
            if (w > 10 && dice < 0.1) park(dice < 0.018 ? 'bus' : dice < 0.06 ? 'sedan' : 'suv', px - dn * (w / 3) * s, pn + dx * (w / 3) * s, turn + (rnd() - 0.5) * 0.3)
          }
        }
      }
    }
    // 큰길이 만나는 곳의 횡단보도와 신호등
    const signals: Matrix4[] = []
    const done: { x: number; n: number }[] = []
    for (const list of arms.values()) {
      const big = list.filter((arm) => arm.w > 8)
      if (list.length < 3 || big.length < 2 || done.some((d) => Math.hypot(d.x - list[0].x, d.n - list[0].n) < 26)) continue
      done.push(list[0])
      for (const arm of big.slice(0, 4)) {
        const turn = Math.atan2(arm.dx, -arm.dn)
        const cx = arm.x + arm.dx * 10
        const cn = arm.n + arm.dn * 10
        for (let o = -arm.w / 2 + 0.6; o < arm.w / 2; o += 0.95) mark(white, cx - arm.dn * o, cn + arm.dx * o, turn, 0.5, 3.4)
        const o = arm.w / 2 + 0.9
        const [sx, sn] = [cx - arm.dn * o, cn + arm.dx * o]
        if (!inMap(sx, sn) || !ground.free(sx, -sn, 0.3)) continue
        signals.push(spot(sx, sn, Math.atan2(-arm.dn, -arm.dx)))
        ground.addCircle(sx, -sn, 0.18, 5)
      }
    }
    const shelters: Matrix4[] = []
    for (const [x, n, turn] of [[318, -60, 1.37], [300, -250, 1.37], [-92, 196, -1.3], [-116, 262, 1.84]] as const) {
      const [px, pn] = this.open(x, n, 1.6)
      const m = spot(px, pn, turn)
      shelters.push(m)
      for (const a of [-1.9, -1, 0, 1, 1.9]) {
        const p = new Vector3(a, 0, -0.6).applyMatrix4(m)
        ground.addCircle(p.x, p.z, 0.45, 2.6)
      }
    }
    for (const kind of Object.keys(cars) as (keyof typeof cars)[]) this.instance(part(kind), cars[kind], undefined, 130, tints[kind], this.parked.filter((car) => car.kind === kind))
    this.instance(part('roadlamp'), poles, undefined, 130)
    this.instance(part('signal'), signals, undefined, 130)
    this.instance(part('shelter'), shelters, undefined, 130)

    const flat = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
    for (const [list, color] of [[white, '#a9adb8'], [yellow, '#b98a2c']] as const) {
      const material = new MeshStandardMaterial({ color, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
      patch(material, { color: 'if (texture2D(uNoise, vAt.xz * 0.09).r * 0.7 + texture2D(uNoise, vAt.xz * 0.34 + 0.37).r * 0.3 + (texture2D(uNoise, vAt.xz * 1.9).r - 0.5) * 0.3 > 0.57) discard;' })
      const mesh = new InstancedMesh(flat, material, list.length)
      list.forEach((m, i) => mesh.setMatrixAt(i, m))
      mesh.frustumCulled = false
      mesh.receiveShadow = true
      this.scene.add(mesh)
      this.disposables.push(mesh, material)
    }
    this.disposables.push(flat)

    // 간판은 한 장의 그림에 모아 그립니다. 이름은 모두 지어냈습니다.
    const NAMES = ['눈꽃분식', '달빛약국', '동네책방', '가온치과', '새벽김밥', '구름커피', '모퉁이 세탁소', '튼튼정형외과', '보글보글 찌개', '햇살미용실', '딩동 문구', '24시 편의점', '든든국밥', '초록안경', '별빛피아노', '우리동네 마트', '바삭치킨', '참좋은 부동산', '한입만두', '태권도', '꼬마수학', '푸른꽃집', '장수떡집', '따끈붕어빵']
    const COLORS = [['#8f1f1c', '#fff'], ['#16306b', '#fff'], ['#0f5a3c', '#fff'], ['#e9e4d8', '#33261c'], ['#d99114', '#201509'], ['#26262c', '#ffd98a']]
    const atlas = signTexture((c, w, h) => {
      NAMES.forEach((name, i) => {
        const [back, ink] = COLORS[(i * 5 + (i >> 2)) % COLORS.length]
        const x = (i % 2) * (w / 2)
        const y = Math.floor(i / 2) * (h / 12)
        c.fillStyle = back
        c.fillRect(x, y, w / 2, h / 12)
        c.fillStyle = ink
        c.font = `800 58px ${FONT}`
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.fillText(name, x + w / 4, y + h / 24 + 3)
      })
    }, 1024, 1020)
    const boards: BufferGeometry[] = []
    const wallSigns: [number, number, number][] = [...map.signs]
    for (const a of [-20.5, -14, -7.6, 7.6, 14, 20.5]) {
      const p = this.homeAt(a, -0.3)
      const out = new Vector3(0, 0, 1).applyQuaternion(this.home.quaternion)
      wallSigns.push([p.x, -p.z, Math.atan2(-out.z, out.x)])
    }
    wallSigns.forEach(([x, n, facing], i) => {
      const g = new PlaneGeometry(5.1, 0.84)
      const k = (i * 7 + 3) % NAMES.length
      const uv = g.getAttribute('uv')
      for (let j = 0; j < 4; j++) uv.setXY(j, (uv.getX(j) + (k % 2)) / 2, 1 - (Math.floor(k / 2) + 1 - uv.getY(j)) / 12)
      g.rotateY(Math.atan2(Math.cos(facing), -Math.sin(facing)))
      g.translate(x + Math.cos(facing) * 0.06, 3.58, -(n + Math.sin(facing) * 0.06))
      boards.push(g)
    })
    const merged = mergeGeometries(boards)
    boards.forEach((g) => g.dispose())
    const face = new MeshBasicMaterial({ map: atlas, color: '#c9c4bd' })
    this.scene.add(new Mesh(merged, face))
    this.disposables.push(merged, face, atlas)
  }

  private buildSchool() {
    const [x, n] = [0, 196]
    const { school } = this
    school.add(dress(this.assets.models.school, { snow: 0.9 }))
    school.position.copy(at(x, n))
    const sign = new Mesh(
      new PlaneGeometry(5.2, 0.85),
      new MeshBasicMaterial({
        toneMapped: false,
        fog: false,
        map: signTexture((c, w, h) => {
          c.fillStyle = '#1a100b'
          c.fillRect(0, 0, w, h)
          c.fillStyle = '#ffd9a0'
          c.shadowColor = '#ff9c3c'
          c.shadowBlur = 22
          c.textAlign = 'center'
          c.font = `800 112px ${FONT}`
          c.fillText('돌봄교실', w / 2, 124)
        }, 1024, 167)
      })
    )
    sign.position.set(0, 4.62, 1.315)
    const chalk = new Mesh(
      new PlaneGeometry(5.3, 1.5),
      new MeshBasicMaterial({
        transparent: true,
        map: signTexture((c, w, h) => {
          c.fillStyle = '#e9f3e4'
          c.textAlign = 'center'
          c.font = `700 62px ${FONT}`
          c.fillText('눈 오는 날, 모두 안전하게 집에 가기', w / 2, 120)
          c.font = `700 44px ${FONT}`
          c.fillStyle = '#ffe28a'
          c.fillText('하루야, 곧 데리러 오신대!', w / 2, 215)
          c.strokeStyle = '#ffffff'
          c.lineWidth = 6
          for (const [cx, r] of [[w / 2 - 60, 20], [w / 2, 27], [w / 2 + 60, 20]]) {
            c.beginPath()
            c.arc(cx, h - 60, r, 0, 7)
            c.stroke()
          }
        }, 1280, 362)
      })
    )
    chalk.position.set(0, 1.85, -7.74)
    school.add(sign, chalk)
    this.disposables.push(sign.geometry, sign.material, sign.material.map!, chalk.geometry, chalk.material, chalk.material.map!)
    this.scene.add(school)
    this.ground.block(x, n + 4, 19, 8.6)
    const own = STOPS.find((stop) => stop.kind === 'school')!
    this.spots.push({ stop: own, root: school, p: at(x + 0.95, n - 1.65, 0.16), turn: Math.PI + 0.12, front: [x, n - 5.5] })
    for (const [dx, dz, power] of [[-6, 2.2, 0.16], [0.4, 5.5, 0.34], [6, 2.2, 0.16], [0, -3.5, 0.3]]) this.lamps.push({ p: at(x + dx, n - dz, 3.3), on: true, dark: false, power })
    for (const side of [-1, 1]) this.ground.addCircle(x + side * 8, -n + 0.95, 0.5, 1.5)
  }

  /** 켜진 등만 번짐과 바닥 빛을 보입니다. */
  refreshLamps() {
    const m = new Matrix4()
    const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2)
    this.halos.forEach((halo, i) => {
      const lamp = this.lamps[i]
      halo.visible = lamp.on && !lamp.bare
      m.compose(new Vector3(lamp.p.x, 0.03 + (i % 5) * 0.002, lamp.p.z), q, new Vector3().setScalar(lamp.on && !lamp.bare ? 1 : 0.0001))
      this.pools.setMatrixAt(i, m)
    })
    this.pools.instanceMatrix.needsUpdate = true
  }

  setPower(on: boolean) {
    for (const lamp of this.lamps) if (lamp.dark) lamp.on = on
    this.refreshLamps()
  }

  /** 같은 모델을 여러 번 놓을 때 */
  prop(name: string) {
    return this.assets.models.props.getObjectByName(name)!.clone()
  }

  add(object: Object3D) {
    this.scene.add(object)
    return object
  }

  update(eye: Vector3, time: number, thermal: number) {
    shared.uTime.value = time
    shared.uThermal.value = thermal
    this.sky.position.copy(eye)
    const snap = 2
    const cx = Math.round(eye.x / snap) * snap
    const cz = Math.round(eye.z / snap) * snap
    this.sun.target.position.set(cx, 0, cz)
    this.sun.position.set(cx + 32, 58, cz + 26)
    for (const { object, ball } of this.blocks) object.visible = ball.center.distanceTo(eye) - ball.radius < 330
    for (const object of this.crowd) object.visible = object.position.distanceToSquared(eye) < 36000
    // 공동현관 유리문은 다가가면 열립니다.
    const gate = this.home.worldToLocal(eye.clone())
    const open = Math.hypot(gate.x, gate.z) < 3.6 ? 1 : 0
    this.slide += (open - this.slide) * 0.09
    this.slides[0].position.x = -this.slide * 1.34
    this.slides[1].position.x = this.slide * 1.34
    this.homeDoor.rotation.y = -1.5 * this.doorOpen
    for (const { mesh, from, to } of this.far) {
      // 묶음 안에 들어와 있으면 0입니다.
      const d = Math.max(0, mesh.boundingSphere!.center.distanceTo(eye) - mesh.boundingSphere!.radius)
      mesh.visible = d < to && d >= from && d < this.reach
    }
    // 가까운 등 몇 개만 진짜 빛을 냅니다.
    const near = this.lamps
      .filter((lamp) => lamp.on)
      .map((lamp) => ({ lamp, d: lamp.p.distanceTo(eye) }))
      .sort((a, b) => a.d - b.d)
    const edge = near[this.lights.length]?.d ?? 60
    this.lights.forEach((light, i) => {
      const item = near[i]
      light.intensity = item && thermal < 0.5 ? 46 * item.lamp.power * Math.max(0, Math.min(1, (edge - item.d) / 7)) : 0
      if (item) light.position.copy(item.lamp.p).setY(item.lamp.p.y - 0.25)
    })
    this.pools.visible = thermal < 0.5
    for (let i = 0; i < this.halos.length; i++) this.halos[i].visible = this.lamps[i].on && !this.lamps[i].bare && thermal < 0.5 && this.lamps[i].p.distanceToSquared(eye) < 32000
  }

  dispose() {
    for (const item of this.disposables) item.dispose()
    this.sun.shadow.dispose()
    this.sky.geometry.dispose()
    ;(this.sky.material as { dispose: () => void }).dispose()
    this.scene.clear()
  }
}
