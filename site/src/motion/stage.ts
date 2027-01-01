import {
  ACESFilmicToneMapping,
  DirectionalLight,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  WebGLRenderer
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export type Motion = {
  /** t: 누적 재생 시간(초) */
  draw: (t: number, playing: boolean) => void
  resize: (width: number, height: number) => void
  /** 프레임이 밀릴 때 해상도를 낮춥니다. */
  lighten: () => void
  dispose: () => void
}

export type MotionOptions = {
  /** 휴대폰·태블릿용 경량 설정 */
  lite: boolean
  /** 정지 상태에서도 한 번 다시 그리도록 요청 */
  invalidate: () => void
}

export type BuildMotion = (canvas: HTMLCanvasElement, options: MotionOptions) => Motion

type StageOptions = {
  lite: boolean
  fov: number
  near: number
  far: number
  alpha?: boolean
  sun: number
  environment: number
  shadow: { x: number; y: number; near: number; far: number; radius: number }
}

/** 세 모션이 함께 쓰는 렌더러, 조명, 그림자 설정 */
export function createStage(canvas: HTMLCanvasElement, options: StageOptions) {
  const { lite, shadow } = options
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: options.alpha ?? false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  room.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = options.environment

  const sun = new DirectionalLight('#ffffff', options.sun)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(lite ? 1024 : 2048)
  sun.shadow.radius = shadow.radius
  Object.assign(sun.shadow.camera, {
    left: -shadow.x,
    right: shadow.x,
    top: shadow.y,
    bottom: -shadow.y,
    near: shadow.near,
    far: shadow.far
  })
  scene.add(sun)

  const camera = new PerspectiveCamera(options.fov, 16 / 9, options.near, options.far)

  return {
    renderer,
    scene,
    camera,
    sun,
    render: () => renderer.render(scene, camera),
    resize: (width: number, height: number) => {
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    },
    lighten: () => renderer.setPixelRatio(1),
    dispose: () => {
      environment.dispose()
      pmrem.dispose()
      sun.shadow.dispose()
      renderer.dispose()
      // 페이지를 오갈 때 WebGL 컨텍스트가 쌓이지 않게 바로 돌려줍니다.
      renderer.forceContextLoss()
    }
  }
}
