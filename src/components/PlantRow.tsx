import type { WorldPlant } from '../lib/worldTypes'
import { plantWithArticle } from '../lib/world'
import { SpeakerIcon } from './Icons'

type Props = {
  plant: WorldPlant
  speaking: boolean
  canSpeak: boolean
  onSpeak: (plant: WorldPlant) => void
}

function LeafMark() {
  return (
    <svg
      className="plant-leaf"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 4C11 4 5 8 5 15c0 1.7.5 3.2 1.3 4.4 1.2.6 2.6 1 4 1 6.6 0 10.3-5.6 9.7-16.4Z" />
      <path
        d="M4.5 20.5c2.6-5 6.2-8.4 11-10.8"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * One specimen line of the herbarium: the German name in its display serif
 * with the coloured article, the Arabic name and pronunciation, then the
 * botanical family, growth type and plural on a fine ruled label.
 */
export function PlantRow({ plant, speaking, canSpeak, onSpeak }: Props) {
  return (
    <li className={`plant-row${speaking ? ' is-speaking' : ''}`}>
      <span className="plant-main">
        <span className="plant-de" dir="ltr" lang="de">
          <span className={`plant-art plant-art--${plant.article}`}>
            {plant.article}
          </span>{' '}
          {plant.de}
        </span>
        <span className="plant-sub">
          <span className="plant-ar">{plant.ar}</span>
          <span className="plant-sep" aria-hidden="true">
            ·
          </span>
          <span className="plant-say">{plant.say}</span>
        </span>
        <span className="plant-meta">
          <span className="plant-family">
            <LeafMark />
            {plant.family}
          </span>
          <span className="plant-dot" aria-hidden="true">
            ·
          </span>
          <span className="plant-kind">{plant.kind}</span>
          {plant.plural && (
            <>
              <span className="plant-dot" aria-hidden="true">
                ·
              </span>
              <span className="plant-plural">
                الجمع: <bdi lang="de" dir="ltr">{plant.plural}</bdi>
              </span>
            </>
          )}
        </span>
        {plant.note && (
          <span className="plant-note" lang="ar">
            {plant.note}
          </span>
        )}
      </span>
      {canSpeak && (
        <button
          type="button"
          className={`plant-speak${speaking ? ' is-speaking' : ''}`}
          onClick={() => onSpeak(plant)}
          aria-label={`انطق ${plantWithArticle(plant)}`}
        >
          <SpeakerIcon size={16} />
        </button>
      )}
    </li>
  )
}
