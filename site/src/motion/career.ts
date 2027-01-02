import { Color, CylinderGeometry, Mesh, PlaneGeometry, ShadowMaterial, type Group } from 'three'
import { TYPES } from '../lib/career'
import { BLUE, INK, PINK, WHITE, YELLOW, createKit, ease, pop } from './parts'
import { createStage, type BuildMotion } from './stage'

export const MINT = '#6FDDA8'
/** index: 지금 보는 화면(0 학과, 1 직업, 2 성격유형, 3 유망 직업) */
export type CareerInput = { index: number }

const GAP = 8.4

/** 학사모, 서류 가방, 여섯 색 원판, 오르는 막대가 나란히 서고 지금 화면의 것이 앞으로 나오는 모션 */
export const createCareer = (input: { current: CareerInput }): BuildMotion => (canvas, { lite }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 24,
    near: 1,
    far: 300,
    sun: 2.4,
    environment: 0.55,
    shadow: { x: 30, y: 20, near: 1, far: 140, radius: 5 }
  })
  const { scene, camera, sun } = stage
  scene.background = new Color(MINT)
  sun.position.set(-18, 36, 34)

  const kit = createKit()
  const { add, box, group } = kit
  const stands = [0, 1, 2, 3].map(() => group(scene))

  // 책 더미 위의 학사모
  const [cap, bag, wheel, chart] = stands
  add(cap, box(5.2, 0.9, 3.8, 0.14), PINK, [0, 0.45, 0], [0, 0.12, 0])
  add(cap, box(4.9, 0.55, 3.6, 0.08), WHITE, [0.1, 0.45, 0.14], [0, 0.12, 0])
  add(cap, box(4.7, 0.8, 3.5, 0.14), BLUE, [0.1, 1.3, 0], [0, -0.14, 0])
  const hat = group(cap)
  add(hat, new CylinderGeometry(1.25, 1.35, 1, 40), INK, [0, 0, 0])
  add(hat, box(3.9, 0.22, 3.9, 0.06), INK, [0, 0.6, 0], [0, Math.PI / 4, 0])
  add(hat, new CylinderGeometry(0.16, 0.16, 0.16, 20), YELLOW, [0, 0.78, 0])
  const tassel = group(hat)
  tassel.position.set(1.9, 0.72, 0.9)
  add(tassel, new CylinderGeometry(0.06, 0.06, 1.3, 10), YELLOW, [0, -0.6, 0])
  add(tassel, new CylinderGeometry(0.12, 0.24, 0.6, 16), YELLOW, [0, -1.4, 0])

  // 서류 가방
  const lid = group(bag)
  add(bag, box(5.2, 3.4, 1.7, 0.35), INK, [0, 1.75, 0])
  add(bag, box(5.3, 0.3, 1.78, 0.1), YELLOW, [0, 2.15, 0])
  add(bag, box(0.9, 0.8, 1.95, 0.12), WHITE, [0, 2.1, 0])
  for (const x of [-0.85, 0.85]) add(lid, box(0.28, 1, 0.4, 0.1), PINK, [x, 3.8, 0])
  add(lid, box(1.98, 0.3, 0.4, 0.1), PINK, [0, 4.3, 0])

  // 높이가 다른 여섯 조각
  const disc = group(wheel)
  const wedges = TYPES.map((type, i) => {
    const wedge = add(disc, new CylinderGeometry(2.5, 2.5, 1, 20, 1, false, (i * Math.PI) / 3 + 0.05, Math.PI / 3 - 0.1), type.color)
    const a = (i * Math.PI) / 3 + Math.PI / 6
    const core = group(disc)
    core.position.set(Math.sin(a) * 1.55, 0, Math.cos(a) * 1.55)
    const ball = add(core, new CylinderGeometry(0.36, 0.36, 0.3, 28), i === 5 ? INK : WHITE)
    return { wedge, ball }
  })

  // 오르는 막대
  const bars = [PINK, BLUE, YELLOW, WHITE].map((color, i) => {
    const bar = add(chart, box(1.05, 1, 1.05, 0.12), color, [(i - 1.5) * 1.3, 0.5, 0])
    return { bar, tall: 1 + i * 0.75 }
  })
  const arrow = group(chart)
  add(arrow, box(0.4, 1.5, 0.4, 0.08), INK, [0, -0.3, 0])
  for (const side of [-1, 1]) add(arrow, box(0.4, 1.25, 0.4, 0.08), INK, [side * 0.34, 0.28, 0], [0, 0, side * 0.8])

  const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ opacity: 0.22 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  kit.own(floor.geometry)
  kit.own(floor.material)

  const lift = [0, 0, 0, 0]
  let look = (input.current.index - 1.5) * GAP
  let narrow = false
  let last = -1

  const place = (stand: Group, i: number, t: number) => {
    const up = ease(lift[i])
    stand.position.set((i - 1.5) * GAP, 0, up * 3.4)
    stand.scale.setScalar(0.66 + up * 0.44)
    stand.rotation.y = -0.3 + Math.sin(t * 0.55 + i) * 0.22
  }

  return {
    draw: (t, playing) => {
      const step = playing && last >= 0 ? Math.min(0.06, Math.max(0, t - last)) : 1
      last = t
      const target = narrow ? (input.current.index - 1.5) * GAP : 0
      look += (target - look) * Math.min(1, step * 4)
      stands.forEach((stand, i) => {
        const on = i === input.current.index ? 1 : 0
        lift[i] += (on - lift[i]) * Math.min(1, step * 4.5)
        place(stand, i, t)
      })
      hat.position.set(0, 2.3 + Math.max(0, Math.sin(t * 1.5)) * 0.9 * (0.35 + lift[0]), 0)
      hat.rotation.set(0.08, Math.sin(t * 0.8) * 0.3, Math.sin(t * 1.5) * 0.06)
      tassel.rotation.z = Math.sin(t * 2.2) * 0.28
      lid.position.y = Math.max(0, Math.sin(t * 2)) * 0.18
      disc.rotation.y = t * 0.45
      wedges.forEach(({ wedge, ball }, i) => {
        const tall = 1.5 + Math.sin(t * 1.1 + i * 1.05) * 0.95
        wedge.scale.y = tall
        wedge.position.y = tall / 2
        ball.position.y = tall + 0.14
      })
      const grow = pop(Math.min(1, ((t * 0.28) % 1) * 3.2))
      bars.forEach(({ bar, tall }, i) => {
        const h = Math.max(0.4, tall * (0.55 + 0.45 * grow) + Math.sin(t * 1.4 + i) * 0.12)
        bar.scale.y = h
        bar.position.y = h / 2
      })
      arrow.position.set(1.95, bars[3].bar.scale.y + 1.2 + Math.sin(t * 2) * 0.15, 0)
      camera.position.x = look + Math.sin(t * 0.25) * 1.4
      camera.lookAt(look, 1.8, 0)
      stage.render()
    },
    resize: (w, h) => {
      stage.resize(w, h)
      narrow = w / h < 2.3
      const wide = narrow ? 11 : 32.5
      const far = Math.max(24, wide / (2 * Math.tan((12 * Math.PI) / 180) * (w / h)))
      camera.position.set(0, far * 0.3, far)
      look = narrow ? (input.current.index - 1.5) * GAP : 0
    },
    lighten: stage.lighten,
    dispose: () => {
      kit.dispose()
      stage.dispose()
    }
  }
}
