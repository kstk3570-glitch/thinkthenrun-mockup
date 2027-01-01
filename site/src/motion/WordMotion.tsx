import { useRef, useState } from 'react'
import MotionCanvas, { type MotionClock } from './MotionCanvas'
import { usePlaying } from './usePlaying'

const load = () => import('./word')

// word.ts의 WORD_LOOP와 같은 값입니다. 여기서 가져오면 three가 첫 번들에 섞입니다.
const LOOP = 8
const STEPS = 1000
const START = 0.42

/** 글자를 끌어 돌리고, 막대로 시간을 되감을 수 있는 "움직임" 모션 */
export default function WordMotion() {
  const clock = useRef<MotionClock>({ time: START * LOOP, dirty: true })
  const rangeRef = useRef<HTMLInputElement>(null)
  const [playing, setPlaying] = usePlaying()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden bg-fog px-[clamp(20px,6vw,88px)] py-[clamp(36px,7vw,100px)]">
        <div className="relative">
          <svg
            viewBox="0 0 1164 420"
            role="img"
            aria-label="입체 글자 움직임이 모였다가 흩어지는 3D 모션"
            className={`block h-auto w-full ${ready && !failed ? 'opacity-0' : ''}`}
            fill="none"
            strokeWidth="36"
          >
            <g stroke="#F2308B">
              <circle cx="180" cy="92" r="60" />
              <circle cx="936" cy="126" r="82" />
            </g>
            <g stroke="#15161C">
              <path d="M0 204H360M180 222V270M420 40H650M726 8V244M1146 8V258" />
              <path d="M535 58 440 226M535 58 630 226M484 290H726V410" />
              <rect x="78" y="304" width="204" height="88" />
              <rect x="918" y="304" width="228" height="88" />
            </g>
          </svg>
          <MotionCanvas
            load={load}
            clock={clock}
            playing={playing}
            onReady={() => setReady(true)}
            onFail={() => setFailed(true)}
            onTick={(time) => {
              if (rangeRef.current) rangeRef.current.value = String(Math.round(((time / LOOP) % 1) * STEPS))
            }}
            className="absolute -left-[7%] -top-[24%] h-[150%] w-[114%] max-w-none cursor-grab touch-pan-y"
          />
        </div>
      </div>
      {!failed && (
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={`움직임 모션 ${playing ? '멈춤' : '재생'}`}
            className="min-h-11 min-w-[76px] flex-none border-2 border-night font-bold"
          >
            {playing ? '멈춤' : '재생'}
          </button>
          <input
            ref={rangeRef}
            type="range"
            min="0"
            max={STEPS}
            defaultValue={START * STEPS}
            onInput={(event) => {
              setPlaying(false)
              clock.current.time = (Number(event.currentTarget.value) / STEPS) * LOOP * 0.9999
              clock.current.dirty = true
            }}
            aria-label="움직임 모션 재생 위치"
            className="h-11 min-w-0 flex-auto cursor-grab accent-magenta"
          />
        </div>
      )}
    </div>
  )
}
