export type DomainId =
  | 'content-creative'
  | 'development-engineering'
  | 'agents-automation'
  | 'data-research'
  | 'business-use'

export type Domain = {
  id: DomainId
  icon: string
  title: string
  desc: string
}

export const DOMAINS: Domain[] = [
  {
    id: 'content-creative',
    icon: '🎨',
    title: '콘텐츠/크리에이티브',
    desc: '글쓰기, 이미지·비디오·음성 생성, 디자인, 3D/그래픽, 블로그·마케팅·로고 같은 콘텐츠 제작/활용',
  },
  {
    id: 'development-engineering',
    icon: '💻',
    title: '개발/엔지니어링',
    desc: '코딩/IDE, 백엔드, 인프라/배포, 개발 워크플로우, 지식 시스템, 자동 업데이트 구축/운영',
  },
  {
    id: 'agents-automation',
    icon: '🤖',
    title: '에이전트/자동화',
    desc: 'AI 에이전트/오케스트레이션, 워크플로, 자동화, 고객 지원, 코드 리뷰, 개인 비서',
  },
  {
    id: 'data-research',
    icon: '📚',
    title: '데이터/연구',
    desc: 'LLM/모델, 논문/연구, 데이터 수집·추적/대시보드, 모델/트렌드 데이터',
  },
  {
    id: 'business-use',
    icon: '📈',
    title: '비즈니스/활용',
    desc: '스타트업, 코인/투자, 사이드 프로젝트, 특화 도구/용도 등 비즈니스 활용',
  },
]

export const DOMAIN_BY_ID = new Map(DOMAINS.map((d) => [d.id, d]))

// 글별 주 도메인. 한 글에는 하나만 배정합니다.
const POST_DOMAIN: Partial<Record<string, DomainId>> = {
  // AI 도구/가이드
  'ai-agent-orchestration-tools': 'agents-automation',
  'tutorial-hermes-agent-skills': 'agents-automation',
  'claude-code-guide': 'development-engineering',
  'tutorial-cursor-ide': 'development-engineering',
  'ai-design-tools-comparison': 'content-creative',
  'ai-graphics-3d-tools': 'content-creative',
  'ai-image-generation-tools': 'content-creative',
  'ai-infra-deployment-tools': 'development-engineering',
  'tutorial-ollama-local-llm': 'data-research',
  'ai-productivity-automation-tools': 'agents-automation',
  'ai-specialized-tools': 'business-use',
  'ai-video-generation-tools': 'content-creative',
  'ai-voice-synthesis-tools': 'content-creative',
  'tutorial-comfyui-workflow': 'content-creative',
  'tutorial-midjourney-prompts': 'content-creative',
  'ai-text-writing-tools': 'content-creative',

  // 트렌드/인사이트
  'ai-agent-trends': 'agents-automation',
  'ai-model-comparison-2026': 'data-research',
  'trend-3d-web-renaissance': 'content-creative',
  'trend-agent-orchestration-future': 'agents-automation',
  'trend-ai-startup': 'business-use',
  'trend-crypto-ai': 'business-use',
  'trend-dev-ai-tech-10': 'development-engineering',
  'trend-mcp': 'agents-automation',
  'trend-open-source-llm': 'data-research',
  'trend-vibe-coding': 'development-engineering',

  // 자동 업데이트
  'ai-news-automation-system': 'development-engineering',
  'auto-update-daily-news': 'data-research',
  'auto-update-github-trending': 'development-engineering',
  'auto-update-model-tracking': 'data-research',
  'auto-update-paper-summary': 'data-research',
  'auto-update-price-tracker': 'data-research',
  'auto-update-trend-dashboard': 'data-research',
  'auto-update-weekly-tools': 'data-research',

  // 활용 사례
  'ai-customer-support-case-study': 'agents-automation',
  'usecase-3d-homepage': 'content-creative',
  'usecase-blog-writing': 'content-creative',
  'usecase-code-review-automation': 'agents-automation',
  'usecase-coin-bot-development': 'business-use',
  'usecase-logo-design': 'content-creative',
  'usecase-marketing-copy': 'content-creative',
  'usecase-obsidian-knowledge': 'development-engineering',
  'usecase-paper-reading': 'data-research',
  'usecase-personal-ai-assistant': 'agents-automation',
  'usecase-side-project-mvp': 'business-use',

  // 개발/운영
  'dev-fastapi-backend': 'development-engineering',
  'dev-obsidian-knowledge-system': 'development-engineering',
  'hermes-agent-workflow': 'agents-automation',
}

export function domainFor(post: { slug: string }): DomainId {
  return POST_DOMAIN[post.slug] ?? 'business-use'
}

export function domainLabel(id: string): string {
  return DOMAIN_BY_ID.get(id as DomainId)?.title ?? id
}