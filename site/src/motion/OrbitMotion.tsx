import { useRef, useState } from 'react'
import MotionCanvas, { type MotionClock } from './MotionCanvas'

const load = () => import('./orbit')

export default function OrbitMotion({ playing }: { playing: boolean }) {
  const clock = useRef<MotionClock>({ time: 0.6, dirty: true })
  const [failed, setFailed] = useState(false)

  return (
    <div
      role="img"
      aria-label="구슬이 8자 궤도에서 느려졌다가 꼬리를 길게 늘이며 달리는 3D 모션"
      className="relative flex aspect-video w-full items-center justify-center bg-magenta text-[17px] text-night"
    >
      {failed && '이 기기에서는 3D를 표시할 수 없습니다'}
      <MotionCanvas
        load={load}
        clock={clock}
        playing={playing}
        onFail={() => setFailed(true)}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  )
}
