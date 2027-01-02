import { CircleGeometry, Color, DoubleSide, DynamicDrawUsage, InstancedMesh, Matrix4, MeshBasicMaterial, Quaternion, Vector3, type BufferGeometry, type Material, type Scene } from 'three'
import { shared } from './shade'

/** 프로펠러를 다는 자리: 부품에서 본 위치, 반지름, 날 수, 도는 방향, 축(y 위쪽, z 앞뒤, x 옆) */
export type Rotor = { at: [number, number, number]; r: number; blades: 2 | 3; turn: 1 | -1; axis: 'x' | 'y' | 'z' }

const MAX = 150
const AXIS = {
  y: new Quaternion(),
  z: new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2),
  x: new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -Math.PI / 2)
}
const UP = new Vector3(0, 1, 0)
const DAY = new Color('#dbe4ec')
const NIGHT = new Color('#56627a')

/** 모든 드론의 프로펠러를 세 번에 나눠 그린다: 두 날, 세 날, 도는 자리의 흐릿한 원판 */
export class Rotors {
  private sets: Record<2 | 3, InstancedMesh>
  private discs: InstancedMesh
  private blur = new MeshBasicMaterial({ transparent: true, opacity: 0.2, depthWrite: false, side: DoubleSide })
  private m = new Matrix4()
  private q = new Quaternion()
  private spin = new Quaternion()
  private p = new Vector3()
  private s = new Vector3()

  constructor(
    private scene: Scene,
    two: BufferGeometry,
    three: BufferGeometry,
    material: Material
  ) {
    this.sets = { 2: new InstancedMesh(two, material, MAX), 3: new InstancedMesh(three, material, MAX) }
    this.discs = new InstancedMesh(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), this.blur, MAX * 2)
    this.discs.renderOrder = 5
    for (const mesh of this.all) {
      mesh.frustumCulled = false
      mesh.instanceMatrix.setUsage(DynamicDrawUsage)
      mesh.count = 0
      scene.add(mesh)
    }
  }
  private get all() {
    return [this.sets[2], this.sets[3], this.discs]
  }

  clear() {
    for (const mesh of this.all) mesh.count = 0
  }

  add(part: Matrix4, rotor: Rotor, angle: number, blur: boolean) {
    const set = this.sets[rotor.blades]
    if (set.count >= MAX) return
    this.q.copy(AXIS[rotor.axis]).multiply(this.spin.setFromAxisAngle(UP, angle * rotor.turn))
    // 반지름이 커도 날 두께는 지나치게 두꺼워지지 않게 한다.
    this.m.compose(this.p.set(...rotor.at), this.q, this.s.set(rotor.r, Math.min(rotor.r, 1.8), rotor.r)).premultiply(part)
    set.setMatrixAt(set.count++, this.m)
    if (blur) this.discs.setMatrixAt(this.discs.count++, this.m)
  }

  flush() {
    this.blur.color.lerpColors(DAY, NIGHT, shared.uNight.value)
    for (const mesh of this.all) mesh.instanceMatrix.needsUpdate = true
  }

  dispose() {
    for (const mesh of this.all) {
      this.scene.remove(mesh)
      mesh.dispose()
    }
    this.discs.geometry.dispose()
    this.blur.dispose()
  }
}
