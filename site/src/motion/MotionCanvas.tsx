import { useEffect, useRef, useState, type MutableRefObject } from 'react'
import type { BuildMotion, Motion } from './stage'

/** 재생 위치(초)와 다시 그리기 요청을 부모와 나눠 쓰는 값 */
export type MotionClock = { time: number; dirty: boolean }

type Props = {
  load: () => Promise<{ default: BuildMotion }>
  clock: MutableRefObject<MotionClock>
  playing: boolean
  className: string
  onReady?: () => void
  onFail?: () => void
  onTick?: (time: number) => void
}

const SLOW_FRAME = 1 / 28
const SAMPLE_FRAMES = 45

export default function MotionCanvas(props: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const latest = useRef(props)
  latest.current = props
  // WebGL 컨텍스트를 잃으면 새 캔버스로 한 번 다시 만듭니다.
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const { clock, load } = latest.current

    let motion: Motion | null = null
    let started = false
    let gone = false
    let visible = false
    let frame = 0
    let last = 0
    let slowSum = 0
    let slowCount = 0
    let lightened = false

    const fail = () => {
      setFailed(true)
      latest.current.onFail?.()
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const elapsed = last ? (now - last) / 1000 : 0
      last = now
      const { playing, onTick } = latest.current
      if (!motion || (!playing && !clock.current.dirty)) return
      if (playing) {
        clock.current.time += Math.min(elapsed, 0.05)
        if (!lightened && elapsed > 0 && elapsed < 1) {
          slowSum += elapsed
          if (++slowCount === SAMPLE_FRAMES) {
            if (slowSum / slowCount > SLOW_FRAME) {
              motion.lighten()
              lightened = true
            }
            slowSum = slowCount = 0
          }
        }
      }
      clock.current.dirty = false
      motion.draw(clock.current.time, playing)
      onTick?.(clock.current.time)
    }

    const resize = () => {
      if (!motion || !canvas.clientWidth || !canvas.clientHeight) return
      motion.resize(canvas.clientWidth, canvas.clientHeight)
      // 크기를 바꾸면 캔버스가 비므로 같은 프레임에서 바로 다시 그립니다.
      motion.draw(clock.current.time, false)
    }

    const start = async () => {
      started = true
      try {
        const { default: build } = await load()
        if (gone) return
        const lite = window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches
        motion = build(canvas, {
          lite,
          invalidate: () => {
            clock.current.dirty = true
          }
        })
        resize()
        latest.current.onReady?.()
      } catch (error) {
        console.warn('3D 모션을 표시할 수 없습니다.', error)
        if (!gone) fail()
      }
    }

    const onLost = (event: Event) => {
      event.preventDefault()
      if (attempt < 1) setAttempt(attempt + 1)
      else fail()
    }
    canvas.addEventListener('webglcontextlost', onLost)

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)

    // 화면에 가까워지면 불러오고, 벗어나면 그리기를 멈춥니다.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) void start()
        if (entry.isIntersecting === visible) return
        visible = entry.isIntersecting
        cancelAnimationFrame(frame)
        last = 0
        if (visible) {
          clock.current.dirty = true
          frame = requestAnimationFrame(tick)
        }
      },
      { rootMargin: '200px' }
    )
    near.observe(canvas)

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      near.disconnect()
      sizes.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      motion?.dispose()
    }
  }, [attempt])

  if (failed) return null
  return <canvas key={attempt} ref={canvasRef} aria-hidden="true" className={props.className} />
}
