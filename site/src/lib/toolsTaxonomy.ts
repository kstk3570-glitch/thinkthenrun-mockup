// AI 인사이트 분류 체계 (단일 기준)
// - 분류체계 1: AI 도구/가이드 (tools 카테고리)
// - 분류체계 2: AI 활용/인사이트 (dev/trends/updates/use-cases)
// - 한 글은 하나의 분류체계에만 배정 (중복 방지)
// - 하위 카테고리는 표시/탐색용이며, 상위 분류체계는 2개뿐입니다.

export type TaxonomyId = '1' | '2'

export type ToolFormat = 'comparison' | 'guide' | 'tutorial'

export type ToolCategory = {
  id: string
  group: string
  icon: string
  title: string
  desc: string
  ai: boolean
}

export type InsightCategory = {
  id: string
  group: string
  icon: string
  title: string
  desc: string
}

export const TAXONOMIES: { id: TaxonomyId; no: number; title: string; desc: string; icon: string }[] = [
  { id: '1', no: 1, title: 'AI 도구/가이드', desc: 'AI 도구 비교·가이드·튜토리얼', icon: '🧰' },
  { id: '2', no: 2, title: 'AI 활용/인사이트', desc: '개발 경험·트렌드·업데이트·활용 사례', icon: '💡' },
]

export const TAXONOMY_BY_ID = new Map(TAXONOMIES.map((t) => [t.id, t]))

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
]

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  { id: 'dev', group: '개발 경험', icon: '💻', title: '개발 경험', desc: 'AI 개발/운영/워크플로 경험' },
  { id: 'trends', group: '트렌드/인사이트', icon: '📈', title: '트렌드/인사이트', desc: 'AI 기술/시장 동향 분석' },
  { id: 'updates', group: '자동 업데이트', icon: '🔄', title: '자동 업데이트', desc: '뉴스/트렌드/가격 자동 수집' },
  { id: 'use-cases', group: '활용 사례', icon: '🎯', title: '활용 사례', desc: '실제 업무/프로젝트 적용 사례' },
]

export const CATEGORY_BY_ID = new Map(TOOL_CATEGORIES.map((c) => [c.id, c]))

export function categoryLabel(id: string): string {
  return CATEGORY_BY_ID.get(id)?.title ?? id
}

export function taxonomyLabel(id: string): string {
  return TAXONOMY_BY_ID.get(id as TaxonomyId)?.title ?? id
}
