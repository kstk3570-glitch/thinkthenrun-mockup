import {
  BackSide,
  CanvasTexture,
  Color,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  RepeatWrapping,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  type Material,
  type Object3D,
  type Texture
} from 'three'

export const FOG = new Color('#4a3a42')

/** 모든 재질이 함께 읽는 값 */
export const shared = {
  uThermal: { value: 0 },
  uTime: { value: 0 },
  uNoise: { value: null as Texture | null }
}

export function random(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 이어 붙여도 티가 나지 않는 잡음 무늬. R은 큰 얼룩, G는 잔 알갱이 */
export function makeNoise() {
  const size = 256
  const rnd = random(11)
  const layer = (cells: number) => {
    const grid = Float32Array.from({ length: cells * cells }, rnd)
    return (x: number, y: number) => {
      const u = (x / size) * cells
      const v = (y / size) * cells
      const i = Math.floor(u)
      const j = Math.floor(v)
      const a = u - i
      const b = v - j
      const sa = a * a * (3 - 2 * a)
      const sb = b * b * (3 - 2 * b)
      const g = (p: number, q: number) => grid[(q % cells) * cells + (p % cells)]
      return (g(i, j) * (1 - sa) + g(i + 1, j) * sa) * (1 - sb) + (g(i, j + 1) * (1 - sa) + g(i + 1, j + 1) * sa) * sb
    }
  }
  const big = [layer(6), layer(13), layer(27), layer(55)]
  const fine = [layer(64), layer(128)]
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const k = (y * size + x) * 4
      data[k] = 255 * (big[0](x, y) * 0.48 + big[1](x, y) * 0.27 + big[2](x, y) * 0.16 + big[3](x, y) * 0.09)
      data[k + 1] = 255 * (fine[0](x, y) * 0.55 + fine[1](x, y) * 0.45)
      data[k + 3] = 255
    }
  const texture = new DataTexture(data, size, size)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  shared.uNoise.value = texture
  return texture
}

type Patch = {
  /** 위를 보는 면에 쌓이는 눈의 양 */
  snow?: number
  /** 열화상에서 얼마나 밝게 보이는지 */
  heat?: number
  head?: string
  /** 색과 거칠기를 정하는 추가 코드. diffuseColor를 바꿉니다. */
  color?: string
  rough?: string
  glow?: string
  normal?: string
  uniforms?: Record<string, { value: unknown }>
}

const patched = new WeakSet<Material>()

export function patch(material: MeshStandardMaterial, options: Patch) {
  if (patched.has(material)) return material
  patched.add(material)
  const { snow = 0, heat = 0 } = options
  material.customProgramCacheKey = () => `${snow}|${heat}|${options.head ?? ''}${options.color ?? ''}${options.glow ?? ''}`
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, options.uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vUpward;')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        vec4 atW = vec4(transformed, 1.0); vec3 upW = objectNormal;
        #ifdef USE_INSTANCING
          atW = instanceMatrix * atW; upW = mat3(instanceMatrix) * upW;
        #endif
        vAt = (modelMatrix * atW).xyz; vUpward = normalize(mat3(modelMatrix) * upW);`
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vAt; varying vec3 vUpward;
        uniform float uThermal; uniform float uTime; uniform sampler2D uNoise;
        ${options.head ?? ''}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float snowy = 0.0;
        ${
          snow
            ? `snowy = smoothstep(${(0.9 - snow * 0.5).toFixed(2)}, ${(1.02 - snow * 0.5).toFixed(2)}, normalize(vUpward).y + (texture2D(uNoise, vAt.xz * 0.55 + vAt.y * 0.2).r - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.79, 0.88), snowy);`
            : ''
        }
        ${options.color ?? ''}`
      )
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.92, snowy);\n${options.rough ?? ''}`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - snowy;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${options.normal ?? ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${options.glow ?? ''}`)
      .replace(
        '#include <fog_fragment>',
        `#include <fog_fragment>
        {
          float lum = dot(gl_FragColor.rgb, vec3(0.3, 0.5, 0.2));
          float facing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          vec3 cold = vec3(0.55, 0.72, 0.7) * (0.02 + 0.26 * smoothstep(0.0, 1.0, lum));
          vec3 hot = mix(vec3(0.45, 0.2, 0.05), vec3(1.0, 0.93, 0.75), facing) * ${(0.55 + heat * 0.6).toFixed(2)};
          gl_FragColor.rgb = mix(gl_FragColor.rgb, ${heat > 0 ? 'hot' : 'cold'}, uThermal);
        }`
      )
  }
  return material
}

const CLEAN = /glass|lens|glow|bulb|roomlight|signface|board|book|floorwood|shelf|cream|skin|glove|gun|cell|eye|lamp|core|blade|hair|blush|faceink/

/** Blender 모델의 재질에 눈과 열화상을 입힙니다. */
export function dress(root: Object3D, options: { snow?: number; heat?: number; shadow?: boolean } = {}) {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return
    node.castShadow = node.receiveShadow = options.shadow ?? true
    for (const material of [node.material].flat() as MeshStandardMaterial[]) {
      if (material.transparent) node.castShadow = false
      patch(material, { snow: CLEAN.test(material.name) ? 0 : options.snow, heat: options.heat })
    }
  })
  return root
}

/** 도시 불빛이 구름에 번진 눈 오는 저녁 하늘 */
export function makeSky() {
  const material = new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { ...shared, uFog: { value: FOG }, uMoon: { value: new Vector3(0.45, 0.5, 0.7).normalize() } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform vec3 uFog; uniform sampler2D uNoise; uniform float uTime; uniform float uThermal;
      void main(){
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec2 p = d.xz / (h + 0.22);
        float c = texture2D(uNoise, p * 0.055 + uTime * 0.0006).r * 0.6 + texture2D(uNoise, p * 0.16 - uTime * 0.0009).r * 0.4;
        vec3 top = vec3(0.035, 0.042, 0.085);
        vec3 low = vec3(0.34, 0.185, 0.14);
        vec3 col = mix(low, top, smoothstep(0.0, 0.62, h));
        col *= 0.55 + smoothstep(0.3, 0.72, c) * 1.15;
        col = mix(uFog, col, smoothstep(-0.02, 0.24, d.y));
        gl_FragColor = vec4(mix(col, vec3(0.012, 0.017, 0.017), uThermal), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  return new Mesh(new SphereGeometry(700, 32, 20), material)
}

/** 둥글게 번지는 빛 무늬 */
export function makeGlow() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')!
  const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  fill.addColorStop(0, 'rgba(255,255,255,1)')
  fill.addColorStop(0.18, 'rgba(255,255,255,0.55)')
  fill.addColorStop(0.45, 'rgba(255,255,255,0.16)')
  fill.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = fill
  g.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}
