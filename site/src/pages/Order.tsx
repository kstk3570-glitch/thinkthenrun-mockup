import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FactoryTabs from '../components/FactoryTabs'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, field, labTitle, pageMain, wrap } from '../components/ui'
import { productById, products, won } from '../lib/catalog'
import {
  LIMIT_MAX,
  LIMIT_STEP,
  STEPS,
  cheaper,
  closingLines,
  demoNumber,
  firstInput,
  needsHuman,
  openingLines,
  permit,
  pickProduct,
  type Line,
  type Pick,
  type Speaker
} from '../lib/order'
import { organization, webPage, website } from '../lib/structured-data'
import { useMediaQuery } from '../lib/useMediaQuery'

const TITLE = 'AI 주문과 데모 결제 체험 | ThinkThenRun'
const DESCRIPTION = '내 AI가 공장의 AI에게 주문하고, 내가 정한 한도 안에서만 결제하는 흐름을 체험합니다. 실제 결제는 없고 카드나 계좌를 묻지 않습니다.'

const EXAMPLES = [
  ['초대장', '토요일 2시 가평에서 가족 4명 캠핑 초대장'],
  ['게임 기능', '보라매 하원길에 빠르게 달리기 기능을 더해 줘'],
  ['소개 페이지', '주말 수업을 여는 동네 목공방 소개 페이지']
]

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
  approvedBy: 'limit' | 'human'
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
  const { product, variant } = run.pick
  const rows = [
    ['시킨 말', run.line],
    ['고른 상품', product.variants.length > 1 ? `${product.title}, ${variant.title}` : product.title],
    ['미리 준 허락', run.limit ? `한 번에 ${won(run.limit)}까지, 이 공장에서만, 1시간` : '매번 나에게 묻기'],
    ['결제를 정한 쪽', run.approvedBy === 'human' ? '내가 직접 승인' : '한도 안이라 내 AI가 결제'],
    ['받기로 한 것 (예시)', product.metadata.deliverables.join(', ')],
    ['체험 번호', `${run.number}, ${run.at.toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })}`]
  ]
  return (
    <section aria-labelledby="receipt-title" className="bg-white text-night">
      <div className={`${wrap} grid gap-x-14 gap-y-8 py-[clamp(48px,6vw,88px)] lg:grid-cols-[4fr_7fr]`}>
        <div className="flex flex-col gap-3">
          <h2 id="receipt-title" className={labTitle}>
            체험 영수증
          </h2>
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
            <summary className="flex min-h-[52px] cursor-pointer items-center text-[17px] font-bold hover:text-magenta-deep">두 AI가 주고받은 기록 보기 (JSON)</summary>
            <pre tabIndex={0} className="mb-5 max-h-[460px] overflow-auto bg-night p-5 text-[15px] leading-[1.6] text-[#E8EAEF]">
              <code>{JSON.stringify([permit(run.limit, run.at), ...run.lines.flatMap((line) => (line.record ? [{ from: line.from, ...line.record }] : []))], null, 2)}</code>
            </pre>
          </details>
          <p className="mt-5 text-[17px] leading-[1.65]">
            이 상품의 바탕이 된 것은{' '}
            <a href={product.metadata.based_on.url} className="font-bold underline underline-offset-4 hover:text-magenta-deep">
              {product.metadata.based_on.title}
            </a>
            입니다.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Order() {
  const [params] = useSearchParams()
  const chosen = productById(params.get('item'))
  const [line, setLine] = useState(() => (chosen ? String(firstInput(chosen).examples[0]) : EXAMPLES[0][1]))
  const [itemId, setItemId] = useState(chosen?.id ?? '')
  const [limit, setLimit] = useState(10000)
  const [run, setRun] = useState<Run | null>(null)
  const [lost, setLost] = useState(false)
  const quick = useMediaQuery('(prefers-reduced-motion: reduce)')
  const logRef = useRef<HTMLOListElement>(null)
  const askRef = useRef<HTMLDivElement>(null)
  const talkRef = useRef<HTMLDivElement>(null)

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
    const product = productById(itemId)
    const pick = product ? { product, variant: product.variants[0] } : pickProduct(text)
    setLost(!pick)
    setRun(pick && start(text, pick, limit))
    if (pick && window.innerWidth < 1024) talkRef.current?.scrollIntoView({ block: 'start', behavior: quick ? 'auto' : 'smooth' })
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
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/factory.png"
        imageAlt="THINK 글자가 기계와 사람의 확인을 거쳐 자동차와 초대장이 되어 나오는 3D 공장"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/factory/order', TITLE, DESCRIPTION), organization] }}
      />
      <FactoryTabs />
      <p className="bg-[#FFC21A]">
        <span className={`${wrap} block py-3.5 text-[17px] font-bold leading-[1.6]`}>
          데모 결제 체험입니다. 실제 돈은 오가지 않고, 카드나 계좌 정보를 묻지 않습니다.
        </span>
      </p>
      <div className="bg-night text-white">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 pb-[clamp(56px,7vw,96px)] pt-[clamp(40px,5vw,64px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]`}>
          <div className="flex flex-col gap-7">
            <h1 className={bandTitle}>AI가 주문하고, 내 한도 안에서만 결제합니다</h1>
            <p className={`${body} text-[#D5D8E2]`}>한 줄로 시키면 내 AI가 상품 스펙을 읽고 공장의 AI에게 주문합니다. 한도를 넘으면 멈추고 묻습니다.</p>
            <form onSubmit={submit} className="flex flex-col gap-6">
              <div>
                <label htmlFor="order-line" className="text-[17px] font-bold">
                  시킬 일
                </label>
                <input
                  id="order-line"
                  value={line}
                  maxLength={120}
                  disabled={busy}
                  onChange={(event) => {
                    setLine(event.target.value)
                    setLost(false)
                  }}
                  className={field}
                />
                <div className="flex flex-wrap gap-x-5">
                  {EXAMPLES.map(([name, text]) => (
                    <button
                      key={name}
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setLine(text)
                        setItemId('')
                        setLost(false)
                      }}
                      className="min-h-11 text-[17px] font-bold underline underline-offset-4 enabled:hover:text-[#FF8CC0] disabled:opacity-50"
                    >
                      {name} 예시
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="order-item" className="text-[17px] font-bold">
                  상품
                </label>
                <select
                  id="order-item"
                  value={itemId}
                  disabled={busy}
                  onChange={(event) => {
                    setItemId(event.target.value)
                    setLost(false)
                  }}
                  className={field}
                >
                  <option value="">내 AI가 카탈로그에서 고르기</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.title} (예시 {won(product.price_range.min.amount)})
                    </option>
                  ))}
                </select>
                {lost && (
                  <p role="alert" className="mt-3 bg-[#FFC21A] px-4 py-3 font-bold text-night">
                    맞는 상품을 찾지 못했습니다. 짐작해서 주문하지 않습니다. 위에서 상품을 골라 주세요.
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="order-limit" className="flex flex-wrap items-baseline justify-between gap-x-4 text-[17px] font-bold">
                  묻지 않고 결제해도 되는 한도
                  <span className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.2] tabular-nums text-[#FFC21A]">{limit ? won(limit) : '매번 묻기'}</span>
                </label>
                {/* 작은 금액을 세밀하게 고르도록 막대는 제곱으로 늘어납니다. */}
                <input
                  id="order-limit"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(Math.sqrt(limit / LIMIT_MAX) * 100)}
                  disabled={busy}
                  aria-valuetext={limit ? won(limit) : '매번 묻기'}
                  onChange={(event) => setLimit(Math.round(((Number(event.target.value) / 100) ** 2 * LIMIT_MAX) / LIMIT_STEP) * LIMIT_STEP)}
                  className="h-11 w-full cursor-grab accent-[#FFC21A]"
                />
              </div>
              <button type="submit" disabled={busy} className="min-h-[56px] bg-white px-7 text-[19px] font-extrabold text-night enabled:hover:bg-[#FFC21A] disabled:opacity-50 sm:self-start">
                {busy ? '두 AI가 이야기하는 중' : run ? '다시 시켜 보기' : '내 AI에게 맡기기'}
              </button>
            </form>
          </div>

          <div ref={talkRef} className="flex scroll-mt-16 flex-col gap-6">
            {run && <p className="self-start bg-[#FFC21A] px-3 py-1.5 text-[17px] font-extrabold text-night">데모입니다. 실제로 결제하거나 만들지 않습니다</p>}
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
        </div>
      </div>

      {finished && run && <Receipt run={run} />}

      <section aria-labelledby="rule-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-[clamp(32px,4vw,52px)] py-[clamp(64px,8vw,112px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="rule-title" className={labTitle}>
              AI에게 지갑을 통째로 맡기지 않는 법
            </h2>
            <p className={`${body} max-w-[42em]`}>
              에이전트 결제 규격{' '}
              <a href="https://ap2-protocol.org/ap2/specification/" target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4 hover:text-magenta-deep">
                AP2
              </a>
              의 순서와 이름을 빌려 만든 체험입니다. 실제 규격에서는 허락과 결제마다 전자서명이 붙지만, 여기에는 서명이 없습니다.
            </p>
          </div>
          <Facts
            line="border-night"
            items={[
              ['허락이 먼저', '얼마까지, 누구에게, 언제까지인지 사람이 먼저 정합니다.'],
              ['넘으면 멈춤', '한도를 1원이라도 넘으면 AI가 스스로 결제하지 않습니다.'],
              ['남는 기록', '누가 시켰고, 누가 승인했고, 무엇을 받았는지 영수증에 남습니다.'],
              ['이 화면의 AI', '대화는 정해 둔 규칙으로 만듭니다. 적은 글은 밖으로 나가지 않습니다.']
            ]}
          />
          <p className={body}>
            두 AI가 읽은 스펙은{' '}
            <Link to="/services/factory/products#agent" className="font-bold underline underline-offset-4 hover:text-magenta-deep">
              상품 카탈로그
            </Link>
            에 있습니다.
          </p>
        </div>
      </section>
    </main>
  )
}
