import type { BacktestSummary } from './backtestCsv'

type MetricsWindow = { strategyReturn: number; strategyDrawdown: number; holdReturn: number; trades: number }
export type BacktestResult = { overall: MetricsWindow } | { folds: { validation: MetricsWindow }[] }

export function resultMetrics(result: BacktestResult): BacktestSummary['metrics'] {
  if ('overall' in result) {
    const w = result.overall
    return { return: w.strategyReturn, drawdown: w.strategyDrawdown, hold: w.holdReturn, trades: w.trades }
  }
  const windows = result.folds.map(f => f.validation)
  if (!windows.length) throw new Error('No validation windows')
  return {
    return: windows.reduce((n, w) => n + w.strategyReturn, 0) / windows.length,
    drawdown: Math.max(...windows.map(w => w.strategyDrawdown)),
    hold: windows.reduce((n, w) => n + w.holdReturn, 0) / windows.length,
    trades: windows.reduce((n, w) => n + w.trades, 0)
  }
}

export function metricDifferences(original: BacktestResult, repeated: BacktestResult) {
  const a = resultMetrics(original), b = resultMetrics(repeated)
  return { return: b.return - a.return, drawdown: b.drawdown - a.drawdown,
    hold: b.hold - a.hold, trades: b.trades - a.trades }
}
