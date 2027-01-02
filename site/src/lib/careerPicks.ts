import { useSyncExternalStore } from 'react'

/** 고른 직업, 유형, 답. 화면을 오가는 동안만 기억하고 저장하거나 보내지 않습니다. */
type Picks = { jobs: string[]; mine: number[] | null; quiz: Quiz | null }
/** 고른 16유형과 질문 답 */
export type Quiz = { code: string; answers: (number | null)[] }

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
/** mine은 질문에 다 답했을 때의 직업 흥미 점수입니다. */
export const setQuiz = (quiz: Quiz | null, mine: number[] | null = null) => set({ quiz, mine })

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const usePicks = () => useSyncExternalStore(subscribe, () => state, () => state)
