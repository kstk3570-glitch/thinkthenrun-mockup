const HREF = 'https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;600;700;800;900&display=swap'

let pending: Promise<void> | undefined

/** 제목 글꼴. 여러 곳에서 불러도 한 번만 받습니다. */
export function loadDisplayFont(): Promise<void> {
  pending ??= new Promise((resolve) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = HREF
    link.onload = link.onerror = () => resolve()
    document.head.appendChild(link)
  })
  return pending
}
