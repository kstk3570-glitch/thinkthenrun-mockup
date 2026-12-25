import { useState } from 'react'
import { Link } from 'react-router-dom'
import CardRail from '../components/CardRail'
import Mannequin from '../components/Mannequin'

const preview = [
  { title: 'Binance 봇 개발기', desc: '테스트넷에서 시작하는 자동매매 설계', tag: '개발 경험' },
  { title: 'Claude Code 완전 가이드', desc: '설치부터 워크플로까지', tag: '도구 가이드' },
  { title: 'AI 에이전트 트렌드', desc: '2025 에이전틱 흐름 정리', tag: '트렌드' }
]

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0)

  return (
    <main>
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
            코인 자동매매부터 AI 도구 리뷰까지, 만들면서 배운 것을 기록합니다.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-lg shadow-ink/10 transition hover:bg-ink/85"
            >
              서비스 보기 <span aria-hidden>→</span>
            </Link>
            <a
              href="/mannequin.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              3D 가이드 체험
            </a>
          </div>
        </div>
      </section>

      <CardRail active={stepIndex} onActive={setStepIndex} />

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">3D Guide</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">얼굴·목·팔·손이 연결된 3D 가이드</h2>
          </div>
          <a
            href="/mannequin.html"
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-white sm:inline-flex"
          >
            새 창에서 열기 <span aria-hidden>→</span>
          </a>
        </div>
        <Mannequin stepIndex={stepIndex} onStepChange={setStepIndex} />
        <p className="mt-3 text-xs leading-relaxed text-muted">
          인사 → 안내 → 설명 → 강조 단계를 안내합니다. 카드를 바꾸면 3D 단계도 함께 전환되며,
          드래그/휠/핀치로 카메라를 조작할 수 있습니다.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">Insights</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">최근 기록</h2>
          </div>
          <Link to="/insights" className="text-sm font-bold text-ink hover:underline">
            모두 보기 →
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {preview.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line bg-white/70 p-4">
              <span className="text-[11px] font-bold text-rose">{p.tag}</span>
              <h3 className="mt-1 font-extrabold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.desc}</p>
              <p className="mt-3 text-xs font-semibold text-muted">준비 중</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl bg-ink px-6 py-8 text-white sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Contact</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">함께 만들어가요</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
            프로젝트 제안, 협업, 자동매매 관련 질문까지 언제든 환영합니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="mailto:hello@thinkthenrun.com"
              className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink"
            >
              이메일 보내기
            </a>
            <Link
              to="/insights"
              className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold hover:bg-white/10"
            >
              인사이트 보기
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
