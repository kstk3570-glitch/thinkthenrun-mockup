import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { headOf, serverHead, type PageHead } from '../lib/head'

function setMeta(attr: string, key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function PageMeta(props: PageHead) {
  const { title, description, image, imageAlt, type, noindex, jsonLd } = props
  const { pathname } = useLocation()

  // 미리 만드는 HTML에는 효과가 돌지 않으므로 값을 남겨 prerender가 <head>에 적게 합니다.
  if (import.meta.env.SSR) serverHead.current = headOf(props, pathname)

  useEffect(() => {
    const head = headOf({ title, description, image, imageAlt, type, noindex }, pathname)
    document.title = head.title
    head.metas.forEach(([attr, key, content]) => setMeta(attr, key, content))

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', head.url)
  }, [title, description, image, imageAlt, type, noindex, pathname])

  useEffect(() => {
    let script = document.head.querySelector<HTMLScriptElement>('script[data-json-ld]')
    if (!jsonLd) {
      script?.remove()
      return
    }
    if (!script) {
      script = document.createElement('script')
      script.setAttribute('type', 'application/ld+json')
      script.setAttribute('data-json-ld', '')
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)
  }, [jsonLd])

  return null
}
