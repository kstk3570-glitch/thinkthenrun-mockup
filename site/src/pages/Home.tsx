import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import MannequinErrorBoundary from '../components/MannequinErrorBoundary'
const Mannequin = lazy(() => import('../components/Mannequin'))
import ContactForm from '../components/ContactForm'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { organization, webPage, website } from '../lib/structured-data'

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0)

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