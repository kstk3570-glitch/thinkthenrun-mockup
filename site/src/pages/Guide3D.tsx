import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import MannequinErrorBoundary from '../components/MannequinErrorBoundary'
import PageMeta from '../components/PageMeta'
import { organization, webPage, website } from '../lib/structured-data'

const Mannequin = lazy(() => import('../components/Mannequin'))

const TITLE = '3D 인터랙션 웹 | ThinkThenRun'
const DESCRIPTION = 'Three.js로 만든 3D 안내 캐릭터입니다. 인사, 안내, 설명, 강조 순서로 움직입니다.'

export default function Guide3D() {
  const [stepIndex, setStepIndex] = useState(0)

  return (
    <main id="main" tabIndex={-1}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/mannequin.png"
        imageAlt="ThinkThenRun 3D 가이드"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [website, webPage('/services/3d-guide', TITLE, DESCRIPTION), organization]
        }}
      />
      <div className="mx-auto max-w-6xl px-5 pb-5 pt-12">
        <Link to="/services" className="inline-flex min-h-6 items-center text-sm font-bold text-muted hover:text-ink">
          ← 서비스
        </Link>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">3D 인터랙션 웹</h1>
        <p className="mt-2 max-w-2xl text-muted">{DESCRIPTION}</p>
      </div>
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
    </main>
  )
}
