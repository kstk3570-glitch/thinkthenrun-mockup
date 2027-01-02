import { useCallback, useSyncExternalStore } from 'react'

/** 미디어 조건이 맞는지 알려 줍니다. 미리 만든 HTML에는 화면이 없으므로 false로 담깁니다. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query]
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}
