import { SITE_URL } from './structured-data'

/** 화면마다 PageMeta에 넘기는 값 */
export type PageHead = {
  title: string
  description: string
  image?: string
  imageAlt?: string
  type?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

/** <head>에 들어갈 값. 브라우저와 미리 만드는 HTML이 같은 목록을 씁니다. */
export function headOf(page: PageHead, pathname: string) {
  const { title, description, image = '/og-default.png', type = 'website', noindex = false, jsonLd } = page
  const alt = page.imageAlt ?? `${title} — ThinkThenRun`
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`
  const metas: [attr: 'name' | 'property', key: string, content: string][] = [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:type', type],
    ['property', 'og:site_name', 'ThinkThenRun'],
    ['property', 'og:locale', 'ko_KR'],
    ['property', 'og:url', url],
    ['property', 'og:image', `${SITE_URL}${image}`],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', alt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', `${SITE_URL}${image}`],
    ['name', 'twitter:image:alt', alt],
    ['name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow']
  ]
  return { title, url, metas, jsonLd }
}

/** 미리 만들 때만 씁니다. 방금 그린 화면의 head입니다. */
export const serverHead: { current: ReturnType<typeof headOf> | null } = { current: null }
