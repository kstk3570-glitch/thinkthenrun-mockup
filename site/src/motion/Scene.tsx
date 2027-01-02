import { useRef, useState, type ReactNode } from 'react'
import MotionCanvas, { type MotionClock } from './MotionCanvas'
import type { BuildMotion } from './stage'
import { usePlaying } from './usePlaying'

type Props = {
  load: () => Promise<{ default: BuildMotion }>
  /** 값이 바뀌면 멈춘 상태에서도 한 번 다시 그립니다. */
  watch: unknown
  label: string
  /** 멈춤 단추 색 */
  tone?: 'light' | 'dark'
  start?: number
  className: string
  /** 3D를 그릴 수 없을 때 대신 보여 줄 그림 */
  fallback?: ReactNode
  children?: ReactNode
}

/** 3D 모션과 멈춤 단추를 묶은 화면 */
export default function Scene({ load, watch, label, tone = 'dark', start = 2, className, fallback, children }: Props) {
  const clock = useRef<MotionClock>({ time: start, dirty: true })
  const [playing, setPlaying] = usePlaying()
  const [failed, setFailed] = useState(false)
  const seen = useRef(watch)
  if (seen.current !== watch) {
    seen.current = watch
    clock.current.dirty = true
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div role="img" aria-label={label} className="absolute inset-0">
        <MotionCanvas load={load} clock={clock} playing={playing} className="h-full w-full touch-pan-y" onFail={() => setFailed(true)} />
        {failed && fallback}
      </div>
      {children}
      {!failed && <button
        type="button"
        onClick={() => {
          // 바뀌는 도중에 멈춰도 완성된 모습으로 섭니다.
          clock.current.dirty = true
          setPlaying(!playing)
        }}
        aria-label={`${label} ${playing ? '멈춤' : '재생'}`}
        className={`absolute bottom-4 right-4 min-h-11 min-w-[68px] border-2 text-[15px] font-bold ${
          tone === 'light' ? 'border-white bg-night text-white' : 'border-night bg-white text-night'
        }`}
      >
        {playing ? '멈춤' : '재생'}
      </button>}
    </div>
  )
}
