import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import departments from './content/departments.json'
import { posts } from './content/generated'
import { MAJORS, majorPath } from './lib/career'
import { setDepartments, type Departments } from './lib/departments'
import { serverHead } from './lib/head'

setDepartments(departments as unknown as Departments)

const base = import.meta.env.BASE_URL

/** HTML로 미리 만들 주소. App.tsx에 화면을 더하면 여기에도 적습니다. */
export const paths = [
  '/',
  '/services/factory',
  '/services/factory/products',
  '/services/factory/order',
  '/services',
  '/services/race',
  '/services/seoul',
  '/services/boramae',
  '/services/coin-trading',
  '/ai-guide',
  '/ai-guide/skills',
  '/career',
  ...MAJORS.map((major) => majorPath(major.id)),
  '/career/jobs',
  '/career/type',
  '/career/future',
  '/insights',
  ...posts.map((post) => `/insights/${post.slug}`)
]

export function render(path: string) {
  serverHead.current = null
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  )
  if (!serverHead.current) throw new Error(`${path}: PageMeta가 없습니다.`)
  return { html, head: serverHead.current as NonNullable<typeof serverHead.current> }
}
