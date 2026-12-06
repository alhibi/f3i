import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ADVERBS, ADVERB_GROUPS } from '../data/adverbs'
import type { AdverbGroup } from '../lib/adverbTypes'
import {
  ADVERB_GROUP_META,
  ADVERB_GROUP_ORDER,
  adverbCountLabel,
  searchSummary,
  tileHint,
  wordClassLabel,
} from '../lib/adverbs'
import { useInstall } from '../lib/install'
import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { InstallHelp } from '../components/InstallHelp'
import { TabBar } from '../components/TabBar'
import {
  ChevronLeftIcon,
  CloseIcon,
  InfoIcon,
  InstallIcon,
  SearchIcon,
} from '../components/Icons'

type Filter = 'all' | AdverbGroup

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...ADVERB_GROUP_ORDER.map((group) => ({
    id: group,
    label: ADVERB_GROUP_META[group].short,
  })),
]

const SEARCH_INDEX = ADVERBS.map((adverb) => {
  const meta = ADVERB_GROUP_META[adverb.group]
  const forms = [
    adverb.lemma,
    adverb.id,
    adverb.gloss,
    meta.de,
    meta.title,
    meta.short,
    wordClassLabel(adverb),
    adverb.semantic,
    adverb.syntax,
    adverb.position,
    adverb.scope,
    adverb.note ?? '',
    adverb.cohesion ?? '',
    ...(adverb.gradation
      ? [
          adverb.gradation.positive,
          adverb.gradation.comparative,
          adverb.gradation.superlative,
          adverb.gradation.note ?? '',
        ]
      : []),
    ...(adverb.pronominal
      ? [
          adverb.pronominal.thing,
          adverb.pronominal.person,
          adverb.pronominal.example.de,
          adverb.pronominal.example.ar,
          adverb.pronominal.note ?? '',
        ]
      : []),
    ...adverb.senses.flatMap((sense) => [
      sense.ar,
      sense.de,
      sense.example.de,
      sense.example.ar,
      sense.compare?.label ?? '',
      sense.compare?.de ?? '',
      sense.compare?.ar ?? '',
    ]),
    ...adverb.structures.flatMap((item) => [item.pattern, item.ar]),
    ...adverb.contrasts.flatMap((item) => [item.other, item.diff]),
    ...adverb.mistakes.flatMap((item) => [
      item.wrong,
      item.right,
      item.why,
    ]),
  ]
  return { adverb, haystack: normalize(forms.join(' ')) }
})

const indexCache: { query: string; filter: Filter; scroll: number } = {
  query: '',
  filter: 'all',
  scroll: 0,
}

type Props = {
  savedCount: number
  onOpen: (id: string) => void
}

export function Adverbs({ savedCount, onOpen }: Props) {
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

  const isSearching = query.trim().length > 0
  const normalizedQuery = normalize(query)

  const results = useMemo(() => {
    if (!isSearching) return []
    const matches = SEARCH_INDEX.filter((entry) =>
      entry.haystack.includes(normalizedQuery),
    )
    const exactLemma = matches.filter(
      (entry) =>
        normalize(entry.adverb.lemma) === normalizedQuery ||
        entry.adverb.id === normalizedQuery,
    )
    const exactGradation = matches.filter((entry) =>
      entry.adverb.gradation
        ? [
            entry.adverb.gradation.positive,
            entry.adverb.gradation.comparative,
            entry.adverb.gradation.superlative,
          ].some((form) => normalize(form) === normalizedQuery)
        : false,
    )
    const chosen = exactLemma.length
      ? exactLemma
      : exactGradation.length
        ? exactGradation
        : matches
    return chosen.map((entry) => entry.adverb)
  }, [isSearching, normalizedQuery])

  const list = useMemo(() => {
    if (isSearching) return results
    if (filter === 'all') return []
    return ADVERBS.filter((adverb) => adverb.group === filter)
  }, [isSearching, results, filter])

  const showMap = !isSearching && filter === 'all'
  const activeGroup = filter === 'all' ? null : filter

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: searchSummary(results.length, query.trim()),
      }
    : {
        eyebrow: 'الوظيفة',
        title: activeGroup ? ADVERB_GROUP_META[activeGroup].title : 'خريطة الظروف',
        sub: activeGroup
          ? `${adverbCountLabel(list.length)} · ${ADVERB_GROUP_META[activeGroup].sub}`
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
    <main className="screen screen--adverbs">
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
              <p>الظروف: موقف وموقع ومعنى</p>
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
              aria-label="ابحث عن ظرف ألماني"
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
            className="chips adv-chips"
            role="group"
            aria-label="تصفية الظروف"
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
          {showMap ? (
            <>
              <button
                type="button"
                className="guide-link"
                onClick={() => go('/adverbs/guide')}
              >
                <InfoIcon size={15} />
                <span>دليل القسم: كيف تقرأ الظروف؟</span>
                <ChevronLeftIcon size={14} />
              </button>

              <div className="adv-groups">
                {ADVERB_GROUPS.map(({ group, items }) => {
                  const meta = ADVERB_GROUP_META[group]
                  return (
                    <section
                      className={`adv-group adv-group--${group}`}
                      key={group}
                      aria-labelledby={`adv-group-${group}`}
                    >
                      <div className="adv-group-head">
                        <div className="adv-group-top">
                          <span
                            className={`adv-group-pill adv-group-pill--${group}`}
                          >
                            {meta.short}
                          </span>
                          <span className="adv-group-count">
                            {num(items.length)}
                          </span>
                        </div>
                        <h3 id={`adv-group-${group}`}>{meta.title}</h3>
                        <p>{meta.sub}</p>
                      </div>
                      <div className="adv-grid">
                        {items.map((adverb) => {
                          const hint = tileHint(adverb)
                          const arabicHint = hint
                            ? /[\u0600-\u06FF]/.test(hint)
                            : false
                          return (
                            <button
                              className="adv-tile"
                              type="button"
                              key={adverb.id}
                              onClick={() => onOpen(adverb.id)}
                              aria-label={`${adverb.lemma} — ${adverb.gloss}`}
                            >
                              <span
                                className="adv-tile-lemma"
                                dir="ltr"
                                lang="de"
                              >
                                {adverb.lemma}
                              </span>
                              <span className="adv-tile-gloss">
                                {adverb.gloss}
                              </span>
                              {hint && (
                                <span
                                  className={`adv-tile-hint${
                                    arabicHint ? ' is-ar' : ''
                                  }`}
                                  dir="auto"
                                >
                                  {hint}
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </section>
                  )
                })}
              </div>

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
                <div className="adv-rows">
                  {list.map((adverb) => (
                    <div className="verb-row adv-row" key={adverb.id}>
                      <button
                        type="button"
                        className="verb-row-main"
                        onClick={() => onOpen(adverb.id)}
                      >
                        <span className="verb-row-text">
                          <span
                            className="verb-row-de adv-row-de"
                            dir="ltr"
                            lang="de"
                          >
                            {adverb.lemma}
                          </span>
                          <span className="verb-row-ar adv-row-ar">
                            {adverb.gloss}
                          </span>
                        </span>
                        <span className="verb-row-meta">
                          <span
                            className={`adv-group-pill adv-group-pill--${adverb.group}`}
                          >
                            {ADVERB_GROUP_META[adverb.group].short}
                          </span>
                          <ChevronLeftIcon
                            size={17}
                            className="verb-row-chevron"
                          />
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا ظرف بهذا البحث</h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، أو باسم الوظيفة مثل
                    «ظرف جملة»، أو بصيغة مثل «lieber».
                  </p>
                  <div className="suggestions">
                    {['gern', 'deshalb', 'damit', 'ظرف جملة'].map(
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
          )}

        </div>
      </div>

      <TabBar current="adverbs" savedCount={savedCount} />

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
