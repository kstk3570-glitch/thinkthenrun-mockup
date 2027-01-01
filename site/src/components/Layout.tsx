import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import type { ReactNode } from 'react'

const nav = [
  { label: '소개', to: '/' },
  { label: '서비스', to: '/services' },
  { label: 'Tools', to: '/ai-guide' },
  { label: '인사이트', to: '/insights' },
]

// 첫 페이지에서는 "소개"가 자기 자신이므로 모션 구역으로, 문의는 페이지 끝으로 보냅니다.
const homeNav = [{ label: '모션', to: '#work' }, ...nav.slice(1), { label: '문의', to: '#contact' }]

type NavLinkProps = { to: string; className: string; current: boolean; onClick?: () => void; children: ReactNode }

// 라우터 Link는 같은 페이지 안의 #위치로 스크롤하지 않아 일반 링크를 씁니다.
function NavLink({ to, current, ...rest }: NavLinkProps) {
  if (to.startsWith('#')) return <a href={to} {...rest} />
  return <Link to={to} aria-current={current ? 'page' : undefined} {...rest} />
}

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  const home = pathname === '/'
  const items = home ? homeNav : nav
  const navTone = home
    ? 'text-white hover:bg-white/15'
    : 'text-muted hover:bg-white hover:text-ink'

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/'
    if (to === '/services') return pathname === '/services'
    if (to === '/ai-guide') return pathname === '/ai-guide' || pathname === '/tools'
    if (to === '/insights') return pathname.startsWith('/insights')
    return false
  }

  // 긴 첫 페이지 아래쪽에서 다른 페이지로 가도 맨 위부터 보이게 합니다. 뒤로가기는 그대로 둡니다.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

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
      <header
        className={`sticky top-0 z-40 ${
          home ? 'bg-night text-white' : 'border-b border-line bg-white/75 backdrop-blur-xl'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 py-3 ${
            home ? 'max-w-[1360px] px-[clamp(20px,4vw,56px)]' : 'max-w-6xl px-5'
          }`}
        >
          <Link to="/" className="flex items-center gap-2 text-base font-extrabold tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-br from-rose to-sky" />
            ThinkThenRun
          </Link>

          <div className="flex items-center gap-2">
            <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  current={isActive(item.to)}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${navTone}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition md:hidden ${navTone} ${
                home ? 'border-white/50' : 'border-line'
              }`}
            >
              {open ? '닫기' : '메뉴'}
            </button>
          </div>
        </div>

        {open && (
          <nav
            aria-label="모바일 메뉴"
            id="mobile-nav"
            className={`border-t px-5 py-2 md:hidden ${home ? 'border-white/20 bg-night' : 'border-line bg-white/95'}`}
          >
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                current={isActive(item.to)}
                className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  home ? 'text-white hover:bg-white/15' : 'text-muted hover:bg-rose-50 hover:text-ink'
                }`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      {children}

      {home ? (
        <footer id="contact" className="scroll-mt-14 bg-night font-display text-white">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-[clamp(36px,4vw,56px)] px-[clamp(20px,4vw,56px)] py-[clamp(64px,8vw,120px)]">
            <h2 className="break-keep text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
              같이 만들 것이 있다면
            </h2>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="mailto:hello@thinkthenrun.com"
                className="inline-flex min-h-[52px] items-center bg-white px-[26px] text-[17px] font-bold text-night hover:text-magenta-deep"
              >
                hello@thinkthenrun.com
              </a>
              <a
                href="https://github.com/kstk3570-glitch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]"
              >
                GitHub
              </a>
            </div>
            <p className="text-sm text-[#D5D8E2]">© {new Date().getFullYear()} ThinkThenRun. Think. Create. Run.</p>
          </div>
        </footer>
      ) : (
        <footer className="mt-16 border-t border-line bg-white/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} ThinkThenRun. Think. Create. Run.</p>
            <div className="flex gap-4">
              <a className="inline-flex min-h-6 items-center hover:text-ink" href="mailto:hello@thinkthenrun.com">Email</a>
              <a className="inline-flex min-h-6 items-center hover:text-ink" href="https://github.com/kstk3570-glitch" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  )
}
