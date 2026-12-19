import { Component, type ErrorInfo, type ReactNode } from 'react'
import { BrandMark } from './BrandMark'

type Props = {
  children: ReactNode
}

type State = {
  failed: boolean
}

/**
 * Last line of defence: a render error in one screen must not leave a blank
 * paper page. The boundary keeps the shell honest, offers a retry that re-mounts
 * the tree, and a hard reload that also drops a broken hash route.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[K3] unhandled render error', error, info.componentStack)
    // If the failure happened while the intro or its lazy chunk was loading,
    // release the paper prelude so the recovery screen is visible.
    const root = document.documentElement
    root.classList.remove('intro-pending', 'intro-active')
    root.classList.add('intro-seen')
    document.getElementById('root')?.removeAttribute('inert')
  }

  private retry = () => {
    this.setState({ failed: false })
  }

  private goHome = () => {
    try {
      sessionStorage.setItem('f3i:intro:v2', '1')
    } catch {
      /* private mode */
    }
    window.location.replace('/#/')
    window.location.reload()
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <main className="crash" role="alert">
        <span className="crash-mark" aria-hidden="true">
          <BrandMark size={54} />
        </span>
        <h1>توقّف العرض هنا</h1>
        <p>
          حدث خطأ غير متوقّع أثناء رسم الشاشة. محتواك محفوظ على جهازك، ولا شيء
          فُقد.
        </p>
        <div className="crash-actions">
          <button type="button" className="btn btn--ink" onClick={this.retry}>
            أعد المحاولة
          </button>
          <button type="button" className="btn btn--ghost" onClick={this.goHome}>
            العودة إلى البداية
          </button>
        </div>
      </main>
    )
  }
}
