import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

type Card = {
  id: string
  step: string
  title: string
  desc: string
  cta: string
  to: string
  color: string
  borderColor: string
  activeBg: string
}

const cards: Card[] = [
  {
    id: 'services',
    step: 'STEP 01 · SERVICES',
    title: '서비스',
    desc: '한줄모임초대, AI 도구 리뷰, 3D 웹.',
    cta: '서비스 보기',
    to: '/services',
    color: 'from-rose-50 to-pink-50',
    borderColor: 'border-rose-200',
    activeBg: 'bg-gradient-to-br from-rose-50 to-pink-100'
  },
  {
    id: 'tools',
    step: 'STEP 02 · TOOLS',
    title: 'Tools',
    desc: 'AI 도구 가이드와 비교 분석.',
    cta: 'Tools 보기',
    to: '/ai-guide',
    color: 'from-sky-50 to-blue-50',
    borderColor: 'border-sky-200',
    activeBg: 'bg-gradient-to-br from-sky-50 to-blue-100'
  },
  {
    id: 'insights',
    step: 'STEP 03 · INSIGHTS',
    title: '인사이트',
    desc: 'AI 트렌드, 개발 경험, 도구 리뷰와 실전 사례.',
    cta: '인사이트 보기',
    to: '/insights',
    color: 'from-amber-50 to-yellow-50',
    borderColor: 'border-amber-200',
    activeBg: 'bg-gradient-to-br from-amber-50 to-yellow-100'
  }
]

type CardRailProps = {
  active: number
  onActive: (index: number) => void
  embedded?: boolean
  vertical?: boolean
}

export default function CardRail({ active, onActive, embedded = false, vertical = false }: CardRailProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onActive((active + 1) % cards.length)
      if (e.key === 'ArrowLeft') onActive((active - 1 + cards.length) % cards.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, onActive])

  useEffect(() => {
    if (!embedded || !railRef.current) return
    const el = railRef.current
    const activeCard = el.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
    if (!activeCard) return
    const left = activeCard.offsetLeft - (el.clientWidth - activeCard.offsetWidth) / 2
    el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active, embedded])

  if (embedded) {
    return (
      <div className={`mx-auto rounded-2xl border border-line bg-white/85 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur ${vertical ? 'max-w-[260px]' : 'max-w-[900px]'}`}>
        <div ref={railRef} className={`flex snap-mandatory items-stretch gap-3 overflow-auto pb-2 ${vertical ? 'flex-col snap-y' : 'snap-x flex-row overflow-x-auto'}`}>
            {cards.map((card, i) => {
              const isActive = i === active
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    onActive(i)
                    navigate(card.to)
                  }}
                  aria-pressed={isActive}
                  className={`snap-center shrink-0 rounded-2xl border-2 p-4 text-left transition-all duration-500 ${
                    vertical ? 'w-full h-[140px]' : 'w-[200px] sm:w-[240px]'
                  } ${
                    isActive
                      ? `translate-y-4 scale-100 ${card.activeBg} ${card.borderColor} shadow-[0_18px_40px_rgba(15,23,42,0.22)]`
                      : `translate-y-1 scale-95 border-line bg-gradient-to-br ${card.color} opacity-75`
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-rose-700">{card.step}</p>
                  <h3 className="mt-1 text-base font-extrabold tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{card.desc}</p>
                </button>
              )
            })}
          </div>
          <div className={`mt-2 flex items-center justify-center gap-1 ${vertical ? '' : ''}`}>
            {cards.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-label={`${i + 1}번 카드`}
                onClick={() => {
                  onActive(i)
                  navigate(c.to)
                }}
                className="relative h-7 w-7 transition-transform duration-300"
              >
                <span
                  className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                    i === active ? (vertical ? 'h-6 w-1.5' : 'w-6 bg-gradient-to-r from-rose to-sky') : 'w-1.5 bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
    )
  }

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-10">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Card Rail</p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">필요한 카드로 바로 이동</h2>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => onActive((active - 1 + cards.length) % cards.length)}
            aria-label="이전 카드"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-sm font-bold shadow-sm hover:bg-ink hover:text-white"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => onActive((active + 1) % cards.length)}
            aria-label="다음 카드"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-sm font-bold shadow-sm hover:bg-ink hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:nowrap sm:overflow-visible">
        {cards.map((card, i) => {
          const isActive = i === active
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                onActive(i)
                navigate(card.to)
              }}
              className={`snap-center w-[82vw] shrink-0 rounded-3xl border p-5 text-left transition-all duration-500 sm:w-[240px] ${
                isActive
                  ? 'z-10 scale-105 -translate-y-1 border-ink bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]'
                  : 'translate-y-1 scale-95 border-line bg-white'
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-rose-700">{card.step}</p>
              <h3 className="mt-2 text-lg font-extrabold tracking-tight">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ink">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-label={`${i + 1}번 카드`}
            onClick={() => onActive(i)}
            className="relative h-8 w-8 transition-transform duration-300"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                i === active ? 'w-7 bg-gradient-to-r from-rose to-sky' : 'w-2 bg-slate-300'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
