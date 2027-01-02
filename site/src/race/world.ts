import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, Quaternion, Scene, SphereGeometry, TorusGeometry, Vector3, type Material
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GRID, NODES, WALK, random, type IslandMap } from './map'
import { shared } from './sky'

const NOISE = /* glsl */ `
  float hash1(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float noise1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash1(i), hash1(i+vec2(1,0)), f.x), mix(hash1(i+vec2(0,1)), hash1(i+vec2(1,1)), f.x), f.y); }`

/** 표준 재질에 색과 빛 계산을 끼워 넣는다. 본문에서는 vAt(세계 좌표)을 쓸 수 있다. */
function shade(m: MeshStandardMaterial, name: string, o: { head?: string; vertHead?: string; vert?: string; color?: string; rough?: string; glow?: string }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${o.vertHead ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvec4 atW = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\natW = instanceMatrix * atW;\n#endif\nvAt = (modelMatrix * atW).xyz;\n${o.vert ?? ''}`)
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float uNight, uTime;\n${NOISE}\n${o.head ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.color ?? ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.rough ?? ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${o.glow ?? ''}`)
  }
  m.customProgramCacheKey = () => `race-${name}`
  return m
}

const tint = (g: BufferGeometry, color: string) => {
  const c = new Color(color)
  const n = g.attributes.position.count
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) c.toArray(a, i * 3)
  g.setAttribute('color', new BufferAttribute(a, 3))
  g.deleteAttribute('uv')
  return g.index ? g.toNonIndexed() : g
}
const box = (w: number, h: number, d: number, x: number, y: number, z: number, color: string) => tint(new BoxGeometry(w, h, d).translate(x, y, z), color)
const rod = (a: Vector3, b: Vector3, r: number, color: string, seg = 6) => {
  const d = b.clone().sub(a)
  const g = new CylinderGeometry(r, r, d.length(), seg)
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()))
  return tint(g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), color)
}
const V = (x: number, y: number, z: number) => new Vector3(x, y, z)

export class World {
  readonly group = new Group()
  /** 넘어뜨릴 수 있는 가로등 */
  private lamps!: InstancedMesh
  private pools!: InstancedMesh
  private fallen = new Map<number, { t: number; dx: number; dz: number }>()
  private wheel = new Group()
  private blades: Group[] = []
  private beam!: Mesh
  private plain = new MeshStandardMaterial({ vertexColors: true, roughness: 0.75 })
  private m = new Matrix4()
  private q = new Quaternion()

  constructor(private scene: Scene, readonly map: IslandMap, lite: boolean) {
    shade(this.plain, 'plain', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * uNight * .07;' })
    this.terrain(lite)
    this.roads()
    this.buildings()
    this.trees(lite)
    this.street()
    this.bridge()
    this.landmarks()
    scene.add(this.group)
  }
  private casters: Mesh[] = []
  /** 도시의 그림자를 켜고 끈다. 차의 그림자는 그대로 남는다. */
  shade(on: boolean) {
    for (const mesh of this.casters) mesh.castShadow = on
  }
  private add(mesh: Mesh, cast = true, receive = true) {
    mesh.castShadow = cast
    if (cast) this.casters.push(mesh)
    mesh.receiveShadow = receive
    mesh.matrixAutoUpdate = false
    mesh.updateMatrix()
    this.group.add(mesh)
    return mesh
  }

  private terrain(lite: boolean) {
    const { map } = this
    const skip = lite ? 2 : 1
    const nx = Math.floor((GRID.nx - 1) / skip) + 1
    const nz = Math.floor((GRID.nz - 1) / skip) + 1
    const pos = new Float32Array(nx * nz * 3)
    const col = new Float32Array(nx * nz * 3)
    const grass = new Color('#75924a')
    const dry = new Color('#a4a65e')
    const sand = new Color('#ecd3a0')
    const pave = new Color('#b9b5ad')
    const yard = new Color('#9a9a98')
    const c = new Color()
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const k = j * nx + i
        const g = j * skip * GRID.nx + i * skip
        const x = GRID.x0 + i * skip * GRID.step
        const z = GRID.z0 + j * skip * GRID.step
        const h = map.heights[g]
        const d = map.shore[g]
        const n = h > 0 ? map.near(x, z) : null
        // 길 밑의 땅은 살짝 낮춰 길 위로 솟지 않게 한다.
        pos.set([x, h - (n && n.edge.kind !== 'bridge' && n.dist < n.edge.half + WALK + 3 ? 0.3 : 0), z], k * 3)
        c.copy(grass).lerp(dry, Math.min(1, Math.max(0, (h - 14) / 46)))
        if (x > -400 && x < 400 && z > 95 && z < 645 && !(x > -185 && x < -15 && z > 295 && z < 445)) c.copy(pave)
        else if (x > 740 && z > 20) c.copy(yard)
        if (d < (z > 640 && x < 470 ? 82 : 26)) c.copy(sand)
        c.toArray(col, k * 3)
      }
    const index: number[] = []
    for (let j = 0; j < nz - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const k = j * nx + i
        if (Math.max(pos[k * 3 + 1], pos[k * 3 + 4], pos[(k + nx) * 3 + 1], pos[(k + nx) * 3 + 4]) < -5) continue
        index.push(k, k + nx, k + 1, k + 1, k + nx, k + nx + 1)
      }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(pos, 3))
    geo.setAttribute('color', new BufferAttribute(col, 3))
    geo.setIndex(index)
    geo.computeVertexNormals()
    const mat = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 'land', {
      color: 'float ln = noise1(vAt.xz * .09) * .6 + noise1(vAt.xz * .7) * .4; diffuseColor.rgb *= .84 + ln * .32; diffuseColor.rgb *= mix(1., .62, smoothstep(.7, .1, vAt.y));'
    })
    this.add(new Mesh(geo, mat), false)
  }

  private roads() {
    const { map } = this
    const pos: number[] = []
    const info: number[] = []
    const index: number[] = []
    const strips = { pos: [] as number[], index: [] as number[] }
    for (const e of map.edges) {
      const base = pos.length / 3
      const code = { city: 1, town: 0, wild: 0, port: 0, bridge: 0 }[e.kind]
      for (let i = 0; i < e.n; i++) {
        const [x, z, tx, tz] = map.at(e, i)
        for (const k of [-1, -0.5, 0, 0.5, 1]) {
          const o = k * e.half
          const px = x - tz * o
          const pz = z + tx * o
          pos.push(px, e.kind === 'bridge' ? e.pts[i * 3 + 1] + 0.05 : map.height(px, pz) + 0.05, pz)
          info.push(o, i * 5, e.half, (e.n - 1) * 5 + code * 10000)
        }
        if (i) for (let k = 0; k < 4; k++) {
          const a = base + (i - 1) * 5 + k
          index.push(a, a + 1, a + 5, a + 1, a + 6, a + 5)
        }
      }
      // 도심과 마을 인도
      if (e.kind === 'city' || e.kind === 'town')
        for (const side of [-1, 1]) {
          let start = -1
          for (let i = 3; i < e.n - 3; i++) {
            const [x, z, tx, tz] = map.at(e, i)
            const at = strips.pos.length / 3
            const w = e.kind === 'city' ? WALK : 2.2
            const lift = i === 3 || i === e.n - 4 ? 0.03 : 0.18
            for (const [o, y] of [[e.half, 0.02], [e.half + 0.02, lift], [e.half + w, lift], [e.half + w + 0.02, -0.3]]) {
              const px = x - tz * o * side
              const pz = z + tx * o * side
              strips.pos.push(px, map.height(px, pz) + y, pz)
            }
            if (start >= 0) for (let k = 0; k < 3; k++) {
              const a = at - 4 + k
              if (side > 0) strips.index.push(a, a + 1, a + 4, a + 1, a + 5, a + 4)
              else strips.index.push(a, a + 4, a + 1, a + 1, a + 4, a + 5)
            }
            start = i
          }
        }
    }
    // 교차로 모서리를 메우는 둥근 판
    for (const [name, [x, z]] of Object.entries(NODES)) {
      const links = map.links[name]
      if (!links) continue
      const r = Math.max(...links.map((l) => l.edge.half)) + (links.length > 2 ? 2 : 0)
      const base = pos.length / 3
      pos.push(x, map.height(x, z) + 0.03, z)
      info.push(0, 0, 99, 20000)
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2
        const px = x + Math.cos(a) * r
        const pz = z + Math.sin(a) * r
        pos.push(px, map.height(px, pz) + 0.03, pz)
        info.push(0, 0, 99, 20000)
        index.push(base, base + 1 + ((k + 1) % 24), base + 1 + k)
      }
      // 모퉁이 인도
      if (!links.some((l) => l.edge.kind === 'city' || l.edge.kind === 'town')) continue
      const city = links.some((l) => l.edge.kind === 'city')
      const at = strips.pos.length / 3
      const reach = (city ? 9 : 7.5) + (city ? WALK : 2.2)
      strips.pos.push(x, map.height(x, z) + 0.01, z)
      for (let k = 0; k < 32; k++) {
        const a = (k / 32) * Math.PI * 2
        // 네모에 가까운 둥근 판
        const q = city ? Math.min(1.36, 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)))) : 1
        const px = x + Math.cos(a) * reach * q
        const pz = z + Math.sin(a) * reach * q
        strips.pos.push(px, map.height(px, pz) + 0.01, pz)
        strips.index.push(at, at + 1 + ((k + 1) % 32), at + 1 + k)
      }
    }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
    geo.setAttribute('aRoad', new BufferAttribute(new Float32Array(info), 4))
    geo.setIndex(index)
    geo.computeVertexNormals()
    const mat = shade(new MeshStandardMaterial({ color: '#4a4c54', roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'road', {
      vertHead: 'attribute vec4 aRoad; varying vec4 vRoad;',
      vert: 'vRoad = aRoad;',
      head: 'varying vec4 vRoad; float mark;',
      color: /* glsl */ `
        float rn = noise1(vAt.xz * 1.3) * .5 + noise1(vAt.xz * 9.) * .5; diffuseColor.rgb *= .78 + rn * .4;
        float city = step(9999., vRoad.w); float len = mod(vRoad.w, 10000.); float ends = min(vRoad.y, len - vRoad.y); float hw = vRoad.z; float u = vRoad.x; float fw = fwidth(u) + .02;
        float inside = step(10.8, ends) * step(hw, 50.);
        float side = smoothstep(.1 + fw, .1, abs(abs(u) - hw + .7));
        float mid = smoothstep(.09 + fw, .09, abs(abs(u) - .2));
        float lane = city * smoothstep(.08 + fw, .08, abs(abs(u) - hw * .5)) * step(.5, fract(vRoad.y / 9.));
        mark = (side + lane) * inside; float yel = mid * inside;
        float zebra = city * step(10.6, ends) * step(ends, 13.6) * step(.5, fract(u / 1.3)) * step(abs(u), hw - .9);
        float wear = .72 + .28 * noise1(vAt.xz * 3.);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .87, .88), clamp(mark + zebra, 0., 1.) * wear);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .62, .12), yel * wear);`,
      rough: 'roughnessFactor -= noise1(vAt.xz * .25) * .22 * (.4 + uNight);'
    })
    this.add(new Mesh(geo, mat), false)
    const curb = new BufferGeometry()
    curb.setAttribute('position', new BufferAttribute(new Float32Array(strips.pos), 3))
    curb.setIndex(strips.index)
    curb.computeVertexNormals()
    this.add(new Mesh(curb, shade(new MeshStandardMaterial({ color: '#c9c4ba', roughness: 0.92, side: DoubleSide }), 'walk', { color: 'vec2 wp = abs(fract(vAt.xz / 1.2) - .5); diffuseColor.rgb *= (.9 + .12 * hash1(floor(vAt.xz / 1.2))) * (1. - .16 * smoothstep(.46, .49, max(wp.x, wp.y)));' })), false)
  }

  private buildings() {
    const { lots } = this.map
    const rnd = random(5)
    type Part = { m: Matrix4; c: Color; s: [number, number, number, number] }
    const parts: Part[] = []
    const roofs: Part[] = []
    const up = new Vector3(0, 1, 0)
    // kind: 0 유리 탑, 1 벽돌과 창, 2 집, 3 창고, 4 컨테이너
    const put = (list: Part[], x: number, y: number, z: number, w: number, h: number, d: number, turn: number, color: string, kind: number, seed: number) => list.push({ m: new Matrix4().compose(V(x, y, z), this.q.setFromAxisAngle(up, turn).clone(), V(w, h, d)), c: new Color(color), s: [kind, seed, 0, 0] })
    const GLASS = ['#5f7f9c', '#4c6d8c', '#7a93a8', '#516a78', '#8b8fb0']
    const WALL = ['#d9b796', '#e6d6bd', '#c98d72', '#b9c2c9', '#e9e4da', '#9fb0a6', '#d7a65f', '#a8a0b8']
    const HOME = ['#f3ead8', '#f0c9a5', '#d6e3e1', '#f6e3a8', '#e9b6a6', '#ffffff', '#bcd3c4']
    const TILE = ['#b5523c', '#8c4436', '#4f6a83', '#5c5f6b', '#3f7a72']
    const CRATE = ['#c8452f', '#2b6ea8', '#e0a22c', '#2f8a68', '#8a8f98', '#d8d4ca']
    const pick = (a: string[], t: number) => a[Math.floor(t * a.length) % a.length]
    for (const l of lots) {
      const y = this.map.height(l.x, l.z)
      const low = 3
      if (l.kind === 'tower') {
        const glass = l.h > 52
        const color = glass ? pick(GLASS, l.tint) : pick(WALL, l.tint)
        const kind = glass ? 0 : 1
        put(parts, l.x, y - low, l.z, l.w, l.h * (glass ? 0.16 : 1) + low, l.d, 0, glass ? pick(WALL, l.seed) : color, glass ? 1 : kind, l.seed)
        if (glass) {
          put(parts, l.x, y, l.z, l.w * 0.8, l.h * 0.8, l.d * 0.8, 0, color, 0, l.seed)
          put(parts, l.x, y, l.z, l.w * 0.58, l.h, l.d * 0.58, 0, color, 0, l.seed + 0.3)
          if (l.h > 90) put(parts, l.x, y + l.h, l.z, 1, 18, 1, 0, '#d8dce2', 3, 0.5)
        } else for (let k = 0; k < 3; k++) put(parts, l.x + (rnd() - 0.5) * l.w * 0.6, y + l.h, l.z + (rnd() - 0.5) * l.d * 0.6, 2 + rnd() * 4, 1.5 + rnd() * 2, 2 + rnd() * 3, 0, '#9a9a9a', 3, 0.5)
      } else if (l.kind === 'house') {
        put(parts, l.x, y - low, l.z, l.w, l.h + low, l.d, l.turn, pick(HOME, l.tint), 2, l.seed)
        put(roofs, l.x, y + l.h, l.z, l.w + 1.4, 2.6 + l.seed * 1.4, l.d + 1.6, l.turn, pick(TILE, l.seed), 3, l.seed)
      } else if (l.kind === 'shed') {
        put(parts, l.x, y - low, l.z, l.w, l.h + low, l.d, l.turn, pick(['#c9ccd0', '#8fb0bd', '#d9c7a2'], l.tint), 3, l.seed)
        put(roofs, l.x, y + l.h, l.z, l.w + 0.8, 3, l.d + 0.8, l.turn, '#8b9299', 3, l.seed)
      } else for (let k = 0; k * 2.6 < l.h - 0.1; k++) put(parts, l.x, y + k * 2.6, l.z, l.w, 2.55, l.d, l.turn, pick(CRATE, l.tint + k * 0.37), 4, l.seed)
    }
    const geo = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
    const prism = new BufferGeometry()
    const P = [[-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 1, 0], [-0.5, 1, 0], [0.5, 0, -0.5], [-0.5, 0, -0.5]]
    prism.setAttribute('position', new BufferAttribute(new Float32Array([0, 1, 2, 0, 2, 3, 4, 5, 3, 4, 3, 2, 1, 4, 2, 5, 0, 3].flatMap((i) => P[i])), 3))
    prism.computeVertexNormals()
    const mat = shade(new MeshStandardMaterial({ roughness: 0.85, metalness: 0 }), 'house', {
      vertHead: 'attribute vec4 aKind; varying vec4 vKind; varying vec3 vSize, vSpot, vFace;',
      vert: 'vKind = aKind; vSize = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vSpot = position * vSize; vFace = normal;',
      head: 'varying vec4 vKind; varying vec3 vSize, vSpot, vFace; float win, lit; vec3 lampc;',
      color: /* glsl */ `
        win = 0.; lit = 0.; lampc = vec3(1., .78, .48);
        bool wall = abs(vFace.y) < .5; float u = abs(vFace.x) > .5 ? vSpot.z : vSpot.x; float wide = abs(vFace.x) > .5 ? vSize.z : vSize.x; float v = vSpot.y - 3.;
        float kind = floor(vKind.x + .5);
        if (wall && kind < 2.5) {
          float cw = kind < .5 ? 1.7 : kind < 1.5 ? 3.2 : 3.4; float chh = kind < .5 ? 3.8 : 3.4; float base = kind < .5 ? 3. : kind < 1.5 ? 4.6 : .0;
          float cols = max(1., floor(wide / cw)); vec2 g = vec2((u / wide + .5) * cols, (v - base) / chh); vec2 id = floor(g); vec2 f = fract(g);
          vec2 gap = kind < .5 ? vec2(.05, .09) : kind < 1.5 ? vec2(.2, .22) : vec2(.29, .28);
          vec2 fw = max(fwidth(g), vec2(.001)); vec2 a = smoothstep(gap - fw * .6, gap + fw * .6, f) * smoothstep(gap - fw * .6, gap + fw * .6, 1. - f);
          float mean = (1. - 2. * gap.x) * (1. - 2. * gap.y); win = mix(a.x * a.y, mean, smoothstep(.35, 1.1, max(fw.x, fw.y))) * step(0., g.y) * step(v, vSize.y - 3.8);
          float r = hash1(id + vKind.y * 91. + vFace.xz * 17.);
          lit = step(1. - (kind < .5 ? .3 : .42), r); lampc = mix(vec3(1., .74, .42), vec3(.85, .92, 1.), step(.9, hash1(id * 3.1 + vKind.y)));
          if (kind > .5 && kind < 1.5 && v < 4.4) {
            float sh = (u / wide + .5) * max(1., floor(wide / 7.)); float sid = floor(sh); float sf = fract(sh);
            vec3 sc = .5 + .5 * cos(6.283 * (hash1(vec2(sid, vKind.y * 77.)) + vec3(0., .33, .6)));
            win = step(.07, sf) * step(sf, .93) * step(.35, v) * step(v, 2.9); lit = .42; lampc = vec3(1., .8, .52) * (.7 + .5 * hash1(vec2(sid, vKind.y * 31.)));
            if (v > 2.9 && v < 3.9) { diffuseColor.rgb = mix(sc, vec3(.9), .18) * .8; }
          }
          vec3 pane = kind < .5 ? diffuseColor.rgb * .42 : vec3(.1, .14, .18);
          diffuseColor.rgb *= .92 + .14 * noise1(vec2(u, v) * .35);
          diffuseColor.rgb = mix(diffuseColor.rgb, pane * (.75 + .5 * r), win);
        } else if (wall && kind > 3.5) { diffuseColor.rgb *= .8 + .2 * smoothstep(.2, .5, abs(fract(u / .42) - .5) * 2.); }
        else if (wall) { diffuseColor.rgb *= .88 + .12 * step(.5, fract(u / 1.1)); }
        diffuseColor.rgb *= mix(.72, 1., smoothstep(0., 5., vSpot.y - 2.4));`,
      rough: 'roughnessFactor = mix(roughnessFactor, .12, win); ',
      glow: 'totalEmissiveRadiance += lampc * win * lit * smoothstep(.2, 1., uNight) * 1.15 + diffuseColor.rgb * uNight * .05;'
    })
    for (const [g, list] of [[geo, parts], [prism, roofs]] as const) {
      const mesh = new InstancedMesh(g, mat, list.length)
      const kinds = new Float32Array(list.length * 4)
      list.forEach((p, i) => {
        mesh.setMatrixAt(i, p.m)
        mesh.setColorAt(i, p.c)
        kinds.set(p.s, i * 4)
      })
      g.setAttribute('aKind', new InstancedBufferAttribute(kinds, 4))
      mesh.frustumCulled = false
      this.add(mesh)
    }
  }

  private trees(lite: boolean) {
    const round = mergeGeometries([tint(new CylinderGeometry(0.16, 0.26, 2.6, 6).translate(0, 1.3, 0), '#7a5a40'), tint(new IcosahedronGeometry(1.9, 1).scale(1, 0.95, 1).translate(0, 4, 0), '#5f9441'), tint(new IcosahedronGeometry(1.35, lite ? 0 : 1).translate(1, 3.3, 0.5), '#578a3c'), tint(new IcosahedronGeometry(1.2, lite ? 0 : 1).translate(-0.9, 4.9, -0.3), '#6da24b')])
    const pine = mergeGeometries([tint(new CylinderGeometry(0.15, 0.24, 2, 6).translate(0, 1, 0), '#6b4d38'), ...[[2, 2.8, 2.6], [1.55, 2.5, 4.3], [1, 2.3, 6]].map(([r, h, y]) => tint(new ConeGeometry(r, h, 8).translate(0, y, 0), '#3c6b47'))])
    const leaf = (a: number) => {
      const g = new PlaneGeometry(0.75, 3, 1, lite ? 3 : 4).translate(0, 1.5, 0)
      const p = g.attributes.position
      for (let i = 0; i < p.count; i++) {
        const t = p.getY(i) / 3
        p.setXYZ(i, p.getX(i) * (1 - t * 0.75), 5.9 + Math.sin(t * 2.2) * 0.8 - t * t * 1.5, t * 2.9)
      }
      return tint(g.rotateY(a), '#5b9a4a')
    }
    const palm = mergeGeometries([rod(V(0, 0, 0), V(0.35, 3, 0), 0.19, '#a08660'), rod(V(0.35, 3, 0), V(0, 6, 0), 0.15, '#a08660'), ...Array.from({ length: 8 }, (_, i) => leaf((i / 8) * Math.PI * 2))])
    palm.computeVertexNormals()
    const mat = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: DoubleSide }), 'tree', {
      color: 'diffuseColor.rgb *= .8 + .4 * hash1(floor(vAt.xz * .12)) ;',
      glow: 'totalEmissiveRadiance += diffuseColor.rgb * uNight * .05;'
    })
    // 칸마다 나눠 담아 보이지 않는 곳은 그리지 않는다.
    const tiles = new Map<string, number[]>()
    this.map.trees.forEach((t, i) => {
      const id = `${t.kind},${Math.floor(t.x / 320)},${Math.floor(t.z / 320)}`
      tiles.has(id) ? tiles.get(id)!.push(i) : tiles.set(id, [i])
    })
    const rnd = random(9)
    for (const [id, list] of tiles) {
      const mesh = new InstancedMesh([round, pine, palm][+id[0]], mat, list.length)
      list.forEach((v, i) => {
        const t = this.map.trees[v]
        this.m.compose(V(t.x, this.map.height(t.x, t.z) - 0.1, t.z), this.q.setFromAxisAngle(V(0, 1, 0), rnd() * 6.28), V(t.s, t.s * (0.9 + rnd() * 0.25), t.s))
        mesh.setMatrixAt(i, this.m)
      })
      mesh.computeBoundingSphere()
      this.add(mesh, !lite || id[0] !== '1', false)
    }
  }

  private lampAt(i: number, fall = 0, dx = 0, dz = 0) {
    const l = this.map.lamps[i]
    this.q.setFromAxisAngle(V(0, 1, 0), l.turn)
    if (fall) this.q.premultiply(new Quaternion().setFromAxisAngle(V(dz, 0, -dx).normalize(), fall))
    this.m.compose(V(l.x, this.map.height(l.x, l.z), l.z), this.q, V(1, 1, 1))
    this.lamps.setMatrixAt(i, this.m)
  }
  private street() {
    const list = this.map.lamps
    // 등은 길 쪽(-Z)으로 뻗는다.
    const head = tint(new BoxGeometry(0.34, 0.1, 0.9).translate(0, 7.05, -1.9), '#fff3d0')
    const geo = mergeGeometries([rod(V(0, 0, 0), V(0, 6.6, 0), 0.085, '#4b505c'), rod(V(0, 6.6, 0), V(0, 7.15, -1.7), 0.065, '#4b505c'), box(0.44, 0.1, 1.1, 0, 7.16, -1.9, '#4b505c'), head, box(0.34, 0.7, 0.34, 0, 0.35, 0, '#4b505c')])
    const mat = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), 'lamp', { glow: 'totalEmissiveRadiance += step(.8, vColor.r) * vec3(1., .8, .5) * uNight * 4.;' })
    this.lamps = new InstancedMesh(geo, mat, list.length)
    list.forEach((_, i) => this.lampAt(i))
    this.lamps.frustumCulled = false
    this.add(this.lamps, false, false)
    // 길바닥에 떨어지는 불빛
    const disc = new PlaneGeometry(15, 15).rotateX(-Math.PI / 2)
    const glow = new MeshBasicMaterial({ color: '#ffb765', transparent: true, blending: AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })
    glow.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, shared)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz / 7.5;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; uniform float uNight;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat k = max(0., 1. - length(vP)); diffuseColor.a = k * k * .5 * smoothstep(.3, 1., uNight);')
    }
    this.pools = new InstancedMesh(disc, glow, list.length)
    list.forEach((l, i) => {
      const x = l.x - Math.sin(l.turn) * 2.6
      const z = l.z - Math.cos(l.turn) * 2.6
      const h = (a: number, b: number) => this.map.height(x + a, z + b)
      const n = V(h(-4, 0) - h(4, 0), 8, h(0, -4) - h(0, 4)).normalize()
      this.pools.setMatrixAt(i, this.m.compose(V(x, h(0, 0) + 0.14, z), this.q.setFromUnitVectors(V(0, 1, 0), n), V(1, 1, 1)))
    })
    this.pools.frustumCulled = false
    this.add(this.pools, false, false)
  }
  /** 차에 받힌 가로등을 넘어뜨린다. 새로 넘어졌으면 true */
  knock(x: number, z: number, dx: number, dz: number) {
    let hit = false
    this.map.lamps.forEach((l, i) => {
      if (Math.abs(l.x - x) > 1.5 || Math.abs(l.z - z) > 1.5 || this.fallen.has(i)) return
      this.fallen.set(i, { t: 0, dx, dz })
      hit = true
    })
    return hit
  }

  private bridge() {
    const e = this.map.edges.find((v) => v.kind === 'bridge')!
    const parts: BufferGeometry[] = []
    for (let i = 0; i < e.n - 1; i++) {
      const [x, z] = this.map.at(e, i)
      const [x2, z2] = this.map.at(e, i + 1)
      const y = e.pts[i * 3 + 1]
      const y2 = e.pts[i * 3 + 4]
      const l = Math.hypot(x2 - x, z2 - z)
      const turn = Math.atan2(x2 - x, z2 - z)
      const open = i > 3 && i < e.n - 5
      const at = (g: BufferGeometry) => g.rotateX(-Math.atan2(y2 - y, l)).rotateY(turn).translate((x + x2) / 2, (y + y2) / 2, (z + z2) / 2)
      parts.push(at(box(e.half * 2 + 1.6, 1, l + 0.15, 0, -0.52, 0, '#8d919a')))
      if (open) for (const s of [-1, 1]) {
        parts.push(at(box(0.3, 0.75, l + 0.1, s * (e.half + 0.5), 0.37, 0, '#e8e6e0')), at(box(0.12, 0.1, l + 0.1, s * (e.half + 0.5), 1.1, 0, '#d8452f')))
        if (i % 2) parts.push(at(box(0.12, 0.5, 0.12, s * (e.half + 0.5), 0.9, 0, '#d8452f')))
      }
      if (!open && y - this.map.height(x, z) > 0.3) parts.push(at(box(e.half * 2, 4, l, 0, -3, 0, '#8d919a')))
    }
    // 주탑 둘과 매단 줄
    for (const t of [0.32, 0.68]) {
      const i = Math.round((e.n - 1) * t)
      const [x, z, tx, tz] = this.map.at(e, i)
      const y = e.pts[i * 3 + 1]
      for (const s of [-1, 1]) {
        const px = x - tz * (e.half + 1.6) * s
        const pz = z + tx * (e.half + 1.6) * s
        const peak = V(x - tz * (e.half - 2.4) * s, y + 46, z + tx * (e.half - 2.4) * s)
        parts.push(rod(V(px, -8, pz), V(px, y + 2, pz), 1.5, '#d9d6cf', 10), rod(V(px, y + 2, pz), peak, 1.05, '#e8e6e0', 10))
        for (let k = -9; k <= 9; k++) {
          if (!k) continue
          const j = i + k * 2
          if (j < 2 || j > e.n - 3) continue
          const [cx, cz, ux, uz] = this.map.at(e, j)
          parts.push(rod(peak.clone().setY(peak.y - 2 - (9 - Math.abs(k)) * 1.6), V(cx - uz * (e.half + 0.5) * s, e.pts[j * 3 + 1] + 0.6, cz + ux * (e.half + 0.5) * s), 0.07, '#f4efe2', 4))
        }
      }
      parts.push(rod(V(x - tz * 7, y + 30, z + tx * 7), V(x + tz * 7, y + 30, z - tx * 7), 0.8, '#d8452f', 8))
    }
    this.add(new Mesh(mergeGeometries(parts), this.plain))
  }

  private landmarks() {
    const { map } = this
    const parts: BufferGeometry[] = []
    const Y = (x: number, z: number) => map.height(x, z)
    // 대관람차: 조개껍데기처럼 부챗살이 퍼진 바퀴
    const wx = -90
    const wz = 700
    const wy = Y(wx, wz)
    const R = 29
    const spin: BufferGeometry[] = []
    const COL = ['#ef5b4c', '#f5b23c', '#3aa6a0', '#4a79d1', '#e77fae', '#f3efe6']
    for (const s of [-1.6, 1.6]) {
      spin.push(tint(new TorusGeometry(R, 0.28, 6, 64).translate(0, 0, s), '#f3efe6'), tint(new TorusGeometry(R * 0.62, 0.16, 5, 48).translate(0, 0, s), '#f5b23c'))
      for (let k = 0; k < 16; k++) spin.push(rod(V(0, 0, s), V(Math.cos((k / 16) * 6.283) * R, Math.sin((k / 16) * 6.283) * R, s), 0.1, '#f3efe6', 4))
      for (const d of [-1, 1]) parts.push(rod(V(wx, wy + R + 5, wz + s * 1.7), V(wx + d * 13, wy, wz + s * 4), 0.55, '#e9e4da', 8))
    }
    spin.push(tint(new CylinderGeometry(1.5, 1.5, 6, 16).rotateX(Math.PI / 2), '#ef5b4c'))
    const body = this.add(new Mesh(mergeGeometries(spin), this.glowing))
    body.matrixAutoUpdate = true
    this.wheel.add(body)
    for (let k = 0; k < 16; k++) {
      const pod = new Mesh(mergeGeometries([tint(new SphereGeometry(1.45, 12, 8).translate(0, -1.7, 0), COL[k % 6]), box(0.14, 1.2, 0.14, 0, -0.3, 0, '#f3efe6')]), this.glowing)
      const a = (k / 16) * 6.283
      pod.position.set(Math.cos(a) * R, Math.sin(a) * R, 0)
      pod.castShadow = true
      this.wheel.add(pod)
    }
    this.wheel.position.set(wx, wy + R + 5, wz)
    this.group.add(this.wheel)
    map.addLot({ x: wx, z: wz, w: 28, d: 15, h: 8, turn: 0, kind: 'tower', seed: 0, tint: 0 })
    parts.push(box(30, 0.5, 15, wx, wy + 0.1, wz, '#b98e62'))
    // 바닷가 가판대와 파라솔
    const rnd = random(21)
    for (let k = 0; k < 26; k++) {
      const x = -760 + k * 44 + rnd() * 12
      const z = 690 + rnd() * 16
      if (map.inland(x, z) < 16 || Math.abs(x - wx) < 36 || map.ramps.some((r) => Math.hypot(r.x - x, r.z - z) < 40)) continue
      const y = Y(x, z)
      if (k % 4 === 0) {
        parts.push(box(5, 2.6, 3.4, x, y + 1.3, z, '#f3efe6'), box(5.6, 0.3, 4.6, x, y + 2.9, z - 0.4, COL[k % 5]), box(3.6, 1, 0.1, x, y + 1.7, z - 1.72, '#3b3f4a'))
        map.addLot({ x, z, w: 5, d: 3.4, h: 3, turn: 0, kind: 'tower', seed: 0, tint: 0 })
      } else parts.push(rod(V(x, y, z), V(x, y + 2.5, z), 0.05, '#f3efe6', 5), tint(new ConeGeometry(1.9, 0.7, 10).translate(x, y + 2.6, z), COL[k % 5]), box(0.8, 0.25, 2, x + 1.4, y + 0.3, z, '#f3efe6'))
    }
    // 등대
    const [lx, lz] = [1120, 605]
    const ly = Y(lx, lz)
    for (let k = 0; k < 6; k++) parts.push(tint(new CylinderGeometry(3.6 - k * 0.3 - 0.3, 3.6 - k * 0.3, 5, 20).translate(lx, ly + 2.5 + k * 5, lz), k % 2 ? '#e0533f' : '#f6f2e8'))
    parts.push(tint(new CylinderGeometry(3, 3, 0.5, 20).translate(lx, ly + 30.2, lz), '#3b3f4a'), tint(new ConeGeometry(2.3, 2.4, 16).translate(lx, ly + 35, lz), '#e0533f'))
    this.add(new Mesh(tint(new CylinderGeometry(1.5, 1.5, 3.2, 14).translate(lx, ly + 32.2, lz), '#fff0c0'), this.glowing), false)
    map.addLot({ x: lx, z: lz, w: 7, d: 7, h: 30, turn: 0, kind: 'tower', seed: 0, tint: 0 })
    this.beam = new Mesh(new ConeGeometry(16, 210, 20, 1, true).translate(0, -105, 0).rotateZ(Math.PI / 2), new MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false }))
    this.beam.position.set(lx, ly + 32.2, lz)
    this.group.add(this.beam)
    // 부두 기중기와 화물선
    for (const [cx, cz] of [[1190, 60], [1196, 190], [1188, 320]]) {
      const y = Y(cx, cz)
      for (const a of [-7, 7]) for (const b of [-6, 6]) parts.push(rod(V(cx + a, y, cz + b), V(cx + a, y + 34, cz + b * 0.7), 0.55, '#2b8f9b'))
      parts.push(box(16, 1.2, 1.2, cx, y + 20, cz - 5, '#2b8f9b'), box(16, 1.2, 1.2, cx, y + 20, cz + 5, '#2b8f9b'), box(84, 1.8, 3, cx + 24, y + 35, cz, '#f5b23c'), rod(V(cx, y + 35, cz), V(cx, y + 52, cz), 0.7, '#2b8f9b'), rod(V(cx, y + 52, cz), V(cx + 62, y + 36, cz), 0.2, '#e9e4da'), rod(V(cx, y + 52, cz), V(cx - 16, y + 36, cz), 0.2, '#e9e4da'), box(5, 3, 4, cx + 8, y + 32.5, cz, '#f3efe6'))
      map.addLot({ x: cx, z: cz, w: 16, d: 14, h: 30, turn: 0, kind: 'tower', seed: 0, tint: 0 })
    }
    parts.push(box(26, 12, 168, 1312, 2, 190, '#27405f'), box(26.4, 1.2, 168.4, 1312, 7.4, 190, '#e0533f'), box(22, 17, 16, 1312, 16, 262, '#f3efe6'), box(23, 1.6, 10, 1312, 21, 256, '#3b3f4a'), box(5, 7, 5, 1312, 28, 264, '#e0533f'))
    for (let a = 0; a < 3; a++) for (let b = 0; b < 9; b++) for (let c = 0; c < 1 + Math.floor(rnd() * 3.9); c++) parts.push(box(6.6, 2.5, 13, 1305 + a * 7, 9.3 + c * 2.6, 116 + b * 14, ['#c8452f', '#2b6ea8', '#e0a22c', '#2f8a68', '#d8d4ca'][Math.floor(rnd() * 5)]))
    // 언덕 풍차
    for (const [x, z] of [[-870, -455], [-740, -510], [-690, -610], [140, -660], [300, -770]]) {
      const y = Y(x, z)
      parts.push(tint(new CylinderGeometry(0.7, 1.5, 42, 12).translate(x, y + 21, z), '#f4f4f2'), box(2, 2.2, 5, x, y + 42, z, '#f4f4f2'))
      const fan = new Group()
      fan.add(new Mesh(mergeGeometries([tint(new SphereGeometry(1.2, 12, 8), '#e0533f'), ...[0, 1, 2].map((k) => tint(new ConeGeometry(1, 19, 4).scale(1, 1, 0.2).translate(0, 10, 0).rotateZ((k * 2 * Math.PI) / 3), '#f7f7f5'))]), this.plain))
      fan.position.set(x, y + 42, z + 3.2)
      this.blades.push(fan)
      this.group.add(fan)
      map.addLot({ x, z, w: 2.6, d: 2.6, h: 40, turn: 0, kind: 'tower', seed: 0, tint: 0 })
    }
    // 뛰어오르는 발판
    for (const r of map.ramps) {
      const g = new BufferGeometry()
      const [w, l, h] = [r.w / 2, r.l / 2, r.h]
      const p = [[-w, 0, l], [w, 0, l], [w, h, -l], [-w, h, -l], [-w, -1, l], [w, -1, l], [w, -1, -l], [-w, -1, -l]]
      g.setAttribute('position', new BufferAttribute(new Float32Array([0, 1, 2, 0, 2, 3, 6, 7, 3, 6, 3, 2, 5, 6, 2, 5, 2, 1, 7, 4, 0, 7, 0, 3].flatMap((i) => p[i])), 3))
      g.computeVertexNormals()
      tint(g, '#f5b23c')
      const c = g.attributes.color as BufferAttribute
      for (let i = 6; i < 24; i++) c.setXYZ(i, 0.05, 0.05, 0.07)
      const stripes: BufferGeometry[] = [g]
      for (let k = 0; k < 3; k++) for (const s of [-1, 1]) stripes.push(tint(new BoxGeometry(w * 0.95, 0.06, 0.9).rotateY(s * 0.6).rotateX(Math.atan2(h, r.l)).translate(s * w * 0.42, ((k + 0.5) / 3) * h + 0.05, l - ((k + 0.5) / 3) * r.l), '#2a2c36'))
      parts.push(mergeGeometries(stripes).rotateY(r.turn).translate(r.x, Y(r.x, r.z) + 0.06, r.z))
    }
    this.add(new Mesh(mergeGeometries(parts), this.plain))
  }
  private glowing = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), 'glowing', { glow: 'totalEmissiveRadiance += diffuseColor.rgb * uNight * (.75 + .35 * sin(uTime * 2. + vAt.y * .5 + vAt.x * .3));' })

  update(dt: number, px: number, pz: number) {
    this.wheel.rotation.z += dt * 0.07
    this.wheel.children.forEach((c, i) => i && (c.rotation.z = -this.wheel.rotation.z))
    for (const b of this.blades) b.rotation.z -= dt * 0.9
    this.beam.rotation.y += dt * 0.5
    ;(this.beam.material as MeshBasicMaterial).opacity = Math.max(0, shared.uNight.value - 0.4) * 0.16
    for (const [i, f] of this.fallen) {
      f.t += dt
      const l = this.map.lamps[i]
      if (f.t > 20 && Math.hypot(l.x - px, l.z - pz) > 120) {
        this.fallen.delete(i)
        this.lampAt(i)
      } else if (f.t < 1.2) this.lampAt(i, Math.min(1.5, f.t * f.t * 3.4), f.dx, f.dz)
      else continue
      this.lamps.instanceMatrix.needsUpdate = true
    }
  }
  dispose() {
    this.scene.traverse((o) => {
      const m = o as Mesh
      m.geometry?.dispose()
      for (const a of [m.material].flat() as (Material | undefined)[]) a?.dispose()
    })
  }
}
