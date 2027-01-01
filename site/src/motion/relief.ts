import { Color, InstancedMesh, Matrix4, MeshPhysicalMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { ReliefShape } from '../lib/insights'
import { ease } from './parts'
import { createStage, type BuildMotion } from './stage'

const WIDTH = 60
const HEIGHT = 38

type Pen = CanvasRenderingContext2D
const line = (g: Pen, width: number, ...points: number[]) => {
  g.lineWidth = width
  g.beginPath()
  for (let i = 0; i < points.length; i += 2) g.lineTo(points[i], points[i + 1])
  g.stroke()
}
const dot = (g: Pen, x: number, y: number, r: number) => {
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  g.fill()
}

// 60×38 칸에 그리는 글별 그림
const DRAW: Record<ReliefShape, (g: Pen) => void> = {
  bars: (g) => [7, 12, 9, 18, 25].forEach((h, i) => g.fillRect(11 + i * 8, 32 - h, 6, h)),
  phone: (g) => {
    g.fillRect(20, 3, 20, 32)
    g.clearRect(23, 7, 14, 21)
    g.clearRect(28, 30, 4, 2)
    g.fillRect(27, 14, 7, 7)
  },
  candles: (g) => {
    ;[[12, 16, 11], [21, 11, 12], [30, 15, 13], [39, 7, 12], [48, 4, 10]].forEach(([x, y, h]) => {
      g.fillRect(x - 3, y, 6, h)
      g.fillRect(x - 1, y - 3, 2, h + 7)
    })
  },
  cross: (g) => {
    line(g, 6, 18, 7, 42, 31)
    line(g, 6, 42, 7, 18, 31)
  },
  prompt: (g) => {
    line(g, 5.5, 14, 8, 27, 19, 14, 30)
    g.fillRect(31, 27, 17, 5.5)
  },
  nodes: (g) => {
    line(g, 2.6, 14, 19, 31, 8, 47, 19, 31, 30, 14, 19)
    line(g, 2.6, 31, 8, 31, 30)
    dot(g, 14, 19, 5)
    dot(g, 47, 19, 5)
    dot(g, 31, 7.5, 5)
    dot(g, 31, 30.5, 5)
  },
  arrow: (g) => {
    g.fillRect(12, 14, 21, 10)
    g.beginPath()
    g.moveTo(32, 5)
    g.lineTo(49, 19)
    g.lineTo(32, 33)
    g.fill()
  },
  label: (g) => {
    g.beginPath()
    ;[[22, 7], [50, 7], [50, 31], [22, 31], [10, 19]].forEach(([x, y]) => g.lineTo(x, y))
    g.fill()
    g.clearRect(20, 17, 4, 4)
    g.clearRect(29, 14, 15, 3)
    g.clearRect(29, 21, 15, 3)
  },
  pages: (g) => {
    g.fillRect(8, 6, 12, 26)
    g.lineJoin = 'miter'
    ;[24, 40].forEach((x) => {
      g.lineWidth = 2
      g.strokeRect(x + 1, 7, 10, 24)
    })
  },
  talk: (g) => {
    g.fillRect(9, 5, 42, 22)
    g.beginPath()
    ;[[17, 26], [29, 26], [17, 35]].forEach(([x, y]) => g.lineTo(x, y))
    g.fill()
    g.clearRect(15, 11, 30, 3)
    g.clearRect(15, 18, 18, 3)
  },
  cup: (g) => {
    g.beginPath()
    ;[[13, 9], [41, 9], [37, 28], [17, 28]].forEach(([x, y]) => g.lineTo(x, y))
    g.fill()
    g.lineWidth = 3.5
    g.beginPath()
    g.arc(41, 17, 5.5, -1.6, 1.7)
    g.stroke()
    g.fillRect(9, 31, 36, 3)
  },
  letter: (g) => {
    g.fillRect(9, 6, 42, 26)
    g.globalCompositeOperation = 'destination-out'
    line(g, 2.6, 9, 7, 30, 22, 51, 7)
    g.globalCompositeOperation = 'source-over'
  },
  switch: (g) => {
    g.lineCap = 'round'
    line(g, 18, 20, 19, 40, 19)
    g.lineCap = 'butt'
    g.globalCompositeOperation = 'destination-out'
    dot(g, 40, 19, 6)
    g.globalCompositeOperation = 'source-over'
  },
  snow: (g) => {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 2
      const x = Math.cos(a)
      const y = Math.sin(a)
      line(g, 3, 30 - x * 16, 19 - y * 16, 30 + x * 16, 19 + y * 16)
      for (const s of [-1, 1])
        for (const b of [-0.7, 0.7])
          line(g, 2.2, 30 + s * x * 9, 19 + s * y * 9, 30 + s * (x * 9 + Math.cos(a + b) * 6), 19 + s * (y * 9 + Math.sin(a + b) * 6))
    }
  }
}

/** 막대가 솟아 글마다 다른 그림을 만드는 모션 */
export const createRelief =
  (input: { current: ReliefShape }): BuildMotion =>
  (canvas, { lite }) => {
    const stage = createStage(canvas, {
      lite,
      fov: 26,
      near: 1,
      far: 300,
      sun: 1.9,
      environment: 0.4,
      shadow: { x: 38, y: 28, near: 1, far: 140, radius: 5 }
    })
    const { scene, camera, sun } = stage
    scene.background = new Color('#E8EAEF')
    sun.position.set(-26, 30, 36)

    const cell = lite ? 1.25 : 1
    const cols = Math.round(WIDTH / cell)
    const rows = Math.round(HEIGHT / cell)
    const count = cols * rows
    const cache = new Map<ReliefShape, Float32Array>()
    const heights = (shape: ReliefShape) => {
      const known = cache.get(shape)
      if (known) return known
      const sample = 4
      const c = document.createElement('canvas')
      c.width = cols * sample
      c.height = rows * sample
      const g = c.getContext('2d', { willReadFrequently: true })!
      g.scale(sample / cell, sample / cell)
      g.lineJoin = 'miter'
      DRAW[shape](g)
      const data = g.getImageData(0, 0, c.width, c.height).data
      const out = new Float32Array(count)
      for (let k = 0; k < count; k++) {
        const x = (k % cols) * sample
        const y = Math.floor(k / cols) * sample
        let sum = 0
        for (let v = 0; v < sample; v++) for (let u = 0; u < sample; u++) sum += data[((y + v) * c.width + x + u) * 4 + 3]
        out[k] = Math.min(1, (sum / (255 * sample * sample)) * 1.25)
      }
      cache.set(shape, out)
      return out
    }

    const geometry = new RoundedBoxGeometry(0.88 * cell, 0.88 * cell, 9, lite ? 1 : 2, 0.14 * cell)
    const material = new MeshPhysicalMaterial({ roughness: 0.45, clearcoat: 0.4 })
    const mesh = new InstancedMesh(geometry, material, count)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    scene.add(mesh)

    const matrix = new Matrix4()
    const low = new Color('#DDE0E8')
    const high = new Color('#E3177A')
    const color = new Color()
    let shape = input.current
    const from = Float32Array.from(heights(shape))
    const now = Float32Array.from(from)
    let changedAt = -9
    let far = 70

    return {
      draw: (t, playing) => {
        if (shape !== input.current) {
          shape = input.current
          from.set(now)
          changedAt = t
        }
        const to = heights(shape)
        const since = playing ? t - changedAt : 9
        for (let k = 0; k < count; k++) {
          const col = k % cols
          const row = (k - col) / cols
          const x = (col + 0.5) * cell
          const y = (row + 0.5) * cell
          const mix = ease((since - (x / WIDTH) * 0.45) / 0.5)
          const h = (now[k] = from[k] * (1 - mix) + to[k] * mix)
          const wave = Math.sin(Math.PI * mix) * 1.2
          const z = h * 4.4 + wave + Math.sin(x * 0.2 + y * 0.17 - t * 1.1) * 0.3
          mesh.setMatrixAt(k, matrix.makeTranslation(x - WIDTH / 2, HEIGHT / 2 - y, z - 4.5))
          mesh.setColorAt(k, color.copy(low).lerp(high, h))
        }
        mesh.instanceMatrix.needsUpdate = true
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
        camera.position.set(Math.sin(t * 0.35) * far * 0.2 - far * 0.12, -far * 0.24, far * 0.94)
        camera.lookAt(0, 0, 0)
        stage.render()
      },
      resize: (w, h) => {
        stage.resize(w, h)
        // 판이 화면을 꽉 채우도록 짧은 쪽에 맞춥니다.
        const tan = 2 * Math.tan((13 * Math.PI) / 180)
        far = Math.min(50 / (tan * (w / h)), 32 / tan)
      },
      lighten: stage.lighten,
      dispose: () => {
        mesh.dispose()
        geometry.dispose()
        material.dispose()
        stage.dispose()
      }
    }
  }
