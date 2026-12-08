import type { Adjective } from '../lib/adjectiveTypes'
import { ChevronLeftIcon } from './Icons'

type Props = {
  adjective: Adjective
  onOpen: () => void
}

/** The same row language as VerbRow, for the adjective index. */
export function AdjectiveRow({ adjective, onOpen }: Props) {
  return (
    <div className="verb-row">
      <button
        type="button"
        className="verb-row-main"
        data-focus-key={`adjective:${adjective.id}`}
        onClick={onOpen}
      >
        <span className="verb-row-text">
          <span className="verb-row-de" dir="ltr" lang="de">
            {adjective.id}
          </span>
          <span className="verb-row-ar">{adjective.ar}</span>
        </span>
        <span className="verb-row-meta">
          <span className={`level level--${adjective.level.toLowerCase()}`}>
            {adjective.level}
          </span>
          <ChevronLeftIcon size={17} className="verb-row-chevron" />
        </span>
      </button>
    </div>
  )
}
