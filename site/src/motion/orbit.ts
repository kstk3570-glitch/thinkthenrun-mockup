import {
  CatmullRomCurve3,
  Color,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  PlaneGeometry,
  ShadowMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type Material
} from 'three'
import { createStage, type BuildMotion } from './stage'

/** 구슬이 8자 궤도에서 머물다가 길게 늘어나며 달리는 모션 */
const build: BuildMotion = (canvas, { lite }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 28,
    near: 1,
    far: 400,
    sun: 3,
    environment: 0.7,
    shadow: { x: 42, y: 30, near: 1, far: 160, radius: 5 }
  })
  const { scene, camera, sun } = stage
  scene.background = new Color('#F2308B')
  sun.position.set(-16, 34, 40)
  camera.position.set(0, 0, 56)
  camera.lookAt(0, 0, 0)

  const points = Array.from({ length: 120 }, (_, k) => {
    const a = (k / 120) * Math.PI * 2
    return new Vector3(Math.sin(a) * 15, Math.sin(a * 2) * 6.6, Math.cos(a) * 3.4)
  })
  const path = new CatmullRomCurve3(points, true)

  const group = new Group()
  scene.add(group)
  const glossy = (color: string, roughness: number) =>
    new MeshPhysicalMaterial({ color, roughness, clearcoat: 1, clearcoatRoughness: 0.12 })
  const owned: (BufferGeometry | Material)[] = []
  const add = (geometry: BufferGeometry, material: Material) => {
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    group.add(mesh)
    owned.push(geometry, material)
    return mesh
  }

  add(new TubeGeometry(path, lite ? 240 : 400, 0.95, lite ? 16 : 24, true), glossy('#1B1D26', 0.3))
  const white = glossy('#FFFFFF', 0.18)
  const beads = [2.9, 2.2, 1.8, 1.5, 1.3, 1.15].map((size) =>
    add(new SphereGeometry(size, lite ? 32 : 48, lite ? 20 : 32), white)
  )

  const wall = new Mesh(new PlaneGeometry(300, 200), new ShadowMaterial({ opacity: 0.26 }))
  wall.position.z = -8
  wall.receiveShadow = true
  scene.add(wall)
  owned.push(wall.geometry, wall.material)

  return {
    draw: (t) => {
      beads.forEach((bead, k) => {
        const a = t / 5.5 - k * 0.03
        const at = (((a - 0.155 * Math.sin(a * Math.PI * 2)) % 1) + 1) % 1
        bead.position.copy(path.getPointAt(at))
      })
      group.rotation.set(-0.3 + Math.sin(t * 0.45) * 0.14, Math.sin(t * 0.36) * 0.34, 0)
      stage.render()
    },
    resize: stage.resize,
    lighten: stage.lighten,
    dispose: () => {
      owned.forEach((item) => item.dispose())
      stage.dispose()
    }
  }
}

export default build
