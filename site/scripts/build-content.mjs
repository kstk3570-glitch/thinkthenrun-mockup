import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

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
    tags,
    summary: String(data.summary ?? ''),
    thumbnail: String(data.thumbnail ?? ''),
    readingTime,
    toc,
    content: html
  })
}

const publicDir = path.resolve('public')
fs.mkdirSync(publicDir, { recursive: true })
const BASE_URL = 'https://www.thinkthenrun.com'
const today = new Date().toISOString().slice(0, 10)
const entries = [
  { path: '/', lastmod: today },
  { path: '/services', lastmod: today },
  { path: '/insights', lastmod: today },
  { path: '/mannequin.html', lastmod: today },
  ...posts.map((post) => ({ path: `/insights/${post.slug}`, lastmod: post.updated }))
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((entry) => `  <url><loc>${BASE_URL}${entry.path}</loc><lastmod>${entry.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap)
fs.writeFileSync(
  path.join(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`
)

const header = "/* 자동 생성 파일 — 직접 수정하지 마세요. content/posts의 Markdown에서 생성됩니다. */\n"
const body = `export type Post = {
  slug: string
  title: string
  date: string
  updated: string
  category: string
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
