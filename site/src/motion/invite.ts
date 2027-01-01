import {
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Mesh,
  MeshPhysicalMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  ShadowMaterial,
  SphereGeometry,
  TorusGeometry,
  type Group
} from 'three'
import type { Invite, InviteKind } from '../lib/invite'
import { loadDisplayFont } from './font'
import { BLUE, INK, PINK, WHITE, createKit, ease, pop } from './parts'
import { createStage, type BuildMotion } from './stage'

const W = 19
const D = 11
const H = 12.5

/** 한 줄이 입체 카드로 펼쳐지는 모션 */
export const createInvite =
  (input: { current: Invite }): BuildMotion =>
  (canvas, { lite, invalidate }) => {
    const stage = createStage(canvas, {
      lite,
      fov: 26,
      near: 1,
      far: 300,
      sun: 2.1,
      environment: 0.5,
      shadow: { x: 30, y: 30, near: 1, far: 140, radius: 5 }
    })
    const { scene, camera, sun } = stage
    scene.background = new Color('#FFC21A')
    sun.position.set(-22, 44, 34)

    const kit = createKit()
    const { add, box } = kit
    const card = kit.group(scene)

    add(card, box(W, 0.35, D, 0.12), WHITE, [0, 0, D / 2])
    const back = kit.group(card)
    add(back, box(W, H, 0.35, 0.12), WHITE, [0, H / 2, 0])

    const paper = document.createElement('canvas')
    paper.width = 1216
    paper.height = 800
    const texture = new CanvasTexture(paper)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 8
    const face = new MeshPhysicalMaterial({ map: texture, roughness: 0.7 })
    add(back, new PlaneGeometry(W - 0.5, H - 0.4), face, [0, H / 2, 0.19]).castShadow = false

    const write = (invite: Invite) => {
      const g = paper.getContext('2d')!
      const font = (weight: number, size: number) => {
        g.font = `${weight} ${size}px 'Gothic A1', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif`
      }
      const fit = (text: string, weight: number, size: number, width: number) => {
        let s = size
        font(weight, s)
        while (s > 24 && g.measureText(text).width > width) font(weight, (s -= 2))
      }
      g.fillStyle = '#FFFFFF'
      g.fillRect(0, 0, paper.width, paper.height)
      g.textBaseline = 'alphabetic'
      g.fillStyle = '#D80F6C'
      fit(invite.title, 900, 190, 1060)
      g.fillText(invite.title, 72, 236)
      g.fillStyle = INK
      const rows = [invite.when, [invite.where, invite.who].filter(Boolean).join(', ')].filter(Boolean)
      ;(rows.length ? rows : [invite.line]).forEach((row, i) => {
        fit(row, 700, 74, 1060)
        g.fillText(row, 76, 356 + i * 98)
      })
      texture.needsUpdate = true
    }

    // 모임 종류마다 카드 위에 서는 입체 장식
    const sets: Record<InviteKind, Group> = {
      meal: kit.group(card),
      birthday: kit.group(card),
      trip: kit.group(card),
      party: kit.group(card)
    }
    const piece = (kind: InviteKind, x: number, z: number) => {
      const group = kit.group(sets[kind])
      group.position.set(x, 0.18, z)
      return group
    }

    for (const [x, z, s] of [[-5, 5, 1], [-0.4, 6.6, 1.12], [4.6, 4.8, 1]] as const) {
      const glass = piece('meal', x, z)
      glass.userData.size = s
      add(glass, new CylinderGeometry(1.45, 1.3, 3.5, 32), '#FF9F0A', [0, 1.75, 0])
      add(glass, new TorusGeometry(0.95, 0.24, 12, 32), WHITE, [1.75, 1.8, 0])
      for (const [a, b, r] of [[-0.7, 0.3, 0.85], [0.6, 0.5, 0.9], [0.1, -0.5, 0.95], [0.1, 0.1, 1]]) {
        add(glass, new SphereGeometry(r, 24, 16), WHITE, [a, 3.6, b])
      }
    }

    const cake = piece('birthday', 0, 5.3)
    add(cake, new CylinderGeometry(4.1, 4.1, 2, 48), PINK, [0, 1, 0])
    add(cake, new CylinderGeometry(2.8, 2.8, 1.7, 48), WHITE, [0, 2.85, 0])
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      add(cake, new SphereGeometry(0.48, 20, 14), WHITE, [Math.cos(a) * 3.55, 2.05, Math.sin(a) * 3.55])
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3
      const at = [Math.cos(a) * 1.7, Math.sin(a) * 1.7]
      add(cake, new CylinderGeometry(0.16, 0.16, 1.7, 16), i % 2 ? BLUE : INK, [at[0], 4.5, at[1]])
      add(cake, new SphereGeometry(0.26, 16, 12), '#FF9F0A', [at[0], 5.65, at[1]]).scale.y = 1.6
    }

    const tent = piece('trip', -2.6, 5.6)
    add(tent, new ConeGeometry(3.9, 4.4, 4), PINK, [0, 2.2, 0], [0, Math.PI / 4, 0])
    add(tent, new ConeGeometry(1.25, 2.6, 3), INK, [0, 1.25, 1.75], [-0.52, 0, 0])
    for (const [x, z, s] of [[3.4, 3.6, 1.15], [6.4, 5.6, 0.9], [-7.4, 3.2, 0.85]] as const) {
      const tree = piece('trip', x, z)
      tree.userData.size = s
      add(tree, new CylinderGeometry(0.28, 0.34, 1.2, 12), INK, [0, 0.6, 0])
      add(tree, new ConeGeometry(1.6, 2.6, 24), '#1FA36B', [0, 2.1, 0])
      add(tree, new ConeGeometry(1.2, 2.2, 24), '#1FA36B', [0, 3.5, 0])
    }

    const gift = piece('party', -3, 5.6)
    add(gift, box(4.4, 3.2, 4.4), BLUE, [0, 1.6, 0])
    add(gift, box(4.8, 0.8, 4.8), BLUE, [0, 3.4, 0])
    add(gift, box(0.8, 4, 4.9, 0.05), WHITE, [0, 1.95, 0])
    add(gift, box(4.9, 4, 0.8, 0.05), WHITE, [0, 1.95, 0])
    for (const side of [-1, 1]) {
      add(gift, new TorusGeometry(0.8, 0.26, 12, 28), PINK, [side * 0.8, 4.4, 0], [0, 0, side * 0.5]).scale.y = 0.7
    }
    for (const [x, z, h, color] of [[3.2, 4.6, 5.4, PINK], [5.6, 5.6, 4.2, INK], [6.8, 3.4, 6, WHITE]] as const) {
      const balloon = piece('party', x, z)
      add(balloon, new CylinderGeometry(0.05, 0.05, h, 8), INK, [0, h / 2, 0])
      add(balloon, new SphereGeometry(1.35, 32, 24), color, [0, h + 1, 0]).scale.y = 1.16
    }

    const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ opacity: 0.24 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.2
    floor.receiveShadow = true
    scene.add(floor)
    kit.own(floor.geometry)
    kit.own(floor.material)

    let shown = input.current
    let changedAt = -9
    let disposed = false
    // 한글 글꼴은 글자 묶음별로 나뉘어 오므로, 새 글자가 도착하면 다시 씁니다.
    const show = (invite: Invite) => {
      shown = invite
      write(invite)
      const text = [invite.title, invite.when, invite.where, invite.who, invite.line].join('')
      loadDisplayFont()
        .then(() => Promise.all([900, 700].map((weight) => document.fonts.load(`${weight} 60px 'Gothic A1'`, text))))
        .then(() => {
          if (disposed || shown !== invite) return
          write(invite)
          invalidate()
        })
        .catch(() => {})
    }
    show(shown)

    let far = 60
    return {
      draw: (t, playing) => {
        if (input.current !== shown && changedAt < t - 0.5) changedAt = t
        let open = 1
        let rise = 9
        if (playing) {
          const since = t - changedAt
          if (since < 0.5) open = 1 - ease(since / 0.5)
          else {
            open = pop((since - 0.5) / 0.9)
            rise = since - 0.8
          }
          if (since >= 0.48 && input.current !== shown) show(input.current)
          if (since < 0.5) rise = (0.25 - since) * 4
        } else if (input.current !== shown) {
          show(input.current)
        }
        back.rotation.x = (1 - open) * (Math.PI / 2 - 0.05) - open * 0.16
        for (const kind of Object.keys(sets) as InviteKind[]) {
          sets[kind].visible = kind === shown.kind
          sets[kind].children.forEach((item, i) => {
            const k = Math.max(0.001, pop((rise - i * 0.12) / 0.7))
            const size = (item.userData.size as number) ?? 1
            item.scale.set(size * k, size * k, size * k)
            item.rotation.y = Math.sin(t * 0.7 + i) * 0.09
          })
        }
        card.rotation.y = -0.34 + Math.sin(t * 0.45) * 0.12
        camera.position.set(0, far * 0.44, far * 0.9)
        camera.lookAt(0, 4.6, 3)
        stage.render()
      },
      resize: (w, h) => {
        stage.resize(w, h)
        far = 29 / (2 * Math.tan((13 * Math.PI) / 180) * Math.min(1.28, w / h))
      },
      lighten: stage.lighten,
      dispose: () => {
        disposed = true
        texture.dispose()
        kit.dispose()
        stage.dispose()
      }
    }
  }
