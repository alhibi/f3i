import { BrandLockup, BrandWords } from '../components/BrandLockup'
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
import {
  clearSearchHistory,
  isHistoryEnabled,
  readHistory,
  recordSearch,
  setHistoryEnabled as persistHistoryEnabled,
} from '../lib/searchHistory'
import { VERB_SEARCH } from '../lib/verbSearch'
import { useInstall } from '../lib/install'
import { go, type VerbFocus } from '../lib/route'
import type { Verb } from '../lib/types'
import {
  lookupVerbForms,
  primaryFormMatch,
  summarizeFormMatches,
  suggestVerbInfinitives,
  type VerbFormMatch,
} from '../lib/verbForms'
import { searchGlobalSections, type GlobalGroup } from '../lib/globalSearch'
import { VerbRow } from '../components/VerbRow'
import { GlobalResultRow } from '../components/GlobalResultRow'
import { OfflineStatus } from '../components/OfflineStatus'
import { SpeechPanel } from '../components/SpeechPanel'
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
  { de: 26, ar: 11.5 },
  { de: 22, ar: 11 },
  { de: 19, ar: 11 },
  { de: 17, ar: 11 },
  { de: 16, ar: 11 },
  { de: 15.5, ar: 11 },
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

function matchesFilter(verb: Verb, filter: Filter): boolean {
  if (filter === 'all') return true
  if (filter === 'life') return Boolean(verb.life)
  if (filter === 'separable') return Boolean(verb.prefix)
  if (filter === 'reflexive') return Boolean(verb.reflexive)
  return verb.level === filter
}

/** Why this row matched a query that is not one of its head forms. */
function matchReason(verb: Verb, query: string): string | null {
  const needle = normalize(query)
  if (!needle) return null
  const examples = [...verb.ex, ...(verb.ex2 ?? [])]
  if (examples.some((text) => normalize(text).includes(needle))) {
    return 'ورد في مثال'
  }
  if (verb.note && normalize(verb.note).includes(needle)) return 'ورد في ملاحظة'
  if (verb.life && normalize(verb.life).includes(needle)) {
    return 'ورد في ملاحظة الحياة اليومية'
  }
  return null
}

type Scope = 'verbs' | 'all'

type HomeCache = {
  query: string
  filter: Filter
  scope: Scope
  scroll: number
}

/** Survives a service-worker update reload without resurrecting an old tab. */
const HOME_STATE_KEY = 'f3i:home:v1'
const FILTER_IDS: Filter[] = [
  'all',
  'A1',
  'A2',
  'B1',
  'B2',
  'life',
  'separable',
  'reflexive',
]
const SCOPE_IDS: Scope[] = ['verbs', 'all']

function readHomeCache(): HomeCache {
  const fallback: HomeCache = { query: '', filter: 'all', scope: 'all', scroll: 0 }
  if (typeof sessionStorage === 'undefined') return fallback
  try {
    const raw = sessionStorage.getItem(HOME_STATE_KEY)
    if (!raw) return fallback
    const saved = JSON.parse(raw) as Partial<HomeCache>
    return {
      query: typeof saved.query === 'string' ? saved.query.slice(0, 40) : '',
      filter:
        saved.filter && FILTER_IDS.includes(saved.filter) ? saved.filter : 'all',
      scope:
        saved.scope && SCOPE_IDS.includes(saved.scope) ? saved.scope : 'all',
      scroll:
        typeof saved.scroll === 'number' && Number.isFinite(saved.scroll)
          ? Math.max(0, saved.scroll)
          : 0,
    }
  } catch {
    return fallback
  }
}

function persistHomeCache() {
  if (typeof sessionStorage === 'undefined') return
  try {
    sessionStorage.setItem(HOME_STATE_KEY, JSON.stringify(homeCache))
  } catch {
    /* private mode */
  }
}

const homeCache: HomeCache = readHomeCache()

type Props = {
  onOpen: (inf: string, focus?: VerbFocus) => void
}

export function Home({ onOpen }: Props) {
  const [query, setQuery] = useState(homeCache.query)
  const [filter, setFilter] = useState<Filter>(homeCache.filter)
  const [scope, setScope] = useState<Scope>(homeCache.scope)
  const [globalState, setGlobalState] = useState<{
    query: string
    groups: GlobalGroup[]
    heavyDone: boolean
  }>({ query: '', groups: [], heavyDone: true })
  const restoredQueryRef = useRef(homeCache.query)
  const userQueryRef = useRef(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [historyOn, setHistoryOn] = useState(() => isHistoryEnabled())
  const [history, setHistory] = useState<string[]>(() =>
    isHistoryEnabled() ? readHistory() : [],
  )
  const [searchFocused, setSearchFocused] = useState(false)
  const searchAreaRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [animateTiers] = useState(() => homeCache.scroll === 0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const scrollSaveRef = useRef(0)
  const { installed, ios, requestInstall } = useInstall()

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = homeCache.scroll
  }, [])

  useEffect(() => {
    homeCache.query = query
    persistHomeCache()
  }, [query])

  useEffect(() => {
    homeCache.filter = filter
    persistHomeCache()
  }, [filter])

  useEffect(() => {
    homeCache.scope = scope
    persistHomeCache()
  }, [scope])

  // Record a settled query once typing pauses. One-character fragments never
  // enter the list, and a restored session query is not recorded again until
  // the visitor edits or submits it.
  useEffect(() => {
    if (!historyOn || !userQueryRef.current) return
    if (normalize(query).trim().length < 2) return
    const timer = window.setTimeout(() => {
      setHistory(recordSearch(query))
    }, 700)
    return () => window.clearTimeout(timer)
  }, [query, historyOn])

  useEffect(() => {
    return () => {
      window.clearTimeout(scrollSaveRef.current)
      persistHomeCache()
    }
  }, [])

  const isSearching = normalize(query).length > 0
  const showGlobal = isSearching && scope === 'all'
  const globalEligible = showGlobal && normalize(query).trim().length >= 2

  useEffect(() => {
    if (!globalEligible) return
    let cancelled = false
    const timer = setTimeout(() => {
      // A query restored from the session cache shows the lightweight tabs
      // immediately, but does not pull the 1 MB encyclopedia on page load.
      const includeHeavy =
        userQueryRef.current || query !== restoredQueryRef.current
      searchGlobalSections(
        query,
        (progress) => {
          if (cancelled) return
          setGlobalState({
            query,
            groups: progress.groups,
            heavyDone: progress.heavyDone,
          })
        },
        { includeHeavy },
      )
        .then((groups) => {
          if (!cancelled) setGlobalState({ query, groups, heavyDone: true })
        })
        .catch(() => {
          if (!cancelled) setGlobalState({ query, groups: [], heavyDone: true })
        })
    }, 120)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [globalEligible, query])

  const globalGroups = globalState.query === query ? globalState.groups : []
  const otherCount = globalGroups.reduce((sum, group) => sum + group.total, 0)
  // A result is pending until the state belongs to the current query, and the
  // encyclopedia/world stage is still marked as pending while it loads.
  const globalPending = globalEligible && globalState.query !== query
  const heavyPending =
    globalEligible && globalState.query === query && !globalState.heavyDone
  const searchPending = globalPending || heavyPending

  // Every displayed conjugation form points back to its verb. Exact form
  // matches come first and carry the tense/person they came from.
  const morphByVerb = useMemo(() => {
    const map = new Map<string, VerbFormMatch[]>()
    if (!isSearching) return map
    for (const match of lookupVerbForms(query)) {
      const list = map.get(match.verb.inf)
      if (list) list.push(match)
      else map.set(match.verb.inf, [match])
    }
    return map
  }, [isSearching, query])

  const searchResults = useMemo(() => {
    if (!isSearching) return []
    const ordered: Verb[] = []
    const seen = new Set<string>()
    for (const matches of morphByVerb.values()) {
      const verb = matches[0].verb
      if (seen.has(verb.inf)) continue
      seen.add(verb.inf)
      ordered.push(verb)
    }
    for (const verb of VERB_SEARCH.search(query)) {
      if (seen.has(verb.inf)) continue
      seen.add(verb.inf)
      ordered.push(verb)
    }
    return ordered
  }, [isSearching, query, morphByVerb])

  const list = useMemo(() => {
    const pool = isSearching ? searchResults : VERBS
    if (!isSearching && filter === 'all') return []
    return pool.filter((verb) => matchesFilter(verb, filter))
  }, [isSearching, searchResults, filter])

  const fuzzy = useMemo(
    () => (isSearching ? suggestVerbInfinitives(query) : []),
    [isSearching, query],
  )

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
    userQueryRef.current = true
    setQuery(value)
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    requestAnimationFrame(revealResults)
  }

  function changeScope(next: Scope) {
    haptic(5)
    if (next === 'all') userQueryRef.current = true
    setScope(next)
    requestAnimationFrame(revealResults)
  }

  function rememberCurrentQuery() {
    if (!historyOn || !isSearching) return
    setHistory(recordSearch(query))
  }

  function chooseHistoryItem(item: string) {
    haptic(5)
    setHistory(recordSearch(item))
    changeQuery(item)
    requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  function toggleHistory() {
    haptic(5)
    const next = !historyOn
    setHistoryOn(next)
    setHistory(persistHistoryEnabled(next))
  }

  function clearHistoryList() {
    haptic(5)
    clearSearchHistory()
    setHistory([])
  }

  function renderVerb(verb: Verb) {
    const matches = morphByVerb.get(verb.inf) ?? []
    const best = primaryFormMatch(matches)
    const reason = isSearching ? matchReason(verb, query) : null
    const focus: VerbFocus | undefined =
      best && best.person !== null
        ? {
            tenseId: best.tenseId,
            person: best.person,
            form: best.form,
          }
        : undefined
    const hint = best ? (
      <>
        الصيغة: <bdi dir="ltr" lang="de">{best.form}</bdi> —{' '}
        {summarizeFormMatches(matches)}
      </>
    ) : (
      (reason ?? undefined)
    )
    return (
      <VerbRow
        key={verb.inf}
        verb={verb}
        hint={hint}
        onOpen={() => onOpen(verb.inf, focus)}
      />
    )
  }

  function renderSuggestions() {
    return (
      <>
        {fuzzy.length > 0 && (
          <div className="suggestions suggestions--fuzzy">
            <span className="suggestions-label">هل تقصد:</span>
            {fuzzy.map((verb) => (
              <button
                key={verb.inf}
                type="button"
                onClick={() => changeQuery(verb.inf)}
              >
                {verb.inf}
              </button>
            ))}
          </div>
        )}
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
      </>
    )
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  const heading = isSearching
    ? scope === 'all'
      ? {
          eyebrow: 'بحث شامل',
          title: 'البحث في K3',
          sub: globalPending
            ? `${num(list.length)} نتيجة في الأفعال · جارٍ البحث في بقية الأقسام…`
            : `${num(list.length)} نتيجة في الأفعال · ${num(otherCount)} في الأقسام الأخرى`,
        }
      : {
          eyebrow: 'بحث',
          title: 'نتائج البحث',
          sub:
            filter !== 'all' && searchResults.length !== list.length
              ? `${num(list.length)} من ${num(searchResults.length)} فعلًا يطابق «${query.trim()}» ضمن التصفية الحالية`
              : `${num(list.length)} فعلًا يطابق «${query.trim()}»`,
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
    <main className="screen screen--verbs">
      <div className="top-scrim" aria-hidden="true" />
      <div
        className="home-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          homeCache.scroll = event.currentTarget.scrollTop
          window.clearTimeout(scrollSaveRef.current)
          scrollSaveRef.current = window.setTimeout(persistHomeCache, 180)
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
          <div
            className="search-area"
            ref={searchAreaRef}
            onFocusCapture={() => setSearchFocused(true)}
            onBlurCapture={(event) => {
              if (
                !searchAreaRef.current?.contains(
                  event.relatedTarget as Node | null,
                )
              ) {
                setSearchFocused(false)
              }
            }}
          >
            <div className="search-field">
              <SearchIcon size={19} className="search-icon" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => changeQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') rememberCurrentQuery()
                }}
                onBlur={rememberCurrentQuery}
                placeholder="ابحث في كل الأقسام…"
                aria-label="ابحث في التطبيق"
                aria-controls="home-search-history"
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

            {searchFocused && !isSearching && (
              <section
                id="home-search-history"
                className="search-history"
                aria-label="سجل البحث"
              >
                <div className="search-history-head">
                  <span className="search-history-title">
                    عمليات البحث الأخيرة
                  </span>
                  {historyOn && history.length > 0 && (
                    <button
                      type="button"
                      className="search-history-clear"
                      onClick={clearHistoryList}
                    >
                      مسح السجل
                    </button>
                  )}
                </div>
                {historyOn && history.length > 0 ? (
                  <div className="search-history-list">
                    {history.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="search-history-chip"
                        dir="auto"
                        onClick={() => chooseHistoryItem(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="search-history-empty">
                    {historyOn
                      ? 'ستظهر هنا آخر عمليات البحث على هذا الجهاز.'
                      : 'سجل البحث متوقف، ولا تُحفظ أي عبارة تبحث عنها.'}
                  </p>
                )}
                <div className="search-history-foot">
                  <span>يُحفظ على هذا الجهاز فقط.</span>
                  <button
                    type="button"
                    className="search-history-toggle"
                    aria-pressed={historyOn}
                    onClick={toggleHistory}
                  >
                    {historyOn ? 'إيقاف الحفظ' : 'تشغيل الحفظ'}
                  </button>
                </div>
              </section>
            )}
          </div>

          {isSearching && (
            <div
              className="topic-scope search-scope"
              role="group"
              aria-label="نطاق البحث"
            >
              <button
                type="button"
                className={`topic-scope-btn${scope === 'verbs' ? ' is-active' : ''}`}
                aria-pressed={scope === 'verbs'}
                onClick={() => changeScope('verbs')}
              >
                الأفعال
              </button>
              <button
                type="button"
                className={`topic-scope-btn${scope === 'all' ? ' is-active' : ''}`}
                aria-pressed={scope === 'all'}
                onClick={() => changeScope('all')}
              >
                كل الأقسام
              </button>
            </div>
          )}
          {showGlobal && !globalEligible && (
            <p className="search-scope-hint">
              اكتب حرفين على الأقل للبحث في الأقسام الأخرى.
            </p>
          )}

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

              {showGlobal ? (
                <div className="global-results">
                  {list.length > 0 ? (
                    <section className="global-group" aria-label="الأفعال">
                      <div className="global-group-head">
                        <h3>الأفعال</h3>
                        <span>
                          {num(list.length)}
                          {filter !== 'all' &&
                          searchResults.length !== list.length
                            ? ` من ${num(searchResults.length)}`
                            : ''}{' '}
                          نتيجة
                        </span>
                      </div>
                      <div className="result-list">{list.map(renderVerb)}</div>
                    </section>
                  ) : searchResults.length > 0 ? (
                    <div className="global-filter-empty">
                      <p>
                        لا أفعال ضمن التصفية الحالية. توجد{' '}
                        {num(searchResults.length)} نتيجة في المستويات والتصنيفات
                        الأخرى.
                      </p>
                      <button
                        type="button"
                        className="btn btn--ink"
                        onClick={() => changeFilter('all')}
                      >
                        مسح تصفية الأفعال
                      </button>
                    </div>
                  ) : null}

                  {searchPending && (
                    <p className="global-loading" aria-live="polite">
                      {globalPending
                        ? 'جارٍ البحث في بقية الأقسام…'
                        : 'جارٍ البحث في الموسوعة والمواقف والعالم…'}
                    </p>
                  )}

                  {globalGroups.map((group) => (
                    <section
                      key={group.id}
                      className="global-group"
                      aria-label={group.label}
                    >
                      <div className="global-group-head">
                        <h3>{group.label}</h3>
                        <span>{num(group.total)} نتيجة</span>
                      </div>
                      <div className="global-list">
                        {group.hits.map((item) => (
                          <GlobalResultRow
                            key={`${item.section}:${item.id}`}
                            hit={item}
                          />
                        ))}
                      </div>
                    </section>
                  ))}

                  {!searchPending &&
                    list.length === 0 &&
                    globalGroups.length === 0 && (
                      <div className="empty">
                        <span className="empty-mark" aria-hidden="true">
                          ؟
                        </span>
                        <h2>لا نتائج بهذا البحث</h2>
                        <p>
                          {globalEligible
                            ? 'جرّب كلمة أخرى بالألمانية أو بالعربية، أو ابحث في الأفعال فقط.'
                            : 'اكتب حرفين على الأقل للبحث في بقية الأقسام.'}
                        </p>
                        {renderSuggestions()}
                      </div>
                    )}
                </div>
              ) : list.length > 0 ? (
                <div className="result-list">{list.map(renderVerb)}</div>
              ) : isSearching && searchResults.length > 0 ? (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا نتائج ضمن التصفية الحالية</h2>
                  <p>
                    توجد {num(searchResults.length)} نتيجة لـ«{query.trim()}» في
                    المستويات والتصنيفات الأخرى.
                  </p>
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={() => changeFilter('all')}
                  >
                    مسح التصفية
                  </button>
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>{isSearching ? 'لا فعل بهذا الاسم' : 'لا أفعال في هذا التصنيف'}</h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، مثل «sagen» أو «يقول».
                  </p>
                  {renderSuggestions()}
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
            <OfflineStatus />
            <SpeechPanel />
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
