import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  Points,
  ShaderMaterial,
  Vector3,
  type Scene,
  type Texture
} from 'three'
import { FOG, random } from './shading'

const pointVertex = `
  attribute float size; attribute vec4 tint; varying vec4 vTint; uniform float uScale;
  void main(){ vTint = tint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = size * uScale / max(0.1, -p.z); }`
const pointFragment = `
  uniform sampler2D uMap; varying vec4 vTint;
  void main(){ float a = texture2D(uMap, gl_PointCoord).a; gl_FragColor = vec4(vTint.rgb, vTint.a * a); if (gl_FragColor.a < 0.004) discard;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`

type Puff = { p: Vector3; v: Vector3; c: Color; size: number; grow: number; life: number; max: number; alpha: number; fall: number; drag: number }

/** 불꽃, 연기, 눈가루 */
class Puffs {
  readonly points: Points<BufferGeometry, ShaderMaterial>
  private items: Puff[] = []
  private position: BufferAttribute
  private tint: BufferAttribute
  private size: BufferAttribute

  constructor(private max: number, map: Texture, additive: boolean) {
    const geometry = new BufferGeometry()
    const attribute = (n: number) => {
      const a = new BufferAttribute(new Float32Array(max * n), n)
      a.setUsage(DynamicDrawUsage)
      return a
    }
    geometry.setAttribute('position', (this.position = attribute(3)))
    geometry.setAttribute('tint', (this.tint = attribute(4)))
    geometry.setAttribute('size', (this.size = attribute(1)))
    this.points = new Points(
      geometry,
      new ShaderMaterial({ uniforms: { uMap: { value: map }, uScale: { value: 500 } }, vertexShader: pointVertex, fragmentShader: pointFragment, transparent: true, depthWrite: false, blending: additive ? AdditiveBlending : NormalBlending })
    )
    this.points.frustumCulled = false
  }

  add(item: Puff) {
    if (this.items.length >= this.max) this.items.shift()
    this.items.push(item)
  }

  clear() {
    this.items.length = 0
  }

  update(dt: number) {
    let n = 0
    for (const item of this.items) {
      item.life -= dt
      if (item.life <= 0) continue
      item.v.y -= item.fall * dt
      item.v.multiplyScalar(Math.max(0, 1 - item.drag * dt))
      item.p.addScaledVector(item.v, dt)
      if (item.p.y < 0.03 && item.fall > 0) {
        item.p.y = 0.03
        item.v.set(item.v.x * 0.5, Math.abs(item.v.y) * 0.3, item.v.z * 0.5)
      }
      const t = 1 - item.life / item.max
      this.items[n] = item
      this.position.setXYZ(n, item.p.x, item.p.y, item.p.z)
      this.tint.setXYZW(n, item.c.r, item.c.g, item.c.b, item.alpha * Math.min(1, t * 12) * (1 - t))
      this.size.setX(n, item.size * (1 + item.grow * t))
      n++
    }
    this.items.length = n
    this.points.geometry.setDrawRange(0, n)
    this.position.needsUpdate = this.tint.needsUpdate = this.size.needsUpdate = true
  }
}

const v = (s: number) => new Vector3((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s)

export class Effects {
  private fire: Puffs
  private dust: Puffs
  private flakes: Points<BufferGeometry, ShaderMaterial>
  private tracers: { mesh: Mesh; life: number }[] = []
  private next = 0

  constructor(private scene: Scene, glow: Texture, lite: boolean) {
    this.fire = new Puffs(lite ? 220 : 500, glow, true)
    this.dust = new Puffs(lite ? 160 : 360, glow, false)
    scene.add(this.dust.points, this.fire.points)
    const line = new BoxGeometry(0.022, 0.022, 1)
    line.translate(0, 0, -0.5)
    for (let i = 0; i < 14; i++) {
      const mesh = new Mesh(line, new MeshBasicMaterial({ color: new Color(4, 2, 0.7), transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false }))
      mesh.visible = false
      scene.add(mesh)
      this.tracers.push({ mesh, life: 0 })
    }
    // 카메라를 따라다니는 상자 안에서 끝없이 내리는 눈
    const count = lite ? 2600 : 7000
    const rnd = random(5)
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(Float32Array.from({ length: count * 3 }, rnd), 3))
    geometry.setAttribute('seed', new BufferAttribute(Float32Array.from({ length: count }, rnd), 1))
    this.flakes = new Points(
      geometry,
      new ShaderMaterial({
        uniforms: { uMap: { value: glow }, uTime: { value: 0 }, uEye: { value: new Vector3() }, uScale: { value: 500 }, uDim: { value: 1 }, uFog: { value: FOG } },
        transparent: true,
        depthWrite: false,
        vertexShader: `
          attribute float seed; uniform float uTime; uniform vec3 uEye; uniform float uScale; varying float vA;
          void main(){
            vec3 box = vec3(44.0, 22.0, 44.0);
            vec3 p = position * box;
            p.y -= uTime * (1.5 + seed * 1.4);
            p.x += uTime * 1.3 + sin(uTime * (0.6 + seed) + seed * 40.0) * 0.5;
            p.z += uTime * 0.5 + cos(uTime * (0.5 + seed) + seed * 70.0) * 0.5;
            p = mod(p - uEye + box * 0.5, box) - box * 0.5;
            vec4 m = viewMatrix * vec4(p + uEye, 1.0);
            gl_Position = projectionMatrix * m;
            float d = -m.z;
            gl_PointSize = clamp((0.075 + seed * 0.07) * uScale / max(d, 0.6), 1.5, 22.0);
            vA = smoothstep(0.6, 2.5, d) * (1.0 - smoothstep(14.0, 22.0, length(p.xz))) * (0.55 + seed * 0.45);
          }`,
        fragmentShader: `uniform sampler2D uMap; uniform float uDim; varying float vA;
          void main(){ float a = smoothstep(0.0, 0.75, texture2D(uMap, gl_PointCoord).a); gl_FragColor = vec4(vec3(0.62, 0.62, 0.7) * uDim, a * vA * 0.8);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          }`
      })
    )
    this.flakes.frustumCulled = false
    scene.add(this.flakes)
  }

  resize(height: number, fov: number) {
    const scale = height / (2 * Math.tan((fov * Math.PI) / 360))
    for (const points of [this.fire.points, this.dust.points, this.flakes]) points.material.uniforms.uScale.value = scale
  }

  tracer(from: Vector3, to: Vector3) {
    const t = this.tracers[this.next++ % this.tracers.length]
    t.mesh.position.copy(from)
    t.mesh.lookAt(to)
    t.mesh.rotateY(Math.PI)
    t.mesh.scale.z = from.distanceTo(to)
    t.life = 0.07
    t.mesh.visible = true
  }

  sparks(at: Vector3, count = 10, force = 5) {
    for (let i = 0; i < count; i++) {
      const life = 0.2 + Math.random() * 0.45
      this.fire.add({ p: at.clone(), v: v(force * 2).add(new Vector3(0, force * 0.35, 0)), c: new Color(3.2, 1.3 + Math.random() * 0.8, 0.3), size: 0.07, grow: -0.6, life, max: life, alpha: 1, fall: 12, drag: 1 })
    }
  }

  snow(at: Vector3, count = 8, spread = 2.4) {
    for (let i = 0; i < count; i++) {
      const life = 0.35 + Math.random() * 0.55
      this.dust.add({ p: at.clone().add(v(0.15)), v: v(spread).add(new Vector3(0, spread * 0.5, 0)), c: new Color(0.5, 0.53, 0.62), size: 0.3 + Math.random() * 0.35, grow: 1.6, life, max: life, alpha: 0.7, fall: 3, drag: 2 })
    }
  }

  smoke(at: Vector3, size = 1.2) {
    const life = 1.6 + Math.random() * 1.4
    this.dust.add({ p: at.clone().add(v(0.3)), v: new Vector3(0.5 + Math.random() * 0.4, 1.3 + Math.random(), 0.2), c: new Color(0.035, 0.03, 0.032), size, grow: 2.4, life, max: life, alpha: 0.5, fall: -0.3, drag: 0.4 })
  }

  flame(at: Vector3, size = 0.55) {
    const life = 0.35 + Math.random() * 0.4
    this.fire.add({ p: at.clone().add(v(0.22)), v: new Vector3(0.2, 1.5 + Math.random(), 0.05), c: new Color(2.1, 0.62, 0.1), size, grow: -0.5, life, max: life, alpha: 0.75, fall: -1, drag: 0.5 })
  }

  explosion(at: Vector3, scale = 1) {
    for (let i = 0; i < 26; i++) {
      const life = 0.3 + Math.random() * 0.5
      this.fire.add({ p: at.clone().add(v(0.8 * scale)), v: v(9 * scale).add(new Vector3(0, 2.5 * scale, 0)), c: new Color(3, 0.8 + Math.random() * 0.8, 0.15), size: (0.9 + Math.random() * 1.3) * scale, grow: 1.2, life, max: life, alpha: 0.9, fall: -1, drag: 3.5 })
    }
    this.sparks(at, 34, 9 * scale)
    for (let i = 0; i < 14; i++) this.smoke(at.clone().add(v(1.6 * scale)), (1.4 + Math.random()) * scale)
    this.snow(at, 16, 9 * scale)
  }

  clear() {
    this.fire.clear()
    this.dust.clear()
  }

  /** 지붕 아래에 있으면 눈이 내리지 않습니다. */
  sheltered = false

  update(dt: number, time: number, eye: Vector3, thermal: number) {
    this.fire.update(dt)
    this.dust.update(dt)
    const u = this.flakes.material.uniforms
    u.uTime.value = time
    u.uEye.value.copy(eye)
    u.uDim.value = 1 - thermal * 0.85
    this.flakes.visible = !this.sheltered
    for (const t of this.tracers) {
      if (!t.mesh.visible) continue
      t.life -= dt
      t.mesh.visible = t.life > 0
      ;(t.mesh.material as MeshBasicMaterial).opacity = Math.max(0, t.life / 0.07)
    }
  }

  dispose() {
    for (const points of [this.fire.points, this.dust.points, this.flakes]) {
      points.geometry.dispose()
      points.material.dispose()
      this.scene.remove(points)
    }
    this.tracers[0].mesh.geometry.dispose()
    for (const t of this.tracers) (t.mesh.material as MeshBasicMaterial).dispose()
  }
}
