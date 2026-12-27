import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import MannequinErrorBoundary from '../components/MannequinErrorBoundary'
const Mannequin = lazy(() => import('../components/Mannequin'))
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { organization, webPage, website } from '../lib/structured-data'

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0)

  return (
    <main id="main" tabIndex={-1} className="bg-gradient-to-br from-slate-50 via-white to-slate-50">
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
      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="relative">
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
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          인사 → 안내 → 설명 → 강조 단계를 안내합니다. 카드 선택 시 3D 하단 카드 레일도 함께 전환되며,
          드래그/휠/핀치로 카메라를 조작할 수 있습니다.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Services</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">서비스</h2>
          </div>
          <Link to="/services" className="inline-flex min-h-6 items-center text-sm font-bold text-ink hover:underline">
            모두 보기 →
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link to="/services" className="rounded-2xl border-2 border-rose-200 p-5 transition-all duration-300 hover:scale-105 hover:border-rose-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(255, 228, 230)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-rose-700">서비스</span>
              <span className="rounded-full border border-rose-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                운영 중
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">한줄모임초대</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              한 줄만 적으면 AI가 초대장을 완성하는 모임/초대 서비스.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-700">
              서비스 열기 <span aria-hidden>→</span>
            </span>
          </Link>
          <Link to="/services/coin-trading" className="rounded-2xl border-2 border-rose-200 p-5 transition-all duration-300 hover:scale-105 hover:border-rose-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(255, 228, 230)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-rose-700">실험실</span>
              <span className="rounded-full border border-rose-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                모의매매
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">코인 자동매매</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Binance 현물 시세로 이동평균 전략을 검증하는 모의매매 실험실.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-700">
              실험실 열기 <span aria-hidden>→</span>
            </span>
          </Link>
          <a href="#main" className="rounded-2xl border-2 border-rose-200 p-5 transition-all duration-300 hover:scale-105 hover:border-rose-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(255, 228, 230)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(255, 241, 242), rgb(252, 231, 243))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-rose-700">데모</span>
              <span className="rounded-full border border-rose-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                데모 운영
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">3D 인터랙션 웹</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Three.js 기반 3D 가이드와 인터랙션 웹 경험.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-700">
              3D 보기 <span aria-hidden>→</span>
            </span>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Tools</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">AI 도구/가이드</h2>
          </div>
          <Link to="/ai-guide" className="inline-flex min-h-6 items-center text-sm font-bold text-ink hover:underline">
            모두 보기 →
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link to="/ai-guide" className="rounded-2xl border-2 border-sky-200 p-5 transition-all duration-300 hover:scale-105 hover:border-sky-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(224, 242, 254)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-sky-700">도구</span>
              <span className="rounded-full border border-sky-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                💻
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">코딩/IDE</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Cursor, Claude Code, Codex 등 AI 코딩 도구 비교 및 가이드.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700">
              도구 보기 <span aria-hidden>→</span>
            </span>
          </Link>
          <Link to="/ai-guide" className="rounded-2xl border-2 border-sky-200 p-5 transition-all duration-300 hover:scale-105 hover:border-sky-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(224, 242, 254)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-sky-700">도구</span>
              <span className="rounded-full border border-sky-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                🤖
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">에이전트</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Hermes, MCP, 자동화 도구 등 AI 에이전트 활용 가이드.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700">
              도구 보기 <span aria-hidden>→</span>
            </span>
          </Link>
          <Link to="/ai-guide" className="rounded-2xl border-2 border-sky-200 p-5 transition-all duration-300 hover:scale-105 hover:border-sky-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(224, 242, 254)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(240, 249, 255), rgb(239, 246, 255))'}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-sky-700">도구</span>
              <span className="rounded-full border border-sky-200 bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                🎨
              </span>
            </div>
            <h3 className="mt-2 text-lg font-extrabold">디자인/이미지</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Midjourney, DALL-E, ComfyUI 등 AI 이미지 생성 도구 비교.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700">
              도구 보기 <span aria-hidden>→</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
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
            <Link key={p.slug} to={`/insights/${p.slug}`} className="rounded-2xl border-2 border-amber-200 p-5 transition-all duration-300 hover:scale-105 hover:border-amber-500 hover:shadow-xl" style={{ background: 'linear-gradient(to bottom right, rgb(255, 251, 235), rgb(254, 252, 232))' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgb(254, 243, 199)'} onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(to bottom right, rgb(255, 251, 235), rgb(254, 252, 232))'}>
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-amber-700">
                <span>{p.tags.join(' · ')}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <p className="mt-4 text-xs font-bold text-amber-700">읽기 →</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}