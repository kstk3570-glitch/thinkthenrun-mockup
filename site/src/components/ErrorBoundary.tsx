import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-5 py-20 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Error</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">문제가 발생했습니다</h1>
          <p className="mt-2 text-muted">잠시 후 다시 시도해 주세요.</p>
          <a
            href={`${import.meta.env.BASE_URL}`}
            className="mt-6 inline-block rounded-full bg-ink px-4 py-2 text-sm font-bold text-white"
          >
            홈으로 돌아가기
          </a>
        </main>
      )
    }

    return this.props.children
  }
}
