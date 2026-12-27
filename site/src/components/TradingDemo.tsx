import { useEffect, useState } from 'react'

type Scenario = 'normal' | 'partial' | 'canceled' | 'timeout'
type Step = { index: number; phase: string; cash: number; quantity: number }
type Demo = {
  scenario: Scenario
  cash: number
  quantity: number
  realized: number
  blocked: boolean
  steps: Step[]
  events: { id: string; side: string; filled: number; price: number; fee: number; outcome: string }[]
}
const names: Record<Scenario, string> = {
  normal: '정상 체결', partial: '부분 체결 후 완료', canceled: '부분 체결 후 취소', timeout: '응답 지연'
}
const phases: Record<string, string> = {
  settled: '처리 완료', partial: '부분 체결', canceled: '취소', rejected: '거절',
  blocked: '후속 주문 차단', unknown: '결과 불명확', pending: '응답 대기',
  filled: '전량 체결', open: '주문 접수', review: '검토 필요'
}
const btn = 'rounded-full border border-line px-4 py-2 text-sm font-bold hover:bg-rose-50 disabled:opacity-50'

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
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-extrabold">가상 체결 시나리오</h2>
    <p className="mt-1 text-sm text-muted">
      합성 시세로 주문 흐름을 재생합니다. {worker ? '로컬 작업 프로세스에서 실행합니다.' : '미리 생성한 오프라인 검증 결과를 재생합니다.'}
      {' '}실제 주문은 발생하지 않습니다.
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <select aria-label="검증 시나리오" className={btn} value={scenario} disabled={loading}
        onChange={e => { setScenario(e.target.value as Scenario); setPlaying(false); setReport(null); setError('') }}>
        {Object.entries(names).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <button className={btn} disabled={loading} onClick={() => void run()}>{loading ? '불러오는 중' : '시나리오 재생'}</button>
      {report && <button className={btn} onClick={() => setPlaying(p => !p)} disabled={index >= report.steps.length - 1}>
        {playing ? '일시정지' : '계속'}
      </button>}
    </div>
    {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
    {report && current && <div className="mt-4 space-y-2 text-sm">
      <p className="font-bold">{names[report.scenario]} · 단계 {index + 1} / {report.steps.length}</p>
      <progress aria-label="시나리오 재생 진행률" className="w-full" value={index + 1} max={report.steps.length} />
      <p>{phases[current.phase] ?? current.phase} · 현금 {current.cash.toFixed(2)} USDT · 보유 {current.quantity.toFixed(8)}</p>
      {index === report.steps.length - 1 && <>
        <p className="font-bold">최종 상태 · {report.blocked ? '미확인 주문으로 차단' : '처리 종료'} · 실현손익 {report.realized.toFixed(2)} USDT</p>
        <ul className="space-y-1">{report.events.map(e => <li key={e.id}>
          {e.side === 'buy' ? '매수' : '매도'} · {e.filled.toFixed(8)} · 평균가 {e.price.toFixed(2)} · 수수료 {e.fee.toFixed(4)} USDT
        </li>)}</ul>
      </>}
    </div>}
  </section>
}
