import { goBack } from '../lib/route'

type Props = {
  title: string
  text: string
  cta: string
  fallback: string
}

/** One shared not-found screen for every detail route. */
export function MissingScreen({ title, text, cta, fallback }: Props) {
  return (
    <main className="screen screen--missing">
      <div className="missing">
        <span className="empty-mark" aria-hidden="true">
          ؟
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
        <button
          type="button"
          className="btn btn--ink"
          onClick={() => goBack(fallback)}
        >
          {cta}
        </button>
      </div>
    </main>
  )
}

type LoadErrorProps = {
  title: string
  text: string
  retry: () => void
  cta: string
  fallback: string
}

/**
 * A lazy chunk that fails to download is not a missing page. Keep the route
 * alive with a retry action instead of telling the visitor the item is gone.
 */
export function LoadErrorScreen({
  title,
  text,
  retry,
  cta,
  fallback,
}: LoadErrorProps) {
  return (
    <main className="screen screen--missing">
      <div className="missing" role="alert">
        <span className="empty-mark" aria-hidden="true">
          !
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="missing-actions">
          <button type="button" className="btn btn--ink" onClick={retry}>
            إعادة المحاولة
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => goBack(fallback)}
          >
            {cta}
          </button>
        </div>
      </div>
    </main>
  )
}
