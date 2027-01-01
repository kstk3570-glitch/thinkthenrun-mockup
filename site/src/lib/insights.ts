import { posts, type Post } from '../content/generated'

export type ReliefShape = 'bars' | 'phone' | 'candles' | 'cross' | 'prompt' | 'nodes'
export type Topic = '만든 기록' | '도구' | '생각'

type Pick = { slug: string; topic: Topic; shape: ReliefShape; fresh?: boolean }

/** 인사이트에 거는 글. 앞에 있는 글이 먼저 보입니다. 여기에 없는 글은 주소로만 열립니다. */
const PICKS: Pick[] = [
  { slug: 'making-think-run', topic: '만든 기록', shape: 'bars', fresh: true },
  { slug: 'paper-trading-rules', topic: '만든 기록', shape: 'candles', fresh: true },
  { slug: 'ai-tools-that-closed', topic: '도구', shape: 'cross', fresh: true },
  { slug: 'light-3d-on-phones', topic: '만든 기록', shape: 'phone', fresh: true },
  { slug: 'claude-code-guide', topic: '도구', shape: 'prompt' },
  { slug: 'ai-agent-trends', topic: '생각', shape: 'nodes' }
]

export const TOPICS: Topic[] = ['만든 기록', '도구', '생각']

export const insights = PICKS.flatMap((pick) => {
  const post = posts.find((item) => item.slug === pick.slug)
  return post ? [{ ...pick, post }] : []
})

export type Insight = (typeof insights)[number]

export const insightPosts: Post[] = insights.map((item) => item.post)
