import { Color, InstancedMesh, Matrix4, Mesh, MeshPhysicalMaterial, Plane, Quaternion, Raycaster, SphereGeometry, Vector2, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { createStage, type BuildMotion } from './stage'

const WIDTH = 56
const HEIGHT = 32
const RADIUS = 2.6
/** 눌린 눈이 다시 다 쌓이는 데 걸리는 시간(초) */
const REFILL = 14

/** 구슬이 눈밭을 구르며 길을 내고, 그 위로 눈이 다시 쌓이는 모션 */
const build: BuildMotion = (canvas, { lite, invalidate }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 28,
    near: 1,
    far: 200,
    sun: 2.3,
    environment: 0.45,
    shadow: { x: 36, y: 26, near: 1, far: 130, radius: 4 }
  })
  const { scene, camera, sun } = stage
  scene.background = new Color('#DCE6F2')
  sun.position.set(-26, 34, 18)

  const cell = lite ? 1.1 : 0.8
  const cols = Math.round(WIDTH / cell)
  const rows = Math.round(HEIGHT / cell)
  const count = cols * rows
  const geometry = new RoundedBoxGeometry(cell * 0.94, 6, cell * 0.94, lite ? 1 : 2, cell * 0.16)
  const material = new MeshPhysicalMaterial({ roughness: 0.6, clearcoat: 0.25 })
  const mesh = new InstancedMesh(geometry, material, count)
  mesh.castShadow = mesh.receiveShadow = true
  mesh.frustumCulled = false
  scene.add(mesh)

  const ballGeometry = new SphereGeometry(RADIUS, 40, 28)
  const ballMaterial = new MeshPhysicalMaterial({ color: '#F2308B', roughness: 0.2, clearcoat: 1 })
  const ball = new Mesh(ballGeometry, ballMaterial)
  ball.castShadow = true
  scene.add(ball)

  // 1은 눈이 가득한 칸, 0은 바닥까지 눌린 칸
  const snow = new Float32Array(count).fill(1)
  const grain = Float32Array.from({ length: count }, (_, i) => {
    const v = Math.sin(i * 127.1) * 43758.5453
    return (v - Math.floor(v)) * 0.35
  })
  const at = new Vector3(-16, 0, 0)
  const aim = new Vector3()
  const move = new Vector3()
  const axis = new Vector3()
  const turn = new Quaternion()
  let walk = 0
  let held = false

  const step = (dt: number) => {
    if (!held) {
      walk += dt
      aim.set(Math.sin(walk * 0.62) * 20, 0, Math.sin(walk * 0.93 + 0.6) * 9.5)
    }
    move.copy(aim).sub(at).multiplyScalar(Math.min(1, dt * (held ? 9 : 4)))
    const length = move.length()
    if (length > 0.0001) {
      axis.set(move.z, 0, -move.x).normalize()
      ball.quaternion.premultiply(turn.setFromAxisAngle(axis, length / RADIUS))
    }
    // 빠르게 끌어도 길이 끊기지 않게 지나간 자리를 나누어 누릅니다.
    const parts = Math.max(1, Math.ceil(length / 0.8))
    for (let p = 1; p <= parts; p++) {
      const x = at.x + (move.x * p) / parts
      const z = at.z + (move.z * p) / parts
      const c0 = Math.max(0, Math.floor((x - RADIUS + WIDTH / 2) / cell))
      const c1 = Math.min(cols - 1, Math.ceil((x + RADIUS + WIDTH / 2) / cell))
      const r0 = Math.max(0, Math.floor((z - RADIUS + HEIGHT / 2) / cell))
      const r1 = Math.min(rows - 1, Math.ceil((z + RADIUS + HEIGHT / 2) / cell))
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) {
          const dx = ((c + 0.5) * cell - WIDTH / 2 - x) / RADIUS
          const dz = ((r + 0.5) * cell - HEIGHT / 2 - z) / RADIUS
          const d = dx * dx + dz * dz
          if (d < 1) snow[r * cols + c] = Math.min(snow[r * cols + c], d * d)
        }
    }
    at.add(move)
    for (let i = 0; i < count; i++) snow[i] = Math.min(1, snow[i] + dt / REFILL)
  }
  // 멈춘 채로 시작해도 길이 보이도록 조금 굴려 둡니다.
  for (let i = 0; i < 360; i++) step(1 / 40)

  const ray = new Raycaster()
  const ground = new Plane(new Vector3(0, 1, 0), 0)
  const point = new Vector2()
  const follow = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    point.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2)
    ray.setFromCamera(point, camera)
    if (ray.ray.intersectPlane(ground, aim)) {
      aim.x = Math.max(-WIDTH / 2, Math.min(WIDTH / 2, aim.x))
      aim.z = Math.max(-HEIGHT / 2, Math.min(HEIGHT / 2, aim.z))
    }
    invalidate()
  }
  const onDown = (event: PointerEvent) => {
    held = true
    canvas.setPointerCapture(event.pointerId)
    follow(event)
  }
  const onMove = (event: PointerEvent) => held && follow(event)
  const onUp = () => {
    held = false
  }
  canvas.style.cursor = 'pointer'
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)

  const matrix = new Matrix4()
  const white = new Color('#F7FAFF')
  const deep = new Color('#4E8FD0')
  const color = new Color()
  let last = -1

  return {
    draw: (t, playing) => {
      const dt = last < 0 ? 0 : Math.min(0.05, Math.max(0, t - last))
      last = t
      if (playing) step(dt)
      else if (held) for (let i = 0; i < 4; i++) step(1 / 60)
      for (let i = 0; i < count; i++) {
        const c = i % cols
        const r = (i - c) / cols
        const h = snow[i]
        mesh.setMatrixAt(
          i,
          matrix.makeTranslation((c + 0.5) * cell - WIDTH / 2, h * (2 + grain[i]) - 4.4, (r + 0.5) * cell - HEIGHT / 2)
        )
        mesh.setColorAt(i, color.copy(deep).lerp(white, Math.min(1, h * 1.15)))
      }
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      ball.position.set(at.x, RADIUS - 1.4, at.z)
      stage.render()
    },
    resize: (width, height) => {
      // 눈밭이 화면을 꽉 채우도록 짧은 쪽에 맞춥니다.
      const tan = 2 * Math.tan((14 * Math.PI) / 180)
      const far = Math.min(44 / (tan * (width / height)), 27 / tan)
      camera.position.set(0, far * 0.86, far * 0.5)
      camera.lookAt(0, 0, 0)
      stage.resize(width, height)
      camera.updateMatrixWorld()
    },
    lighten: stage.lighten,
    dispose: () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      mesh.dispose()
      geometry.dispose()
      material.dispose()
      ballGeometry.dispose()
      ballMaterial.dispose()
      stage.dispose()
    }
  }
}

export default build
