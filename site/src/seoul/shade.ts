import { AdditiveBlending, CanvasTexture, Color, DoubleSide, FogExp2, LinearMipmapLinearFilter, MeshLambertMaterial, SRGBColorSpace, ShaderMaterial, UniformsLib, UniformsUtils, Vector3, type MeshLambertMaterialParameters } from 'three'

/** 모든 재질이 함께 읽는 값 */
export const shared = {
  uNight: { value: 0 },
  uTime: { value: 0 },
  uSky: { value: new Color('#8ec9ee') },
  uHaze: { value: new Color('#d8ecf5') },
  uSun: { value: new Vector3(0, 1, 0) },
  uSunColor: { value: new Color('#ffffff') }
}
export const fog = new FogExp2('#d8ecf5', 0.000125)

const HASH = /* glsl */ `
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`
const UNIFORMS = 'uniform float uNight; uniform float uTime; uniform vec3 uSky; uniform vec3 uHaze;'

type Patch = { vertex?: string; vertexMain?: string; position?: string; fragment?: string; color?: string; glow?: string }

function lambert(key: string, params: MeshLambertMaterialParameters, patch: Patch) {
  const material = new MeshLambertMaterial(params)
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uTime; uniform float uNight;\n${patch.vertex ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${patch.position ?? ''}`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>\n${patch.vertexMain ?? ''}`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${UNIFORMS}\n${HASH}\n${patch.fragment ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${patch.color ?? ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${patch.glow ?? ''}`)
  }
  material.customProgramCacheKey = () => key
  return material
}

/** 건물 벽의 창문, 옥상, 밤의 불빛을 계산으로 그립니다. */
export const buildingMaterial = () =>
  lambert('seoul-building', { vertexColors: true }, {
    vertex: 'attribute vec2 aWall; attribute vec4 aInfo; varying vec2 vWall; varying vec4 vInfo;',
    vertexMain: 'vWall = aWall; vInfo = aInfo;',
    fragment: /* glsl */ `varying vec2 vWall; varying vec4 vInfo;
      vec3 gGlow;
      float edge(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x); }`,
    color: /* glsl */ `
      gGlow = vec3(0.);
      float kind = floor(vInfo.x * 255. + .5), seed = floor(vInfo.y * 255. + .5) / 255., roof = vInfo.w;
      if (roof > .5) {
        float n = noise(vWall * .35 + seed);
        diffuseColor.rgb *= .86 + .22 * n;
        gGlow += vec3(.55, .6, .8) * .018;
      } else if (kind < 5.5) {
        // 창 한 칸의 크기(가로, 세로)와 창이 차지하는 범위
        vec2 cell = kind < .5 ? vec2(2.7, 3.1) : kind < 1.5 ? vec2(3.6, 2.9) : kind < 2.5 ? vec2(1.9, 3.7) : kind < 3.5 ? vec2(2.5, 3.3) : vec2(3.2, 3.6);
        vec4 win = kind < .5 ? vec4(.24, .74, .34, .78) : kind < 1.5 ? vec4(.08, .92, .3, .82) : kind < 2.5 ? vec4(.05, .95, .2, .97) : kind < 3.5 ? vec4(.1, .9, .3, .84) : vec4(.07, .93, .32, .82);
        vec2 p = vWall / cell, w = fwidth(p);
        float blur = clamp(max(w.x, w.y) * 1.6 - .35, 0., 1.);
        vec2 f = fract(p);
        float mask = edge(f.x, win.x, win.y, w.x * .7) * edge(f.y, win.z, win.w, w.y * .7);
        float full = (win.y - win.x) * (win.w - win.z);
        mask = mix(mask, full, blur);
        float top = vInfo.z * 255. * 2.;
        mask *= step(vWall.y, top - .7) * step(.2, vWall.y);
        float store = (kind < .5 || (kind > 1.5 && kind < 3.5)) ? step(vWall.y, 3.3) * step(0., vWall.y) : 0.;
        vec3 glass = mix(vec3(.07, .09, .11), uSky * .5 + .05, .28 + .3 * hash(floor(p) + seed * 91.));
        if (kind > 1.5 && kind < 2.5) {
          // 유리 빌딩마다 색이 다르고, 위로 갈수록 하늘이 많이 비친다.
          vec3 tone = seed < .3 ? vec3(.62, .86, .9) : seed < .5 ? vec3(.5, .62, .7) : seed < .68 ? vec3(.86, .78, .62) : seed < .85 ? vec3(.66, .8, .74) : vec3(.9, .93, .95);
          glass = mix(glass * .8, uSky, .22 + .4 * clamp(vWall.y / 180., 0., 1.)) * tone;
        }
        diffuseColor.rgb = mix(diffuseColor.rgb, glass, mask * (1. - store));
        // 층 사이 띠
        diffuseColor.rgb *= 1. - .1 * (1. - blur) * smoothstep(.08, .0, f.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, glass * 1.15, store * .7 * edge(fract(vWall.x / 4.2), .06, .94, .02));
        // 멀어지면 창 여러 칸을 묶어 반짝임을 남긴다.
        float lod = exp2(floor(log2(max(1., max(w.x, w.y) * 2.2))));
        vec2 id = floor(p / lod);
        float r = hash(id + floor(seed * 255. + .5) * 7.);
        float lit = kind < .5 ? .34 : kind < 1.5 ? .36 : kind < 2.5 ? .12 + .34 * fract(seed * 13.) : kind < 3.5 ? .26 : .06;
        // 사무실은 층 단위로 불이 꺼져 있다.
        if (kind > 1.5 && kind < 3.5) lit *= step(.38, hash(vec2(id.y, seed * 511.))) * 1.5;
        float on = smoothstep(lit, lit - .06, r);
        vec3 tint = mix(vec3(1., .52, .2), vec3(1., .78, .48), fract(r * 37.));
        if (kind > 1.5 && kind < 2.5) tint = mix(tint, vec3(.72, .84, 1.), .2 + .5 * fract(seed * 29.));
        gGlow += tint * on * mask * (1. - store) * uNight * (.14 + .62 * pow(fract(r * 91.), 1.6)) * mix(1., 1.25, blur);
        gGlow += mix(vec3(1., .8, .5), vec3(1., .55, .6), hash(vec2(floor(vWall.x / 4.2), seed * 77.))) * store * uNight * .75 * step(.25, hash(vec2(floor(vWall.x / 4.2), seed * 33.)));
        // 아래쪽은 그늘지고, 밤에는 가로등 빛을 받는다.
        float foot = clamp(1. - vWall.y / 14., 0., 1.);
        diffuseColor.rgb *= 1. - .3 * foot * foot;
        gGlow += diffuseColor.rgb * vec3(1., .7, .4) * foot * foot * uNight * .6;
      } else if (kind > 5.5) {
        diffuseColor.rgb *= .9 + .1 * step(.5, fract(vWall.x / 1.2)) * (1. - clamp(fwidth(vWall.x) - .3, 0., 1.));
      }`,
    glow: 'totalEmissiveRadiance += gGlow;'
  })

/** 길의 차선, 횡단보도, 밤의 가로등 빛 */
export const roadMaterial = (flat: boolean) =>
  lambert(
    `seoul-road-${flat}`,
    { vertexColors: true, ...(flat ? { depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 } : { side: DoubleSide }) },
    {
      vertex: 'attribute vec4 aRoad; varying vec4 vRoad;',
      vertexMain: 'vRoad = aRoad;',
      fragment: 'varying vec4 vRoad; vec3 gGlow;',
      color: /* glsl */ `
        gGlow = vec3(0.);
        float x = vRoad.x, along = vRoad.y, half_ = vRoad.z, type = floor(vRoad.w + .5);
        float ax = fwidth(x) + .001, al = fwidth(along) + .001;
        float near = clamp(1.3 - ax * .9, 0., 1.);
        #define BAR(d, w) (smoothstep(w + ax, max(0., w - ax), abs(d)) * min(1., w * 2. / ax))
        diffuseColor.rgb *= .94 + .1 * noise(vec2(x, along) * .6);
        if (type > .5 && type < 3.5) {
          // 1: 양방향, 2: 일방통행
          float dash = smoothstep(-al, al, abs(fract(along / 8.) - .5) * 8. - 2.);
          float lane = 3.2, white = 0.;
          float q = type < 1.5 ? abs(x) : x + half_;
          float k = floor(q / lane + .5);
          if (k > .5 && k * lane < (type < 1.5 ? half_ : half_ * 2.) - 1.2) white = BAR(q - k * lane, .09) * dash;
          white = max(white, BAR(abs(x) - half_ + .35, .08));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), white * .85 * near);
          if (type < 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9, .58, .08), (half_ > 5. ? BAR(abs(x) - .22, .08) : BAR(x, .08)) * near);
        } else if (type > 3.5 && type < 4.5) {
          float s = smoothstep(.25 + al, .25 - al, abs(fract(along / 1.05) - .5));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92), mix(s, .48, clamp(al - .4, 0., 1.)));
        } else if (type > 4.5) {
          float rail = BAR(abs(x) - .72, .07), tie = smoothstep(.2, .1, abs(fract(along / .8) - .5)) * step(abs(x), 1.3);
          diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.2, .17, .15), tie * .6 * near), vec3(.55), rail);
        }
        if (type < 4.5) {
          float s = abs(fract(along / 34.) - .5) * 34.;
          float pool = exp(-s * s / 110.) * .75 + .28;
          gGlow += diffuseColor.rgb * vec3(1., .66, .34) * pool * uNight * (half_ > 3.6 ? 1.5 : 1.25);
        }`,
      glow: 'totalEmissiveRadiance += gGlow;'
    }
  )

export const groundMaterial = (map: CanvasTexture | null, far = false) =>
  lambert(`seoul-ground-${far}`, { map }, {
    vertex: 'varying vec2 vGround;',
    vertexMain: 'vGround = (modelMatrix * vec4(position, 1.)).xz;',
    fragment: 'varying vec2 vGround;',
    color: /* glsl */ `
      float fine = clamp(1.2 - fwidth(vGround.x) * .7, 0., 1.);
      diffuseColor.rgb *= mix(1., .78 + .44 * noise(vGround * .55), fine * .7) * (.9 + .2 * noise(vGround * .045));
      // 숲은 나무가 빽빽해 보이게 얼룩을 넣는다.
      float green = clamp((diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * 9., 0., 1.);
      diffuseColor.rgb *= 1. - green * .42 * (1. - smoothstep(.2, .62, noise(vGround * .15))) * clamp(1.5 - fwidth(vGround.x) * .12, 0., 1.);`,
    glow: far ? 'float city_ = 1. - clamp((diffuseColor.g - min(diffuseColor.r, diffuseColor.b)) * 12., 0., 1.); totalEmissiveRadiance += vec3(1., .62, .3) * uNight * city_ * (.05 + .8 * step(.86, hash(floor(vGround / 22.))) * step(.3, diffuseColor.r));' : 'totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .8, .6) * uNight * .05;'
  })

/** 꼭짓점 색의 네 번째 값이 작을수록 밤에 빛납니다. */
export const modelMaterial = (key = 'model', extra: Patch = {}, params: MeshLambertMaterialParameters = {}) =>
  lambert(`seoul-${key}`, { vertexColors: true, ...params }, {
    ...extra,
    vertex: `varying float vGlow; ${extra.vertex ?? ''}`,
    vertexMain: `vGlow = 1. - color.a; ${extra.vertexMain ?? ''}`,
    fragment: `varying float vGlow; ${extra.fragment ?? ''}`,
    color: `diffuseColor.a = 1.; ${extra.color ?? ''}`,
    glow: `totalEmissiveRadiance += diffuseColor.rgb * vGlow * (uNight * 2.4 + .05); ${extra.glow ?? ''}`
  })

/** 걷는 사람: 다리와 팔을 엇갈려 흔듭니다. */
export const peopleMaterial = () =>
  modelMaterial('people', {
    vertex: 'attribute float aPhase;',
    position: /* glsl */ `
      float swing = sin(uTime * 7. + aPhase) * (position.y < .84 ? (.84 - position.y) * .62 : position.y < 1.4 && abs(position.x) > .2 ? (1.4 - position.y) * -.5 : 0.);
      transformed.z += swing * sign(position.x); transformed.y += abs(sin(uTime * 7. + aPhase)) * .05;`,
    glow: 'totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .75, .5) * uNight * .3;'
  })

const FONT = '800 64px "Gothic A1", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
const SIGN = ['#d8352a', '#1f5fae', '#f4f1e6', '#1f7a52', '#23262e', '#f2b21c', '#7a3f8f', '#e2703a']
export const SIGN_ROWS = 32

/** 업종 이름만 적은 간판. 한 줄에 색이 다른 네 장 */
export function signTexture(shops: string[]) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = SIGN_ROWS * 64
  const g = canvas.getContext('2d')!
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  shops.forEach((name, i) => {
    for (let c = 0; c < 4; c++) {
      const color = SIGN[(i * 3 + c * 2 + (c > 1 ? 1 : 0)) % SIGN.length]
      g.fillStyle = color
      g.fillRect(c * 256, i * 64, 256, 64)
      g.fillStyle = color === '#f4f1e6' ? '#c8322a' : color === '#f2b21c' ? '#23262e' : '#ffffff'
      g.font = FONT.replace('64px', `${Math.min(50, 214 / name.length)}px`)
      g.fillText(name, c * 256 + 128, i * 64 + 35)
    }
  })
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.minFilter = LinearMipmapLinearFilter
  map.anisotropy = 4
  return map
}

export const signMaterial = (map: CanvasTexture) =>
  lambert('seoul-sign', { map, vertexColors: true, side: DoubleSide }, {
    glow: 'totalEmissiveRadiance += diffuseColor.rgb * (uNight * 1.35 * step(.5, vColor.r + vColor.g + vColor.b - 1.9) + .08);'
  })

export const waterMaterial = () =>
  new ShaderMaterial({
    fog: true,
    uniforms: { ...UniformsUtils.clone(UniformsLib.fog), ...shared },
    vertexShader: /* glsl */ `varying vec3 vWorld;
      #include <fog_pars_vertex>
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vWorld = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `${UNIFORMS} uniform vec3 uSun; uniform vec3 uSunColor; varying vec3 vWorld;
      #include <common>
      #include <fog_pars_fragment>
      ${HASH}
      void main() {
        vec3 v = normalize(cameraPosition - vWorld);
        float far = length(cameraPosition - vWorld), soft = 1. / (1. + far * .0016);
        vec2 p = vWorld.xz;
        vec2 a = vec2(noise(p * .09 + uTime * .25), noise(p * .09 - uTime * .22 + 40.)) - .5;
        vec2 b = vec2(noise(p * .33 - uTime * .5), noise(p * .33 + uTime * .45 + 9.)) - .5;
        vec3 n = normalize(vec3((a * .32 + b * .2) * soft, 1.).xzy);
        float fres = .08 + .92 * pow(1. - max(0., dot(n, v)), 4.);
        vec3 day = mix(vec3(.035, .2, .27), uSky * .75, clamp(fres + .18, 0., 1.));
        day *= .9 + .25 * noise(p * .012);
        vec3 night = mix(vec3(.006, .014, .035), uSky * .9, clamp(fres + .25, 0., 1.));
        vec3 c = mix(day, night, uNight);
        vec3 h = normalize(v + uSun);
        c += uSunColor * pow(max(0., dot(n, h)), 220.) * 1.6 * (1. - uNight * .6);
        // 밤에는 강가의 불빛이 길게 비친다.
        float streak = noise(vec2(p.x * .035 + a.x * 2., p.y * .006)) * noise(vec2(p.x * .16 + b.x * 3., p.y * .03));
        c += mix(vec3(1., .6, .25), vec3(.5, .7, 1.), noise(p * .01)) * smoothstep(.34, .75, streak) * uNight * .34;
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  })

/** 가로등, 자동차 불빛 */
export const lampMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: shared,
    vertexShader: /* glsl */ `uniform float uNight; varying float vA; void main() { vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; float s = 900. / -m.z; gl_PointSize = clamp(s * 2.2, 1.6, 26.); vA = uNight * clamp(s * 1.1, .22, 1.) * smoothstep(5200., 2600., -m.z); }`,
    fragmentShader: /* glsl */ `varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .74, .42) * (exp(-d * d * 4.) * vA), 1.); }`
  })
export const beamMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -6,
    polygonOffsetUnits: -6,
    uniforms: shared,
    vertexShader: /* glsl */ `varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uNight; varying vec2 vP; void main() {
      float front = exp(-vP.x * vP.x * 5.) * smoothstep(0., .08, vP.y) * pow(max(0., 1. - vP.y), 1.6) * step(0., vP.y);
      float back = exp(-vP.x * vP.x * 6.) * max(0., 1. + vP.y * 3.4) * step(vP.y, 0.);
      gl_FragColor = vec4((vec3(1., .92, .72) * front * .9 + vec3(1., .1, .05) * back * .8) * uNight, 1.); }`
  })
