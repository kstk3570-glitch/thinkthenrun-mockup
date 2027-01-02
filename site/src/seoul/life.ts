import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, Matrix4, PlaneGeometry, Points, Quaternion, ShaderMaterial, Vector3, type Material, type Scene } from 'three'
import type { City, Road } from './city'
import type { Assets } from './data'
import { FOUNTAIN } from './places'
import { beamMaterial, modelMaterial, peopleMaterial, shared } from './shade'

type Mover = { road: Road | null; s: number; dir: 1 | -1; side: number; speed: number; now: number; kind: number; slot: number; lane: number; size: number }
type Fleet = { mesh: InstancedMesh; used: number }

const CAR_COLORS = ['#f2f2ee', '#f2f2ee', '#23262b', '#23262b', '#8b9096', '#c3c7ca', '#c3c7ca', '#5b6b80', '#9c2f2a', '#2f4f7a']
const BUS_COLORS = ['#2f6fc4', '#2f6fc4', '#4fa552', '#c9372c']
const SHIRTS = ['#e9e4d8', '#3b4a6b', '#c94f3d', '#e2b23a', '#4f8f7a', '#2b2d33', '#d98fa2', '#7c9cc4', '#8a6bb0', '#f4f1ea']
const SPEED = [19, 14, 12.5, 10, 6, 3.5]
const DENSE = [1 / 34, 1 / 30, 1 / 34, 1 / 52, 1 / 110, 1 / 300]
const pick = <T,>(list: T[]) => list[(Math.random() * list.length) | 0]
const UP = new Vector3(0, 1, 0)

/** 거리의 자동차, 사람, 나무, 전철, 배, 분수. 내려다보는 곳 둘레에만 둡니다. */
export class Life {
  private fleets: Fleet[] = []
  private cars: Mover[] = []
  private walkers: Mover[] = []
  private trains: Mover[] = []
  private beams: InstancedMesh
  private trees: InstancedMesh[] = []
  private treeAt = ''
  private boats: InstancedMesh
  private near: Road[] = []
  private nearWeight: number[] = []
  private walk: Road[] = []
  private walkWeight: number[] = []
  private rails: Road[] = []
  private index = new Map<string, [Road, 1 | -1][]>()
  private version = -1
  private clock = 0
  private materials: Material[] = []
  private fountain: Points<BufferGeometry, ShaderMaterial>
  private m = new Matrix4()
  private q = new Quaternion()
  private v = new Vector3()
  private d = new Vector3()
  private s = new Vector3()
  private look = new Matrix4()
  private zero = new Matrix4().makeScale(0, 0, 0)

  constructor(
    scene: Scene,
    assets: Assets,
    private city: City,
    private lite: boolean
  ) {
    const { models } = assets
    const body = modelMaterial('car')
    const folk = peopleMaterial()
    const leaf = modelMaterial('tree', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .8, .5) * uNight * .05;' })
    this.materials.push(body, folk, leaf)
    const fleet = (name: string, count: number, material: Material, colors: string[]) => {
      const mesh = new InstancedMesh(models[name].geometry, material, count)
      mesh.instanceMatrix.setUsage(DynamicDrawUsage)
      mesh.frustumCulled = false
      mesh.castShadow = !lite
      const color = new Color()
      for (let i = 0; i < count; i++) {
        mesh.setMatrixAt(i, this.zero)
        mesh.setColorAt(i, color.set(pick(colors)))
      }
      scene.add(mesh)
      this.fleets.push({ mesh, used: 0 })
      return this.fleets.length - 1
    }
    const n = lite ? 260 : 760
    const kinds: [number, number][] = [
      [fleet('sedan', Math.round(n * 0.68), body, CAR_COLORS), 0.68],
      [fleet('taxi', Math.round(n * 0.14), body, ['#e5862b', '#e5862b', '#eceae2', '#3a3f46']), 0.14],
      [fleet('bus', Math.round(n * 0.08), body, BUS_COLORS), 0.08],
      [fleet('truck', Math.round(n * 0.1), body, ['#eceeec', '#4d74b0', '#eceeec']), 0.1]
    ]
    for (const [kind] of kinds)
      for (let slot = 0; slot < this.fleets[kind].mesh.count; slot++)
        this.cars.push({ road: null, s: 0, dir: 1, side: 0, lane: 0, speed: 0.8 + Math.random() * 0.4, now: 0, kind, slot, size: 1 })
    const p = lite ? 130 : 480
    for (const name of ['man', 'woman']) {
      const kind = fleet(name, p, folk, SHIRTS)
      const phase = new Float32Array(p).map(() => Math.random() * 6.28)
      const { mesh } = this.fleets[kind]
      mesh.geometry = mesh.geometry.clone()
      mesh.geometry.setAttribute('aPhase', new InstancedBufferAttribute(phase, 1))
      for (let slot = 0; slot < p; slot++) this.walkers.push({ road: null, s: 0, dir: 1, side: 0, lane: 0, speed: 1.1 + Math.random() * 0.6, now: 0, kind, slot, size: 0.92 + Math.random() * 0.16 })
    }
    const train = fleet('train', 120, body, ['#ffffff'])
    for (let i = 0; i < 12; i++) this.trains.push({ road: null, s: 0, dir: 1, side: 0, lane: 0, speed: 1, now: 20, kind: train, slot: i * 10, size: 8 })

    const plane = new PlaneGeometry(1, 1, 1, 4)
    const at = plane.attributes.position
    const uv = new Float32Array(at.count * 2)
    // 앞쪽 불빛 12m, 뒤쪽 4m
    for (let i = 0; i < at.count; i++) {
      const row = Math.floor(i / 2)
      const y = [1, 0.5, 0, 0, -0.3][row]
      const z = [14, 7, 2.3, -2.2, -6][row]
      at.setXYZ(i, (i % 2 ? 1 : -1) * 2.6, 0.45, -z)
      uv.set([i % 2 ? 1 : -1, y], i * 2)
    }
    plane.setAttribute('uv', new BufferAttribute(uv, 2))
    const glow = beamMaterial()
    this.materials.push(glow)
    this.beams = new InstancedMesh(plane, glow, this.cars.length)
    this.beams.instanceMatrix.setUsage(DynamicDrawUsage)
    this.beams.frustumCulled = false
    this.beams.renderOrder = 4
    scene.add(this.beams)

    for (const name of ['round', 'pine', 'street']) {
      const mesh = new InstancedMesh(models[name].geometry, leaf, lite ? 1100 : 4200)
      mesh.count = 0
      mesh.frustumCulled = false
      mesh.castShadow = !lite
      mesh.receiveShadow = !lite
      mesh.setColorAt(0, new Color('#fff'))
      this.trees.push(mesh)
      scene.add(mesh)
    }

    this.boats = new InstancedMesh(models.boat.geometry, body, 14)
    this.boats.frustumCulled = false
    scene.add(this.boats)

    // 반포대교 분수: 물방울이 다리 양쪽으로 휘어 떨어진다.
    const drops = lite ? 2600 : 7000
    const seed = new Float32Array(drops * 3)
    for (let i = 0; i < drops; i++) seed.set([Math.random(), Math.random(), Math.random() < 0.5 ? -1 : 1], i * 3)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(seed, 3))
    this.fountain = new Points(
      g,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: shared,
        vertexShader: /* glsl */ `uniform float uTime, uNight; varying vec3 vC;
          void main() {
            vec3 a = vec3(${FOUNTAIN.from[0]}., 17., ${-FOUNTAIN.from[1]}.), b = vec3(${FOUNTAIN.to[0]}., 17., ${-FOUNTAIN.to[1]}.);
            vec3 dir = normalize(b - a), side = vec3(-dir.z, 0., dir.x) * position.z;
            float t = fract(position.y + uTime * .42), jet = floor(position.x * 90.) / 90.;
            float wave = .7 + .3 * sin(uTime * .9 + jet * 22.);
            vec3 p = mix(a, b, jet) + side * (12. + t * 22. * wave) + vec3(0., (t * 9. - t * t * 22.) * 1. , 0.) + dir * fract(position.y * 57.) * 1.6;
            vec4 m = viewMatrix * vec4(p, 1.);
            gl_Position = projectionMatrix * m;
            gl_PointSize = clamp(1500. / -m.z, 1., 7.);
            vec3 hue = clamp(abs(fract(jet * 2. + uTime * .05 + vec3(0., .66, .33)) * 6. - 3.) - 1., 0., 1.);
            vC = mix(vec3(.8, .92, 1.) * .55, hue * 1.1 + .1, uNight) * (1. - t * .6) * pow(clamp(900. / -m.z, .1, 1.), 1.5);
          }`,
        fragmentShader: 'varying vec3 vC; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * max(0., 1. - d), 1.); }'
      })
    )
    this.fountain.frustumCulled = false
    this.fountain.renderOrder = 6
    scene.add(this.fountain)
  }

  /** 둘레의 길 목록을 새로 만든다. */
  private survey(x: number, y: number, carR: number, walkR: number) {
    this.near = []
    this.nearWeight = []
    this.walk = []
    this.walkWeight = []
    this.rails = []
    let a = 0
    let b = 0
    if (this.version !== this.city.version) {
      this.version = this.city.version
      this.index.clear()
      for (const tile of this.city.tiles)
        for (const road of tile.roads)
          for (const [key, dir] of [[road.from, 1], [road.to, -1]] as const) {
            const list = this.index.get(key)
            if (list) list.push([road, dir])
            else this.index.set(key, [[road, dir]])
          }
    }
    for (const tile of this.city.tiles) {
      if (Math.abs(tile.cx - x) > 1000 + carR || Math.abs(tile.cy - y) > 1000 + carR) continue
      for (const road of tile.roads) {
        const p = road.pts
        const mid = (p.length / 6) | 0
        const d = Math.min(Math.hypot(p[0] - x, -p[2] - y), Math.hypot(p[mid * 3] - x, -p[mid * 3 + 2] - y), Math.hypot(p[p.length - 3] - x, -p[p.length - 1] - y))
        if (road.k === 8) {
          if (d < carR * 2.2 && road.length > 60) this.rails.push(road)
          continue
        }
        if (d < carR && road.length > 12) {
          this.near.push(road)
          this.nearWeight.push((a += road.length * DENSE[road.k] * (road.one ? 0.8 : 1.3)))
        }
        if (d < walkR && !road.bridge && road.k > 0 && road.length > 8) {
          this.walk.push(road)
          this.walkWeight.push((b += road.length * (road.k < 4 ? 1.6 : 1)))
        }
      }
    }
  }
  private choose(list: Road[], weight: number[]) {
    if (!list.length) return null
    const r = Math.random() * weight[weight.length - 1]
    let lo = 0
    let hi = list.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (weight[mid] < r) lo = mid + 1
      else hi = mid
    }
    return list[lo]
  }
  private at(road: Road, s: number, out: Vector3, dir: Vector3) {
    const { at, pts } = road
    let i = 1
    while (i < at.length - 1 && at[i] < s) i++
    const u = Math.max(0, Math.min(1, (s - at[i - 1]) / (at[i] - at[i - 1] || 1)))
    const a = (i - 1) * 3
    const b = i * 3
    out.set(pts[a] + (pts[b] - pts[a]) * u, pts[a + 1] + (pts[b + 1] - pts[a + 1]) * u, pts[a + 2] + (pts[b + 2] - pts[a + 2]) * u)
    dir.set(pts[b] - pts[a], pts[b + 1] - pts[a + 1], pts[b + 2] - pts[a + 2]).normalize()
  }
  private pose(mesh: InstancedMesh, slot: number, size: number) {
    // 모델의 앞은 -z
    this.look.lookAt(this.d, this.zeroV, UP)
    this.q.setFromRotationMatrix(this.look).multiply(this.flip)
    mesh.setMatrixAt(slot, this.m.compose(this.v, this.q, this.s.setScalar(size)))
  }
  private zeroV = new Vector3()
  private flip = new Quaternion().setFromAxisAngle(UP, Math.PI)

  update(dt: number, time: number, x: number, y: number, height: number, hour: number) {
    const carR = this.lite ? 520 : Math.min(1000, 620 + height)
    const walkR = this.lite ? 170 : 290
    this.clock -= dt
    if (this.clock < 0) {
      this.clock = 0.6
      this.survey(x, y, carR, walkR)
      this.plant(x, y)
    }
    // 낮에 붐비고 새벽에 한산하다.
    const busy = hour < 5 ? 0.25 : hour < 7 ? 0.6 : hour > 22 ? 0.6 : 1
    const fit = Math.min(this.cars.length, (this.nearWeight[this.nearWeight.length - 1] ?? 0) * busy) / this.cars.length

    const queue = new Map<Road, Mover[]>()
    for (const c of this.cars)
      if (c.road) {
        const list = queue.get(c.road)
        if (list) list.push(c)
        else queue.set(c.road, [c])
      }
    const night = shared.uNight.value > 0.08
    this.beams.visible = night
    this.cars.forEach((c, i) => {
      const { mesh } = this.fleets[c.kind]
      if (!c.road) {
        if (i % 97 > fit * 97 || !this.near.length) {
          mesh.setMatrixAt(c.slot, this.zero)
          if (night) this.beams.setMatrixAt(i, this.zero)
          return
        }
        const road = this.choose(this.near, this.nearWeight)
        if (!road || (c.kind === 2 && road.k > 3)) return
        c.road = road
        c.s = Math.random() * road.length
        c.dir = road.one || Math.random() < 0.5 ? 1 : -1
        this.lane(c)
        c.now = SPEED[road.k] * c.speed
      }
      const road = c.road
      // 앞차와 간격을 둔다.
      let want = SPEED[road.k] * c.speed
      for (const o of queue.get(road) ?? []) {
        if (o === c || o.dir !== c.dir || o.lane !== c.lane) continue
        const gap = (o.s - c.s) * c.dir - (o.kind === 2 ? 4 : 0)
        if (gap > 0 && gap < 16) want = Math.min(want, Math.max(0.4, o.now * ((gap - 7) / 7)))
      }
      c.now += (want - c.now) * Math.min(1, dt * 2.5)
      c.s += c.now * dt * c.dir
      if (c.s < 0 || c.s > road.length) {
        const key = c.dir > 0 ? road.to : road.from
        const next = (this.index.get(key) ?? []).filter(([r, d]) => r !== road && r.k < 6 && (!r.one || d > 0) && (c.kind !== 2 || r.k < 4))
        if (!next.length) {
          c.road = null
          mesh.setMatrixAt(c.slot, this.zero)
          return
        }
        next.sort((a, b) => a[0].k - b[0].k)
        const [r, d] = Math.random() < 0.72 ? next[0] : pick(next)
        const over = c.dir > 0 ? c.s - road.length : -c.s
        c.road = r
        c.dir = d
        c.s = d > 0 ? over : r.length - over
        this.lane(c)
      }
      this.at(c.road, c.s, this.v, this.d)
      if (Math.hypot(this.v.x - x, -this.v.z - y) > carR * 1.25) {
        c.road = null
        mesh.setMatrixAt(c.slot, this.zero)
        if (night) this.beams.setMatrixAt(i, this.zero)
        return
      }
      if (c.dir < 0) this.d.negate()
      c.side += (c.lane - c.side) * Math.min(1, dt * 1.6)
      const l = Math.hypot(this.d.x, this.d.z) || 1
      this.v.x += (-this.d.z / l) * c.side
      this.v.z += (this.d.x / l) * c.side
      this.pose(mesh, c.slot, 1.12)
      if (night) this.beams.setMatrixAt(i, this.m)
    })
    if (night) this.beams.instanceMatrix.needsUpdate = true

    const crowd = height < (this.lite ? 220 : 420)
    for (const w of this.walkers) {
      const { mesh } = this.fleets[w.kind]
      mesh.visible = crowd
      if (!crowd) continue
      if (!w.road) {
        if (!this.walk.length || (w.slot % 50) / 50 > busy * (shared.uNight.value > 0.5 ? 0.8 : 1)) {
          mesh.setMatrixAt(w.slot, this.zero)
          continue
        }
        w.road = this.choose(this.walk, this.walkWeight)!
        w.s = Math.random() * w.road.length
        w.dir = Math.random() < 0.5 ? 1 : -1
        w.side = (Math.random() < 0.5 ? -1 : 1) * (w.road.half + (w.road.k < 4 ? 0.7 + Math.random() * 1.9 : -0.3 - Math.random() * 1.4))
      }
      w.s += w.speed * dt * w.dir
      if (w.s < 0 || w.s > w.road.length) w.dir = w.s < 0 ? 1 : -1
      this.at(w.road, w.s, this.v, this.d)
      if (Math.hypot(this.v.x - x, -this.v.z - y) > walkR * 1.3) {
        w.road = null
        mesh.setMatrixAt(w.slot, this.zero)
        continue
      }
      const l = Math.hypot(this.d.x, this.d.z) || 1
      this.v.x += (-this.d.z / l) * w.side
      this.v.z += (this.d.x / l) * w.side
      this.d.y = 0
      if (w.dir < 0) this.d.negate()
      // 하늘에서도 보이게 실제보다 조금 크게 둔다.
      this.pose(mesh, w.slot, w.size * 1.3)
    }

    for (const t of this.trains) {
      const { mesh } = this.fleets[t.kind]
      if (!t.road && this.rails.length && Math.random() < 0.05) {
        t.road = pick(this.rails)
        t.dir = Math.random() < 0.5 ? 1 : -1
        t.s = t.dir > 0 ? 0 : t.road.length
      }
      let alive = false
      for (let n = 0; n < 10; n++) {
        const s = t.road ? t.s - t.dir * n * 20 : -1
        if (!t.road || n >= t.size || s < 0 || s > t.road.length) {
          mesh.setMatrixAt(t.slot + n, this.zero)
          continue
        }
        alive = true
        this.at(t.road, s, this.v, this.d)
        this.pose(mesh, t.slot + n, 1)
      }
      t.s += t.now * dt * t.dir
      if (t.road && !alive && (t.s > t.road.length || t.s < 0)) t.road = null
    }
    for (const { mesh } of this.fleets) mesh.instanceMatrix.needsUpdate = true
    this.sail(time)
    this.fountain.visible = Math.hypot(x - 560, y + 5000) < 4500
  }

  private lane(c: Mover) {
    const road = c.road!
    const lanes = Math.max(1, Math.floor((road.one ? road.half * 2 : road.half) / 3.2))
    const n = c.kind === 2 ? lanes - 1 : (Math.random() * lanes) | 0
    c.lane = road.one ? -road.half + (n + 0.5) * ((road.half * 2) / lanes) : (n + 0.5) * (road.half / lanes)
  }

  /** 여의도에서 잠실까지 한강을 오가는 배 */
  private sail(time: number) {
    const line = [[-9800, 1000], [-7600, -1000], [-5600, -2700], [-4400, -3900], [-3300, -5000], [-1500, -5250], [200, -5000], [1700, -4300], [3000, -3100], [4200, -2500], [5600, -3200], [7200, -4000], [8800, -3800]]
    for (let i = 0; i < this.boats.count; i++) {
      const u = ((time * 0.0009 + i / this.boats.count) % 1) * 2
      const t = (u < 1 ? u : 2 - u) * (line.length - 1.001)
      const k = Math.floor(t)
      const a = line[k]
      const b = line[k + 1]
      const side = (u < 1 ? 1 : -1) * 60
      this.d.set(b[0] - a[0], 0, -(b[1] - a[1])).normalize()
      this.v.set(a[0] + (b[0] - a[0]) * (t - k) - this.d.z * side, 3.4 + Math.sin(time + i) * 0.15, -(a[1] + (b[1] - a[1]) * (t - k)) + this.d.x * side)
      if (u >= 1) this.d.negate()
      this.pose(this.boats, i, 1.3)
    }
    this.boats.instanceMatrix.needsUpdate = true
  }

  /** 숲과 공원, 길가에 나무를 심는다. 자리마다 같은 나무가 나오게 좌표로 섞는다. */
  private plant(x: number, y: number) {
    const size = 90
    const key = `${Math.round(x / size)},${Math.round(y / size)},${this.city.version}`
    if (key === this.treeAt) return
    this.treeAt = key
    const R = this.lite ? 420 : 820
    const n = [0, 0, 0]
    const color = new Color()
    const put = (k: number, px: number, py: number, s: number, tone: number) => {
      const mesh = this.trees[k]
      if (n[k] >= mesh.instanceMatrix.count) return
      this.v.set(px, this.city.groundAt(px, py) - 0.2, -py)
      this.q.setFromAxisAngle(UP, tone * 6.28)
      mesh.setMatrixAt(n[k], this.m.compose(this.v, this.q, this.s.set(s, s * (0.9 + tone * 0.3), s)))
      mesh.setColorAt(n[k]++, color.setHSL(0.26 + tone * 0.05 - (k === 2 ? 0.05 : 0), 0.28, 0.72 + tone * 0.18))
    }
    const mix = (a: number, b: number) => {
      const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
      return s - Math.floor(s)
    }
    for (const tile of this.city.tiles) {
      if (Math.abs(tile.cx - x) > 1000 + R || Math.abs(tile.cy - y) > 1000 + R) continue
      const { street } = tile
      for (let i = 0; i < street.length; i += 2) if (Math.hypot(street[i] - x, street[i + 1] - y) < R * 0.9) put(2, street[i], street[i + 1], 1.05, mix(street[i], street[i + 1]))
    }
    const gap = this.lite ? 19 : 14
    const at = (v: number) => Math.round(v / gap)
    // 가까운 곳부터 심어 한도를 넘어도 눈앞이 비지 않게 한다.
    const cells: [number, number, number][] = []
    for (let i = at(x - R); i <= at(x + R); i++)
      for (let j = at(y - R); j <= at(y + R); j++) {
        const d = Math.hypot(i * gap - x, j * gap - y)
        if (d < R) cells.push([d, i, j])
      }
    cells.sort((a, b) => a[0] - b[0])
    for (const [, i, j] of cells) {
      const r = mix(i, j)
      const px = (i + r * 0.9 - 0.45) * gap
      const py = (j + mix(j, i + 7) * 0.9 - 0.45) * gap
      const kind = this.city.kindAt(px, py)
      const forest = kind === 20
      if (!forest && !(kind === 0 && r < 0.42) && !(kind === 140 && r < 0.3)) continue
      put(forest && mix(i * 3, j) < 0.45 ? 1 : 0, px, py, (forest ? 1.25 : 0.95) + r * 0.6, mix(i + 3, j * 5))
    }
    this.trees.forEach((mesh, k) => {
      mesh.count = n[k]
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor!.needsUpdate = true
    })
  }

  dispose() {
    for (const { mesh } of this.fleets) mesh.dispose()
    for (const mesh of [...this.trees, this.boats, this.beams]) mesh.dispose()
    this.beams.geometry.dispose()
    this.fountain.geometry.dispose()
    this.fountain.material.dispose()
    for (const m of this.materials) m.dispose()
  }
}
