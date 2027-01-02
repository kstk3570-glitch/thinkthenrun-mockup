import { Color, Group, Mesh, MeshStandardMaterial, SphereGeometry, Vector3, type Object3D } from 'three'
import type { Assets } from './assets'
import type { Effects } from './effects'
import { dress, patch } from './shading'
import type { Sound } from './audio'
import type { World } from './world'

export type Kind = 'bot' | 'drone' | 'plow'
type Ball = { x: number; y: number; z: number; r: number; critical?: boolean }

const SPEC: Record<Kind, { hp: number; score: number; damage: number; speed: number; balls: Ball[] }> = {
  bot: { hp: 72, score: 100, damage: 9, speed: 3.1, balls: [{ x: 0, y: 1.25, z: 0, r: 0.27, critical: true }, { x: 0, y: 0.7, z: 0, r: 0.46 }, { x: 0, y: 0.35, z: -0.35, r: 0.5 }] },
  drone: { hp: 34, score: 120, damage: 6, speed: 5, balls: [{ x: 0, y: -0.04, z: 0, r: 0.42 }, { x: 0, y: -0.1, z: -0.22, r: 0.16, critical: true }] },
  plow: {
    hp: 1150, score: 1500, damage: 8, speed: 4.5,
    balls: [
      { x: 0.75, y: 3.15, z: -1.9, r: 0.36, critical: true }, { x: -0.75, y: 3.15, z: -1.9, r: 0.36, critical: true }, { x: 0, y: 1.75, z: 3.7, r: 0.62, critical: true },
      { x: 0, y: 1.7, z: -2, r: 1.35 }, { x: 0, y: 1.9, z: 0, r: 1.35 }, { x: 0, y: 1.9, z: 2, r: 1.35 }, { x: 0, y: 3.4, z: -0.3, r: 0.5 }, { x: 0, y: 0.7, z: -3.6, r: 1 }, { x: 1.2, y: 0.7, z: -3.5, r: 0.6 }, { x: -1.2, y: 0.7, z: -3.5, r: 0.6 }
    ]
  }
}

type Shot = { mesh: Mesh; v: Vector3; life: number; damage: number }

export class Enemy {
  readonly root: Object3D
  readonly p = new Vector3()
  hp: number
  alive = true
  awake = false
  private yaw = 0
  private head: Object3D | undefined
  private rotors: Object3D[] = []
  private eye: MeshStandardMaterial[] = []
  private reload = 1 + Math.random() * 1.5
  private burst = 0
  private windup = 0
  private side = Math.random() < 0.5 ? -1 : 1
  private think = Math.random() * 0.4
  private sees = false
  private flash = 0
  private charge = 0
  private phase = 2.5
  private aim = new Vector3()
  private push = new Vector3()
  private bob = Math.random() * 9
  private spawned = false
  readonly max: number

  constructor(readonly kind: Kind, x: number, n: number, model: Object3D, private host: Squad) {
    this.root = model.clone()
    this.hp = this.max = SPEC[kind].hp
    this.p.set(x, kind === 'drone' ? 5 : 0, -n)
    this.root.position.copy(this.p)
    this.yaw = Math.random() * 6
    this.head = this.root.getObjectByName(kind === 'plow' ? 'turret' : 'head')
    this.root.traverse((node) => {
      if (node.name.startsWith('rotor')) this.rotors.push(node)
      // 눈빛은 로봇마다 따로 밝아집니다.
      if (node instanceof Mesh && (node.material as MeshStandardMaterial).name === 'boteye') {
        const own = (node.material as MeshStandardMaterial).clone()
        patch(own, { heat: 1 })
        node.material = own
        this.eye.push(own)
      }
    })
  }

  get score() {
    return SPEC[this.kind].score
  }

  get center() {
    return new Vector3(this.p.x, this.p.y + (this.kind === 'bot' ? 0.85 : this.kind === 'plow' ? 1.9 : 0), this.p.z)
  }

  /** 총알이 맞은 거리와 급소 여부 */
  hit(from: Vector3, dir: Vector3, max: number): { t: number; critical: boolean } | null {
    let best: { t: number; critical: boolean } | null = null
    const c = Math.cos(this.yaw)
    const s = Math.sin(this.yaw)
    for (const ball of SPEC[this.kind].balls) {
      const ox = this.p.x + ball.x * c + ball.z * s - from.x
      const oy = this.p.y + ball.y - from.y
      const oz = this.p.z - ball.x * s + ball.z * c - from.z
      const t = ox * dir.x + oy * dir.y + oz * dir.z
      if (t < 0 || t > max) continue
      const miss = ox * ox + oy * oy + oz * oz - t * t
      if (miss > ball.r * ball.r) continue
      const enter = t - Math.sqrt(ball.r * ball.r - miss)
      // 급소는 몸통보다 조금 뒤에 있어도 맞은 것으로 봅니다.
      if (!best || enter - (ball.critical ? 0.5 : 0) < best.t - (best.critical ? 0.5 : 0)) best = { t: enter, critical: !!ball.critical }
    }
    return best
  }

  damage(amount: number, dir: Vector3) {
    this.hp -= amount
    this.flash = 1
    this.awake = true
    if (this.kind !== 'plow') this.push.addScaledVector(dir, 1.1)
    if (this.hp <= 0 && this.alive) {
      this.alive = false
      this.root.removeFromParent()
      this.eye.forEach((material) => material.dispose())
      return true
    }
    return false
  }

  update(dt: number, player: Vector3, flow: (x: number, z: number, out: Vector3) => Vector3 | null, mates: Enemy[]) {
    const { world, sound, effects } = this.host
    const spec = SPEC[this.kind]
    const to = new Vector3().subVectors(player, this.p).setY(0)
    const d = to.length()
    to.normalize()
    this.think -= dt
    if (this.think <= 0) {
      this.think = 0.35 + Math.random() * 0.2
      const eye = this.center.setY(this.p.y + (this.kind === 'bot' ? 1.25 : this.kind === 'plow' ? 3.4 : 0))
      this.sees = d < 62 && world.ground.sees(eye, player)
      if (!this.awake && ((this.sees && d < 34) || d < 12)) {
        this.awake = true
        sound.alert(Math.max(0.15, 1 - d / 45))
      }
      if (Math.random() < 0.12) this.side = -this.side
    }
    this.flash = Math.max(0, this.flash - dt * 7)
    this.bob += dt
    const move = new Vector3()
    let face = Math.atan2(-to.x, -to.z)

    if (this.kind === 'plow') this.drive(dt, player, to, d, move)
    else if (this.awake) {
      const keep = this.kind === 'bot' ? 11 : 13
      if (!this.sees || d > keep + 7) {
        const way = this.kind === 'drone' ? to : flow(this.p.x, this.p.z, new Vector3()) ?? to
        move.copy(way)
        if (this.kind === 'bot' && !this.sees) face = Math.atan2(-way.x, -way.z)
      } else {
        move.set(-to.z * this.side, 0, to.x * this.side).multiplyScalar(this.kind === 'bot' ? 0.45 : 0.8)
        if (d < keep - 3) move.addScaledVector(to, -0.7)
      }
      for (const mate of mates) {
        if (mate === this || mate.kind === 'plow') continue
        const gap = Math.hypot(mate.p.x - this.p.x, mate.p.z - this.p.z)
        if (gap < 2.2 && gap > 0.01) move.add(new Vector3((this.p.x - mate.p.x) / gap, 0, (this.p.z - mate.p.z) / gap).multiplyScalar(0.9))
      }
      if (this.windup > 0) move.multiplyScalar(0.25)
      if (move.lengthSq() > 1) move.normalize()
      move.multiplyScalar(spec.speed * dt)
      move.addScaledVector(this.push, dt)
      this.push.multiplyScalar(Math.max(0, 1 - 6 * dt))
      if (this.kind === 'bot') world.ground.move(this.p, move.x, move.z, 0.55)
      else {
        this.p.x += move.x
        this.p.z += move.z
      }
      this.attack(dt, player, d)
    }
    if (this.kind === 'drone') {
      const high = this.awake ? 3.6 + Math.sin(this.bob * 1.3) * 0.7 : 5
      this.p.y += (high + Math.sin(this.bob * 2.7) * 0.15 - this.p.y) * Math.min(1, dt * 1.6)
      this.rotors.forEach((rotor, i) => (rotor.rotation.y += dt * (i % 2 ? 42 : -42)))
      this.root.rotation.z = -move.x * 2.5
      this.root.rotation.x = 0.1
    }
    if (this.kind !== 'plow') {
      let turn = ((face - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      if (turn < -Math.PI) turn += Math.PI * 2
      if (this.awake) this.yaw += turn * Math.min(1, dt * (this.kind === 'bot' ? 3.2 : 5))
      if (this.head) this.head.rotation.y = this.awake ? Math.max(-1.3, Math.min(1.3, turn)) * 0.8 : Math.sin(this.bob * 0.7) * 0.8
    }
    this.root.position.copy(this.p)
    if (this.kind === 'bot') this.root.position.y = Math.abs(Math.sin(this.bob * 11)) * 0.012 * (move.lengthSq() > 1e-5 ? 1 : 0)
    this.root.rotation.y = this.yaw
    const glow = 5 + this.flash * 14 + (this.windup > 0 ? 16 : 0) + (this.awake ? 2 : -2)
    for (const material of this.eye) material.emissiveIntensity = glow
    if (this.kind === 'plow' && this.hp < this.max * 0.5 && Math.random() < dt * 9) effects.smoke(new Vector3(this.p.x, 3.2, this.p.z), 1)
  }

  private attack(dt: number, player: Vector3, d: number) {
    const { sound } = this.host
    if (this.windup > 0) {
      this.windup -= dt
      if (this.windup > 0) return
      this.burst = this.kind === 'bot' ? 2 : 3
      this.reload = 0
    }
    this.reload -= dt
    if (this.reload > 0) return
    if (this.burst > 0) {
      const from = this.center.setY(this.p.y + (this.kind === 'bot' ? 1.25 : -0.15))
      from.addScaledVector(new Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)), 0.5)
      this.host.fire(from, player, SPEC[this.kind].damage, this.kind === 'bot' ? 21 : 24, 0.05)
      sound.throw(Math.max(0.1, 1 - d / 40))
      this.burst--
      this.reload = this.burst ? 0.22 : 1.7 + Math.random() * 1.5
      return
    }
    if (this.sees && d < 36 && this.host.mayAttack()) this.windup = 0.5
    else this.reload = 0.3
  }

  /** 제설차: 천천히 돌며 눈을 쏘다가, 경적을 울리고 곧장 돌진합니다. */
  private drive(dt: number, player: Vector3, to: Vector3, d: number, move: Vector3) {
    const { world, sound, effects } = this.host
    if (!this.awake) return
    const forward = new Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw))
    const steer = (target: Vector3, rate: number) => {
      const want = Math.atan2(-target.x, -target.z)
      let turn = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      if (turn < -Math.PI) turn += Math.PI * 2
      this.yaw += Math.max(-rate * dt, Math.min(rate * dt, turn))
      return Math.abs(turn)
    }
    this.phase -= dt
    let speed = SPEC.plow.speed
    if (this.charge > 0) {
      this.charge -= dt
      if (this.charge > 2.3) {
        // 돌진 예고
        speed = 0
        steer(to, 1.6)
        this.windup = 1
      } else {
        this.windup = 0
        speed = 15
        steer(to, 0.28)
        if (Math.random() < dt * 40) effects.snow(new Vector3(this.p.x, 0.4, this.p.z).addScaledVector(forward, 4), 2, 5)
      }
      if (this.charge <= 0) this.phase = 4.5 + Math.random() * 2
    } else {
      const around = new Vector3(-to.z * this.side, 0, to.x * this.side).addScaledVector(to, d > 24 ? 1.2 : d < 13 ? -0.9 : 0)
      steer(around, 0.9)
      this.reload -= dt
      if (this.reload <= 0 && this.sees) {
        const from = new Vector3(this.p.x, 3.5, this.p.z).addScaledVector(to, 1.6)
        for (let i = -2; i <= 2; i++) this.host.fire(from, player.clone().add(new Vector3(-to.z * i * 1.7, 0, to.x * i * 1.7)), SPEC.plow.damage, 19, 0.03, 1.7)
        sound.throw(1)
        this.reload = 1.9
      }
      if (this.phase <= 0) {
        this.charge = 3.4
        sound.horn()
      }
      if (!this.spawned && this.hp < this.max * 0.55) {
        this.spawned = true
        for (const s of [-1, 1]) this.host.spawn('drone', this.p.x + s * 5, -this.p.z + 3, true)
      }
    }
    const before = this.p.clone()
    move.copy(forward).multiplyScalar(speed * dt)
    world.ground.move(this.p, move.x, move.z, 1.7)
    if (speed > 0 && before.distanceTo(this.p) < speed * dt * 0.35) {
      // 벽에 막히면 돌진을 멈추고 방향을 바꿉니다.
      if (speed > 10) {
        effects.snow(new Vector3(this.p.x, 0.8, this.p.z).addScaledVector(forward, 3.6), 24, 9)
        sound.explode(0.35)
      }
      this.charge = 0
      this.side = -this.side
      this.yaw += this.side * dt * 2.5
    }
    if (this.head) {
      this.head.rotation.y = Math.atan2(-to.x, -to.z) - this.yaw
    }
    const reach = new Vector3().subVectors(player, this.p).setY(0)
    const ahead = reach.dot(forward)
    const aside = Math.abs(reach.x * forward.z - reach.z * forward.x)
    if (ahead > -3.8 && ahead < 4.6 && aside < 2) this.host.ram(speed > 10 ? 34 : 12, forward)
    this.aim.copy(to)
  }
}

/** 적 전체와 눈덩이를 맡습니다. */
export class Squad {
  enemies: Enemy[] = []
  private shots: Shot[] = []
  private idle: Mesh[] = []
  private ball = new SphereGeometry(0.13, 10, 8)
  private snow = patch(new MeshStandardMaterial({ color: '#dfe8ff', roughness: 0.9, emissive: new Color('#8fa8e0'), emissiveIntensity: 0.55 }), { heat: 0 })
  private flow: ((x: number, z: number, out: Vector3) => Vector3 | null) | null = null
  private flowWait = 0
  private group = new Group()
  private lastAttack = 0
  private time = 0
  private ramWait = 0
  onHurt: (damage: number, from: Vector3) => void = () => {}
  onRam: (damage: number, dir: Vector3) => void = () => {}

  constructor(private assets: Assets, readonly world: World, readonly effects: Effects, readonly sound: Sound) {
    for (const name of ['bot', 'drone', 'plow'] as const) dress(assets.models[name], { snow: name === 'plow' ? 0.5 : 0, heat: 1 })
    world.scene.add(this.group)
  }

  spawn(kind: Kind, x: number, n: number, awake = false) {
    // 나무나 벽 안에서 나타나지 않게 빈자리를 찾습니다.
    for (let i = 0; kind !== 'drone' && i < 60 && !this.world.ground.free(x, -n, kind === 'plow' ? 2 : 0.8); i++) {
      x += Math.cos(i * 2.4) * 0.35 * Math.sqrt(i + 1)
      n += Math.sin(i * 2.4) * 0.35 * Math.sqrt(i + 1)
    }
    const enemy = new Enemy(kind, x, n, this.assets.models[kind], this)
    enemy.awake = awake
    this.enemies.push(enemy)
    this.group.add(enemy.root)
    return enemy
  }

  /** 여럿이 한꺼번에 쏘지 않게 순서를 나눕니다. */
  mayAttack() {
    if (this.time - this.lastAttack < 0.45) return false
    this.lastAttack = this.time
    return true
  }

  fire(from: Vector3, target: Vector3, damage: number, speed: number, spread: number, scale = 1) {
    const mesh = this.idle.pop() ?? new Mesh(this.ball, this.snow)
    const dir = target.clone().sub(from)
    const time = dir.length() / speed
    dir.normalize().add(new Vector3((Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread)).multiplyScalar(speed)
    dir.y += 2.2 * time
    mesh.position.copy(from)
    mesh.scale.setScalar(scale)
    this.group.add(mesh)
    this.shots.push({ mesh, v: dir, life: 4, damage })
  }

  ram(damage: number, dir: Vector3) {
    if (this.ramWait > 0) return
    this.ramWait = 1.2
    this.onRam(damage, dir)
  }

  kill(enemy: Enemy) {
    this.enemies = this.enemies.filter((e) => e !== enemy)
    const c = enemy.center
    if (enemy.kind === 'plow') for (let i = -1; i <= 1; i++) this.effects.explosion(c.clone().add(new Vector3(i * 1.8, i * 0.4, i)), 1.7)
    else this.effects.explosion(c, enemy.kind === 'bot' ? 0.55 : 0.4)
  }

  update(dt: number, player: Vector3, vulnerable: boolean) {
    this.time += dt
    this.ramWait -= dt
    this.flowWait -= dt
    if (this.flowWait <= 0 && this.enemies.some((e) => e.awake && e.kind === 'bot')) {
      this.flow = this.world.ground.field(player)
      this.flowWait = 0.6
    }
    const flow = this.flow ?? (() => null)
    for (const enemy of [...this.enemies]) enemy.update(dt, player, flow, this.enemies)
    this.shots = this.shots.filter((shot) => {
      shot.life -= dt
      shot.v.y -= 4.4 * dt
      const before = shot.mesh.position.clone()
      shot.mesh.position.addScaledVector(shot.v, dt)
      const p = shot.mesh.position
      let done = shot.life <= 0
      // 이번 프레임에 지나온 길에서 몸에 가장 가까운 점으로 맞았는지 봅니다.
      const path = p.clone().sub(before)
      const t = Math.max(0, Math.min(1, player.clone().sub(before).dot(path) / Math.max(1e-6, path.lengthSq())))
      const near = before.addScaledVector(path, t)
      if (vulnerable && Math.hypot(near.x - player.x, near.z - player.z) < 0.42 && near.y > player.y - 1.65 && near.y < player.y + 0.25) {
        this.onHurt(shot.damage, shot.v)
        done = true
      } else if (p.y < 0.05 || (!this.world.ground.pond(p.x, p.z) && this.world.ground.wall(p.x, p.z)) || !this.world.ground.sees(p.clone().addScaledVector(shot.v, -0.03), p.clone().addScaledVector(shot.v, 0.01))) {
        this.sound.splat(Math.max(0, 0.6 - p.distanceTo(player) / 30))
        done = true
      }
      if (done) {
        this.effects.snow(p, 7)
        shot.mesh.removeFromParent()
        this.idle.push(shot.mesh)
      }
      return !done
    })
  }

  /** 멀리 지나친 로봇만 치웁니다. */
  leave(from: Vector3, range: number) {
    this.enemies = this.enemies.filter((enemy) => {
      if (enemy.p.distanceTo(from) < range) return true
      enemy.root.removeFromParent()
      return false
    })
  }

  clear() {
    for (const enemy of this.enemies) enemy.root.removeFromParent()
    for (const shot of this.shots) {
      shot.mesh.removeFromParent()
      this.idle.push(shot.mesh)
    }
    this.enemies = []
    this.shots = []
    this.flow = null
  }

  dispose() {
    this.clear()
    this.ball.dispose()
    this.snow.dispose()
  }
}
