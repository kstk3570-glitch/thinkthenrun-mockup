import { useSyncExternalStore } from 'react'

/** 고른 직업과 성격유형 점수. 화면을 오가는 동안만 기억하고 저장하거나 보내지 않습니다. */
type Picks = { jobs: string[]; mine: number[] | null; quiz: Quiz | null }
/** 고른 유형과 질문 답. base는 문장 18개로 얻은 점수입니다. */
export type Quiz = { type: number; answers: (number | null)[]; base: number[] | null }

export const MAX_JOBS = 3
let state: Picks = { jobs: [], mine: null, quiz: null }
const listeners = new Set<() => void>()

const set = (next: Partial<Picks>) => {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

export const toggleJob = (id: string) => {
  if (state.jobs.includes(id)) set({ jobs: state.jobs.filter((item) => item !== id) })
  else if (state.jobs.length < MAX_JOBS) set({ jobs: [...state.jobs, id] })
}
/** 문장 18개의 점수. 유형 질문은 접습니다. */
export const setMine = (mine: number[] | null) => set({ mine, quiz: null })
export const setQuiz = (quiz: Quiz, mine: number[] | null) => set({ quiz, mine })

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const usePicks = () => useSyncExternalStore(subscribe, () => state)
