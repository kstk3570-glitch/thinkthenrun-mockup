const HREF = 'https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;600;700;800;900&display=swap'

let pending: Promise<void> | undefined

/** 첫 페이지 전용 글꼴입니다. 다른 페이지에서 받지 않도록 필요할 때만 불러옵니다. */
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
