import { useEffect, useState } from 'react'
import { actionButton, body, itemTitle, labTitle, plainButton as btn } from './ui'

type Scenario = 'normal' | 'partial' | 'canceled' | 'timeout'
type DemoEvent = { id: string; side: string; filled: number; price: number; fee: number; outcome: string }
type Step = { index: number; candle: number; price: number; signal: string | null; phase: string; cash: number; quantity: number
  active: { id: string; side: string; amount: number } | null; events: DemoEvent[] }
type Demo = {
  scenario: Scenario
  cash: number
  quantity: number
  realized: number
  blocked: boolean
  steps: Step[]
  events: DemoEvent[]
}
const names: Record<Scenario, string> = {
  normal: '정상 체결', partial: '부분 체결 후 완료', canceled: '부분 체결 후 취소', timeout: '응답 지연'
}
const phases: Record<string, string> = {
  settled: '처리 완료', partial: '부분 체결', canceled: '취소', rejected: '거절',
  blocked: '후속 주문 차단', unknown: '결과 불명확', pending: '응답 대기',
  filled: '전량 체결', open: '주문 접수', review: '검토 필요'
}
const explanations: Record<string, string> = {
  settled: '확인된 체결을 반영하고 다음 봉을 평가합니다. 신호가 없으면 자산은 유지됩니다.',
  partial: '일부 수량만 체결되어 주문 상태를 재확인합니다.',
  canceled: '취소된 주문의 확인된 체결 수량만 정산합니다.',
  unknown: '응답을 확인할 수 없어 주문 상태를 보류합니다.',
  pending: '주문 응답을 기다립니다.',
  blocked: '미확인 주문이 남아 후속 주문 처리를 차단합니다.',
  filled: '전량 체결 상태를 확인합니다.',
  open: '주문이 접수되어 체결을 기다립니다.',
  review: '주문 상태에 추가 확인이 필요합니다.'
}

export default function TradingDemo({ worker = false }: { worker?: boolean }) {
  const [scenario, setScenario] = useState<Scenario>('normal')
  const [report, setReport] = useState<Demo | null>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!playing || !report) return
    const timer = window.setTimeout(() => {
      if (index >= report.steps.length - 1) setPlaying(false)
      else setIndex(i => i + 1)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [playing, report, index])

  const run = async () => {
    setLoading(true); setError(''); setPlaying(false)
    try {
      let data: Demo
      if (worker) {
        const response = await fetch('/paper-api/simulation/run', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ scenario })
        })
        if (!response.ok) throw new Error()
        data = await response.json()
        if (data?.steps?.length && data.steps[0].candle == null) {
          const fallback = await fetch(import.meta.env.BASE_URL + 'trading-demo.json')
          if (!fallback.ok) throw new Error()
          const samples: Record<Scenario, Demo> = await fallback.json()
          data = samples[scenario]
        }
      } else {
        const response = await fetch(import.meta.env.BASE_URL + 'trading-demo.json')
        if (!response.ok) throw new Error()
        const samples: Record<Scenario, Demo> = await response.json()
        data = samples[scenario]
      }
      if (!data?.steps?.length) throw new Error()
      setReport(data); setIndex(0); setPlaying(true)
    } catch { setError('시나리오 데이터를 불러오지 못했습니다. 다시 시도하세요.') }
    finally { setLoading(false) }
  }
  const current = report?.steps[index]
  return <section aria-labelledby="demo-title" className="font-display text-night">
    <h2 id="demo-title" className={labTitle}>주문이 꼬이면 어떻게 되나</h2>
    <p className={`${body} mt-3 max-w-[40em] text-[#444855]`}>
      지어낸 시세로 주문이 처리되는 과정을 한 단계씩 보여 줍니다. {worker ? '로컬 작업 프로세스에서 실행합니다.' : '미리 계산해 둔 결과를 재생합니다.'}
      {' '}실제 주문은 없습니다.
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <select aria-label="검증 시나리오" className="min-h-[52px] border-2 border-night bg-white px-4 text-[17px] font-bold" value={scenario} disabled={loading}
        onChange={e => { setScenario(e.target.value as Scenario); setPlaying(false); setReport(null); setError('') }}>
        {Object.entries(names).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <button className={actionButton} disabled={loading} onClick={() => void run()}>{loading ? '불러오는 중' : '시나리오 재생'}</button>
      {report && <button className={btn} onClick={() => setPlaying(p => !p)} disabled={index >= report.steps.length - 1}>
        {playing ? '일시정지' : '계속'}
      </button>}
    </div>
    {error && <p role="alert" className="mt-3 text-[17px] font-bold text-magenta-deep">{error}</p>}
    {report && current && <div className="mt-7 space-y-4 text-[17px] leading-[1.65]">
      <p className="font-bold">{names[report.scenario]}, 단계 {index + 1} / {report.steps.length}</p>
      <progress aria-label="시나리오 재생 진행률" className="block h-3 w-full appearance-none border-0 bg-white [&::-moz-progress-bar]:bg-magenta [&::-webkit-progress-bar]:bg-white [&::-webkit-progress-value]:bg-magenta" value={index + 1} max={report.steps.length} />
      <p>{phases[current.phase] ?? current.phase} · 현금 {current.cash.toFixed(2)} USDT · 보유 {current.quantity.toFixed(8)}</p>
      <section className="border-t-2 border-night pt-5" aria-label="시나리오 단계 상세">
        <h3 className={itemTitle}>단계 상세, {current.candle ?? '—'}번 봉</h3>
        <p className="mt-1">{explanations[current.phase] ?? '주문 상태를 확인합니다.'}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
          <div><dt className="text-[15px] text-[#565B69]">합성 시가</dt><dd>{current.price?.toFixed(3) ?? '—'}</dd></div>
          <div><dt className="text-[15px] text-[#565B69]">이전 봉 신호</dt><dd>{current.signal === 'buy' ? '매수' : current.signal === 'sell' ? '매도' : '없음'}</dd></div>
          <div><dt className="text-[15px] text-[#565B69]">주문 상태</dt><dd>{phases[current.phase] ?? current.phase}</dd></div>
          <div><dt className="text-[15px] text-[#565B69]">미확인 주문</dt><dd>{current.active ? `${current.active.side === 'buy' ? '매수' : '매도'} · ${current.active.amount.toFixed(8)}` : '없음'}</dd></div>
        </dl>
        {current.active && <p className="mt-2 break-all text-[15px] text-[#565B69]">주문 ID · {current.active.id}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={btn} disabled={index === 0} onClick={() => { setPlaying(false); setIndex(i => Math.max(0,i-1)) }}>이전 단계</button>
          <button className={btn} disabled={index === report.steps.length-1} onClick={() => { setPlaying(false); setIndex(i => Math.min(report.steps.length-1,i+1)) }}>다음 단계</button>
        </div>
        <label className="mt-5 block font-bold">단계 이동
          <input className="block h-11 w-full cursor-grab accent-magenta" type="range" min={0} max={report.steps.length-1} value={index}
            onChange={e => { setPlaying(false); setIndex(Number(e.target.value)) }} />
        </label>
        <h4 className="mt-3 font-bold">이 단계까지 확인된 체결</h4>
        {!current.events?.length ? <p className="text-[#565B69]">확인된 체결이 없습니다.</p> :
          <ul>{current.events.map(e => <li key={e.id}>{e.side === 'buy' ? '매수' : '매도'} · {e.filled.toFixed(8)} · {e.price.toFixed(3)} · 수수료 {e.fee.toFixed(4)}</li>)}</ul>}
      </section>
      <details><summary className="min-h-11 cursor-pointer font-bold">전체 단계 목록</summary>
        <ol className="mt-3 flex flex-wrap gap-2">{report.steps.map((s,i) => <li key={i}>
          <button className={`${btn} aria-[current=step]:bg-night aria-[current=step]:text-white`} aria-current={index === i ? 'step' : undefined}
            onClick={() => { setPlaying(false); setIndex(i) }}>{i+1} · {phases[s.phase] ?? s.phase}</button>
        </li>)}</ol>
      </details>
      {index === report.steps.length - 1 && <>
        <p className="font-bold">최종 상태 · {report.blocked ? '미확인 주문으로 차단' : '처리 종료'} · 실현손익 {report.realized.toFixed(2)} USDT</p>
        <ul className="space-y-1">{report.events.map(e => <li key={e.id}>
          {e.side === 'buy' ? '매수' : '매도'} · {e.filled.toFixed(8)} · 평균가 {e.price.toFixed(2)} · 수수료 {e.fee.toFixed(4)} USDT
        </li>)}</ul>
      </>}
    </div>}
  </section>
}
