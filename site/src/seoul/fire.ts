import { BufferAttribute, Color, CustomBlending, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, InstancedMesh, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, Quaternion, ShaderMaterial, TetrahedronGeometry, Vector3, type Material, type Scene } from 'three'
import { shared } from './shade'

/** 알갱이 종류: 불, 연기, 불똥, 번쩍임, 적의 탄 */
export const FLAME = 0
export const SMOKE = 1
export const SPARK = 2
export const FLASH = 3
export const BOLT = 4

type Bit = { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; from: number; to: number; kind: number; seed: number; drag: number; rise: number }
type Chunk = { at: Vector3; v: Vector3; spin: Vector3; q: Quaternion; age: number; life: number; size: number }

/** 불, 연기, 폭발 조각을 한 번에 그린다. 좌표는 화면 좌표(x 동쪽, y 위, z 남쪽). */
export class Fire {
  private bits: Bit[] = []
  private chunks: Chunk[] = []
  private mesh: Mesh<InstancedBufferGeometry, ShaderMaterial>
  private place: InstancedBufferAttribute
  private data: InstancedBufferAttribute
  private debris: InstancedMesh
  private m = new Matrix4()
  private q = new Quaternion()
  private s = new Vector3()

  constructor(
    private scene: Scene,
    private max: number
  ) {
    const geometry = new InstancedBufferGeometry()
    const quad = new PlaneGeometry(2, 2)
    geometry.index = quad.index
    geometry.setAttribute('position', quad.attributes.position)
    this.place = new InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(DynamicDrawUsage)
    this.data = new InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(DynamicDrawUsage)
    geometry.setAttribute('aPlace', this.place)
    geometry.setAttribute('aData', this.data)
    geometry.instanceCount = 0
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlphaFactor,
        uniforms: shared,
        vertexShader: /* glsl */ `
          attribute vec4 aPlace; attribute vec3 aData; varying vec2 vAt; varying vec3 vData;
          void main() {
            vAt = position.xy; vData = aData;
            float a = aData.z * 6.28 + aData.x * (aData.z - .5) * 3.;
            vec4 p = modelViewMatrix * vec4(aPlace.xyz, 1.);
            p.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * aPlace.w;
            gl_Position = projectionMatrix * p;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uNight; uniform vec3 uHaze; varying vec2 vAt; varying vec3 vData;
          float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
          float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
            return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
          void main() {
            float d = length(vAt), age = vData.x, kind = floor(vData.y + .5), seed = vData.z * 47.;
            if (d > 1.) discard;
            vec3 c; float a, cover;
            if (kind < .5) {
              float n = noise(vAt * 2.2 + seed + vec2(0., -age * 3.)) * .6 + noise(vAt * 5. - seed + age * 2.) * .4;
              float body = smoothstep(1., .25, d + (n - .5) * 1.1);
              float heat = clamp(body * 1.05 - age * 1.05 + (n - .5) * .7, 0., 1.);
              c = mix(vec3(.55, .05, .01), vec3(1., .3, .03), smoothstep(.0, .4, heat));
              c = mix(c, vec3(1., .68, .16), smoothstep(.35, .7, heat));
              c = mix(c, vec3(1., .96, .74), smoothstep(.72, 1., heat)) * mix(1.15 + heat * .55, .95 + heat * .2, uNight);
              a = body * smoothstep(1., .55, age) * smoothstep(0., .05, age); cover = .94;
            } else if (kind < 1.5) {
              float n = noise(vAt * 2. + seed + age) * .65 + noise(vAt * 4.6 - seed) * .35;
              a = smoothstep(1., .2, d + (n - .5) * .9) * smoothstep(1., .3, age) * smoothstep(0., .12, age) * .55;
              c = mix(vec3(.11, .1, .1), uHaze * mix(.5, .12, uNight), .35 + .3 * n) + vec3(1., .32, .05) * smoothstep(.35, 0., age) * .7; cover = 1.;
            } else if (kind < 2.5) {
              a = smoothstep(1., .0, d) * (1. - age); a *= a; c = mix(vec3(1., .9, .55), vec3(1., .35, .05), age) * 2.6; cover = .5;
            } else if (kind < 3.5) {
              float ring = smoothstep(.16, 0., abs(d - .25 - age * .7)) * .7;
              a = (smoothstep(.7, 0., d) * smoothstep(.35, 0., age) * .8 + ring) * (1. - age); c = mix(vec3(1., .95, .8), vec3(1., .5, .12), age) * mix(1.4, .9, uNight); cover = .6;
            } else {
              float core = smoothstep(.42, .2, d); a = max(core, pow(1. - d, 2.) * .8);
              c = mix(vec3(.95, .1, .85), vec3(1., .9, 1.), core) * mix(1.5, .95, uNight); cover = .9;
            }
            gl_FragColor = vec4(c * a, a * cover);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      })
    )
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 9
    scene.add(this.mesh)
    const piece = new TetrahedronGeometry(1)
    this.debris = new InstancedMesh(piece, undefined as unknown as Material, 90)
    this.debris.frustumCulled = false
    this.debris.count = 0
  }

  /** 조각은 드론과 같은 재질로 그린다. */
  dress(material: Material) {
    const n = this.debris.geometry.attributes.position.count
    this.debris.geometry.setAttribute('color', new BufferAttribute(new Float32Array(n * 4).fill(1), 4))
    this.debris.material = material
    this.scene.add(this.debris)
  }

  add(kind: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, from: number, to: number, drag = 0, rise = 0) {
    if (this.bits.length >= this.max - 50) {
      if (kind === SMOKE || kind === SPARK) return
      this.bits.shift()
    }
    this.bits.push({ x, y, z, vx, vy, vz, age: 0, life, from, to, kind, seed: Math.random(), drag, rise })
  }

  /** size: 드론의 반지름(m), v: 터지는 순간의 속도 */
  boom(at: Vector3, v: Vector3, size: number, colors: string[], lite: boolean) {
    const r = () => Math.random() * 2 - 1
    const k = lite ? 0.55 : 1
    this.add(FLASH, at.x, at.y, at.z, v.x, v.y, v.z, 0.45, size * 2, size * 6)
    for (let i = 0; i < 16 * k; i++) this.add(FLAME, at.x + r() * size * 0.5, at.y + r() * size * 0.5, at.z + r() * size * 0.5, v.x + r() * size * 5, v.y + r() * size * 5, v.z + r() * size * 5, 0.5 + Math.random() * 0.5, size * 0.7, size * 2.1, 2.5, 4)
    for (let i = 0; i < 10 * k; i++) this.add(SMOKE, at.x + r() * size, at.y + r() * size, at.z + r() * size, v.x * 0.5 + r() * size * 2, v.y * 0.5 + r() * size * 2, v.z * 0.5 + r() * size * 2, 1.1 + Math.random() * 0.9, size * 0.8, size * 2.8, 1.6, 7)
    for (let i = 0; i < 18 * k; i++) this.add(SPARK, at.x, at.y, at.z, v.x + r() * size * 13, v.y + r() * size * 13, v.z + r() * size * 13, 0.5 + Math.random() * 0.7, 0.7, 0.2, 1, -26)
    const color = new Color()
    for (let i = 0; i < 9 * k && this.chunks.length < 90; i++) {
      this.debris.setColorAt(this.chunks.length, color.set(colors[i % colors.length]))
      this.chunks.push({ at: at.clone(), v: new Vector3(v.x + r() * size * 7, v.y + r() * size * 6 + 6, v.z + r() * size * 7), spin: new Vector3(r(), r(), r()).normalize(), q: new Quaternion(), age: 0, life: 1.5 + Math.random(), size: size * (0.12 + Math.random() * 0.2) })
    }
    if (this.debris.instanceColor) this.debris.instanceColor.needsUpdate = true
  }

  clear() {
    this.bits.length = this.chunks.length = 0
  }

  update(dt: number, bolts: { at: Vector3; size: number; seed: number }[], time: number) {
    const { place, data } = this
    let n = 0
    let keep = 0
    for (const b of this.bits) {
      b.age += dt
      if (b.age >= b.life) continue
      this.bits[keep++] = b
      const k = Math.exp(-b.drag * dt)
      b.vx *= k
      b.vy = b.vy * k + b.rise * dt
      b.vz *= k
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.z += b.vz * dt
      const u = b.age / b.life
      place.setXYZW(n, b.x, b.y, b.z, b.from + (b.to - b.from) * Math.sqrt(u))
      data.setXYZ(n++, u, b.kind, b.seed)
    }
    this.bits.length = keep
    for (const b of bolts) {
      if (n >= this.max) break
      place.setXYZW(n, b.at.x, b.at.y, b.at.z, b.size * (1 + 0.18 * Math.sin(time * 26 + b.seed * 9)))
      data.setXYZ(n++, 0, BOLT, b.seed)
    }
    this.mesh.geometry.instanceCount = n
    this.mesh.visible = n > 0
    place.needsUpdate = data.needsUpdate = true

    keep = 0
    const c = new Color()
    this.chunks.forEach((p, i) => {
      p.age += dt
      if (p.age >= p.life) return
      if (keep !== i) {
        this.debris.getColorAt(i, c)
        this.debris.setColorAt(keep, c)
        this.debris.instanceColor!.needsUpdate = true
      }
      this.chunks[keep] = p
      p.v.y -= 24 * dt
      p.at.addScaledVector(p.v, dt)
      p.q.premultiply(this.q.setFromAxisAngle(p.spin, dt * 9))
      this.debris.setMatrixAt(keep++, this.m.compose(p.at, p.q, this.s.setScalar(p.size * Math.min(1, (p.life - p.age) * 3))))
    })
    this.chunks.length = this.debris.count = keep
    this.debris.visible = keep > 0
    this.debris.instanceMatrix.needsUpdate = true
  }

  dispose() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.debris.geometry.dispose()
    this.debris.dispose()
  }
}
