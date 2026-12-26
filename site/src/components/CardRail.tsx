import { useEffect } from 'react'

type Card = {
  id: string
  step: string
  title: string
  desc: string
  cta: string
}

const cards: Card[] = [
  {
    id: 'about',
    step: 'STEP 01 · WELCOME',
    title: 'AI 개발자',
    desc: '실용적인 AI 서비스와 3D 인터랙션 웹 경험을 만듭니다.',
    cta: '서비스 보기'
  },
  {
    id: 'services',
    step: 'STEP 02 · GUIDE',
    title: '서비스',
    desc: '한줄모임초대, AI 도구 리뷰, 3D 웹.',
    cta: '인사이트 보기'
  },
  {
    id: 'insights',
    step: 'STEP 03 · EXPLAIN',
    title: '인사이트',
    desc: 'AI 트렌드, 개발 경험, 도구 리뷰와 실전 사례.',
    cta: '함께 만들기'
  },
  {
    id: 'contact',
    step: 'STEP 04 · COMPLETE',
    title: '함께 만들어가요',
    desc: '프로젝트 제안이나 협업 문의는 언제든 환영합니다.',
    cta: 'hello@thinkthenrun.com'
  }
]

export default function CardRail({ active, onActive }: { active: number; onActive: (index: number) => void }) {

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onActive((active + 1) % cards.length)
      if (e.key === 'ArrowLeft') onActive((active - 1 + cards.length) % cards.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, onActive])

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
              onClick={() => onActive(i)}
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
