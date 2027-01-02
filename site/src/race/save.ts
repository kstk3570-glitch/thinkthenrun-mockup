import { CARS, carOf } from './cars'

/** 조개, 산 차, 기록. 이 브라우저에만 남는다. */
export type Save = { shells: number; owned: string[]; car: string; colors: Record<string, string>; best: Record<string, number>; gates: Record<number, number> }
const KEEP = 'neoul-race'
export const fresh = (): Save => ({ shells: 0, owned: ['pebble'], car: 'pebble', colors: {}, best: {}, gates: {} })

const numbers = (v: unknown) => Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter(([, n]) => typeof n === 'number' && Number.isFinite(n) && n > 0)) as Record<string, number>

export function readSave(): Save {
  const base = fresh()
  try {
    const v = JSON.parse(localStorage.getItem(KEEP) ?? '{}')
    const owned = ['pebble', ...(Array.isArray(v.owned) ? v.owned : [])].filter((id, i, a) => a.indexOf(id) === i && CARS.some((c) => c.id === id))
    const colors = Object.fromEntries(Object.entries(v.colors && typeof v.colors === 'object' ? v.colors : {}).filter(([, c]) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c))) as Record<string, string>
    return { shells: Math.max(0, Math.floor(Number(v.shells) || 0)), owned, car: owned.includes(v.car) ? v.car : 'pebble', colors, best: numbers(v.best), gates: numbers(v.gates) }
  } catch {
    return base
  }
}
export function writeSave(save: Save) {
  try {
    localStorage.setItem(KEEP, JSON.stringify(save))
  } catch {
    // 저장을 막은 화면에서는 이번에만 기억합니다.
  }
}
export const colorOf = (save: Save, id: string) => save.colors[id] ?? carOf(id).color
