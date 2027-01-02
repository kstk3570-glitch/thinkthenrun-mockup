import { useEffect, useRef, useState, type FormEvent } from 'react'
import { field, labTitle } from './ui'
import { hoursText, won, type Product } from '../lib/catalog'
import {
  LIMIT_MAX,
  LIMIT_STEP,
  STEPS,
  cheaper,
  closingLines,
  demoNumber,
  directLines,
  firstInput,
  needsHuman,
  openingLines,
  permit,
  type Line,
  type Pick,
  type Speaker
} from '../lib/order'
import { useMediaQuery } from '../lib/useMediaQuery'

const SPEAKERS: Record<Speaker, { name: string; tone: string }> = {
  buyer: { name: '내 AI', tone: 'bg-[#4CC3F5] mr-[8%]' },
  factory: { name: '공장 AI', tone: 'bg-[#FF8CC0] ml-[8%]' },
  pay: { name: '데모 결제', tone: 'bg-white mx-[4%]' },
  human: { name: '나', tone: 'bg-[#FFC21A] mr-[8%]' }
}

type Run = {
  line: string
  limit: number
  pick: Pick
  lines: Line[]
  /** 지금까지 보여 준 줄 수 */
  shown: number
  /** 사람의 답을 기다리는 자리. 이 줄까지 보이면 멈춥니다. */
  stopAt: number | null
  approvedBy: 'limit' | 'human' | 'self'
  at: Date
  number: string
  canceled: boolean
}

function start(line: string, pick: Pick, limit: number, before: Line[] = []): Run {
  const at = new Date()
  const number = demoNumber(at)
  const opening = openingLines(line, pick, limit)
  const ask = needsHuman(pick.variant.price.amount, limit)
  const lines = [...before, ...opening, ...(ask ? [] : closingLines(pick, 'limit', number))]
  return { line, limit, pick, lines, shown: before.length + 1, stopAt: ask ? before.length + opening.length : null, approvedBy: 'limit', at, number, canceled: false }
}

/** 사람이 직접 주문하고 바로 데모로 결제합니다. */
function buy(line: string, pick: Pick): Run {
  const at = new Date()
  const number = demoNumber(at)
  const lines = directLines(line, pick, number)
  return { line, limit: 0, pick, lines, shown: lines.length, stopAt: null, approvedBy: 'self', at, number, canceled: false }
}

/** 허락한 한도와 견적을 한 줄에 겹쳐 보여 줍니다. */
function LimitBar({ amount, limit }: { amount: number; limit: number }) {
  const top = Math.max(amount, limit) * 1.08
  const over = needsHuman(amount, limit)
  const inside = (Math.min(amount, limit) / top) * 100
  return (
    <div>
      <div className="relative h-14 bg-white/15" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 bg-[#4CC3F5] transition-[width] duration-500" style={{ width: `${inside}%` }} />
        {over && <div className="absolute inset-y-0 bg-magenta transition-[width] duration-500" style={{ left: `${inside}%`, width: `${((amount - Math.min(amount, limit)) / top) * 100}%` }} />}
        <div className="absolute -inset-y-2 w-1 bg-[#FFC21A] transition-[left] duration-500" style={{ left: `calc(${(limit / top) * 100}% - 2px)` }} />
      </div>
      <p className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[17px] font-bold tabular-nums">
        <span>견적 {won(amount)}</span>
        <span className="text-[#FFC21A]">{limit ? `한도 ${won(limit)}` : '한도 없음, 매번 묻기'}</span>
      </p>
    </div>
  )
}

function Receipt({ run }: { run: Run }) {
  const box = useRef<HTMLElement>(null)
  useEffect(() => {
    box.current?.focus({ preventScroll: true })
    box.current?.scrollIntoView({ block: 'nearest' })
  }, [])
  const { product, variant } = run.pick
  const self = run.approvedBy === 'self'
  const rows = [
    ['시킨 말', run.line],
    ['고른 상품', product.variants.length > 1 ? `${product.title}, ${variant.title}` : product.title],
    ...(self ? [] : [['미리 준 허락', run.limit ? `한 번에 ${won(run.limit)}까지, 이 공장에서만, 1시간` : '매번 나에게 묻기']]),
    ['결제를 정한 쪽', self ? '내가 직접 결제' : run.approvedBy === 'human' ? '내가 직접 승인' : '한도 안이라 내 AI가 결제'],
    ['받기로 한 것 (예시)', product.metadata.deliverables.join(', ')],
    ['체험 번호', `${run.number}, ${run.at.toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })}`]
  ]
  return (
    <section ref={box} tabIndex={-1} aria-labelledby="receipt-title" className="scroll-mt-20 border-2 border-night bg-white text-night">
      <div className="grid gap-x-14 gap-y-8 p-[clamp(20px,3vw,44px)] lg:grid-cols-[4fr_7fr]">
        <div className="flex flex-col gap-3">
          <h4 id="receipt-title" className={labTitle}>
            체험 영수증
          </h4>
          <p className="text-[clamp(44px,6vw,80px)] font-extrabold leading-[1.1] tracking-[-0.03em] tabular-nums">{won(variant.price.amount)}</p>
          <p className="self-start bg-[#FFC21A] px-3 py-1.5 text-[19px] font-extrabold">실제로 나간 돈 0원</p>
          <p className="max-w-[24em] text-[17px] leading-[1.65] text-[#444855]">가격은 예시이고, 물건도 실제로 만들어지지 않았습니다. 이 기록은 화면을 닫으면 사라집니다.</p>
        </div>
        <div>
          <dl>
            {rows.map(([name, text]) => (
              <div key={name} className="grid gap-x-6 border-t-2 border-night py-3.5 sm:grid-cols-[150px_1fr]">
                <dt className="font-bold">{name}</dt>
                <dd className="text-[17px] leading-[1.6]">{text}</dd>
              </div>
            ))}
          </dl>
          <details className="border-y-2 border-night">
            <summary className="flex min-h-[52px] cursor-pointer items-center text-[17px] font-bold hover:text-magenta-deep">{self ? '주문과 결제 기록 보기 (JSON)' : '두 AI가 주고받은 기록 보기 (JSON)'}</summary>
            <pre tabIndex={0} className="mb-5 max-h-[460px] overflow-auto bg-night p-5 text-[15px] leading-[1.6] text-[#E8EAEF]">
              <code>{JSON.stringify([...(self ? [] : [permit(run.limit, run.at)]), ...run.lines.flatMap((line) => (line.record ? [{ from: line.from, ...line.record }] : []))], null, 2)}</code>
            </pre>
          </details>
        </div>
      </div>
    </section>
  )
}

/** 상품 하나를 그 자리에서 주문하고 데모로 결제하는 칸. 직접 하거나 내 AI에게 맡깁니다. */
export default function OrderPanel({ product, line: given, agent = false }: { product: Product; line?: string; agent?: boolean }) {
  const first = firstInput(product)
  const [mine, setMine] = useState(!agent)
  const [line, setLine] = useState(given ?? String(first.examples[0]))
  const [variantId, setVariantId] = useState(product.variants[0].id)
  const [limit, setLimit] = useState(10000)
  const [run, setRun] = useState<Run | null>(null)
  const quick = useMediaQuery('(prefers-reduced-motion: reduce)')
  const logRef = useRef<HTMLOListElement>(null)
  const askRef = useRef<HTMLDivElement>(null)
  const talkRef = useRef<HTMLDivElement>(null)
  const variant = product.variants.find((option) => option.id === variantId) ?? product.variants[0]

  const waiting = !!run && run.stopAt !== null && run.shown >= run.stopAt && !run.canceled
  const finished = !!run && !run.canceled && run.stopAt === null && run.shown >= run.lines.length
  const busy = !!run && !run.canceled && !waiting && !finished

  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setRun((now) => now && { ...now, shown: now.shown + 1 }), quick ? 300 : 1500)
    return () => clearTimeout(timer)
  }, [busy, run?.shown, quick])

  // 새 줄이 대화 칸 아래로 숨지 않게 합니다. 화면 전체는 사람에게 물을 때만, 질문이 보이는 데까지 움직입니다.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
    if (!waiting) return
    askRef.current?.focus({ preventScroll: true })
    askRef.current?.scrollIntoView({ block: 'nearest', behavior: quick ? 'auto' : 'smooth' })
  }, [run?.shown, waiting, quick])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const text = line.trim()
    if (!text) return
    const pick = { product, variant }
    setRun(mine ? buy(text, pick) : start(text, pick, limit))
    if (!mine && window.innerWidth < 1024) talkRef.current?.scrollIntoView({ block: 'start', behavior: quick ? 'auto' : 'smooth' })
  }

  const approve = () =>
    setRun((now) => {
      if (!now) return now
      const amount = now.pick.variant.price.amount
      const said: Line = { from: 'human', step: 2, text: `이번 한 번만 ${won(amount)}을 승인합니다.`, record: { demo: true, approved: true, once: true, amount } }
      return { ...now, lines: [...now.lines, said, ...closingLines(now.pick, 'human', now.number)], shown: now.shown + 1, stopAt: null, approvedBy: 'human' }
    })
  const swap = (pick: Pick) =>
    setRun((now) => {
      if (!now) return now
      const said: Line = { from: 'human', step: 2, text: '한도 안에서 다른 것으로 골라 줘.', record: { demo: true, approved: false } }
      return start(now.line, pick, now.limit, [...now.lines, said])
    })
  const cancel = () =>
    setRun((now) => now && { ...now, lines: [...now.lines, { from: 'human', step: 2, text: '주문을 그만둡니다. 결제된 것은 없습니다.', record: { demo: true, approved: false, canceled: true } }], shown: now.shown + 1, canceled: true })

  const other = waiting && run ? cheaper(run.pick, run.limit) : null
  // 견적이 나온 뒤부터 한도 막대를 보입니다.
  const visible = run ? run.lines.slice(0, run.shown) : []
  const quoted = visible.some((item) => item.record?.status === 'quoted')
  const step = visible[visible.length - 1]?.step ?? -1

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-night text-white">
        <p className="bg-[#FFC21A] px-[clamp(20px,3vw,44px)] py-3 text-[17px] font-bold leading-[1.6] text-night">
          데모 결제입니다. 실제 돈은 오가지 않고, 카드나 계좌 정보를 묻지 않습니다.
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-9 p-[clamp(20px,3vw,44px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <form onSubmit={submit} className="flex flex-col gap-6">
            <div role="group" aria-label="누가 주문할까요" className="grid grid-cols-2 border-2 border-white">
              {[
                [true, '직접 주문'],
                [false, '내 AI에게 맡기기']
              ].map(([value, label]) => (
                <button
                  key={String(label)}
                  type="button"
                  disabled={busy}
                  aria-pressed={mine === value}
                  onClick={() => {
                    setMine(Boolean(value))
                    setRun(null)
                  }}
                  className={`min-h-[52px] px-2 text-[17px] font-extrabold disabled:opacity-60 ${mine === value ? 'bg-white text-night' : 'enabled:hover:bg-white/20'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="text-[17px] font-bold">
              {first.title}
              <input value={line} required maxLength={first.maxLength ?? 120} disabled={busy} onChange={(event) => setLine(event.target.value)} className={field} />
            </label>
            {product.variants.length > 1 && (
              <label className="text-[17px] font-bold">
                고를 것
                <select value={variant.id} disabled={busy} onChange={(event) => setVariantId(event.target.value)} className={field}>
                  {product.variants.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.title} (예시 {won(option.price.amount)})
                    </option>
                  ))}
                </select>
              </label>
            )}
            {!mine && (
              <label className="text-[17px] font-bold">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  묻지 않고 결제해도 되는 한도
                  <span className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.2] tabular-nums text-[#FFC21A]">{limit ? won(limit) : '매번 묻기'}</span>
                </span>
                {/* 작은 금액을 세밀하게 고르도록 막대는 제곱으로 늘어납니다. */}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(Math.sqrt(limit / LIMIT_MAX) * 100)}
                  disabled={busy}
                  aria-valuetext={limit ? won(limit) : '매번 묻기'}
                  onChange={(event) => setLimit(Math.round(((Number(event.target.value) / 100) ** 2 * LIMIT_MAX) / LIMIT_STEP) * LIMIT_STEP)}
                  className="h-11 w-full cursor-grab accent-[#FFC21A]"
                />
              </label>
            )}
            <button type="submit" disabled={busy} className="min-h-[56px] bg-white px-7 text-[19px] font-extrabold text-night enabled:hover:bg-[#FFC21A] disabled:opacity-50 sm:self-start">
              {mine ? '데모로 결제하기' : busy ? '두 AI가 이야기하는 중' : run ? '다시 맡겨 보기' : '내 AI에게 맡기기'}
            </button>
          </form>

          {mine ? (
            <dl className="self-start">
              {[
                ['상품', product.variants.length > 1 ? `${product.title}, ${variant.title}` : product.title],
                ['예시 기간', `${hoursText(product)}, 수정 ${product.metadata.revisions_included}번`],
                ['넘기기 전', '사람이 확인합니다'],
                ['예시 금액', won(variant.price.amount)],
                ['실제로 나가는 돈', '0원']
              ].map(([name, text], i) => (
                <div key={name} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-white/40 py-3.5">
                  <dt className="text-[17px] text-[#D5D8E2]">{name}</dt>
                  <dd className={i > 2 ? 'text-[clamp(24px,2.6vw,34px)] font-extrabold tabular-nums text-[#FFC21A]' : 'text-[17px] font-bold'}>{text}</dd>
                </div>
              ))}
            </dl>
          ) : (
          <div ref={talkRef} className="flex scroll-mt-16 flex-col gap-6">
            <ol aria-label="진행 단계" className="flex flex-wrap gap-x-5 gap-y-1.5">
              {STEPS.map((name, i) => (
                <li
                  key={name}
                  aria-current={i === step ? 'step' : undefined}
                  className={`border-b-4 pb-1 text-[17px] font-bold ${i < step || finished ? 'border-[#4CC3F5]' : i === step ? 'border-[#FFC21A] text-[#FFC21A]' : 'border-white/25 text-[#A9AEBC]'}`}
                >
                  {name}
                </li>
              ))}
            </ol>
            {run && quoted && <LimitBar amount={run.pick.variant.price.amount} limit={run.limit} />}
            <ol ref={logRef} role="log" aria-label="두 AI의 대화" tabIndex={0} className="flex min-h-[300px] flex-col gap-3 overflow-y-auto lg:h-[400px]">
              {!run && (
                <li className="flex flex-1 flex-col justify-center gap-3">
                  <p className="mr-[8%] bg-[#4CC3F5]/25 p-5 text-[19px] leading-[1.6]">내 AI가 여기에서 상품을 고르고 주문서를 씁니다.</p>
                  <p className="ml-[8%] bg-[#FF8CC0]/25 p-5 text-[19px] leading-[1.6]">공장 AI가 견적을 내고, 만들고, 사람의 확인을 받아 넘깁니다.</p>
                </li>
              )}
              {visible.map((item, i) => (
                <li key={i} className={`animate-[fade_.3s] p-4 text-night ${SPEAKERS[item.from].tone}`}>
                  <p className="text-[15px] font-extrabold">{SPEAKERS[item.from].name}</p>
                  <p className="text-[17px] leading-[1.6]">{item.text}</p>
                </li>
              ))}
            </ol>
            {waiting && run && (
              <div ref={askRef} tabIndex={-1} role="group" aria-label="사람의 결정" className="scroll-my-4 bg-[#FFC21A] p-5 text-night">
                <p className="text-[22px] font-extrabold leading-[1.4]">{won(run.pick.variant.price.amount)}을 결제해도 될까요?</p>
                <p className="mt-1 leading-[1.6]">데모 결제라 실제 돈은 나가지 않습니다.</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button type="button" onClick={approve} className="min-h-[48px] bg-night px-5 text-[17px] font-bold text-white hover:bg-[#30333D]">
                    이번만 승인
                  </button>
                  {other && (
                    <button type="button" onClick={() => swap(other)} className="min-h-[48px] border-2 border-night px-4 text-[17px] font-bold hover:bg-white">
                      한도 안에서 다시 고르기
                    </button>
                  )}
                  <button type="button" onClick={cancel} className="min-h-[48px] border-2 border-night px-4 text-[17px] font-bold hover:bg-white">
                    그만두기
                  </button>
                </div>
              </div>
            )}
          </div>
          )}
        </div>
      </div>
      {finished && run && <Receipt key={run.number} run={run} />}
    </div>
  )
}
