import { Mesh, Object3D, TextureLoader, type MeshStandardMaterial, type Texture } from 'three'
import { loadModel } from '../lib/models'

// Blender에서 만든 모델입니다. 만드는 코드는 site/blender에 있습니다.
const MODELS = ['rifle', 'bot', 'drone', 'plow', 'people', 'trees', 'props', 'school', 'city', 'home', 'gates', 'street', 'folk', 'walkers', 'hazards', 'f4', 'f86', 'f5', 't33', 'c123', 'uh1'] as const
/** 휴대폰에서는 면을 줄인 것(public/boramae/lite)을 씁니다. 목록은 blender/pack/pack.mjs의 LITE와 같습니다. */
const LITE = new Set<string>(['walkers', 'home', 'trees', 'street', 'hazards', 'props', 'school', 'people', 'folk', 'bot', 'plow', 'c123', 'f4', 'f5'])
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

// 파일은 브라우저에 오래 저장되므로, 모델이나 지도를 바꾸면 이 숫자를 올립니다.
const VERSION = 4
const at = (file: string) => `${import.meta.env.BASE_URL}boramae/${file}?v=${VERSION}`

export async function loadAssets(lite: boolean, onProgress: (ratio: number) => void): Promise<Assets> {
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
    count(new TextureLoader().loadAsync(at('ground.webp'))),
    count(new TextureLoader().loadAsync(at('road.webp'))),
    ...MODELS.map((name) => count(loadModel(at(`${lite && LITE.has(name) ? 'lite/' : ''}${name}.bin`)) as Promise<Object3D>))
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
