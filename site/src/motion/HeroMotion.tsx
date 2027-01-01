import { useRef } from 'react'
import MotionCanvas, { type MotionClock } from './MotionCanvas'

const load = () => import('./thinkRun')

export default function HeroMotion({ playing }: { playing: boolean }) {
  const clock = useRef<MotionClock>({ time: 1.6, dirty: true })

  return (
    <div
      role="img"
      aria-label="수천 개의 막대가 솟아 THINK를 만들고, 오른쪽으로 번지며 RUN으로 바뀌는 3D 모션"
      className="relative flex h-[clamp(280px,42vw,620px)] w-full items-center justify-center text-[clamp(56px,14vw,200px)] font-extrabold"
    >
      <span aria-hidden="true">THINK</span>
      <MotionCanvas load={load} clock={clock} playing={playing} className="absolute inset-0 h-full w-full touch-pan-y" />
    </div>
  )
}
