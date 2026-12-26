import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CardRail from '../components/CardRail'
import MannequinErrorBoundary from '../components/MannequinErrorBoundary'
const Mannequin = lazy(() => import('../components/Mannequin'))
import ContactForm from '../components/ContactForm'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { organization, webPage, website } from '../lib/structured-data'

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0)
  const mannequinRef = useRef<HTMLDivElement>(null)
  const [mannequinReady, setMannequinReady] = useState(false)

  useEffect(() => {
    const node = mannequinRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      setMannequinReady(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMannequinReady(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <main id="main" tabIndex={-1}>
      <PageMeta
        title="ThinkThenRun | AI로 만들고 운영하는 개발자"
        description="AI 도구, 한줄모임초대, 3D 인터랙션 웹을 만들고 기록합니다."
        image="/og/home.png"
        imageAlt="ThinkThenRun 홈페이지"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage(
              '/',
              'ThinkThenRun | AI로 만들고 운영하는 개발자',
              'AI 도구, 한줄모임초대, 3D 인터랙션 웹을 만들고 기록하는 개인 홈페이지입니다.'
            ),
            organization
          ]
        }}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-rose/30 to-sky/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-semibold text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-rose to-sky" />
            AI로 만들고 운영하는 개발자
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl">
            Think. Create.{' '}
            <span className="bg-gradient-to-r from-rose via-fuchsia-500 to-sky bg-clip-text text-transparent">
              Run.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            AI 기술로 실용적인 서비스를 만들고, 3D 인터랙션과 자동화로 직접 운영합니다.
            한줄모임초대부터 AI 도구 리뷰까지, 만들면서 배운 것을 기록합니다.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-lg shadow-ink/10 transition hover:bg-ink/85"
            >
              서비스 보기 <span aria-hidden>→</span>
            </Link>
            <a
              href="https://thinkthenrun.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/80 px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              한줄모임 서비스 열기 <span aria-hidden>→</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}mannequin.html`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              3D 가이드 체험
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="grid gap-4 rounded-3xl border border-line bg-white/70 p-6 sm:grid-cols-[auto,1fr] sm:p-8">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-rose via-fuchsia-500 to-sky text-xl font-black text-white">
            TR
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">About</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">AI로 만들고 직접 운영하는 개발자</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              AI 도구를 실제 서비스/자동화까지 연결해 보고, 그 과정을 기록합니다.
              한줄모임초대, 3D 인터랙션 웹, AI 도구 가이드를 만들며 배운 것을 공유합니다.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Python', 'FastAPI', 'CCXT', 'Three.js', 'React', 'TypeScript', 'AI 에이전트'].map((skill) => (
                <span key={skill} className="rounded-full border border-line bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-muted">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CardRail active={stepIndex} onActive={setStepIndex} />

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">3D Guide</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">얼굴·목·팔·손이 연결된 3D 가이드</h2>
          </div>
          <a
            href={`${import.meta.env.BASE_URL}mannequin.html`}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-white sm:inline-flex"
          >
            새 창에서 열기 <span aria-hidden>→</span>
          </a>
        </div>
        <div ref={mannequinRef}>
          {mannequinReady ? (
            <Suspense
              fallback={
            <div
              className="grid place-items-center rounded-3xl border border-line bg-white/60 text-sm text-muted"
              style={{ height: 'clamp(420px, 72vh, 680px)' }}
            >
              3D 가이드를 불러오는 중…
            </div>
          }
        >
          <MannequinErrorBoundary
            fallback={
              <div
                className="grid place-items-center rounded-3xl border border-line bg-white/70 p-6 text-center text-sm text-muted"
                style={{ height: 'clamp(420px, 72vh, 680px)' }}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">3D Guide</p>
                  <p className="mt-3 font-bold text-ink">이 브라우저에서는 3D 뷰어를 표시할 수 없습니다.</p>
                  <p className="mt-2 leading-relaxed">
                    인사 → 안내 → 설명 → 강조 단계를 순서대로 확인하세요.
                  </p>
                  <a
                    href={`${import.meta.env.BASE_URL}mannequin.html`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-ink"
                  >
                    3D 가이드 열기
                  </a>
                </div>
              </div>
            }
          >
              <Mannequin stepIndex={stepIndex} onStepChange={setStepIndex} />
            </MannequinErrorBoundary>
            </Suspense>
          ) : (
            <div
              className="grid place-items-center rounded-3xl border border-line bg-white/60 p-6 text-center text-sm text-muted"
              style={{ height: 'clamp(420px, 72vh, 680px)' }}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">3D Guide</p>
                <p className="mt-3 font-bold text-ink">3D 가이드</p>
                <p className="mt-2 leading-relaxed">이 영역에 접근하면 3D 뷰어를 자동으로 불러옵니다.</p>
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          인사 → 안내 → 설명 → 강조 단계를 안내합니다. 카드를 바꾸면 3D 단계도 함께 전환되며,
          드래그/휠/핀치로 카메라를 조작할 수 있습니다.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">최근 기록</h2>
          </div>
          <Link to="/insights" className="inline-flex min-h-6 items-center text-sm font-bold text-ink hover:underline">
            모두 보기 →
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} to={`/insights/${p.slug}`} className="rounded-2xl border border-line bg-white/70 p-4 transition hover:bg-white">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-muted">
                <span>{p.tags.join(' · ')}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="mt-1 font-extrabold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.summary}</p>
              <p className="mt-3 text-xs font-bold text-ink">읽기 →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl bg-ink px-6 py-8 text-white sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Contact</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">함께 만들어가요</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
            프로젝트 제안, 협업, 한줄모임 서비스 관련 질문까지 언제든 환영합니다.
          </p>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
