import { useEffect, useState } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'

/** 재생 상태. 움직임 줄이기 설정이 켜져 있으면 멈춘 채로 시작합니다. */
export function usePlaying() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [playing, setPlaying] = useState(!reduced)

  useEffect(() => setPlaying(!reduced), [reduced])

  return [playing, setPlaying] as const
}
