import { useEffect, useState } from 'react'

type Monitor = {
  status: 'starting' | 'ok' | 'error' | 'stale'
  running: boolean
  worker_error: string
  last_success: number | null
  last_poll: number | null
  duration_ms: number | null
  consecutive_failures: number
  total_polls: number
  candle_age_seconds: number | null
  last_stop: { time: number; message: string } | null
  session_error: string
}
const labels = { starting: '준비 중', ok: '정상', error: '조회 실패', stale: '응답 지연' }
const date = (time: number | null) => time === null ? '기록 없음' : new Date(time).toLocaleString('ko-KR')

export default function WorkerMonitor() {
  const [monitor, setMonitor] = useState<Monitor | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    let active = true
    let pending = false
    const controller = new AbortController()
    const refresh = async () => {
      if (pending) return
      pending = true
      try {
        const response = await fetch('/paper-api/monitor', { signal: controller.signal })
        if (!response.ok) throw new Error()
        const data: Monitor = await response.json()
        if (active) { setMonitor(data); setUnavailable(false) }
      } catch {
        if (active) setUnavailable(true)
      } finally { pending = false }
    }
    void refresh()
    const timer = window.setInterval(() => void refresh(), 5000)
    return () => { active = false; controller.abort(); window.clearInterval(timer) }
  }, [])
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-bold">운영 모니터링</h2>
    {unavailable ? <p role="alert" className="mt-2 text-sm text-rose-700">작업 모니터에 연결할 수 없습니다.</p> :
      !monitor ? <p className="mt-2 text-sm">상태 조회 중</p> : <>
        <p className="mt-2 font-semibold">시세 조회 · {labels[monitor.status]} · 작업 {monitor.running ? '실행 중' : '중지'}</p>
        {monitor.status !== 'ok' && <p role="status" className="text-sm text-rose-700">시세 조회 상태를 확인하세요.</p>}
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div>최근 성공 · {date(monitor.last_success)}</div>
          <div>최근 조회 · {date(monitor.last_poll)}</div>
          <div>조회 소요 · {monitor.duration_ms === null ? '측정 대기' : monitor.duration_ms + ' ms'}</div>
          <div>연속 실패 · {monitor.consecutive_failures}회</div>
          <div>마감 봉 경과 · {monitor.candle_age_seconds === null ? '측정 대기' : monitor.candle_age_seconds + '초'}</div>
          <div>조회 누적 · {monitor.total_polls}회</div>
        </dl>
        {monitor.worker_error && <p className="mt-2 text-sm text-rose-700">작업 상태 · {monitor.worker_error}</p>}
        {monitor.session_error && <p className="mt-2 text-sm text-rose-700">조정기 중지 사유 · {monitor.session_error}</p>}
        {!monitor.running && monitor.last_stop && <p className="mt-2 text-sm">최근 중지 기록 · {date(monitor.last_stop.time)} · {monitor.last_stop.message}</p>}
        {!monitor.running && <p className="mt-2 text-xs text-muted">재개 전 시세 조회 상태와 최근 중지 기록을 확인하세요. 시작은 작업 화면에서 직접 실행합니다.</p>}
      </>}
  </section>
}
