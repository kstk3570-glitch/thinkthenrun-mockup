import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'
import type { Game, Hud, Phase, Result } from './game'
import { MOST, STOPS } from './stops'

type State = 'poster' | 'loading' | 'failed' | Phase

const solid = 'pointer-events-auto inline-flex min-h-[52px] items-center justify-center bg-[#FFC21A] px-7 text-[17px] font-extrabold text-night hover:bg-white'
const outline = 'pointer-events-auto inline-flex min-h-[52px] items-center justify-center border-2 border-white px-6 text-[17px] font-bold text-white hover:bg-white hover:text-night'
const shade = '[text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_1px_9px_rgba(0,0,0,0.8)]'

const KEYS: Record<string, [0 | 1, number]> = { KeyW: [1, 1], ArrowUp: [1, 1], KeyS: [1, -1], ArrowDown: [1, -1], KeyA: [0, -1], ArrowLeft: [0, -1], KeyD: [0, 1], ArrowRight: [0, 1] }

/** 게임 화면 위의 글자와 막대. 매 프레임 바뀌므로 React를 거치지 않고 바로 고칩니다. */
function makeHud(root: HTMLElement, onPhase: (phase: Phase, result?: Result) => void): Hud {
  const el = (name: string) => root.querySelector<HTMLElement>(`[data-hud="${name}"]`)!
  const cache = new Map<string, string | boolean | number>()
  const fresh = (key: string, value: string | boolean | number) => cache.get(key) !== value && !!cache.set(key, value)
  const timers: Record<string, number> = {}
  const flashOn = (node: HTMLElement, key: string, ms: number) => {
    node.dataset.on = 'true'
    window.clearTimeout(timers[key])
    timers[key] = window.setTimeout(() => (node.dataset.on = 'false'), ms)
  }
  const map = el('map') as HTMLCanvasElement
  const g = map.getContext('2d')!
  let mapped = 0
  return {
    phase: onPhase,
    text: (key, value) => {
      if (fresh(`t-${key}`, value)) root.querySelectorAll(`[data-text="${key}"]`).forEach((node) => (node.textContent = value))
    },
    say: (who, line) => {
      if (!fresh('say', line)) return
      el('say').dataset.on = String(!!line)
      if (!line) return
      el('say-who').textContent = who
      el('say-line').textContent = line
    },
    toast: (line) => {
      el('toast').textContent = line
      flashOn(el('toast'), 'toast', 2200)
    },
    bar: (key, ratio) => {
      if (fresh(`b-${key}`, Math.round(ratio * 200))) el(`bar-${key}`).style.transform = `scaleX(${ratio})`
    },
    flag: (key, on) => {
      if (fresh(`f-${key}`, on)) root.dataset[key] = String(on)
    },
    hit: (critical, kill) => {
      el('hit').style.color = kill ? '#FF5A4A' : critical ? '#FFC21A' : '#fff'
      flashOn(el('hit'), 'hit', kill ? 220 : 90)
    },
    hurtFrom: (angle) => {
      el('from').style.transform = `rotate(${angle}rad)`
      flashOn(el('from'), 'from', 700)
      flashOn(el('pain'), 'pain', 180)
    },
    marker: (x, y, visible) => {
      const node = el('marker')
      if (fresh('marker', visible)) node.style.opacity = visible ? '1' : '0'
      if (visible) node.style.transform = `translate(${((x / 100) * root.clientWidth).toFixed(1)}px, ${((y / 100) * root.clientHeight).toFixed(1)}px)`
    },
    map: (draw) => {
      if (++mapped % 2) draw(g, map.width)
    }
  }
}

/** 걷는 손가락을 떼지 않고도 눌리는 단추. 브라우저는 두 번째 손가락에 click을 보내지 않으므로 닿는 순간 움직입니다. */
const tap = (run: () => void) => ({
  onPointerDown: (event: ReactPointerEvent) => {
    event.preventDefault()
    run()
  },
  // 키보드와 화면 읽기 프로그램으로 누를 때
  onClick: (event: ReactMouseEvent) => {
    if (event.detail === 0) run()
  }
})

function TouchPad({ game, rootRef }: { game: Game; rootRef: React.RefObject<HTMLDivElement> }) {
  const [stick, setStick] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null)
  const [aim, setAim] = useState(false)
  const pointers = useRef(new Map<number, { kind: 'move' | 'look'; x: number; y: number }>())
  useEffect(
    () => () => {
      Object.assign(game.input, { x: 0, y: 0, fire: false, aim: false, use: false, sprint: false })
    },
    [game]
  )

  const down = (event: ReactPointerEvent) => {
    const box = rootRef.current!.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    const kind = x < box.width * 0.42 ? 'move' : 'look'
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, { kind, x: event.clientX, y: event.clientY })
    if (kind === 'move') setStick({ x, y, dx: 0, dy: 0 })
  }
  const move = (event: ReactPointerEvent) => {
    const p = pointers.current.get(event.pointerId)
    if (!p) return
    const dx = event.clientX - p.x
    const dy = event.clientY - p.y
    if (p.kind === 'look') {
      game.look(dx * 0.0058, dy * 0.005)
      p.x = event.clientX
      p.y = event.clientY
      return
    }
    const length = Math.hypot(dx, dy)
    const k = length > 52 ? 52 / length : 1
    game.input.x = (dx * k) / 52
    game.input.y = (-dy * k) / 52
    // 끝까지 밀면 달립니다.
    game.input.sprint = length > 66
    setStick((s) => s && { ...s, dx: dx * k, dy: dy * k })
  }
  const up = (event: ReactPointerEvent) => {
    const p = pointers.current.get(event.pointerId)
    pointers.current.delete(event.pointerId)
    if (p?.kind !== 'move') return
    Object.assign(game.input, { x: 0, y: 0, sprint: false })
    setStick(null)
  }
  const look = useRef<{ id: number; x: number; y: number } | null>(null)
  const round = 'pointer-events-auto absolute flex items-center justify-center rounded-full border-2 border-white/80 bg-night/45 font-bold text-white active:bg-white/40'
  return (
    <>
      <div className="pointer-events-auto absolute inset-0 touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <div
        className="pointer-events-none absolute h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/55 bg-white/10"
        style={stick ? { left: stick.x, top: stick.y } : { left: 92, bottom: 30, transform: 'translate(-50%, 0)' }}
      >
        <div className="absolute left-1/2 top-1/2 h-12 w-12 rounded-full bg-white/75" style={{ transform: `translate(calc(-50% + ${stick?.dx ?? 0}px), calc(-50% + ${stick?.dy ?? 0}px))` }} />
      </div>
      <div className="contents group-data-[armed=false]/game:hidden">
        <button
          type="button"
          aria-label="발사"
          className={`${round} bottom-[74px] right-6 h-[88px] w-[88px] touch-none text-[17px]`}
          style={{ background: 'rgba(255, 194, 26, 0.85)', color: '#15161c' }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            look.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
            game.input.fire = true
          }}
          onPointerMove={(event) => {
            // 쏘면서 같은 손가락으로 조준합니다.
            if (look.current?.id !== event.pointerId) return
            game.look((event.clientX - look.current.x) * 0.0058, (event.clientY - look.current.y) * 0.005)
            look.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
          }}
          onPointerUp={() => (game.input.fire = false)}
          onPointerCancel={() => (game.input.fire = false)}
        >
          발사
        </button>
        <button type="button" aria-pressed={aim} {...tap(() => setAim((game.input.aim = !game.input.aim)))} className={`${round} touch-none bottom-[150px] right-[112px] h-14 w-14 text-[15px] ${aim ? 'bg-white/50' : ''}`}>
          조준
        </button>
        <button type="button" {...tap(() => game.reload())} className={`${round} touch-none bottom-[82px] right-[130px] h-14 w-14 text-[15px]`}>
          장전
        </button>
      </div>
      {/* 총을 내린 곳에서도 끌 수 있게 총 단추와 따로 둡니다. */}
      <button type="button" {...tap(() => game.toggleThermal())} className="pointer-events-auto absolute touch-none select-none rounded-full border-2 border-white bg-white font-bold text-night shadow-[0_0_0_4px_rgba(8,10,16,0.55)] [text-shadow:none] bottom-[172px] right-6 landscape:bottom-[146px] landscape:right-[176px] h-[68px] w-[68px] text-[16px] leading-tight group-data-[thermal=true]/game:border-[#FFC21A] group-data-[thermal=true]/game:bg-[#FFC21A]">
        <span className="block group-data-[thermal=true]/game:hidden">
          열화상
          <br />
          켜기
        </span>
        <span className="hidden group-data-[thermal=true]/game:block">
          열화상
          <br />
          끄기
        </span>
      </button>
      {/* 누를 때마다 켜지고 꺼집니다. 가로 화면에서는 손잡이 오른쪽에 둡니다. */}
      <button type="button" {...tap(() => game.togglePace('brisk'))} className={`${round} touch-none bottom-[160px] left-4 h-14 w-14 text-[14px] leading-tight landscape:bottom-[92px] landscape:left-[162px] group-data-[brisk=true]/game:border-[#FFC21A] group-data-[brisk=true]/game:bg-[#FFC21A] group-data-[brisk=true]/game:text-night`}>
        빠르게
        <br />
        걷기
      </button>
      <button type="button" {...tap(() => game.togglePace('dash'))} className={`${round} touch-none bottom-[160px] left-20 h-14 w-14 text-[14px] leading-tight landscape:bottom-[28px] landscape:left-[162px] group-data-[dash=true]/game:border-[#FFC21A] group-data-[dash=true]/game:bg-[#FFC21A] group-data-[dash=true]/game:text-night`}>
        빠르게
        <br />
        달리기
      </button>
      <button
        type="button"
        className="pointer-events-auto absolute left-1/2 top-[56%] hidden min-h-[52px] -translate-x-1/2 touch-none bg-[#FFC21A] px-6 text-[17px] font-extrabold text-night group-data-[prompt=true]/game:block"
        onPointerDown={() => (game.input.use = true)}
        onPointerUp={() => (game.input.use = false)}
        onPointerCancel={() => (game.input.use = false)}
      >
        길게 눌러 <span data-text="prompt" />
      </button>
    </>
  )
}

function Panel({ children, dim = true }: { children: ReactNode; dim?: boolean }) {
  return <div className={`absolute inset-0 z-20 flex flex-col items-start justify-end gap-5 overflow-y-auto p-[clamp(20px,4vw,56px)] ${dim ? 'bg-gradient-to-t from-night/95 via-night/70 to-night/25' : 'bg-gradient-to-t from-night/90 via-night/35 to-transparent'}`}>{children}</div>
}

const Title = ({ children }: { children: ReactNode }) => <h2 className="text-balance text-[clamp(30px,4.6vw,60px)] font-extrabold leading-[1.15] tracking-[-0.03em]">{children}</h2>

/** 출발 전에 들를 곳을 차례로 고르는 화면 */
function Planner({ game, touch, route, setRoute, children }: { game: Game; touch: boolean; route: string[]; setRoute: (route: string[]) => void; children: ReactNode }) {
  const map = useRef<HTMLCanvasElement>(null)
  const toggle = (id: string) => setRoute(route.includes(id) ? route.filter((other) => other !== id) : route.length < MOST ? [...route, id] : route)
  const trip = route.length ? game.trip(route) : null
  useEffect(() => {
    if (map.current) game.overview(map.current, route)
  }, [game, route])
  const last = STOPS.find((stop) => stop.id === route[route.length - 1])
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-night/85 p-[clamp(16px,3vw,40px)]">
      <div className="mx-auto flex min-h-full max-w-[1240px] flex-col justify-center gap-5 md:flex-row md:items-center md:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <h2 className="text-[clamp(24px,3vw,38px)] font-extrabold leading-[1.2] tracking-[-0.02em]">어디에 들를까요?</h2>
          <p className="text-[16px] leading-[1.6]">
            집에서 출발해 누른 순서대로 들렀다가 집으로 돌아옵니다. 최대 {MOST}곳까지 고르고, 하루는 마지막 곳에서 기다립니다.
          </p>
          <ul className="flex flex-wrap gap-2">
            {STOPS.map((stop) => {
              const order = route.indexOf(stop.id)
              return (
                <li key={stop.id}>
                  <button
                    type="button"
                    aria-pressed={order >= 0}
                    title={stop.note}
                    disabled={order < 0 && route.length >= MOST}
                    onClick={() => toggle(stop.id)}
                    className={`inline-flex min-h-11 items-center gap-2 border-2 px-3.5 text-[16px] font-bold disabled:opacity-45 ${order >= 0 ? 'border-[#FFC21A] bg-[#FFC21A] text-night' : 'border-white/70 enabled:hover:bg-white enabled:hover:text-night'}`}
                  >
                    {order >= 0 && <span className="tabular-nums">{order + 1}</span>}
                    {stop.name}
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="max-w-[44em] text-[15px] leading-[1.65] text-white/85">
            {touch ? '왼쪽을 끌어 걷고, 오른쪽을 끌어 둘러봅니다. 왼쪽을 끝까지 밀면 달립니다. 더 빨리 가려면 빠르게 걷기나 빠르게 달리기 단추를 켜세요.' : 'WASD로 걷고 마우스로 둘러봅니다. 왼쪽 단추로 쏘고 오른쪽 단추로 조준합니다. Shift 달리기, Q 빠르게 걷기, F 빠르게 달리기, R 장전, V 열화상, E 작동, Esc 멈춤.'}
          </p>
          <div className="sticky -bottom-[clamp(16px,3vw,40px)] -mx-3 flex flex-wrap gap-3 bg-night px-3 py-3">
            <p role="status" className="basis-full text-[16px] leading-[1.6]">
              {trip ? (
                <>
                  모두 <strong className="text-[#FFC21A]">{trip.meters.toLocaleString('ko-KR')}m</strong>, {trip.minutes}분쯤 걸립니다. 하루는 {last!.name}에 있습니다.
                </>
              ) : (
                '들를 곳을 하나 이상 골라 주세요.'
              )}
            </p>
            {children}
          </div>
        </div>
        <canvas
          ref={map}
          width={880}
          height={880}
          role="img"
          aria-label="보라매공원과 주변 지도. 고른 길이 노란 선으로 보입니다."
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            const stop = game.pick((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height)
            if (stop) toggle(stop.id)
          }}
          className="aspect-square w-full max-w-[420px] shrink-0 cursor-pointer self-center md:w-[40%] lg:max-w-[520px]"
        />
      </div>
    </div>
  )
}

export default function GameScreen() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const game = useRef<Game | null>(null)
  const [state, setState] = useState<State>('poster')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const [muted, setMuted] = useState(false)
  const [route, setRoute] = useState<string[]>(['kiosk', 'care'])
  const touch = useMediaQuery('(pointer: coarse)')
  const [full, setFull] = useState(false)
  const [docked, setDocked] = useState(true)
  // 휴대폰에서는 주소창과 상관없이 게임이 화면을 다 쓰게 합니다.
  const cover = touch && !docked
  const live = state === 'play' || state === 'walk'
  const liveRef = useRef(live)
  liveRef.current = live

  useEffect(
    () => () => {
      game.current?.dispose()
      game.current = null
    },
    []
  )

  // 마우스와 키보드
  useEffect(() => {
    if (touch) return
    const surface = canvas.current!
    const held = new Set<string>()
    const input = () => game.current?.input
    const apply = () => {
      const i = input()
      if (!i) return
      i.x = i.y = 0
      for (const code of held) if (KEYS[code]) i[KEYS[code][0] ? 'y' : 'x'] += KEYS[code][1]
      i.sprint = held.has('ShiftLeft') || held.has('ShiftRight')
      i.use = held.has('KeyE')
    }
    const key = (event: KeyboardEvent) => {
      if (!liveRef.current || !game.current) return
      if (KEYS[event.code] || ['Space', 'KeyE', 'KeyR', 'KeyV', 'KeyQ', 'KeyF', 'ShiftLeft', 'ShiftRight'].includes(event.code)) event.preventDefault()
      if (event.type === 'keyup') held.delete(event.code)
      else {
        held.add(event.code)
        if (!event.repeat) {
          if (event.code === 'Space') game.current.jump()
          if (event.code === 'KeyR') game.current.reload()
          if (event.code === 'KeyV') game.current.toggleThermal()
          if (event.code === 'KeyQ') game.current.togglePace('brisk')
          if (event.code === 'KeyF') game.current.togglePace('dash')
          if (event.code === 'Escape' || event.code === 'KeyP') {
            document.exitPointerLock?.()
            game.current.pause()
          }
        }
      }
      apply()
    }
    // 마우스 잠금을 쓸 수 없는 화면에서는 커서 움직임으로 돌아보고, 가장자리에 두면 계속 돕니다.
    let edge = { x: 0, y: 0 }
    const locked = () => document.pointerLockElement === surface
    const moved = (event: MouseEvent) => {
      if (!liveRef.current || !game.current) return
      if (locked()) return game.current.look(event.movementX * 0.0021, event.movementY * 0.0021)
      const box = surface.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = (event.clientY - box.top) / box.height
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
      edge = inside ? { x: Math.max(0, x - 0.8) * 5 - Math.max(0, 0.2 - x) * 5, y: Math.max(0, y - 0.88) * 4 - Math.max(0, 0.12 - y) * 4 } : { x: 0, y: 0 }
      if (inside) game.current.look(event.movementX * 0.0034, event.movementY * 0.003)
    }
    let frame = 0
    const turn = () => {
      frame = requestAnimationFrame(turn)
      if (liveRef.current && !locked() && (edge.x || edge.y)) game.current?.look(edge.x * 0.034, edge.y * 0.016)
    }
    frame = requestAnimationFrame(turn)
    const press = (event: MouseEvent) => {
      if (!liveRef.current || !game.current || (event.type === 'mousedown' && !surface.contains(event.target as Node))) return
      const on = event.type === 'mousedown'
      if (on) event.preventDefault()
      if (event.button === 0) game.current.input.fire = on
      if (event.button === 2) game.current.input.aim = on
    }
    const lock = () => {
      if (!document.pointerLockElement && liveRef.current) game.current?.pause()
    }
    const leave = () => {
      held.clear()
      apply()
      edge = { x: 0, y: 0 }
      if (liveRef.current) game.current?.pause()
    }
    const menu = (event: Event) => event.preventDefault()
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('mousemove', moved)
    window.addEventListener('mousedown', press)
    window.addEventListener('mouseup', press)
    window.addEventListener('blur', leave)
    document.addEventListener('pointerlockchange', lock)
    surface.addEventListener('contextmenu', menu)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('mousemove', moved)
      window.removeEventListener('mousedown', press)
      window.removeEventListener('mouseup', press)
      window.removeEventListener('blur', leave)
      document.removeEventListener('pointerlockchange', lock)
      surface.removeEventListener('contextmenu', menu)
    }
  }, [touch])

  useEffect(() => {
    const sizes = new ResizeObserver(([entry]) => game.current?.resize(entry.contentRect.width, entry.contentRect.height))
    sizes.observe(canvas.current!)
    const change = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', change)
    return () => {
      sizes.disconnect()
      document.removeEventListener('fullscreenchange', change)
    }
  }, [])

  const capture = () => {
    if (touch) return
    try {
      const wait = canvas.current?.requestPointerLock() as unknown as Promise<void> | undefined
      wait?.catch(() => {})
    } catch {
      // 잠금을 막은 화면에서는 커서 움직임으로 조작합니다.
    }
  }

  const begin = async () => {
    setDocked(false)
    if (touch && root.current?.requestFullscreen) void root.current.requestFullscreen().catch(() => {})
    root.current?.scrollIntoView({ block: 'nearest' })
    setState('loading')
    setProgress(0)
    try {
      const { Game } = await import('./game')
      if (!canvas.current || !root.current) return
      const lite = touch || window.innerWidth < 1024
      const hud = makeHud(root.current, (phase, done) => {
        if (done) setResult(done)
        setState(phase)
      })
      const made = await Game.create(canvas.current, hud, lite, setProgress)
      if (!root.current) return made.dispose()
      made.assist = touch
      made.release = () => document.pointerLockElement && document.exitPointerLock()
      made.sound.setMuted(muted)
      made.resize(canvas.current.clientWidth, canvas.current.clientHeight)
      game.current = made
      if (import.meta.env.DEV) Object.assign(window, { boramae: made })
      setState('ready')
    } catch (error) {
      console.warn('게임을 시작할 수 없습니다.', error)
      setState('failed')
    }
  }

  const go = (action: 'start' | 'restart' | 'walk') => {
    setDocked(false)
    game.current?.[action]()
    capture()
  }
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen?.())?.catch(() => {})

  return (
    <div
      ref={root}
      data-armed="true"
      className={`group/game w-full select-none overflow-hidden bg-night font-display text-white [&:fullscreen]:h-screen ${cover ? 'fixed inset-0 z-[100] h-[100dvh]' : 'relative h-[clamp(430px,calc(100svh-250px),980px)] sm:h-[clamp(430px,calc(100svh-180px),980px)]'}`}
    >
      <canvas ref={canvas} aria-label="눈 내린 보라매공원과 동네를 걷는 1인칭 게임 화면" className={`absolute inset-0 h-full w-full ${live ? 'cursor-none' : ''} ${state === 'poster' || state === 'loading' || state === 'failed' ? 'opacity-0' : ''}`} />
      {(state === 'poster' || state === 'loading' || state === 'failed') && (
        <img src={`${import.meta.env.BASE_URL}boramae/poster.jpg`} alt="눈 내린 저녁의 보라매공원. 행인이 걷는 길을 눈사람과 쓰러진 나무, 무인차가 막고 있다." className="absolute inset-0 h-full w-full object-cover" />
      )}

      {/* 게임 중 표시 */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 text-[15px] font-bold ${live ? '' : 'invisible'}`}>
        <div className="absolute inset-0 opacity-0 transition-opacity [background:radial-gradient(ellipse_at_center,transparent_48%,rgba(160,205,255,0.5)_100%)] group-data-[hurt=true]/game:opacity-100" />
        <div data-hud="pain" className="absolute inset-0 opacity-0 transition-opacity [background:radial-gradient(ellipse_at_center,transparent_40%,rgba(225,238,255,0.55)_100%)] data-[on=true]:opacity-100" />
        <div className="absolute inset-0 hidden [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.85)_100%)] group-data-[thermal=true]/game:block" />

        <div className={`absolute left-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)] max-w-[min(46vw,420px)] sm:max-w-[420px] ${shade}`}>
          <p className="text-[clamp(17px,1.9vw,24px)] font-extrabold leading-[1.3]">
            <span data-text="goal" /> <span data-text="distance" className="whitespace-nowrap text-[#FFC21A]" />
          </p>
          <div className="mt-2 opacity-0 transition-opacity duration-500 group-data-[place=true]/game:opacity-100">
            <p data-text="place" />
            <p data-text="placeNote" className="hidden font-normal text-white/85 sm:block" />
          </div>
          <p className="mt-2 hidden w-fit bg-[#FFC21A] px-2 py-0.5 text-night group-data-[thermal=true]/game:block">열화상 안경</p>
          {!touch && (
            <>
              <p className="mt-2 hidden w-fit bg-white px-2 py-0.5 text-night [text-shadow:none] group-data-[brisk=true]/game:block">빠르게 걷기 (Q로 끄기)</p>
              <p className="mt-2 hidden w-fit bg-white px-2 py-0.5 text-night [text-shadow:none] group-data-[dash=true]/game:block">빠르게 달리기 (F로 끄기)</p>
            </>
          )}
        </div>

        <div className={`absolute right-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)] flex items-start gap-4 ${shade}`}>
          <div className={`text-right ${state === 'walk' ? 'hidden' : ''}`}>
            <p data-text="clock" className="text-[clamp(17px,1.9vw,24px)] font-extrabold tabular-nums leading-[1.3]" />
            <p className="tabular-nums">
              <span data-text="score" />점
            </p>
          </div>
          <canvas data-hud="map" width={232} height={232} className="h-[clamp(84px,11vw,132px)] w-[clamp(84px,11vw,132px)] rounded-full border-2 border-white/80 bg-night/70 opacity-90" />
        </div>

        <div className={`absolute left-1/2 top-[15%] hidden w-[min(60vw,520px)] -translate-x-1/2 sm:top-[clamp(14px,2.6vw,34px)] sm:w-[min(36vw,460px)] ${shade} group-data-[boss=true]/game:block`}>
          <p className="mb-1 text-center">폭주한 대형 제설차</p>
          <div className="h-2.5 bg-night/70">
            <div data-hud="bar-boss" className="h-full origin-left bg-[#FF5A4A]" />
          </div>
        </div>

        <div data-hud="marker" className="absolute left-0 top-0 opacity-0">
          <div className="h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-night bg-[#FFC21A]" />
        </div>

        <div className={`absolute left-1/2 top-1/2 ${state === 'walk' ? 'hidden' : ''}`}>
          <div className="group-data-[aim=true]/game:hidden group-data-[armed=false]/game:hidden">
            {['-translate-x-[15px] w-2 h-0.5', 'translate-x-[7px] w-2 h-0.5', '-translate-y-[15px] h-2 w-0.5', 'translate-y-[7px] h-2 w-0.5'].map((c) => (
              <i key={c} className={`absolute bg-white shadow-[0_0_3px_rgba(0,0,0,0.8)] ${c}`} />
            ))}
          </div>
          <svg data-hud="hit" viewBox="-20 -20 40 40" className="absolute -left-5 -top-5 h-10 w-10 opacity-0 data-[on=true]:opacity-100" stroke="currentColor" strokeWidth="2.6">
            <path d="M-14-14l7 7M14-14l-7 7M-14 14l7-7M14 14l-7-7" />
          </svg>
          <svg data-hud="from" viewBox="-100 -100 200 200" className="absolute -left-[130px] -top-[130px] h-[260px] w-[260px] opacity-0 transition-opacity data-[on=true]:opacity-100">
            <path d="M-26-84Q0-94 26-84L20-76Q0-83-20-76Z" fill="#CFE4FF" />
          </svg>
        </div>

        <div className={`absolute left-1/2 top-[60%] hidden -translate-x-1/2 text-center text-[18px] ${shade} ${touch ? '' : 'group-data-[prompt=true]/game:block'}`}>
          <p>
            <span className="mr-2 inline-block border-2 border-white px-2">E</span>
            길게 눌러 <span data-text="prompt" />
          </p>
        </div>
        <div className="absolute left-1/2 top-[68%] hidden h-1.5 w-44 -translate-x-1/2 bg-night/70 group-data-[prompt=true]/game:block">
          <div data-hud="bar-hold" className="h-full origin-left bg-[#FFC21A]" style={{ transform: 'scaleX(0)' }} />
        </div>

        <p data-hud="toast" className={`absolute left-1/2 top-[30%] -translate-x-1/2 whitespace-nowrap text-[18px] text-[#FFC21A] opacity-0 transition-opacity duration-300 data-[on=true]:opacity-100 ${shade}`} />

        <div data-hud="say" className={`absolute left-1/2 w-max max-w-[min(88vw,680px)] -translate-x-1/2 bg-night/60 px-4 py-2 text-center opacity-0 transition-opacity data-[on=true]:opacity-100 ${touch ? 'top-[24%] landscape:max-w-[56vw]' : 'bottom-[13%]'} ${shade}`}>
          <p data-hud="say-who" className="text-[#FFC21A]" />
          <p data-hud="say-line" className="text-balance break-keep text-[clamp(16px,1.6vw,20px)] leading-[1.5]" />
        </div>

        <div className={`absolute bottom-[clamp(14px,2.4vw,32px)] w-[clamp(120px,18vw,230px)] ${touch ? 'left-1/2 -translate-x-1/2' : 'left-[clamp(14px,2.4vw,32px)]'} ${state === 'walk' ? 'hidden' : ''} ${shade}`}>
          <p className="mb-1">체온</p>
          <div className="h-2.5 bg-night/70">
            <div data-hud="bar-heat" className="h-full origin-left bg-white group-data-[hurt=true]/game:bg-[#7CC4FF]" />
          </div>
        </div>
        <p className={`absolute bottom-[clamp(10px,2vw,26px)] right-[clamp(14px,2.4vw,32px)] tabular-nums ${shade} ${state === 'walk' ? 'hidden' : 'group-data-[armed=false]/game:hidden'}`}>
          <span data-text="ammo" className="text-[clamp(26px,3.4vw,44px)] font-extrabold leading-none" /> / <span data-text="reserve" />
        </p>
      </div>

      {live && touch && game.current && <TouchPad game={game.current} rootRef={root} />}
      {live && (
        <div className={`absolute z-10 flex gap-2 ${touch ? 'portrait:right-3.5 portrait:top-28 landscape:left-1/2 landscape:top-3 landscape:-translate-x-1/2' : 'hidden'}`}>
          <button type="button" {...tap(() => game.current?.pause())} className="min-h-11 touch-none border-2 border-white/80 bg-night/50 px-4 text-[15px] font-bold">
            멈춤
          </button>
        </div>
      )}

      {state === 'poster' && (
        <Panel>
          <Title>집을 나서 눈 덮인 보라매를 걷고, 하루를 데려오세요</Title>
          <p className="max-w-[36em] text-[17px] leading-[1.65]">보라매 현대아파트 1층에서 출발해 학교, 병원, 지하철역 가운데 고른 곳에 들렀다 돌아옵니다. 고장 난 제설 로봇과 장애물이 길을 막고 있습니다. 쏘아서 길을 여세요.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => void begin()} className={solid}>
              게임 불러오기
            </button>
            <p className="text-[15px]">약 {touch ? 3 : 4}MB를 내려받습니다.</p>
          </div>
        </Panel>
      )}
      {state === 'loading' && (
        <Panel>
          <p role="status" className="text-[20px] font-bold tabular-nums">
            동네에 눈을 쌓는 중 {Math.round(progress * 100)}%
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
          <button type="button" onClick={() => void begin()} className={outline}>
            다시 시도
          </button>
        </Panel>
      )}
      {state === 'ready' && game.current && (
        <Planner game={game.current} touch={touch} route={route} setRoute={setRoute}>
          <button
            type="button"
            disabled={!route.length}
            onClick={() => {
              game.current?.choose(route)
              go('start')
            }}
            className={`${solid} disabled:opacity-45`}
          >
            출발하기
          </button>
          <button type="button" onClick={toggleFull} className={outline}>
            {full ? '전체 화면 끄기' : '전체 화면'}
          </button>
        </Planner>
      )}
      {(state === 'paused' || state === 'down') && (
        <Panel>
          <Title>{state === 'down' ? '몸이 얼어붙었습니다' : '잠시 멈춤'}</Title>
          <p className="max-w-[36em] text-[17px] leading-[1.65]">
            {state === 'down' ? '눈덩이를 맞으면 체온이 내려갑니다. 고장 난 차에 부딪혀도 내려갑니다. 나무나 난간 뒤에 숨거나 화로 옆에서 몸을 녹이세요.' : touch ? '왼쪽을 끌어 걷고, 오른쪽을 끌어 둘러봅니다.' : 'WASD 걷기, 마우스 둘러보기, 왼쪽 단추 발사, 오른쪽 단추 조준, Shift 달리기, Q 빠르게 걷기, F 빠르게 달리기, Space 뛰기, R 장전, V 열화상, E 작동'}
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go('start')} className={solid}>
              {state === 'down' ? '이 구간부터 다시' : '이어서 하기'}
            </button>
            <button type="button" onClick={() => game.current?.again()} className={outline}>
              들를 곳 다시 고르기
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
            {cover && (
              <button
                type="button"
                onClick={() => {
                  setDocked(true)
                  if (document.fullscreenElement) void document.exitFullscreen()
                }}
                className={outline}
              >
                나가기
              </button>
            )}
            <button type="button" onClick={toggleFull} className={outline}>
              {full ? '전체 화면 끄기' : '전체 화면'}
            </button>
          </div>
        </Panel>
      )}
      {state === 'end' && result && (
        <div className="absolute inset-0 z-20 flex animate-[fade_1s_2.2s_both] flex-col justify-end gap-5 overflow-y-auto bg-gradient-to-t from-night/95 via-night/30 to-transparent p-[clamp(20px,4vw,56px)]">
          <Title>하루와 집에 도착했습니다</Title>
          <p className="max-w-[36em] text-[17px] leading-[1.65]">집에서 나와 {result.stops.join(', ')}에 들렀다가 돌아왔습니다.</p>
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {[
              ['걸은 길', `${result.meters.toLocaleString('ko-KR')}m`],
              ['도착 시각', result.clock],
              ['점수', result.score.toLocaleString('ko-KR')],
              ['멈춘 로봇', `${result.kills}대`],
              ['치운 장애물', `${result.cleared}개`],
              ['명중률', `${result.accuracy}%`],
              ['하루의 물건', `${result.gifts}/3`]
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="text-[15px]">{name}</dt>
                <dd className="text-[clamp(22px,2.6vw,34px)] font-extrabold tabular-nums leading-[1.25]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go('walk')} className={solid}>
              하루와 동네 산책하기
            </button>
            <button type="button" onClick={() => game.current?.again()} className={outline}>
              다른 곳 들르기
            </button>
            {cover && (
              <button
                type="button"
                onClick={() => {
                  setDocked(true)
                  if (document.fullscreenElement) void document.exitFullscreen()
                }}
                className={outline}
              >
                나가기
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
