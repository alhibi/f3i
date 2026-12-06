import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { ADJECTIVES } from '../data/adjectives'
import { adjectiveDetail, arDefinite, exampleCount } from '../lib/adjectives'
import { haptic } from '../lib/speech'
import { useInstall } from '../lib/install'
import { normalize, num } from '../lib/text'
import { AdjectiveRow } from '../components/AdjectiveRow'
import { InstallHelp } from '../components/InstallHelp'
import { TabBar } from '../components/TabBar'
import { CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type Filter = 'all' | 'A1' | 'A2' | 'B1'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
]

const TIER_COUNTS = [6, 10, 16, 14, 14]
const TIER_TYPE = [
  { de: 44, ar: 13 },
  { de: 33, ar: 12 },
  { de: 26, ar: 11 },
  { de: 22, ar: 10.5 },
  { de: 19, ar: 10.5 },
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

/** One normalized haystack per adjective, built once at module load. */
const SEARCH_INDEX = ADJECTIVES.map((adjective) => {
  const detail = adjectiveDetail(adjective)
  const superlativeStem = adjective.sup.slice(0, -2)
  const forms = [
    adjective.id,
    adjective.ar,
    adjective.compAr,
    arDefinite(adjective.compAr),
    adjective.arAgree.m,
    adjective.arAgree.f,
    adjective.arAgree.p,
    adjective.comp,
    adjective.sup,
    detail.forms.m,
    detail.forms.f,
    detail.forms.n,
    detail.forms.pl,
    `${superlativeStem}e`,
    ...COMPARATIVE_INFLECTIONS.map((ending) => `${adjective.comp}${ending}`),
    ...COMPARATIVE_INFLECTIONS.map((ending) => `${superlativeStem}${ending}`),
  ]
  return {
    adjective,
    examples: exampleCount(detail),
    haystack: normalize(forms.join(' ')),
  }
})

const TOTAL_EXAMPLES = SEARCH_INDEX.reduce(
  (total, entry) => total + entry.examples,
  0,
)

const indexCache: { query: string; filter: Filter; scroll: number } = {
  query: '',
  filter: 'all',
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
  savedCount: number
  onOpen: (id: string) => void
}

export function Adjectives({ savedCount, onOpen }: Props) {
  const [query, setQuery] = useState(indexCache.query)
  const [filter, setFilter] = useState<Filter>(indexCache.filter)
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

  const isSearching = query.trim().length > 0
  const normalizedQuery = normalize(query)

  const results = useMemo(() => {
    if (!isSearching) return []
    return SEARCH_INDEX.filter((entry) =>
      entry.haystack.includes(normalizedQuery),
    ).map((entry) => entry.adjective)
  }, [isSearching, normalizedQuery])

  const list = useMemo(() => {
    if (isSearching) return results
    if (filter === 'all') return []
    return SEARCH_INDEX.filter(
      (entry) => entry.adjective.level === filter,
    ).map((entry) => entry.adjective)
  }, [isSearching, results, filter])

  const showPyramid = !isSearching && filter === 'all'

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: searchSummary(results.length, query.trim()),
      }
    : {
        eyebrow: 'المستوى',
        title: `صفات ${filter}`,
        sub: `${adjectiveCount(list.length)} في هذا المستوى، مرتّبة بحسب حضورها.`,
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
    if (value.trim() && filter !== 'all') setFilter('all')
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    setQuery('')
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
                <h1>
                  جُعبة<span className="brand-dot">.</span>
                </h1>
              </div>
              <p>صفات ألمانية للحياة اليومية</p>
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
        </div>

        <div className="home-body">
          {showPyramid ? (
            <>
              <div className="section-head">
                <span className="eyebrow">
                  جُعبة · {num(ADJECTIVES.length)} صفة
                </span>
                <h2 className="section-title">خريطة الصفات</h2>
                <p className="section-sub">
                  كلّما كبرت الصفة، كان أكثر حضورًا. اضغط عليها لتراها كاملة.
                </p>
              </div>

              <div
                className={`pyramid${animateTiers ? ' is-entering' : ''}`}
                aria-label="صفات ألمانية مرتّبة بحسب الأهمية"
              >
                {TIERS.map((tier) => {
                  const type = TIER_TYPE[tier.index]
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
                          onClick={() => onOpen(adjective.id)}
                          aria-label={`${adjective.id} — ${adjective.ar}`}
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
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا صفة بهذا الاسم</h2>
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
              {num(7)} صيغ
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

      <TabBar current="adjectives" savedCount={savedCount} />

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
