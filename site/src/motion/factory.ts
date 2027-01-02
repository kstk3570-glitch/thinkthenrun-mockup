import {
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PlaneGeometry,
  SRGBColorSpace,
  ShadowMaterial,
  SphereGeometry,
  TorusGeometry
} from 'three'
import { loadDisplayFont } from './font'
import { BLUE, INK, PINK, WHITE, YELLOW, createKit, ease, pop } from './parts'
import { createStage, type BuildMotion } from './stage'

/** station: 가까이 볼 자리(0 THINK, 1 MAKE, 2 CHECK, 3 RUN). null이면 라인 전체를 봅니다. */
export type FactoryInput = { station: number | null }

const GAP = 7
const CYCLE = 2.6
const MOVE = 0.4
const LAST = 6
const GREEN = '#1FA36B'
const SIGNS = [
  ['THINK', '생각'],
  ['MAKE', 'AI가 제작'],
  ['CHECK', '사람이 확인'],
  ['RUN', '운영']
]
const at = (p: number) => (p - LAST / 2) * GAP

/** THINK 글자가 컨베이어를 지나 게임, 초대장, 진로 안내가 되어 나오는 생산 라인 */
export const createFactory =
  (input: { current: FactoryInput }): BuildMotion =>
  (canvas, { lite, invalidate }) => {
    const stage = createStage(canvas, {
      lite,
      fov: 24,
      near: 1,
      far: 400,
      sun: 2.5,
      environment: 0.55,
      shadow: { x: 36, y: 20, near: 1, far: 140, radius: 5 }
    })
    const { scene, camera, sun } = stage
    // 장난감 색이 바래지 않게 합니다.
    stage.renderer.toneMapping = NeutralToneMapping
    scene.background = new Color(BLUE)
    sun.position.set(-16, 40, 34)

    const kit = createKit()
    const { add, box, group } = kit

    // 컨베이어: 윗면이 y = 0
    const belt = group(scene)
    const length = (LAST + 1.5) * GAP
    add(belt, box(length, 1, 4.6, 0.45), INK, [0, -0.52, 0])
    for (let i = 0; i < 8; i++) add(belt, box(0.5, 2.4, 3.6, 0.1), WHITE, [-length / 2 + 2 + (i * (length - 4)) / 7, -2, 0])
    const slats = Math.floor((length - 1.4) / 1.4)
    const slat = new InstancedMesh(box(0.16, 0.06, 4.1, 0.02), new MeshPhysicalMaterial({ color: '#4A4E5E', roughness: 0.6 }), slats)
    slat.frustumCulled = false
    slat.receiveShadow = true
    belt.add(slat)
    kit.own(slat.geometry)
    kit.own(slat.material as MeshPhysicalMaterial)
    const matrix = new Matrix4()

    // 자리마다 세운 이름판
    const boards = SIGNS.map((words, i) => {
      const paper = document.createElement('canvas')
      paper.width = 768
      paper.height = 304
      const texture = new CanvasTexture(paper)
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 8
      const board = group(scene)
      board.position.set(at(i * 2), -1.5, 4.1)
      board.rotation.x = -0.16
      add(board, box(6.5, 2.6, 0.4, 0.16), i === 2 ? YELLOW : WHITE)
      add(board, new PlaneGeometry(6.3, 2.49), new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }), [0, 0, 0.21]).castShadow = false
      return { paper, texture, words }
    })
    const write = () => {
      for (const { paper, texture, words } of boards) {
        const g = paper.getContext('2d')!
        g.clearRect(0, 0, paper.width, paper.height)
        g.fillStyle = INK
        g.textAlign = 'center'
        g.font = "900 150px 'Gothic A1', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
        g.fillText(words[0], 384, 158)
        g.font = "800 72px 'Gothic A1', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
        g.fillText(words[1], 384, 256)
        texture.needsUpdate = true
      }
    }
    write()
    let disposed = false
    loadDisplayFont()
      .then(() => Promise.all([900, 800].map((weight) => document.fonts.load(`${weight} 72px 'Gothic A1'`, SIGNS.flat().join('')))))
      .then(() => {
        if (disposed) return
        write()
        invalidate()
      })
      .catch(() => {})

    // THINK: 글자가 떨어지는 생각 구름
    const cloud = group(scene)
    for (const [x, y, z, r] of [[0, 0, 0, 2.2], [-2.3, -0.5, 0.2, 1.5], [2.3, -0.4, 0, 1.6], [-1.1, 1.1, -0.3, 1.5], [1.2, 1, -0.2, 1.6]]) {
      add(cloud, new SphereGeometry(r, 32, 24), WHITE, [x, y, z])
    }

    // MAKE: 지나가면 물건으로 바뀌는 기계
    const maker = group(scene)
    maker.position.x = at(2)
    add(maker, box(7.6, 6.6, 6.4, 0.7), PINK, [0, 3.2, 0])
    for (const side of [-1, 1]) add(maker, box(0.3, 4.6, 4.5, 0.12), INK, [side * 3.72, 2.3, 0])
    add(maker, new CylinderGeometry(1.75, 1.75, 0.5, 48), WHITE, [-1, 3.7, 3.15], [Math.PI / 2, 0, 0])
    const glow = new MeshPhysicalMaterial({ color: YELLOW, emissive: YELLOW, emissiveIntensity: 0.5, roughness: 0.3 })
    add(maker, new CylinderGeometry(1.35, 1.35, 0.3, 48), glow, [-1, 3.7, 3.35], [Math.PI / 2, 0, 0])
    const gear = group(maker)
    gear.position.set(2.2, 4.3, 3.45)
    add(gear, new CylinderGeometry(0.85, 0.85, 0.4, 32), INK, [0, 0, 0], [Math.PI / 2, 0, 0])
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      add(gear, box(0.4, 0.5, 0.4, 0.05), INK, [Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0], [0, 0, a - Math.PI / 2])
    }
    add(gear, new CylinderGeometry(0.3, 0.3, 0.5, 24), WHITE, [0, 0, 0], [Math.PI / 2, 0, 0])
    for (const [x, color] of [[1.5, BLUE], [2.3, YELLOW], [3.1, WHITE]] as const) add(maker, new SphereGeometry(0.28, 20, 14), color, [x - 0.1, 2.1, 3.2])
    add(maker, new CylinderGeometry(0.75, 0.9, 1.8, 32), WHITE, [1.8, 7.2, -0.8])
    const puffs = [0, 1, 2].map(() => add(maker, new SphereGeometry(0.75, 24, 16), WHITE))

    // CHECK: 불이 켜진 자리와 돋보기를 든 사람
    const check = group(scene)
    check.position.x = at(4)
    add(check, new CylinderGeometry(6.2, 6.2, 0.3, 64), YELLOW, [0, -2.9, -0.6])
    const person = group(check)
    person.position.set(-0.6, -2.7, -4)
    add(person, new CylinderGeometry(1.45, 1.75, 5.4, 40), INK, [0, 2.7, 0])
    add(person, new SphereGeometry(1.45, 40, 24), INK, [0, 5.4, 0])
    add(person, box(1.5, 2.1, 0.3, 0.12), YELLOW, [0, 4.5, 1.38], [-0.06, 0, 0])
    const head = group(person)
    head.position.y = 8
    add(head, new SphereGeometry(1.5, 40, 28), '#FFD3B0')
    add(head, new SphereGeometry(1.58, 40, 20, 0, Math.PI * 2, 0, 1.35), YELLOW, [0, 0.22, -0.06], [-0.22, 0, 0])
    add(head, new CylinderGeometry(1.75, 1.75, 0.16, 40, 1, false, -1.1, 2.2), YELLOW, [0, 0.55, 0.35], [0.1, 0, 0])
    for (const side of [-1, 1]) add(head, new SphereGeometry(0.17, 16, 12), INK, [side * 0.5, -0.12, 1.42])
    add(head, new TorusGeometry(0.34, 0.07, 10, 24, Math.PI), INK, [0, -0.45, 1.36], [0.3, 0, Math.PI])
    const arm = group(person)
    arm.position.set(1.5, 5.4, 0.4)
    add(arm, new CylinderGeometry(0.42, 0.42, 2.6, 24), INK, [0.3, 0, 1.2], [Math.PI / 2, 0, 0])
    add(arm, new SphereGeometry(0.52, 24, 16), '#FFD3B0', [0.3, 0, 2.6])
    add(arm, new CylinderGeometry(0.16, 0.16, 1.5, 16), PINK, [0.1, 0.55, 2.7], [0, 0, 0.3])
    add(arm, new TorusGeometry(1.25, 0.2, 14, 48), PINK, [-0.55, 2.3, 2.7])
    const glass = new MeshPhysicalMaterial({ color: WHITE, transparent: true, opacity: 0.35, roughness: 0.1 })
    add(arm, new CylinderGeometry(1.2, 1.2, 0.06, 40), glass, [-0.55, 2.3, 2.7], [Math.PI / 2, 0, 0]).castShadow = false
    const mark = group(check)
    mark.position.set(3.7, 5.6, 0.5)
    add(mark, new CylinderGeometry(1.6, 1.6, 0.45, 48), GREEN, [0, 0, 0], [Math.PI / 2, 0, 0])
    add(mark, box(0.42, 1.1, 0.3, 0.1), WHITE, [-0.55, -0.22, 0.3], [0, 0, 0.78])
    add(mark, box(0.42, 1.95, 0.3, 0.1), WHITE, [0.25, 0.06, 0.3], [0, 0, -0.66])

    // RUN: 물건이 뛰어나가는 출발대
    const run = group(scene)
    run.position.x = at(6)
    add(run, box(6.4, 0.5, 6.2, 0.2), WHITE, [0.4, -0.2, 0])
    const flag = group(run)
    flag.position.set(-2.1, 0, -2.7)
    add(flag, new CylinderGeometry(0.16, 0.16, 8, 16), INK, [0, 4, 0])
    const cloth = group(flag)
    cloth.position.set(0.1, 6.7, 0)
    for (let i = 0; i < 12; i++) {
      add(cloth, box(0.95, 0.85, 0.12, 0), (i + Math.floor(i / 4)) % 2 ? INK : WHITE, [0.5 + (i % 4) * 0.95, 0.9 - Math.floor(i / 4) * 0.85, 0])
    }

    // 라인 위의 글자와 물건. 한 번 만들고 복제해서 씁니다.
    const letter = (bars: [number, number, number, number, number?][]) => {
      const shape = new Group()
      for (const [x, y, w, h, turn = 0] of bars) add(shape, box(w, h, 1.3, 0.12), WHITE, [x, y, 0], [0, 0, turn])
      return shape
    }
    const letters = [
      letter([[0, 1.6, 0.9, 3.2], [0, 3.25, 3, 0.9]]),
      letter([[-1.15, 1.85, 0.85, 3.7], [1.15, 1.85, 0.85, 3.7], [0, 1.85, 1.7, 0.8]]),
      letter([[0, 1.85, 0.95, 3.7]]),
      letter([[-1.2, 1.85, 0.8, 3.7], [1.2, 1.85, 0.8, 3.7], [0, 1.85, 0.85, 3.9, 0.6]]),
      letter([[-1.05, 1.85, 0.85, 3.7], [0.35, 2.6, 0.85, 2.7, -0.82], [0.45, 1.1, 0.85, 2.7, 0.78]])
    ]

    const car = new Group()
    add(car, box(4.6, 1.15, 2.3, 0.4), PINK, [0, 1, 0])
    add(car, box(2.3, 1.05, 1.9, 0.38), WHITE, [-0.3, 1.9, 0])
    add(car, box(1.9, 0.6, 1.96, 0.1), INK, [-0.3, 1.9, 0])
    add(car, box(0.5, 0.2, 2.3, 0.06), YELLOW, [-2.1, 2, 0])
    for (const x of [-1.4, 1.4]) {
      for (const z of [-1.1, 1.1]) {
        add(car, new CylinderGeometry(0.62, 0.62, 0.5, 28), INK, [x, 0.62, z], [Math.PI / 2, 0, 0])
        add(car, new CylinderGeometry(0.28, 0.28, 0.54, 20), WHITE, [x, 0.62, z], [Math.PI / 2, 0, 0])
      }
    }

    const card = new Group()
    add(card, box(3.8, 0.2, 2.6, 0.06), WHITE, [0, 0.1, 0.3])
    add(card, box(3.8, 2.9, 0.2, 0.06), WHITE, [0, 1.5, -0.95], [-0.14, 0, 0])
    add(card, box(2.6, 0.42, 0.1, 0.04), PINK, [0, 2.35, -0.94], [-0.14, 0, 0])
    add(card, new ConeGeometry(1, 1.35, 4), PINK, [-0.7, 0.86, 0.5], [0, Math.PI / 4, 0])
    for (const [x, s] of [[0.75, 1], [1.4, 0.75]]) add(card, new ConeGeometry(0.5 * s, 1.4 * s, 20), GREEN, [x, 0.2 + 0.7 * s, 0.4])

    const cap = new Group()
    add(cap, box(3.4, 0.7, 2.5, 0.1), YELLOW, [0, 0.36, 0], [0, 0.1, 0])
    add(cap, box(3.1, 0.6, 2.3, 0.1), PINK, [0.1, 1, 0], [0, -0.12, 0])
    add(cap, new CylinderGeometry(0.95, 1, 0.75, 32), INK, [0, 1.65, 0])
    add(cap, box(2.8, 0.18, 2.8, 0.05), INK, [0, 2.1, 0], [0, Math.PI / 4, 0])
    add(cap, new CylinderGeometry(0.06, 0.06, 1, 10), YELLOW, [1.35, 1.65, 0.75])
    add(cap, new CylinderGeometry(0.1, 0.2, 0.4, 14), YELLOW, [1.35, 1.1, 0.75])

    const goods = [car, card, cap]
    const slots = Array.from({ length: LAST + 4 }, () => {
      const holder = group(scene)
      const words = letters.map((shape) => shape.clone())
      const made = goods.map((shape) => shape.clone())
      holder.add(...words, ...made)
      return { holder, words, made }
    })

    const floor = new Mesh(new PlaneGeometry(600, 400), new ShadowMaterial({ opacity: 0.2 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -3.06
    floor.receiveShadow = true
    scene.add(floor)
    kit.own(floor.geometry)
    kit.own(floor.material)

    let narrow = false
    let aspect = 2
    let look: number | null = null
    let wide = 0
    let last = -1

    return {
      draw: (t, playing) => {
        const beat = t / CYCLE
        const whole = Math.floor(beat)
        const part = beat - whole
        const progress = whole + ease(part / MOVE)
        const rest = Math.max(0, (part - MOVE) / (1 - MOVE))

        const shift = (progress * GAP) % 1.4
        for (let i = 0; i < slats; i++) slat.setMatrixAt(i, matrix.makeTranslation(-length / 2 + 0.9 + ((i * 1.4 + shift) % (slats * 1.4)), 0, 0))
        slat.instanceMatrix.needsUpdate = true

        slots.forEach(({ holder, words, made }, i) => {
          // i번째 칸은 지나간 물건을 새 글자로 바꿔 다시 씁니다.
          const count = slots.length
          const n = whole + 1 - ((((whole + 1 - i) % count) + count) % count)
          const p = progress - n
          holder.visible = p > -1 && p < LAST + 1.6
          if (!holder.visible) return
          const done = p >= 2
          const which = ((n % 5) + 5) % 5
          const item = ((n % 3) + 3) % 3
          words.forEach((word, k) => (word.visible = !done && k === which))
          made.forEach((thing, k) => (thing.visible = done && k === item))
          const fall = Math.max(0, -p)
          const leave = Math.max(0, p - LAST)
          holder.position.set(
            at(Math.max(0, p)) + leave * leave * 16,
            fall > 0 ? fall * 8.5 : Math.sin(Math.min(1, leave) * Math.PI) * 2.4,
            0
          )
          const size = fall > 0 ? 1 - fall * 0.5 : 1
          holder.scale.setScalar(size)
          holder.rotation.set(0, done ? -0.35 + leave * 0.35 : 0, fall * 0.5 - Math.sin(Math.min(1, leave) * Math.PI * 2) * 0.16)
        })

        cloud.position.set(at(0), 9.2 + Math.sin(t * 1.3) * 0.25, -0.6)
        cloud.scale.setScalar(1 + Math.sin(part * Math.PI) * 0.05)

        const work = Math.sin(Math.min(1, rest) * Math.PI)
        maker.scale.set(1 + Math.sin(t * 22) * 0.012 * work, 1 + Math.sin(t * 17) * 0.02 * work, 1)
        gear.rotation.z = -t * 1.6
        glow.emissiveIntensity = 0.3 + work * 0.9
        puffs.forEach((puff, i) => {
          const u = (t * 0.45 + i / 3) % 1
          puff.position.set(1.8 + Math.sin(u * 5 + i) * 0.4, 8.2 + u * 3, -0.8)
          puff.scale.setScalar(Math.max(0.01, Math.sin(u * Math.PI)) * 0.95)
        })

        const lean = ease(rest * 3) * (1 - ease((rest - 0.82) / 0.18))
        arm.rotation.x = -0.35 + lean * 1.25
        arm.rotation.y = 0.95 * (1 - lean) - lean * 0.35 + Math.sin(rest * Math.PI * 3) * 0.14 * lean
        head.rotation.set(0.12 + lean * 0.22, 0.12 + lean * 0.16, 0)
        // 확인을 마친 표시는 다음 칸으로 넘어가기 직전까지 남습니다.
        mark.scale.setScalar(Math.max(0.001, pop((rest - 0.5) / 0.22) * (1 - ease(part / 0.2) + ease((part - MOVE) / 0.1))))
        if (rest < 0.5 && part > 0.2) mark.scale.setScalar(0.001)
        cloth.rotation.y = Math.sin(t * 2.1) * 0.18

        const { station } = input.current
        // 좁은 화면에서는 글자 하나를 처음부터 끝까지 따라갑니다.
        const lap = progress % 8
        const follow = lap <= LAST ? lap : LAST * (1 - ease((lap - LAST) / 2))
        const targetLook = station !== null ? at(station * 2) : narrow ? at(follow) : 1
        const targetWide = station !== null || narrow ? (narrow ? 17 : 27) : 57
        const step = look === null || !playing ? 1 : Math.min(1, Math.max(0, t - last) * (station !== null ? 4 : 6))
        last = t
        look = look === null ? targetLook : look + (targetLook - look) * step
        wide = wide === 0 ? targetWide : wide + (targetWide - wide) * step
        const high = 17.5
        const far = Math.max(wide / aspect, high) / (2 * Math.tan((12 * Math.PI) / 180))
        camera.position.set(look + far * 0.1 + Math.sin(t * 0.3) * 0.8, 3.4 + far * 0.3, far * 0.95)
        camera.lookAt(look, 3.4, 0)
        sun.position.x = -16 + look * 0.6
        sun.target.position.x = look * 0.6
        sun.target.updateMatrixWorld()
        stage.render()
      },
      resize: (w, h) => {
        stage.resize(w, h)
        aspect = w / h
        narrow = aspect < 1.75
        look = null
        wide = 0
      },
      lighten: stage.lighten,
      dispose: () => {
        disposed = true
        boards.forEach(({ texture }) => texture.dispose())
        slat.dispose()
        kit.dispose()
        stage.dispose()
      }
    }
  }
