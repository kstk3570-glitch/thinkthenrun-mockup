import { Mesh, Object3D, TextureLoader, type MeshStandardMaterial, type Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

// Blender에서 만든 모델입니다. 만드는 코드는 site/blender에 있습니다.
const MODELS = ['rifle', 'bot', 'drone', 'plow', 'people', 'trees', 'props', 'school', 'city', 'home', 'gates', 'street', 'folk', 'walkers', 'hazards', 'f4', 'f86', 'f5', 't33', 'c123', 'uh1'] as const
export type ModelName = (typeof MODELS)[number]

export type MapData = {
  x0: number
  y0: number
  size: number
  cells: number
  pads: [number, number, number][]
  paths: [number, number][][]
  /** [너비, 점들] */
  roads: [number, [number, number][]][]
  park: [number, number][]
  /** 가게 간판: 동쪽, 북쪽, 벽이 향하는 방향 */
  signs: [number, number, number][]
  /** 들를 곳의 입구. signs와 같은 순서 */
  stops: Record<string, [number, number, number]>
  /** 동쪽, 북쪽, 높이를 이어 적은 나무 목록 */
  trees: number[]
  /** 보라매 현대아파트의 윤곽 */
  home: [number, number][]
  /** 0.5m 칸의 막힌 곳. 줄마다 열림, 막힘, 열림 … 순서의 길이 */
  block: number[][]
}

export type Assets = { models: Record<ModelName, Object3D>; map: MapData; ground: Texture; road: Texture; dispose: () => void }

// PNG는 브라우저에 오래 저장되므로, 모델이나 지도를 바꾸면 이 숫자를 올립니다.
const VERSION = 3
const at = (file: string) => `${import.meta.env.BASE_URL}boramae/${file}?v=${VERSION}`

export async function loadAssets(onProgress: (ratio: number) => void): Promise<Assets> {
  const loader = new GLTFLoader()
  // 모델 속 그림을 <img>로 읽습니다. 기본 방식은 blob 주소를 fetch해서, 이를 막는 보안 정책 아래에서는 그림이 빠집니다.
  loader.register((parser) => {
    parser.textureLoader = new TextureLoader(parser.options.manager)
    return { name: 'plain-images' }
  })
  let done = 0
  const count = <T,>(job: Promise<T>) =>
    job.then((value) => {
      onProgress(++done / (MODELS.length + 3))
      return value
    })
  const [map, ground, road, ...scenes] = await Promise.all([
    count(
      fetch(at('map.json')).then((response) => {
        if (!response.ok) throw new Error(`지도를 불러오지 못했습니다 (${response.status})`)
        return response.json() as Promise<MapData>
      })
    ),
    count(new TextureLoader().loadAsync(at('ground.png'))),
    count(new TextureLoader().loadAsync(at('road.png'))),
    ...MODELS.map((name) => count(loader.loadAsync(at(`${name}.glb`)).then((gltf) => gltf.scene as Object3D)))
  ])
  const models = Object.fromEntries(MODELS.map((name, i) => [name, scenes[i]])) as Record<ModelName, Object3D>
  return {
    models,
    map,
    ground,
    road,
    dispose: () => {
      road.dispose()
      ground.dispose()
      for (const scene of scenes)
        scene.traverse((node) => {
          if (!(node instanceof Mesh)) return
          node.geometry.dispose()
          for (const material of [node.material].flat() as MeshStandardMaterial[]) {
            material.map?.dispose()
            material.dispose()
          }
        })
    }
  }
}
