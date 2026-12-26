// AI 도구 가이드 분류 체계 (단일 기준)
// - 13개 AI 하위 카테고리 + 비AI 개발 튜토리얼(dev-tutorial)
// - 한 글은 하나의 하위 카테고리에만 배정 (중복 방지)
// - format: comparison(비교) | guide(가이드) | tutorial(튜토리얼)
// - ai: true=AI 도구, false=비AI 개발 튜토리얼
export type ToolFormat = 'comparison' | 'guide' | 'tutorial'

export type ToolCategory = {
  id: string
  group: string
  icon: string
  title: string
  desc: string
  ai: boolean
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  // 콘텐츠 제작
  { id: 'writing', group: '콘텐츠 제작', icon: '✍️', title: '텍스트/글쓰기', desc: '글쓰기·요약·번역 도구 비교', ai: true },
  { id: 'image', group: '콘텐츠 제작', icon: '🖼️', title: '이미지 생성', desc: '2D 이미지 생성 도구 비교', ai: true },
  { id: 'video', group: '콘텐츠 제작', icon: '🎬', title: '비디오 생성', desc: '비디오 생성 도구 비교', ai: true },
  { id: 'voice', group: '콘텐츠 제작', icon: '🎙️', title: '오디오/음성', desc: '음성 합성/변환 도구 비교', ai: true },
  { id: 'workflow', group: '콘텐츠 제작', icon: '🧩', title: '프롬프트/워크플로', desc: '프롬프트·노드 워크플로 활용 가이드', ai: true },
  // 개발
  { id: 'coding', group: '개발', icon: '💻', title: '코딩 보조/IDE', desc: 'AI 코딩 어시스턴트/IDE 가이드', ai: true },
  { id: 'agent', group: '개발', icon: '🤖', title: 'AI 에이전트/오케스트레이션', desc: '에이전트 프레임워크/스킬 가이드', ai: true },
  { id: 'llm', group: '개발', icon: '🧠', title: 'AI 모델/LLM', desc: '로컬/오픈소스 LLM 실행 가이드', ai: true },
  { id: 'infra', group: '개발', icon: '⚙️', title: 'AI 인프라/배포', desc: '모델/앱 인프라·배포 비교', ai: true },
  // 디자인 & 그래픽
  { id: 'design', group: '디자인 & 그래픽', icon: '🎨', title: '디자인/프레젠테이션', desc: '디자인/프레젠테이션 도구 비교', ai: true },
  { id: 'graphics-3d', group: '디자인 & 그래픽', icon: '🧩', title: 'AI 그래픽 & 3D', desc: '3D/그래픽 파이프라인 가이드', ai: true },
  // 자동화 & 생산성
  { id: 'productivity', group: '자동화 & 생산성', icon: '📈', title: '생산성/자동화', desc: '자동화/워크플로 도구 비교', ai: true },
  { id: 'specialized', group: '자동화 & 생산성', icon: '🎯', title: '특화 도구', desc: '트레이딩/생체인식 등 특화 가이드', ai: true },
  // 비AI 개발 튜토리얼
  { id: 'dev-tutorial', group: '개발 튜토리얼 (비AI)', icon: '🛠️', title: '개발 튜토리얼', desc: 'AI와 무관한 개발/툴 튜토리얼', ai: false },
]

export const CATEGORY_BY_ID = new Map(TOOL_CATEGORIES.map((c) => [c.id, c]))

export function categoryLabel(id: string): string {
  return CATEGORY_BY_ID.get(id)?.title ?? id
}
