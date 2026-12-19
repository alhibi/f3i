import type { WorldAnimal } from '../lib/worldTypes'
import { animalWithArticle } from '../lib/world'
import { SpeakerIcon } from './Icons'

type Props = {
  animal: WorldAnimal
  speaking: boolean
  canSpeak: boolean
  onSpeak: (animal: WorldAnimal) => void
}

function PawMark() {
  return (
    <svg
      className="animal-paw"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="12" cy="15.8" rx="4.4" ry="3.5" />
      <ellipse cx="6.5" cy="11.4" rx="1.8" ry="2.1" transform="rotate(-18 6.5 11.4)" />
      <ellipse cx="10" cy="7.7" rx="1.8" ry="2.2" />
      <ellipse cx="14" cy="7.7" rx="1.8" ry="2.2" />
      <ellipse cx="17.5" cy="11.4" rx="1.8" ry="2.1" transform="rotate(18 17.5 11.4)" />
    </svg>
  )
}

/**
 * One specimen line of the bestiary: the German name in its display serif
 * with the coloured article, the Arabic name and pronunciation, then the
 * animal group, kind and plural on a fine ruled label.
 */
export function AnimalRow({ animal, speaking, canSpeak, onSpeak }: Props) {
  return (
    <li className={`animal-row${speaking ? ' is-speaking' : ''}`}>
      <span className="animal-main">
        <span className="animal-de" dir="ltr" lang="de">
          <span className={`animal-art animal-art--${animal.article}`}>
            {animal.article}
          </span>{' '}
          {animal.de}
        </span>
        <span className="animal-sub">
          <span className="animal-ar">{animal.ar}</span>
          <span className="animal-sep" aria-hidden="true">
            ·
          </span>
          <span className="animal-say">{animal.say}</span>
        </span>
        <span className="animal-meta">
          <span className="animal-family">
            <PawMark />
            {animal.family}
          </span>
          <span className="animal-dot" aria-hidden="true">
            ·
          </span>
          <span className="animal-kind">{animal.kind}</span>
          {animal.plural && (
            <>
              <span className="animal-dot" aria-hidden="true">
                ·
              </span>
              <span className="animal-plural">
                الجمع: <bdi lang="de" dir="ltr">{animal.plural}</bdi>
              </span>
            </>
          )}
        </span>
        {animal.note && (
          <span className="animal-note" lang="ar">
            {animal.note}
          </span>
        )}
      </span>
      {canSpeak && (
        <button
          type="button"
          className={`animal-speak${speaking ? ' is-speaking' : ''}`}
          onClick={() => onSpeak(animal)}
          aria-label={`انطق ${animalWithArticle(animal)}`}
        >
          <SpeakerIcon size={16} />
        </button>
      )}
    </li>
  )
}
