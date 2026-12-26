import { Link } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'
import type { Post } from '../content/generated'

type Category = {
  id: string
  icon: string
  title: string
  desc: string
  slugs: string[]
}

const GROUPS: { label: string; emoji: string; categories: Category[] }[] = [
  {
    label: '콘텐츠 제작',
    emoji: '📝',
    categories: [
      {
        id: 'writing',
        icon: '✍️',
        title: '텍스트/글쓰기 도구',
        desc: 'ChatGPT vs Claude vs Gemini 등 글쓰기·요약·번역 도구 비교',
        slugs: ['ai-text-writing-tools']
      },
      {
        id: 'image',
        icon: '🖼️',
        title: '이미지 생성 도구',
        desc: 'Midjourney vs DALL-E 3 vs Stable Diffusion 등 이미지 생성 비교',
        slugs: ['ai-image-generation-tools', 'tutorial-midjourney-prompts']
      },
      {
        id: 'video',
        icon: '🎬',
        title: '비디오 생성 도구',
        desc: 'Sora vs Runway vs Pika 등 비디오 생성 비교',
        slugs: ['ai-video-generation-tools']
      },
      {
        id: 'voice',
        icon: '🎙️',
        title: '오디오/음성 도구',
        desc: 'ElevenLabs vs Play.ht vs Murf.ai 등 음성 합성 비교',
        slugs: ['ai-voice-synthesis-tools']
      }
    ]
  },
  {
    label: '개발',
    emoji: '💻',
    categories: [
      {
        id: 'coding',
        icon: '💻',
        title: '코딩 보조 도구',
        desc: 'Cursor 등 코딩 보조/IDE 도구 가이드',
        slugs: ['tutorial-cursor-ide']
      },
      {
        id: 'agent',
        icon: '🤖',
        title: 'AI 에이전트 & 오케스트레이션',
        desc: 'LangChain vs CrewAI vs AutoGen 등 에이전트 오케스트레이션 비교',
        slugs: ['ai-agent-orchestration-tools', 'tutorial-hermes-agent-skills']
      },
      {
        id: 'llm',
        icon: '🧠',
        title: 'AI 모델 (LLM)',
        desc: 'Ollama로 로컬 LLM 실행 등 언어 모델/실행 가이드',
        slugs: ['tutorial-ollama-local-llm']
      },
      {
        id: 'multimodal',
        icon: '🌐',
        title: 'AI 모델 (이미지/음성)',
        desc: '이미지·음성 모델 활용/워크플로 가이드',
        slugs: ['tutorial-comfyui-workflow']
      },
      {
        id: 'infra',
        icon: '⚙️',
        title: 'AI 인프라 & 배포',
        desc: 'Hugging Face vs Vercel AI SDK vs Fly.io 등 인프라/배포',
        slugs: ['ai-infra-deployment-tools']
      }
    ]
  },
  {
    label: '디자인 & 그래픽',
    emoji: '🎨',
    categories: [
      {
        id: 'design',
        icon: '🎨',
        title: '디자인/프레젠테이션 도구',
        desc: 'Figma AI vs Canva Magic vs Gamma 등 디자인/프레젠테이션 비교',
        slugs: ['ai-design-tools-comparison']
      },
      {
        id: 'graphics',
        icon: '🧩',
        title: 'AI 그래픽 & 3D',
        desc: 'Midjourney vs DALL-E 3 vs ComfyUI 등 그래픽/3D 비교, Three.js/R3F 시작 가이드',
        slugs: ['ai-graphics-3d-tools', 'tutorial-threejs-r3f-guide']
      }
    ]
  },
  {
    label: '자동화 & 생산성',
    emoji: '⚙️',
    categories: [
      {
        id: 'productivity',
        icon: '📈',
        title: '생산성/자동화 도구',
        desc: 'Zapier vs Make vs n8n 등 생산성/자동화 비교',
        slugs: ['ai-productivity-automation-tools']
      },
      {
        id: 'specialized',
        icon: '🎯',
        title: '특화 도구 (트레이딩, 3D 등)',
        desc: '트레이딩·3D·생체인식 등 특화 도구 실사용 가이드, CCXT 거래소 연동',
        slugs: ['ai-specialized-tools', 'tutorial-ccxt-exchange']
      }
    ]
  }
]

function findPosts(slugs: string[]): Post[] {
  const set = new Set(slugs)
  return posts.filter((p) => set.has(p.slug))
}

export default function ToolsGuide() {
  const all = posts.filter((p) => p.category === 'tools')
  const covered = new Set(GROUPS.flatMap((g) => g.categories.flatMap((c) => c.slugs)))
  const ungrouped = all.filter((p) => !covered.has(p.slug))

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="AI 도구 가이드 (13개 카테고리) | ThinkThenRun"
        description="AI 도구 가이드를 13개 카테고리로 정리한 통합 페이지. 콘텐츠 제작, 개발, 디자인/그래픽, 자동화/생산성별 도구 비교와 가격/추천 정보를 제공합니다."
        image="/og/tools.png"
        imageAlt="AI 도구 가이드 13개 카테고리"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights/tools',
              'AI 도구 가이드 (13개 카테고리) | ThinkThenRun',
              'AI 도구 가이드를 13개 카테고리로 정리한 통합 페이지입니다.',
              all.map(({ slug, title }) => ({ slug, title }))
            ),
            organization
          ]
        }}
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights / Tools</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">AI 도구 가이드 (13개 카테고리)</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        콘텐츠 제작 · 개발 · 디자인 &amp; 그래픽 · 자동화 &amp; 생산성 4개 대분류, 13개 세부 카테고리로 정리했습니다.
        각 카테고리의 도구 비교 글과 가격/추천 정보를 모읍니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/insights" className="font-semibold text-rose-700 underline underline-offset-2">← 인사이트 전체</Link>
        <span className="text-muted">·</span>
        <span className="text-muted">도구 가이드 글 {all.length}개</span>
      </div>

      {GROUPS.map((group) => (
        <section key={group.label} className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <span aria-hidden>{group.emoji}</span> {group.label}
            <span className="text-sm font-semibold text-muted">({group.categories.length})</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.categories.map((cat) => {
              const list = findPosts(cat.slugs)
              return (
                <article key={cat.id} className="rounded-2xl border border-line bg-white/70 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-extrabold">
                      <span aria-hidden className="mr-1">{cat.icon}</span>
                      {cat.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
                      {list.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{cat.desc}</p>
                  {list.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {list.map((post) => (
                        <li key={post.slug}>
                          <Link to={`/insights/${post.slug}`} className="text-xs font-semibold text-ink hover:underline">
                            {post.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-[11px] text-muted">준비 중</p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      ))}

      {ungrouped.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-extrabold">기타 도구/튜토리얼</h2>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {ungrouped.map((post) => (
              <li key={post.slug}>
                <Link to={`/insights/${post.slug}`} className="text-xs font-semibold text-ink hover:underline">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-line bg-white/70 p-5">
        <h2 className="text-sm font-extrabold">비교표 읽는 법</h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
          <li>· 각 글의 "주요 도구 비교"에서 도구별 기능/가격/성능을 확인하세요.</li>
          <li>· "용도별 추천"에서 사용 사례별 추천과 "주의사항"을 함께 확인하세요.</li>
          <li>· 가격은 시점/플랜에 따라 달라질 수 있어 각 글의 최신 정보를 확인하세요.</li>
        </ul>
      </section>
    </main>
  )
}
