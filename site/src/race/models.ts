import { Color, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, type BufferGeometry, type Material, type Object3D } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { Car } from './car'
import { shared } from './sky'

/** 모델을 다시 만들면 숫자를 올린다. 예전 파일이 저장소에 남아 있을 수 있기 때문이다. */
const VERSION = 1
const NAMES = ['pebble', 'breeze', 'gull', 'boulder', 'cloud', 'swallow', 'bolt', 'sedan', 'van']
export type Model = { body: Object3D; wheel: Object3D; wheels: [number, number, number, number]; size: [number, number] }

export async function loadModels(onProgress: (ratio: number) => void) {
  const loader = new GLTFLoader()
  let done = 0
  const models: Record<string, Model> = {}
  await Promise.all(
    NAMES.map(async (name) => {
      const { scene } = await loader.loadAsync(`${import.meta.env.BASE_URL}race/${name}.glb?v=${VERSION}`)
      const body = scene.getObjectByName(name)!
      const wheel = scene.getObjectByName(`${name}_wheel`)!
      models[name] = { body, wheel, wheels: body.userData.wheels, size: body.userData.size }
      onProgress(++done / NAMES.length)
    })
  )
  return models
}

/** 재질 이름은 cars.py의 mat()과 같다. */
const common: Record<string, Material> = {}
const material = (name: string) =>
  (common[name] ??= (() => {
    const make = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) => new MeshStandardMaterial({ vertexColors: true, ...o })
    if (name === 'glass') return make({ color: '#0b1016', roughness: 0.06, metalness: 0.4, envMapIntensity: 2 })
    if (name === 'chrome') return make({ color: '#dfe3e8', roughness: 0.16, metalness: 1, envMapIntensity: 1.6 })
    if (name === 'rim') return make({ color: '#c4c8d0', roughness: 0.3, metalness: 0.85, envMapIntensity: 1.5 })
    if (name === 'tire') return make({ color: '#1b1b1e', roughness: 0.9 })
    if (name === 'lamp') {
      const m = make({ color: '#f4f2ea', roughness: 0.2, emissive: '#fff0c8' })
      m.onBeforeCompile = (s) => {
        s.uniforms.uNight = shared.uNight
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= .25 + uNight * 2.6;')
      }
      return m
    }
    if (name === 'neon') return make({ color: '#7ae8ff', emissive: '#4fdcff', emissiveIntensity: 1.6 })
    if (name === 'stripe') return make({ color: '#f2a04a', roughness: 0.4 })
    if (name === 'accent') return make({ color: '#f2f1ec', roughness: 0.4 })
    return make({ color: '#17181c', roughness: 0.6 })
  })())

export class CarView {
  readonly group = new Group()
  private body = new Group()
  private wheels: { spin: Object3D; steer: Group; front: boolean; left: boolean }[] = []
  private paint = new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5 })
  private tail = new MeshStandardMaterial({ color: '#7a0d10', emissive: '#ff1d12', roughness: 0.3 })
  readonly length: number
  readonly tires: [number, number, number, number]

  constructor(model: Model, color: string) {
    this.length = model.size[1]
    this.tires = model.wheels
    this.paint.color = new Color(color)
    this.group.rotation.order = 'YXZ'
    const dress = (source: Object3D) => {
      const o = source.clone(true)
      o.traverse((c) => {
        const m = c as Mesh<BufferGeometry, Material>
        if (!m.isMesh) return
        m.castShadow = m.receiveShadow = true
        const name = m.material.name.split('.')[0]
        m.material = name === 'paint' ? this.paint : name === 'tail' ? this.tail : material(name)
      })
      return o
    }
    this.body.add(dress(model.body))
    this.group.add(this.body)
    const [track, front, rear, r] = model.wheels
    for (const [x, z] of [[-track, -front], [track, -front], [-track, -rear], [track, -rear]]) {
      const steer = new Group()
      steer.position.set(x, r, z)
      const spin = new Group()
      const w = dress(model.wheel)
      w.position.set(0, 0, 0)
      if (x < 0) w.rotation.y = Math.PI
      spin.add(w)
      steer.add(spin)
      this.group.add(steer)
      this.wheels.push({ spin, steer, front: z < 0, left: x < 0 })
    }
  }
  setColor(color: string) {
    this.paint.color.set(color)
  }
  update(c: Car) {
    this.group.position.set(c.x, c.y, c.z)
    this.group.rotation.set(c.pitch, c.turn, c.roll)
    this.body.rotation.set(c.dive, 0, c.lean)
    this.tail.emissiveIntensity = c.braking ? 3.4 : 0.3 + shared.uNight.value * 0.9
    for (const w of this.wheels) {
      if (w.front) w.steer.rotation.y = -c.steer * 0.5
      w.spin.rotation.x = -c.roll4
    }
  }
}
