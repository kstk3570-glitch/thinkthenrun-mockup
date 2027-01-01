import {
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Path,
  PlaneGeometry,
  ShadowMaterial,
  Shape,
  TorusGeometry,
  type BufferGeometry,
  type Material
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { createStage, type BuildMotion } from './stage'

/** 한 번 모였다가 흩어지는 데 걸리는 시간(초). WordMotion의 LOOP와 같아야 합니다. */
const WORD_LOOP = 8

const DEPTH = 66
const WORD_WIDTH = 1164
const WORD_HEIGHT = 420
/** 캔버스가 글자 영역보다 넓은 비율입니다. WordMotion의 캔버스 너비(114%)와 같아야 합니다. */
const OVERSCAN = 1.14

type Point = [number, number]
type Part = { x: number; y: number; geometry: BufferGeometry; material: Material }

// 조각별 시작 위치(x, y, z)와 회전(x, y, z)
const FROM = [
  [0, 520, 300, 2, 3, 0],
  [-900, 0, -200, 0, 1.6, 0],
  [0, -420, 300, 2, 0, 0],
  [0, -460, -300, -2.4, 0, 1],
  [0, 420, 700, 1.8, 0, 0],
  [0, 300, -900, 0, -3, 0],
  [0, 560, 200, 0, 2.4, 0.6],
  [-200, -460, 500, 0, 2, 1],
  [700, 100, 500, 1, -3, 0],
  [520, 300, -200, 0, 2, 0],
  [300, -460, 300, 2.2, 0, -1]
]

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const back = (x: number) => 1 + 2.1 * Math.pow(x - 1, 3) + 1.1 * Math.pow(x - 1, 2)

function outline<T extends Path>(target: T, points: Point[]) {
  points.forEach(([x, y], i) => (i ? target.lineTo(x, y) : target.moveTo(x, y)))
  target.closePath()
  return target
}

function extrude(points: Point[], hole?: Point[]) {
  const shape = outline(new Shape(), points)
  if (hole) shape.holes.push(outline(new Path(), hole))
  const geometry = new ExtrudeGeometry(shape, {
    depth: DEPTH - 12,
    bevelEnabled: true,
    bevelThickness: 6,
    bevelSize: 5,
    bevelOffset: -5,
    bevelSegments: 4
  })
  geometry.translate(0, 0, -(DEPTH - 12) / 2)
  return geometry
}

const box = (a: number, b: number): Point[] => [[-a, -b], [a, -b], [a, b], [-a, b]]

/** 자음과 모음 조각이 모여 "움직임"이 되는 모션 */
const build: BuildMotion = (canvas, { lite, invalidate }) => {
  const stage = createStage(canvas, {
    lite,
    fov: 26,
    near: 50,
    far: 9000,
    alpha: true,
    sun: 2.6,
    environment: 0.75,
    shadow: { x: 900, y: 700, near: 10, far: 2600, radius: 7 }
  })
  const { scene, camera, sun } = stage
  sun.position.set(-380, 620, 900)

  const wall = new Mesh(new PlaneGeometry(6000, 4000), new ShadowMaterial({ opacity: 0.14 }))
  wall.position.z = -120
  wall.receiveShadow = true
  scene.add(wall)

  const ink = new MeshPhysicalMaterial({ color: '#1B1D26', roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25 })
  const pink = new MeshPhysicalMaterial({ color: '#F01C7E', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 })

  const bar = (x: number, y: number, w: number, h: number): Part => ({
    x: x + w / 2,
    y: y + h / 2,
    geometry: new RoundedBoxGeometry(w, h, DEPTH, 4, 6),
    material: ink
  })
  const ring = (x: number, y: number, r: number): Part => ({
    x,
    y,
    geometry: new TorusGeometry(r, 24, lite ? 20 : 32, lite ? 64 : 96),
    material: pink
  })
  const frame = (x: number, y: number, w: number, h: number): Part => ({
    x: x + w / 2,
    y: y + h / 2,
    geometry: extrude(box(w / 2, h / 2), box(w / 2 - 36, h / 2 - 36).reverse()),
    material: ink
  })
  const solid = (x: number, y: number, points: Point[]): Part => ({
    x,
    y,
    geometry: extrude(points.reverse()),
    material: ink
  })

  const parts: Part[] = [
    ring(180, 92, 58),
    bar(0, 186, 360, 36),
    bar(162, 222, 36, 48),
    frame(60, 286, 240, 124),
    bar(420, 22, 230, 36),
    solid(535, 142, [[-20, 84], [20, 84], [111, -75], [79, -93], [0, 46], [-79, -93], [-111, -75]]),
    bar(708, 8, 36, 236),
    solid(614, 341, [[-130, 69], [130, 69], [130, -69], [94, -69], [94, 33], [-130, 33]]),
    ring(936, 126, 80),
    bar(1128, 8, 36, 250),
    frame(900, 286, 264, 124)
  ]

  const word = new Group()
  scene.add(word)
  const pieces = parts.map(({ x, y, geometry, material }) => {
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    word.add(mesh)
    return { mesh, x: x - WORD_WIDTH / 2, y: WORD_HEIGHT / 2 - y }
  })

  let yaw = 0
  let pitch = 0
  let held: Point | null = null
  const onDown = (event: PointerEvent) => {
    held = [event.clientX, event.clientY]
    canvas.setPointerCapture(event.pointerId)
    canvas.style.cursor = 'grabbing'
  }
  const onMove = (event: PointerEvent) => {
    if (!held) return
    yaw = Math.max(-0.9, Math.min(0.9, yaw + (event.clientX - held[0]) * 0.005))
    pitch = Math.max(-0.7, Math.min(0.7, pitch + (event.clientY - held[1]) * 0.004))
    held = [event.clientX, event.clientY]
    invalidate()
  }
  const onUp = () => {
    held = null
    canvas.style.cursor = ''
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)

  return {
    draw: (seconds, playing) => {
      const t = (seconds / WORD_LOOP) % 1
      if (playing && !held) {
        yaw *= 0.96
        pitch *= 0.96
      }
      pieces.forEach(({ mesh, x, y }, i) => {
        const [fx, fy, fz, rx, ry, rz] = FROM[i]
        const enter = clamp((t - i * 0.016) / 0.18)
        const leave = clamp((t - 0.78 - (10 - i) * 0.008) / 0.13)
        const k = 1 - back(enter)
        const q = leave * leave * leave
        mesh.visible = enter > 0 && leave < 1
        mesh.position.set(x + fx * k, y + fy * k - q * 700, fz * k + q * 260)
        const isRing = i === 0 || i === 8
        const spin = isRing ? (1 - Math.pow(1 - clamp((t - (i ? 0.5 : 0.42)) / 0.2), 3)) * Math.PI * 2 : 0
        mesh.rotation.set(rx * k + q * 1.2, ry * k + spin, rz * k + q * (i % 2 ? 1 : -1))
      })
      word.rotation.set(0.13 + pitch, (0.5 - t) * 0.95 + yaw, 0)
      stage.render()
    },
    resize: (width, height) => {
      const seen = WORD_WIDTH * OVERSCAN * 1.14
      camera.position.z = (seen * height) / width / (2 * Math.tan((13 * Math.PI) / 180))
      stage.resize(width, height)
    },
    lighten: stage.lighten,
    dispose: () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      parts.forEach((part) => part.geometry.dispose())
      wall.geometry.dispose()
      wall.material.dispose()
      ink.dispose()
      pink.dispose()
      stage.dispose()
    }
  }
}

export default build
