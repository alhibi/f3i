import type { ReactNode } from 'react'
import type { Verb } from '../lib/types'
import { verbLemma } from '../lib/reflexive'
import { ChevronLeftIcon } from './Icons'

type Props = {
  verb: Verb
  onOpen: () => void
  trailing?: ReactNode
  /** Why the row matched, e.g. the conjugated form and its tense. */
  hint?: ReactNode
}

export function VerbRow({ verb, onOpen, trailing, hint }: Props) {
  return (
    <div className="verb-row">
      <button
        type="button"
        className="verb-row-main"
        data-focus-key={`verb:${verb.inf}`}
        onClick={onOpen}
      >
        <span className="verb-row-text">
          <span className="verb-row-de" dir="ltr" lang="de">
            {verbLemma(verb)}
          </span>
          <span className="verb-row-ar">{verb.ar}</span>
          {hint && <span className="verb-row-hint">{hint}</span>}
        </span>
        <span className="verb-row-meta">
          <span className={`level level--${verb.level.toLowerCase()}`}>{verb.level}</span>
          <ChevronLeftIcon size={17} className="verb-row-chevron" />
        </span>
      </button>
      {trailing}
    </div>
  )
}
