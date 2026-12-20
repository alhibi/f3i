import { BrandLockup, BrandWords } from '../components/BrandLockup'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { ADJECTIVES } from '../data/adjectives'
import {
  adjectiveDetail,
  arDefinite,
  exampleCount,
  formCount,
  THEME_LABEL,
  THEME_ORDER,
} from '../lib/adjectives'
import type { AdjTheme } from '../lib/adjectiveTypes'
import { haptic } from '../lib/speech'
import { useInstall } from '../lib/install'
import { normalize, num } from '../lib/text'
import { createSearchIndex } from '../lib/search'
import { AdjectiveRow } from '../components/AdjectiveRow'
import { InstallHelp } from '../components/InstallHelp'
import { CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type Filter = 'all' | 'A1' | 'A2' | 'B1' | 'B2'
type ThemeFilter = 'all' | AdjTheme

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
  { id: 'B2', label: 'B2' },
]

const TIER_BASE = [6, 10, 16, 14, 14]
const TIER_COUNTS = [
  ...TIER_BASE,
  Math.max(
    0,
    ADJECTIVES.length - TIER_BASE.reduce((sum, count) => sum + count, 0),
  ),
]
const TIER_TYPE = [
  { de: 44, ar: 13 },
  { de: 33, ar: 12 },
  { de: 26, ar: 11.5 },
  { de: 22, ar: 11 },
  { de: 19, ar: 10.5 },
  { de: 16, ar: 10.5 },
  { de: 14, ar: 10.5 },
]

const TIERS = (() => {
  let start = 0
  return TIER_COUNTS.map((count, index) => {
    const adjectives = ADJECTIVES.slice(start, start + count)
    const tier = { index, adjectives }
    start += count
    return tier
  })
})()

const COMPARATIVE_INFLECTIONS = ['e', 'er', 'es', 'en', 'em']

/** Every inflected form is a headword, so "groesser" reaches groß. */
const ADJECTIVE_SEARCH = createSearchIndex(
  ADJECTIVES.map((adjective) => {
    const detail = adjectiveDetail(adjective)
    const superlativeStem = adjective.sup.slice(0, -2)
    return {
      value: adjective,
      head: [
        adjective.id,
        adjective.ar,
        adjective.comp,
        adjective.sup,
        detail.forms.m,
        detail.forms.f,
        detail.forms.n,
        detail.forms.pl,
      ],
      body: [
        adjective.compAr,
        arDefinite(adjective.compAr),
        adjective.arAgree.m,
        adjective.arAgree.f,
        adjective.arAgree.p,
        adjective.note ?? '',
        `${superlativeStem}e`,
        ...COMPARATIVE_INFLECTIONS.map(
          (ending) => `${adjective.comp}${ending}`,
        ),
        ...COMPARATIVE_INFLECTIONS.map(
          (ending) => `${superlativeStem}${ending}`,
        ),
        // All shown examples are searchable, including the hero sentence.
        ...(detail.hero.de ? [detail.hero.de, detail.hero.ar] : []),
        ...[...detail.degrees, ...detail.genders].flatMap((block) =>
          block.examples.flatMap((item) => [item.de, item.ar]),
        ),
      ],
    }
  }),
)

const TOTAL_EXAMPLES = ADJECTIVES.reduce(
  (total, adjective) => total + exampleCount(adjectiveDetail(adjective)),
  0,
)

const FORM_COUNTS = ADJECTIVES.map((adjective) =>
  formCount(adjectiveDetail(adjective)),
)
const MIN_FORMS = Math.min(...FORM_COUNTS)
const MAX_FORMS = Math.max(...FORM_COUNTS)

const indexCache: {
  query: string
  filter: Filter
  theme: ThemeFilter
  scroll: number
} = {
  query: '',
  filter: 'all',
  theme: 'all',
  scroll: 0,
}

function adjectiveCount(count: number) {
  if (count === 1) return 'صفة واحدة'
  if (count === 2) return 'صفتان'
  if (count <= 10) return `${num(count)} صفات`
  return `${num(count)} صفة`
}

function searchSummary(count: number, query: string) {
  if (count === 1) return `صفة واحدة تطابق «${query}»`
  if (count === 2) return `صفتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} صفات تطابق «${query}»`
  return `${num(count)} صفة تطابق «${query}»`
}

type Props = {
  onOpen: (id: string) => void
}

export function Adjectives({ onOpen }: Props) {
  const [query, setQuery] = useState(indexCache.query)
  const [filter, setFilter] = useState<Filter>(indexCache.filter)
  const [theme, setTheme] = useState<ThemeFilter>(indexCache.theme)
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
    indexCache.theme = theme
  }, [theme])

  const isSearching = normalize(query).length > 0

  const results = useMemo(
    () => (isSearching ? ADJECTIVE_SEARCH.search(query) : []),
    [isSearching, query],
  )

  const list = useMemo(() => {
    const pool = isSearching ? results : ADJECTIVES
    if (!isSearching && filter === 'all' && theme === 'all') return []
    return pool.filter(
      (adjective) =>
        (filter === 'all' || adjective.level === filter) &&
        (theme === 'all' || adjective.theme === theme),
    )
  }, [isSearching, results, filter, theme])

  const showPyramid = !isSearching && filter === 'all' && theme === 'all'
  const hasFilters = filter !== 'all' || theme !== 'all'

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: hasFilters
          ? `${searchSummary(list.length, query.trim())} ضمن التصفية الحالية`
          : searchSummary(list.length, query.trim()),
      }
    : {
        eyebrow: theme === 'all' ? 'المستوى' : 'الموضوع',
        title:
          theme === 'all'
            ? `صفات ${filter}`
            : `${THEME_LABEL[theme]}${filter === 'all' ? '' : ` · ${filter}`}`,
        sub: `${adjectiveCount(list.length)} في هذا التصنيف، مرتّبة بحسب حضورها.`,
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

  function changeTheme(next: ThemeFilter) {
    haptic(5)
    setTheme(next)
    requestAnimationFrame(revealResults)
  }

  function clearFilters() {
    haptic(5)
    setFilter('all')
    setTheme('all')
    requestAnimationFrame(revealResults)
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  return (
    <main className="screen screen--adjectives">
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
              aria-label="ابحث عن صفة ألمانية"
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

          <div className="chips" role="group" aria-label="تصفية الصفات">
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

          <label className="filter-select-wrap">
            <span>الموضوع</span>
            <select
              className="filter-select"
              value={theme}
              onChange={(event) =>
                changeTheme(event.target.value as ThemeFilter)
              }
              aria-label="تصفية الصفات حسب الموضوع"
            >
              <option value="all">كل الموضوعات</option>
              {THEME_ORDER.map((id) => (
                <option key={id} value={id}>
                  {THEME_LABEL[id]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="home-body">
          {showPyramid ? (
            <>
              <div className="section-head">
                <span className="eyebrow">
                  K3 · {num(ADJECTIVES.length)} صفة
                </span>
                <h2 className="section-title">خريطة الصفات</h2>
                <p className="section-sub">
                  كلّما كبرت الصفة، كانت أكثر حضورًا. اضغط عليها لتراها كاملة.
                </p>
              </div>

              <div
                className={`pyramid${animateTiers ? ' is-entering' : ''}`}
                aria-label="صفات ألمانية مرتّبة بحسب الأهمية"
              >
                {TIERS.map((tier) => {
                  // The shelf can grow past the designed tiers; never let a new tier render
    // with an undefined type and crash the map.
    const type = TIER_TYPE[tier.index] ?? TIER_TYPE[TIER_TYPE.length - 1]
                  const style = {
                    '--tier-size': `${type.de}px`,
                    '--tier-gloss': `${type.ar}px`,
                    '--tier-delay': `${tier.index * 70}ms`,
                  } as CSSProperties
                  return (
                    <div className="tier" key={tier.index} style={style}>
                      {tier.adjectives.map((adjective) => (
                        <button
                          key={adjective.id}
                          type="button"
                          className="verb-token"
                          data-focus-key={`adjective:${adjective.id}`}
                          onClick={() => onOpen(adjective.id)}
                        >
                          <span className="token-de" dir="ltr" lang="de">
                            {adjective.id}
                          </span>
                          <span className="token-ar">{adjective.ar}</span>
                        </button>
                      ))}
                    </div>
                  )
                })}
              </div>

              <p className="pyramid-hint">
                اضغط على أي صفة لتراها كاملة.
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
                  {list.map((adjective) => (
                    <AdjectiveRow
                      key={adjective.id}
                      adjective={adjective}
                      onOpen={() => onOpen(adjective.id)}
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
                    في بقية المستويات والموضوعات:{' '}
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
                  <h2>{isSearching ? 'لا صفة بهذا الاسم' : 'لا صفات في هذا التصنيف'}</h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، مثل «groß» أو «كبير».
                  </p>
                  <div className="suggestions">
                    {['groß', 'كبير', 'pünktlich', 'جميل'].map((suggestion) => (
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
              {num(ADJECTIVES.length)} صفة · {num(TOTAL_EXAMPLES)} مثالًا ·{' '}
              {MIN_FORMS === MAX_FORMS
                ? num(MAX_FORMS)
                : `${num(MIN_FORMS)}–${num(MAX_FORMS)}`}{' '}
              صيغ
            </p>
            <p className="footer-note">صُمِّمت لتُقرأ كما تُسمع.</p>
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
