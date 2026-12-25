const query = process.env.ARXIV_QUERY ?? 'all:LLM'
const max = process.env.ARXIV_MAX ?? '10'
const url = `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(query)}&max_results=${max}`

const res = await fetch(url, { headers: { 'User-Agent': 'thinkthenrun-automation' } })
if (!res.ok) {
  console.error(`ArXiv API ${res.status}: ${await res.text()}`)
  process.exit(1)
}

const xml = await res.text()
const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, block]) => {
  const pick = (tag) => {
    const open = `<${tag}`
    const start = block.indexOf(open)
    if (start === -1) return ''
    const afterOpen = block.indexOf('>', start) + 1
    const end = block.indexOf(`</${tag}>`, afterOpen)
    let value = block.slice(afterOpen, end === -1 ? undefined : end)
    value = value.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '')
    return value.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  }
  return {
    title: pick('title'),
    summary: pick('summary'),
    published: pick('published'),
    updated: pick('updated'),
    id: pick('id')
  }
})
console.log(JSON.stringify(entries, null, 2))
