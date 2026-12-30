import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { BrandLockup, BrandWords } from '../components/BrandLockup'
import { InstallHelp } from '../components/InstallHelp'
import { InstallIcon, SpeakerIcon } from '../components/Icons'
import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import {
  polyglotCountFor,
  polyglotEntriesFor,
  type PolyglotFilter,
} from '../lib/polyglot'
import type {
  PolyglotCategoryId,
  PolyglotEntry,
  PolyglotLanguage,
  PolyglotTranslation,
} from '../lib/polyglotTypes'
import { useInstall } from '../lib/install'
import { haptic, speechSupported } from '../lib/speech'
import { num } from '../lib/text'

const SAY_KEY = 'f3i:polyglot:say'

/** The opening words of the greeting strip, one per language and phrase. */
const RIBBON_TOKENS = polyglotEntriesFor('greetings')
  .slice(0, 5)
  .flatMap((entry) =>
    POLYGLOT_LANGUAGES.map((lang) => ({
      key: `${entry.id}:${lang.id}`,
      lang: lang.id,
      htmlLang: lang.htmlLang,
      text: entry.tr[lang.id].text,
    })),
  )

/** Y of row `row` in the 240×200 hero fan, spread across the language rows. */
function heroRowY(row: number): number {
  const count = POLYGLOT_LANGUAGES.length
  return count > 1 ? 24 + (row * 152) / (count - 1) : 100
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function readSayPreference(): boolean {
  try {
    return window.localStorage.getItem(SAY_KEY) !== 'off'
  } catch {
    return true
  }
}

/**
 * Speaks one translation in its own language with the best local voice the
 * browser offers. No network and no account: speechSynthesis only.
 */
function useLanguageSpeech(): {
  supported: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
} {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const supported = useMemo(() => speechSupported(), [])
  const runRef = useRef(0)
  const timerRef = useRef(0)

  useEffect(
    () => () => {
      runRef.current += 1
      window.clearTimeout(timerRef.current)
      if (supported) window.speechSynthesis.cancel()
    },
    [supported],
  )

  const speak = useCallback(
    (key: string, text: string, lang: PolyglotLanguage) => {
      if (!supported) return
      const synth = window.speechSynthesis
      synth.cancel()
      const run = ++runRef.current
      const normalise = (tag: string) => tag.replace('_', '-').toLowerCase()
      const wanted = normalise(lang.speechLang)
      const voices = synth.getVoices()
      const voice =
        voices.find((item) => normalise(item.lang) === wanted) ??
        voices.find((item) =>
          normalise(item.lang).startsWith(lang.htmlLang.toLowerCase()),
        )
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang.speechLang
      utterance.rate = 0.88
      utterance.pitch = 1
      if (voice) utterance.voice = voice
      const done = () => {
        if (runRef.current !== run) return
        window.clearTimeout(timerRef.current)
        setSpeaking(null)
      }
      utterance.onend = done
      utterance.onerror = done
      // Some browsers never fire end/error when no voice is installed; the
      // fallback timer keeps the row from staying lit forever.
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(
        done,
        Math.min(12000, 2600 + text.length * 140),
      )
      setSpeaking(key)
      synth.speak(utterance)
    },
    [supported],
  )

  return { supported, speaking, speak }
}

/** A small engraved glyph for each daily field. */
function PolyCategoryGlyph({ id }: { id: PolyglotCategoryId }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
  }
  switch (id) {
    case 'greetings':
      return (
        <svg {...common}>
          <path d="M3.6 17.2h16.8" />
          <path d="M7.2 17.2a4.8 4.8 0 0 1 9.6 0" />
          <path d="M12 4.2v2.5M5.4 7.4l1.8 1.8M18.6 7.4l-1.8 1.8M2.8 12.6h2M19.2 12.6h2" />
        </svg>
      )
    case 'street':
      return (
        <svg {...common}>
          <path d="M12 3.6v16.8" />
          <path d="M12 6.2h6.2l2.1 2.5-2.1 2.5H12" />
          <path d="M12 12.8H5.8L3.7 15.3l2.1 2.5H12" />
        </svg>
      )
    case 'home':
      return (
        <svg {...common}>
          <path d="M3.8 11.7 12 4.4l8.2 7.3" />
          <path d="M6.2 10.2v8.6h11.6v-8.6" />
          <path d="M10.1 18.8v-4.7h3.8v4.7" />
        </svg>
      )
    case 'friends':
      return (
        <svg {...common}>
          <path d="M4.2 6.2h8.4a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H8.2l-2.9 2.2v-2.2h-1a2 2 0 0 1-2-2V8.2a2 2 0 0 1 2-2Z" />
          <path d="M17 8.4h.8a2 2 0 0 1 2 2v3.4a2 2 0 0 1-2 2h-.8v2.1l-2.7-2.1h-2.6" />
        </svg>
      )
  }
}

type PhraseCardProps = {
  entry: PolyglotEntry
  index: number
  showSay: boolean
  canSpeak: boolean
  speaking: string | null
  onSpeak: (key: string, text: string, lang: PolyglotLanguage) => void
}

/**
 * One Arabic phrase on the right, five razor-thin coloured threads through the
 * gutter, five equal translation rows stacked on the left. The threads are a
 * single SVG stretched to the card height with non-scaling strokes, so the
 * geometry stays exact at every width: the hub anchor is the vertical centre
 * (y 50) and row i sits at (i + 0.5) / 5 of the height.
 */
function PhraseCard({
  entry,
  index,
  showSay,
  canSpeak,
  speaking,
  onSpeak,
}: PhraseCardProps) {
  const rowHeight = 100 / POLYGLOT_LANGUAGES.length
  return (
    <article
      className="poly-card"
      aria-labelledby={`poly-${entry.id}`}
      style={{ '--i': Math.min(index, 6) } as CSSProperties}
    >
      <div className="poly-hub">
        <span className="poly-hub__kind">{entry.kind}</span>
        <h3 className="poly-hub__ar" id={`poly-${entry.id}`} lang="ar">
          {entry.ar}
        </h3>
        {entry.tip && <p className="poly-hub__tip">{entry.tip}</p>}
      </div>

      <svg
        className="poly-threads"
        viewBox="0 0 40 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {POLYGLOT_LANGUAGES.map((lang, row) => {
          const y = (row + 0.5) * rowHeight
          const straight = Math.abs(y - 50) < 0.01
          const d = straight
            ? `M40 50 L0 ${y}`
            : `M40 50 C 26 50, 24 ${y}, 0 ${y}`
          const active = speaking === `${entry.id}:${lang.id}`
          return (
            <path
              key={lang.id}
              className={`poly-thread poly-${lang.id}${active ? ' is-speaking' : ''}`}
              d={d}
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
      </svg>

      <ol className="poly-langs">
        {POLYGLOT_LANGUAGES.map((lang) => {
          const translation: PolyglotTranslation = entry.tr[lang.id]
          const key = `${entry.id}:${lang.id}`
          const active = speaking === key
          const body = (
            <>
              <span className="poly-lang__meta">
                <span
                  className="poly-lang__name"
                  lang={lang.htmlLang}
                  dir="ltr"
                >
                  {lang.name}
                </span>
                {canSpeak && (
                  <SpeakerIcon size={12} className="poly-lang__speaker" />
                )}
              </span>
              <span
                className="poly-lang__text"
                lang={lang.htmlLang}
                dir="ltr"
              >
                {translation.text}
              </span>
              {showSay && <span className="poly-lang__say">{translation.say}</span>}
            </>
          )
          return (
            <li
              key={lang.id}
              className={`poly-lang poly-${lang.id}${active ? ' is-speaking' : ''}`}
            >
              <span className="poly-lang__node" aria-hidden="true" />
              {canSpeak ? (
                <button
                  type="button"
                  className="poly-lang__play"
                  aria-label={`استمع إلى «${translation.text}» — ${lang.arName}`}
                  aria-pressed={active}
                  onClick={() => {
                    haptic(5)
                    onSpeak(key, translation.text, lang)
                  }}
                >
                  {body}
                </button>
              ) : (
                <div className="poly-lang__play is-static">{body}</div>
              )}
            </li>
          )
        })}
      </ol>
    </article>
  )
}

export function Polyglot() {
  const { installed, ios, requestInstall } = useInstall()
  const [helpOpen, setHelpOpen] = useState(false)
  const [filter, setFilter] = useState<PolyglotFilter>('all')
  const [showSay, setShowSay] = useState(readSayPreference)
  const scrollRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const { supported: canSpeak, speaking, speak } = useLanguageSpeech()

  const sections = useMemo(
    () =>
      POLYGLOT_CATEGORIES.filter(
        (category) => filter === 'all' || category.id === filter,
      ).map((category) => ({
        category,
        entries: polyglotEntriesFor(category.id),
      })),
    [filter],
  )

  function chooseFilter(next: PolyglotFilter) {
    if (next === filter) return
    haptic(5)
    setFilter(next)
    const scroller = scrollRef.current
    const list = listRef.current
    if (!scroller || !list) return
    // Anchor to the list's stable place in the scroll content. Measuring the
    // sticky bar's live rect would equal the current scroll once it is stuck,
    // so a deep click could leave the filtered list's heading far above.
    const target = Math.max(
      0,
      list.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop -
        (barRef.current?.offsetHeight ?? 0),
    )
    if (Math.abs(scroller.scrollTop - target) > 2) {
      scroller.scrollTo({
        top: target,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }
  }

  function toggleSay() {
    haptic(5)
    setShowSay((previous) => {
      const next = !previous
      try {
        window.localStorage.setItem(SAY_KEY, next ? 'on' : 'off')
      } catch {
        /* private mode: the switch still works for this page */
      }
      return next
    })
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  return (
    <main className="screen screen--polyglot">
      <div className="top-scrim" aria-hidden="true" />
      <div className="poly-scroll" ref={scrollRef}>
        <header className="masthead">
          <div className="masthead-row">
            <div className="brand">
              <div className="brand-line">
                <BrandLockup />
              </div>
              <BrandWords />
            </div>
            {!installed && (
              <button
                type="button"
                className="mast-install"
                onClick={() => void handleInstall()}
                aria-label="تثبيت التطبيق"
              >
                <InstallIcon size={18} />
              </button>
            )}
          </div>
        </header>

        <div className="home-body poly-body poly-hero-body">
          <section className="poly-hero" aria-labelledby="poly-title">
            <div className="poly-hero__art" aria-hidden="true">
              <svg viewBox="0 0 240 200" focusable="false">
                {POLYGLOT_LANGUAGES.map((lang, row) => {
                  const y = heroRowY(row)
                  return (
                    <path
                      key={lang.id}
                      className={`poly-thread poly-${lang.id}`}
                      d={`M236 100 C 150 100, 130 ${y}, 12 ${y}`}
                      pathLength={1}
                      vectorEffect="non-scaling-stroke"
                      style={{ '--n': row } as CSSProperties}
                    />
                  )
                })}
                {POLYGLOT_LANGUAGES.map((lang, row) => (
                  <circle
                    key={lang.id}
                    className={`poly-hero__dot poly-${lang.id}`}
                    cx="12"
                    cy={heroRowY(row)}
                    r="3.4"
                  />
                ))}
              </svg>
            </div>

            <div className="poly-hero__content">
              <p className="poly-hero__kicker" dir="ltr">
                <b>K3</b>
                <span aria-hidden="true">·</span>
                <span dir="rtl">ورشة اللغات الخمس</span>
              </p>
              <h2 className="poly-hero__title" id="poly-title">
                عبارةٌ واحدة،
                <br />
                و<em>خمسُ لغاتٍ</em> على خيوط.
              </h2>
              <p className="poly-hero__sub">
                من التحيات إلى الشارع والمنزل والأصدقاء: عبارة عربية فصحى على
                اليمين، وخيوط رفيعة ملوّنة تصلها بترجمتها في خمس لغات، مع نطق
                مكتوب بحروف عربية.
              </p>
              <ul className="poly-hero__legend" aria-label="اللغات وألوانها">
                {POLYGLOT_LANGUAGES.map((lang) => (
                  <li
                    key={lang.id}
                    className={`poly-legend__item poly-${lang.id}`}
                  >
                    <i className="poly-legend__dot" aria-hidden="true" />
                    <span lang={lang.htmlLang} dir="ltr">
                      {lang.name}
                    </span>
                    <span className="sr-only"> ({lang.arName})</span>
                  </li>
                ))}
              </ul>
              <p className="poly-hero__meta">
                <b>{num(POLYGLOT_ENTRIES.length)}</b> عبارة ·{' '}
                <b>{num(POLYGLOT_CATEGORIES.length)}</b> ميادين ·{' '}
                <b>{num(POLYGLOT_LANGUAGES.length)}</b> لغات · نطق بالعربية
              </p>
            </div>
          </section>
        </div>

        <div className="poly-ribbon" aria-hidden="true">
            <div className="poly-ribbon__track" dir="ltr">
              {[0, 1].map((copy) => (
                <div className="poly-ribbon__group" key={copy}>
                  {RIBBON_TOKENS.map((token) => (
                    <span
                      key={`${copy}-${token.key}`}
                      className={`poly-ribbon__word poly-${token.lang}`}
                      lang={token.htmlLang}
                    >
                      {token.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="poly-bar" ref={barRef}>
            <div
              className="poly-chips"
              role="group"
              aria-label="تصفية حسب الميدان"
            >
              <button
                type="button"
                className={`poly-chip${filter === 'all' ? ' is-active' : ''}`}
                aria-pressed={filter === 'all'}
                onClick={() => chooseFilter('all')}
              >
                الكل
                <span className="poly-chip__n">{num(POLYGLOT_ENTRIES.length)}</span>
              </button>
              {POLYGLOT_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`poly-chip${
                    filter === category.id ? ' is-active' : ''
                  }`}
                  aria-pressed={filter === category.id}
                  onClick={() => chooseFilter(category.id)}
                >
                  {category.name}
                  <span className="poly-chip__n">
                    {num(polyglotCountFor(category.id))}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`poly-say-toggle${showSay ? ' is-on' : ''}`}
              aria-pressed={showSay}
              aria-label="النطق بالعربية"
              onClick={toggleSay}
            >
              <span className="poly-say-toggle__track" aria-hidden="true">
                <span />
              </span>
              النطق<span className="poly-say-toggle__more"> بالعربية</span>
            </button>
        </div>

        <div className="home-body poly-body poly-list" ref={listRef}>
          {sections.map(({ category, entries }) => (
            <section
              key={category.id}
              className="poly-section"
              aria-labelledby={`poly-cat-${category.id}`}
            >
              <header className="poly-section__head">
                <span className="poly-section__num" aria-hidden="true">
                  {category.numeral}
                </span>
                <span className="poly-section__glyph" aria-hidden="true">
                  <PolyCategoryGlyph id={category.id} />
                </span>
                <div className="poly-section__text">
                  <h2
                    className="poly-section__name"
                    id={`poly-cat-${category.id}`}
                  >
                    {category.name}
                  </h2>
                  <p className="poly-section__tag">{category.tagline}</p>
                </div>
                <span className="poly-section__count">
                  {num(entries.length)} عبارات
                </span>
              </header>

              <div className="poly-cards">
                {entries.map((entry, index) => (
                  <PhraseCard
                    key={entry.id}
                    entry={entry}
                    index={index}
                    showSay={showSay}
                    canSpeak={canSpeak}
                    speaking={speaking}
                    onSpeak={speak}
                  />
                ))}
              </div>
            </section>
          ))}

          <p className="poly-foot">
            {canSpeak
              ? 'اضغط على أي ترجمة لتسمعها بصوت جهازك. النطق المكتوب تقريبي بحروف عربية.'
              : 'النطق المكتوب تقريبي بحروف عربية.'}
          </p>
        </div>
      </div>

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
