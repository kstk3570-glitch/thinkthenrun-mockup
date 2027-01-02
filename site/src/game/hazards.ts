import { BoxGeometry, Color, InstancedMesh, Matrix4, MeshStandardMaterial, Object3D, Quaternion, Vector3 } from 'three'
import type { Assets } from './assets'
import { dress, patch } from './shading'
import { at, type Parked, type World } from './world'

export type HazardKind = 'snowman' | 'wall' | 'iceblock' | 'cone' | 'barrier' | 'trunk' | 'boxes' | 'recycle' | 'scooters'

/** circles는 [옆으로, 반지름] 목록이고 wide는 줄 세울 때 차지하는 반너비입니다. */
type Spec = { name: string; hp: number; score: number; wide: number; h: number; circles: [number, number][]; colors: string[]; bits: number; soft?: boolean }

export const HAZARDS: Record<HazardKind, Spec> = {
  snowman: { name: '눈사람', hp: 60, score: 50, wide: 0.75, h: 1.95, circles: [[0, 0.5]], colors: ['#dfe6f2', '#dfe6f2', '#c9d3e6', '#8f1f1c', '#22242a'], bits: 18, soft: true },
  wall: { name: '눈 벽', hp: 105, score: 80, wide: 1.7, h: 1.3, circles: [[-1.15, 0.58], [-0.4, 0.58], [0.4, 0.58], [1.15, 0.58]], colors: ['#dfe6f2', '#c9d3e6'], bits: 26, soft: true },
  iceblock: { name: '얼음덩이', hp: 125, score: 100, wide: 1.15, h: 1.6, circles: [[-0.5, 0.45], [0.05, 0.5], [0.62, 0.45]], colors: ['#8fd0ee', '#b9e4f5', '#dfe6f2'], bits: 24, soft: true },
  cone: { name: '교통 고깔', hp: 20, score: 20, wide: 0.4, h: 0.75, circles: [[0, 0.22]], colors: ['#e0501a', '#f2f2f2'], bits: 7 },
  barrier: { name: '공사 가림막', hp: 60, score: 60, wide: 1.3, h: 1.25, circles: [[-0.85, 0.3], [-0.3, 0.3], [0.3, 0.3], [0.85, 0.3]], colors: ['#f2f2f2', '#e0501a', '#8a8f98'], bits: 16 },
  trunk: { name: '쓰러진 나무', hp: 145, score: 120, wide: 2.7, h: 0.72, circles: [[-2.3, 0.34], [-1.6, 0.34], [-0.9, 0.36], [-0.2, 0.4], [0.5, 0.45], [1.2, 0.45], [1.9, 0.4], [2.5, 0.3]], colors: ['#3b2a20', '#8a6238', '#1d3324', '#1d3324'], bits: 26 },
  boxes: { name: '택배 더미', hp: 50, score: 50, wide: 1.05, h: 1.25, circles: [[-0.45, 0.5], [0.4, 0.5]], colors: ['#a97b4a', '#b98d5b', '#e4dcc8'], bits: 18 },
  recycle: { name: '분리수거통', hp: 60, score: 60, wide: 1.2, h: 1.1, circles: [[-0.68, 0.4], [0, 0.4], [0.68, 0.4]], colors: ['#1c4f96', '#1f7a3f', '#c99a1c', '#22242a'], bits: 18 },
  scooters: { name: '넘어진 킥보드', hp: 65, score: 60, wide: 1.1, h: 0.95, circles: [[-0.5, 0.4], [0.1, 0.4], [0.75, 0.4]], colors: ['#2fbf95', '#22242a', '#8a8f98'], bits: 14 }
}
export const KINDS = Object.keys(HAZARDS) as HazardKind[]

type Circle = ReturnType<World['ground']['addCircle']>
export type Hazard = {
  name: string
  hp: number
  score: number
  p: Vector3
  h: number
  circles: Circle[]
  colors: string[]
  bits: number
  soft: boolean
  object?: Object3D
  car?: Parked
  jolt: number
}
type Bit = { p: Vector3; v: Vector3; q: Quaternion; spin: Vector3; size: number; life: number }

const BITS = 150
const CARNAME = { sedan: '세워 둔 승용차', suv: '세워 둔 SUV', van: '세워 둔 승합차', bus: '세워 둔 버스' }

/** 총으로 쏘아 없애는 장애물과 세워 둔 차, 그리고 흩어지는 조각 */
export class Hazards {
  items: Hazard[] = []
  private cars: Hazard[] = []
  private bits: (Bit | null)[] = Array.from({ length: BITS }, () => null)
  private next = 0
  private mesh: InstancedMesh<BoxGeometry, MeshStandardMaterial>
  private m = new Matrix4()
  private s = new Vector3()

  constructor(private assets: Assets, private world: World) {
    dress(assets.models.hazards, { snow: 0.7 })
    const material = new MeshStandardMaterial({ roughness: 0.8 })
    patch(material, {})
    this.mesh = new InstancedMesh(new BoxGeometry(1, 0.7, 0.85), material, BITS)
    this.mesh.frustumCulled = false
    this.mesh.castShadow = true
    this.m.makeScale(0, 0, 0)
    for (let i = 0; i < BITS; i++) {
      this.mesh.setMatrixAt(i, this.m)
      this.mesh.setColorAt(i, new Color())
    }
    world.scene.add(this.mesh)
  }

  /** 길에 가로로 놓습니다. 자리가 좁으면 놓지 않습니다. */
  put(kind: HazardKind, x: number, n: number, turn: number) {
    const spec = HAZARDS[kind]
    const { ground } = this.world
    const c = Math.cos(turn)
    const s = Math.sin(turn)
    const spots = spec.circles.map(([side, r]) => [x + side * c, -n - side * s, r])
    if (!spots.every(([a, b, r]) => ground.free(a, b, r * 0.8))) return false
    const object = this.assets.models.hazards.getObjectByName(kind)!.clone()
    object.position.copy(at(x, n))
    object.rotation.y = turn
    this.world.scene.add(object)
    this.items.push({ ...spec, soft: !!spec.soft, p: at(x, n), circles: spots.map(([a, b, r]) => ground.addCircle(a, b, r, spec.h)), object, jolt: 0 })
    return true
  }

  /** 모두 치우고 세워 둔 차를 되돌립니다. */
  reset() {
    this.clearRoad()
    this.cars = this.world.parked.map((car) => {
      if (car.gone) this.world.showParked(car, true)
      const bus = car.kind === 'bus'
      return { name: CARNAME[car.kind], hp: bus ? 300 : 150, score: bus ? 200 : 100, p: car.p, h: bus ? 3.1 : 1.6, circles: car.circles, colors: [`#${car.tint.getHexString()}`, '#22242a', '#8a8f98', '#b9d2dd'], bits: bus ? 40 : 28, soft: false, car, jolt: 0 }
    })
    this.bits.fill(null)
  }

  /** 하루와 걷는 길은 비웁니다. */
  clearRoad() {
    for (const item of this.items) this.remove(item)
    this.items = []
  }

  private remove(item: Hazard) {
    item.object?.removeFromParent()
    if (item.car) this.world.showParked(item.car, false)
    else for (const circle of item.circles) this.world.ground.removeCircle(circle)
  }

  /** 총알이 처음 닿는 장애물. 벽보다 조금 안쪽까지 봅니다. */
  hit(from: Vector3, dir: Vector3, max: number): { t: number; item: Hazard } | null {
    let found: { t: number; item: Hazard } | null = null
    const a = dir.x * dir.x + dir.z * dir.z
    if (a < 1e-6) return null
    for (const list of [this.items, this.cars])
      for (const item of list) {
        if (item.hp <= 0 || item.p.distanceToSquared(from) > 9000) continue
        for (const circle of item.circles) {
          const ox = from.x - circle.x
          const oz = from.z - circle.z
          const b = ox * dir.x + oz * dir.z
          const d = b * b - a * (ox * ox + oz * oz - circle.r * circle.r)
          if (d < 0) continue
          const t = Math.max(0, (-b - Math.sqrt(d)) / a)
          const y = from.y + dir.y * t
          if (-b < 0 || t > max || y > item.h || y < 0 || (found && t >= found.t)) continue
          found = { t, item }
        }
      }
    return found
  }

  /** 반경 안의 장애물 */
  near(p: Vector3, r: number) {
    return [...this.items, ...this.cars].filter((item) => item.hp > 0 && item.circles.some((c) => Math.hypot(c.x - p.x, c.z - p.z) < r + Math.max(0, c.r)))
  }

  /** 부서졌으면 true */
  damage(item: Hazard, amount: number, dir: Vector3) {
    if (item.hp <= 0) return false
    item.hp -= amount
    item.jolt = 1
    if (item.hp > 0) return false
    this.burst(item.p, item.h, item.circles, item.colors, item.bits, dir)
    this.remove(item)
    this.items = this.items.filter((other) => other !== item)
    return true
  }

  burst(p: Vector3, h: number, circles: { x: number; z: number; r: number }[], colors: string[], count: number, dir: Vector3) {
    for (let i = 0; i < count; i++) {
      const c = circles[i % circles.length]
      const r = Math.max(0.3, c.r)
      const k = this.next++ % BITS
      this.bits[k] = {
        p: new Vector3(c.x + (Math.random() - 0.5) * r, p.y + 0.15 + Math.random() * h * 0.85, c.z + (Math.random() - 0.5) * r),
        v: new Vector3((Math.random() - 0.5) * 6 + dir.x * 3.4, 1.5 + Math.random() * 4.5, (Math.random() - 0.5) * 6 + dir.z * 3.4),
        q: new Quaternion().random(),
        spin: new Vector3((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12),
        size: 0.1 + Math.random() * 0.24,
        life: 3.2 + Math.random() * 2
      }
      this.mesh.setColorAt(k, new Color(colors[i % colors.length]))
    }
    this.mesh.instanceColor!.needsUpdate = true
  }

  update(dt: number, eye: Vector3) {
    for (const item of this.items) {
      if (item.object) item.object.visible = item.p.distanceToSquared(eye) < 14400
      if (item.jolt <= 0 || !item.object) continue
      item.jolt = Math.max(0, item.jolt - dt * 6)
      item.object.rotation.z = Math.sin(item.jolt * 18) * item.jolt * 0.035
      item.object.scale.setScalar(1 - item.jolt * 0.03)
    }
    const turn = new Quaternion()
    this.bits.forEach((bit, i) => {
      if (!bit) {
        this.m.makeScale(0, 0, 0)
        this.mesh.setMatrixAt(i, this.m)
        return
      }
      bit.life -= dt
      bit.v.y -= 13 * dt
      bit.p.addScaledVector(bit.v, dt)
      if (bit.p.y < bit.size * 0.35) {
        bit.p.y = bit.size * 0.35
        bit.v.set(bit.v.x * 0.55, Math.abs(bit.v.y) * 0.28, bit.v.z * 0.55)
        bit.spin.multiplyScalar(0.5)
      }
      const speed = bit.spin.length()
      if (speed > 0.05) bit.q.premultiply(turn.setFromAxisAngle(this.s.copy(bit.spin).divideScalar(speed), speed * dt))
      this.m.compose(bit.p, bit.q, this.s.setScalar(bit.size * Math.min(1, Math.max(0, bit.life))))
      this.mesh.setMatrixAt(i, this.m)
      if (bit.life <= 0) this.bits[i] = null
    })
    this.mesh.instanceMatrix.needsUpdate = true
  }

  dispose() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.mesh.dispose()
  }
}
