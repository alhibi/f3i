import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { setWorldFocus } from '../lib/worldFocus'
import type { GlobalHit } from '../lib/globalSearch'
import { ChevronLeftIcon } from './Icons'

type Props = {
  hit: GlobalHit
}

/**
 * A result row for the non-verb sections. The accessible name is the visible
 * title and gloss; no aria-label is added, so voice control can read it.
 */
export function GlobalResultRow({ hit }: Props) {
  return (
    <div className="verb-row global-row">
      <button
        type="button"
        className="verb-row-main global-row-main"
        data-focus-key={`${hit.section}:${hit.id}`}
        onClick={() => {
          haptic(6)
          if (hit.focus) setWorldFocus(hit.focus)
          go(hit.path)
        }}
      >
        <span className="verb-row-text global-row-text">
          <span
            className="global-row-title"
            dir={hit.ltr ? 'ltr' : undefined}
            lang={hit.ltr ? 'de' : undefined}
          >
            {hit.title}
          </span>
          <span className="verb-row-ar global-row-gloss">{hit.gloss}</span>
        </span>
        <span className="verb-row-meta">
          {hit.meta && <span className="global-row-meta">{hit.meta}</span>}
          <ChevronLeftIcon size={17} className="verb-row-chevron" />
        </span>
      </button>
    </div>
  )
}
