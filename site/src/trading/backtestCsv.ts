import type { Settings } from './engine'

export type BacktestSummary = {
  id: string; created: number; mode: 'history' | 'walk-forward'; symbol: string; start: number; end: number
  settings: Settings; costs: { fee: number; slippage: number }
  metrics: { return: number; drawdown: number; hold: number; trades: number }
}

export function backtestComparisonCsv(runs: BacktestSummary[]): string {
  const quote = (v: string | number) => '"' + String(v).replace(/"/g, '""') + '"'
  const rows: (string | number)[][] = [[
    'run_id', 'saved_utc', 'mode', 'symbol', 'start_utc', 'end_exclusive_utc',
    'initial_usdt', 'allocation_pct', 'fast_bars', 'slow_bars', 'fee_rate', 'slippage_rate',
    'metric_basis', 'strategy_return_pct', 'drawdown_pct', 'hold_return_pct', 'trades', 'strategy'
  ]]
  for (const r of runs) rows.push([
    r.id, new Date(r.created).toISOString(), r.mode, r.symbol, new Date(r.start).toISOString(),
    new Date(r.end).toISOString(), r.settings.initial, r.settings.allocation, r.settings.fast, r.settings.slow,
    r.costs.fee, r.costs.slippage, r.mode === 'history' ? 'overall' : 'fold_mean_return_max_drawdown_sum_trades',
    r.metrics.return, r.metrics.drawdown, r.metrics.hold, r.metrics.trades, r.settings.strategy ?? 'sma'
  ])
  return rows.map(row => row.map(quote).join(',')).join('\r\n') + '\r\n'
}

export function downloadBacktestComparison(runs: BacktestSummary[]) {
  const url = URL.createObjectURL(new Blob([backtestComparisonCsv(runs)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'backtest-comparison-' + new Date().toISOString().slice(0, 10) + '.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
