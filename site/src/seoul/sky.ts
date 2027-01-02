import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, Color, DirectionalLight, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Points, Quaternion, Scene, ShaderMaterial, SphereGeometry, Vector3, type Camera, type WebGLRenderer } from 'three'
import { fog, shared } from './shade'

// 시각마다 하늘, 땅 가까이의 빛깔, 햇빛을 정해 두고 사이를 잇습니다.
// [시각, 하늘 위, 지평선, 햇빛 색, 햇빛 세기, 위쪽 빛, 아래쪽 빛, 세기, 밤(0~1), 노출]
type Key = [number, string, string, string, number, string, string, number, number, number]
const KEYS: Key[] = [
  [0, '#050816', '#2a2c48', '#8fa6e0', 0.34, '#33467c', '#2c2a3c', 0.95, 1, 1.18],
  [4.8, '#0a1028', '#27304f', '#8fa6e0', 0.34, '#33467c', '#2c2a3c', 0.95, 1, 1.18],
  [6, '#3b5487', '#e9a98b', '#ffb489', 1.1, '#8b93bb', '#6e5f5e', 1.2, 0.5, 1.1],
  [7.4, '#4f92cf', '#f3d9bd', '#ffdcae', 2.4, '#b3cdea', '#93866f', 1.5, 0, 1],
  [10, '#3f92dc', '#c3deee', '#fff0d2', 3.5, '#a9cdf0', '#8f8468', 1.25, 0, 0.9],
  [15.5, '#3f92dc', '#c3deee', '#ffeccb', 3.5, '#a9cdf0', '#8f8468', 1.25, 0, 0.9],
  [17.6, '#4d83bf', '#f6d3a0', '#ffc47a', 2.8, '#b4c2dd', '#a08360', 1.35, 0.04, 1.02],
  [18.7, '#4a5c98', '#f79d68', '#ff8f4e', 1.9, '#8f8fb8', '#7c5d5a', 1.15, 0.4, 1.06],
  [19.5, '#222e63', '#b5657c', '#c977a0', 0.55, '#575f9c', '#453c50', 1.05, 0.85, 1.12],
  [20.4, '#0a1029', '#383556', '#8fa6e0', 0.36, '#3a4c84', '#302d42', 0.98, 1, 1.18],
  [24, '#050816', '#2a2c48', '#8fa6e0', 0.34, '#33467c', '#2c2a3c', 0.95, 1, 1.18]
]

export class Sky {
  readonly sun = new DirectionalLight('#fff', 3)
  private hemi = new HemisphereLight('#fff', '#888', 1)
  private dome: Mesh<SphereGeometry, ShaderMaterial>
  private stars: Points<BufferGeometry, ShaderMaterial>
  private clouds: InstancedMesh<PlaneGeometry, MeshBasicMaterial>
  private puffs: { x: number; y: number; z: number; s: number; r: number }[] = []
  private top = { value: new Color() }
  private moon = { value: new Vector3() }
  private real = { value: new Vector3() }
  readonly focus = new Vector3()
  private a = new Color()

  constructor(
    scene: Scene,
    private renderer: WebGLRenderer,
    private lite: boolean
  ) {
    scene.fog = fog
    scene.add(this.sun, this.sun.target, this.hemi)
    this.sun.castShadow = !lite
    this.sun.shadow.mapSize.setScalar(2048)
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 1.2
    this.dome = new Mesh(
      new SphereGeometry(1, 32, 24),
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        depthTest: false,
        uniforms: { ...shared, uTop: this.top, uMoon: this.moon, uReal: this.real },
        vertexShader: 'varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
        fragmentShader: /* glsl */ `uniform vec3 uTop, uHaze, uReal, uMoon, uSunColor; uniform float uNight; varying vec3 vDir;
          #include <common>
          void main() {
            vec3 d = normalize(vDir);
            float h = max(0., d.y);
            vec3 c = mix(uHaze, uTop, 1. - exp(-h * 4.2));
            float s = max(0., dot(d, uReal));
            c += uSunColor * (pow(s, 7.) * .22 * (1. - h) + pow(s, 90.) * .35) * (1. - uNight * .7) + uSunColor * smoothstep(.9994, .9997, s) * 6. * step(-.02, d.y);
            float m = dot(d, uMoon);
            c += vec3(.95, .93, .85) * smoothstep(.99962, .99975, m) * uNight * 1.3 + vec3(.3, .36, .55) * pow(max(0., m), 260.) * .5 * uNight;
            gl_FragColor = vec4(c, 1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      })
    )
    this.dome.frustumCulled = false
    this.dome.renderOrder = -20
    const n = 900
    const at = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const y = Math.random() * 0.95 + 0.05
      const a = Math.random() * Math.PI * 2
      const r = Math.sqrt(1 - y * y)
      at.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(at, 3))
    this.stars = new Points(
      g,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: AdditiveBlending,
        uniforms: shared,
        vertexShader: 'uniform float uTime; varying float vA; void main() { vA = (.45 + .55 * sin(uTime * 1.7 + position.x * 400.)) * smoothstep(0., .3, position.y); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; gl_PointSize = 1.4 + fract(position.z * 97.) * 1.8; }',
        fragmentShader: 'uniform float uNight; varying float vA; void main() { gl_FragColor = vec4(vec3(.9, .94, 1.) * vA * max(0., uNight * 1.6 - .6), 1.); }'
      })
    )
    this.stars.frustumCulled = false
    this.stars.renderOrder = -19
    scene.add(this.dome, this.stars)

    // 구름: 부드러운 덩어리를 여러 장 겹친다.
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const p = c.getContext('2d')!
    const glow = p.createRadialGradient(64, 64, 4, 64, 64, 62)
    glow.addColorStop(0, 'rgba(255,255,255,0.85)')
    glow.addColorStop(0.45, 'rgba(255,255,255,0.5)')
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    p.fillStyle = glow
    p.fillRect(0, 0, 128, 128)
    const count = lite ? 26 : 46
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 13000
      const z = (Math.random() - 0.5) * 13000
      const y = 1250 + Math.random() * 650
      const size = 150 + Math.random() * 260
      for (let n = 0; n < 8; n++) this.puffs.push({ x: x + (Math.random() - 0.5) * size * 3.2, y: y + Math.random() * size * 0.35, z: z + (Math.random() - 0.5) * size * 1.5, s: size * (0.7 + Math.random() * 0.9), r: Math.random() * 6.28 })
    }
    this.clouds = new InstancedMesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0.6, fog: false }), this.puffs.length)
    this.clouds.frustumCulled = false
    this.clouds.renderOrder = 8
    scene.add(this.clouds)
  }

  /** hour: 0~24 */
  set(hour: number) {
    const h = ((hour % 24) + 24) % 24
    const i = KEYS.findIndex((_, n) => n + 1 < KEYS.length && h <= KEYS[n + 1][0])
    const a = KEYS[i]
    const b = KEYS[i + 1]
    const u = (h - a[0]) / (b[0] - a[0])
    const mix = (c: Color, n: number) => c.set(a[n] as string).lerp(this.a.set(b[n] as string), u)
    const num = (n: number) => (a[n] as number) + ((b[n] as number) - (a[n] as number)) * u
    mix(this.top.value, 1)
    mix(shared.uHaze.value, 2)
    fog.color.copy(shared.uHaze.value)
    shared.uSky.value.copy(this.top.value).lerp(shared.uHaze.value, 0.45)
    mix(this.sun.color, 3)
    shared.uSunColor.value.copy(this.sun.color)
    this.sun.intensity = num(4)
    mix(this.hemi.color, 5)
    mix(this.hemi.groundColor, 6)
    this.hemi.intensity = num(7)
    shared.uNight.value = num(8)
    this.renderer.toneMappingExposure = num(9)
    fog.density = 0.000118 + 0.00003 * shared.uNight.value
    // 해는 동쪽에서 떠서 남쪽을 지나 서쪽으로 진다.
    const day = (h - 6) / 13
    const arc = day * Math.PI
    this.real.value.set(Math.cos(arc), Math.sin(arc) * 0.85, 0.5).normalize()
    this.moon.value.set(-0.45, 0.42, 0.78).normalize()
    const lit = day > 0.03 && day < 0.985
    shared.uSun.value.copy(lit ? this.real.value : this.moon.value)
    if (shared.uSun.value.y < 0.2) {
      shared.uSun.value.y = 0.2
      shared.uSun.value.normalize()
    }
    this.clouds.material.color.copy(shared.uHaze.value).lerp(this.a.set('#ffffff'), 0.75 * (1 - shared.uNight.value)).multiplyScalar(1 - 0.45 * shared.uNight.value)
    this.clouds.material.opacity = 0.62 - 0.34 * shared.uNight.value
  }

  private m = new Matrix4()
  private q = new Quaternion()
  private v = new Vector3()
  private s = new Vector3()
  update(camera: Camera, time: number, range: number) {
    const { sun, focus } = this
    if (!this.lite) {
      // 그림자가 떨리지 않게 한 칸씩 옮긴다.
      const step = (range * 2) / 2048 * 8
      const x = Math.round(focus.x / step) * step
      const z = Math.round(focus.z / step) * step
      sun.target.position.set(x, focus.y, z)
      sun.position.copy(shared.uSun.value).multiplyScalar(2200).add(sun.target.position)
      const cam = sun.shadow.camera
      if (cam.right !== range) {
        Object.assign(cam, { left: -range, right: range, top: range, bottom: -range, near: 200, far: 4200 })
        cam.updateProjectionMatrix()
      }
    } else sun.position.copy(shared.uSun.value).multiplyScalar(100)
    const wrap = (v: number) => ((v % 13000) + 19500) % 13000 - 6500
    const near = camera.position
    camera.getWorldQuaternion(this.q)
    this.puffs.forEach((p, i) => {
      const x = near.x + wrap(p.x + time * 6 - near.x)
      const z = near.z + wrap(p.z - near.z)
      this.clouds.setMatrixAt(i, this.m.compose(this.v.set(x, p.y, z), this.q, this.s.set(p.s * 1.5, p.s, 1)))
    })
    this.clouds.instanceMatrix.needsUpdate = true
  }

  dispose() {
    this.dome.geometry.dispose()
    this.dome.material.dispose()
    this.stars.geometry.dispose()
    this.stars.material.dispose()
    this.clouds.geometry.dispose()
    this.clouds.material.map?.dispose()
    this.clouds.material.dispose()
    this.clouds.dispose()
    this.sun.shadow.dispose()
    this.sun.dispose()
  }
}
