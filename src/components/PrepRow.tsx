import type { Preposition } from '../lib/prepTypes'
import { PREP_CASE } from '../lib/prepositions'
import { ChevronLeftIcon } from './Icons'

type Props = {
  prep: Preposition
  onOpen: () => void
}

export function PrepRow({ prep, onOpen }: Props) {
  return (
    <div className="verb-row prep-row">
      <button
        type="button"
        className="verb-row-main"
        data-focus-key={`preposition:${prep.id}`}
        onClick={onOpen}
      >
        <span className="verb-row-text">
          <span className="verb-row-de prep-row-de" dir="ltr" lang="de">
            {prep.lemma}
          </span>
          <span className="verb-row-ar prep-row-ar">{prep.gloss}</span>
        </span>
        <span className="verb-row-meta">
          <span className={`prep-case-pill prep-case-pill--${prep.group}`}>
            {PREP_CASE[prep.group].short}
          </span>
          <ChevronLeftIcon size={17} className="verb-row-chevron" />
        </span>
      </button>
    </div>
  )
}
