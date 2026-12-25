import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

const nav = [
  { label: '소개', to: '/' },
  { label: '서비스', to: '/services' },
  { label: '인사이트', to: '/insights' },
  { label: '연락처', to: '/#contact' }
]

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex items-center gap-2 text-base font-extrabold tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-br from-rose to-sky" />
            ThinkThenRun
          </Link>
          <nav className="flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="mt-16 border-t border-line bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ThinkThenRun. Think. Create. Run.</p>
          <div className="flex gap-4">
            <a className="hover:text-ink" href="mailto:hello@thinkthenrun.com">Email</a>
            <a className="hover:text-ink" href="https://github.com/kstk3570-glitch" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
