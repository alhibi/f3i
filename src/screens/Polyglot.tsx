import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { BrandLockup, BrandWords } from '../components/BrandLockup'
import { InstallHelp } from '../components/InstallHelp'
import { InstallIcon, SpeakerIcon } from '../components/Icons'
import {
  PolyBoltIcon,
  PolyCategoryGlyph,
  PolyDeckIcon,
  PolyLinkIcon,
  PolyStar,
} from '../components/PolyglotIcons'
import {
  PolyglotStudio,
  type PolyglotStudioMode,
} from '../components/PolyglotStudio'
import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import {
  polyglotCountFor,
  polyglotCountWord,
  polyglotEntriesFor,
  type PolyglotFilter,
} from '../lib/polyglot'
import type {
  PolyglotEntry,
  PolyglotLanguage,
  PolyglotTranslation,
} from '../lib/polyglotTypes'
import { useInstall } from '../lib/install'
import { haptic } from '../lib/speech'
import { useLanguageSpeech } from '../lib/useLanguageSpeech'
import { num } from '../lib/text'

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

type PhraseCardProps = {
  entry: PolyglotEntry
  index: number
  canSpeak: boolean
  speaking: string | null
  onSpeak: (key: string, text: string, lang: PolyglotLanguage) => void
}

/**
 * One Arabic phrase on the right, five razor-thin coloured threads through the
 * gutter, five equal translation rows stacked on the left with the always-on
 * Arabic-script pronunciation. The threads are a single SVG stretched to the
 * card height with non-scaling strokes, so the geometry stays exact at every
 * width: the hub anchor is the vertical centre (y 50) and row i sits at
 * (i + 0.5) / 5 of the height.
 */
function PhraseCard({
  entry,
  index,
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
        <h3 className="poly-hub__ar" id={`poly-${entry.id}`} lang="ar">
          {entry.ar}
        </h3>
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
              <span className="poly-lang__say">{translation.say}</span>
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
                  aria-label={`استمع إلى «${translation.text}» — ${translation.say} — ${lang.arName}`}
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
  const [studioMode, setStudioMode] = useState<PolyglotStudioMode>('daily')
  const scrollRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const studioRef = useRef<HTMLDivElement>(null)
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

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  /** Jump to the studio with a mode already open. */
  function openStudio(next: PolyglotStudioMode) {
    haptic(6)
    setStudioMode(next)
    const scroller = scrollRef.current
    const studio = studioRef.current
    if (!scroller || !studio) return
    const target = Math.max(
      0,
      studio.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop -
        8,
    )
    scroller.scrollTo({
      top: target,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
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
            <span className="poly-hero__star" aria-hidden="true">
              <PolyStar />
            </span>
            <div className="poly-hero__art" aria-hidden="true">
              <svg viewBox="0 0 240 200" focusable="false">
                <g className="poly-hero__rings">
                  <circle cx="236" cy="100" r="44" />
                  <circle cx="236" cy="100" r="78" />
                  <circle cx="236" cy="100" r="112" />
                </g>
                {POLYGLOT_LANGUAGES.map((lang, row) => {
                  const y = heroRowY(row)
                  const d = `M236 100 C 150 100, 130 ${y}, 12 ${y}`
                  return (
                    <g key={lang.id} className={`poly-${lang.id}`}>
                      <path
                        className="poly-hero__thread-halo"
                        d={d}
                        pathLength={1}
                        vectorEffect="non-scaling-stroke"
                        style={{ '--n': row } as CSSProperties}
                      />
                      <path
                        className="poly-hero__thread"
                        d={d}
                        pathLength={1}
                        vectorEffect="non-scaling-stroke"
                        style={{ '--n': row } as CSSProperties}
                      />
                      <circle
                        className="poly-hero__halo"
                        cx="12"
                        cy={y}
                        r="7.2"
                      />
                      <circle
                        className="poly-hero__dot"
                        cx="12"
                        cy={y}
                        r="3.4"
                      />
                    </g>
                  )
                })}
                <circle className="poly-hero__eye" cx="236" cy="100" r="5.5" />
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
                من التحية إلى الحفلة والملعب والفضاء: عبارة عربية فصحى على
                اليمين، وخيوط رفيعة تصلها بخمس لغات، والنطق بحروف عربية تحت كل
                ترجمة — وأربعة أنماط تعلّم في الاستوديو.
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
              <ul className="poly-hero__stats" aria-label="أرقام التبويب">
                <li>
                  <b>{num(POLYGLOT_ENTRIES.length)}</b>
                  <span>عبارة يومية</span>
                </li>
                <li>
                  <b>{num(POLYGLOT_CATEGORIES.length)}</b>
                  <span>ميدانًا</span>
                </li>
                <li>
                  <b>{num(POLYGLOT_LANGUAGES.length)}</b>
                  <span>لغات</span>
                </li>
                <li>
                  <b>{num(POLYGLOT_ENTRIES.length * POLYGLOT_LANGUAGES.length)}</b>
                  <span>ترجمة</span>
                </li>
              </ul>
              <div className="poly-hero__cta">
                <button
                  type="button"
                  className="poly-hero__go poly-hero__go--quiz"
                  onClick={() => openStudio('quiz')}
                >
                  <PolyBoltIcon />
                  ابدأ التحدي
                </button>
                <button
                  type="button"
                  className="poly-hero__go"
                  onClick={() => openStudio('flash')}
                >
                  <PolyDeckIcon />
                  بطاقات الجيب
                </button>
                <button
                  type="button"
                  className="poly-hero__go"
                  onClick={() => openStudio('match')}
                >
                  <PolyLinkIcon />
                  وصّل الخيوط
                </button>
              </div>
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

        <div
          className="home-body poly-body poly-studio-body"
          ref={studioRef}
        >
          <PolyglotStudio
            mode={studioMode}
            onModeChange={setStudioMode}
            canSpeak={canSpeak}
            speaking={speaking}
            speak={speak}
          />
        </div>

        <div className="poly-bar" ref={barRef}>
          <div className="poly-chips" role="group" aria-label="تصفية حسب الميدان">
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
                  {num(entries.length)} {polyglotCountWord(entries.length)}
                </span>
              </header>

              <div className="poly-cards">
                {entries.map((entry, index) => (
                  <PhraseCard
                    key={entry.id}
                    entry={entry}
                    index={index}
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
              ? 'اضغط على أي ترجمة لتسمعها بصوت جهازك. النطق المكتوب بحروف عربية تقريبي.'
              : 'النطق المكتوب بحروف عربية تقريبي.'}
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
