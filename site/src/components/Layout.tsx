import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

const nav = [
  { label: '소개', to: '/' },
  { label: '서비스', to: '/services' },
  { label: 'Tools', to: '/ai-guide' },
  { label: '인사이트', to: '/insights' },
]

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/'
    if (to === '/services') return pathname === '/services'
    if (to === '/ai-guide') return pathname === '/ai-guide' || pathname === '/tools'
    if (to === '/insights') return pathname.startsWith('/insights')
    return false
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        본문으로 건너뛰기
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex items-center gap-2 text-base font-extrabold tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-br from-rose to-sky" />
            ThinkThenRun
          </Link>

          <div className="flex items-center gap-2">
            <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink md:hidden"
            >
              {open ? '닫기' : '메뉴'}
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label="모바일 메뉴" id="mobile-nav" className="border-t border-line bg-white/95 px-5 py-2 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-rose-50 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {children}

      <footer className="mt-16 border-t border-line bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ThinkThenRun. Think. Create. Run.</p>
          <div className="flex gap-4">
            <a className="inline-flex min-h-6 items-center hover:text-ink" href="mailto:hello@thinkthenrun.com">Email</a>
            <a className="inline-flex min-h-6 items-center hover:text-ink" href="https://github.com/kstk3570-glitch" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
