import { BrandMark } from '../components/BrandMark'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { CONJUNCTIONS, CONJUNCTION_GROUPS } from '../data/conjunctions'
import type { ConjunctionKind } from '../lib/conjunctionTypes'
import {
  CONJUNCTION_KIND_META,
  CONJUNCTION_RELATION_META,
  conjunctionCountLabel,
  searchSummary,
} from '../lib/conjunctions'
import { useInstall } from '../lib/install'
import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { createSearchIndex } from '../lib/search'
import { InstallHelp } from '../components/InstallHelp'
import {
  ChevronLeftIcon,
  CloseIcon,
  InfoIcon,
  InstallIcon,
  SearchIcon,
} from '../components/Icons'

type Filter = 'all' | ConjunctionKind

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...CONJUNCTION_GROUPS.map(({ kind }) => ({
    id: kind,
    label: CONJUNCTION_KIND_META[kind].short,
  })),
]

const CONJUNCTION_SEARCH = createSearchIndex(
  CONJUNCTIONS.map((conjunction) => {
  const kind = CONJUNCTION_KIND_META[conjunction.kind]
  const relation = CONJUNCTION_RELATION_META[conjunction.relation]
  const forms = [
    conjunction.lemma,
    conjunction.id,
    conjunction.gloss,
    conjunction.job,
    conjunction.logic,
    conjunction.order,
    conjunction.punctuation,
    conjunction.pattern ?? '',
    conjunction.note ?? '',
    kind.de,
    kind.ar,
    kind.title,
    kind.short,
    relation.de,
    relation.ar,
    ...conjunction.examples.flatMap((example) => [
      example.de,
      example.ar,
      example.order,
    ]),
    ...conjunction.contrasts.flatMap((item) => [
      item.other,
      item.diff,
      item.example?.de ?? '',
      item.example?.ar ?? '',
    ]),
    ...conjunction.mistakes.flatMap((item) => [
      item.wrong,
      item.right,
      item.why,
    ]),
  ]
    return {
      value: conjunction,
      head: [conjunction.lemma, conjunction.id, conjunction.gloss],
      body: forms,
    }
  }),
)

const indexCache: {
  query: string
  filter: Filter
  scroll: number
} = {
  query: '',
  filter: 'all',
  scroll: 0,
}

type Props = {
  onOpen: (id: string) => void
}

export function Konjunktionen({ onOpen }: Props) {
  const [query, setQuery] = useState(indexCache.query)
  const [filter, setFilter] = useState<Filter>(indexCache.filter)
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

  const isSearching = normalize(query).length > 0

  const results = useMemo(
    () => (isSearching ? CONJUNCTION_SEARCH.search(query) : []),
    [isSearching, query],
  )

  const filteredGroups = useMemo(() => {
    if (filter === 'all') return CONJUNCTION_GROUPS
    return CONJUNCTION_GROUPS.filter((group) => group.kind === filter)
  }, [filter])

  const family = filter === 'all' ? null : CONJUNCTION_KIND_META[filter]

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: searchSummary(results.length, query.trim()),
      }
    : {
        eyebrow: 'الوظيفة النحوية',
        title: family ? family.title : 'خريطة الربط',
        sub: family
          ? `${conjunctionCountLabel(
              filteredGroups[0]?.items.length ?? 0,
            )} · ${family.order}`
          : `${conjunctionCountLabel(CONJUNCTIONS.length)} موزّعة على أربع عائلات نحوية.`,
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

  return (
    <main className="screen screen--conjunctions">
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
                <BrandMark className="brand-mark" />
                <h1>
                  K3<span className="brand-dot">.</span>
                </h1>
              </div>
              <p>الربط: علاقة وترتيب</p>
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
              placeholder="ابحث بأداة أو بمعنى أو بعلاقة…"
              aria-label="ابحث عن أداة ربط ألمانية"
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

          <div
            className="chips konj-chips"
            role="group"
            aria-label="تصفية أدوات الربط بحسب العائلة"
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
        </div>

        <div className="home-body">
          {isSearching ? (
            <section aria-label={heading.title}>
              <div className="section-head results-head">
                <span className="eyebrow">{heading.eyebrow}</span>
                <h2 className="section-title">{heading.title}</h2>
                <p className="section-sub" aria-live="polite">
                  {heading.sub}
                </p>
              </div>

              {results.length > 0 ? (
                <div className="konj-rows">
                  {results.map((conjunction) => {
                    const kind = CONJUNCTION_KIND_META[conjunction.kind]
                    return (
                      <div
                        className="verb-row konj-row"
                        key={conjunction.id}
                      >
                        <button
                          type="button"
                          className="verb-row-main"
                          data-focus-key={`conjunction:${conjunction.id}`}
                          onClick={() => onOpen(conjunction.id)}
                        >
                          <span className="verb-row-text">
                            <span
                              className="verb-row-de konj-row-de"
                              dir="ltr"
                              lang="de"
                            >
                              {conjunction.lemma}
                            </span>
                            <span className="verb-row-ar konj-row-ar">
                              {conjunction.gloss}
                            </span>
                          </span>
                          <span className="verb-row-meta konj-row-meta">
                            <span
                              className={`konj-kind-pill konj-kind-pill--${conjunction.kind}`}
                            >
                              {kind.short}
                            </span>
                            <span className="konj-row-relation">
                              {
                                CONJUNCTION_RELATION_META[
                                  conjunction.relation
                                ].ar
                              }
                            </span>
                            <ChevronLeftIcon
                              size={17}
                              className="verb-row-chevron"
                            />
                          </span>
                        </button>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا أداة بهذا البحث</h2>
                  <p>
                    جرّب الأداة نفسها، أو معناها العربي، أو اسم العلاقة مثل
                    «تنازل» أو «شرط».
                  </p>
                  <div className="suggestions">
                    {['weil', 'denn', 'obwohl', 'entweder', 'تنازل'].map(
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
              )}
            </section>
          ) : (
            <>
              <section
                className="konj-intro"
                aria-labelledby="konj-intro-title"
              >
                <span className="eyebrow" lang="de">
                  Vier Familien
                </span>
                <h2 id="konj-intro-title">أربع عائلات، لا أربع قوائم</h2>
                <p>
                  التقسيم الأول نحوي: هل الأداة تُخضع الفعل، أم تتركه ثانيًا،
                  أم تعمل ظرفًا متحركًا؟ ثم يأتي المعنى: سبب، تنازل، شرط،
                  غرض، نتيجة.
                </p>
              </section>

              <button
                type="button"
                className="guide-link"
                onClick={() => go('/conjunctions/guide')}
              >
                <InfoIcon size={15} />
                <span>دليل الربط: من يملك الفعل؟</span>
                <ChevronLeftIcon size={14} />
              </button>

              <div className="konj-families">
                {CONJUNCTION_GROUPS.map(({ kind, items }) => {
                  const meta = CONJUNCTION_KIND_META[kind]
                  return (
                    <button
                      key={kind}
                      type="button"
                      className={`konj-family-card konj-family-card--${kind}`}
                      onClick={() => changeFilter(kind)}
                      aria-label={`عرض ${meta.title}`}
                    >
                      <span className="konj-family-card-top">
                        <span
                          className={`konj-kind-pill konj-kind-pill--${kind}`}
                        >
                          {meta.short}
                        </span>
                        <span className="konj-family-card-count">
                          {num(items.length)}
                        </span>
                      </span>
                      <span className="konj-family-card-title">
                        {meta.ar}
                      </span>
                      <span
                        className="konj-family-card-de"
                        dir="ltr"
                        lang="de"
                      >
                        {meta.de}
                      </span>
                      <span className="konj-family-card-rule">
                        {meta.rule}
                      </span>
                    </button>
                  )
                })}
              </div>

              {family && (
                <div className={`konj-filter-banner konj-filter-banner--${filter}`}>
                  <span>{family.rule}</span>
                  <button type="button" onClick={() => changeFilter('all')}>
                    كل العائلات
                  </button>
                </div>
              )}

              <div className="konj-sections">
                {filteredGroups.map(({ kind, items }, index) => {
                  const meta = CONJUNCTION_KIND_META[kind]
                  return (
                    <section
                      className={`konj-family konj-family--${kind}`}
                      key={kind}
                      aria-labelledby={`konj-family-${kind}`}
                    >
                      <div className="konj-family-head">
                        <div className="konj-family-top">
                          <span
                            className={`konj-kind-pill konj-kind-pill--${kind}`}
                          >
                            {meta.short}
                          </span>
                          <span className="konj-family-count">
                            {conjunctionCountLabel(items.length)}
                          </span>
                          <span className="konj-family-num" aria-hidden="true">
                            {num(index + 1).padStart(2, '٠')}
                          </span>
                        </div>
                        <h2 id={`konj-family-${kind}`}>{meta.title}</h2>
                        <p className="konj-family-sub">{meta.sub}</p>
                        <p
                          className={`konj-family-rule konj-family-rule--${kind}`}
                        >
                          {meta.rule}
                        </p>
                      </div>

                      <div className="konj-grid">
                        {items.map((conjunction) => (
                          <button
                            className={`konj-tile konj-tile--${conjunction.kind}`}
                            type="button"
                            key={conjunction.id}
                            data-focus-key={`conjunction:${conjunction.id}`}
                            onClick={() => onOpen(conjunction.id)}
                            aria-label={`${conjunction.lemma} — ${conjunction.gloss}`}
                          >
                            <span
                              className="konj-tile-lemma"
                              dir="ltr"
                              lang="de"
                            >
                              {conjunction.lemma}
                            </span>
                            <span className="konj-tile-gloss">
                              {conjunction.gloss}
                            </span>
                            <span className="konj-tile-foot">
                              <span
                                className={`konj-relation konj-relation--${conjunction.relation}`}
                              >
                                {
                                  CONJUNCTION_RELATION_META[
                                    conjunction.relation
                                  ].ar
                                }
                              </span>
                              <span className="konj-tile-level">
                                {conjunction.level}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </section>
                  )
                })}
              </div>

              <p className="konj-index-note">
                كل بطاقة تحمل علاقتها الدلالية وعدد أمثلتها. افتح الأداة لترى
                أثرها في ترتيب الفعل والترقيم، والفروق التي تفصلها عن أقرب
                شبيه لها.
              </p>
            </>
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
