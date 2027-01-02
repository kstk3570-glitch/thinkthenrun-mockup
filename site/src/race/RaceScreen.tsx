import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'
import { CARS, COLORS, COURSES, SHARE, carOf, clockOf, type Course } from './cars'
import type { Game, Hud, Result } from './game'
import { colorOf, fresh, readSave, writeSave, type Save } from './save'
import type { Hour } from './sky'

type State = 'poster' | 'loading' | 'failed' | 'garage' | 'play' | 'paused' | 'done'

const BASE = `${import.meta.env.BASE_URL}race/`
const solid = 'inline-flex min-h-[52px] items-center justify-center bg-[#FF7A5C] px-7 text-[17px] font-extrabold text-night hover:bg-white disabled:cursor-not-allowed disabled:bg-white/25 disabled:text-white'
const outline = 'inline-flex min-h-[52px] items-center justify-center border-2 border-white px-5 text-[17px] font-bold text-white hover:bg-white hover:text-night aria-pressed:bg-white aria-pressed:text-night'
const chip = 'pointer-events-auto inline-flex min-h-11 items-center justify-center bg-night/60 px-3.5 text-[15px] font-bold text-white hover:bg-night aria-pressed:bg-white aria-pressed:text-night'
const shade = '[text-shadow:0_1px_6px_rgba(0,0,0,0.8)]'
const HOURS: [Hour, string][] = [['day', '낮'], ['dusk', '노을'], ['night', '밤']]
const won = (n: number) => n.toLocaleString('ko-KR')

/** 다른 손가락으로 운전하는 중에는 click이 오지 않으므로, 손가락 화면에서는 닿는 순간 누른 것으로 본다. */
const tap = (touch: boolean, act: () => void) => (touch ? { onPointerDown: act, onClick: (event: ReactMouseEvent) => event.detail === 0 && act() } : { onClick: act })

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-gradient-to-t from-night/95 via-night/55 to-night/15">
      <div className="flex min-h-full flex-col items-start justify-end gap-5 p-[clamp(18px,3.4vw,48px)]">{children}</div>
    </div>
  )
}
const Title = ({ children }: { children: ReactNode }) => <h2 className="text-balance text-[clamp(30px,4.6vw,60px)] font-extrabold leading-[1.15] tracking-[-0.03em]">{children}</h2>

function Hold({ label, name, onHold, className = '' }: { label: string; name: string; onHold: (on: boolean) => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={name}
      className={`pointer-events-auto absolute flex touch-none items-center justify-center rounded-full border-2 border-white/80 text-[16px] font-extrabold text-white active:bg-white active:text-night ${className}`}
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

/** 휴대폰 조작: 왼쪽 막대를 밀어 방향을 정하고, 오른쪽 단추로 멈추고 미끄러지고 튀어 나간다. 가속은 저절로 된다. */
function TouchPad({ game }: { game: Game }) {
  const [knob, setKnob] = useState(0)
  const finger = useRef<number | null>(null)
  const brake = useRef(false)
  useEffect(() => {
    game.input.gas = 1
    return () => void Object.assign(game.input, { gas: 0, steer: 0, hand: false, boost: false })
  }, [game])
  const move = (event: ReactPointerEvent) => {
    if (finger.current !== event.pointerId) return
    const b = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-1, Math.min(1, ((event.clientX - b.left) / b.width - 0.5) * 2.5))
    setKnob(x)
    // 가운데 근처는 둔하게 해서 곧게 달리기 쉽게 한다.
    game.input.steer = Math.sign(x) * Math.abs(x) ** 1.4
  }
  const end = (event: ReactPointerEvent) => {
    if (finger.current !== event.pointerId) return
    finger.current = null
    setKnob(0)
    game.input.steer = 0
  }
  return (
    <>
      <div
        role="slider"
        aria-label="방향 막대"
        aria-valuemin={-100}
        aria-valuemax={100}
        aria-valuenow={Math.round(knob * 100)}
        className="pointer-events-auto absolute bottom-6 left-4 flex h-[92px] w-[min(46vw,210px)] touch-none items-center justify-between rounded-full border-2 border-white/60 bg-night/35 px-4 text-[15px] font-bold"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          finger.current = event.pointerId
          move(event)
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <span aria-hidden="true">좌</span>
        <span aria-hidden="true">우</span>
        <i aria-hidden="true" className="absolute left-1/2 top-1/2 h-[68px] w-[68px] rounded-full bg-white/85" style={{ transform: `translate(calc(-50% + ${knob * 56}px), -50%)` }} />
      </div>
      <Hold label="부스터" name="부스터" onHold={(on) => (game.input.boost = on)} className="bottom-[124px] right-4 h-[84px] w-[84px] !border-[#5FE3FF] bg-[#0E7E99]/80 landscape:bottom-5 landscape:right-[204px]" />
      <Hold label="드리프트" name="드리프트" onHold={(on) => (game.input.hand = on)} className="bottom-5 right-4 h-[92px] w-[92px] bg-[#C4472C]/85" />
      <Hold
        label="브레이크"
        name="브레이크와 후진"
        onHold={(on) => {
          brake.current = on
          game.input.gas = on ? -1 : 1
        }}
        className="bottom-7 right-[116px] h-[76px] w-[76px] bg-night/60 !text-[15px]"
      />
    </>
  )
}

const STATS: [string, (id: string) => number][] = [
  ['최고 속도', (id) => (carOf(id).top - 110) / 166],
  ['가속', (id) => (carOf(id).acc - 4) / 12.2],
  ['코너', (id) => (carOf(id).grip - 9) / 10.2],
  ['흙길', (id) => carOf(id).off]
]

export default function RaceScreen() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const game = useRef<Game | null>(null)
  const [state, setState] = useState<State>('poster')
  const [progress, setProgress] = useState(0)
  // 미리 만든 HTML에는 저장한 값이 없으므로 화면이 열린 뒤에 읽는다.
  const [save, setSave] = useState<Save>(fresh)
  const saveRef = useRef(save)
  const [shown, setShown] = useState('pebble')
  const [course, setCourse] = useState<Course | null>(null)
  const [result, setResult] = useState<{ result: Result; prize: number } | null>(null)
  const [hour, setHour] = useState<Hour>('dusk')
  const [muted, setMuted] = useState(false)
  const [hint, setHint] = useState(true)
  const [full, setFull] = useState(false)
  const [docked, setDocked] = useState(true)
  const touch = useMediaQuery('(pointer: coarse)')
  const live = state === 'play'
  const liveRef = useRef(live)
  liveRef.current = live
  const wide = touch && !docked

  const change = useCallback((edit: (old: Save) => Save) => {
    const next = edit(saveRef.current)
    saveRef.current = next
    writeSave(next)
    setSave(next)
  }, [])
  useEffect(() => {
    const kept = readSave()
    saveRef.current = kept
    setSave(kept)
    setShown(kept.car)
    return () => {
      game.current?.dispose()
      game.current = null
    }
  }, [])
  useEffect(() => {
    const g = game.current
    if (live || state === 'garage' || state === 'done') g?.start()
    else g?.pause()
    if (live) g?.sound.start()
    else g?.sound.pause()
  }, [live, state])
  useEffect(() => {
    if (!live || !hint) return
    const timer = window.setTimeout(() => setHint(false), 11000)
    return () => window.clearTimeout(timer)
  }, [live, hint])

  const makeHud = useCallback(
    (box: HTMLElement): Hud => {
      const cache = new Map<string, string>()
      const map = box.querySelector<HTMLCanvasElement>('[data-hud="map"]')!
      const g = map.getContext('2d')!
      const pops = box.querySelector<HTMLElement>('[data-hud="pops"]')!
      const call = box.querySelector<HTMLElement>('[data-hud="call"]')!
      const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // 길 그림은 한 번만 그려 둔다.
      const SCALE = 0.3
      let base: HTMLCanvasElement | null = null
      let route: { track: unknown; path: Path2D } | null = null
      const paper = () => {
        const island = game.current?.map
        if (!island) return null
        const c = document.createElement('canvas')
        c.width = 3000 * SCALE
        c.height = 2200 * SCALE
        const p = c.getContext('2d')!
        p.scale(SCALE, SCALE)
        p.translate(1500, 1200)
        p.fillStyle = '#7f9f6a'
        p.beginPath()
        island.coast.forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z)))
        p.closePath()
        p.fill()
        p.lineCap = p.lineJoin = 'round'
        for (const [color, grow] of [['#4a5b46', 9], ['#f4f1e8', 2]] as const) {
          p.strokeStyle = color
          for (const e of island.edges) {
            p.lineWidth = e.half * 2 + grow
            p.beginPath()
            for (let i = 0; i < e.n; i++) p.lineTo(e.pts[i * 3], e.pts[i * 3 + 2])
            p.stroke()
          }
        }
        return c
      }
      return {
        text: (key, value) => {
          if (cache.get(key) === value) return
          cache.set(key, value)
          box.querySelectorAll(`[data-text="${key}"]`).forEach((node) => (node.textContent = value))
        },
        bar: (key, ratio, on) => {
          const value = `${ratio.toFixed(2)}${on}`
          if (cache.get(`bar-${key}`) === value) return
          cache.set(`bar-${key}`, value)
          box.querySelectorAll<HTMLElement>(`[data-bar="${key}"]`).forEach((node) => {
            node.style.transform = `scaleX(${ratio})`
            node.toggleAttribute('data-on', on)
          })
        },
        show: (key, on) => {
          if (cache.get(`show-${key}`) === String(on)) return
          cache.set(`show-${key}`, String(on))
          box.querySelectorAll<HTMLElement>(`[data-show="${key}"]`).forEach((node) => (node.style.visibility = on ? 'inherit' : 'hidden'))
        },
        pop: (text, big) => {
          const node = document.createElement('p')
          node.textContent = text
          node.className = big ? 'text-[clamp(22px,2.8vw,38px)] text-white' : 'text-[clamp(18px,2vw,26px)] text-[#FFC9B8]'
          pops.append(node)
          while (pops.childElementCount > 4) pops.firstElementChild!.remove()
          node.animate([{ opacity: 0, transform: quiet ? 'none' : 'translateY(14px)' }, { opacity: 1, transform: 'none', offset: 0.12 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], big ? 2600 : 1700).onfinish = () => node.remove()
        },
        call: (text) => {
          call.textContent = text
          call.style.fontSize = text.length > 1 ? 'clamp(64px, 9vw, 130px)' : ''
          call.getAnimations().forEach((a) => a.cancel())
          call.animate([{ opacity: 1, transform: quiet ? 'none' : 'scale(1.35)' }, { opacity: 1, transform: 'none', offset: 0.25 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], text.length > 1 ? 1500 : 950)
        },
        earn: (shells) => change((old) => ({ ...old, shells: old.shells + shells })),
        gate: (index, kmh) => {
          const old = saveRef.current.gates[index] ?? 0
          if (kmh <= old) return
          import('./game').then(({ GATE_STEPS, GATE_PRIZE }) => {
            const stars = (v: number) => GATE_STEPS.filter((s) => v >= s).length
            const more = (stars(kmh) - stars(old)) * GATE_PRIZE
            change((s) => ({ ...s, shells: s.shells + more, gates: { ...s.gates, [index]: kmh } }))
            if (more) {
              game.current?.sound.award()
              const node = document.createElement('p')
              node.textContent = `새 기록 +${more}`
              node.className = 'text-[clamp(18px,2vw,26px)] text-[#FFC9B8]'
              pops.append(node)
              node.animate([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], 2600).onfinish = () => node.remove()
            }
          })
        },
        done: (which, value) => {
          const prize = Math.round((which.prize * SHARE[value.place - 1]) / 10) * 10
          change((old) => ({ ...old, shells: old.shells + prize, best: { ...old.best, [which.id]: Math.min(old.best[which.id] ?? 1e9, value.time) } }))
          setResult({ result: value, prize })
          window.setTimeout(() => setState((s) => (s === 'play' ? 'done' : s)), 2600)
        },
        map: (x, z, turn, dots, track) => {
          base ??= paper()
          if (!base) return
          const n = map.width
          const k = n / 620
          g.setTransform(1, 0, 0, 1, 0, 0)
          g.fillStyle = '#3f7f95'
          g.fillRect(0, 0, n, n)
          g.translate(n / 2, n * 0.62)
          g.rotate(turn)
          g.scale(k, k)
          g.translate(-x, -z)
          g.drawImage(base, -1500, -1200, 3000, 2200)
          if (track) {
            if (route?.track !== track) {
              const path = new Path2D()
              for (let i = 0; i < track.n; i++) path.lineTo(track.x[i], track.z[i])
              path.closePath()
              route = { track, path }
            }
            g.strokeStyle = '#FF7A5C'
            g.lineWidth = 13
            g.stroke(route.path)
          }
          for (const d of dots) {
            g.fillStyle = d.color
            g.strokeStyle = '#15161c'
            g.lineWidth = 4
            g.beginPath()
            g.arc(d.x, d.z, 12, 0, 7)
            g.fill()
            g.stroke()
          }
          g.setTransform(1, 0, 0, 1, n / 2, n * 0.62)
          g.fillStyle = '#15161c'
          g.strokeStyle = '#fff'
          g.lineWidth = 4
          g.beginPath()
          g.moveTo(0, -15)
          g.lineTo(11, 11)
          g.lineTo(0, 5)
          g.lineTo(-11, 11)
          g.closePath()
          g.stroke()
          g.fill()
        }
      }
    },
    [change]
  )

  // 키보드
  useEffect(() => {
    const surface = canvas.current!
    const held = new Set<string>()
    const any = (...codes: string[]) => (codes.some((c) => held.has(c)) ? 1 : 0)
    const apply = () => {
      const input = game.current?.input
      if (!input || touch) return
      input.gas = any('KeyW', 'ArrowUp') - any('KeyS', 'ArrowDown')
      input.steer = any('KeyD', 'ArrowRight') - any('KeyA', 'ArrowLeft')
      input.hand = !!any('Space')
      input.boost = !!any('ShiftLeft', 'ShiftRight')
    }
    const USED = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']
    const key = (event: KeyboardEvent) => {
      if (event.type === 'keyup') {
        held.delete(event.code)
        return apply()
      }
      if (!game.current || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.code === 'Escape' && !event.repeat) setState((s) => (s === 'play' ? 'paused' : s === 'paused' ? 'play' : s))
      if (!liveRef.current) return
      if (USED.includes(event.code)) {
        event.preventDefault()
        held.add(event.code)
        return apply()
      }
      if (event.repeat) return
      if (event.code === 'KeyR') game.current.input.back = true
      if (event.code === 'KeyC') game.current.cam = 1 - game.current.cam
    }
    const leave = () => {
      held.clear()
      apply()
      if (liveRef.current) setState('paused')
    }
    const hidden = () => document.hidden && leave()
    const sizes = new ResizeObserver(([entry]) => game.current?.resize(entry.contentRect.width, entry.contentRect.height))
    const screen = () => setFull(!!document.fullscreenElement)
    sizes.observe(surface)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', leave)
    document.addEventListener('visibilitychange', hidden)
    document.addEventListener('fullscreenchange', screen)
    return () => {
      sizes.disconnect()
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', leave)
      document.removeEventListener('visibilitychange', hidden)
      document.removeEventListener('fullscreenchange', screen)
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
      if (import.meta.env.DEV) Object.assign(window, { race: made })
      made.sound.setMuted(muted)
      made.setRecords(saveRef.current.best)
      made.resize(canvas.current.clientWidth, canvas.current.clientHeight)
      made.setHour(hour)
      const id = saveRef.current.car
      setShown(id)
      made.setCar(id, colorOf(saveRef.current, id))
      made.garage()
      setState('garage')
    } catch (error) {
      console.warn('게임을 시작할 수 없습니다.', error)
      game.current?.dispose()
      game.current = null
      setState('failed')
    }
  }

  const owned = save.owned.includes(shown)
  const spec = carOf(shown)
  const turnTo = (step: number) => {
    const next = CARS[(CARS.findIndex((c) => c.id === shown) + step + CARS.length) % CARS.length].id
    setShown(next)
    game.current?.setCar(next, colorOf(save, next))
    if (save.owned.includes(next)) change((old) => ({ ...old, car: next }))
  }
  const buy = () => {
    if (save.shells < spec.price) return
    change((old) => ({ ...old, shells: old.shells - spec.price, owned: [...old.owned, shown], car: shown }))
    game.current?.sound.start()
    game.current?.sound.award()
  }
  const dye = (color: string) => {
    game.current?.setColor(color)
    change((old) => ({ ...old, colors: { ...old.colors, [shown]: color } }))
  }
  const go = (next: Course | null) => {
    const g = game.current
    if (!g) return
    // 아직 사지 않은 차를 보고 있었으면 타던 차로 돌아간다.
    if (!owned) {
      setShown(save.car)
      g.setCar(save.car, colorOf(save, save.car))
    }
    setDocked(false)
    if (touch && !document.fullscreenElement) void root.current?.requestFullscreen?.().catch(() => {})
    setCourse(next)
    setResult(null)
    setHint(true)
    if (next) g.race(next)
    else g.free()
    setState('play')
    root.current?.scrollIntoView({ block: 'nearest' })
  }
  const toGarage = () => {
    game.current?.garage()
    setCourse(null)
    setDocked(true)
    if (document.fullscreenElement) void document.exitFullscreen()
    setState('garage')
  }
  const shift = (next: Hour) => {
    setHour(next)
    game.current?.setHour(next)
  }
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen?.())?.catch(() => {})
  const showCanvas = !['poster', 'loading', 'failed'].includes(state)
  const help = touch
    ? '가속은 저절로 됩니다. 왼쪽 막대를 밀어 방향을 정하고, 코너에서는 드리프트를 누른 채 꺾으세요. 미끄러지면 부스터가 빨리 찹니다.'
    : 'W 가속, S 브레이크와 후진, A와 D 방향. 스페이스를 누른 채 꺾으면 드리프트, Shift 부스터. R 길로 돌아가기, C 시점 바꾸기, Esc 멈춤.'
  const hours = (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="시간">
      {HOURS.map(([id, name]) => (
        <button key={id} type="button" className={chip} aria-pressed={hour === id} onClick={() => shift(id)}>
          {name}
        </button>
      ))}
    </div>
  )

  return (
    <div ref={root} className={`w-full select-none overflow-hidden bg-night font-display text-white [&:fullscreen]:h-screen ${wide ? 'fixed inset-0 z-[100] h-[100dvh]' : 'relative h-[clamp(560px,calc(100svh-170px),980px)]'}`}>
      <canvas ref={canvas} aria-label="바닷가 도시에서 자동차를 운전하는 게임 화면" className={`absolute inset-0 h-full w-full touch-none ${showCanvas ? '' : 'opacity-0'}`} />
      {!showCanvas && <img src={`${BASE}poster.jpg?v=1`} alt="노을 진 바닷가 도시에서 자동차들이 경주하는 게임 화면" className="absolute inset-0 h-full w-full object-cover" />}

      {/* 달리는 동안의 표시 */}
      <div className={`pointer-events-none absolute inset-0 z-10 font-bold ${live ? '' : 'invisible'}`}>
        <div className={`absolute left-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)] ${shade}`}>
          {/* 글자 자리는 늘 두고 가리기만 한다. 게임이 React보다 먼저 값을 적어도 사라지지 않는다. */}
          <div className={course ? '' : 'hidden'}>
              <p className="text-[clamp(44px,6vw,84px)] font-extrabold leading-none tabular-nums">
                <span data-text="place">6</span>
                <span className="text-[0.45em]">등</span>
              </p>
              <p className="mt-1.5 flex gap-x-4 text-[clamp(17px,1.6vw,22px)] tabular-nums">
                <span data-text="lap" />
                <span data-text="clock" />
              </p>
          </div>
          {!course && <p className="text-[clamp(20px,2.2vw,30px)] font-extrabold">너울시 자유 주행</p>}
          <p className="mt-1 text-[clamp(17px,1.6vw,22px)] tabular-nums text-[#FFC9B8]">조개 {won(save.shells)}</p>
        </div>
        <canvas data-hud="map" width={300} height={300} aria-hidden="true" className="absolute right-[clamp(14px,2.4vw,32px)] top-[clamp(12px,2.4vw,28px)] h-[clamp(104px,13vw,172px)] w-[clamp(104px,13vw,172px)] rounded-full border-[3px] border-white/90" />
        <div className={`absolute text-right ${touch ? 'left-1/2 top-[clamp(12px,2.4vw,28px)] -translate-x-1/2 !text-center portrait:top-[150px]' : 'bottom-[clamp(14px,2.4vw,32px)] right-[clamp(14px,2.4vw,32px)]'} ${shade}`}>
          <p className="text-[clamp(44px,6.4vw,92px)] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
            <span data-text="speed">0</span>
            <span className="ml-1.5 text-[0.24em] tracking-normal">km/h</span>
          </p>
          <div className={`mt-2 h-3.5 bg-night/60 ${touch ? 'w-[150px]' : 'w-[clamp(180px,20vw,290px)]'}`} role="img" aria-label="부스터">
            <div data-bar="boost" className="h-full origin-left bg-[#35C6E6] data-[on]:bg-white" />
          </div>
        </div>
        <div data-hud="pops" className={`absolute inset-x-4 flex flex-col items-center text-center font-extrabold ${touch ? 'top-[33%]' : 'top-[21%]'} ${shade}`} />
        <p data-show="drift" style={{ visibility: 'hidden' }} className={`absolute inset-x-4 text-center text-[clamp(20px,2.4vw,32px)] font-extrabold ${touch ? 'top-[28%]' : 'top-[15%]'} ${shade}`}>
          <span data-text="drift" />
        </p>
        <p data-hud="call" role="status" className={`absolute inset-x-0 top-[26%] text-center text-[clamp(90px,15vw,210px)] font-extrabold leading-none opacity-0 ${shade}`} />
        <div data-show="lost" style={{ visibility: 'hidden' }} className="absolute inset-x-4 top-[44%] flex justify-center">
          <button type="button" className={`${solid} pointer-events-auto`} {...tap(touch, () => game.current && (game.current.input.back = true))}>
            코스를 벗어났습니다. 돌아가기{touch ? '' : ' (R)'}
          </button>
        </div>
        <div className={`absolute flex gap-1.5 ${touch ? 'right-[clamp(14px,2.4vw,32px)] top-[130px] flex-col landscape:right-[calc(clamp(14px,2.4vw,32px)+116px)] landscape:top-[clamp(12px,2.4vw,28px)]' : 'bottom-[clamp(14px,2.4vw,32px)] left-[clamp(14px,2.4vw,32px)]'}`}>
          <button type="button" className={chip} {...tap(touch, () => setState('paused'))}>
            쉬기
          </button>
          <button type="button" className={chip} {...tap(touch, () => game.current && (game.current.cam = 1 - game.current.cam))}>
            시점
          </button>
          {!touch && (
            <button type="button" className={chip} onClick={() => game.current && (game.current.input.back = true)}>
              길로 돌아가기
            </button>
          )}
        </div>
        {hint && <p className={`absolute left-1/2 w-[min(88vw,680px)] -translate-x-1/2 text-balance text-center text-[16px] leading-[1.6] ${touch ? 'portrait:bottom-[226px] landscape:bottom-[128px]' : 'bottom-[clamp(84px,9vw,120px)]'} ${shade}`}>{help}</p>}
        {touch && live && game.current && <TouchPad game={game.current} />}
      </div>

      {state === 'poster' && (
        <Panel>
          <Title>바닷가 도시를 달리고 차를 모으세요</Title>
          <p className={`max-w-[38em] text-[17px] leading-[1.65] ${shade}`}>너울시는 지어낸 섬 도시입니다. 빌딩숲, 긴 다리, 풍차 언덕, 컨테이너 부두를 마음껏 달리며 조개를 줍고, 다섯 대와 겨뤄 상을 받으세요. 모은 조개로 새 차를 삽니다.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => void load()} className={solid}>
              시동 걸기
            </button>
            <p className={`text-[15px] ${shade}`}>약 1MB를 받습니다. 조개와 차는 이 브라우저에 저장됩니다.</p>
          </div>
        </Panel>
      )}
      {state === 'loading' && (
        <Panel>
          <p role="status" className="text-[20px] font-bold tabular-nums">
            도시를 짓는 중 {Math.round(progress * 100)}%
          </p>
          <div className="h-2.5 w-full max-w-[520px] bg-white/25">
            <div className="h-full origin-left bg-[#FF7A5C] transition-transform" style={{ transform: `scaleX(${progress})` }} />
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
      {state === 'garage' && (
        <div className="absolute inset-0 z-20 flex flex-col justify-end landscape:flex-row landscape:justify-between">
          <div className="max-h-[62%] overflow-y-auto bg-night/85 p-[clamp(16px,2.2vw,32px)] landscape:max-h-none landscape:w-[min(46%,440px)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[clamp(26px,2.6vw,36px)] font-extrabold leading-[1.2]" aria-live="polite">
                {spec.name}
              </h2>
              <div className="flex gap-1.5">
                <button type="button" className={`${outline} !min-h-11 !px-3.5 !text-[15px]`} onClick={() => turnTo(-1)}>
                  이전 차
                </button>
                <button type="button" className={`${outline} !min-h-11 !px-3.5 !text-[15px]`} onClick={() => turnTo(1)}>
                  다음 차
                </button>
              </div>
            </div>
            <p className="mt-2 text-[16px] leading-[1.6]">{spec.note}</p>
            <dl className="mt-3 grid gap-1.5 text-[15px] font-bold">
              {STATS.map(([name, value]) => (
                <div key={name} className="grid grid-cols-[72px_1fr] items-center gap-3">
                  <dt>{name}</dt>
                  <dd className="h-2.5 bg-white/20">
                    <div className="h-full origin-left bg-[#FF7A5C] transition-transform duration-300" style={{ transform: `scaleX(${Math.min(1, value(shown)).toFixed(2)})` }} />
                    <span className="sr-only">{Math.round(value(shown) * 100)}점</span>
                  </dd>
                </div>
              ))}
            </dl>
            {owned ? (
              <div className="mt-4 flex flex-wrap gap-1" role="group" aria-label="차 색">
                {COLORS.map((color, i) => (
                  <button key={color} type="button" aria-label={`${['주황', '빨강', '노랑', '연두', '청록', '파랑', '보라', '남색', '흰색'][i]}으로 칠하기`} aria-pressed={colorOf(save, shown) === color} onClick={() => dye(color)} className="group flex h-11 w-11 items-center justify-center">
                    <i className="h-8 w-8 rounded-full border-2 border-white/50 group-aria-pressed:h-10 group-aria-pressed:w-10 group-aria-pressed:border-[3px] group-aria-pressed:border-white" style={{ background: color }} />
                  </button>
                ))}
              </div>
            ) : (
              <button type="button" disabled={save.shells < spec.price} onClick={buy} className={`${solid} mt-4 w-full`}>
                {save.shells < spec.price ? `조개 ${won(spec.price - save.shells)}개 더 필요` : `조개 ${won(spec.price)}개로 사기`}
              </button>
            )}
            <h3 className="mt-5 text-[19px] font-extrabold">어디를 달릴까요?</h3>
            <ul className="mt-2 grid gap-1.5">
              <li>
                <button type="button" onClick={() => go(null)} className="flex min-h-[56px] w-full flex-wrap items-center justify-between gap-x-3 bg-[#FF7A5C] px-4 py-2 text-left text-night hover:bg-white">
                  <span className="text-[18px] font-extrabold">자유 주행</span>
                  <span className="text-[15px] font-bold">조개 줍기, 바람문 {Object.keys(save.gates).length}/6</span>
                </button>
              </li>
              {COURSES.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => go(c)} className="flex min-h-[56px] w-full flex-wrap items-center justify-between gap-x-3 bg-white px-4 py-2 text-left text-night hover:bg-[#FF7A5C]">
                    <span>
                      <span className="block text-[18px] font-extrabold leading-[1.3]">{c.name}</span>
                      <span className="text-[15px]">{c.note}</span>
                    </span>
                    <span className="text-[15px] font-bold tabular-nums">{save.best[c.id] ? `최고 ${clockOf(save.best[c.id])}` : `1등 ${won(c.prize)}개`}</span>
                  </button>
                </li>
              ))}
            </ul>
            {!owned && <p className="mt-3 text-[15px] leading-[1.6]">지금 출발하면 가지고 있는 {carOf(save.car).name}을 탑니다.</p>}
          </div>
          <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-[clamp(14px,2.2vw,32px)] landscape:static landscape:flex-col landscape:items-end landscape:justify-start">
            <p className={`text-[clamp(20px,2.2vw,30px)] font-extrabold tabular-nums ${shade}`}>조개 {won(save.shells)}</p>
            {hours}
          </div>
        </div>
      )}
      {state === 'paused' && (
        <Panel>
          <Title>잠시 쉬는 중</Title>
          <p className="max-w-[46em] text-[17px] leading-[1.7]">{help}</p>
          {hours}
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setState('play')} className={solid}>
              이어서 달리기
            </button>
            {course && (
              <button type="button" onClick={() => go(course)} className={outline}>
                처음부터
              </button>
            )}
            <button type="button" onClick={toGarage} className={outline}>
              차고로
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
      {state === 'done' && result && course && (
        <Panel>
          <Title>
            {course.name} {result.result.place}등
          </Title>
          <p className="text-[clamp(20px,2.2vw,28px)] font-bold tabular-nums">
            조개 {won(result.prize)}개를 받았습니다. 최고 기록 {clockOf(result.result.best)}
          </p>
          <ol className="grid w-full max-w-[460px] gap-1 text-[17px] font-bold tabular-nums">
            {result.result.rows.map((row, i) => (
              <li key={row.name} className={`grid grid-cols-[2.4em_1fr_auto] px-3 py-1.5 ${row.me ? 'bg-[#FF7A5C] text-night' : 'bg-night/60'}`}>
                <span>{i + 1}등</span>
                <span>{row.name}</span>
                <span>{row.time === null ? '달리는 중' : clockOf(row.time)}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go(course)} className={solid}>
              다시 겨루기
            </button>
            <button type="button" onClick={toGarage} className={outline}>
              차고로
            </button>
          </div>
        </Panel>
      )}
    </div>
  )
}
