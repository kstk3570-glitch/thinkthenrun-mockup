import { readFile, writeFile } from 'node:fs/promises'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const positional = args.filter((arg) => !arg.startsWith('--'))
const inputPath = positional[0]
const outputPath = positional[1] ?? 'artifacts/summary.json'

if (!inputPath) {
  console.error('Usage: node scripts/ai-summarize.mjs <input.json> [output.json] [--dry-run]')
  process.exit(1)
}

const input = JSON.parse(await readFile(inputPath, 'utf8'))
const items = Array.isArray(input) ? input : (input.items ?? [])
const apiUrl = process.env.AI_API_URL
const apiKey = process.env.AI_API_KEY
const model = process.env.AI_MODEL ?? 'gpt-4o-mini'

if (dryRun) {
  console.log(
    JSON.stringify(
      {
        model,
        count: items.length,
        inputPreview: items.slice(0, 3)
      },
      null,
      2
    )
  )
  process.exit(0)
}

if (!apiUrl || !apiKey) {
  console.error('AI_API_URL and AI_API_KEY are required (or use --dry-run)')
  process.exit(1)
}

const prompt = `Summarize each item into a Korean insight draft. Return a JSON array with objects: title, summary, tags (array), category. Keep summaries under 220 Korean characters.

Use one of these categories: 개발/도구, AI/논문, AI/보안, AI/응용, AI/인프라, 비즈니스/활용, 트렌드, 업데이트

Choose 비즈니스/활용 when the content relates to business applications, use cases, industry trends, product/service adoption, or practical business implications.

${JSON.stringify(items, null, 2)}`

const res = await fetch(apiUrl, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model,
    messages: [
      { role: 'system', content: 'You are a concise editorial assistant. Return valid JSON only.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.2
  })
})

if (!res.ok) {
  console.error(`AI API ${res.status}: ${await res.text()}`)
  process.exit(1)
}

const data = await res.json()
const content = data.choices?.[0]?.message?.content
if (!content) {
  console.error('No content in AI response')
  process.exit(1)
}

await writeFile(outputPath, content)
console.log(`[ai] wrote ${outputPath}`)
