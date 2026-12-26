/// <reference types="vite/client" />

/// 환경변수 (VITE_ 접두사)
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_GA_ID?: string
  readonly VITE_SENTRY_DSN?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}
