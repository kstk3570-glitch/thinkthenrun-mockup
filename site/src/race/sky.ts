import { AmbientLight, BackSide, Color, DirectionalLight, FogExp2, HemisphereLight, Mesh, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial, SphereGeometry, Vector3, type Texture, type WebGLRenderer } from 'three'

export type Hour = 'day' | 'dusk' | 'night'
/** 모든 재질이 함께 쓰는 값 */
export const shared = { uNight: { value: 0 }, uTime: { value: 0 } }

type Look = { top: string; mid: string; low: string; sun: string; light: string; power: number; sky: string; earth: string; fill: number; fog: string; thick: number; night: number; dir: [number, number, number]; sea: string; exposure: number }
const LOOKS: Record<Hour, Look> = {
  day: { top: '#2f7fd6', mid: '#8cc4ee', low: '#dcebf2', sun: '#fff6df', light: '#fff1d6', power: 3.3, sky: '#bcd9f2', earth: '#8a8468', fill: 1.15, fog: '#c4dcea', thick: 0.00062, night: 0, dir: [-0.5, 0.72, 0.48], sea: '#1b7f96', exposure: 0.92 },
  dusk: { top: '#3b4c96', mid: '#e58a6c', low: '#ffc98a', sun: '#ffdf9a', light: '#ffb070', power: 3.1, sky: '#a9a3cf', earth: '#7c5a55', fill: 1.0, fog: '#e3a484', thick: 0.00078, night: 0.55, dir: [-0.8, 0.26, 0.54], sea: '#3c5f86', exposure: 1 },
  night: { top: '#070b1f', mid: '#16214a', low: '#34407a', sun: '#dfe8ff', light: '#93a9e6', power: 0.9, sky: '#3b4a86', earth: '#2a2840', fill: 0.95, fog: '#1b2450', thick: 0.0009, night: 1, dir: [0.45, 0.6, -0.5], sea: '#0c1c3c', exposure: 1.12 }
}

const SKY = /* glsl */ `
  uniform vec3 uTop, uMid, uLow, uSun, uDir; uniform float uNight, uTime, uDusk; varying vec3 vDir;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0., a = .5; for(int i=0;i<4;i++){ v += a*noise(p); p = p*2.03+7.; a *= .5; } return v; }
  void main(){
    vec3 d = normalize(vDir); float h = max(d.y, 0.);
    vec3 c = mix(uLow, uMid, smoothstep(0., .2, h)); c = mix(c, uTop, smoothstep(.1, .62, h));
    float s = max(dot(d, uDir), 0.);
    c += uSun * (pow(s, 7.) * .28 * uDusk + pow(s, 420.) * 1.3 + smoothstep(.99945, .9996, s) * 5.);
    vec2 q = d.xz / (h + .16);
    float cloud = smoothstep(.5, .82, fbm(q * 1.5 + uTime * .006)) * smoothstep(.02, .2, h);
    c = mix(c, mix(uSun, uMid, .35) * mix(1.05, .3, step(.9, uNight)), cloud * .62);
    if (uNight > .9) { vec2 g = vec2(atan(d.x, d.z) * 90., d.y * 120.); vec2 i = floor(g); float r = hash(i); c += step(.985, r) * smoothstep(.45, .0, length(fract(g) - .5)) * (1. - cloud) * smoothstep(.05,.3,h) * (.5 + .5 * sin(uTime * 2. + r * 900.)); }
    gl_FragColor = vec4(c, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

const SEA = /* glsl */ `
  uniform vec3 uSea, uLow, uMid, uSun, uDir, uFog; uniform float uTime, uThick; varying vec3 vWorld;
  vec3 wave(vec2 p){ vec2 g = vec2(0.); float f = .045, a = .5; for(int i=0;i<5;i++){ float an = float(i)*2.4; vec2 k = vec2(cos(an), sin(an)); g += k * cos(dot(p, k)*f*6.28 + uTime*(.9+float(i)*.45)) * a; f *= 1.83; a *= .74; } return normalize(vec3(-g.x*.085, 1., -g.y*.085)); }
  void main(){
    vec3 v = cameraPosition - vWorld; float far = length(v); v /= far;
    vec3 n = normalize(mix(wave(vWorld.xz), vec3(0,1,0), smoothstep(150., 1500., far) * .8));
    float fr = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.);
    vec3 r = reflect(-v, n);
    vec3 sky = mix(uLow, uMid, smoothstep(0., .35, r.y));
    vec3 c = mix(uSea, sky, clamp(fr * 1.05, 0., 1.)) + uSun * pow(max(dot(r, uDir), 0.), 240.) * 2.4;
    c = mix(c, uFog, 1. - exp(-pow(far * uThick, 2.)));
    gl_FragColor = vec4(c, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

export class Sky {
  readonly sun = new DirectionalLight()
  private fill = new HemisphereLight()
  private ambient = new AmbientLight('#ffffff', 0.12)
  private dome: Mesh<SphereGeometry, ShaderMaterial>
  private sea: Mesh<PlaneGeometry, ShaderMaterial>
  private dir = new Vector3()
  private env: Texture | null = null
  private reach: number

  constructor(private scene: Scene, private renderer: WebGLRenderer, lite: boolean) {
    const u = () => ({ uTop: { value: new Color() }, uMid: { value: new Color() }, uLow: { value: new Color() }, uSun: { value: new Color() }, uDir: { value: this.dir }, uNight: shared.uNight, uTime: shared.uTime, uDusk: { value: 1 }, uSea: { value: new Color() }, uFog: { value: new Color() }, uThick: { value: 0 } })
    const view = 'varying vec3 vDir; void main(){ vDir = position; gl_Position = (projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.)).xyww; }'
    this.dome = new Mesh(new SphereGeometry(10, 32, 20), new ShaderMaterial({ uniforms: u(), vertexShader: view, fragmentShader: SKY, side: BackSide, depthWrite: false }))
    this.dome.renderOrder = -2
    this.dome.frustumCulled = false
    this.sea = new Mesh(new PlaneGeometry(14000, 14000, 64, 64).rotateX(-Math.PI / 2), new ShaderMaterial({ uniforms: u(), vertexShader: 'varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: SEA }))
    scene.add(this.dome, this.sea, this.sun, this.sun.target, this.fill, this.ambient)
    scene.fog = new FogExp2('#ffffff', 0.0007)
    this.reach = lite ? 46 : 80
    this.sun.castShadow = true
    this.sun.shadow.mapSize.setScalar(lite ? 1024 : 2048)
    Object.assign(this.sun.shadow.camera, { left: -this.reach, right: this.reach, top: this.reach, bottom: -this.reach, near: 20, far: 620 })
    this.sun.shadow.normalBias = 0.06
    this.sun.shadow.bias = -0.0004
  }

  set(hour: Hour) {
    const l = LOOKS[hour]
    this.dir.set(...l.dir).normalize()
    for (const m of [this.dome.material, this.sea.material]) {
      const u = m.uniforms
      u.uTop.value.set(l.top)
      u.uMid.value.set(l.mid)
      u.uLow.value.set(l.low)
      u.uSun.value.set(l.sun)
      u.uSea.value.set(l.sea)
      u.uFog.value.set(l.fog)
      u.uThick.value = l.thick
      u.uDusk.value = hour === 'dusk' ? 1 : 0.35
    }
    shared.uNight.value = l.night
    this.sun.color.set(l.light)
    this.sun.intensity = l.power
    this.fill.color.set(l.sky)
    this.fill.groundColor.set(l.earth)
    this.fill.intensity = l.fill
    const fog = this.scene.fog as FogExp2
    fog.color.set(l.fog)
    fog.density = l.thick
    this.renderer.toneMappingExposure = l.exposure
    // 차체에 비칠 하늘
    const room = new Scene()
    const dome = new Mesh(this.dome.geometry, this.dome.material)
    dome.frustumCulled = false
    room.add(dome)
    const maker = new PMREMGenerator(this.renderer)
    this.env?.dispose()
    this.env = maker.fromScene(room, 0.02).texture
    maker.dispose()
    this.scene.environment = this.env
    this.scene.environmentIntensity = hour === 'night' ? 0.9 : 0.55
  }

  follow(x: number, y: number, z: number) {
    const k = (this.reach * 2) / this.sun.shadow.mapSize.x
    const sx = Math.round(x / k) * k
    const sz = Math.round(z / k) * k
    this.sun.target.position.set(sx, y, sz)
    this.sun.position.set(sx, y, sz).addScaledVector(this.dir, 300)
  }
}
