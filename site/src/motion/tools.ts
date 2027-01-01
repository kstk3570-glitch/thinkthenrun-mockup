import {
  CapsuleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  Mesh,
  PlaneGeometry,
  Raycaster,
  ShadowMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  type Group
} from 'three'
import type { JobId } from '../lib/tools'
import { BLUE, INK, PINK, WHITE, YELLOW, createKit } from './parts'
import { createStage, type BuildMotion } from './stage'

type Kit = ReturnType<typeof createKit>

const MAKE: Record<JobId, (kit: Kit, g: Group) => void> = {
  write: ({ add }, g) => {
    const pencil = { z: -0.5 }
    g.rotation.z = pencil.z
    add(g, new CylinderGeometry(1, 1, 5.4, 6), YELLOW, [0, 0.5, 0])
    add(g, new ConeGeometry(1, 1.9, 6), '#F3D3A8', [0, -3.15, 0], [Math.PI, 0, 0])
    add(g, new ConeGeometry(0.4, 0.76, 6), INK, [0, -3.75, 0], [Math.PI, 0, 0])
    add(g, new CylinderGeometry(1.02, 1.02, 0.7, 24), WHITE, [0, 3.5, 0])
    add(g, new CylinderGeometry(0.98, 0.98, 1, 24), PINK, [0, 4.3, 0])
  },
  image: ({ add, box }, g) => {
    add(g, box(8, 6.4, 0.7), INK)
    add(g, box(7, 5.4, 0.4, 0.05), WHITE, [0, 0, 0.3])
    add(g, new ConeGeometry(2, 3.2, 4), PINK, [-1.1, -0.9, 0.9], [0, Math.PI / 4, 0])
    add(g, new ConeGeometry(1.4, 2.2, 4), INK, [1.5, -1.4, 1], [0, Math.PI / 4, 0])
    add(g, new SphereGeometry(0.75, 28, 20), YELLOW, [1.9, 1.35, 0.8])
  },
  video: ({ add, box }, g) => {
    add(g, box(8, 4.8, 1.2, 0.3), INK, [0, -0.9, 0])
    add(g, new CylinderGeometry(1.45, 1.45, 0.7, 3), PINK, [-0.2, -0.9, 0.8], [Math.PI / 2, Math.PI / 2, 0])
    const arm = [0, 2.35, 0] as const
    add(g, box(8, 1.1, 1.2, 0.15), WHITE, [arm[0], arm[1], 0], [0, 0, 0.16])
    for (let i = -1; i < 2; i++) add(g, box(1.1, 1.14, 1.26, 0.02), INK, [i * 2.4, arm[1] + i * 0.39, 0], [0, 0, 0.16])
  },
  voice: ({ add }, g) => {
    add(g, new CapsuleGeometry(1.55, 2, 12, 32), PINK, [0, 1.3, 0])
    for (const y of [0.6, 1.3, 2]) add(g, new TorusGeometry(1.56, 0.1, 10, 40), WHITE, [0, y, 0], [Math.PI / 2, 0, 0])
    add(g, new TorusGeometry(2.4, 0.26, 14, 40, Math.PI), INK, [0, 0.9, 0], [0, 0, Math.PI])
    add(g, new CylinderGeometry(0.26, 0.26, 2, 16), INK, [0, -2.4, 0])
    add(g, new CylinderGeometry(1.8, 2, 0.5, 40), INK, [0, -3.5, 0])
  },
  slides: ({ add, box }, g) => {
    add(g, box(7.4, 4.9, 0.3), PINK, [0.9, 1, -1.5])
    add(g, box(7.4, 4.9, 0.3), INK, [0.1, 0.1, -0.7])
    add(g, box(7.4, 4.9, 0.3), WHITE, [-0.7, -0.8, 0.1])
    ;[1.2, 2.1, 3.1].forEach((h, i) => add(g, box(0.9, h, 0.7, 0.08), i === 2 ? PINK : INK, [-2.9 + i * 1.25, -2.7 + h / 2, 0.5]))
    add(g, box(2.2, 0.35, 0.3, 0.1), INK, [1.5, 0.4, 0.35])
    add(g, box(1.6, 0.35, 0.3, 0.1), INK, [1.2, -0.5, 0.35])
  },
  code: ({ add, box }, g) => {
    for (const s of [-1, 1]) {
      add(g, box(3.9, 0.95, 1.3), INK, [s * 3, 1.2, 0], [0, 0, s * -0.72])
      add(g, box(3.9, 0.95, 1.3), INK, [s * 3, -1.2, 0], [0, 0, s * 0.72])
    }
    add(g, box(0.95, 6.6, 1.3), PINK, [0, 0, 0], [0, 0, -0.32])
  },
  flow: ({ add, box, group }, g) => {
    const gear = (x: number, y: number, r: number, teeth: number, color: string, turn: number) => {
      const wheel = group(g)
      wheel.position.set(x, y, 0)
      wheel.userData.turn = turn
      add(wheel, new CylinderGeometry(r, r, 1.2, 48), color, [0, 0, 0], [Math.PI / 2, 0, 0])
      add(wheel, new CylinderGeometry(r * 0.36, r * 0.36, 1.5, 32), WHITE, [0, 0, 0], [Math.PI / 2, 0, 0])
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2
        add(wheel, box(0.95, 0.8, 1.2, 0.1), color, [Math.cos(a) * (r + 0.25), Math.sin(a) * (r + 0.25), 0], [0, 0, a])
      }
    }
    gear(-1.5, -0.8, 2.3, 12, INK, 0.5)
    gear(2.2, 2, 1.5, 8, PINK, -0.75)
  },
  web3d: ({ add }, g) => {
    add(g, new IcosahedronGeometry(2.3, 0), PINK)
    add(g, new TorusGeometry(3.7, 0.2, 14, 72), INK, [0, 0, 0], [1.25, 0.3, 0])
    add(g, new TorusGeometry(3.7, 0.2, 14, 72), WHITE, [0, 0, 0], [1.25, 1.35, 0])
  }
}

export type ToolsInput = { index: number; ids: readonly JobId[]; pick: (index: number) => void }

/** 도구 모형이 줄지어 돌고, 고른 것이 앞으로 나오는 모션 */
export const createTools =
  (input: { current: ToolsInput }): BuildMotion =>
  (canvas, { lite }) => {
    const stage = createStage(canvas, {
      lite,
      fov: 26,
      near: 1,
      far: 300,
      sun: 2.3,
      environment: 0.5,
      shadow: { x: 40, y: 24, near: 1, far: 140, radius: 5 }
    })
    const { scene, camera, sun } = stage
    scene.background = new Color(BLUE)
    sun.position.set(-20, 40, 38)
    camera.position.set(0, 7, 50)
    camera.lookAt(0, 0, 0)

    const kit = createKit()
    const { ids } = input.current
    const slots = ids.map((id) => {
      const slot = kit.group(scene)
      MAKE[id](kit, kit.group(slot))
      return slot
    })

    const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ opacity: 0.22 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -6.2
    floor.receiveShadow = true
    scene.add(floor)
    kit.own(floor.geometry)
    kit.own(floor.material)

    const ray = new Raycaster()
    const onClick = (event: MouseEvent) => {
      const area = canvas.getBoundingClientRect()
      ray.setFromCamera(
        new Vector2(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2),
        camera
      )
      const hit = slots.findIndex((slot) => ray.intersectObject(slot, true).length > 0)
      if (hit >= 0) input.current.pick(hit)
    }
    canvas.addEventListener('click', onClick)

    let at = input.current.index
    let before = 0
    const n = ids.length
    return {
      draw: (t, playing) => {
        const dt = Math.min(0.05, Math.max(0, t - before))
        before = t
        // 여덟 개가 고리로 이어져 있어 가까운 쪽으로 돕니다.
        const gap = ((((input.current.index - at) % n) + n * 1.5) % n) - n / 2
        at += gap * (playing ? 1 - Math.exp(-dt * 6) : 1)
        slots.forEach((slot, i) => {
          const d = ((((i - at) % n) + n * 1.5) % n) - n / 2
          const near = Math.max(0, 1 - Math.abs(d))
          const side = Math.sign(d) * Math.min(1, Math.abs(d))
          slot.position.set(d * 8.6 + side * 3.2, -1.6 + near * 1.5 + Math.sin(t * 1.1 + i * 1.7) * 0.25, -Math.abs(d) * 5 + near * 5)
          slot.scale.setScalar(0.72 + near * 0.62)
          slot.rotation.y = -0.35 + Math.sin(t * 0.6 + i) * (0.12 + near * 0.35)
          slot.rotation.x = 0.1
          slot.children[0].children.forEach((part) => {
            if (part.userData.turn) part.rotation.z = t * (part.userData.turn as number)
          })
        })
        stage.render()
      },
      resize: (w, h) => {
        stage.resize(w, h)
        const far = Math.max(40, 17 / (2 * Math.tan((13 * Math.PI) / 180) * (w / h)))
        camera.position.set(0, far * 0.14, far)
        camera.lookAt(0, 0, 0)
      },
      lighten: stage.lighten,
      dispose: () => {
        canvas.removeEventListener('click', onClick)
        kit.dispose()
        stage.dispose()
      }
    }
  }
