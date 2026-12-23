import type { CSSProperties } from 'react'
import { BrandMark } from './BrandMark'
import {
  CARD_EDITIONS,
  cardNameScale,
  type IdCardData,
  type CardMotifId,
} from '../lib/idCard'

export function CardMotif({ id }: { id: CardMotifId }) {
  const common = {
    viewBox: '0 0 120 120',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
  }
  switch (id) {
    case 'flame':
      return (
        <svg {...common}>
          <path d="M60 12c5 15 21 24 25 42 4 18-6 36-25 36S31 74 35 56c2-9 8-15 14-21 1 9 4 14 8 17 0-15 1-28 3-40Z" />
          <path d="M60 52c3 8 10 13 11 22 1 9-4 16-11 16s-12-7-11-16c1-7 6-11 11-22Z" opacity="0.65" />
          <path d="M31 100h58" opacity="0.5" />
        </svg>
      )
    case 'star':
      return (
        <svg {...common}>
          <path d="M60 8c4 26 22 48 52 52-30 4-48 26-52 52-4-26-22-48-52-52C38 56 56 34 60 8Z" />
          <path d="M24 24c14 9 26 22 36 36 10-14 22-27 36-36M24 96c14-9 26-22 36-36 10 14 22 27 36 36" opacity="0.55" />
          <circle cx="60" cy="60" r="7" />
        </svg>
      )
    case 'moon':
      return (
        <svg {...common}>
          <path d="M74 16a46 46 0 1 0 28 76A40 40 0 0 1 74 16Z" />
          <path d="M84 30c2 9 8 15 17 17-9 2-15 8-17 17-2-9-8-15-17-17 9-2 15-8 17-17Z" opacity="0.7" />
          <circle cx="22" cy="34" r="2.4" fill="currentColor" stroke="none" opacity="0.6" />
        </svg>
      )
    case 'alps':
      return (
        <svg {...common}>
          <path d="M8 96 40 42l16 25 12-17 36 46H8Z" />
          <path d="m40 42 5 22 8 1 3-3M58 67l4-11 6 2 4 5M70 60l5 3" opacity="0.6" />
          <path d="M20 82c10-5 20-5 30 0s20 5 34 0" opacity="0.5" />
        </svg>
      )
    case 'wave':
      return (
        <svg {...common}>
          <path d="M8 42c10-10 20-10 30 0s20 10 30 0 20-10 30 0 14 8 20 2" />
          <path d="M8 62c10-10 20-10 30 0s20 10 30 0 20-10 30 0 14 8 20 2" opacity="0.8" />
          <path d="M8 82c10-10 20-10 30 0s20 10 30 0 20-10 30 0 14 8 20 2" opacity="0.55" />
        </svg>
      )
    case 'sun':
    default:
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="18" />
          <circle cx="60" cy="60" r="28" opacity="0.5" />
          <circle cx="60" cy="60" r="38" opacity="0.25" />
          {Array.from({ length: 16 }, (_, index) => {
            const angle = (index * Math.PI * 2) / 16
            const inner = 44
            const outer = index % 2 === 0 ? 55 : 50
            return (
              <line
                key={index}
                x1={60 + Math.cos(angle) * inner}
                y1={60 + Math.sin(angle) * inner}
                x2={60 + Math.cos(angle) * outer}
                y2={60 + Math.sin(angle) * outer}
                strokeWidth={index % 2 === 0 ? 2 : 1.2}
              />
            )
          })}
        </svg>
      )
  }
}

function ContactlessWave() {
  return (
    <svg
      className="id-card__wave"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8.5 7.5a6.4 6.4 0 0 1 0 9" />
      <path d="M12 4.8a10.2 10.2 0 0 1 0 14.4" />
      <path d="M15.5 2.4a13.6 13.6 0 0 1 0 19.2" />
    </svg>
  )
}

function editionOf(data: IdCardData) {
  return CARD_EDITIONS.find((item) => item.id === data.edition) ?? CARD_EDITIONS[0]
}

function faceAttrs(data: IdCardData) {
  return {
    'data-card-theme': data.theme,
    'data-card-metal': data.metal,
    'data-finish': data.finish,
    'data-layout': data.layout,
    'data-type-style': data.typeStyle,
  }
}

function CardFront({
  data,
  serial,
  ariaHidden,
}: {
  data: IdCardData
  serial: string
  ariaHidden?: boolean
}) {
  const edition = editionOf(data)
  const name = data.name.trim()
  const displayName = name || 'اسمك هنا'
  const role = data.role.trim()
  const city = data.city.trim()
  const latin = data.latinName.trim()
  const motto = data.motto.trim()
  const word = data.favoriteWord.trim()
  const serialText = serial.trim() || '···· ···· ··'
  const nameStyle = { '--name-scale': cardNameScale(displayName) } as CSSProperties

  return (
    <div
      className="id-card id-card--front"
      dir="rtl"
      aria-hidden={ariaHidden || undefined}
      {...faceAttrs(data)}
    >
      <span className="id-card__band" aria-hidden="true" />
      <span className="id-card__pattern" aria-hidden="true" />
      <span className="id-card__sheen" aria-hidden="true" />
      <span className="id-card__motif" aria-hidden="true">
        <CardMotif id={data.motif} />
      </span>

      <div className="id-card__content">
        <header className="id-card__top">
          <div className="id-card__brand">
            <BrandMark className="id-card__mark" title="K3" />
            <span className="id-card__issuer" dir="ltr">
              <b>K3</b>
              <i>{edition.de}</i>
            </span>
          </div>
          <div className="id-card__tech" aria-hidden="true">
            <span className="id-card__chip" />
            <ContactlessWave />
          </div>
        </header>

        <div className="id-card__identity">
          {role && <p className="id-card__role">{role}</p>}
          <p
            className={`id-card__name${name ? '' : ' is-placeholder'}`}
            style={nameStyle}
          >
            {displayName}
          </p>
          {latin && (
            <p className="id-card__latin">
              <bdi dir="ltr" lang="de">
                {latin}
              </bdi>
            </p>
          )}
          {data.showMotto && motto && (
            <p className="id-card__motto">“{motto}”</p>
          )}
        </div>

        <footer className="id-card__bottom">
          <div className="id-card__meta">
            {data.showLevel && (
              <span className="id-card__meta-item">
                <i>STUFE</i>
                <b dir="ltr">{data.level}</b>
              </span>
            )}
            {data.showCity && city && (
              <span className="id-card__meta-item">
                <i>ORT</i>
                <b>
                  <bdi>{city}</bdi>
                </b>
              </span>
            )}
            <span className="id-card__meta-item">
              <i>SEIT</i>
              <b dir="ltr">{data.since}</b>
            </span>
            {data.showFavoriteWord && word && (
              <span className="id-card__meta-item id-card__meta-item--word">
                <i>WORT</i>
                <b>
                  <bdi dir="ltr" lang="de">
                    {word}
                  </bdi>
                </b>
              </span>
            )}
          </div>
          <p className="id-card__serial">
            <span>N°</span> <bdi dir="ltr">{serialText}</bdi>
          </p>
        </footer>
      </div>
    </div>
  )
}

function CardBack({
  data,
  serial,
  ariaHidden,
}: {
  data: IdCardData
  serial: string
  ariaHidden?: boolean
}) {
  const edition = editionOf(data)
  const name = data.name.trim()
  const sign = data.latinName.trim() || name || 'K3'
  const serialText = serial.trim() || '····'
  const note = data.backNote.trim()

  return (
    <div
      className="id-card id-card--back"
      dir="rtl"
      aria-hidden={ariaHidden || undefined}
      {...faceAttrs(data)}
    >
      <span className="id-card__pattern" aria-hidden="true" />
      <span className="id-card__motif" aria-hidden="true">
        <CardMotif id={data.motif} />
      </span>
      <div className="id-card__stripe" aria-hidden="true" />
      <div className="id-card__back">
        <div className="id-card__signrow">
          <span className="id-card__sign" dir="auto">
            {sign}
          </span>
          <span className="id-card__numbox" dir="ltr">
            {serialText}
          </span>
        </div>
        <p
          className={`id-card__backnote${note ? '' : ' is-default'}`}
          dir={note ? 'auto' : 'ltr'}
          lang={note ? undefined : 'de'}
        >
          {note || 'Klang · Kontext · Kultur'}
        </p>
        <div className="id-card__backfoot">
          <div className="id-card__backbrand">
            <BrandMark className="id-card__mark" title="K3" />
            <span className="id-card__backissuer" dir="ltr">
              K3 · {edition.de}
            </span>
          </div>
          <div className="id-card__fine" dir="ltr">
            <span>MEMBER CARD · NICHT ZUM BEZAHLEN</span>
            <span>GÜLTIG, SOLANGE DU LERNST</span>
          </div>
        </div>
      </div>
    </div>
  )
}

type StageProps = {
  data: IdCardData
  serial?: string
  flipped?: boolean
  /** Decorative cards are hidden from assistive tech. */
  decorative?: boolean
  className?: string
}

export function IdCardStage({
  data,
  serial = '',
  flipped = false,
  decorative = false,
  className,
}: StageProps) {
  return (
    <div
      className={className ? `id-card-frame ${className}` : 'id-card-frame'}
      aria-hidden={decorative || undefined}
    >
      <div
        className="id-card-stage"
        data-flipped={flipped ? 'true' : 'false'}
      >
        <div className="id-card-flip">
          <CardFront data={data} serial={serial} ariaHidden={flipped} />
          <CardBack data={data} serial={serial} ariaHidden={!flipped} />
        </div>
      </div>
    </div>
  )
}
