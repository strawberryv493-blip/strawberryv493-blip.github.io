import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unexpected UI error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas px-6">
          <div className="max-w-lg text-center">
            <p className="eyebrow">Something went wrong</p>
            <h1 className="display-tight mt-5 text-[clamp(2.5rem,6vw,4rem)]">
              An unexpected error.
            </h1>
            <p className="mx-auto mt-5 max-w-[40ch] text-[15px] leading-[1.7] text-muted">
              The page could not be rendered. Your data has not been submitted. Reloading usually
              resolves the issue.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#2c2c2e]"
              >
                Reload page
              </button>
              <a
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-6 text-[14px] font-medium text-ink transition-colors hover:bg-ink/[0.04]"
              >
                Return home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
