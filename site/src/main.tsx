import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { loadDepartments } from './lib/departments'
import { initMonitoring } from './lib/analytics'

initMonitoring()

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .catch((error) => {
        console.warn('Service worker registration failed:', error)
      })
  })
}

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// 빌드할 때 담아 둔 화면과 주소가 같으면 그대로 이어받습니다.
// 주소 뒤에 ?가 붙으면 처음 고른 항목이 다를 수 있어 새로 그립니다.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const path = window.location.pathname.slice(base.length).replace(/\/+$/, '') || '/'
if (root.dataset.page === path && !window.location.search) {
  // 학과 화면에는 대학 목록이 담겨 있어, 목록을 받은 뒤에 이어받아야 화면이 같습니다.
  const ready = path.startsWith('/career/majors/') ? loadDepartments().catch(() => null) : null
  if (ready) ready.then(() => ReactDOM.hydrateRoot(root, app))
  else ReactDOM.hydrateRoot(root, app)
} else ReactDOM.createRoot(root).render(app)
