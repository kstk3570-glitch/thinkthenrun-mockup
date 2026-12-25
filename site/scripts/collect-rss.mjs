const url = process.env.RSS_URL
if (!url) {
  console.error('RSS_URL is required')
  process.exit(1)
}

const res = await fetch(url, { headers: { 'User-Agent': 'thinkthenrun-automation/1.0' } })
if (!res.ok) {
  console.error(`RSS fetch ${res.status}: ${await res.text()}`)
  process.exit(1)
}

const xml = await res.text()
const blocks = [...xml.matchAll(/<(?:item|entry)>([\s\S]*?)<\/(?:item|entry)>/g)]
const max = Number(process.env.RSS_MAX ?? 10)
const items = blocks.slice(0, max).map(([, block]) => {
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
    url: pick('link'),
    published: pick('pubDate') || pick('updated')
  }
})
console.log(JSON.stringify(items, null, 2))
