import {
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  Mesh,
  PlaneGeometry,
  ShadowMaterial,
  TubeGeometry,
  Vector3
} from 'three'
import { average, barIndex, sampleCandles, type SampleRun } from '../lib/sampleMarket'
import { BLUE, PINK, WHITE, YELLOW, createKit, ease, pop } from './parts'
import { createStage, type BuildMotion } from './stage'

const STEP = 0.62
const SCALE = 1.05

/** 입체 봉차트 위로 이동평균선 두 개와 사고판 자리가 움직이는 모션 */
export const createCandles =
  (input: { current: SampleRun }): BuildMotion =>
  (canvas, { lite }) => {
    const stage = createStage(canvas, {
      lite,
      fov: 26,
      near: 1,
      far: 400,
      sun: 3,
      environment: 0.5,
      shadow: { x: 42, y: 30, near: 1, far: 160, radius: 4 }
    })
    const { scene, camera, sun } = stage
    scene.background = new Color('#15161C')
    sun.position.set(-26, 40, 44)

    const kit = createKit()
    const chart = kit.group(scene)
    const n = sampleCandles.length
    const values = sampleCandles.flatMap((c) => [c.open, c.close])
    const middle = (Math.max(...values) + Math.min(...values)) / 2
    const X = (i: number) => (i - (n - 1) / 2) * STEP
    const Y = (v: number) => (v - middle) * SCALE

    const bodies = sampleCandles.map((c, i) => {
      const height = Math.max(0.3, Math.abs(c.close - c.open) * SCALE)
      return kit.add(chart, kit.box(0.5, height, 2, 0.08), c.close >= c.open ? PINK : BLUE, [X(i), Y((c.open + c.close) / 2), 0])
    })

    const lines = [WHITE, '#8E94A8'].map((color, k) => {
      const mesh = new Mesh(new TubeGeometry(), kit.paint(color, 0.25))
      mesh.castShadow = true
      mesh.position.z = 1.9 + k * 0.5
      chart.add(mesh)
      return mesh
    })
    // 이동평균선은 기간이 바뀔 때마다 같은 점 개수로 다시 만듭니다.
    const levels = [new Float32Array(n), new Float32Array(n)]
    const goals = [new Float32Array(n), new Float32Array(n)]
    const aim = (run: SampleRun) =>
      [run.fast, run.slow].forEach((period, k) => {
        for (let i = 0; i < n; i++) goals[k][i] = Y(average(i, Math.min(period, i + 1)))
      })
    const rebuild = () =>
      lines.forEach((mesh, k) => {
        mesh.geometry.dispose()
        const points = Array.from(levels[k], (y, i) => new Vector3(X(i), y, 0))
        mesh.geometry = new TubeGeometry(new CatmullRomCurve3(points), lite ? 140 : 240, k ? 0.17 : 0.2, 8)
      })

    const cone = new ConeGeometry(0.75, 1.7, 24)
    const markers = Array.from({ length: 40 }, () => kit.add(chart, cone, WHITE, [0, 0, 2.6]))

    const wall = new Mesh(new PlaneGeometry(300, 200), new ShadowMaterial({ opacity: 0.5 }))
    wall.position.z = -3
    wall.receiveShadow = true
    scene.add(wall)
    kit.own(wall.geometry)
    kit.own(wall.material)

    let shown: SampleRun | null = null
    let changedAt = 0
    let settled = false
    let before = 0
    let far = 70
    return {
      draw: (t, playing) => {
        const dt = Math.min(0.05, Math.max(0, t - before))
        before = t
        if (shown !== input.current) {
          const first = !shown
          shown = input.current
          changedAt = t
          settled = false
          aim(shown)
          if (first) levels.forEach((level, k) => level.set(goals[k]))
          markers.forEach((marker, i) => {
            const fill = shown!.fills[i]
            marker.visible = Boolean(fill)
            if (!fill) return
            const at = barIndex(fill.time)
            const buy = fill.side === 'buy'
            marker.userData.y = Y(sampleCandles[at].open) + (buy ? -3.4 : 3.4)
            marker.position.x = X(at)
            marker.rotation.z = buy ? 0 : Math.PI
            marker.material = kit.paint(buy ? WHITE : YELLOW)
          })
        }
        if (!settled) {
          const k = playing ? 1 - Math.exp(-dt * 9) : 1
          let gap = 0
          levels.forEach((level, j) => {
            for (let i = 0; i < n; i++) {
              const d = goals[j][i] - level[i]
              level[i] += d * k
              gap = Math.max(gap, Math.abs(d))
            }
          })
          rebuild()
          settled = gap < 0.01 || !playing
        }
        const since = playing ? t - changedAt : 9
        markers.forEach((marker, i) => {
          if (!marker.visible) return
          marker.scale.setScalar(Math.max(0.001, pop((since - i * 0.05) / 0.5)))
          marker.position.y = (marker.userData.y as number) + Math.sin(t * 2.2 + i) * 0.18
        })
        bodies.forEach((body, i) => {
          body.scale.z = 1 + Math.max(0, Math.sin(t * 0.9 - i * 0.09)) ** 8 * 1.5
          body.scale.y = playing ? 0.05 + 0.95 * ease((t - i * 0.012) / 0.6) : 1
        })
        const swing = Math.sin(t * 0.3) * 0.16
        camera.position.set(Math.sin(-0.26 + swing) * far, far * 0.13, Math.cos(-0.26 + swing) * far)
        camera.lookAt(0, 0, 0)
        stage.render()
      },
      resize: (w, h) => {
        stage.resize(w, h)
        far = Math.max(64, 63 / (2 * Math.tan((13 * Math.PI) / 180) * (w / h)))
      },
      lighten: stage.lighten,
      dispose: () => {
        lines.forEach((mesh) => mesh.geometry.dispose())
        kit.dispose()
        stage.dispose()
      }
    }
  }
