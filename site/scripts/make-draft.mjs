import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const positional = args.filter((arg) => !arg.startsWith('--'))
const inputPath = positional[0]

if (!inputPath) {
  console.error('Usage: node scripts/make-draft.mjs <summary.json> [--dry-run]')
  process.exit(1)
}

const input = JSON.parse(await readFile(inputPath, 'utf8'))
const items = Array.isArray(input) ? input : (input.items ?? [])
const item = items[0]
if (!item) {
  console.error('No item in summary JSON')
  process.exit(1)
}

const title = item.title ?? 'AI 자동화 노트'
const rawSlug = item.slug ?? String(item.url ?? '').split('/').filter(Boolean).pop() ?? `draft-${Date.now()}`
const slug = rawSlug
  .toLowerCase()
  .replace(/[^a-z0-9가-힣-]+/g, '-')
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '') || `draft-${Date.now()}`
const category = item.category ?? 'tools'
const tags = Array.isArray(item.tags) ? item.tags : [item.tag ?? 'ai']
const summary = String(item.summary ?? '').replace(/"/g, '\"')
const date = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
const body = `---
title: "${title}"
date: ${date}
updated: ${date}
category: ${category}
tags: ${JSON.stringify(tags)}
summary: "${summary}"
---

${item.content ?? item.summary ?? ''}
`
const outPath = path.join('content/_drafts', `${slug}.md`)

if (dryRun) {
  console.log(body)
  process.exit(0)
}

await mkdir('content/_drafts', { recursive: true })
await writeFile(outPath, body)
console.log(`[draft] ${outPath}`)
