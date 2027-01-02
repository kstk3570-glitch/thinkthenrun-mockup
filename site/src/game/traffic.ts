import { AdditiveBlending, Box3, Color, Mesh, MeshStandardMaterial, Sprite, SpriteMaterial, Vector3, type Object3D } from 'three'
import type { Assets } from './assets'
import { along, lengthOf, type Point } from './route'
import { random } from './shading'
import { at, type World } from './world'

type Road = { w: number; points: Point[]; length: number }
export type Car = {
  object: Object3D
  name: string
  hp: number
  /** 고장 나서 플레이어를 보고도 서지 않는 차 */
  rogue: boolean
  score: number
  road: number
  s: number
  dir: number
  speed: number
  top: number
  p: Vector3
  yaw: number
  half: Vector3
  tint: string
  wait: number
  cool: number
  honk: number
  jolt: number
  siren: Sprite
}

const PAINT = ['#f2f2f2', '#aab0b8', '#22242a', '#2c4a78', '#8c2f2a', '#c9b98e']
const NAMES = { sedan: '자율주행 승용차', suv: '자율주행 SUV', van: '자율주행 승합차' }

/** 차도를 달리는 무인차. 사람 앞에서는 늘 멈춥니다. */
export class Traffic {
  cars: Car[] = []
  private roads: Road[] = []
  private nodes = new Map<string, { road: number; i: number }[]>()
  private starts: { road: number; s: number; dir: number; x: number; z: number }[] = []
  private rnd = random(53)
  private materials: { dispose: () => void }[] = []
  private head: SpriteMaterial
  private tail: SpriteMaterial
  private red: SpriteMaterial
  private paints = new Map<string, MeshStandardMaterial>()
  private time = 0
  /** 하루와 걸을 때는 고장 난 차가 없습니다. */
  calm = false
  onHit: (car: Car, speed: number) => void = () => {}
  onNear: (distance: number) => void = () => {}
  onCrash: (car: Car, p: Vector3) => void = () => {}

  constructor(private assets: Assets, private world: World, private count: number) {
    for (const [w, points] of assets.map.roads) {
      if (w < 9 || points.length < 2) continue
      const road = this.roads.length
      this.roads.push({ w, points, length: lengthOf(points) })
      points.forEach(([x, n], i) => {
        const key = `${Math.round(x)},${Math.round(n)}`
        this.nodes.set(key, [...(this.nodes.get(key) ?? []), { road, i }])
      })
    }
    // 차가 나타날 수 있는 자리를 미리 모아 둡니다.
    const { map } = assets
    this.roads.forEach((road, k) => {
      for (const dir of [1, -1])
        for (let s = 4; s < road.length - 4; s += 8) {
          const { p } = this.lane({ road: k, s, dir }, s)
          const edge = Math.min(p[0] - map.x0, p[1] - map.y0, map.x0 + map.size - p[0], map.y0 + map.size - p[1])
          if (edge > 12 && world.ground.free(p[0], -p[1], 0.9)) this.starts.push({ road: k, s, dir, x: p[0], z: -p[1] })
        }
    })
    const lamp = (color: string, k: number) => {
      const material = new SpriteMaterial({ map: world.glow, color: new Color(color).multiplyScalar(k), transparent: true, blending: AdditiveBlending, depthWrite: false })
      this.materials.push(material)
      return material
    }
    this.head = lamp('#fff0d2', 2.2)
    this.tail = lamp('#ff2a1a', 1.4)
    this.red = lamp('#ff2a1a', 4)
  }

  private make(kind: keyof typeof NAMES, rogue: boolean): Car {
    const object = this.assets.models.street.getObjectByName(kind)!.clone()
    object.position.set(0, 0, 0)
    object.rotation.set(0, 0, 0)
    const tint = rogue ? '#e9e9e4' : PAINT[Math.floor(this.rnd() * PAINT.length)]
    object.traverse((node) => {
      if (!(node instanceof Mesh)) return
      node.castShadow = (node.material as MeshStandardMaterial).name === 'carpaint'
      if (!node.castShadow) return
      let paint = this.paints.get(tint)
      if (!paint) {
        // 세워 둔 차와 같은 셰이더를 쓰되 색만 바꿉니다.
        const base = node.material as MeshStandardMaterial
        paint = base.clone()
        paint.color.multiply(new Color(tint))
        paint.onBeforeCompile = base.onBeforeCompile
        paint.customProgramCacheKey = base.customProgramCacheKey
        this.paints.set(tint, paint)
        this.materials.push(paint)
      }
      node.material = paint
    })
    const box = new Box3().setFromObject(object)
    const half = new Vector3((box.max.x - box.min.x) / 2, box.max.y, (box.max.z - box.min.z) / 2)
    const sensor = this.assets.models.hazards.getObjectByName('sensor')!.clone()
    sensor.position.set(0, half.y - 0.03, kind === 'van' ? -0.9 : 0.15)
    object.add(sensor)
    const light = (material: SpriteMaterial, size: number, x: number, y: number, z: number) => {
      const sprite = new Sprite(material)
      sprite.scale.setScalar(size)
      sprite.position.set(x, y, z)
      object.add(sprite)
      return sprite
    }
    for (const x of [-1, 1]) {
      light(this.head, 0.5, x * half.x * 0.68, 0.72, -half.z - 0.05)
      light(this.tail, 0.36, x * half.x * 0.74, 0.85, half.z + 0.05)
    }
    const siren = light(this.red, 0.9, 0, half.y + 0.32, sensor.position.z)
    siren.visible = rogue
    this.world.scene.add(object)
    return { object, name: rogue ? `고장 난 ${NAMES[kind]}` : NAMES[kind], hp: rogue ? 120 : 100, rogue, score: rogue ? 250 : 120, road: 0, s: 0, dir: 1, speed: 0, top: rogue ? 9.5 : 6 + this.rnd() * 2, p: new Vector3(), yaw: 0, half, tint, wait: 0, cool: 0, honk: 0, jolt: 0, siren }
  }

  private lane(car: Pick<Car, 'road' | 's' | 'dir'>, s: number): { p: Point; dir: Point } {
    const road = this.roads[car.road]
    const { p, dir } = along(road.points, Math.max(0, Math.min(road.length, s)))
    const [dx, dn] = [dir[0] * car.dir, dir[1] * car.dir]
    const o = road.w < 10 ? 1.15 : 1.65
    return { p: [p[0] + dn * o, p[1] - dx * o], dir: [dx, dn] }
  }

  private seat(car: Car, eye: Vector3, from: number, to: number) {
    const open = this.starts.filter(({ x, z }) => {
      const d = Math.hypot(x - eye.x, z - eye.z)
      return d > from && d < to
    })
    for (let i = 0; i < 12 && open.length; i++) {
      const { road, s, dir: way } = open[Math.floor(this.rnd() * open.length)]
      Object.assign(car, { road, s, dir: way })
      const { p, dir } = this.lane(car, car.s)
      if (this.cars.some((other) => other !== car && Math.hypot(other.p.x - p[0], other.p.z + p[1]) < 14)) continue
      car.p.copy(at(p[0], p[1]))
      car.yaw = Math.atan2(-dir[0], dir[1])
      car.speed = car.top * 0.7
      car.wait = 0
      return true
    }
    return false
  }

  reset(eye: Vector3) {
    for (const car of this.cars) car.object.removeFromParent()
    this.cars = []
    this.calm = false
    for (let i = 0; i < this.count; i++) this.spawn(eye, 25)
  }

  private spawn(eye: Vector3, from: number) {
    const kinds = ['sedan', 'suv', 'sedan', 'van'] as const
    const car = this.make(kinds[Math.floor(this.rnd() * 4)], !this.calm && this.cars.filter((c) => c.rogue).length < Math.ceil(this.count / 3))
    if (!this.seat(car, eye, from, 150)) return car.object.removeFromParent()
    this.cars.push(car)
  }

  /** 총을 내리면 고장 난 차도 얌전해집니다. */
  settle() {
    this.calm = true
    for (const car of this.cars) {
      car.rogue = car.siren.visible = false
      car.top = Math.min(car.top, 7)
    }
  }

  private local(car: Car, v: Vector3) {
    const dx = v.x - car.p.x
    const dz = v.z - car.p.z
    const c = Math.cos(car.yaw)
    const s = Math.sin(car.yaw)
    return [dx * c - dz * s, dx * s + dz * c] as const
  }

  hit(from: Vector3, dir: Vector3, max: number): { t: number; car: Car } | null {
    let found: { t: number; car: Car } | null = null
    for (const car of this.cars) {
      if (car.p.distanceToSquared(from) > 14400) continue
      const [x, z] = this.local(car, from)
      const c = Math.cos(car.yaw)
      const s = Math.sin(car.yaw)
      const dx = dir.x * c - dir.z * s
      const dz = dir.x * s + dir.z * c
      let near = 0
      let far = max
      for (const [o, d, lo, hi] of [[x, dx, -car.half.x, car.half.x], [from.y, dir.y, 0, car.half.y], [z, dz, -car.half.z, car.half.z]]) {
        if (Math.abs(d) < 1e-6) {
          if (o < lo || o > hi) far = -1
          continue
        }
        const a = (lo - o) / d
        const b = (hi - o) / d
        near = Math.max(near, Math.min(a, b))
        far = Math.min(far, Math.max(a, b))
      }
      if (near <= far && (!found || near < found.t)) found = { t: near, car }
    }
    return found
  }

  /** 차 안으로 들어온 사람을 밖으로 밀어냅니다. */
  push(feet: Vector3, r: number) {
    for (const car of this.cars) {
      const [x, z] = this.local(car, feet)
      const w = car.half.x + r
      const l = car.half.z + r
      if (Math.abs(x) >= w || Math.abs(z) >= l || feet.y > car.half.y) continue
      let [nx, nz] = [x, z]
      if (w - Math.abs(x) < l - Math.abs(z)) nx = Math.sign(x || 1) * w
      else nz = Math.sign(z || 1) * l
      const c = Math.cos(car.yaw)
      const s = Math.sin(car.yaw)
      const ox = (nx - x) * c + (nz - z) * s
      const oz = -(nx - x) * s + (nz - z) * c
      this.world.ground.move(feet, ox, oz, r)
    }
  }

  remove(car: Car) {
    car.object.removeFromParent()
    this.cars = this.cars.filter((other) => other !== car)
  }

  private late = 0

  /** soft는 차가 늘 비켜 주는 사람들, hard는 고장 난 차가 들이받는 것들 */
  update(dt: number, player: Vector3, soft: Vector3[], hard: Vector3[]) {
    this.time += dt
    this.late -= dt
    if (this.cars.length < this.count && this.late <= 0) {
      this.late = 4
      this.spawn(player, 70)
    }
    for (const car of [...this.cars]) {
      const gone = Math.hypot(car.p.x - player.x, car.p.z - player.z)
      if ((gone > 175 || (car.wait > 9 && gone > 60)) && !this.seat(car, player, 75, 160)) {
        this.remove(car)
        continue
      }
      car.cool -= dt
      car.honk -= dt
      // 앞이 막혔는지 봅니다.
      let room = Infinity
      const look = (list: Vector3[], wide: number, reach = 0) => {
        for (const v of list) {
          const [x, z] = this.local(car, v)
          const d = -z - car.half.z - reach
          if (Math.abs(x) < car.half.x + wide && -z > 0 && d < room) room = d
        }
      }
      look(soft, 0.75)
      look(this.cars.filter((other) => other !== car).map((other) => other.p), 0.9, 2.2)
      if (!car.rogue) {
        look([player], 0.8)
        look(hard, 0.6)
      }
      const road = this.roads[car.road]
      const rest = car.dir > 0 ? road.length - car.s : car.s
      const bend = rest < 9 ? 0.55 : 1
      const want = room < 2 ? 0 : Math.min(car.top * bend, Math.max(0, (room - 2) * 0.9))
      car.speed += Math.max(-13 * dt, Math.min(3.2 * dt, want - car.speed))
      car.wait = car.speed < 0.3 ? car.wait + dt : 0
      car.s += car.dir * car.speed * dt
      if (car.s < 0 || car.s > road.length) this.turn(car)
      const lane = this.lane(car, car.s)
      const k = 1 - Math.exp(-5 * dt)
      const before = car.p.clone()
      if (car.speed > 0.05) {
        car.p.x += lane.dir[0] * car.speed * dt + (lane.p[0] - car.p.x) * k
        car.p.z += -lane.dir[1] * car.speed * dt + (-lane.p[1] - car.p.z) * k
        const ahead = this.lane(car, car.s + car.dir * 3.5).p
        const aim = Math.atan2(-(ahead[0] - car.p.x), ahead[1] + car.p.z)
        car.yaw += Math.atan2(Math.sin(aim - car.yaw), Math.cos(aim - car.yaw)) * (1 - Math.exp(-4 * dt))
      }
      if (before.distanceTo(car.p) > 12) car.p.copy(before)
      if (car.rogue) {
        car.siren.visible = Math.sin(this.time * 11 + car.top) > -0.2
        const [x, z] = this.local(car, player)
        if (car.honk <= 0 && car.speed > 3 && Math.abs(x) < 3 && -z > 0 && -z < 26) {
          car.honk = 1.1
          this.onNear(-z)
        }
        if (car.speed > 2.5 && car.cool <= 0 && player.y < 2.6 && Math.abs(x) < car.half.x + 0.45 && -z > 0 && -z < car.half.z + 0.6) {
          car.cool = 1.6
          this.onHit(car, car.speed)
          car.speed *= 0.25
        }
        for (const v of hard) {
          const [hx, hz] = this.local(car, v)
          if (Math.abs(hx) > car.half.x + 0.3 || -hz < 0 || -hz > car.half.z + 0.5) continue
          this.onCrash(car, v)
          car.speed *= 0.4
          break
        }
      }
      car.jolt = Math.max(0, car.jolt - dt * 5)
      car.object.visible = gone < 125
      car.object.position.set(car.p.x, 0, car.p.z)
      car.object.rotation.set(0, car.yaw, Math.sin(car.jolt * 16) * car.jolt * 0.02)
    }
  }

  /** 이어진 길로 갑니다. 곧은 쪽을 먼저 고르고, 길이 끝나면 돌아섭니다. */
  private turn(car: Car) {
    const road = this.roads[car.road]
    const i = car.s < 0 ? 0 : road.points.length - 1
    const [x, n] = road.points[i]
    const { dir } = this.lane(car, car.s < 0 ? 0 : road.length)
    const ways: { road: number; dir: number; s: number; k: number }[] = []
    for (const node of this.nodes.get(`${Math.round(x)},${Math.round(n)}`) ?? []) {
      const { points } = this.roads[node.road]
      for (const way of [1, -1]) {
        const to = points[node.i + way]
        if (!to || (node.road === car.road && way === -car.dir)) continue
        const l = Math.hypot(to[0] - x, to[1] - n) || 1
        const k = ((to[0] - x) * dir[0] + (to[1] - n) * dir[1]) / l
        if (k > -0.6) ways.push({ road: node.road, dir: way, s: lengthOf(points.slice(0, node.i + 1)), k: k + this.rnd() * 1.3 })
      }
    }
    const pick = ways.sort((a, b) => b.k - a.k)[0]
    if (pick) Object.assign(car, { road: pick.road, dir: pick.dir, s: pick.s + pick.dir * 0.5 })
    else {
      // 지도 끝에서는 멀리 있는 다른 길로 옮깁니다.
      car.s = Math.max(0, Math.min(road.length, car.s))
      car.dir *= -1
      car.wait = 99
      car.speed = 0
    }
  }

  dispose() {
    for (const item of this.materials) item.dispose()
  }
}
