import { Group, Vector3, type Bone, type Material, type Mesh, type Object3D, type SkinnedMesh } from 'three'

const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const TAU = Math.PI * 2
const TAIL = ['tail1', 'tail2', 'tail3', 'tail4', 'tail5']
const FLAPS: [string, number, number][] = [['flap1', 0.55, 0], ['flap2', 0.8, 1.3], ['flap3', 0.6, 2.4]]

export type Flight = { time: number; speed: number; rise: number; bank: number; push: number; boost: boolean; aim: { yaw: number; pitch: number; breath: number }; fall?: number }

/** 여행자가 타는 큰 날개 생물 나래. 정해진 동작을 되풀이하지 않고 비행 상태와 바람에 맞춰 뼈를 움직인다. */
export class Steed {
  readonly group = new Group()
  /** 날개를 내려치는 순간에 부른다. 0~1 세기 */
  onBeat: (power: number) => void = () => {}

  private bones: Record<string, Bone> = {}
  private rest: Record<string, number> = {}
  private rider = new Group()
  private phase = 0
  private effort = 0.6
  private gust = 0
  private follow = TAIL.map(() => ({ yaw: 0, pitch: 0 }))

  constructor(
    private models: Record<string, Mesh>,
    material: Material
  ) {
    const rig = models.steed.parent as Object3D
    // Blender의 뼈 축(앞이 +Y)을 화면의 축(앞이 -Z)으로 바로 세워, 회전값을 그대로 쓸 수 있게 한다.
    const { skeleton } = models.steed as SkinnedMesh
    rig.updateMatrixWorld(true)
    const at = new Map(skeleton.bones.map((bone) => [bone as Object3D, bone.getWorldPosition(new Vector3())]))
    for (const bone of skeleton.bones) {
      const from = at.get(bone.parent!)
      bone.quaternion.identity()
      bone.position.copy(at.get(bone)!)
      if (from) bone.position.sub(from)
      this.bones[bone.name] = bone
      this.rest[bone.name] = bone.position.y
    }
    rig.updateMatrixWorld(true)
    skeleton.calculateInverses()
    for (const name of ['body', 'legL', 'legR', 'scarf']) this.rider.add(models[name])
    for (const name of ['steed', 'body', 'legL', 'legR', 'scarf']) {
      models[name].material = material
      models[name].castShadow = true
    }
    // 날갯짓으로 처음 크기를 벗어나므로 화면 밖 판정에서 뺀다.
    models.steed.frustumCulled = false
    const { chest } = this.bones
    this.rider.position.set(0, 0.5 - chest.position.y, -chest.position.z)
    this.rider.position.z -= 0.02
    chest.add(this.rider)
    this.group.add(rig)
    this.group.scale.setScalar(1.15)
  }

  /** 불이 나오는 입 안쪽의 화면 좌표 */
  mouth(out: Vector3) {
    this.bones.head.updateWorldMatrix(true, false)
    return this.bones.head.localToWorld(out.set(0, -0.28, -1.5))
  }

  update(dt: number, { time: t, speed, rise, bank, push, boost, aim, fall = 0 }: Flight) {
    const { bones, models } = this
    const fast = clamp(speed / 260, 0, 1)
    // 바람: 주기가 다른 물결을 겹쳐 되풀이가 눈에 띄지 않게 한다.
    const wind = (k: number) => Math.sin(t * 0.83 + k * 1.7) * 0.5 + Math.sin(t * 1.91 + k * 2.9) * 0.3 + Math.sin(t * 3.37 + k * 4.3) * 0.2
    const rough = 0.55 + 0.45 * Math.sin(t * 0.37) * Math.sin(t * 0.23 + 1)
    this.gust = wind(0) * rough

    // 오르거나 속도를 낼 때 힘껏 젓고, 내려갈 때는 날개를 펴고 미끄러진다. 순항 중에는 몇 번 젓고 쉰다.
    const burst = clamp(Math.sin(t * 0.62) * 1.6 + 0.55, 0, 1)
    const want = rise > 0 ? 1 : boost ? 0.95 : rise < 0 ? 0.04 : push < 0 ? 0.85 : 0.14 + burst * (0.5 + 0.2 * Math.max(0, push))
    this.effort += (want - this.effort) * damp(want > this.effort ? 2.6 : 1.5, dt)
    const e = this.effort
    const before = this.phase
    this.phase = (this.phase + dt * (3.1 + e * 2.9)) % TAU
    const ph = this.phase
    if (before < Math.PI / 2 && ph >= Math.PI / 2 && e > 0.25) this.onBeat(e)

    // 어깨에서 끝으로 물결이 번지듯 늦게 따라온다. 올릴 때는 손목을 접는다.
    const amp = 0.05 + e * 0.5
    const up = Math.max(0, -Math.sin(ph)) * e
    for (const [side, s] of [['L', -1], ['R', 1]] as const) {
      const g = wind(s * 3 + 5) * rough
      const inner = Math.max(0, bank * s) // 도는 쪽 날개는 조금 접는다.
      const set = (name: string, lift: number, sweep: number, twist: number) => bones[name + side].rotation.set(twist, -s * sweep, s * lift)
      set('arm', 0.13 + amp * Math.cos(ph) + g * 0.05 - bank * s * 0.06, 0.06 * fast + inner * 0.06, 0.16 * e * Math.sin(ph) + g * 0.03)
      set('fore', -0.04 + amp * 0.5 * Math.cos(ph - 0.75) - up * 0.16 + g * 0.05, up * 0.12 + inner * 0.05, 0.1 * e * Math.sin(ph - 0.6))
      set('hand', -0.1 + amp * 0.62 * Math.cos(ph - 1.35) - up * 0.18 + wind(s * 3 + 6.1) * rough * 0.07, up * 0.3 + fast * 0.16 + inner * 0.14, 0.14 * e * Math.sin(ph - 1.1))
      set('tip', -0.03 + amp * 0.72 * Math.cos(ph - 1.95) + wind(s * 3 + 7.3) * rough * 0.1 + Math.sin(t * 8.3 + s) * 0.025 * (0.4 + fast), up * 0.16 + fast * 0.08, 0)
      // 날개막 뒷자락은 공기를 받아 반대로 밀리고, 빠를수록 잘게 떤다.
      FLAPS.forEach(([name, size, lag]) => {
        bones[name + side].position.y = this.rest[name + side] + size * (0.16 + amp * 0.85 * Math.sin(ph - 0.35 - lag * 0.3) + g * 0.2 + Math.sin(t * (9 + fast * 7) - lag * 2.1 + s) * (0.05 + fast * 0.13))
      })
    }

    // 떨어질 때는 힘이 풀린 날개가 바람에 밀려 위로 접히고 퍼덕인다.
    if (fall)
      for (const [side, s] of [['L', -1], ['R', 1]] as const) {
        const shiver = (k: number) => Math.sin(t * (13 + k) + k * 2 + s) * 0.13
        ;([['arm', 0.75, 0.15], ['fore', 0.35, 0.5], ['hand', 0.3, 0.75], ['tip', 0.45, 0.4]] as const).forEach(([name, lift, sweep], k) => {
          const r = bones[name + side].rotation
          r.x += (shiver(k + 4) - r.x) * fall
          r.y += (-s * (sweep + shiver(k + 2)) - r.y) * fall
          r.z += (s * (lift + shiver(k)) - r.z) * fall
        })
      }

    // 몸은 날개를 내려칠 때 떠오르고, 목은 그 반동을 거슬러 머리를 지킨다.
    const heave = Math.sin(ph - 0.35) * e
    this.group.position.y = heave * 0.42 + this.gust * 0.22
    bones.root.rotation.set(-heave * 0.035 + wind(2) * 0.02, 0, this.gust * 0.05)
    bones.hip.rotation.set(heave * 0.07 - 0.03, 0, 0)
    // 드론을 겨누면 목을 그쪽으로 틀고, 불을 뿜는 동안 턱을 벌리고 머리를 떤다.
    const calm = 1 - aim.breath * 0.7
    const roar = aim.breath * Math.sin(t * 47) * 0.012
    bones.neck1.rotation.set(0.06 - heave * 0.07 + wind(3) * 0.03 * calm + aim.pitch * 0.2 + aim.breath * 0.1, -bank * 0.16 * calm + wind(4) * 0.04 * calm - aim.yaw * 0.26, 0)
    bones.neck2.rotation.set(0.02 + heave * 0.05 - fast * 0.07 + aim.pitch * 0.3, -bank * 0.2 * calm + wind(4.6) * 0.05 * calm - aim.yaw * 0.32, -bank * 0.06)
    bones.head.rotation.set(-0.1 + heave * 0.05 + rise * 0.08 * calm + aim.pitch * 0.5 - aim.breath * 0.06 + roar, -bank * 0.22 * calm + wind(5.4) * 0.09 * calm - aim.yaw * 0.42 + roar, -bank * 0.1 + wind(6) * 0.05)
    bones.jaw.rotation.x = -0.03 - Math.max(0, Math.sin(t * 0.41) - 0.86) * 1.9 - (boost ? 0.1 : 0) - aim.breath * 0.52 - fall * 0.45

    // 꼬리는 마디마다 앞 마디를 뒤늦게 따라간다.
    let yaw = bank * 0.3
    let pitch = -rise * 0.13 + heave * 0.08
    TAIL.forEach((name, i) => {
      const f = this.follow[i]
      f.yaw += (yaw - f.yaw) * damp(6 - i * 0.6, dt)
      f.pitch += (pitch - f.pitch) * damp(7 - i * 0.6, dt)
      yaw = f.yaw
      pitch = f.pitch
      const k = 0.35 + i * 0.22
      bones[name].rotation.set(f.pitch + Math.sin(t * 2.3 - i * 0.85) * 0.05 * k + wind(8 + i * 0.4) * 0.05 * k, f.yaw + Math.sin(t * 1.55 - i * 0.8) * 0.085 * k + wind(11 + i * 0.4) * 0.09 * k, i > 2 ? wind(14) * 0.12 : 0)
    })

    // 여행자는 안장 위에서 반동을 받고 도는 쪽으로 몸을 기울인다.
    this.rider.rotation.set(-0.1 - fast * 0.16 - heave * 0.05, 0, -bank * 0.12)
    models.legL.rotation.x = heave * 0.07
    models.legR.rotation.x = heave * 0.07
    models.scarf.rotation.set(Math.sin(t * 7.3) * 0.16 + 0.1, Math.sin(t * 5.1) * 0.24 + bank * 0.3, 0)
  }
}
