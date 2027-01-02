import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'
import './build-catalog.mjs'

const contentDir = path.resolve('content/posts')
const outFile = path.resolve('src/content/generated.ts')

fs.mkdirSync(path.dirname(outFile), { recursive: true })

const slugify = (text) => {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return slug || 'section'
}

const files = fs.readdirSync(contentDir).filter((file) => file.endsWith('.md')).sort()
const posts = []

for (const file of files) {
  const raw = fs.readFileSync(path.join(contentDir, file), 'utf8')
  const { data, content } = matter(raw)
  const slug = path.basename(file, '.md')
  const date = data.date ? new Date(data.date) : new Date()
  const updated = data.updated ? new Date(data.updated) : date
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid date in ${file}`)
  if (Number.isNaN(updated.getTime())) throw new Error(`Invalid updated date in ${file}`)

  const tags = Array.isArray(data.tags)
    ? data.tags.map(String)
    : data.tags
      ? [String(data.tags)]
      : ['일반']

  const headings = [...content.matchAll(/^(#{2,3})\s+(.+?)\s*#*\s*$/gm)]
  const toc = []
  const used = new Set()
  headings.forEach((match, index) => {
    const level = match[1].length
    const text = match[2].trim()
    let id = slugify(text)
    if (used.has(id)) id = `${id}-${index + 1}`
    used.add(id)
    toc.push({ level, text, id })
  })

  let html = String(await marked.parse(content))
  let cursor = 0
  html = html.replace(/<(h2|h3)>(.*?)<\/\1>/g, (match, tag, inner) => {
    const item = toc[cursor]
    if (!item || item.level !== Number(tag.charAt(1))) return match
    cursor += 1
    return `<${tag} id="${item.id}">${inner}</${tag}>`
  })

  const readingTime = Math.max(1, Math.round(content.replace(/\s/g, '').length / 500))
  const category = String(data.category ?? tags[0] ?? '기타')

  posts.push({
    slug,
    title: String(data.title ?? slug),
    date: date.toISOString().slice(0, 10),
    updated: updated.toISOString().slice(0, 10),
    category,
    subcategory: String(data.subcategory ?? ''),
    format: String(data.format ?? 'guide'),
    ai: data.ai === undefined ? true : Boolean(data.ai),
    taxonomy: category === 'tools' ? '1' : '2',
    tags,
    summary: String(data.summary ?? ''),
    thumbnail: String(data.thumbnail ?? ''),
    readingTime,
    toc,
    content: html
  })
}

// 인사이트 목록에 건 글만 RSS와 사이트맵에 넣습니다. 나머지 글은 주소로만 열립니다.
const listed = JSON.parse(fs.readFileSync(path.resolve('content/insights.json'), 'utf8')).map(({ slug }) => {
  const post = posts.find((item) => item.slug === slug)
  if (!post) throw new Error(`content/insights.json: no post named ${slug}`)
  return post
})

const publicDir = path.resolve('public')
fs.mkdirSync(publicDir, { recursive: true })
const BASE_URL = 'https://www.thinkthenrun.com'
// 학과 화면은 career.ts의 학과 id마다 하나씩 있습니다.
const majors = [...fs.readFileSync(path.resolve('src/lib/career.ts'), 'utf8').matchAll(/^  major\('\w+', '(\w+)'/gm)].map((match) => `/career/majors/${match[1]}`)
// 글만 고친 날짜를 압니다. 나머지 화면은 빌드한 날을 적으면 거짓이 되므로 비워 둡니다.
const entries = [
  ...['/', '/services', '/services/race', '/services/boramae', '/services/seoul', '/services/coin-trading', '/ai-guide', '/ai-guide/skills'],
  ...['/services/factory', '/services/factory/products', '/services/factory/order'],
  ...['/career', ...majors, '/career/jobs', '/career/type', '/career/future', '/insights']
].map((path) => ({ path, lastmod: '' })).concat(
  listed.map((post) => ({ path: `/insights/${post.slug}`, lastmod: post.updated }))
)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((entry) => `  <url><loc>${BASE_URL}${entry.path}</loc>${entry.lastmod && `<lastmod>${entry.lastmod}</lastmod>`}</url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap)
fs.writeFileSync(
  path.join(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`
)

const xmlEscape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const rssPosts = [...listed].sort((a, b) => b.date.localeCompare(a.date))
const rssItems = rssPosts
  .map(
    (post) => `  <item>
    <title>${xmlEscape(post.title)}</title>
    <link>${BASE_URL}/insights/${encodeURI(post.slug)}</link>
    <guid isPermaLink="true">${BASE_URL}/insights/${encodeURI(post.slug)}</guid>
    <pubDate>${new Date(`${post.updated}T00:00:00Z`).toUTCString()}</pubDate>
    <description>${xmlEscape(post.summary)}</description>
    <content:encoded>${xmlEscape(post.content)}</content:encoded>
  </item>`
  )
  .join('\n')

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>ThinkThenRun 인사이트</title>
    <link>${BASE_URL}/insights</link>
    <description>3D 모션과 모의매매를 만든 기록, AI 도구 이야기</description>
    <image><url>${BASE_URL}/logo.png</url><title>ThinkThenRun</title><link>${BASE_URL}/insights</link></image>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`
fs.writeFileSync(path.join(publicDir, 'rss.xml'), rss)

const header = "/* 자동 생성 파일 — 직접 수정하지 마세요. content/posts의 Markdown에서 생성됩니다. */\n"
const body = `export type Post = {
  slug: string
  title: string
  date: string
  updated: string
  category: string
  subcategory: string
  format: string
  ai: boolean
  taxonomy: '1' | '2'
  tags: string[]
  summary: string
  thumbnail: string
  readingTime: number
  toc: { level: number; text: string; id: string }[]
  content: string
}

export const posts: Post[] = ${JSON.stringify(posts, null, 2)}
`

fs.writeFileSync(outFile, header + body)
console.log(`[content] generated ${posts.length} post(s) -> src/content/generated.ts`)
