#!/usr/bin/env node
/**
 * Publish approved drafts from content/_drafts to content/posts.
 *
 * Usage:
 *   node scripts/publish-drafts.mjs                  # publish all drafts
 *   node scripts/publish-drafts.mjs --dry-run         # preview only
 *   node scripts/publish-drafts.mjs --category "비즈니스/활용"  # filter by category
 *   node scripts/publish-drafts.mjs --slug <slug>     # publish one slug
 */
import { mkdir, readdir, readFile, rename } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const categoryIdx = args.indexOf('--category')
const category = categoryIdx !== -1 ? args[categoryIdx + 1] : null
const slugIdx = args.indexOf('--slug')
const slugFilter = slugIdx !== -1 ? args[slugIdx + 1] : null

const draftsDir = path.resolve('content/_drafts')
const postsDir = path.resolve('content/posts')

async function listDrafts() {
  try {
    const files = await readdir(draftsDir)
    return files.filter((f) => f.endsWith('.md')).sort()
  } catch {
    return []
  }
}

async function readDraft(file) {
  const raw = await readFile(path.join(draftsDir, file), 'utf8')
  return matter(raw)
}

async function publish(file) {
  const { data, content } = await readDraft(file)
  const slug = path.basename(file, '.md')

  if (category && data.category !== category) {
    console.log(`skip (category): ${file} (${data.category})`)
    return false
  }

  const outPath = path.join(postsDir, `${slug}.md`)
  const body = matter.stringify(content, {
    title: data.title,
    date: data.date ?? new Date().toISOString().slice(0, 10),
    updated: data.updated ?? data.date ?? new Date().toISOString().slice(0, 10),
    category: data.category ?? 'tools',
    tags: data.tags ?? [],
    summary: data.summary ?? '',
    thumbnail: data.thumbnail ?? '',
  })

  if (dryRun) {
    console.log(`[dry-run] would publish: ${file} -> content/posts/${slug}.md`)
    return true
  }

  await rename(path.join(draftsDir, file), outPath)
  console.log(`published: ${file} -> content/posts/${slug}.md`)
  return true
}

const files = await listDrafts()
if (files.length === 0) {
  console.log('No drafts to publish.')
  process.exit(0)
}

let published = 0
for (const file of files) {
  if (slugFilter && path.basename(file, '.md') !== slugFilter) continue
  if (await publish(file)) published++
}

if (!dryRun) {
  console.log(`\nDone: ${published} drafts published. Run "npm run content" to regenerate.`)
} else {
  console.log(`\nDry run complete. ${published} drafts would be published.`)
}