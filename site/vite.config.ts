import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages 프로젝트 사이트 경로입니다. 로컬/Cloudflare 루트 배포는 '/'입니다.
  base: process.env.GITHUB_PAGES === 'true' ? '/thinkthenrun-mockup/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
