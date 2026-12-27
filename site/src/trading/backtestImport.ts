import type { Settings } from './engine'
import type { BacktestResult } from './backtestComparison'

export type ImportedReport = {
  id: string; parent_id?: string; version: number; created: number; mode: 'history' | 'walk-forward'
  symbol: string; start: number; end: number; settings: Settings
  costs: { fee: number; slippage: number }; result: BacktestResult
}
export const maxReportBytes = 2 * 1024 * 1024
const object = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const timestamp = (v: unknown): v is number => finite(v) && Number.isFinite(new Date(v).getTime())
const windowValid = (v: unknown) => object(v) && [v.strategyReturn, v.strategyDrawdown, v.holdReturn, v.trades].every(finite)

export function parseBacktestReport(text: string): ImportedReport {
  const r: unknown = JSON.parse(text)
  if (!object(r) || r.version !== 1 || typeof r.id !== 'string' || !r.id ||
    (r.parent_id !== undefined && typeof r.parent_id !== 'string') ||
    (r.mode !== 'history' && r.mode !== 'walk-forward') || typeof r.symbol !== 'string' ||
    !timestamp(r.created) || !timestamp(r.start) || !timestamp(r.end) || r.end <= r.start ||
    !object(r.settings) || ![r.settings.initial, r.settings.allocation, r.settings.fast, r.settings.slow].every(finite) ||
    (r.settings.strategy !== undefined && !['sma','ema','rsi','channel','momentum'].includes(String(r.settings.strategy))) ||
    !object(r.costs) || !finite(r.costs.fee) || !finite(r.costs.slippage) || !object(r.result)) {
    throw new Error('Unsupported report format')
  }
  if (r.mode === 'history' ? !windowValid(r.result.overall) :
    'overall' in r.result || !Array.isArray(r.result.folds) || !r.result.folds.length || r.result.folds.length > 1000 ||
      !r.result.folds.every(f => object(f) && windowValid(f.validation))) {
    throw new Error('Invalid result')
  }
  return r as unknown as ImportedReport
}

export function sameReportConditions(a: ImportedReport, b: ImportedReport): boolean {
  return a.mode === b.mode && a.symbol === b.symbol && a.start === b.start && a.end === b.end
    && a.settings.initial === b.settings.initial && a.settings.allocation === b.settings.allocation
    && a.settings.fast === b.settings.fast && a.settings.slow === b.settings.slow
    && (a.settings.strategy ?? 'sma') === (b.settings.strategy ?? 'sma')
    && a.costs.fee === b.costs.fee && a.costs.slippage === b.costs.slippage
}
