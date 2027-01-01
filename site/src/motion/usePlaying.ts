import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** 재생 상태. 움직임 줄이기 설정이 켜져 있으면 멈춘 채로 시작합니다. */
export function usePlaying() {
  const [playing, setPlaying] = useState(() => !window.matchMedia(QUERY).matches)

  useEffect(() => {
    const query = window.matchMedia(QUERY)
    const onChange = () => setPlaying(!query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return [playing, setPlaying] as const
}
