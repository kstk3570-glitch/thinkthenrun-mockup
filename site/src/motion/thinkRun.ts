import { Color, InstancedMesh, Matrix4, MeshPhysicalMaterial, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { loadDisplayFont } from './font'
import { createStage, type BuildMotion } from './stage'

const WIDTH = 92
const HEIGHT = 54
const LOOP = 10

const ease = (v: number) => {
  const c = Math.max(0, Math.min(1, v))
  return c * c * (3 - 2 * c)
}

/** 막대가 솟아 THINK를 만들고 RUN으로 바뀌는 첫 화면 모션 */
const build: BuildMotion = (canvas, { lite, invalidate }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 28,
    near: 1,
    far: 400,
    sun: 3,
    environment: 0.45,
    shadow: { x: 52, y: 34, near: 1, far: 160, radius: 5 }
  })
  const { scene, camera, sun } = stage
  scene.background = new Color('#15161C')
  sun.position.set(-34, 40, 44)

  // 작은 화면에서는 막대 간격을 넓혀 개수를 절반 이하로 줄입니다.
  const cell = lite ? 1.5 : 1
  const cols = Math.round(WIDTH / cell)
  const rows = Math.round(HEIGHT / cell)
  const count = cols * rows

  const heights = (word: string, size: number) => {
    const sample = 4
    const c = document.createElement('canvas')
    c.width = cols * sample
    c.height = rows * sample
    const g = c.getContext('2d', { willReadFrequently: true })!
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `900 ${size / cell}px 'Gothic A1', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif`
    g.fillText(word, c.width / 2, c.height / 2 + 4 / cell)
    const data = g.getImageData(0, 0, c.width, c.height).data
    const out = new Float32Array(count)
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let alpha = 0
        for (let v = 0; v < sample; v++) {
          for (let u = 0; u < sample; u++) {
            alpha += data[((y * sample + v) * c.width + x * sample + u) * 4 + 3]
          }
        }
        out[y * cols + x] = Math.min(1, (alpha / (255 * sample * sample)) * 1.35)
      }
    }
    return out
  }

  let think = heights('THINK', 82)
  let run = heights('RUN', 106)
  let disposed = false
  loadDisplayFont()
    .then(() => document.fonts.load("900 84px 'Gothic A1'", 'THINKRUN'))
    .then(() => {
      if (disposed) return
      think = heights('THINK', 82)
      run = heights('RUN', 106)
      invalidate()
    })
    .catch(() => {})

  const geometry = new RoundedBoxGeometry(0.86 * cell, 0.86 * cell, 8, lite ? 1 : 2, 0.14 * cell)
  const material = new MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.4 })
  const mesh = new InstancedMesh(geometry, material, count)
  mesh.castShadow = mesh.receiveShadow = true
  mesh.frustumCulled = false
  scene.add(mesh)

  const matrix = new Matrix4()
  const low = new Color('#2A2D39')
  const thinkColor = new Color('#4CC3F5')
  const runColor = new Color('#FF2F8E')
  const high = new Color()
  const color = new Color()

  const ray = new Vector3()
  const touch = { x: 0, y: 0, on: 0, to: 0 }
  const onMove = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    ray
      .set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2, 0.5)
      .unproject(camera)
      .sub(camera.position)
    const reach = -camera.position.z / ray.z
    touch.x = camera.position.x + ray.x * reach
    touch.y = camera.position.y + ray.y * reach
    touch.to = 1
  }
  const onLeave = () => {
    touch.to = 0
  }
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointercancel', onLeave)

  return {
    draw: (t) => {
      const u = t % LOOP
      touch.on += (touch.to - touch.on) * 0.08
      for (let k = 0; k < count; k++) {
        const col = k % cols
        const row = (k - col) / cols
        const x = (col + 0.5) * cell
        const y = (row + 0.5) * cell
        const lag = (x / WIDTH) * 1.5 + Math.sin(y * 0.5) * 0.08
        const mix = ease((u - 3.2 - lag) / 0.9) - ease((u - 8 - lag * 0.4) / 0.9)
        const wave = Math.sin(Math.PI * mix)
        const h = think[k] * (1 - mix) + run[k] * mix
        const px = x - WIDTH / 2
        const py = HEIGHT / 2 - y
        const dx = px - touch.x
        const dy = py - touch.y
        const near = touch.on * Math.exp(-(dx * dx + dy * dy) / 26)
        const z = h * 3.6 + wave * 2.6 + near * 3.2 + Math.sin(x * 0.22 + y * 0.16 - t * 0.4 * Math.PI) * 0.28
        mesh.setMatrixAt(k, matrix.makeTranslation(px, py, z - 4))
        high.copy(thinkColor).lerp(runColor, mix)
        mesh.setColorAt(k, color.copy(low).lerp(high, Math.min(1, h + near * 0.35)))
      }
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

      const angle = (u / LOOP) * Math.PI * 2
      const far = 81 / (2 * Math.tan((14 * Math.PI) / 180) * Math.max(0.9, camera.aspect))
      camera.position.set(Math.sin(angle) * far * 0.2, far * (-0.18 + Math.cos(angle) * 0.05), far * 0.96)
      camera.lookAt(0, 0, 0)
      stage.render()
    },
    resize: stage.resize,
    lighten: stage.lighten,
    dispose: () => {
      disposed = true
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointercancel', onLeave)
      mesh.dispose()
      geometry.dispose()
      material.dispose()
      stage.dispose()
    }
  }
}

export default build
