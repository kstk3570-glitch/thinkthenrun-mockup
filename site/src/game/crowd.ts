import { Mesh, MeshStandardMaterial, Quaternion, Vector3, type Bone, type Object3D } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { Assets } from './assets'
import { along, lengthOf, type Point } from './route'
import { dress, random } from './shading'
import type { World } from './world'

/** Blender에서 만든 행인. [이름, 걷는 빠르기] */
const PEOPLE: [string, number][] = [['minsu', 1.45], ['jiwoo', 1.35], ['boss', 1.4], ['yuna', 1.4], ['halmi', 0.95], ['harab', 1.05], ['taeho', 1.5], ['sora', 1.3]]

/** 한 걸음 주기를 여덟으로 나눈 관절 각도(도). 앞으로 굽히는 쪽이 +입니다. */
const WALK = { hip: [25, 20, 8, -6, -18, -8, 12, 26], knee: [4, 16, 12, 5, 12, 45, 58, 22] }
const RUN = { hip: [34, 22, 2, -18, -26, 4, 42, 52], knee: [18, 34, 26, 14, 34, 88, 98, 48] }
const DEG = Math.PI / 180
const table = (list: number[], t: number) => {
  const k = (((t % 1) + 1) % 1) * list.length
  const i = Math.floor(k)
  const f = k - i
  return list[i] + (list[(i + 1) % list.length] - list[i]) * f * f * (3 - 2 * f)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const X = new Vector3(1, 0, 0)
const Y = new Vector3(0, 1, 0)
const Z = new Vector3(0, 0, 1)

type Joint = { bone: Bone; rest: Quaternion; up: Quaternion; down: Quaternion }
type Mode = 'walk' | 'stand' | 'duck' | 'run'

class Walker {
  readonly p = new Vector3()
  yaw = 0
  mode: Mode = 'walk'
  left = 0
  calm = 0
  line = 0
  s = 0
  dir = 1
  side = 0
  stuck = 0
  away = new Vector3()
  height = 1.7
  private phase = Math.random()
  private going = 0
  private running = 0
  private low = 0
  private joints: Record<string, Joint> = {}
  private drop = { L: 0, R: 0 }
  /** 팔을 내렸을 때 위팔과 아래팔이 앞으로 기운 각도, 아래팔 방향 */
  private lean = { L: [0, 0], R: [0, 0] }
  private fore = { L: new Vector3(), R: new Vector3() }
  private thigh = 0.42
  private shin = 0.42
  private q = new Quaternion()
  private r = new Quaternion()
  private bend = new Vector3()

  constructor(readonly object: Object3D, id: string, readonly pace: number) {
    object.updateMatrixWorld(true)
    const root = object.getWorldQuaternion(new Quaternion()).invert()
    const pos: Record<string, Vector3> = {}
    object.traverse((node) => {
      if (!(node as Bone).isBone) return
      const name = node.name.replace(`${id}_`, '')
      const parent = node.parent!.getWorldQuaternion(new Quaternion()).premultiply(root)
      this.joints[name] = { bone: node as Bone, rest: node.quaternion.clone(), up: parent, down: parent.clone().invert() }
      pos[name] = object.worldToLocal(node.getWorldPosition(new Vector3()))
    })
    for (const side of ['L', 'R'] as const) {
      const d = pos[`elbow${side}`].clone().sub(pos[`arm${side}`])
      // 팔을 벌린 자세에서 옆구리로 내리는 각도. 두꺼운 옷 때문에 조금 띄웁니다.
      this.drop[side] = (Math.atan2(Math.abs(d.x), -d.y) - 0.19) * (side === 'L' ? 1 : -1)
      const f = pos[`hand${side}`].clone().sub(pos[`elbow${side}`])
      this.fore[side].copy(f).normalize()
      this.lean[side] = [d, f].map((v) => {
        v.applyAxisAngle(Z, this.drop[side])
        return Math.atan2(-v.z, -v.y) / DEG
      })
    }
    this.thigh = pos.legL.distanceTo(pos.kneeL)
    this.shin = pos.kneeL.distanceTo(pos.footL)
    this.height = pos.head.y + 0.22
  }

  private set(name: string, r: Quaternion) {
    const { bone, rest, up, down } = this.joints[name]
    bone.quaternion.copy(down).multiply(r).multiply(up).multiply(rest)
  }

  /** 걷기, 뛰기, 웅크리기를 섞어 자세를 잡습니다. */
  pose(dt: number, speed: number) {
    const rate = 1 - Math.exp(-9 * dt)
    this.going = mix(this.going, this.mode === 'duck' ? 0 : Math.min(1, speed / 0.7), rate)
    this.running = mix(this.running, this.mode === 'run' ? 1 : 0, rate)
    this.low = mix(this.low, this.mode === 'duck' ? 1 : 0, rate)
    const { going, running, low, q, r } = this
    const stride = mix(1.42 * (this.height / 1.7), 2.5, running)
    this.phase += (speed * dt) / stride
    let reach = 0
    for (const [side, shift] of [['L', 0], ['R', 0.5]] as const) {
      const t = this.phase + shift
      const hip = mix(mix(table(WALK.hip, t), table(RUN.hip, t), running) * going, side === 'L' ? 100 : 82, low)
      const knee = mix(mix(table(WALK.knee, t), table(RUN.knee, t), running) * going + 3 * (1 - going), side === 'L' ? 122 : 128, low)
      this.set(`leg${side}`, r.setFromAxisAngle(X, hip * DEG))
      this.set(`knee${side}`, r.setFromAxisAngle(X, -knee * DEG))
      // 발바닥은 땅과 나란히 두되, 밀어낼 때는 뒤꿈치를 듭니다.
      const shinAt = hip - knee
      const lift = Math.max(0, -shinAt - 26) * 0.75 * (1 - low)
      this.set(`foot${side}`, r.setFromAxisAngle(X, Math.max(-35, Math.min(35, -shinAt - lift)) * DEG))
      reach = Math.max(reach, this.thigh * Math.cos(hip * DEG) + this.shin * Math.cos(shinAt * DEG))
      const swing = -Math.cos((t - 0.03) * Math.PI * 2) * mix(19, 40, running) * going
      const arm = mix(swing - 2, 128, low)
      const elbow = mix(mix(13 + Math.max(0, swing) * 0.9, 88, running), 150, low)
      const drop = this.drop[side]
      const [upper, lower] = this.lean[side]
      const inward = (side === 'L' ? 1 : -1) * (1 - low * 0.6)
      this.set(`arm${side}`, r.setFromAxisAngle(X, (arm - upper) * DEG).multiply(q.setFromAxisAngle(Z, drop)))
      this.set(`elbow${side}`, r.setFromAxisAngle(this.bend.copy(X).applyAxisAngle(Z, -drop), (elbow + upper - lower) * DEG).multiply(q.setFromAxisAngle(this.fore[side], inward * 0.55)))
      // 손바닥이 몸 쪽을 보게 돌립니다.
      this.set(`hand${side}`, r.setFromAxisAngle(this.fore[side], inward * 0.75))
    }
    const twist = Math.sin(this.phase * Math.PI * 2) * 0.1 * going
    this.set('spine', r.setFromAxisAngle(X, -(running * 7 + low * 24) * DEG))
    this.set('chest', r.setFromAxisAngle(Y, twist).multiply(q.setFromAxisAngle(X, -(running * 3 + low * 18) * DEG)))
    this.set('head', r.setFromAxisAngle(Y, -twist * 0.7 + (this.mode === 'stand' ? Math.sin(this.left * 1.1) * 0.5 : 0)).multiply(q.setFromAxisAngle(X, (running * 6 - low * 16) * DEG)))
    this.object.position.set(this.p.x, this.p.y - (this.thigh + this.shin - reach), this.p.z)
    this.object.rotation.y = this.yaw
  }
}

/** 동네를 걷는 사람들. 총에 맞지 않고, 총소리가 나면 웅크렸다가 피합니다. */
export class Crowd {
  readonly walkers: Walker[] = []
  private lines: { points: Point[]; length: number }[] = []
  private rnd = random(91)

  constructor(assets: Assets, private world: World, lite: boolean) {
    const source = assets.models.walkers
    source.traverse((node) => {
      if (!(node instanceof Mesh)) return
      const material = node.material as MeshStandardMaterial
      if (material.name.endsWith('hair')) {
        // 머리카락은 반투명 대신 잘라 내어 그려야 순서가 뒤집히지 않습니다.
        material.transparent = false
        material.depthWrite = true
        material.alphaTest = 0.45
      }
    })
    dress(source, { heat: 0.75 })
    this.trace(assets)
    for (let i = 0; i < (lite ? 6 : 13); i++) {
      const [id, pace] = PEOPLE[(i * 3) % PEOPLE.length]
      const walker = new Walker(clone(source.getObjectByName(id)!), id, pace * (0.93 + this.rnd() * 0.14))
      world.scene.add(walker.object)
      this.walkers.push(walker)
    }
  }

  /** 인도와 공원 길에서 막히지 않은 부분만 이어 둡니다. */
  private trace({ map }: Assets) {
    const raw: Point[][] = map.paths.map((path) => path.map(([x, n]): Point => [x, n]))
    for (const [w, points] of map.roads) {
      if (w < 9) continue
      for (const side of [-1, 1])
        raw.push(
          points.map(([x, n], i): Point => {
            const a = points[Math.max(0, i - 1)]
            const b = points[Math.min(points.length - 1, i + 1)]
            const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
            const o = (w / 2 + 1.7) * side
            return [x - ((b[1] - a[1]) / l) * o, n + ((b[0] - a[0]) / l) * o]
          })
        )
    }
    const { ground } = this.world
    for (const path of raw) {
      let run: Point[] = []
      const end = () => {
        const length = lengthOf(run)
        if (length > 16) this.lines.push({ points: run, length })
        run = []
      }
      const total = lengthOf(path)
      for (let d = 0; d <= total; d += 2) {
        const { p } = along(path, d)
        if (ground.free(p[0], -p[1], 0.4) && !ground.inside(p[0], -p[1])) run.push(p)
        else end()
      }
      end()
    }
  }

  /** 플레이어 둘레의 길 위에 다시 세웁니다. */
  private seat(w: Walker, eye: Vector3, from: number, to: number) {
    for (let i = 0; i < 60; i++) {
      const k = Math.floor(this.rnd() * this.lines.length)
      const line = this.lines[k]
      const s = this.rnd() * line.length
      const { p } = along(line.points, s)
      const d = Math.hypot(p[0] - eye.x, p[1] + eye.z)
      if (d < from || d > to || this.walkers.some((other) => other !== w && Math.hypot(other.p.x - p[0], other.p.z + p[1]) < 3)) continue
      Object.assign(w, { line: k, s, dir: this.rnd() < 0.5 ? -1 : 1, side: (this.rnd() - 0.5) * 0.9, mode: 'walk', left: 8 + this.rnd() * 20, stuck: 0, calm: 0 })
      w.p.set(p[0], 0, -p[1])
      return true
    }
    return false
  }

  reset(eye: Vector3) {
    for (const w of this.walkers) if (!this.seat(w, eye, 10, 85)) w.p.set(0, -50, 0)
  }

  /** 총소리나 폭발에 놀랍니다. */
  startle(at: Vector3, range: number) {
    for (const w of this.walkers) {
      const d = Math.hypot(w.p.x - at.x, w.p.z - at.z)
      if (d > range || w.calm > 0) continue
      w.calm = 2.5
      w.away.set(w.p.x - at.x, 0, w.p.z - at.z).normalize()
      if (w.mode === 'run') w.left = Math.max(w.left, 4)
      else if (w.mode !== 'duck') {
        w.mode = 'duck'
        w.left = 0.9 + Math.random() * 1.1
      }
    }
  }

  /** 총구 앞에 사람이 있으면 그 거리 */
  hit(from: Vector3, dir: Vector3, max: number) {
    let best = Infinity
    for (const w of this.walkers) {
      const a = dir.x * dir.x + dir.z * dir.z
      const ox = from.x - w.p.x
      const oz = from.z - w.p.z
      const b = ox * dir.x + oz * dir.z
      const d = b * b - a * (ox * ox + oz * oz - 0.2)
      if (d < 0 || b > 0) continue
      const t = Math.max(0, (-b - Math.sqrt(d)) / a)
      const y = from.y + dir.y * t
      if (t < max && t < best && y > -0.1 && y < w.height + 0.12) best = t
    }
    return best
  }

  update(dt: number, eye: Vector3) {
    const goal = new Vector3()
    for (const w of this.walkers) {
      const far = Math.hypot(w.p.x - eye.x, w.p.z - eye.z)
      if (far > 105 || w.p.y < -1) {
        if (!this.seat(w, eye, 48, 95)) {
          w.object.visible = false
          continue
        }
      }
      w.object.visible = true
      w.calm -= dt
      w.left -= dt
      if (w.left <= 0) {
        if (w.mode === 'duck') {
          w.mode = 'run'
          w.left = 5 + Math.random() * 3
          // 소리 난 곳에서 멀어지는 쪽으로 돌아섭니다.
          const { dir } = along(this.lines[w.line].points, w.s)
          w.dir = dir[0] * w.away.x - dir[1] * w.away.z >= 0 ? 1 : -1
        } else if (w.mode === 'walk') {
          w.mode = Math.random() < 0.35 ? 'stand' : 'walk'
          w.left = w.mode === 'stand' ? 2.5 + Math.random() * 4 : 8 + Math.random() * 20
        } else {
          w.mode = 'walk'
          w.left = 8 + Math.random() * 20
        }
      }
      const pace = w.mode === 'run' ? 3.9 * (w.pace / 1.4) : w.mode === 'walk' ? w.pace : 0
      let speed = 0
      if (pace) {
        const line = this.lines[w.line]
        w.s += w.dir * pace * dt
        if (w.s < 0 || w.s > line.length) this.turn(w)
        const { p, dir } = along(this.lines[w.line].points, Math.max(0, Math.min(this.lines[w.line].length, w.s + w.dir * 1.2)))
        goal.set(p[0] - dir[1] * w.side - w.p.x, 0, -(p[1] + dir[0] * w.side) - w.p.z)
        const d = goal.length()
        if (d > 0.05) {
          goal.divideScalar(d)
          // 사람과 플레이어를 비켜 갑니다.
          for (const other of [eye, ...this.walkers.map((o) => o.p)]) {
            if (other === w.p) continue
            const ox = w.p.x - other.x
            const oz = w.p.z - other.z
            const gap = Math.hypot(ox, oz)
            if (gap > 1.5 || gap < 0.01) continue
            const push = (1.5 - gap) * 1.1
            goal.x += (ox / gap) * push - goal.z * push * 0.6
            goal.z += (oz / gap) * push + goal.x * push * 0.6
          }
          goal.normalize()
          const before = [w.p.x, w.p.z]
          this.world.ground.move(w.p, goal.x * pace * dt * (d > 2.2 ? 1.25 : 1), goal.z * pace * dt * (d > 2.2 ? 1.25 : 1), 0.3)
          const moved = Math.hypot(w.p.x - before[0], w.p.z - before[1])
          speed = dt ? moved / dt : 0
          if (speed < pace * 0.35 || d > 4) w.stuck += dt
          else w.stuck = Math.max(0, w.stuck - dt)
          if (w.stuck > 1.6) {
            w.stuck = 0
            w.dir *= -1
            w.s += w.dir * 2
            if (d > 6) w.p.y = -50
          }
          const want = Math.atan2(-goal.x, -goal.z)
          const gap = Math.atan2(Math.sin(want - w.yaw), Math.cos(want - w.yaw))
          w.yaw += gap * (1 - Math.exp(-7 * dt))
        }
      }
      if (w.p.y > -1) w.pose(dt, speed)
    }
  }

  /** 길 끝에서 가까운 다른 길로 옮겨 가거나 돌아섭니다. */
  private turn(w: Walker) {
    const line = this.lines[w.line]
    const end = along(line.points, w.s < 0 ? 0 : line.length).p
    const next: { k: number; s: number; dir: number }[] = []
    this.lines.forEach((other, k) => {
      if (k === w.line) return
      const first = other.points[0]
      const last = other.points[other.points.length - 1]
      if (Math.hypot(first[0] - end[0], first[1] - end[1]) < 6) next.push({ k, s: 0, dir: 1 })
      if (Math.hypot(last[0] - end[0], last[1] - end[1]) < 6) next.push({ k, s: other.length, dir: -1 })
    })
    const pick = next[Math.floor(Math.random() * next.length)]
    if (pick) [w.line, w.s, w.dir] = [pick.k, pick.s, pick.dir]
    else {
      w.s = Math.max(0, Math.min(line.length, w.s))
      w.dir *= -1
    }
  }

  dispose() {
    for (const w of this.walkers) w.object.traverse((node) => (node as { skeleton?: { dispose: () => void } }).skeleton?.dispose())
  }
}
