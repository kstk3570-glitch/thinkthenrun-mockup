import { Mesh, Object3D, TextureLoader, type Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

// Blender에서 만든 모델입니다. 만드는 코드는 site/blender에 있습니다.
const MODELS = ['rifle', 'bot', 'drone', 'plow', 'people', 'trees', 'props', 'school', 'city', 'f4', 'f86', 'f5', 't33', 'c123', 'uh1'] as const
export type ModelName = (typeof MODELS)[number]

export type MapData = {
  x0: number
  y0: number
  size: number
  pads: [number, number, number][]
  paths: [number, number][][]
  park: [number, number][]
  /** 0.5m 칸의 막힌 곳. 줄마다 열림, 막힘, 열림 … 순서의 길이 */
  block: number[][]
}

export type Assets = { models: Record<ModelName, Object3D>; map: MapData; ground: Texture; dispose: () => void }

// PNG는 브라우저에 오래 저장되므로, 모델이나 지도를 바꾸면 이 숫자를 올립니다.
const VERSION = 1
const at = (file: string) => `${import.meta.env.BASE_URL}boramae/${file}?v=${VERSION}`

export async function loadAssets(onProgress: (ratio: number) => void): Promise<Assets> {
  const loader = new GLTFLoader()
  let done = 0
  const count = <T,>(job: Promise<T>) =>
    job.then((value) => {
      onProgress(++done / (MODELS.length + 2))
      return value
    })
  const [map, ground, ...scenes] = await Promise.all([
    count(
      fetch(at('map.json')).then((response) => {
        if (!response.ok) throw new Error(`지도를 불러오지 못했습니다 (${response.status})`)
        return response.json() as Promise<MapData>
      })
    ),
    count(new TextureLoader().loadAsync(at('ground.png'))),
    ...MODELS.map((name) => count(loader.loadAsync(at(`${name}.glb`)).then((gltf) => gltf.scene as Object3D)))
  ])
  const models = Object.fromEntries(MODELS.map((name, i) => [name, scenes[i]])) as Record<ModelName, Object3D>
  return {
    models,
    map,
    ground,
    dispose: () => {
      ground.dispose()
      for (const scene of scenes)
        scene.traverse((node) => {
          if (!(node instanceof Mesh)) return
          node.geometry.dispose()
          for (const material of [node.material].flat()) material.dispose()
        })
    }
  }
}
