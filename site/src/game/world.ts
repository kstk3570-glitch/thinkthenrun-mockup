import {
  AdditiveBlending,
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
  Sprite,
  SpriteMaterial,
  Vector3,
  type WebGLRenderer
} from 'three'
import type { Assets, ModelName } from './assets'
import { FOG, dress, makeGlow, makeNoise, makeSky, patch, random, shared } from './shading'

/** 지도 좌표 [동쪽, 북쪽]을 3D 좌표로. 북쪽이 -z입니다. */
export const at = (x: number, n: number, y = 0) => new Vector3(x, y, -n)

export const PLACES = {
  start: [-168, -226],
  pondGate: [-142, -98],
  power: [-58, 36],
  lawn: [52, -36],
  lawnExit: [-6, 62],
  school: [0, 196]
} as const

const CELLS = 1360
type Circle = { x: number; z: number; r: number; h: number }

/** 걸을 수 있는 곳과 총알이 막히는 곳 */
export class Ground {
  private solid = new Uint8Array(CELLS * CELLS)
  private bins = new Map<number, Circle[]>()

  constructor(private x0: number, private y0: number, private size: number, rows: number[][]) {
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

  wall(x: number, z: number) {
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
      if (clear(p.x + dx / steps, p.z)) p.x += dx / steps
      if (clear(p.x, p.z + dz / steps)) p.z += dz / steps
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

type Lamp = { p: Vector3; on: boolean; dark: boolean; power: number }

const WINDOWS = {
  apt: { w: 3.2, h: 2.9, lit: 0.42, tint: '0.95, 0.56, 0.24' },
  apt2: { w: 3.2, h: 2.9, lit: 0.36, tint: '0.95, 0.5, 0.2' },
  block: { w: 2.6, h: 3.3, lit: 0.22, tint: '0.75, 0.8, 0.95' },
  public: { w: 2.8, h: 3.4, lit: 0.18, tint: '0.9, 0.75, 0.5' }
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
  /** 지도 그림을 읽은 값. [길, 광장, 물] */
  readonly mask: Uint8ClampedArray
  readonly maskSize: number
  private sun = new DirectionalLight('#8fa4d8', 1.15)
  private sky = makeSky()
  private near: number
  private reach: number
  private lights: PointLight[] = []
  private pools!: InstancedMesh
  private halos: Sprite[] = []
  private disposables: { dispose: () => void }[] = []

  constructor(private assets: Assets, renderer: WebGLRenderer, lite: boolean) {
    const { map, models } = assets
    const { scene } = this
    this.near = lite ? 2 : 14
    this.reach = lite ? 140 : 190
    scene.fog = new FogExp2(FOG, 0.0098)
    const noise = makeNoise()
    this.disposables.push(noise, this.glow)

    const image = assets.ground.image as HTMLImageElement
    const canvas = document.createElement('canvas')
    this.maskSize = canvas.width = canvas.height = image.width
    const g = canvas.getContext('2d', { willReadFrequently: true })!
    g.drawImage(image, 0, 0)
    this.mask = g.getImageData(0, 0, canvas.width, canvas.height).data

    this.ground = new Ground(map.x0, map.y0, map.size, map.block)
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
    this.buildProps(lite)
    this.buildSchool()
    dress(models.people, { snow: 0, heat: 0.75 })
  }

  private sample(x: number, n: number) {
    const { x0, y0, size } = this.assets.map
    const i = Math.floor(((x - x0) / size) * this.maskSize)
    const j = Math.floor(((y0 + size - n) / size) * this.maskSize)
    if (i < 0 || j < 0 || i >= this.maskSize || j >= this.maskSize) return [0, 0, 0]
    const k = (j * this.maskSize + i) * 4
    return [this.mask[k], this.mask[k + 1], this.mask[k + 2]]
  }

  onPath = (x: number, z: number) => this.sample(x, -z)[0] > 120

  private buildGround() {
    const { map, ground } = this.assets
    ground.anisotropy = 4
    const material = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 })
    patch(material, {
      uniforms: { uMask: { value: ground } },
      head: `uniform sampler2D uMask; float gPath; float gIce; float gSnow; float gWet;
        float gH(vec2 p){ return texture2D(uNoise, p * 0.045).r * 1.6 + texture2D(uNoise, p * 0.21).r * 0.42 + texture2D(uNoise, p * 0.9).g * 0.07; }`,
      color: `
        vec2 mUv = (vAt.xz - vec2(${map.x0.toFixed(1)}, ${(-map.y0 - map.size).toFixed(1)})) / ${map.size.toFixed(1)};
        vec3 m = (mUv.x > 0.0 && mUv.y > 0.0 && mUv.x < 1.0 && mUv.y < 1.0) ? texture2D(uMask, vec2(mUv.x, 1.0 - mUv.y)).rgb : vec3(0.0);
        vec4 n1 = texture2D(uNoise, vAt.xz * 0.09);
        vec4 n2 = texture2D(uNoise, vAt.xz * 0.34 + 0.37);
        vec4 n3 = texture2D(uNoise, vAt.xz * 1.9);
        float edge = (n2.r - 0.5) * 0.55 + (n3.r - 0.5) * 0.18;
        gPath = smoothstep(0.42, 0.56, m.r + edge);
        float plaza = smoothstep(0.42, 0.56, m.g + edge) * (1.0 - gPath);
        gIce = smoothstep(0.44, 0.52, m.b + edge * 0.4);
        float patchy = smoothstep(0.5, 0.62, n1.r * 0.6 + n2.r * 0.4 + (n3.r - 0.5) * 0.16);
        gSnow = mix(1.0, patchy * 0.92, gPath);
        gSnow = mix(gSnow, 0.82 + patchy * 0.18, plaza);
        gSnow = mix(gSnow, smoothstep(0.55, 0.64, n1.r + (n3.r - 0.5) * 0.12) * 0.85, gIce);
        gWet = gPath * (1.0 - gSnow);
        vec3 stone = mix(vec3(0.085, 0.082, 0.088), vec3(0.15, 0.135, 0.13), n2.g) * (0.75 + n1.r * 0.5);
        vec2 tile = abs(fract(vAt.xz * 1.1) - 0.5);
        stone *= 1.0 - 0.45 * smoothstep(0.455, 0.49, max(tile.x, tile.y));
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
    const floor = new Mesh(new PlaneGeometry(1500, 1500), material)
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.scene.add(floor)
    this.disposables.push(floor.geometry, material)
  }

  private buildCity() {
    const city = this.assets.models.city
    city.traverse((node) => {
      if (!(node instanceof Mesh)) return
      const material = node.material as MeshStandardMaterial
      const spec = WINDOWS[material.name as keyof typeof WINDOWS]
      node.receiveShadow = false
      node.castShadow = false
      if (!spec) return void patch(material, { snow: 0.85 })
      // glTF의 uv는 attribute로만 오므로 벽의 가로 위치와 높이를 직접 넘깁니다.
      material.defines = { ...material.defines, USE_UV: '' }
      patch(material, {
        head: 'float wLit; float wGlass;',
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.035, 0.05), wGlass);`,
        rough: 'roughnessFactor = mix(roughnessFactor, 0.16, wGlass);',
        glow: `totalEmissiveRadiance += wLit * mix(vec3(${spec.tint}), vec3(0.85, 0.85, 0.95), step(0.8, r2)) * 1.5;`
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

  private instance(source: Object3D, spots: Matrix4[], light?: Object3D) {
    // 지역별로 나눠 담으면 보이지 않는 묶음은 그리지 않습니다.
    const groups = new Map<string, Matrix4[]>()
    for (const spot of spots) {
      const key = `${Math.round(spot.elements[12] / 64)},${Math.round(spot.elements[14] / 64)}`
      groups.set(key, [...(groups.get(key) ?? []), spot])
    }
    for (const model of light ? [source, light] : [source]) {
      model.updateMatrixWorld(true)
      model.traverse((node) => {
        if (!(node instanceof Mesh)) return
        const base = new Matrix4().copy(model.matrixWorld).invert().multiply(node.matrixWorld)
        for (const list of groups.values()) {
          const mesh = new InstancedMesh(node.geometry, node.material, list.length)
          list.forEach((m, i) => mesh.setMatrixAt(i, m.clone().multiply(base)))
          mesh.castShadow = model === source
          mesh.receiveShadow = true
          mesh.computeBoundingSphere()
          this.scene.add(mesh)
          this.far.push({ mesh, from: model === light ? this.near : 0, to: light && model === source ? this.near : this.reach })
          this.disposables.push(mesh)
        }
      })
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
      Math.hypot(x, n - 196) < 15 || (Math.abs(x) < 4.5 && n > 160 && n < 200) || Math.hypot(x + 28, n - 113) < 21 || this.landmarks.some((l) => l.r < 12 && Math.hypot(x - l.x, n - l.n) < l.r) || Math.hypot(x + 252, n + 170) < 8 || Math.hypot(x + 58, n - 36) < 5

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
        for (; carry < length; carry += 4.2) {
          const t = carry / length
          side = -side
          count++
          const reach = count % 7 === 0 ? 3.1 : 4.1 + rnd() * 1.4
          const px = x + dx * t + (-dn / length) * side * reach
          const pn = n + dn * t + (dx / length) * side * reach
          if (Math.abs(px) > 318 || pn < -300 || pn > 250 || closed(px, pn)) continue
          if (count % 7 === 0) {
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
          } else if (clear(px, pn, 0.6)) {
            if (rnd() < 0.16) {
              const s = 0.6 + rnd() * 0.7
              piles.push(spot(px, pn, rnd() * 6, s))
              ground.addCircle(px, -pn, 0.75 * s, 0.6 * s)
            } else plant(rnd() < 0.8 ? (rnd() < 0.5 ? 0 : 1) : 2, px, pn, 0.8 + rnd() * 0.45)
          }
        }
        carry -= length
      }
    }
    for (let i = 0, n = lite ? 1100 : 2000; i < n; i++) {
      const x = -320 + rnd() * 640
      const y = -300 + rnd() * 560
      if (closed(x, y) || !clear(x, y, 2.2)) continue
      plant(rnd() < 0.5 ? 2 + (i % 2) : i % 2, x, y, 0.75 + rnd() * 0.55)
    }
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
    const fires: [number, number][] = [[-160, -196], [-149, -112], [-66, 30], [-20, 58], [8, 104], [-9, 171]]
    this.instance(prop('brazier'), fires.map(([x, n]) => spot(x, n, 0)))
    for (const [x, n] of fires) {
      ground.addCircle(x, -n, 0.35, 1)
      this.fires.push(at(x, n, 0.95))
    }
    const rails: [number, number, number][] = []
    for (const [x, n, turn, count] of [[-173, -236, 0, 4], [-136, -60, 0.9, 2], [-96, -10, 2.4, 2], [-14, 44, 0.2, 2], [20, 40, -0.2, 2], [-16, 92, 0.3, 2], [-12, 163, 0.1, 2], [10, 163, -0.1, 2]])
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
          c.fillText('돌봄교실 470m', w / 2, 240)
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

  private buildSchool() {
    const [x, n] = PLACES.school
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
    for (const [dx, dz, power] of [[-6, 2.2, 0.16], [0.4, 5.5, 0.34], [6, 2.2, 0.16], [0, -3.5, 0.3]]) this.lamps.push({ p: at(x + dx, n - dz, 3.3), on: true, dark: false, power })
    for (const side of [-1, 1]) this.ground.addCircle(x + side * 8, -n + 0.95, 0.5, 1.5)
  }

  /** 켜진 등만 번짐과 바닥 빛을 보입니다. */
  refreshLamps() {
    const m = new Matrix4()
    const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2)
    this.halos.forEach((halo, i) => {
      const lamp = this.lamps[i]
      halo.visible = lamp.on
      m.compose(new Vector3(lamp.p.x, 0.03 + (i % 5) * 0.002, lamp.p.z), q, new Vector3().setScalar(lamp.on ? 1 : 0.0001))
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
    for (const { mesh, from, to } of this.far) {
      const d = mesh.boundingSphere!.center.distanceTo(eye) - mesh.boundingSphere!.radius
      mesh.visible = d < to && d >= from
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
    for (let i = 0; i < this.halos.length; i++) this.halos[i].visible = this.lamps[i].on && thermal < 0.5
  }

  dispose() {
    for (const item of this.disposables) item.dispose()
    this.sun.shadow.dispose()
    this.sky.geometry.dispose()
    ;(this.sky.material as { dispose: () => void }).dispose()
    this.scene.clear()
  }
}
