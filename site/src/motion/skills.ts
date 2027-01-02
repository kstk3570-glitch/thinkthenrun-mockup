import {
  Color,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  Mesh,
  PlaneGeometry,
  ShadowMaterial,
  SphereGeometry,
  TorusGeometry,
  TorusKnotGeometry,
  type BufferGeometry
} from 'three'
import { INK, PINK, WHITE, YELLOW, createKit, ease } from './parts'
import { createStage, type BuildMotion } from './stage'

/** 카드 한 장이 올라와 머무는 시간(초) */
export const HOLD = 1.8
const GAP = 3.1

/** 색인 카드 열 장이 차례로 솟는 모션. 앞의 다섯 장은 Three.js, 뒤의 다섯 장은 Blender입니다. */
export const createSkills: BuildMotion = (canvas, { lite }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 24,
    near: 1,
    far: 300,
    sun: 2.4,
    environment: 0.5,
    shadow: { x: 30, y: 20, near: 1, far: 140, radius: 5 }
  })
  const { scene, camera, sun } = stage
  scene.background = new Color(PINK)
  sun.position.set(-18, 36, 34)

  const kit = createKit()
  const { add, box, group } = kit
  const shapes: (() => BufferGeometry)[] = [
    () => box(1.5, 1.5, 1.5),
    () => new ConeGeometry(1, 1.8, 4),
    () => new TorusGeometry(0.8, 0.28, 14, 40),
    () => new SphereGeometry(0.95, 32, 24),
    () => new CylinderGeometry(0.4, 1, 1.5, 32),
    () => new IcosahedronGeometry(1.05, 0),
    () => new TorusKnotGeometry(0.62, 0.22, 90, 14),
    () => new ConeGeometry(0.95, 1.7, 36),
    () => box(1.9, 1.15, 0.9, 0.2),
    () => new CylinderGeometry(0.8, 0.8, 1.6, 6)
  ]
  const cards = shapes.map((shape, i) => {
    const card = group(scene)
    const first = i < 5
    add(card, box(2.7, 7, 0.55, 0.22), first ? INK : WHITE)
    add(card, box(1.7, 0.28, 0.2, 0.08), first ? WHITE : INK, [0, -0.2, 0.3])
    add(card, box(1.1, 0.28, 0.2, 0.08), first ? WHITE : INK, [-0.3, -0.9, 0.3])
    const mark = add(card, shape(), YELLOW, [0, 1.7, 0.95])
    mark.scale.setScalar(0.78)
    return { card, mark, x: (i - 4.5) * GAP + (first ? -0.5 : 0.5) }
  })

  const tray = group(scene)
  for (const side of [-1, 1]) {
    add(tray, box(GAP * 5 + 0.4, 2.3, 0.7, 0.2), side < 0 ? WHITE : INK, [side * (GAP * 2.5 + 0.5), -3.9, 1.5])
  }

  const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ opacity: 0.24 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -5.05
  floor.receiveShadow = true
  scene.add(floor)
  kit.own(floor.geometry)
  kit.own(floor.material)

  let narrow = false
  return {
    draw: (t) => {
      const at = t / HOLD
      cards.forEach(({ card, mark, x }, i) => {
        // 지금 차례인 카드만 솟고, 앞뒤 카드는 오르내리는 중입니다.
        const d = ((((at - i) % 10) + 15) % 10) - 5
        const up = ease(1.25 - Math.abs(d - 0.5) * 1.25)
        card.position.set(x, -2.1 + up * 2.5, 0)
        card.rotation.y = Math.sin(t * 0.7 + i) * 0.05 + up * 0.3
        mark.rotation.set(0.35, t * 0.8 + i, 0)
      })
      // 좁은 화면에서는 열 장이 다 들어오지 않아 솟은 카드를 따라갑니다.
      const turn = (at + 9.5) % 10
      const along = turn <= 9 ? turn / 9 : 1 - ease(turn - 9)
      const look = narrow ? cards[0].x + (cards[9].x - cards[0].x) * along : 0
      camera.position.x = look + Math.sin(t * 0.25) * 2
      camera.lookAt(look, -0.6, 0)
      stage.render()
    },
    resize: (w, h) => {
      stage.resize(w, h)
      narrow = w / h < 1.7
      const wide = narrow ? 17 : 36
      const far = Math.max(31, wide / (2 * Math.tan((12 * Math.PI) / 180) * (w / h)))
      camera.position.set(0, far * 0.2, far)
    },
    lighten: stage.lighten,
    dispose: () => {
      kit.dispose()
      stage.dispose()
    }
  }
}
