import picks from '../../content/insights.json'
import { posts, type Post } from '../content/generated'

export type ReliefShape = 'bars' | 'phone' | 'candles' | 'cross' | 'prompt' | 'nodes' | 'arrow' | 'label' | 'pages' | 'talk' | 'cup' | 'letter' | 'switch' | 'snow'
export type Topic = '만든 기록' | '도구' | '생각'

type Pick = { slug: string; topic: Topic; shape: ReliefShape; fresh?: boolean }

/** 인사이트에 거는 글 목록. RSS와 사이트맵도 같은 파일을 씁니다. 여기에 없는 글은 주소로만 열립니다. */
const PICKS = picks as Pick[]

export const TOPICS: Topic[] = ['만든 기록', '도구', '생각']

export const insights = PICKS.flatMap((pick) => {
  const post = posts.find((item) => item.slug === pick.slug)
  return post ? [{ ...pick, post }] : []
})

export type Insight = (typeof insights)[number]

export const insightPosts: Post[] = insights.map((item) => item.post)
