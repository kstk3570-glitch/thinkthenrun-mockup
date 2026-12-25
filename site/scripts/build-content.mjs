import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const contentDir = path.resolve('content/posts')
const outFile = path.resolve('src/content/generated.ts')

fs.mkdirSync(path.dirname(outFile), { recursive: true })

const files = fs.readdirSync(contentDir).filter((file) => file.endsWith('.md')).sort()
const posts = []

for (const file of files) {
  const raw = fs.readFileSync(path.join(contentDir, file), 'utf8')
  const { data, content } = matter(raw)
  const slug = path.basename(file, '.md')
  const date = data.date ? new Date(data.date) : new Date()
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid date in ${file}`)

  const tags = Array.isArray(data.tags)
    ? data.tags.map(String)
    : data.tags
      ? [String(data.tags)]
      : ['일반']

  posts.push({
    slug,
    title: String(data.title ?? slug),
    date: date.toISOString().slice(0, 10),
    tags,
    summary: String(data.summary ?? ''),
    content: String(await marked.parse(content))
  })
}

const header = "/* 자동 생성 파일 — 직접 수정하지 마세요. content/posts의 Markdown에서 생성됩니다. */\n"
const body = `export type Post = {
  slug: string
  title: string
  date: string
  tags: string[]
  summary: string
  content: string
}

export const posts: Post[] = ${JSON.stringify(posts, null, 2)}
`

fs.writeFileSync(outFile, header + body)
console.log(`[content] generated ${posts.length} post(s) -> src/content/generated.ts`)
