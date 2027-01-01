import {
  BoxGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  type BufferGeometry,
  type Material,
  type Object3D
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const INK = '#1B1D26'
export const PINK = '#F2308B'
export const BLUE = '#4CC3F5'
export const YELLOW = '#FFC21A'
export const WHITE = '#FFFFFF'

export const ease = (v: number) => {
  const c = Math.max(0, Math.min(1, v))
  return c * c * (3 - 2 * c)
}

/** 살짝 지나쳤다가 돌아오는 튀는 움직임 */
export const pop = (v: number) => {
  const c = Math.max(0, Math.min(1, v)) - 1
  return 1 + 2.4 * c * c * c + 1.4 * c * c
}

/** 도형을 만들면서 나중에 한꺼번에 해제할 수 있게 모아 둡니다. */
export function createKit() {
  const materials = new Map<string, MeshPhysicalMaterial>()
  const owned = new Set<BufferGeometry | Material>()

  const paint = (color: string, roughness = 0.32) => {
    const key = `${color}/${roughness}`
    let material = materials.get(key)
    if (!material) {
      material = new MeshPhysicalMaterial({ color, roughness, clearcoat: 0.8, clearcoatRoughness: 0.2 })
      materials.set(key, material)
      owned.add(material)
    }
    return material
  }

  const add = (
    parent: Object3D,
    geometry: BufferGeometry,
    material: Material | string,
    position: [number, number, number] = [0, 0, 0],
    rotation: [number, number, number] = [0, 0, 0]
  ) => {
    const mesh = new Mesh(geometry, typeof material === 'string' ? paint(material) : material)
    mesh.position.set(...position)
    mesh.rotation.set(...rotation)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    owned.add(geometry)
    if (typeof material !== 'string') owned.add(material)
    return mesh
  }

  const box = (w: number, h: number, d: number, r = 0.15) =>
    r ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)) : new BoxGeometry(w, h, d)

  return {
    add,
    box,
    paint,
    group: (parent: Object3D) => {
      const group = new Group()
      parent.add(group)
      return group
    },
    own: (item: BufferGeometry | Material) => owned.add(item),
    dispose: () => owned.forEach((item) => item.dispose())
  }
}
