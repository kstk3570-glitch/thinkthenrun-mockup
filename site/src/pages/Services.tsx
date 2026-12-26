import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import {
  ORGANIZATION_ID,
  SITE_URL,
  organization,
  webPage,
  website
} from '../lib/structured-data'

const services = [
  {
    title: '한줄모임초대',
    desc: '한 줄만 적으면 AI가 초대장을 완성하는 모임/초대 서비스. E2EE 암호화, AI 원클릭/감성/정성 초대, 초대·카드 모아보기. 현재 운영 중.',
    tag: '서비스',
    status: '운영 중',
    cta: { href: 'https://thinkthenrun.com', label: '한줄모임 서비스 열기' }
  },
  {
    title: '코인 자동매매',
    desc: 'Binance 기반 자동매매 시스템을 준비하고 있습니다. 아직 개발 전입니다.',
    tag: '개발 예정',
    status: '개발 전'
  },
  {
    title: 'AI 가이드',
    desc: '인사이트의 AI 가이드에서 분류체계 1(AI 도구/가이드)과 분류체계 2(AI 활용/인사이트)로 정리한 도구 가이드와 비교표, 가격/추천 정보를 제공합니다.',
    tag: '콘텐츠',
    status: '인사이트 제공',
    cta: { href: '/insights/tools', label: '도구 가이드 보기' }
  },
  {
    title: '3D 인터랙션 웹',
    desc: 'Three.js 기반 3D 가이드와 인터랙션 웹 경험. 현재 3D 데모에서 검증하고 있습니다.',
    tag: '데모',
    status: '데모 운영'
  }
]

export default function Services() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="서비스 | ThinkThenRun"
        description="한 줄 입력으로 초대장을 만드는 한줄모임초대, AI 도구 가이드, 3D 인터랙션 웹을 소개하고 준비합니다."
        image="/og/services.png"
        imageAlt="ThinkThenRun 서비스"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage(
              '/services',
              '서비스 | ThinkThenRun',
              '한줄모임초대, AI 도구 가이드, 3D 인터랙션 웹을 소개하고 준비하는 개인 홈페이지의 서비스 목록입니다.'
            ),
            organization,
            {
              '@type': 'Service',
              '@id': `${SITE_URL}/services#service-invite`,
              name: '한줄모임초대',
              url: 'https://thinkthenrun.com',
              provider: { '@id': ORGANIZATION_ID },
              serviceType: '모임/초대 서비스',
              description:
                '한 줄만 적으면 AI가 초대장을 완성하는 모임/초대 서비스. E2EE 암호화, AI 원클릭/감성/정성 초대, 초대·카드 모아보기.'
            },
            {
              '@type': 'CreativeWork',
              '@id': `${SITE_URL}/mannequin.html#work`,
              name: '3D 인터랙션 웹',
              url: `${SITE_URL}/mannequin.html`,
              creator: { '@id': ORGANIZATION_ID },
              description:
                'Three.js 기반 얼굴·목·팔·손 연결 3D 가이드와 인터랙션 웹 데모.'
            }
          ]
        }}
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Services</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">서비스</h1>
      <p className="mt-2 max-w-2xl text-muted">
        지금 만들고 있는 것과 앞으로 열 서비스를 정리합니다. 각 서비스는 실제 사용 흐름 기준으로 설명합니다.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="rounded-2xl border border-line bg-white/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-rose-700">{s.tag}</span>
              <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
                {s.status}
              </span>
            </div>
            <h2 className="mt-2 text-lg font-extrabold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            {s.cta &&
              (s.cta.href.startsWith('/') ? (
                <Link
                  to={s.cta.href}
                  className="mt-4 inline-flex items-center gap-1 rounded-full border border-ink/20 bg-white/80 px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
                >
                  {s.cta.label} <span aria-hidden>→</span>
                </Link>
              ) : (
                <a
                  href={s.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 rounded-full border border-ink/20 bg-white/80 px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
                >
                  {s.cta.label} <span aria-hidden>→</span>
                </a>
              ))}
          </div>
        ))}
      </div>
    </main>
  )
}
