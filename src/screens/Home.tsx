import { BrandMark } from '../components/BrandMark'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { VERBS } from '../data/verbs'
import { totalForms } from '../lib/grammar'
import { verbLemma } from '../lib/reflexive'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { createSearchIndex } from '../lib/search'
import { useInstall } from '../lib/install'
import { go } from '../lib/route'
import { VerbRow } from '../components/VerbRow'
import { InstallHelp } from '../components/InstallHelp'
import {
  CloseIcon,
  InstallIcon,
  SearchIcon,
} from '../components/Icons'

type Filter =
  | 'all'
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'life'
  | 'separable'
  | 'reflexive'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
  { id: 'B2', label: 'B2' },
  { id: 'life', label: 'الحياة' },
  { id: 'separable', label: 'منفصل' },
  { id: 'reflexive', label: 'انعكاسي' },
]

const TIER_BASE = [6, 10, 16, 26, 36, 50, 56]
const TIER_COUNTS = [
  ...TIER_BASE,
  Math.max(0, VERBS.length - TIER_BASE.reduce((sum, count) => sum + count, 0)),
]
const TIER_TYPE = [
  { de: 44, ar: 13 },
  { de: 33, ar: 12 },
  { de: 26, ar: 11 },
  { de: 22, ar: 10.5 },
  { de: 19, ar: 10.5 },
  { de: 17, ar: 10.5 },
  { de: 16, ar: 10.5 },
  { de: 15.5, ar: 10.5 },
]

const TIERS = (() => {
  let start = 0
  return TIER_COUNTS.map((count, index) => {
    const verbs = VERBS.slice(start, start + count)
    start += count
    return { index, verbs }
  })
})()

const TOTAL_FORMS = VERBS.reduce((sum, verb) => sum + totalForms(verb), 0)
const TOTAL_LIFE = VERBS.filter((verb) => verb.life).length

/**
 * Headwords and principal parts outrank examples: ging, gegangen and geht all
 * reach gehen, and a query in Arabic reaches the gloss.
 */
const VERB_SEARCH = createSearchIndex(
  VERBS.map((verb) => ({
    value: verb,
    head: [
      verbLemma(verb),
      verb.inf,
      verb.pres3,
      verb.past3,
      verb.part2,
      verb.k2 ?? '',
      verb.impDu ?? '',
      verb.ar,
    ],
    body: [
      verb.ar,
      verb.level,
      verb.rektion ?? '',
      verb.note ?? '',
      verb.life ?? '',
      ...verb.ex,
    ],
  })),
)

const homeCache: { query: string; filter: Filter; scroll: number } = {
  query: '',
  filter: 'all',
  scroll: 0,
}

type Props = {
  onOpen: (inf: string) => void
}

export function Home({ onOpen }: Props) {
  const [query, setQuery] = useState(homeCache.query)
  const [filter, setFilter] = useState<Filter>(homeCache.filter)
  const [helpOpen, setHelpOpen] = useState(false)
  const [animateTiers] = useState(() => homeCache.scroll === 0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { installed, ios, requestInstall } = useInstall()

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = homeCache.scroll
  }, [])

  useEffect(() => {
    homeCache.query = query
  }, [query])

  useEffect(() => {
    homeCache.filter = filter
  }, [filter])

  const isSearching = normalize(query).length > 0

  const list = useMemo(() => {
    if (isSearching) return VERB_SEARCH.search(query)
    if (filter === 'all') return []
    if (filter === 'life') return VERBS.filter((verb) => verb.life)
    if (filter === 'separable') return VERBS.filter((verb) => verb.prefix)
    if (filter === 'reflexive') return VERBS.filter((verb) => verb.reflexive)
    return VERBS.filter((verb) => verb.level === filter)
  }, [isSearching, query, filter])

  const showPyramid = !isSearching && filter === 'all'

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
    if (normalize(value) && filter !== 'all') setFilter('all')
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

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: `${num(list.length)} فعلًا يطابق «${query.trim()}»`,
      }
    : filter === 'life'
      ? {
          eyebrow: 'الحياة اليومية',
          title: 'للمكتب والحياة',
          sub: `${num(TOTAL_LIFE)} فعلًا تحتاجها في المواعيد والإجراءات اليومية.`,
        }
      : filter === 'separable'
        ? {
            eyebrow: 'البنية',
            title: 'الأفعال المنفصلة',
            sub: `${num(list.length)} فعلًا يعود prefixها إلى نهاية الجملة.`,
          }
        : filter === 'reflexive'
          ? {
              eyebrow: 'البنية',
              title: 'الأفعال الانعكاسية',
              sub: `${num(list.length)} فعلًا يحتاج ضميرًا يعود إلى الفاعل.`,
            }
          : {
          eyebrow: 'المستوى',
          title: `أفعال ${filter}`,
          sub: `${num(list.length)} فعلًا في هذا المستوى، مرتّبة بحسب حضورها.`,
        }

  return (
    <main className="screen screen--home">
      <div className="top-scrim" aria-hidden="true" />
      <div
        className="home-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          homeCache.scroll = event.currentTarget.scrollTop
        }}
      >
        <header className="masthead">
          <div className="masthead-row">
            <div className="brand">
              <div className="brand-line">
                <h1 className="brand-lockup">
                  <BrandMark className="brand-mark" title="K3" />
                  <span className="brand-dot" aria-hidden="true">
                    .
                  </span>
                </h1>
              </div>
              <p>مرجع الألمانية للحياة اليومية</p>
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
              aria-label="ابحث عن فعل"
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

          <div className="chips" role="group" aria-label="تصفية الأفعال">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => changeFilter(item.id)}
              >
                {item.id === 'life' && <span className="chip-dot" aria-hidden="true" />}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="home-body">
          {showPyramid ? (
            <>
              <div className="section-head">
                <span className="eyebrow">K3 · {num(VERBS.length)} فعلًا</span>
                <h2 className="section-title">خريطة الأفعال</h2>
                <p className="section-sub">
                  كلّما كبر الفعل، كان أكثر حضورًا. اضغط عليه لتراه كاملًا.
                </p>
              </div>

              <div
                className={`pyramid${animateTiers ? ' is-entering' : ''}`}
                aria-label="أفعال ألمانية مرتّبة بحسب الأهمية"
              >
                {TIERS.map((tier) => {
                  const type = TIER_TYPE[tier.index]
                  const style = {
                    '--tier-size': `${type.de}px`,
                    '--tier-gloss': `${type.ar}px`,
                    '--tier-delay': `${tier.index * 60}ms`,
                    '--tier-reveal-delay': `${150 + tier.index * 20}ms`,
                  } as CSSProperties
                  return (
                    <div className="tier" key={tier.index} style={style}>
                      {tier.verbs.map((verb) => (
                        <button
                          key={verb.inf}
                          type="button"
                          className="verb-token"
                          data-focus-key={`verb:${verb.inf}`}
                          onClick={() => onOpen(verb.inf)}
                          aria-label={`${verbLemma(verb)} — ${verb.ar}`}
                        >
                          <span className="token-de" dir="ltr" lang="de">
                            {verbLemma(verb)}
                          </span>
                          <span className="token-ar">{verb.ar}</span>
                          {verb.life && <span className="token-life" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  )
                })}
              </div>

              <p className="pyramid-hint">اضغط على أي فعل لتصريفه كاملًا.</p>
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
                  {list.map((verb) => (
                    <VerbRow
                      key={verb.inf}
                      verb={verb}
                      onOpen={() => onOpen(verb.inf)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا فعل بهذا الاسم</h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، مثل «sagen» أو «يقول».
                  </p>
                  <div className="suggestions">
                    {['sagen', 'gehen', 'beantragen', 'يقول'].map((suggestion) => (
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

          {!installed && (
            <section className="install-card" aria-label="تثبيت التطبيق">
              <div className="install-card-head">
                <span className="install-mark" aria-hidden="true">
                  <InstallIcon size={21} />
                </span>
                <div>
                  <span className="eyebrow">على شاشتك</span>
                  <h3>خُذ K3 معك</h3>
                </div>
              </div>
              <p className="install-copy">
                ثبّتها كتطبيق أصلي: بملء الشاشة، ومن دون إنترنت.
              </p>
              <button
                type="button"
                className="btn btn--ink install-cta"
                onClick={() => void handleInstall()}
              >
                <InstallIcon size={17} />
                تثبيت التطبيق
              </button>
              <span className="install-note">تعمل دون إنترنت · بلا إعلانات</span>
            </section>
          )}

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(VERBS.length)} فعلًا · {num(TOTAL_FORMS)} صيغة · ١٤ زمنًا
            </p>
            <p className="footer-note">صُمِّمت لمن يعيش الألمانية يومًا بيوم.</p>
            <p className="footer-credit">
              الخط{' '}
              <a href="https://font.thmanyah.com" target="_blank" rel="noreferrer">
                ثمانية
              </a>
              <span className="footer-dot" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                className="footer-link"
                onClick={() => go('/sources')}
              >
                المصادر والمنهج
              </button>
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
