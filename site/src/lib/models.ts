import { TextureLoader } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

/** gzip으로 눌러 담은 파일을 받아 풉니다. */
export async function unzip(url: string) {
  const response = await fetch(url)
  if (!response.ok || !response.body) throw new Error(`파일을 불러오지 못했습니다 (${url}, ${response.status})`)
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
// 모델 속 그림을 <img>로 읽습니다. 기본 방식은 blob 주소를 fetch해서, 이를 막는 보안 정책 아래에서는 그림이 빠집니다.
loader.register((parser) => {
  parser.textureLoader = new TextureLoader(parser.options.manager)
  return { name: 'plain-images' }
})

/** site/blender/pack이 눌러 담은 모델을 읽습니다. */
export const loadModel = async (url: string) => (await loader.parseAsync(await unzip(url), '')).scene
