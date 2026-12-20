import { BrandLockup, BrandWords } from '../components/BrandLockup'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { NOUNS, NOUN_MAP_ORDER, getNoun } from '../data/nouns'
import { DOMAIN, DOMAINS } from '../lib/nouns'
import type { Level } from '../lib/types'
import type { Noun, NounDomain } from '../lib/nounTypes'
import { haptic } from '../lib/speech'
import { useInstall } from '../lib/install'
import { normalize, num } from '../lib/text'
import { createSearchIndex } from '../lib/search'
import { NounRow } from '../components/NounRow'
import { InstallHelp } from '../components/InstallHelp'
import { CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type Filter = 'all' | NounDomain
type LevelFilter = 'all' | Level

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...DOMAINS.map((domain) => ({ id: domain, label: DOMAIN[domain].short })),
]

const LEVELS: { id: LevelFilter; label: string }[] = [
  { id: 'all', label: 'كل المستويات' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
  { id: 'B2', label: 'B2' },
]

const TIER_BASE = [6, 10, 16, 20, 20, 12]
const TIER_COUNTS = [
  ...TIER_BASE,
  Math.max(0, NOUNS.length - TIER_BASE.reduce((sum, count) => sum + count, 0)),
]
const TIER_TYPE = [
  { de: 36, ar: 12 },
  { de: 29, ar: 11.5 },
  { de: 23, ar: 11 },
  { de: 19.5, ar: 11 },
  { de: 16.5, ar: 10.5 },
  { de: 15.5, ar: 10.5 },
  { de: 13.5, ar: 10.5 },
]

const TIERS = (() => {
  let start = 0
  return TIER_COUNTS.map((count, index) => {
    const nouns = NOUN_MAP_ORDER.slice(start, start + count)
      .map((id) => getNoun(id))
      .filter((noun): noun is Noun => Boolean(noun))
    start += count
    return { index, nouns }
  })
})()

/** Headwords, article forms and the Arabic gloss outrank body matches. */
const NOUN_SEARCH = createSearchIndex(
  NOUNS.map((noun) => ({
    value: noun,
    head: [
      noun.lemma,
      `${noun.article} ${noun.lemma}`,
      noun.plural ?? '',
      noun.genitive,
      noun.ar,
    ],
    body: [
      noun.ar,
      DOMAIN[noun.domain].ar,
      noun.note ?? '',
      noun.special ?? '',
      ...noun.senses.flatMap((sense) => [
        sense.ar,
        sense.de,
        sense.note ?? '',
        ...(sense.examples ?? []).flatMap((example) => [
          example.de,
          example.ar,
        ]),
      ]),
      // Every case example is searchable, not only the headwords.
      ...noun.examples.flatMap((example) => [example.de, example.ar]),
      ...noun.collocations.flatMap((item) => [item.de, item.ar]),
      ...noun.derivations.flatMap((item) => [item.de, item.ar]),
    ],
  })),
)

const TOTAL_EXAMPLES = NOUNS.reduce(
  (total, noun) => total + noun.examples.length,
  0,
)
const TOTAL_COLLOCATIONS = NOUNS.reduce(
  (total, noun) => total + noun.collocations.length,
  0,
)
const TOTAL_SENSES = NOUNS.reduce(
  (total, noun) => total + noun.senses.length,
  0,
)

const indexCache: {
  query: string
  filter: Filter
  level: LevelFilter
  scroll: number
} = {
  query: '',
  filter: 'all',
  level: 'all',
  scroll: 0,
}

function nounCount(count: number) {
  if (count === 1) return 'اسم واحد'
  if (count === 2) return 'اسمان'
  if (count <= 10) return `${num(count)} أسماء`
  return `${num(count)} اسمًا`
}

function searchSummary(count: number, query: string) {
  if (count === 1) return `اسم واحد يطابق «${query}»`
  if (count === 2) return `اسمان يطابقان «${query}»`
  if (count <= 10) return `${num(count)} أسماء تطابق «${query}»`
  return `${num(count)} اسمًا يطابق «${query}»`
}

type Props = {
  onOpen: (id: string) => void
}

export function Nouns({ onOpen }: Props) {
  const [query, setQuery] = useState(indexCache.query)
  const [filter, setFilter] = useState<Filter>(indexCache.filter)
  const [level, setLevel] = useState<LevelFilter>(indexCache.level)
  const [animateTiers] = useState(() => indexCache.scroll === 0)
  const [helpOpen, setHelpOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { installed, ios, requestInstall } = useInstall()

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = indexCache.scroll
  }, [])

  useEffect(() => {
    indexCache.query = query
  }, [query])

  useEffect(() => {
    indexCache.filter = filter
  }, [filter])

  useEffect(() => {
    indexCache.level = level
  }, [level])

  const isSearching = normalize(query).length > 0

  const results = useMemo(
    () => (isSearching ? NOUN_SEARCH.search(query) : []),
    [isSearching, query],
  )

  const list = useMemo(() => {
    const pool = isSearching ? results : NOUNS
    if (!isSearching && filter === 'all' && level === 'all') return []
    return pool.filter(
      (noun) =>
        (filter === 'all' || noun.domain === filter) &&
        (level === 'all' || noun.level === level),
    )
  }, [isSearching, results, filter, level])

  const showMap = !isSearching && filter === 'all' && level === 'all'
  const activeDomain = filter === 'all' ? null : filter
  const hasFilters = filter !== 'all' || level !== 'all'

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: hasFilters
          ? `${searchSummary(list.length, query.trim())} ضمن التصفية الحالية`
          : searchSummary(list.length, query.trim()),
      }
    : {
        eyebrow: level === 'all' ? 'المجال' : 'المستوى',
        title: activeDomain
          ? `أسماء ${DOMAIN[activeDomain].ar}${level === 'all' ? '' : ` · ${level}`}`
          : level === 'all'
            ? 'خريطة الأسماء'
            : `أسماء ${level}`,
        sub:
          activeDomain || level !== 'all'
            ? `${nounCount(list.length)} في هذا التصنيف، مرتّبة بحسب حضورها.`
            : '',
      }

  function revealResults() {
    const element = scrollRef.current
    const masthead = document.querySelector<HTMLElement>('.masthead')
    if (!element || !masthead) return
    if (element.scrollTop > masthead.offsetHeight) {
      element.scrollTop = masthead.offsetHeight
    }
  }

  function changeQuery(value: string) {
    setQuery(value)
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    requestAnimationFrame(revealResults)
  }

  function changeLevel(next: LevelFilter) {
    haptic(5)
    setLevel(next)
    requestAnimationFrame(revealResults)
  }

  function clearFilters() {
    haptic(5)
    setFilter('all')
    setLevel('all')
    requestAnimationFrame(revealResults)
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  return (
    <main className="screen screen--nouns">
      <div className="top-scrim" aria-hidden="true" />
      <div
        className="home-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          indexCache.scroll = event.currentTarget.scrollTop
        }}
      >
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

        <div className="controls">
          <div className="search-field">
            <SearchIcon size={19} className="search-icon" />
            <input
              type="search"
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder="ابحث بالعربية أو بالألمانية…"
              aria-label="ابحث عن اسم ألماني"
              enterKeyHint="search"
              inputMode="search"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              maxLength={40}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => changeQuery('')}
                aria-label="مسح البحث"
              >
                <CloseIcon size={15} />
              </button>
            )}
          </div>

          <div className="chips" role="group" aria-label="تصفية الأسماء">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => changeFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="chips chips--levels"
            role="group"
            aria-label="تصفية الأسماء حسب المستوى"
          >
            {LEVELS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip chip--level${level === item.id ? ' is-active' : ''}`}
                aria-pressed={level === item.id}
                onClick={() => changeLevel(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="home-body">
          {showMap ? (
            <>
              <div className="section-head">
                <span className="eyebrow">
                  K3 · {num(NOUNS.length)} اسمًا
                </span>
                <h2 className="section-title">خريطة الأسماء</h2>
                <p className="section-sub">
                  من موعد الطبيب إلى النقاش الثقافي. كلّما كبر الاسم، كان أكثر
                  حضورًا. اضغط عليه لتراه كاملًا.
                </p>
              </div>

              <div
                className={`pyramid noun-pyramid${
                  animateTiers ? ' is-entering' : ''
                }`}
                aria-label="أسماء ألمانية مرتّبة بحسب الأهمية"
              >
                {TIERS.map((tier) => {
                  // The shelf can grow past the designed tiers; never let a new
                  // tier render with an undefined type and crash the map.
                  const type = TIER_TYPE[tier.index] ?? TIER_TYPE[TIER_TYPE.length - 1]
                  const style = {
                    '--tier-size': `${type.de}px`,
                    '--tier-gloss': `${type.ar}px`,
                    '--tier-delay': `${tier.index * 70}ms`,
                  } as CSSProperties
                  return (
                    <div className="tier" key={tier.index} style={style}>
                      {tier.nouns.map((noun) => (
                        <button
                          key={noun.id}
                          type="button"
                          className="verb-token noun-token"
                          data-focus-key={`noun:${noun.id}`}
                          onClick={() => onOpen(noun.id)}
                        >
                          <span className="token-de" dir="ltr" lang="de">
                            <span className="noun-token-art">
                              {noun.article}
                            </span>{' '}
                            {noun.lemma}
                          </span>
                          <span className="token-ar">{noun.ar}</span>
                        </button>
                      ))}
                    </div>
                  )
                })}
              </div>

              <p className="pyramid-hint">
                {num(DOMAINS.length)} مجالات · الحياة والعمل والمجتمع والثقافة
              </p>
            </>
          ) : (
            <section aria-label={heading.title}>
              <div className="section-head results-head">
                <span className="eyebrow">{heading.eyebrow}</span>
                <h2 className="section-title">{heading.title}</h2>
                <p className="section-sub" aria-live="polite">
                  {heading.sub}
                </p>
              </div>

              {list.length > 0 ? (
                <div className="result-list">
                  {list.map((noun) => (
                    <NounRow
                      key={noun.id}
                      noun={noun}
                      onOpen={() => onOpen(noun.id)}
                    />
                  ))}
                </div>
              ) : isSearching && results.length > 0 ? (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا نتائج ضمن التصفية الحالية</h2>
                  <p>
                    في بقية المجالات والمستويات:{' '}
                    {searchSummary(results.length, query.trim())}.
                  </p>
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={clearFilters}
                  >
                    مسح التصفية
                  </button>
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>
                    {isSearching ? 'لا اسم بهذا البحث' : 'لا أسماء في هذا التصنيف'}
                  </h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، مع أداة التعريف أو
                    بدونها، مثل «Termin» أو «موعد».
                  </p>
                  <div className="suggestions">
                    {['Termin', 'موعد', 'Arbeit', 'عمل'].map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => changeQuery(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(NOUNS.length)} اسمًا · {num(TOTAL_EXAMPLES)} مثالًا ·{' '}
              {num(TOTAL_COLLOCATIONS)} تركيبًا
            </p>
            <p className="footer-note">
              {num(TOTAL_SENSES)} معنى في سياقها.
            </p>
            <p className="footer-credit">
              الخط{' '}
              <a
                href="https://font.thmanyah.com"
                target="_blank"
                rel="noreferrer"
              >
                ثمانية
              </a>
            </p>
          </footer>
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
