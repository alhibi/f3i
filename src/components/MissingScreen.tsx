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
