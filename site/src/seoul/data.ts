import { Mesh, TextureLoader, type Object3D, type Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

// 지도와 모델을 만드는 코드는 site/blender/seoul에 있습니다. 파일을 바꾸면 이 숫자를 올립니다.
const VERSION = 4
const at = (file: string) => `${import.meta.env.BASE_URL}seoul/${file}?v=${VERSION}`

export type Info = { x0: number; y0: number; tile: number; cols: number; rows: number; cell: number; shops: string[] }
export type Section = (name: string) => { at: number; n: number }

async function inflate(file: string) {
  const response = await fetch(at(file))
  if (!response.ok || !response.body) throw new Error(`지도를 불러오지 못했습니다 (${file}, ${response.status})`)
  return new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
}

/** 이웃 값과의 차이로 담긴 16비트 수를 되돌립니다. */
function restore(bytes: Uint8Array, start: number, n: number, step: number) {
  const out = new Float32Array(n)
  let value = 0
  for (let i = 0; i < n; i++) {
    // 담을 때 16비트를 넘겨 돌아간 값도 제자리로 온다.
    value = ((value + (bytes[start + i] | (bytes[start + n + i] << 8))) << 16) >> 16
    out[i] = value * step
  }
  return out
}

export class Pack {
  private head: Record<string, [number, number]>
  private base: number
  constructor(private bytes: Uint8Array) {
    const size = bytes[0] | (bytes[1] << 8) | (bytes[2] << 16)
    this.head = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)))
    this.base = 4 + size
  }
  u8(name: string) {
    const [start, n] = this.head[name]
    return this.bytes.subarray(this.base + start, this.base + start + n)
  }
  num(name: string, step = 0.05) {
    const [start, n] = this.head[name]
    return restore(this.bytes, this.base + start, n, step)
  }
}

export const loadPack = async (file: string) => new Pack(await inflate(file))

/** 서울의 땅 높이. 화면에 그리는 삼각형과 똑같이 읽습니다. */
export class Terrain {
  readonly w: number
  readonly h: number
  constructor(
    private info: Info,
    private z: Float32Array
  ) {
    this.w = (info.cols * info.tile) / info.cell + 1
    this.h = (info.rows * info.tile) / info.cell + 1
  }
  /** x는 동쪽, y는 북쪽(m) */
  at(x: number, y: number) {
    const { info, z, w, h } = this
    const fx = Math.min(w - 1.001, Math.max(0, (x - info.x0) / info.cell))
    const fy = Math.min(h - 1.001, Math.max(0, (y - info.y0) / info.cell))
    const i = fx | 0
    const j = fy | 0
    const u = fx - i
    const v = fy - j
    const o = j * w + i
    const a = z[o]
    const d = z[o + w + 1]
    return u > v ? a + (z[o + 1] - a) * u + (d - z[o + 1]) * v : a + (d - z[o + w]) * u + (z[o + w] - a) * v
  }
}

export type Assets = { info: Info; terrain: Terrain; skyline: Pack; map: Texture; models: Record<string, Mesh>; scenes: Object3D[] }

export async function loadAssets(onProgress: (ratio: number) => void): Promise<Assets> {
  let done = 0
  const count = <T,>(job: Promise<T>) =>
    job.then((value) => {
      onProgress(++done / 8)
      return value
    })
  const loader = new GLTFLoader()
  const [info, ground, skyline, map, ...scenes] = await Promise.all([
    count(fetch(at('city.json')).then((r) => r.json() as Promise<Info>)),
    count(inflate('ground.bin')),
    count(loadPack('skyline.bin')),
    count(new TextureLoader().loadAsync(at('seoul.jpg'))),
    ...['traveler', 'street', 'landmarks', 'drones'].map((name) => count(loader.loadAsync(at(`${name}.glb`)).then((g) => g.scene as Object3D)))
  ])
  const w = (info.cols * info.tile) / info.cell + 1
  const n = ground.length / 2
  const z = new Float32Array(n)
  for (let i = 0, value = 0; i < n; i++) {
    if (i % w === 0) value = 0
    value += ((ground[i] | (ground[n + i] << 8)) << 16) >> 16
    z[i] = value / 10
  }
  const models: Record<string, Mesh> = {}
  for (const scene of scenes) {
    scene.updateMatrixWorld(true)
    scene.traverse((node) => node instanceof Mesh && (models[node.name] = node))
  }
  return { info, terrain: new Terrain(info, z), skyline, map, models, scenes }
}
