import { useMemo, useRef, useState } from 'react'
import { SpeakerIcon } from './Icons'
import {
  PolyCategoryGlyph,
  PolyCheckIcon,
  PolyDeckIcon,
  PolyFlipIcon,
  PolyShuffleIcon,
} from './PolyglotIcons'
import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import {
  polyglotCountWord,
  polyglotKnownCount,
} from '../lib/polyglot'
import { localDateKey } from '../lib/polyglotDaily'
import {
  applyFlashcard,
  FLASHCARD_XP,
  type PolyglotProgress,
} from '../lib/polyglotProgress'
import { shuffled } from '../lib/polyglotQuiz'
import type { PolyglotLanguage } from '../lib/polyglotTypes'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

type Props = {
  canSpeak: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
  progress: PolyglotProgress
  onCommit: (next: PolyglotProgress) => void
  /** Missed quiz phrases to review first; null means the whole shelf. */
  reviewIds: readonly string[] | null
  onExitReview: () => void
}

/**
 * بطاقات الجيب: a physical deck on the desk. The front holds the Arabic
 * phrase alone; flipping the card reveals the five languages with their
 * always-shown pronunciation and voice taps.
 */
export function PolyglotFlashcards({
  canSpeak,
  speaking,
  speak,
  progress,
  onCommit,
  reviewIds,
  onExitReview,
}: Props) {
  // The studio remounts this deck with a new key whenever the review queue
  // changes, so the initializer always sees the right set of cards.
  const reviewSource = useMemo(() => {
    if (!reviewIds || reviewIds.length === 0) return []
    return POLYGLOT_ENTRIES.filter((item) => reviewIds.includes(item.id))
  }, [reviewIds])
  const inReview = reviewSource.length > 0
  const baseEntries = inReview ? reviewSource : POLYGLOT_ENTRIES
  const [deck, setDeck] = useState(() => shuffled(baseEntries))
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const coverRef = useRef<HTMLButtonElement>(null)
  const flipBackRef = useRef<HTMLButtonElement>(null)
  const entry = deck[pos]
  const knownSet = useMemo(() => new Set(progress.known), [progress.known])
  const knownCount = useMemo(
    () => polyglotKnownCount(progress.known),
    [progress.known],
  )
  const category = entry
    ? POLYGLOT_CATEGORIES.find((item) => item.id === entry.category)
    : null
  if (!entry) return null
  const known = knownSet.has(entry.id)

  function advance(knownAnswer: boolean) {
    if (!entry) return
    haptic(knownAnswer ? 8 : 4)
    const outcome = applyFlashcard(
      progress,
      entry.id,
      knownAnswer,
      localDateKey(new Date()),
    )
    onCommit(outcome.progress)
    setFlipped(false)
    setPos((previous) => (previous + 1) % deck.length)
  }

  function reshuffle() {
    haptic(6)
    setDeck(shuffled(baseEntries))
    setPos(0)
    setFlipped(false)
  }

  function flipToBack() {
    haptic(5)
    setFlipped(true)
    window.requestAnimationFrame(() => flipBackRef.current?.focus())
  }

  function flipToFront() {
    setFlipped(false)
    window.requestAnimationFrame(() => coverRef.current?.focus())
  }

  return (
    <div className="poly-flash">
      <div className="poly-flash__head">
        <div>
          <p className="poly-flash__kicker">
            <PolyDeckIcon />{' '}
            {inReview ? 'مراجعة أخطاء التحدي' : 'بطاقات الجيب'}
          </p>
          <p className="poly-flash__count">
            البطاقة {num(pos + 1)} من {num(deck.length)} · أتقنت{' '}
            {num(knownCount)}
          </p>
        </div>
        <button
          type="button"
          className="poly-flash__shuffle"
          onClick={reshuffle}
          aria-label="اخلط البطاقات من جديد"
        >
          <PolyShuffleIcon /> خلط
        </button>
      </div>
      {inReview && (
        <div className="poly-flash__review">
          <span>
            راجع الآن {num(deck.length)} {polyglotCountWord(deck.length)} من
            أخطاء آخر تحدٍّ.
          </span>
          <button
            type="button"
            className="poly-flash__all"
            onClick={onExitReview}
          >
            كل البطاقات
          </button>
        </div>
      )}
      <div className="poly-flash__meter" aria-hidden="true">
        <i style={{ width: `${((pos + 1) / deck.length) * 100}%` }} />
      </div>

      <div className={`poly-flash__card${flipped ? ' is-flipped' : ''}`}>
        <div className="poly-flash__inner">
          <div
            className="poly-flash__face poly-flash__face--front"
            inert={flipped}
          >
            <button
              ref={coverRef}
              type="button"
              className="poly-flash__cover"
              onClick={flipToBack}
              aria-label={`اقلب البطاقة لكشف لغات «${entry.ar}»`}
            >
              <span className="poly-flash__top">
                {category && (
                  <span className="poly-flash__field">
                    <PolyCategoryGlyph id={category.id} />
                    {category.name}
                  </span>
                )}
                {known && (
                  <span className="poly-flash__known">
                    <PolyCheckIcon /> أتقنتها
                  </span>
                )}
              </span>
              <span className="poly-flash__ar" lang="ar">
                {entry.ar}
              </span>
              <span className="poly-flash__hint">
                <PolyFlipIcon /> اضغط لكشف اللغات الخمس
              </span>
            </button>
          </div>

          <div
            className="poly-flash__face poly-flash__face--back"
            inert={!flipped}
          >
            <div className="poly-flash__back-head">
              <span className="poly-flash__back-ar" lang="ar">
                {entry.ar}
              </span>
              <button
                ref={flipBackRef}
                type="button"
                className="poly-flash__flip-back"
                onClick={flipToFront}
                aria-label="اقلب البطاقة إلى الوجه"
              >
                <PolyFlipIcon />
              </button>
            </div>
            <ul className="poly-flash__langs">
              {POLYGLOT_LANGUAGES.map((lang) => {
                const translation = entry.tr[lang.id]
                const key = `flash:${entry.id}:${lang.id}`
                const active = speaking === key
                const body = (
                  <>
                    <span className="poly-flash__lang-meta">
                      <i className="poly-flash__dot" aria-hidden="true" />
                      <span
                        className="poly-flash__lang-name"
                        lang={lang.htmlLang}
                        dir="ltr"
                      >
                        {lang.name}
                      </span>
                      {canSpeak && (
                        <SpeakerIcon size={12} className="poly-flash__speaker" />
                      )}
                    </span>
                    <span
                      className="poly-flash__text"
                      lang={lang.htmlLang}
                      dir="ltr"
                    >
                      {translation.text}
                    </span>
                    <span className="poly-flash__say">{translation.say}</span>
                  </>
                )
                return (
                  <li
                    key={lang.id}
                    className={`poly-flash__lang poly-${lang.id}${
                      active ? ' is-speaking' : ''
                    }`}
                  >
                    {canSpeak ? (
                      <button
                        type="button"
                        className="poly-flash__play"
                        aria-label={`استمع إلى «${translation.text}» — ${translation.say} — ${lang.arName}`}
                        onClick={() => {
                          haptic(5)
                          speak(key, translation.text, lang)
                        }}
                      >
                        {body}
                      </button>
                    ) : (
                      <div className="poly-flash__play is-static">{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="poly-flash__controls">
        <button
          type="button"
          className="poly-flash__again"
          onClick={() => advance(false)}
        >
          أراجعها لاحقًا
        </button>
        <button
          type="button"
          className="poly-flash__know"
          onClick={() => advance(true)}
        >
          <PolyCheckIcon />
          {known ? 'أتقنتها · التالية' : `أعرفها · +${num(FLASHCARD_XP)}`}
        </button>
      </div>
    </div>
  )
}
