import { useEffect, useState } from 'react'
import { SpeakerIcon } from './Icons'
import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import { dailyDateParts, dailyEntry, localDateKey } from '../lib/polyglotDaily'
import type { PolyglotLanguage } from '../lib/polyglotTypes'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

type Props = {
  canSpeak: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
}

/**
 * The daily tear-off sheet: one phrase chosen by the local calendar day,
 * with a date stub and the five languages stacked in tinted bands.
 */
export function PolyglotDailyCard({ canSpeak, speaking, speak }: Props) {
  // The visitor's own local day, read once when the sheet opens and then
  // rolled over just after midnight if the tab stays open.
  const [today, setToday] = useState(() => new Date())
  useEffect(() => {
    const now = new Date()
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1,
    )
    const timer = window.setTimeout(
      () => setToday(new Date()),
      Math.max(1000, nextMidnight.getTime() - now.getTime()),
    )
    return () => window.clearTimeout(timer)
  }, [today])
  const dayKey = localDateKey(today)
  const parts = dailyDateParts(today)
  const entry = dailyEntry(POLYGLOT_ENTRIES, dayKey)
  if (!entry) return null
  const category = POLYGLOT_CATEGORIES.find((item) => item.id === entry.category)

  return (
    <article className="poly-daily" aria-label={`عبارة اليوم: ${entry.ar}`}>
      <header className="poly-daily__head">
        <div className="poly-daily__stub" aria-hidden="true">
          <span className="poly-daily__weekday">{parts.weekday}</span>
          <b className="poly-daily__day">{num(parts.day)}</b>
          <span className="poly-daily__month">{parts.month}</span>
        </div>
        <div className="poly-daily__intro">
          <p className="poly-daily__eyebrow">عبارة اليوم</p>
          <p className="poly-daily__hint">
            عبارة جديدة كل يوم بخمس لغات. اقرأها، ثم اضغط على أي لغة لتسمعها
            بصوت جهازك.
          </p>
          {category && (
            <span className="poly-daily__field">{category.name}</span>
          )}
        </div>
      </header>

      <h3 className="poly-daily__ar" lang="ar">
        {entry.ar}
      </h3>

      <ul className="poly-daily__langs">
        {POLYGLOT_LANGUAGES.map((lang) => {
          const translation = entry.tr[lang.id]
          const key = `daily:${entry.id}:${lang.id}`
          const active = speaking === key
          const body = (
            <>
              <span className="poly-daily__meta">
                <i className="poly-daily__dot" aria-hidden="true" />
                <span
                  className="poly-daily__lang-name"
                  lang={lang.htmlLang}
                  dir="ltr"
                >
                  {lang.name}
                </span>
                {canSpeak && (
                  <SpeakerIcon size={12} className="poly-daily__speaker" />
                )}
              </span>
              <span
                className="poly-daily__text"
                lang={lang.htmlLang}
                dir="ltr"
              >
                {translation.text}
              </span>
              <span className="poly-daily__say">{translation.say}</span>
            </>
          )
          return (
            <li
              key={lang.id}
              className={`poly-daily__lang poly-${lang.id}${
                active ? ' is-speaking' : ''
              }`}
            >
              {canSpeak ? (
                <button
                  type="button"
                  className="poly-daily__play"
                  aria-label={`استمع إلى «${translation.text}» — ${translation.say} — ${lang.arName}`}
                  onClick={() => {
                    haptic(5)
                    speak(key, translation.text, lang)
                  }}
                >
                  {body}
                </button>
              ) : (
                <div className="poly-daily__play is-static">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </article>
  )
}
