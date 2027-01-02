// vite build 뒤에 실행합니다. 모든 화면의 본문과 제목을 dist의 HTML 파일에 미리 담습니다.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const dist = path.resolve('dist')
const temp = path.resolve('dist-ssr')
await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: temp, emptyOutDir: true, copyPublicDir: false } })
const { paths, render } = await import(pathToFileURL(path.join(temp, 'entry-server.js')))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`index.html에서 ${from} 자리를 찾지 못했습니다.`)
  return html.replace(from, () => to)
}

/** known이 false면 404 화면입니다. 주소를 모르므로 대표 주소를 적지 않습니다. */
function page(url, known = true) {
  const { html, head } = render(url)
  const noindex = head.metas.some(([, key, content]) => key === 'robots' && content.startsWith('noindex'))
  const tags = [
    `<title>${escape(head.title)}</title>`,
    ...head.metas.filter(([, key]) => known || key !== 'og:url').map(([attr, key, content]) => `<meta ${attr}="${key}" content="${escape(content)}" />`),
    known && `<link rel="canonical" href="${escape(head.url)}" />`,
    head.jsonLd && `<script type="application/ld+json" data-json-ld>${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`
  ].filter(Boolean)
  let out = swap(template, template.match(/<title>.*?<\/title>/s)?.[0] ?? '<title>', tags.join('\n    '))
  out = swap(out, template.match(/<meta\s+name="description"[^>]*>\s*/)?.[0] ?? '<meta name="description"', '')
  out = swap(out, '<div id="root"></div>', `<div id="root"${known ? ` data-page="${url}"` : ''}>${html}</div>`)
  return { out, noindex }
}

// 검색에 열어 둔 주소. 아래에서 사이트맵과 맞는지 확인합니다.
const open = new Set()
for (const url of paths) {
  const { out, noindex } = page(url)
  if (!noindex) open.add(url)
  const file = path.join(dist, url === '/' ? 'index.html' : `${url}.html`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, out)
}
// 404.html이 있어야 Cloudflare Pages가 없는 주소에 첫 페이지 대신 404를 돌려줍니다.
fs.writeFileSync(path.join(dist, '404.html'), page('/404', false).out)

const sitemap = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.thinkthenrun\.com(.*?)<\/loc>/g)].map((match) => match[1])
const missing = sitemap.filter((url) => !open.has(url))
const unlisted = [...open].filter((url) => !sitemap.includes(url))
if (missing.length || unlisted.length) {
  throw new Error(`사이트맵과 미리 만든 화면이 다릅니다. 없는 화면: ${missing.join(', ') || '없음'} / 사이트맵에 빠진 화면: ${unlisted.join(', ') || '없음'}`)
}

fs.rmSync(temp, { recursive: true, force: true })
console.log(`[prerender] ${paths.length} page(s) + 404.html, ${open.size} open to search`)
