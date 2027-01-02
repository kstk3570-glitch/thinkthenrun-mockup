import type { Settings } from '../trading/engine'
import { strategyName } from '../trading/strategies'

export type PaperConfiguration = Settings & { symbol: string; risk_limit: number }

export function validConfiguration(config: PaperConfiguration): boolean {
  return ['BTCUSDT', 'ETHUSDT'].includes(config.symbol)
    && ['sma','ema','rsi','channel','momentum'].includes(config.strategy ?? 'sma')
    && [config.initial, config.allocation, config.risk_limit].every(Number.isFinite)
    && config.initial > 0 && config.allocation > 0 && config.allocation <= 100
    && config.risk_limit > 0 && config.risk_limit <= 100
    && Number.isInteger(config.fast) && Number.isInteger(config.slow)
    && 2 <= config.fast && config.fast < config.slow && config.slow <= 100
    && (config.strategy !== 'rsi' || config.slow <= 49)
}

export default function SettingsReview({ current, proposed, fills, disabled, onCancel, onConfirm, onExport }: {
  current: PaperConfiguration; proposed: PaperConfiguration; fills: number; disabled: boolean
  onCancel: () => void; onConfirm: () => void; onExport: () => void
}) {
  const fields = [
    ['symbol', '종목'], ['initial', '초기 자금 (USDT)'], ['allocation', '매수 비중 (%)'],
    ['fast', '단기 기간'], ['slow', '장기 기간'], ['risk_limit', '일일 손실 한도 (%)']
  ] as const
  return <section aria-labelledby="settings-review-title" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
    <h3 id="settings-review-title" className="font-bold">설정 적용 전 확인</h3>
    <p className="mt-1 text-sm">적용하면 현재 모의 자산과 체결 {fills}건이 초기화됩니다. 필요한 보고서를 먼저 보관하세요.</p>
    <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm">
      <thead><tr><th>항목</th><th>현재</th><th>적용 예정</th></tr></thead>
      <tbody><tr><td>매매전략</td><td>{strategyName(current.strategy)}</td><td>{strategyName(proposed.strategy)}</td></tr>
      {fields.map(([key, label]) => <tr key={key} className={current[key] !== proposed[key] ? 'font-bold' : ''}>
        <td className="py-1">{label}</td><td>{current[key]}</td><td>{proposed[key]}</td>
      </tr>)}</tbody>
    </table></div>
    <div className="mt-3 flex flex-wrap gap-2">
      <button type="button" disabled={!fills} onClick={onExport} className="rounded-full border border-line px-4 py-2 text-sm font-bold disabled:opacity-50">CSV 보관</button>
      <button type="button" onClick={onCancel} className="rounded-full border border-line px-4 py-2 text-sm font-bold">취소</button>
      <button type="button" disabled={disabled} onClick={onConfirm}
        className="rounded-full bg-rose-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50">확인 후 적용 및 초기화</button>
    </div>
  </section>
}
