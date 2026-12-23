import { BrandLockup, BrandWords } from '../components/BrandLockup'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  DOMAIN_META,
  ENCYCLOPEDIA_TYPE_ORDER,
  REGISTER_META,
  TYPE_META,
  dialogueLinesLabel,
  entryCountLabel,
  entryMatchLabel,
  exampleCountLabel,
  lineCountLabel,
  moreEntriesLabel,
  scenarioCountLabel,
  scenarioMatchLabel,
} from '../lib/encyclopedia'
import {
  ENTRY_CARDS,
  FEATURED_CARDS,
  SCENARIO_CARDS,
  TOTAL_DIALOGUE_LINES,
  TOTAL_EXAMPLES,
  TOTAL_SCENARIO_LINES,
  TYPE_COUNTS,
} from '../lib/encyclopediaIndex'
import type {
  EncyclopediaDomain,
  EncyclopediaEntryCard,
  EncyclopediaLevel,
  EncyclopediaScenarioCard,
  EncyclopediaType,
} from '../lib/encyclopediaTypes'
import { useInstall } from '../lib/install'
import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { InstallHelp } from '../components/InstallHelp'
import {
  ChevronLeftIcon,
  CloseIcon,
  InfoIcon,
  InstallIcon,
  LayersIcon,
  SearchIcon,
} from '../components/Icons'

type View = 'entries' | 'scenes'
type Filter = 'all' | EncyclopediaType
type LevelFilter = 'all' | EncyclopediaLevel
type DomainFilter = 'all' | EncyclopediaDomain

const LEVELS: LevelFilter[] = ['all', 'A1', 'A2', 'B1', 'B2', 'C1']
const DOMAINS = Object.keys(DOMAIN_META) as EncyclopediaDomain[]

// The full-text search bodies ship as their own chunk. The map and the
// filtered lists work from the light index alone, so search code is fetched
// only after the visitor actually types a query (or opens the scenes list).
type EncyclopediaSearchApi = typeof import('../lib/encyclopediaSearch')
let searchApiPromise: Promise<EncyclopediaSearchApi> | null = null
function loadSearchApi(): Promise<EncyclopediaSearchApi> {
  if (!searchApiPromise) {
    searchApiPromise = import('../lib/encyclopediaSearch').catch(
      (error: unknown) => {
        searchApiPromise = null
        throw error
      },
    )
  }
  return searchApiPromise
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...ENCYCLOPEDIA_TYPE_ORDER.map((type) => ({
    id: type,
    label: TYPE_META[type].short,
  })),
]

const indexCache: {
  query: string
  filter: Filter
  level: LevelFilter
  domain: DomainFilter
  view: View
  browseAll: boolean
  scroll: number
  visible: number
} = {
  query: '',
  filter: 'all',
  level: 'all',
  domain: 'all',
  view: 'entries',
  browseAll: false,
  scroll: 0,
  visible: 24,
}

function typeLabel(type: EncyclopediaType): string {
  return TYPE_META[type].title
}

type Props = {
  onOpenEntry: (id: string) => void
  onOpenScenario: (id: string) => void
}

export function Encyclopedia({ onOpenEntry, onOpenScenario }: Props) {
  const [query, setQuery] = useState(indexCache.query)
  const [filter, setFilter] = useState<Filter>(indexCache.filter)
  const [level, setLevel] = useState<LevelFilter>(indexCache.level)
  const [domain, setDomain] = useState<DomainFilter>(indexCache.domain)
  const [view, setView] = useState<View>(indexCache.view)
  const [browseAll, setBrowseAll] = useState(indexCache.browseAll)
  const [visible, setVisible] = useState(indexCache.visible)
  const [helpOpen, setHelpOpen] = useState(false)
  const [searchState, setSearchState] = useState<{
    query: string
    filter: Filter
    entries: EncyclopediaEntryCard[]
    scenes: EncyclopediaScenarioCard[]
  } | null>(null)
  const [searchFailure, setSearchFailure] = useState<{
    query: string
    filter: Filter
  } | null>(null)
  const [searchAttempt, setSearchAttempt] = useState(0)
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

  useEffect(() => {
    indexCache.domain = domain
  }, [domain])

  useEffect(() => {
    indexCache.view = view
  }, [view])

  useEffect(() => {
    indexCache.browseAll = browseAll
  }, [browseAll])

  useEffect(() => {
    indexCache.visible = visible
  }, [visible])

  const trimmedQuery = query.trim()
  // A query of nothing but diacritics normalizes to an empty key; treating it
  // as a search would match every entry through includes('').
  const isSearching = normalize(trimmedQuery).length > 0

  useEffect(() => {
    if (!isSearching) return
    let cancelled = false
    loadSearchApi()
      .then((api) => {
        if (cancelled) return
        setSearchFailure(null)
        setSearchState({
          query: trimmedQuery,
          filter,
          entries: api.searchEntries(trimmedQuery, filter),
          scenes: api.searchScenarios(trimmedQuery),
        })
      })
      .catch(() => {
        if (cancelled) return
        setSearchState(null)
        setSearchFailure({ query: trimmedQuery, filter })
      })
    return () => {
      cancelled = true
    }
  }, [isSearching, trimmedQuery, filter, searchAttempt])

  const searchReady =
    !isSearching ||
    (searchState !== null &&
      searchState.query === trimmedQuery &&
      searchState.filter === filter)
  const searchFailed =
    isSearching &&
    searchFailure !== null &&
    searchFailure.query === trimmedQuery &&
    searchFailure.filter === filter
  const searchPending = isSearching && !searchReady && !searchFailed

  const entryResults = useMemo(() => {
    if (
      !isSearching &&
      filter === 'all' &&
      level === 'all' &&
      domain === 'all' &&
      !browseAll
    ) {
      return []
    }
    const pool = isSearching
      ? searchReady && searchState
        ? searchState.entries
        : []
      : ENTRY_CARDS.filter(
          (entry) => filter === 'all' || entry.type === filter,
        )
    return pool.filter(
      (entry) =>
        (level === 'all' || entry.level === level) &&
        (domain === 'all' || entry.domains.includes(domain)),
    )
  }, [isSearching, searchReady, searchState, filter, browseAll, level, domain])

  const sceneResults = useMemo(() => {
    const pool =
      isSearching
        ? searchReady && searchState
          ? searchState.scenes
          : []
        : SCENARIO_CARDS
    return pool.filter(
      (scenario) =>
        (level === 'all' || scenario.level === level) &&
        (domain === 'all' || scenario.domain === domain),
    )
  }, [isSearching, searchReady, searchState, level, domain])

  const showMap =
    view === 'entries' &&
    !isSearching &&
    filter === 'all' &&
    level === 'all' &&
    domain === 'all' &&
    !browseAll
  const listLength =
    view === 'scenes' ? sceneResults.length : entryResults.length
  const shownEntries = view === 'scenes' ? [] : entryResults.slice(0, visible)
  const shownScenes = view === 'scenes' ? sceneResults.slice(0, visible) : []
  const shownCount =
    view === 'scenes' ? shownScenes.length : shownEntries.length
  const hasMore = listLength > shownCount
  const activeType = filter === 'all' ? null : filter

  const heading =
    view === 'scenes'
      ? isSearching
        ? {
            eyebrow: 'بحث في المواقف',
            title: 'مواقف تطابق بحثك',
            sub: searchFailed
              ? 'تعذّر تحميل فهرس البحث.'
              : searchPending
                ? 'جارٍ البحث في المواقف…'
                : scenarioMatchLabel(sceneResults.length, trimmedQuery),
          }
        : {
            eyebrow: 'الحياة الحقيقية',
            title: 'مواقف كاملة، لا عبارات معلّقة',
            sub: `${scenarioCountLabel(SCENARIO_CARDS.length)} · ${dialogueLinesLabel(TOTAL_SCENARIO_LINES)} · ترجمة عربية`,
          }
      : isSearching
        ? {
            eyebrow: activeType ? typeLabel(activeType) : 'بحث',
            title: 'نتائج البحث',
            sub: searchFailed
              ? 'تعذّر تحميل فهرس البحث.'
              : searchPending
                ? 'جارٍ البحث…'
                : entryMatchLabel(entryResults.length, trimmedQuery),
          }
        : browseAll
          ? {
              eyebrow: 'كل الطبقات',
              title: 'كل المداخل',
              sub: `${num(ENTRY_CARDS.length)} مدخلًا · ${num(TYPE_COUNTS.redemittel + TYPE_COUNTS.fixed)} صيغة تواصل وثابتة · ${num(TYPE_COUNTS.idiom + TYPE_COUNTS.collocation)} تعبيرًا وتلازمًا`,
            }
          : filter === 'all'
            ? {
                eyebrow: 'الموسوعة',
                title: 'كل المداخل',
                sub: '',
              }
            : {
                eyebrow: typeLabel(filter),
                title: TYPE_META[filter].title,
                sub: `${entryCountLabel(entryResults.length)} · ${TYPE_META[filter].definition}`,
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
    setVisible(24)
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    setBrowseAll(false)
    setView('entries')
    setVisible(24)
    requestAnimationFrame(revealResults)
  }

  function changeView(next: View) {
    haptic(5)
    setView(next)
    setQuery('')
    setVisible(24)
    requestAnimationFrame(revealResults)
  }

  function changeLevel(next: LevelFilter) {
    haptic(5)
    setLevel(next)
    setVisible(24)
    requestAnimationFrame(revealResults)
  }

  function changeDomain(next: DomainFilter) {
    haptic(5)
    setDomain(next)
    setVisible(24)
    requestAnimationFrame(revealResults)
  }

  function browseEverything() {
    haptic(5)
    setFilter('all')
    setBrowseAll(true)
    setView('entries')
    setVisible(24)
    setQuery('')
    requestAnimationFrame(revealResults)
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  function retrySearch() {
    setSearchFailure(null)
    setSearchAttempt((value) => value + 1)
  }

  function renderSearchError() {
    return (
      <div className="empty" role="alert">
        <span className="empty-mark" aria-hidden="true">
          !
        </span>
        <h2>تعذّر تحميل البحث</h2>
        <p>
          لم يكتمل تحميل فهرس البحث. تحقق من الاتصال ثم أعد المحاولة.
        </p>
        <button type="button" className="btn btn--ink" onClick={retrySearch}>
          إعادة المحاولة
        </button>
      </div>
    )
  }

  function renderEmpty() {
    return (
      <div className="empty">
        <span className="empty-mark" aria-hidden="true">
          ؟
        </span>
        <h2>
          {view === 'scenes' ? 'لا موقف بهذا البحث' : 'لا مدخل بهذا البحث'}
        </h2>
        <p>
          جرّب كلمة ألمانية، أو معنى بالعربية، أو وظيفة مثل «اعتذار»،
          «استفسار»، «تسوق»، أو «رفض».
        </p>
        <div className="suggestions">
          {['Termin', 'اعتذار', 'auf dem Schlauch', 'تسوق'].map(
            (suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => changeQuery(suggestion)}
              >
                {suggestion}
              </button>
            ),
          )}
        </div>
      </div>
    )
  }

  return (
    <main className="screen screen--encyclopedia">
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
              placeholder={
                view === 'scenes'
                  ? 'ابحث عن موقف أو عبارة داخل الحوار…'
                  : 'ابحث بالألمانية أو العربية أو بالوظيفة…'
              }
              aria-label={
                view === 'scenes'
                  ? 'ابحث في مواقف الموسوعة'
                  : 'ابحث في الموسوعة'
              }
              enterKeyHint="search"
              inputMode="search"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              maxLength={50}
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

          <div className="enc-view-switch" role="group" aria-label="نوع العرض">
            <button
              type="button"
              aria-pressed={view === 'entries'}
              className={view === 'entries' ? 'is-active' : ''}
              onClick={() => changeView('entries')}
            >
              المداخل
            </button>
            <button
              type="button"
              aria-pressed={view === 'scenes'}
              className={view === 'scenes' ? 'is-active' : ''}
              onClick={() => changeView('scenes')}
            >
              المواقف
            </button>
          </div>

          {view === 'entries' && (
            <div
              className="chips enc-chips"
              role="group"
              aria-label="تصفية الموسوعة"
            >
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
          )}

          {!showMap && (
            <div className="filter-row">
              <label className="filter-select-wrap">
                <span>المستوى</span>
                <select
                  className="filter-select"
                  value={level}
                  onChange={(event) =>
                    changeLevel(event.target.value as LevelFilter)
                  }
                  aria-label="تصفية حسب المستوى"
                >
                  {LEVELS.map((item) => (
                    <option key={item} value={item}>
                      {item === 'all' ? 'كل المستويات' : item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="filter-select-wrap">
                <span>المجال</span>
                <select
                  className="filter-select"
                  value={domain}
                  onChange={(event) =>
                    changeDomain(event.target.value as DomainFilter)
                  }
                  aria-label="تصفية حسب مجال الحياة"
                >
                  <option value="all">كل المجالات</option>
                  {DOMAINS.map((id) => (
                    <option key={id} value={id}>
                      {DOMAIN_META[id].short}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>

        <div className="home-body">
          {showMap ? (
            <div className="enc-map">
              <div className="section-head">
                <span className="eyebrow">
                  K3 · {num(ENTRY_CARDS.length)} مدخلًا حيًّا
                </span>
                <h2 className="section-title">موسوعة لا قاموس</h2>
                <p className="section-sub">
                  ثلاث عشرة طبقة لغوية، من التعبير الاصطلاحي إلى لغة الشارع
                  والمرادفات والاختصارات. كل مدخل يشرح «كيف يُقال» و«متى
                  يُقال»، وليس ترجمةً فقط.
                </p>
              </div>

              <button
                type="button"
                className="guide-link enc-guide-link"
                onClick={() => go('/encyclopedia/guide')}
              >
                <InfoIcon size={15} />
                <span>دليل الأنواع: كيف تفرّق بين الاصطلاحي والتلازم والثابت؟</span>
                <ChevronLeftIcon size={14} />
              </button>

              <section className="enc-section" aria-labelledby="enc-types-title">
                <div className="enc-section-head">
                  <div>
                    <span className="eyebrow" lang="de">
                      Bausteine
                    </span>
                    <h3 id="enc-types-title" className="enc-section-title">
                      الطبقات الثلاث عشرة
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="enc-text-btn"
                    onClick={browseEverything}
                  >
                    تصفّح كل المداخل
                    <ChevronLeftIcon size={14} />
                  </button>
                </div>

                <div className="enc-type-grid">
                  {ENCYCLOPEDIA_TYPE_ORDER.map((type) => {
                    const meta = TYPE_META[type]
                    return (
                      <button
                        key={type}
                        type="button"
                        className={`enc-type-card enc-type--${type}`}
                        onClick={() => changeFilter(type)}
                      >
                        <span className="enc-type-top">
                          <span className="enc-type-de" lang="de">
                            {meta.de}
                          </span>
                          <span className="enc-type-count">
                            {num(TYPE_COUNTS[type])}
                          </span>
                        </span>
                        <span className="enc-type-title">{meta.title}</span>
                        <span className="enc-type-def">{meta.definition}</span>
                        <span className="enc-type-boundary">
                          {meta.boundary}
                        </span>
                        <ChevronLeftIcon
                          size={14}
                          className="enc-type-arrow"
                        />
                      </button>
                    )
                  })}
                </div>
              </section>

              <section className="enc-section" aria-labelledby="enc-featured-title">
                <div className="enc-section-head">
                  <div>
                    <span className="eyebrow">مختارات</span>
                    <h3 id="enc-featured-title" className="enc-section-title">
                      ابدأ من هنا
                    </h3>
                  </div>
                  <span className="enc-section-note">
                    {num(FEATURED_CARDS.length)} مدخلًا مختارًا
                  </span>
                </div>
                <div className="enc-entry-list">
                  {FEATURED_CARDS.map((entry) => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      onOpen={() => onOpenEntry(entry.id)}
                    />
                  ))}
                </div>
              </section>

              <section className="enc-section" aria-labelledby="enc-scenes-title">
                <div className="enc-section-head">
                  <div>
                    <span className="eyebrow" lang="de">
                      Szenen
                    </span>
                    <h3 id="enc-scenes-title" className="enc-section-title">
                      مواقف الحياة
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="enc-text-btn"
                    onClick={() => changeView('scenes')}
                  >
                    كل المواقف
                    <ChevronLeftIcon size={14} />
                  </button>
                </div>
                <p className="enc-section-lede">
                  حوارات كاملة مع موظف، جار، زميل أو صديق. كل موقف يحمل
                  عباراته المفتاحية وما ينبغي تجنّبه.
                </p>
                <div className="enc-scene-grid">
                  {SCENARIO_CARDS.slice(0, 6).map((scenario) => (
                    <ScenarioCard
                      key={scenario.id}
                      scenario={scenario}
                      onOpen={() => onOpenScenario(scenario.id)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="enc-wide-link"
                  onClick={() => changeView('scenes')}
                >
                  افتح {scenarioCountLabel(SCENARIO_CARDS.length)}
                  <ChevronLeftIcon size={15} />
                </button>
              </section>

              <footer className="home-footer enc-footer">
                <div className="footer-mark" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <p className="footer-stat">
                  {entryCountLabel(ENTRY_CARDS.length)} ·{' '}
                  {exampleCountLabel(TOTAL_EXAMPLES)} ·{' '}
                  {dialogueLinesLabel(TOTAL_DIALOGUE_LINES)}
                </p>
                <p className="footer-note">
                  {scenarioCountLabel(SCENARIO_CARDS.length)} ·{' '}
                  {num(TOTAL_SCENARIO_LINES)} سطرًا في الحوارات
                </p>
                <p className="footer-credit">
                  العربية والألمانية، بلا ترجمة حرفية.
                  <span className="footer-dot" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => go('/sources')}
                  >
                    المصادر
                  </button>
                </p>
              </footer>
            </div>
          ) : (
            <section className="enc-results" aria-label={heading.title}>
              <div className="section-head results-head">
                <span className="eyebrow">{heading.eyebrow}</span>
                <h2 className="section-title">{heading.title}</h2>
                <p className="section-sub" aria-live="polite" aria-atomic="true">
                  {heading.sub}
                </p>
              </div>

              {activeType && !isSearching && (
                <div className={`enc-type-note enc-type--${activeType}`}>
                  <LayersIcon size={16} />
                  <p>{TYPE_META[activeType].boundary}</p>
                </div>
              )}

              {searchFailed ? (
                renderSearchError()
              ) : searchPending ? (
                <p className="global-loading" role="status" aria-live="polite">
                  {view === 'scenes'
                    ? 'جارٍ تحميل فهرس المواقف…'
                    : 'جارٍ تحميل فهرس البحث…'}
                </p>
              ) : view === 'scenes' ? (
                shownScenes.length > 0 ? (
                  <div className="enc-scene-grid enc-scene-grid--full">
                    {shownScenes.map((scenario) => (
                      <ScenarioCard
                        key={scenario.id}
                        scenario={scenario}
                        onOpen={() => onOpenScenario(scenario.id)}
                      />
                    ))}
                  </div>
                ) : (
                  renderEmpty()
                )
              ) : shownEntries.length > 0 ? (
                <div className="enc-entry-list">
                  {shownEntries.map((entry) => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      onOpen={() => onOpenEntry(entry.id)}
                    />
                  ))}
                </div>
              ) : (
                renderEmpty()
              )}

              {!searchPending && !searchFailed && hasMore && (
                <button
                  type="button"
                  className="enc-more"
                  onClick={() => setVisible((value) => value + 24)}
                >
                  {view === 'scenes'
                    ? 'اعرض المزيد من المواقف'
                    : `اعرض ${moreEntriesLabel(Math.min(24, listLength - shownCount))}`}
                  <ChevronLeftIcon size={15} />
                </button>
              )}

              <footer className="home-footer enc-footer">
                <div className="footer-mark" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <p className="footer-stat">
                  {view === 'scenes'
                    ? `${scenarioCountLabel(SCENARIO_CARDS.length)} · ${dialogueLinesLabel(TOTAL_SCENARIO_LINES)}`
                    : `${entryCountLabel(ENTRY_CARDS.length)} · ${exampleCountLabel(TOTAL_EXAMPLES)}`}
                </p>
                <p className="footer-note">
                  كل ترجمة هنا تنقل المقصود والنبرة، لا الكلمات وحدها.
                </p>
              </footer>
            </section>
          )}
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

function EntryCard({
  entry,
  onOpen,
}: {
  entry: EncyclopediaEntryCard
  onOpen: () => void
}) {
  const meta = TYPE_META[entry.type]
  const domain = DOMAIN_META[entry.domains[0]]
  return (
    <button
      type="button"
      className={`enc-entry enc-type--${entry.type}`}
      data-focus-key={`entry:${entry.id}`}
      onClick={() => {
        haptic(5)
        onOpen()
      }}
    >
      <span className="enc-entry-main">
        <span className="enc-entry-top">
          <span className="enc-type-badge">{meta.short}</span>
          <span className={`level level--${entry.level.toLowerCase()}`}>
            {entry.level}
          </span>
          <span className="enc-register">
            {REGISTER_META[entry.register].short}
          </span>
          <span className="enc-domain">{domain.short}</span>
        </span>
        <span className="enc-entry-de" dir="ltr" lang="de">
          {entry.de}
        </span>
        <span className="enc-entry-ar">{entry.ar}</span>
        <span className="enc-entry-fn">{entry.function}</span>
      </span>
      <ChevronLeftIcon size={16} className="enc-entry-arrow" />
    </button>
  )
}

function ScenarioCard({
  scenario,
  onOpen,
}: {
  scenario: EncyclopediaScenarioCard
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      className="enc-scene"
      data-focus-key={`scenario:${scenario.id}`}
      onClick={() => {
        haptic(5)
        onOpen()
      }}
    >
      <span className="enc-scene-top">
        <span className="enc-scene-domain">
          {DOMAIN_META[scenario.domain].short}
        </span>
        <span className={`level level--${scenario.level.toLowerCase()}`}>
          {scenario.level}
        </span>
        <span className="enc-scene-lines">
          {lineCountLabel(scenario.lineCount)}
        </span>
      </span>
      <span className="enc-scene-title">{scenario.title}</span>
      <span className="enc-scene-de" dir="ltr" lang="de">
        {scenario.titleDe}
      </span>
      <span className="enc-scene-copy">{scenario.situation}</span>
      <span className="enc-scene-foot">
        <span>{scenario.goal}</span>
        <ChevronLeftIcon size={15} />
      </span>
    </button>
  )
}
