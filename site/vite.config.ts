import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages 프로젝트 사이트 경로입니다. Cloudflare 루트 배포 시 '/'로 변경하세요.
  base: '/thinkthenrun-mockup/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  }
})
