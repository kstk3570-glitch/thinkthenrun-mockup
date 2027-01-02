import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'
import type { Game, Hud, Summary } from './game'
import { COURSES, FREE, PLACES, spot, type Course, type Place } from './places'

type State = 'poster' | 'loading' | 'failed' | 'menu' | 'play' | 'paused' | 'map' | 'done'

const BASE = `${import.meta.env.BASE_URL}seoul/`
const KEEP = 'seoul-sky-stamps'
const solid = 'inline-flex min-h-[52px] items-center justify-center bg-[#FFC21A] px-7 text-[17px] font-extrabold text-night hover:bg-white'
const outline = 'inline-flex min-h-[52px] items-center justify-center border-2 border-white px-5 text-[17px] font-bold text-white hover:bg-white hover:text-night aria-pressed:bg-white aria-pressed:text-night'
const chip = 'pointer-events-auto inline-flex min-h-11 items-center justify-center bg-night/60 px-3.5 text-[15px] font-bold text-white hover:bg-night aria-pressed:bg-[#FFC21A] aria-pressed:text-night'
const shade = '[text-shadow:0_1px_6px_rgba(0,0,0,0.8)]'

const TIMES: [string, number, string][] = [
  ['아침', 7.6, '아침으로'],
  ['낮', 12, '낮으로'],
  ['노을', 18.5, '노을로'],
  ['밤', 21, '밤으로']
]
// 지도 그림이 덮는 범위(m)
const AREA = { x0: -20000, y1: 16000, w: 38000, h: 32000 }

const readStamps = () => {
  try {
    const list = JSON.parse(localStorage.getItem(KEEP) ?? '[]')
    return Array.isArray(list) ? list.filter((id): id is string => PLACES.some((p) => p.id === id)) : []
  } catch {
    return []
  }
}

function Panel({ children, clear = false }: { children: ReactNode; clear?: boolean }) {
  return (
    <div className={`absolute inset-0 z-20 overflow-y-auto ${clear ? 'bg-gradient-to-t from-night/95 via-night/50 to-night/10' : 'bg-night/80'}`}>
      <div className="flex min-h-full flex-col items-start justify-end gap-5 p-[clamp(20px,4vw,56px)]">{children}</div>
    </div>
  )
}
const Title = ({ children }: { children: ReactNode }) => <h2 className="text-balance text-[clamp(30px,4.6vw,60px)] font-extrabold leading-[1.15] tracking-[-0.03em]">{children}</h2>

function Hold({ label, name, onHold, className = '' }: { label: string; name: string; onHold: (on: boolean) => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={name}
      className={`pointer-events-auto flex h-[68px] w-[68px] touch-none items-center justify-center rounded-full border-2 border-white/80 bg-night/50 text-[15px] font-bold text-white active:bg-white/50 ${className}`}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        onHold(true)
      }}
      onPointerUp={() => onHold(false)}
      onPointerCancel={() => onHold(false)}
      onContextMenu={(event) => event.preventDefault()}
    >
      {label}
    </button>
  )
}

/** 휴대폰 조작: 왼쪽은 방향, 나머지 화면은 둘러보기, 오른쪽 단추는 높이와 속도 */
function TouchPad({ game }: { game: Game }) {
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const origin = useRef<{ id: number; x: number; y: number } | null>(null)
  useEffect(() => () => void Object.assign(game.input, { turn: 0, push: 0, rise: 0, boost: false }), [game])
  const move = (event: ReactPointerEvent) => {
    const o = origin.current
    if (o?.id !== event.pointerId) return
    const dx = event.clientX - o.x
    const dy = event.clientY - o.y
    const k = Math.min(1, 46 / (Math.hypot(dx, dy) || 1))
    setKnob({ x: dx * k, y: dy * k })
    game.input.turn = (dx * k) / 46
    game.input.push = (-dy * k) / 46
  }
  const end = (event: ReactPointerEvent) => {
    if (origin.current?.id !== event.pointerId) return
    origin.current = null
    setKnob({ x: 0, y: 0 })
    game.input.turn = game.input.push = 0
  }
  return (
    <>
      <div
        className="pointer-events-auto absolute bottom-5 left-4 h-[132px] w-[132px] touch-none rounded-full border-2 border-white/60 bg-night/30"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          const box = event.currentTarget.getBoundingClientRect()
          origin.current = { id: event.pointerId, x: box.left + box.width / 2, y: box.top + box.height / 2 }
          move(event)
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <div className="absolute left-1/2 top-1/2 h-14 w-14 rounded-full bg-white/80" style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }} />
      </div>
      <div className="absolute bottom-5 right-4 grid grid-cols-2 gap-2.5">
        <Hold label="빠르게" name="빠르게 날기" onHold={(on) => (game.input.boost = on)} className="row-span-2 self-center" />
        <Hold label="위로" name="위로 올라가기" onHold={(on) => (game.input.rise = on ? 1 : 0)} />
        <Hold label="아래로" name="아래로 내려가기" onHold={(on) => (game.input.rise = on ? -1 : 0)} />
      </div>
    </>
  )
}

export default function SkyScreen() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const game = useRef<Game | null>(null)
  const [state, setState] = useState<State>('poster')
  const [progress, setProgress] = useState(0)
  const [stamps, setStamps] = useState<string[]>(readStamps)
  const [card, setCard] = useState<Place | null>(null)
  const [result, setResult] = useState<{ course: Course; summary: Summary } | null>(null)
  const [muted, setMuted] = useState(false)
  const [flow, setFlow] = useState(true)
  const [top, setTop] = useState(false)
  const [cover, setCover] = useState(false)
  const [when, setWhen] = useState(1)
  const [hint, setHint] = useState(true)
  const [full, setFull] = useState(false)
  const [docked, setDocked] = useState(true)
  const touch = useMediaQuery('(pointer: coarse)')
  const live = state === 'play'
  const liveRef = useRef(live)
  liveRef.current = live
  // 휴대폰에서는 게임이 화면을 다 쓰게 한다.
  const wide = touch && !docked

  useEffect(
    () => () => {
      game.current?.dispose()
      game.current = null
    },
    []
  )
  useEffect(() => {
    if (live) game.current?.start()
    else game.current?.pause()
  }, [live])
  useEffect(() => {
    if (!card) return
    const timer = window.setTimeout(() => setCard(null), 9000)
    return () => window.clearTimeout(timer)
  }, [card])
  useEffect(() => {
    if (!live || !hint) return
    const timer = window.setTimeout(() => setHint(false), 14000)
    return () => window.clearTimeout(timer)
  }, [live, hint])

  const makeHud = useCallback((box: HTMLElement): Hud => {
    const cache = new Map<string, string>()
    const marker = box.querySelector<HTMLElement>('[data-hud="marker"]')!
    const map = box.querySelector<HTMLCanvasElement>('[data-hud="map"]')!
    const g = map.getContext('2d')!
    const picture = new Image()
    picture.src = `${BASE}seoul.jpg`
    let count = 0
    return {
      text: (key, value) => {
        if (cache.get(key) === value) return
        cache.set(key, value)
        box.querySelectorAll(`[data-text="${key}"]`).forEach((node) => (node.textContent = value))
      },
      marker: (x, y, visible) => {
        marker.style.opacity = visible ? '1' : '0'
        marker.style.transform = `translate(${(x * box.clientWidth).toFixed(1)}px, ${(y * box.clientHeight).toFixed(1)}px)`
      },
      stamp: (place) => {
        setCard(place)
        setStamps((list) => {
          if (list.includes(place.id)) return list
          const next = [...list, place.id]
          try {
            localStorage.setItem(KEEP, JSON.stringify(next))
          } catch {
            // 저장을 막은 화면에서는 이번 여행 동안만 기억합니다.
          }
          return next
        })
      },
      done: (course, summary) => {
        setResult({ course, summary })
        window.setTimeout(() => liveRef.current && setState('done'), 3800)
      },
      cover: setCover,
      map: (x, y, heading, goal) => {
        if (count++ % 3) return
        const n = map.width
        const span = 5200
        const k = n / span
        g.save()
        g.fillStyle = '#4f7f9c'
        g.fillRect(0, 0, n, n)
        g.translate(n / 2, n / 2)
        if (picture.complete && picture.naturalWidth) g.drawImage(picture, (AREA.x0 - x) * k, (y - AREA.y1) * k, AREA.w * k, AREA.h * k)
        for (const p of PLACES) {
          const s = spot(p)
          g.fillStyle = '#ffffff'
          g.beginPath()
          g.arc((s.x - x) * k, (y - s.y) * k, 4, 0, 7)
          g.fill()
        }
        if (goal) {
          const dx = (goal.x - x) * k
          const dy = (y - goal.y) * k
          const d = Math.hypot(dx, dy)
          const r = Math.min(1, (n / 2 - 14) / (d || 1))
          g.fillStyle = '#FFC21A'
          g.strokeStyle = '#15161c'
          g.lineWidth = 3
          g.beginPath()
          g.arc(dx * r, dy * r, 9, 0, 7)
          g.fill()
          g.stroke()
        }
        g.rotate(heading)
        g.fillStyle = '#e2452f'
        g.strokeStyle = '#fff'
        g.lineWidth = 3
        g.beginPath()
        g.moveTo(0, -15)
        g.lineTo(10, 11)
        g.lineTo(0, 5)
        g.lineTo(-10, 11)
        g.closePath()
        g.stroke()
        g.fill()
        g.restore()
      }
    }
  }, [])

  // 키보드와 마우스
  useEffect(() => {
    const surface = canvas.current!
    const held = new Set<string>()
    const any = (...codes: string[]) => (codes.some((c) => held.has(c)) ? 1 : 0)
    const apply = () => {
      const input = game.current?.input
      if (!input || touch) return
      input.turn = any('KeyD', 'ArrowRight') - any('KeyA', 'ArrowLeft')
      input.push = any('KeyW', 'ArrowUp') - any('KeyS', 'ArrowDown')
      input.rise = any('KeyE', 'Space') - any('KeyQ', 'KeyC')
      input.boost = !!any('ShiftLeft', 'ShiftRight')
    }
    const USED = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyQ', 'KeyC', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']
    const key = (event: KeyboardEvent) => {
      if (event.type === 'keyup') {
        held.delete(event.code)
        return apply()
      }
      if (!game.current || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.code === 'KeyM' && !event.repeat) setState((s) => (s === 'play' ? 'map' : s === 'map' ? 'play' : s))
      if (event.code === 'Escape' && !event.repeat) setState((s) => (s === 'play' ? 'paused' : s === 'map' ? 'play' : s))
      if (!liveRef.current) return
      if (USED.includes(event.code)) {
        event.preventDefault()
        held.add(event.code)
        return apply()
      }
      if (event.repeat) return
      if (event.code === 'KeyV') setTop(!game.current.top), game.current.flip()
    }
    const drags = new Map<number, [number, number]>()
    const down = (event: PointerEvent) => {
      if (!liveRef.current) return
      surface.setPointerCapture(event.pointerId)
      drags.set(event.pointerId, [event.clientX, event.clientY])
    }
    const move = (event: PointerEvent) => {
      const last = drags.get(event.pointerId)
      if (!last) return
      game.current?.look((event.clientX - last[0]) * 0.005, (event.clientY - last[1]) * 0.004)
      drags.set(event.pointerId, [event.clientX, event.clientY])
    }
    const up = (event: PointerEvent) => void drags.delete(event.pointerId)
    const wheel = (event: WheelEvent) => {
      if (!liveRef.current) return
      event.preventDefault()
      game.current?.lift(Math.sign(event.deltaY) * 14)
    }
    const leave = () => {
      held.clear()
      apply()
      if (liveRef.current) setState('paused')
    }
    const hidden = () => document.hidden && leave()
    const sizes = new ResizeObserver(([entry]) => game.current?.resize(entry.contentRect.width, entry.contentRect.height))
    const change = () => setFull(!!document.fullscreenElement)
    sizes.observe(surface)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', leave)
    document.addEventListener('visibilitychange', hidden)
    document.addEventListener('fullscreenchange', change)
    surface.addEventListener('pointerdown', down)
    surface.addEventListener('pointermove', move)
    surface.addEventListener('pointerup', up)
    surface.addEventListener('pointercancel', up)
    surface.addEventListener('wheel', wheel, { passive: false })
    return () => {
      sizes.disconnect()
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', leave)
      document.removeEventListener('visibilitychange', hidden)
      document.removeEventListener('fullscreenchange', change)
      surface.removeEventListener('pointerdown', down)
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerup', up)
      surface.removeEventListener('pointercancel', up)
      surface.removeEventListener('wheel', wheel)
    }
  }, [touch])

  const load = async () => {
    setState('loading')
    setProgress(0)
    try {
      const { Game } = await import('./game')
      if (!canvas.current || !root.current) return
      const made = await Game.create(canvas.current, makeHud(root.current), touch || window.innerWidth < 1024, setProgress)
      if (!root.current) return made.dispose()
      game.current = made
      if (import.meta.env.DEV) Object.assign(window, { seoul: made })
      made.sound.setMuted(muted)
      made.resize(canvas.current.clientWidth, canvas.current.clientHeight)
      made.begin(FREE)
      await made.settle((r) => setProgress(0.6 + r * 0.4))
      made.step(0.02)
      made.draw()
      setState('menu')
    } catch (error) {
      console.warn('게임을 시작할 수 없습니다.', error)
      game.current?.dispose()
      game.current = null
      setState('failed')
    }
  }

  const go = async (course: Course) => {
    const g = game.current
    if (!g) return
    setDocked(false)
    if (touch && !document.fullscreenElement) void root.current?.requestFullscreen?.().catch(() => {})
    setCard(null)
    setCover(true)
    setResult(null)
    g.stamps.clear()
    g.begin(course)
    await g.settle()
    setCover(false)
    setState('play')
    root.current?.scrollIntoView({ block: 'nearest' })
  }
  const visit = (place: Place) => {
    setState('play')
    void game.current?.travel(place)
  }
  const photo = async () => {
    const blob = await game.current?.photo()
    if (!blob) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = '서울-하늘-여행.jpg'
    a.click()
    window.setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  const setHour = (hour: number) => {
    if (game.current) game.current.hour = hour
  }
  const toggleFlow = () => {
    setFlow(!flow)
    if (game.current) game.current.flow = flow ? 0 : 1 / 75
  }
  const leaveGame = () => {
    setDocked(true)
    if (document.fullscreenElement) void document.exitFullscreen()
    setState('menu')
  }
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen?.())?.catch(() => {})
  const showCanvas = !['poster', 'loading', 'failed'].includes(state)
  const help = touch
    ? '왼쪽 원판으로 방향과 속도를 정하고, 화면을 끌어 둘러봅니다. 오른쪽 단추로 오르내립니다.'
    : 'W 앞으로, A와 D 돌기, S 천천히. E 위로, Q 아래로(마우스 휠도 됩니다). Shift 빠르게, 화면을 끌면 둘러보기, V 바로 아래 보기, M 지도, Esc 멈춤.'

  return (
    <div
      ref={root}
      className={`w-full select-none overflow-hidden bg-night font-display text-white [&:fullscreen]:h-screen ${wide ? 'fixed inset-0 z-[100] h-[100dvh]' : 'relative h-[clamp(480px,calc(100svh-190px),980px)]'}`}
    >
      <canvas ref={canvas} aria-label="서울을 하늘에서 내려다보는 게임 화면" className={`absolute inset-0 h-full w-full touch-none ${live ? 'cursor-grab active:cursor-grabbing' : ''} ${showCanvas ? '' : 'opacity-0'}`} />
      {!showCanvas && <img src={`${BASE}poster.jpg`} alt="큰 날개를 펼친 나래를 타고 해 질 녘 서울 위를 나는 여행자" className="absolute inset-0 h-full w-full object-cover" />}

      {/* 비행 중 표시 */}
      <div className={`pointer-events-none absolute inset-0 z-10 text-[15px] font-bold ${live ? '' : 'invisible'}`}>
        <div className={`absolute left-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)] max-w-[56%] ${shade}`}>
          <p className="text-[clamp(18px,2vw,26px)] font-extrabold leading-[1.3]">
            <span data-text="goal" /> <span data-text="distance" className="whitespace-nowrap tabular-nums text-[#FFC21A]" />
          </p>
          <p className="mt-1 flex flex-wrap gap-x-4 tabular-nums">
            <span data-text="clock" />
            <span data-text="height" />
            <span data-text="speed" />
            <span data-text="count" />
          </p>
        </div>
        <button type="button" onClick={() => setState('map')} aria-label="서울 지도 열기" className="pointer-events-auto absolute right-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)]">
          <canvas data-hud="map" width={264} height={264} className="h-[clamp(92px,11vw,136px)] w-[clamp(92px,11vw,136px)] rounded-full border-2 border-white/90" />
        </button>
        <div data-hud="marker" aria-hidden="true" className="absolute left-0 top-0 opacity-0">
          <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <p className="whitespace-nowrap bg-[#FFC21A] px-2.5 py-1 text-night">
              <span data-text="goal" />
            </p>
            <i className="h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#FFC21A]" />
          </div>
        </div>

        <div className={`absolute flex flex-wrap gap-1.5 ${touch ? 'left-[clamp(14px,2.4vw,32px)] top-[92px] max-w-[46%] portrait:flex-col portrait:items-start' : 'bottom-[clamp(12px,2.2vw,28px)] left-[clamp(14px,2.4vw,32px)]'}`}>
          {touch ? (
            <button
              type="button"
              className={chip}
              onClick={() => {
                const next = (when + 1) % TIMES.length
                setWhen(next)
                setHour(TIMES[next][1])
              }}
            >
              {TIMES[(when + 1) % TIMES.length][2]} 바꾸기
            </button>
          ) : (
            TIMES.map(([name, hour]) => (
              <button key={name} type="button" className={chip} onClick={() => setHour(hour)}>
                {name}
              </button>
            ))
          )}
          <button type="button" className={chip} aria-pressed={flow} onClick={toggleFlow}>
            시간 흐름
          </button>
        </div>
        <div className={`absolute flex gap-1.5 ${touch ? 'right-[clamp(14px,2.4vw,32px)] top-[116px] flex-col landscape:right-[calc(clamp(14px,2.4vw,32px)+104px)] landscape:top-[clamp(12px,2.4vw,28px)] landscape:flex-row' : 'bottom-[clamp(12px,2.2vw,28px)] right-[clamp(14px,2.4vw,32px)]'}`}>
          <button
            type="button"
            className={chip}
            aria-pressed={top}
            onClick={() => {
              setTop(!top)
              game.current?.flip()
            }}
          >
            바로 아래
          </button>
          <button type="button" className={chip} onClick={() => void photo()}>
            사진
          </button>
          <button type="button" className={chip} onClick={() => setState('paused')}>
            멈춤
          </button>
        </div>
        {hint && !card && (
          <p className={`absolute left-1/2 w-[min(86vw,720px)] -translate-x-1/2 text-balance text-center leading-[1.6] ${touch ? 'portrait:top-[38%] landscape:bottom-[96px] landscape:w-[44vw]' : 'bottom-[92px]'} ${shade}`}>{help}</p>
        )}
        {card && (
          <div role="status" className={`absolute left-1/2 flex w-[min(88vw,520px)] -translate-x-1/2 items-start gap-4 bg-white p-4 text-night ${touch ? 'portrait:bottom-[196px] landscape:bottom-4 landscape:w-[44vw]' : 'bottom-[92px]'}`}>
            <div aria-hidden="true" className="flex h-[74px] w-[74px] flex-none -rotate-6 items-center justify-center rounded-full border-[3px] border-double border-[#c8322a] text-center text-[14px] font-extrabold leading-[1.15] text-[#c8322a]">
              서울
              <br />
              도착
            </div>
            <div>
              <p className="text-[20px] font-extrabold leading-[1.35]">{card.name}</p>
              <p className="mt-1 font-normal leading-[1.6]">{card.note}</p>
            </div>
          </div>
        )}
        {touch && live && game.current && <TouchPad game={game.current} />}
      </div>

      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-30 bg-[#E4EDF3] transition-opacity duration-300 ${cover ? 'opacity-100' : 'opacity-0'}`} />

      {state === 'poster' && (
        <Panel clear>
          <Title>나래를 타고 서울을 내려다보며 여행하세요</Title>
          <p className={`max-w-[38em] text-[17px] leading-[1.65] ${shade}`}>나래는 두루미를 닮은 거대한 날개 생물입니다. 실제 지도로 만든 서울 전체를 함께 날며 낮에는 골목과 가게를, 밤에는 불 켜진 도시를 지나 명소 21곳에서 도장을 모읍니다.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => void load()} className={solid}>
              서울 불러오기
            </button>
            <p className={`text-[15px] ${shade}`}>처음에 약 5MB를 받고, 날아가는 동네를 그때그때 더 받습니다.</p>
          </div>
        </Panel>
      )}
      {state === 'loading' && (
        <Panel clear>
          <p role="status" className="text-[20px] font-bold tabular-nums">
            서울을 펼치는 중 {Math.round(progress * 100)}%
          </p>
          <div className="h-2.5 w-full max-w-[520px] bg-white/25">
            <div className="h-full origin-left bg-[#FFC21A] transition-transform" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </Panel>
      )}
      {state === 'failed' && (
        <Panel>
          <Title>이 화면에서는 3D를 켤 수 없습니다</Title>
          <p role="alert" className="max-w-[36em] text-[17px] leading-[1.65]">
            앱 안의 미리보기나 오래된 기기에서는 3D(WebGL)가 꺼져 있을 수 있습니다. 크롬이나 엣지에서 이 주소를 열면 바로 할 수 있습니다.
          </p>
          <button type="button" onClick={() => void load()} className={outline}>
            다시 시도
          </button>
        </Panel>
      )}
      {state === 'menu' && (
        <Panel clear>
          <Title>어디로 떠날까요?</Title>
          <ul className="grid w-full gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {[...COURSES, FREE].map((course) => (
              <li key={course.id}>
                <button type="button" onClick={() => void go(course)} className="flex h-full min-h-[84px] w-full flex-col items-start justify-center bg-white px-5 py-3 text-left text-night hover:bg-[#FFC21A]">
                  <span className="text-[19px] font-extrabold leading-[1.35]">{course.name}</span>
                  <span className="text-[15px]">{course.note}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className={`max-w-[60em] text-[15px] leading-[1.7] ${shade}`}>{help}</p>
        </Panel>
      )}
      {state === 'paused' && (
        <Panel>
          <Title>잠시 멈춤</Title>
          <p className="max-w-[46em] text-[17px] leading-[1.7]">{help}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setState('play')} className={solid}>
              이어서 날기
            </button>
            <button type="button" onClick={() => setState('map')} className={outline}>
              지도와 도장
            </button>
            <button type="button" onClick={leaveGame} className={outline}>
              코스 고르기
            </button>
            <button
              type="button"
              aria-pressed={muted}
              onClick={() => {
                setMuted(!muted)
                game.current?.sound.setMuted(!muted)
              }}
              className={outline}
            >
              {muted ? '소리 켜기' : '소리 끄기'}
            </button>
            {!touch && (
              <button type="button" onClick={toggleFull} className={outline}>
                {full ? '전체 화면 끄기' : '전체 화면'}
              </button>
            )}
          </div>
        </Panel>
      )}
      {state === 'map' && (
        <div className="absolute inset-0 z-20 overflow-y-auto bg-night/90 p-[clamp(16px,2.6vw,36px)]">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[clamp(20px,2.4vw,30px)] font-extrabold">
              도장 {stamps.length}/{PLACES.length}
            </p>
            <button type="button" onClick={() => setState('play')} className={solid}>
              닫기
            </button>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
            <div className="relative hidden self-start sm:block" style={{ aspectRatio: `${AREA.w}/${AREA.h * 0.72}` }}>
              <div className="absolute inset-0 overflow-hidden">
                <img src={`${BASE}seoul.jpg`} alt="" className="absolute left-0 top-[-5.56%] w-full" />
              </div>
              {PLACES.map((p) => {
                const s = spot(p)
                const left = ((s.x - AREA.x0) / AREA.w) * 100
                const at = (((AREA.y1 - s.y) / AREA.h - 0.04) / 0.72) * 100
                return (
                  <button key={p.id} type="button" title={p.name} aria-label={`${p.name}로 가기`} onClick={() => visit(p)} className="group absolute z-0 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center hover:z-10" style={{ left: `${left}%`, top: `${at}%` }}>
                    <i className={`h-4 w-4 rounded-full border-2 border-night ${stamps.includes(p.id) ? 'bg-[#FFC21A]' : 'bg-white'}`} />
                    <span className="pointer-events-none absolute bottom-full hidden whitespace-nowrap bg-white px-2 py-1 text-[15px] font-bold text-night group-hover:block group-focus-visible:block">{p.name}</span>
                  </button>
                )
              })}
            </div>
            <ul className="grid grid-cols-2 content-start gap-x-4">
              {PLACES.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => visit(p)} className="flex min-h-11 w-full items-center gap-2.5 text-left text-[16px] font-bold hover:text-[#FFC21A]">
                    <i aria-hidden="true" className={`h-4 w-4 flex-none rounded-full border-2 ${stamps.includes(p.id) ? 'border-[#FFC21A] bg-[#FFC21A]' : 'border-white'}`} />
                    <span>
                      {p.name}
                      {stamps.includes(p.id) && <span className="sr-only"> 도장 받음</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {state === 'done' && result && (
        <Panel clear>
          <Title>{result.course.name}, 여행을 마쳤습니다</Title>
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {[
              ['들른 곳', `${result.summary.stops}곳`],
              ['날아간 거리', `${result.summary.km.toFixed(1)}km`],
              ['걸린 시간', `${Math.max(1, Math.round(result.summary.minutes))}분`],
              ['모은 도장', `${stamps.length}/${PLACES.length}`]
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="text-[15px]">{name}</dt>
                <dd className="text-[clamp(24px,3vw,40px)] font-extrabold tabular-nums leading-[1.25]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setState('play')} className={solid}>
              계속 날기
            </button>
            <button type="button" onClick={leaveGame} className={outline}>
              다른 코스
            </button>
          </div>
        </Panel>
      )}
    </div>
  )
}
