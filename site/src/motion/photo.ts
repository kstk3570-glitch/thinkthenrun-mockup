import { DoubleSide, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, Texture } from 'three'
import { createStage, type BuildMotion } from './stage'

const WIDTH = 12
const HEIGHT = 8
const DEPTH = 5.2

const read = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })

/** 사진과 깊이 그림으로 앞면만 있는 입체를 만들어 돌리는 모션 */
export const createPhoto =
  (photo: string, depth: string): (() => Promise<{ default: BuildMotion }>) =>
  async () => {
    const [picture, map] = await Promise.all([read(photo), read(depth)])
    const build: BuildMotion = (canvas, { lite, invalidate }) => {
      const stage = createStage(canvas, {
        lite,
        fov: 30,
        near: 1,
        far: 80,
        alpha: true,
        sun: 0,
        environment: 0,
        shadow: { x: 1, y: 1, near: 1, far: 2, radius: 1 }
      })
      const { scene, camera } = stage
      const cols = lite ? 140 : 220
      const rows = Math.round((cols * HEIGHT) / WIDTH)

      const sheet = document.createElement('canvas')
      sheet.width = cols + 1
      sheet.height = rows + 1
      const pen = sheet.getContext('2d', { willReadFrequently: true })!
      pen.drawImage(map, 0, 0, sheet.width, sheet.height)
      const near = pen.getImageData(0, 0, sheet.width, sheet.height).data

      const geometry = new PlaneGeometry(WIDTH, HEIGHT, cols, rows)
      const position = geometry.attributes.position
      for (let i = 0; i < position.count; i++) position.setZ(i, (near[i * 4] / 255 - 0.5) * DEPTH)

      const texture = new Texture(picture)
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 4
      texture.needsUpdate = true
      const material = new MeshBasicMaterial({ map: texture, side: DoubleSide, toneMapped: false })
      const mesh = new Mesh(geometry, material)
      scene.add(mesh)

      let yaw = 0
      let pitch = 0
      let sway = 1
      let held: [number, number] | null = null
      const onDown = (event: PointerEvent) => {
        held = [event.clientX, event.clientY]
        canvas.setPointerCapture(event.pointerId)
        canvas.style.cursor = 'grabbing'
      }
      const onMove = (event: PointerEvent) => {
        if (!held) return
        yaw = Math.max(-1.35, Math.min(1.35, yaw + (event.clientX - held[0]) * 0.006))
        pitch = Math.max(-0.7, Math.min(0.7, pitch + (event.clientY - held[1]) * 0.004))
        held = [event.clientX, event.clientY]
        invalidate()
      }
      const onUp = () => {
        held = null
        canvas.style.cursor = 'grab'
      }
      canvas.style.cursor = 'grab'
      canvas.addEventListener('pointerdown', onDown)
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerup', onUp)
      canvas.addEventListener('pointercancel', onUp)

      return {
        draw: (t, playing) => {
          // 손으로 잡으면 저절로 흔들리던 움직임을 줄이고, 놓으면 천천히 돌아옵니다.
          sway += ((held ? 0 : 1) - sway) * 0.05
          if (playing && !held) {
            yaw *= 0.985
            pitch *= 0.985
          }
          mesh.rotation.set(pitch + Math.sin(t * 0.5) * 0.1 * sway, yaw + Math.sin(t * 0.8) * 0.5 * sway, 0)
          stage.render()
        },
        resize: (width, height) => {
          const tan = 2 * Math.tan((15 * Math.PI) / 180)
          camera.position.z = Math.max(9.6 / tan, 13.4 / (tan * (width / height))) + 1
          stage.resize(width, height)
        },
        lighten: stage.lighten,
        dispose: () => {
          canvas.removeEventListener('pointerdown', onDown)
          canvas.removeEventListener('pointermove', onMove)
          canvas.removeEventListener('pointerup', onUp)
          canvas.removeEventListener('pointercancel', onUp)
          geometry.dispose()
          texture.dispose()
          material.dispose()
          stage.dispose()
        }
      }
    }
    return { default: build }
  }
