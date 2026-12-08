import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { PRONOUNS } from '../data/pronouns'
import type { PronounCategory, PronounKind } from '../lib/pronounTypes'
import {
  categoryExampleTotal,
  categoryTableTotal,
  exampleCount,
  exampleCountLabel,
  searchSummary,
} from '../lib/pronouns'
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

type Filter = 'all' | PronounKind

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'personal', label: 'شخصية' },
  { id: 'possessive', label: 'ملكية' },
  { id: 'reflexive', label: 'انعكاسية' },
  { id: 'demonstrative', label: 'إشارية' },
  { id: 'relative', label: 'موصولة' },
  { id: 'interrogative', label: 'استفهامية' },
  { id: 'indefinite', label: 'نكرة' },
  { id: 'reciprocal', label: 'متبادلة' },
  { id: 'impersonal', label: 'غير شخصية' },
]

const SEARCH_INDEX = PRONOUNS.map((category) => {
  const forms = [
    category.de,
    category.ar,
    category.short,
    category.gloss,
    category.job,
    category.core,
    category.intro,
    category.caseLogic,
    category.agreement,
    category.position,
    category.determinerBoundary ?? '',
    ...category.forms,
    ...category.tables.flatMap((table) => [
      table.title,
      table.de ?? '',
      table.note ?? '',
      ...table.columns,
      ...table.rows.flatMap((row) => [
        row.label,
        row.labelDe ?? '',
        ...row.cells,
      ]),
    ]),
    ...category.examples.flatMap((example) => [
      example.de,
      example.ar,
      example.focus,
    ]),
    ...category.contrasts.flatMap((contrast) => [
      contrast.other,
      contrast.diff,
      contrast.example?.de ?? '',
      contrast.example?.ar ?? '',
    ]),
    ...category.mistakes.flatMap((mistake) => [
      mistake.wrong,
      mistake.right,
      mistake.why,
    ]),
    ...category.related.map((item) => item.reason),
  ]
  return { category, haystack: normalize(forms.join(' ')) }
})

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
  onOpen: (kind: PronounKind) => void
}

function matchedForms(category: PronounCategory, query: string): string[] {
  const q = normalize(query)
  const matched = category.forms.filter((form) => normalize(form).includes(q))
  return (matched.length ? matched : category.forms).slice(0, 4)
}

export function Pronomen({ onOpen }: Props) {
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

  const normalizedQuery = normalize(query)
  const isSearching = normalizedQuery.length > 0

  const results = useMemo(() => {
    if (!isSearching) return []
    const matches = SEARCH_INDEX.filter((entry) =>
      entry.haystack.includes(normalizedQuery),
    )
    const exact = matches.filter((entry) =>
      entry.category.forms.some(
        (form) => normalize(form) === normalizedQuery,
      ),
    )
    const rest = matches.filter((entry) => !exact.includes(entry))
    return [...exact, ...rest].map((entry) => entry.category)
  }, [isSearching, normalizedQuery])

  const family =
    filter === 'all'
      ? null
      : PRONOUNS.find((category) => category.id === filter) ?? null

  const filteredCategories = family ? [family] : PRONOUNS

  const heading = isSearching
    ? {
        eyebrow: 'بحث',
        title: 'نتائج البحث',
        sub: searchSummary(results.length, query.trim()),
      }
    : family
      ? {
          eyebrow: 'عائلة نحوية',
          title: family.ar,
          sub: `${exampleCountLabel(exampleCount(family))} · ${family.core}`,
        }
      : {
          eyebrow: 'خريطة الضمائر',
          title: 'تسع عائلات، وقراران',
          sub: `${num(PRONOUNS.length)} عائلات · ${num(
            categoryExampleTotal(PRONOUNS),
          )} أمثلة · ${num(categoryTableTotal(PRONOUNS))} جداول`,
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
    <main className="screen screen--pronouns">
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
                  f3i<span className="brand-dot">.</span>
                </h1>
              </div>
              <p>الضمائر: من يشير إلى من؟</p>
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
              placeholder="ابحث بصيغة: dessen، mich، meiner…"
              aria-label="ابحث عن ضمير ألماني"
              enterKeyHint="search"
              inputMode="search"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              maxLength={48}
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
            className="chips pron-chips"
            role="group"
            aria-label="تصفية الضمائر بحسب العائلة"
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
                <div className="pron-results">
                  {results.map((category) => {
                    const forms = matchedForms(category, query)
                    return (
                      <button
                        key={category.id}
                        type="button"
                        className={`pron-result pron--${category.id}`}
                        onClick={() => onOpen(category.id)}
                        aria-label={`${category.ar} — ${category.de}`}
                      >
                        <span className="pron-result-main">
                          <span className="pron-result-title">
                            {category.ar}
                            <span className="pron-result-de" dir="ltr" lang="de">
                              {category.de}
                            </span>
                          </span>
                          <span className="pron-result-gloss">
                            {category.gloss}
                          </span>
                          <span className="pron-result-forms" dir="ltr" lang="de">
                            {forms.join(' · ')}
                          </span>
                        </span>
                        <span className="pron-result-foot">
                          <span className="pron-result-count">
                            {exampleCountLabel(exampleCount(category))}
                          </span>
                          <ChevronLeftIcon size={17} />
                        </span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا ضمير بهذا البحث</h2>
                  <p>
                    جرّب الصيغة نفسها، أو معناها العربي، أو اسم العائلة مثل
                    «موصولة» أو «ملكية».
                  </p>
                  <div className="suggestions">
                    {['dessen', 'mich', 'meiner', 'man', 'einander'].map(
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
                className="pron-intro"
                aria-labelledby="pron-intro-title"
              >
                <span className="eyebrow" lang="de">
                  Neun Familien
                </span>
                <h2 id="pron-intro-title">الضمير يعود، والأداة تحدد</h2>
                <p>
                  أول قرار: هل الكلمة ضمير يقف وحده، أم أداة تحدد اسماً بعده؟
                  ثاني قرار: ما وظيفته في الجملة؟ من هذين القرارين تخرج الحالة،
                  ومن الاسم المرجع يخرج الجنس والعدد.
                </p>
                <div className="pron-intro-rule" dir="ltr" lang="de">
                  <span>Genus + Numerus</span>
                  <b>←</b>
                  <span>Bezugswort</span>
                  <span className="pron-intro-sep" aria-hidden="true">·</span>
                  <span>Kasus</span>
                  <b>←</b>
                  <span>Funktion im Satz</span>
                </div>
              </section>

              <div className="pron-guide-links">
                <button
                  type="button"
                  className="guide-link pron-guide-link"
                  onClick={() => go('/pronouns/guide')}
                >
                  <InfoIcon size={15} />
                  <span>دليل الضمائر: قراران لا قرار</span>
                  <ChevronLeftIcon size={14} />
                </button>
                <button
                  type="button"
                  className="guide-link pron-guide-link"
                  onClick={() => go('/articles')}
                >
                  <LayersIcon size={15} />
                  <span>الأدوات والمحددات: من يحمل الحالة؟</span>
                  <ChevronLeftIcon size={14} />
                </button>
              </div>

              <div className="section-head pron-index-head">
                <span className="eyebrow">{heading.eyebrow}</span>
                <h2 className="section-title">{heading.title}</h2>
                <p className="section-sub">{heading.sub}</p>
              </div>

              {family && (
                <div className={`pron-filter-banner pron--${family.id}`}>
                  <span>{family.core}</span>
                  <button type="button" onClick={() => changeFilter('all')}>
                    كل العائلات
                  </button>
                </div>
              )}

              <div className="pron-families">
                {filteredCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={`pron-family-card pron--${category.id}`}
                    onClick={() => onOpen(category.id)}
                    aria-label={`${category.ar} — ${category.gloss}`}
                  >
                    <span className="pron-family-top">
                      <span className="pron-pill">{category.short}</span>
                      <span className="pron-family-count">
                        {exampleCountLabel(exampleCount(category))}
                      </span>
                    </span>
                    <span className="pron-family-title">{category.ar}</span>
                    <span className="pron-family-de" dir="ltr" lang="de">
                      {category.de}
                    </span>
                    <span className="pron-family-forms" dir="ltr" lang="de">
                      {category.forms.slice(0, 4).join(' · ')}
                    </span>
                    <span className="pron-family-core">{category.core}</span>
                    <span className="pron-family-foot">
                      <span>{category.level}</span>
                      <ChevronLeftIcon size={14} />
                    </span>
                  </button>
                ))}
              </div>

              <p className="pron-index-note">
                كل عائلة تحمل جدولها وأمثلتها وفروقها. افتحها لترى الوظيفة،
                والحالة، والفرق بين الضمير وأداة التحديد، ثم ارجع إلى الدليل
                إذا احتجت الصورة الكاملة.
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
