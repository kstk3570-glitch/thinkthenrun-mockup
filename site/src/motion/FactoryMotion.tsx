import { useRef, useState } from 'react'
import FlatFactory from '../components/FlatFactory'
import MotionCanvas, { type MotionClock } from './MotionCanvas'
import type { FactoryInput } from './factory'

const load = (input: { current: FactoryInput }) => () => import('./factory').then((m) => ({ default: m.createFactory(input) }))

/** 생산 라인 모션. 3D가 준비되기 전과 3D를 그릴 수 없는 화면에서는 평면 그림이 보입니다. */
export default function FactoryMotion({ playing, station = null, className }: { playing: boolean; station?: number | null; className: string }) {
  // 확인하는 사람 앞에 물건이 놓인 때부터 시작합니다.
  const clock = useRef<MotionClock>({ time: 30.8, dirty: true })
  const input = useRef<FactoryInput>({ station })
  const [ready, setReady] = useState(false)
  if (input.current.station !== station) {
    input.current.station = station
    clock.current.dirty = true
  }

  return (
    <div
      role="img"
      aria-label="THINK 글자가 컨베이어에 떨어져 기계를 지나고, 돋보기를 든 사람의 확인을 받은 뒤 자동차, 초대장, 학사모가 되어 나오는 3D 공장"
      className={`relative overflow-hidden bg-[#4CC3F5] ${className}`}
    >
      {!ready && <FlatFactory station={station} />}
      <MotionCanvas
        load={load(input)}
        clock={clock}
        playing={playing}
        onReady={() => setReady(true)}
        onFail={() => setReady(false)}
        className="absolute inset-0 h-full w-full touch-pan-y"
      />
    </div>
  )
}
