import { useEffect } from 'react'

const BASE_URL = 'https://www.thinkthenrun.com'

type Props = {
  title: string
  description: string
  image?: string
  imageAlt?: string
  type?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

function setMeta(attr: string, key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function PageMeta({
  title,
  description,
  image = '/og-default.png',
  imageAlt,
  type = 'website',
  noindex = false,
  jsonLd
}: Props) {
  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', 'ThinkThenRun')
    setMeta('property', 'og:locale', 'ko_KR')
    setMeta('property', 'og:url', `${BASE_URL}${window.location.pathname}`)
    setMeta('property', 'og:image', `${BASE_URL}${image}`)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:image:alt', imageAlt ?? `${title} — ThinkThenRun`)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', `${BASE_URL}${image}`)
    setMeta('name', 'twitter:image:alt', imageAlt ?? `${title} — ThinkThenRun`)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${BASE_URL}${window.location.pathname}`)
  }, [title, description, image, imageAlt, type, noindex])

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
