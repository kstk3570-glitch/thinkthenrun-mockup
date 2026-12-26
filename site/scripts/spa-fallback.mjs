import { copyFile, mkdir } from 'node:fs/promises'

await mkdir('dist/assets', { recursive: true })
await copyFile('dist/index.html', 'dist/assets/404.html')
console.log('[spa] dist/assets/404.html generated')
