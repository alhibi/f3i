import type { WorldCountry } from '../lib/worldTypes'
import { countryHeadword } from '../lib/world'
import { SpeakerIcon } from './Icons'

type Props = {
  country: WorldCountry
  speaking: boolean
  canSpeak: boolean
  onSpeak: (country: WorldCountry) => void
}

/**
 * One line of the atlas ledger: the German name in its display serif with
 * the coloured article, then the Arabic name and its pronunciation in copper.
 */
export function CountryRow({ country, speaking, canSpeak, onSpeak }: Props) {
  return (
    <li className={`country-row${speaking ? ' is-speaking' : ''}`}>
      <span className="country-main">
        <span className="country-de" dir="ltr" lang="de">
          {country.article && (
            <span className={`country-art country-art--${country.article}`}>
              {country.article}
            </span>
          )}
          {country.article ? ' ' : ''}
          {countryHeadword(country)}
        </span>
        <span className="country-sub">
          <span className="country-ar">{country.ar}</span>
          <span className="country-sep" aria-hidden="true">
            ·
          </span>
          <span className="country-say">{country.say}</span>
          {country.plural && <span className="country-plural">جمع</span>}
        </span>
        {country.note && (
          <span className="country-note" lang="ar">
            {country.note}
          </span>
        )}
      </span>
      {canSpeak && (
        <button
          type="button"
          className={`country-speak${speaking ? ' is-speaking' : ''}`}
          onClick={() => onSpeak(country)}
          aria-label={`انطق ${country.article ? `${country.article} ` : ''}${countryHeadword(country)}`}
        >
          <SpeakerIcon size={16} />
        </button>
      )}
    </li>
  )
}
