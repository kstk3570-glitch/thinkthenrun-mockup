// 분석/모니터링 초기화 (환경변수 기반)
// - VITE_GA_ID: GA4 측정 ID (예: G-XXXXXXXXXX). 없으면 분석 비활성화
// - VITE_SENTRY_DSN: Sentry DSN. 없으면 에러 추적 비활성화
// - web-vitals: Core Web Vitals 전송 (GA4가 있으면 GA events, 없으면 console/로컬)
import { onLCP, onINP, onCLS, onFCP, onTTFB } from 'web-vitals'

function getGaId(): string | null {
  const id = import.meta.env.VITE_GA_ID
  return typeof id === 'string' && id.trim() ? id.trim() : null
}

function getSentryDsn(): string | null {
  const dsn = import.meta.env.VITE_SENTRY_DSN
  return typeof dsn === 'string' && dsn.trim() ? dsn.trim() : null
}

function loadScript(src: string, async = true): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve()
    const s = document.createElement('script')
    s.src = src
    s.async = async
    s.onload = () => resolve()
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
}

export async function initAnalytics(): Promise<void> {
  const gaId = getGaId()
  if (!gaId) return

  try {
    // GA4 gtag
    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    w.dataLayer = w.dataLayer || []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const gtag = function gtag(...args: unknown[]) { (w.dataLayer as unknown[]).push(args) }
    w.gtag = gtag
    gtag('js', new Date())
    gtag('config', gaId, { send_page_view: true })

    // gtag 스크립트가 이미 로드된 경우 중복 방지
    await loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`).catch(() => {})
  } catch (e) {
    console.warn('[analytics] GA4 init failed', e)
  }
}

export function initSentry(): void {
  const dsn = getSentryDsn()
  if (!dsn) return
  // Sentry는 별도 스크립트/패키지. CDN 로드 후 init
  loadScript('https://browser.sentry-cdn.com/7/bundle.min.js')
    .then(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Sentry = (window as unknown as { Sentry?: any }).Sentry
      if (!Sentry) return
      Sentry.init({
        dsn,
        tracesSampleRate: 0.1,
        // SPA: 라우팅 전환은 Sentry 라우팅/인스트루멘테이션으로 처리 (선택)
      })
    })
    .catch((e) => console.warn('[sentry] init failed', e))
}

export function initWebVitals(): void {
  const report = (name: string, value: number, id?: string) => {
    const metric = { name, value, id }
    const gaId = getGaId()
    if (gaId) {
      try {
        const w = window as unknown as { gtag?: (...args: unknown[]) => void }
        w.gtag?.('event', 'web_vitals', { metric_name: name, metric_value: Math.round(value), metric_id: id })
      } catch { /* noop */ }
    }
    // 콘솔/로컬 기록 (없으면)
    if (import.meta.env.DEV) console.info('[vitals]', metric)
  }

  onFCP((m) => report('FCP', m.value ?? 0, m.id))
  onLCP((m) => report('LCP', m.value ?? 0, m.id))
  onCLS((m) => report('CLS', m.value ?? 0, m.id))
  onTTFB((m) => report('TTFB', m.value ?? 0, m.id))
  onINP((m) => report('INP', m.value ?? 0, m.id))
}

export function initMonitoring(): void {
  initSentry()
  void initAnalytics()
  initWebVitals()
}
