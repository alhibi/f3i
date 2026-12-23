import type { Noun } from '../lib/nounTypes'
import { PLURAL_PATTERN, pluralPattern, pluralPhrase } from '../lib/nouns'
import { ChevronLeftIcon } from './Icons'

type Props = {
  noun: Noun
  onOpen: () => void
}

/** The same row language as VerbRow, with article and plural in view. */
export function NounRow({ noun, onOpen }: Props) {
  return (
    <div className="verb-row noun-row">
      <button
        type="button"
        className="verb-row-main"
        data-focus-key={`noun:${noun.id}`}
        onClick={onOpen}
      >
        <span className="verb-row-text">
          <span className="verb-row-de noun-row-de" dir="ltr" lang="de">
            <span className="noun-row-art">{noun.article}</span> {noun.lemma}
          </span>
          <span className="verb-row-ar noun-row-ar">
            {noun.ar}
            <span className="noun-row-sep" aria-hidden="true">
              {' · '}
            </span>
            <bdi className="noun-row-plural" dir="ltr" lang="de">
              {pluralPhrase(noun)}
            </bdi>
          </span>
        </span>
        <span className="verb-row-meta">
          <bdi
            className="noun-row-pattern"
            dir="ltr"
            lang="de"
            title={PLURAL_PATTERN[pluralPattern(noun)].de}
          >
            {PLURAL_PATTERN[pluralPattern(noun)].short}
          </bdi>
          <span className={`level level--${noun.level.toLowerCase()}`}>
            {noun.level}
          </span>
          <ChevronLeftIcon size={17} className="verb-row-chevron" />
        </span>
      </button>
    </div>
  )
}
