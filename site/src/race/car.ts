import type { CarSpec } from './cars'
import type { IslandMap, Near } from './map'

export type Drive = { gas: number; steer: number; hand: boolean; boost: boolean }
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/** 차 한 대의 움직임. 앞은 -Z이고 turn이 커지면 왼쪽으로 돈다. */
export class Car {
  x = 0
  z = 0
  y = 0
  turn = 0
  vx = 0
  vz = 0
  vy = 0
  spin = 0
  steer = 0
  /** 앞으로 가는 속도와 옆으로 미끄러지는 속도(m/s) */
  fwd = 0
  slip = 0
  pitch = 0
  roll = 0
  lean = 0
  dive = 0
  roll4 = 0
  boost = 1
  boosting = false
  drifting = false
  air = 0
  grounded = true
  near: Near | null = null
  /** 부딪힌 세기. 읽은 쪽에서 0으로 돌린다 */
  bump = 0
  landed = 0
  offroad = false
  braking = false
  readonly top: number
  /** 상대 차의 힘을 조금 조절한다 */
  tune = 1

  constructor(readonly spec: CarSpec, private map: IslandMap, readonly half = 2.1) {
    this.top = spec.top / 3.6
  }

  put(x: number, z: number, turn: number) {
    Object.assign(this, { x, z, turn, vx: 0, vz: 0, vy: 0, spin: 0, fwd: 0, slip: 0, air: 0, steer: 0, drifting: false, lean: 0, dive: 0 })
    this.near = this.map.near(x, z)
    this.y = this.map.ground(x, z, this.near)
    this.pose(1)
  }

  step(dt: number, d: Drive) {
    const { spec } = this
    const sin = Math.sin(this.turn)
    const cos = Math.cos(this.turn)
    let f = -this.vx * sin - this.vz * cos
    let s = this.vx * cos - this.vz * sin
    const near = this.near
    const onRoad = !!near && near.dist < near.edge.half + 4.2
    this.offroad = !onRoad
    const hold = spec.grip * (onRoad ? 1 : 0.6 + 0.38 * spec.off)
    this.steer += (clamp(d.steer, -1, 1) - this.steer) * (1 - Math.exp(-dt * (Math.abs(d.steer) > 0.05 ? 7.5 : 11)))
    this.boosting = d.boost && this.boost > 0.01 && f > 3 && d.gas > 0
    this.boost = clamp(this.boost + (this.boosting ? -0.34 : 0.035 + (this.drifting ? 0.16 : 0)) * dt, 0, 1)
    this.braking = d.gas < 0 && f > 0.6

    if (this.grounded) {
      const top = this.top * this.tune * (this.boosting ? 1.16 : 1)
      if (d.gas > 0) f += d.gas * spec.acc * this.tune * (this.boosting ? 1.75 : 1) * Math.max(f > top ? -0.5 : 0, 1 - (Math.max(0, f) / top) ** 2) * dt
      else if (d.gas < 0) f += f > 0.5 ? Math.max(-f, -24 * dt) : f > -11 ? -8 * dt : 0
      else f -= f * 0.28 * dt + Math.sign(f) * Math.min(Math.abs(f), 0.8 * dt)
      if (!onRoad && !this.boosting) f -= f * 0.5 * (1 - spec.off) * dt
      if (d.hand) f -= f * 0.42 * dt

      // 미끄러지기: 핸드브레이크로 시작하고, 차가 바로 서면 끝난다.
      if (d.hand && f > 10 && Math.abs(this.steer) > 0.25) this.drifting = true
      if (this.drifting && ((!d.hand && Math.abs(s) < 2.2) || f < 6)) this.drifting = false
      const v = Math.abs(f)
      const limit = Math.min(2.5 * clamp(v / 7, 0, 1), (hold * (this.drifting ? 1.5 : 1.06)) / Math.max(v, 1))
      const want = -this.steer * limit * (f < -0.5 ? -1 : 1)
      this.spin += (want - this.spin) * (1 - Math.exp(-dt * (this.drifting ? 5 : 9)))
      const keep = s * Math.exp(-dt * (this.drifting ? 1.7 : d.hand ? 3 : 10))
      const lose = clamp(s - keep, -hold * 2 * dt, hold * 2 * dt)
      s -= lose
      // 미끄러지며 잃은 힘 일부를 앞으로 되돌린다.
      if (this.drifting && d.gas > 0) f += Math.abs(lose) * 0.55
    } else this.spin *= Math.exp(-dt * 0.6)

    this.vx = -f * sin + s * cos
    this.vz = -f * cos - s * sin
    this.turn += this.spin * dt
    this.x += this.vx * dt
    this.z += this.vz * dt
    this.fwd = f
    this.slip = s
    this.near = this.map.near(this.x, this.z)
    this.walls()

    const ground = this.map.ground(this.x, this.z, this.near)
    const before = this.y
    this.vy -= 17 * dt
    this.y += this.vy * dt
    if (this.y <= ground) {
      // 벽처럼 선 곳(발판 옆면)에서 튀어 오르지 않게 오르는 빠르기를 누른다.
      const rise = Math.min((ground - before) / dt, 14)
      if (!this.grounded && this.vy < -5) this.landed = -this.vy
      this.y = ground
      this.vy = Math.max(rise, -30)
      this.grounded = true
      this.air = 0
    } else {
      this.grounded = this.y - ground < 0.16
      this.air = this.grounded ? 0 : this.air + dt
    }
    this.pose(1 - Math.exp(-dt * (this.grounded ? 14 : 1.6)))
    this.lean += (clamp(this.spin * f * 0.0042, -0.085, 0.085) - this.lean) * (1 - Math.exp(-dt * 8))
    this.dive += ((this.braking ? -0.035 : d.gas > 0 ? 0.022 * (1 - f / this.top) * (this.boosting ? 2 : 1) : 0) - this.dive) * (1 - Math.exp(-dt * 6))
    this.roll4 += (f * dt) / 0.34
  }

  private pose(k: number) {
    const sin = Math.sin(this.turn)
    const cos = Math.cos(this.turn)
    const g = (a: number, b: number) => this.map.ground(this.x - sin * a + cos * b, this.z - cos * a - sin * b, this.near)
    const pitch = this.grounded ? Math.atan2(g(1.4, 0) - g(-1.4, 0), 2.8) : clamp(this.vy * 0.02, -0.3, 0.3)
    const roll = this.grounded ? Math.atan2(g(0, 0.8) - g(0, -0.8), 1.6) : 0
    this.pitch += (clamp(pitch, -0.6, 0.6) - this.pitch) * k
    this.roll += (clamp(roll, -0.5, 0.5) - this.roll) * k
  }

  /** 벽에서 밀려나며 벽 쪽 속도를 잃는다. */
  push(nx: number, nz: number, deep: number, bounce = 0.25) {
    this.x += nx * deep
    this.z += nz * deep
    const into = this.vx * nx + this.vz * nz
    if (into >= 0) return
    this.vx -= nx * into * (1 + bounce)
    this.vz -= nz * into * (1 + bounce)
    this.bump = Math.max(this.bump, -into)
    // 스치면 벽을 따라 차머리를 돌려 준다.
    const along = Math.sin(this.turn) * nz - Math.cos(this.turn) * nx
    this.turn += Math.sign(along) * Math.min(0.035, -into * 0.004)
  }

  private walls() {
    const sin = Math.sin(this.turn)
    const cos = Math.cos(this.turn)
    for (const a of [this.half - 0.85, -this.half + 0.85]) {
      const px = () => this.x - sin * a
      const pz = () => this.z - cos * a
      const r = 0.95
      this.map.solidsNear(px(), pz(), (l) => {
        if (this.y > this.map.height(l.x, l.z) + l.h) return
        const c = Math.cos(l.turn)
        const q = Math.sin(l.turn)
        const dx = px() - l.x
        const dz = pz() - l.z
        const u = dx * c - dz * q
        const v = dx * q + dz * c
        const ex = l.w / 2
        const ez = l.d / 2
        if (Math.abs(u) > ex + r || Math.abs(v) > ez + r) return
        let nu = 0
        let nv = 0
        let deep = 0
        if (Math.abs(u) <= ex && Math.abs(v) <= ez) {
          if (ex - Math.abs(u) < ez - Math.abs(v)) (nu = Math.sign(u) || 1), (deep = ex - Math.abs(u) + r)
          else (nv = Math.sign(v) || 1), (deep = ez - Math.abs(v) + r)
        } else {
          const ou = u - clamp(u, -ex, ex)
          const ov = v - clamp(v, -ez, ez)
          const o = Math.hypot(ou, ov)
          if (o >= r) return
          nu = ou / o
          nv = ov / o
          deep = r - o
        }
        this.push(nu * c + nv * q, -nu * q + nv * c, deep)
      })
      this.map.treesNear(px(), pz(), (t) => {
        const dx = px() - t.x
        const dz = pz() - t.z
        const o = Math.hypot(dx, dz)
        const reach = r + 0.22 * t.s
        if (o < reach && o > 0.001) this.push(dx / o, dz / o, reach - o)
      })
    }
    const n = this.near
    if (n?.edge.kind === 'bridge' && n.i > 3 && n.i < n.edge.n - 4) {
      const over = Math.abs(n.lat) - (n.edge.half - 0.9)
      // lat의 +쪽은 (-tz, tx) 방향이다.
      if (over > 0 && over < 6) this.push(n.tz * Math.sign(n.lat), -n.tx * Math.sign(n.lat), over)
    }
  }
}

/** 두 차가 부딪히면 서로 밀어낸다. 세기를 돌려준다. */
export function collide(a: Car, b: Car, weight = 0.5) {
  if (Math.abs(a.x - b.x) > 5.2 || Math.abs(a.z - b.z) > 5.2 || Math.abs(a.y - b.y) > 1.6) return 0
  let hit = 0
  for (const i of [1, -1])
    for (const j of [1, -1]) {
      const oa = (a.half - 0.9) * i
      const ob = (b.half - 0.9) * j
      const dx = a.x - Math.sin(a.turn) * oa - (b.x - Math.sin(b.turn) * ob)
      const dz = a.z - Math.cos(a.turn) * oa - (b.z - Math.cos(b.turn) * ob)
      const d = Math.hypot(dx, dz)
      if (d > 1.95 || d < 0.001) continue
      const nx = dx / d
      const nz = dz / d
      const deep = 1.95 - d
      a.x += nx * deep * weight
      a.z += nz * deep * weight
      b.x -= nx * deep * (1 - weight)
      b.z -= nz * deep * (1 - weight)
      const rel = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz
      if (rel >= 0) continue
      const k = -rel * 1.25
      a.vx += nx * k * weight
      a.vz += nz * k * weight
      b.vx -= nx * k * (1 - weight)
      b.vz -= nz * k * (1 - weight)
      const lever = (v: Car, o: number, s: number) => (v.spin += clamp(s * k * 0.05 * (Math.sin(v.turn) * nz - Math.cos(v.turn) * nx) * Math.sign(o), -0.7, 0.7))
      lever(a, oa, weight)
      lever(b, ob, -(1 - weight))
      hit = Math.max(hit, -rel)
    }
  return hit
}
