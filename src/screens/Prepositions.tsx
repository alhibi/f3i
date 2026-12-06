import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  CONTRACTIONS,
  PREPOSITIONS,
  PREPOSITION_GROUPS,
  REKTION_TEASER,
} from '../data/prepositions'
import type {
  PrepCaseKey,
  PrepGovernment,
  Preposition,
} from '../lib/prepTypes'
import {
  PREP_CASE,
  PREP_CASE_ORDER,
  PREP_DOMAIN,
  PREP_GROUP_META,
  exampleCount,
  prepCount,
  searchSummary,
} from '../lib/prepositions'
import { useInstall } from '../lib/install'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { PrepRow } from '../components/PrepRow'
import { InstallHelp } from '../components/InstallHelp'
import { TabBar } from '../components/TabBar'
import { ChevronLeftIcon, CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type Filter = 'all' | PrepCaseKey

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...PREP_CASE_ORDER.map((group) => ({
    id: group,
    label: PREP_CASE[group].short,
  })),
]

const KIND_CLASS: Record<PrepGovernment['kind'], string> = {
  فعل: 'verb',
  اسم: 'noun',
  صفة: 'adj',
  تركيب: 'pattern',
}

const SEARCH_INDEX = PREPOSITIONS.map((prep) => {
  const forms = [
    prep.lemma,
    prep.id,
    prep.gloss,
    PREP_CASE[prep.group].de,
    PREP_CASE[prep.group].ar,
    PREP_GROUP_META[prep.group].title,
    ...prep.senses.flatMap((sense) => [
      sense.ar,
      sense.de,
      PREP_DOMAIN[sense.domain].ar,
      sense.example.de,
    ]),
    ...prep.government.flatMap((item) => [item.pattern, item.ar]),
    ...prep.contrasts.flatMap((item) => [item.other, item.diff]),
    ...(prep.contractions ?? []).flatMap((item) => [item.short, item.full]),
    prep.note ?? '',
  ]
  return { prep, haystack: normalize(forms.join(' ')) }
})

const TOTAL_EXAMPLES = PREPOSITIONS.reduce(
  (total, prep) => total + exampleCount(prep),
  0,
)
const TOTAL_SENSES = PREPOSITIONS.reduce(
  (total, prep) => total + prep.senses.length,
  0,
)
const TOTAL_GOVERNMENT = PREPOSITIONS.reduce(
  (total, prep) => total + prep.government.length,
  0,
)

const indexCache: { query: string; filter: Filter; scroll: number } = {
  query: '',
  filter: 'all',
  scroll: 0,
}

function contractionPreview(prep: Preposition): string | null {
  if (!prep.contractions?.length) return null
  return prep.contractions.map((item) => item.short).join(' · ')
}

type Props = {
  savedCount: number
  onOpen: (id: string) => void
}

export function Prepositions({ savedCount, onOpen }: Props) {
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
        normalize(entry.prep.lemma) === normalizedQuery ||
        entry.prep.id === normalizedQuery,
    )
    const exactContraction = matches.filter((entry) =>
      (entry.prep.contractions ?? []).some(
        (item) => normalize(item.short) === normalizedQuery,
      ),
    )
    const chosen = exactLemma.length
      ? exactLemma
      : exactContraction.length
        ? exactContraction
        : matches
    return chosen.map((entry) => entry.prep)
  }, [isSearching, normalizedQuery])

  const list = useMemo(() => {
    if (isSearching) return results
    if (filter === 'all') return []
    return PREPOSITIONS.filter((prep) => prep.group === filter)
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
        eyebrow: 'الحالة',
        title: activeGroup ? PREP_GROUP_META[activeGroup].title : 'خريطة الحالات',
        sub: activeGroup
          ? `${prepCount(list.length)} · ${PREP_CASE[activeGroup].hint}`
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
    <main className="screen screen--prepositions">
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
              <p>حروف الجر: علاقات لا ترجمة</p>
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
              aria-label="ابحث عن حرف جر ألماني"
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
            className="chips prep-chips"
            role="group"
            aria-label="تصفية حروف الجر"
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
              <section className="prep-question" aria-labelledby="prep-question-title">
                <span className="prep-q-eyebrow">Wechselpräpositionen</span>
                <h2 className="prep-q-title" id="prep-question-title">
                  أين؟ أم إلى أين؟
                </h2>
                <p className="prep-q-lede">
                  لا تسأل عن ترجمة الحرف، بل عن العلاقة: موقع ثابت أم حركة إلى
                  هدف؟ السؤال هو الذي يغيّر الحالة.
                </p>
                <div className="prep-q-pair">
                  <div className="prep-q-side is-wo">
                    <span className="prep-q-tag">Wo؟</span>
                    <b>Dativ</b>
                    <p className="prep-q-de" dir="ltr" lang="de">
                      Ich bin <em>im</em> Kino.
                    </p>
                    <p className="prep-q-ar">أنا داخل السينما.</p>
                  </div>
                  <div className="prep-q-side is-wohin">
                    <span className="prep-q-tag">Wohin؟</span>
                    <b>Akkusativ</b>
                    <p className="prep-q-de" dir="ltr" lang="de">
                      Ich gehe <em>ins</em> Kino.
                    </p>
                    <p className="prep-q-ar">أدخل إلى السينما.</p>
                  </div>
                </div>
                <p className="prep-q-note">
                  <bdi dir="ltr" lang="de">
                    im = in + dem
                  </bdi>{' '}
                  ·{' '}
                  <bdi dir="ltr" lang="de">
                    ins = in + das
                  </bdi>{' '}
                  — الحالة محمولة داخل الاختصار.
                </p>
              </section>

              <div className="section-head prep-map-head">
                <span className="eyebrow">Case map</span>
                <h2 className="section-title">الحالة أولًا</h2>
                <p className="section-sub">
                  الحروف مرتّبة بحسب ما تحكمه، لا بحسب ترجمة عربية. اضغط أي حرف
                  لترى معانيه، فروقه، وتراكيبه.
                </p>
              </div>

              <div className="prep-groups">
                {PREPOSITION_GROUPS.map(({ group, items }) => {
                  const meta = PREP_GROUP_META[group]
                  return (
                    <section
                      className={`prep-group prep-group--${group}`}
                      key={group}
                      aria-labelledby={`prep-group-${group}`}
                    >
                      <div className="prep-group-head">
                        <div className="prep-group-top">
                          <span
                            className={`prep-case-pill prep-case-pill--${group}`}
                          >
                            {PREP_CASE[group].short}
                          </span>
                          <span className="prep-group-count">
                            {num(items.length)}
                          </span>
                        </div>
                        <h3 id={`prep-group-${group}`}>{meta.title}</h3>
                        <p>{meta.sub}</p>
                      </div>
                      <div className="prep-grid">
                        {items.map((prep) => {
                          const contraction = contractionPreview(prep)
                          return (
                            <button
                              className="prep-tile"
                              type="button"
                              key={prep.id}
                              onClick={() => onOpen(prep.id)}
                              aria-label={`${prep.lemma} — ${prep.gloss}`}
                            >
                              <span className="prep-tile-lemma" dir="ltr" lang="de">
                                {prep.lemma}
                              </span>
                              <span className="prep-tile-gloss">
                                {prep.gloss}
                              </span>
                              {contraction && (
                                <span className="prep-tile-form" dir="ltr" lang="de">
                                  {contraction}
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

              <section className="prep-side-card" aria-labelledby="prep-rektion-title">
                <span className="eyebrow" lang="de">
                  Rektion
                </span>
                <h2 id="prep-rektion-title">ما يفرض الحرف</h2>
                <p className="prep-side-lede">
                  لا تختار الحرف بالمعنى وحده. الفعل أو الاسم أو الصفة أو الصيغة
                  الثابتة يحدد الحرف والحالة معًا.
                </p>
                <ul className="prep-rektion-list">
                  {REKTION_TEASER.map((item) => (
                    <li key={item.pattern}>
                      <button
                        type="button"
                        onClick={() => onOpen(item.prepId)}
                      >
                        <span
                          className={`prep-kind prep-kind--${
                            KIND_CLASS[item.kind]
                          }`}
                        >
                          {item.kind}
                        </span>
                        <span className="prep-rektion-text">
                          <bdi dir="ltr" lang="de">
                            {item.pattern}
                          </bdi>
                          <span>{item.ar}</span>
                        </span>
                        <ChevronLeftIcon size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                className="prep-side-card"
                aria-labelledby="prep-contractions-title"
              >
                <span className="eyebrow" lang="de">
                  Kurzformen
                </span>
                <h2 id="prep-contractions-title">اختصارات شائعة</h2>
                <p className="prep-side-lede">
                  ليست كلمات جديدة، بل حرف + أداة. الاختصار يحمل الحالة معه.
                </p>
                <div className="prep-contraction-grid">
                  {CONTRACTIONS.map((item) => (
                    <button
                      type="button"
                      key={item.short}
                      onClick={() => onOpen(item.prepId)}
                      aria-label={`${item.short} = ${item.full}`}
                    >
                      <span className="prep-contraction-short" dir="ltr" lang="de">
                        {item.short}
                      </span>
                      <span className="prep-contraction-full" dir="ltr" lang="de">
                        {item.full}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="prep-side-note">
                  الداتيف: im، am، zum، zur، beim، vom. والنصب: ins، ans، aufs،
                  durchs، fürs، ums. الاختصار لا يغيّر الحالة.
                </p>
              </section>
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
                <div className="prep-rows">
                  {list.map((prep) => (
                    <PrepRow
                      key={prep.id}
                      prep={prep}
                      onOpen={() => onOpen(prep.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <span className="empty-mark" aria-hidden="true">
                    ؟
                  </span>
                  <h2>لا حرف بهذا البحث</h2>
                  <p>
                    جرّب البحث بالألمانية أو بالعربية، أو باسم الحالة مثل
                    «Dativ»، أو بفعل يفرض الحرف مثل «warten».
                  </p>
                  <div className="suggestions">
                    {['auf', 'für', 'wegen', 'Dativ'].map((suggestion) => (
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
              {num(PREPOSITIONS.length)} حرفًا · {num(TOTAL_SENSES)} معنى ·{' '}
              {num(TOTAL_EXAMPLES)} مثالًا
            </p>
            <p className="footer-note">
              {num(TOTAL_GOVERNMENT)} تركيبة: حكم فعل أو اسم أو صفة، وصيغ ثابتة.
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

      <TabBar current="prepositions" savedCount={savedCount} />

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
