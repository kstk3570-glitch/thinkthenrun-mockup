import { useSyncExternalStore } from 'react'

/** 고른 직업과 성격유형 점수. 화면을 오가는 동안만 기억하고 저장하거나 보내지 않습니다. */
type Picks = { jobs: string[]; mine: number[] | null }

export const MAX_JOBS = 3
let state: Picks = { jobs: [], mine: null }
const listeners = new Set<() => void>()

const set = (next: Partial<Picks>) => {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

export const toggleJob = (id: string) => {
  if (state.jobs.includes(id)) set({ jobs: state.jobs.filter((item) => item !== id) })
  else if (state.jobs.length < MAX_JOBS) set({ jobs: [...state.jobs, id] })
}
export const setMine = (mine: number[] | null) => set({ mine })

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const usePicks = () => useSyncExternalStore(subscribe, () => state)
