import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { WORLD_COUNTRIES } from '../data/worldCountries'
import {
  COUNTRIES_WITH_ARTICLE,
  WORLD_CONTINENT_LABELS,
  WORLD_CONTINENT_ORDER,
  WORLD_GROUPS,
  WORLD_SECTIONS,
  createCountrySearchIndex,
  spokenCountryName,
} from '../lib/world'
import type {
  WorldContinentId,
  WorldCountry,
  WorldSectionId,
} from '../lib/worldTypes'
import { useInstall } from '../lib/install'
import { haptic, useSpeaker } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { CountryRow } from '../components/CountryRow'
import { InstallHelp } from '../components/InstallHelp'
import {
  ChevronDownIcon,
  CloseIcon,
  InstallIcon,
  SearchIcon,
} from '../components/Icons'

type Filter = 'all' | WorldContinentId

const COUNTRY_SEARCH = createCountrySearchIndex()

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...WORLD_CONTINENT_ORDER.map((continent) => ({
    id: continent,
    label: WORLD_CONTINENT_LABELS[continent],
  })),
]

/**
 * The atlas pronunciation key. Every symbol the Arabic respelling borrows
 * from German is named here with a real country as its example.
 */
const KEY_ITEMS: { mark: string; rule: string; ex: string }[] = [
  { mark: 'ش', rule: 'ch الخفيفة كما في ich، و sch', ex: 'إِش · شِينَا' },
  { mark: 'خ', rule: 'ch الغليظة كما في Buch', ex: 'بُوخ' },
  { mark: 'تْش', rule: 'tsch', ex: 'تْشِيلِه · دُويْتْشْلَانْد' },
  { mark: 'ج', rule: 'dsch الألمانية', ex: 'جِيبُوتِي' },
  { mark: 'تْس', rule: 'z و tz', ex: 'تْسُوبِرْن' },
  { mark: 'ف', rule: 'w و v', ex: 'شْفِيدِن · فِينِتْسُوِيلَا' },
  { mark: 'ب', rule: 'b أو p', ex: 'بُولِن · نِيبَال' },
  { mark: 'غ', rule: 'g الصلبة', ex: 'غْرِيشِنْلَانْد' },
  { mark: 'ي', rule: 'j', ex: 'يَابَان' },
  { mark: 'ـَايْ', rule: 'ei و ai', ex: 'فْرَنْكْرَايْش' },
  { mark: 'ـُويْ', rule: 'eu و äu', ex: 'نُويْزِيلَانْد' },
  { mark: 'ـَاوْ', rule: 'au', ex: 'أَوْسْتْرَالِيَن' },
  { mark: 'ـُو', rule: 'u أو ü أو ö', ex: 'تُورْكَاي · أُوسْتِرَايْش' },
  { mark: 'ـَه', rule: 'آخر الاسم: e خفيفة كما في Ende', ex: 'مَالْتَه · تْشِيلِه' },
]

const worldCache: {
  query: string
  filter: Filter
  scroll: number
  keyOpen: boolean
} = {
  query: '',
  filter: 'all',
  scroll: 0,
  keyOpen: false,
}

function arabicTwoDigit(value: number): string {
  return String(value)
    .padStart(2, '0')
    .replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)])
}

function countryCount(count: number): string {
  if (count === 1) return 'دولة واحدة'
  if (count === 2) return 'دولتان'
  if (count <= 10) return `${num(count)} دول`
  return `${num(count)} دولة`
}

function resultSummary(count: number, query: string): string {
  if (count === 0) return `لا نتائج لـ«${query}»`
  if (count === 1) return `دولة واحدة تطابق «${query}»`
  if (count === 2) return `دولتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} دول تطابق «${query}»`
  return `${num(count)} دولة تطابق «${query}»`
}

function bdi(text: string): ReactNode {
  return (
    <bdi lang="de" dir="ltr">
      {text}
    </bdi>
  )
}

function ChapterGlyph({ id }: { id: WorldSectionId }) {
  if (id === 'countries') {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="8.6" />
        <path d="M3.5 12h17" />
        <path d="M12 3.4c2.5 2.5 3.6 5.4 3.6 8.6s-1.1 6.1-3.6 8.6c-2.5-2.5-3.6-5.4-3.6-8.6s1.1-6.1 3.6-8.6Z" />
      </svg>
    )
  }
  if (id === 'plants') {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M19.4 4.4C11 4.5 5.2 8.4 5.2 15c0 1.6.4 3 1.1 4.2 1.2.6 2.6 1 4.1 1 6.4 0 10.1-5.4 9-15.8Z"
          fill="currentColor"
          stroke="none"
        />
        <path d="M4.6 20.2c2.5-4.7 5.9-8 10.6-10.4" />
      </svg>
    )
  }
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="12" cy="15.8" rx="4.4" ry="3.5" />
      <ellipse cx="6.5" cy="11.4" rx="1.8" ry="2.1" transform="rotate(-18 6.5 11.4)" />
      <ellipse cx="10" cy="7.7" rx="1.8" ry="2.2" />
      <ellipse cx="14" cy="7.7" rx="1.8" ry="2.2" />
      <ellipse cx="17.5" cy="11.4" rx="1.8" ry="2.1" transform="rotate(18 17.5 11.4)" />
    </svg>
  )
}

function CompassGlyph() {
  return (
    <svg
      className="atlas-compass"
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="60" cy="60" r="52" />
        <circle cx="60" cy="60" r="46" strokeDasharray="2 5" />
        <circle cx="60" cy="60" r="38" />
        <path d="M60 2v12M60 106v12M2 60h12M106 60h12" />
        <path d="M60 14 66.5 53.5 106 60 66.5 66.5 60 106 53.5 66.5 14 60 53.5 53.5Z" />
        <path d="m86 34-17 15M34 86l17-15M86 86 69 71M34 34l17 15" opacity=".5" />
      </g>
      <g fill="currentColor" stroke="none">
        <path d="M60 14 66.5 53.5 60 60Z" />
        <path d="M60 106 53.5 66.5 60 60Z" />
        <circle cx="60" cy="60" r="2.6" />
      </g>
    </svg>
  )
}

function KeyGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="15.4" cy="8.6" r="4.1" />
      <path d="m12.5 11.6-7.9 7.9v2.1h2.2v-1.5h1.6v-1.6h1.5l1.3-1.3" />
    </svg>
  )
}

export function World() {
  const [query, setQuery] = useState(worldCache.query)
  const [filter, setFilter] = useState<Filter>(worldCache.filter)
  const [keyOpen, setKeyOpen] = useState(worldCache.keyOpen)
  const [helpOpen, setHelpOpen] = useState(false)
  const [speakingKey, setSpeakingKey] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { installed, ios, requestInstall } = useInstall()
  const { supported, speaking, speak } = useSpeaker()

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = worldCache.scroll
  }, [])

  useEffect(() => {
    worldCache.query = query
  }, [query])

  useEffect(() => {
    worldCache.filter = filter
  }, [filter])

  useEffect(() => {
    worldCache.keyOpen = keyOpen
  }, [keyOpen])

  const trimmedQuery = query.trim()
  const isSearching = normalize(trimmedQuery).length > 0
  const showOverview = !isSearching && filter === 'all'

  const results = useMemo(
    () => (isSearching ? COUNTRY_SEARCH.search(trimmedQuery) : []),
    [isSearching, trimmedQuery],
  )

  const activeGroupIndex =
    filter === 'all' ? -1 : WORLD_CONTINENT_ORDER.indexOf(filter)
  const activeGroup =
    activeGroupIndex >= 0 ? WORLD_GROUPS[activeGroupIndex] : null

  const heading = isSearching
    ? {
        eyebrow: 'بحث في البلدان',
        title: 'نتائج البحث',
        sub: resultSummary(results.length, trimmedQuery),
      }
    : {
        eyebrow: activeGroup
          ? `لوحة ${arabicTwoDigit(activeGroupIndex + 1)}`
          : '',
        title: activeGroup?.label ?? '',
        sub: activeGroup
          ? `${countryCount(activeGroup.countries.length)} · أسماؤها الألمانية ونطقها`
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
    if (normalize(value) && filter !== 'all') setFilter('all')
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    setQuery('')
    requestAnimationFrame(revealResults)
  }

  function toggleKey() {
    haptic(5)
    setKeyOpen((open) => !open)
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  function handleSpeak(country: WorldCountry) {
    haptic(6)
    setSpeakingKey(country.de)
    speak(spokenCountryName(country))
  }

  function row(country: WorldCountry) {
    return (
      <CountryRow
        key={country.de}
        country={country}
        speaking={speaking && speakingKey === country.de}
        canSpeak={supported}
        onSpeak={handleSpeak}
      />
    )
  }

  return (
    <main className="screen screen--world">
      <div className="top-scrim" aria-hidden="true" />
      <div
        className="home-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          worldCache.scroll = event.currentTarget.scrollTop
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
              <p>أسماء العالم بالألمانية ونطقها</p>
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
              placeholder="ابحث عن دولة بالعربية أو بالألمانية…"
              aria-label="ابحث عن دولة"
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
            className="chips world-chips"
            role="group"
            aria-label="تصفية البلدان حسب القارة"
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

        <div className="home-body world-body">
          {showOverview ? (
            <>
              <section
                className="world-chapters"
                aria-labelledby="world-chapters-title"
              >
                <div className="world-chapters-head">
                  <h2 className="eyebrow" id="world-chapters-title">
                    أقسام العالم
                  </h2>
                  <span className="world-chapters-count">
                    {num(WORLD_SECTIONS.length)} أقسام
                  </span>
                </div>
                <ol className="world-chapter-list">
                  {WORLD_SECTIONS.map((section, index) => {
                    const open = section.status === 'open'
                    return (
                      <li
                        key={section.id}
                        className={`world-chapter world-chapter--${section.id}${open ? ' is-current' : ' is-upcoming'}`}
                        aria-current={open ? 'true' : undefined}
                      >
                        <span className="world-chapter-top">
                          <span className="world-chapter-icon" aria-hidden="true">
                            <ChapterGlyph id={section.id} />
                          </span>
                          <span className="world-chapter-badge">
                            {open
                              ? `القسم ${arabicTwoDigit(index + 1)}`
                              : 'قريبًا'}
                          </span>
                        </span>
                        <span className="world-chapter-name">
                          {section.name}
                        </span>
                        <span className="world-chapter-meta">
                          {open
                            ? `${num(WORLD_COUNTRIES.length)} دولة · ${num(WORLD_CONTINENT_ORDER.length)} قارات`
                            : section.preview}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </section>

              <section className="atlas-cover" aria-labelledby="atlas-title">
                <CompassGlyph />
                <span className="atlas-eyebrow">
                  القسم الأول · أطلس البلدان
                </span>
                <h2 id="atlas-title" className="section-title atlas-title">
                  أطلس البلدان
                </h2>
                <p className="atlas-lede">
                  أسماء جميع الدول بالألمانية، مع أداة التعريف حيث تلزم، ونطقها
                  مكتوبًا بالحروف العربية.
                </p>
                <ul className="atlas-facts">
                  <li>
                    <b>{num(WORLD_COUNTRIES.length)}</b>
                    <span>دولة</span>
                  </li>
                  <li>
                    <b>{num(WORLD_CONTINENT_ORDER.length)}</b>
                    <span>قارات</span>
                  </li>
                  <li>
                    <b>{num(COUNTRIES_WITH_ARTICLE)}</b>
                    <span>بأداة تعريف</span>
                  </li>
                </ul>
              </section>

              <div className={`world-key${keyOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="world-key-toggle"
                  aria-expanded={keyOpen}
                  aria-controls="world-phonetic-key"
                  onClick={toggleKey}
                >
                  <span className="world-key-mark" aria-hidden="true">
                    <KeyGlyph />
                  </span>
                  <span className="world-key-copy">
                    <b>مفتاح النطق</b>
                    <span>كيف نقرأ الحروف العربية في هذه الصفحة؟</span>
                  </span>
                  <ChevronDownIcon size={16} className="world-key-chevron" />
                </button>
                {keyOpen && (
                  <div className="world-key-panel" id="world-phonetic-key">
                    <dl className="world-key-grid">
                      {KEY_ITEMS.map((item) => (
                        <div className="world-key-item" key={item.mark}>
                          <dt>
                            <span className="world-key-glyph">{item.mark}</span>
                          </dt>
                          <dd>
                            <span className="world-key-rule">{item.rule}</span>
                            <span className="world-key-ex">{item.ex}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="world-key-notes">
                      <li>
                        معظم أسماء الدول محايدة وتأتي بلا أداة: {bdi('Deutschland')}.
                        الأداة الظاهرة ({bdi('der')} / {bdi('die')} / {bdi('das')})
                        جزء من الاسم، ولونها يتبع عرف تعلّم الألمانية: {bdi('der')}{' '}
                        أزرق، {bdi('die')} أحمر، {bdi('das')} أخضر.
                      </li>
                      <li>
                        «جمع» تعني اسمًا لا مفرد له، مثل {bdi('die Niederlande')} و{' '}
                        {bdi('die USA')}؛ ومع الأداة يتغيّر آخر الاسم أحيانًا:{' '}
                        {bdi('die Vereinigten Staaten')}.
                      </li>
                      <li>
                        الحركات القصيرة تُقرأ كما هي، وحروف المد (ا، و، ي)
                        تطيل الحركة قبلها، والهمزة في وسط الاسم تبدأ مقطعًا
                        جديدًا بعد مدّ: {bdi('Südafrika')}. النطق تقريبي؛ واضغط
                        زر السماعة لسماع الاسم بالألمانية إن توفر صوت ألماني
                        في جهازك.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="atlas-groups">
                {WORLD_GROUPS.map((group, index) => (
                  <section
                    className="atlas-group"
                    key={group.continent}
                    aria-labelledby={`atlas-${group.continent}`}
                  >
                    <header className="atlas-group-head">
                      <div className="atlas-group-top">
                        <span className="atlas-group-plate">
                          لوحة {arabicTwoDigit(index + 1)}
                        </span>
                        <span className="atlas-group-count">
                          {countryCount(group.countries.length)}
                        </span>
                      </div>
                      <h3 id={`atlas-${group.continent}`}>{group.label}</h3>
                    </header>
                    <ol className="country-list">
                      {group.countries.map((country) => row(country))}
                    </ol>
                  </section>
                ))}
              </div>

              <p className="atlas-colophon">
                {num(WORLD_COUNTRIES.length)} دولة: الدول الأعضاء في الأمم
                المتحدة ({num(193)}) والفاتيكان وفلسطين وكوسوفو.
                <br />
                النطق تقريبي ومكتوب بالحروف العربية؛ وزر السماعة ينطق الاسم
                بالألمانية إن توفر صوت ألماني في جهازك.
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

              {isSearching ? (
                results.length > 0 ? (
                  <ol className="country-list">
                    {results.map((country) => row(country))}
                  </ol>
                ) : (
                  <div className="empty">
                    <span className="empty-mark" aria-hidden="true">
                      ؟
                    </span>
                    <h2>لا دولة بهذا الاسم</h2>
                    <p>
                      جرّب البحث بالعربية أو بالألمانية، أو باسم القارة مثل
                      «أوروبا».
                    </p>
                    <div className="suggestions">
                      {['Deutschland', 'Schweiz', 'مصر', 'Türkei'].map(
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
              ) : (
                activeGroup && (
                  <>
                    <ol className="country-list">
                      {activeGroup.countries.map((country) => row(country))}
                    </ol>
                    <p className="atlas-colophon">
                      {countryCount(activeGroup.countries.length)} في{' '}
                      {activeGroup.label}. النطق تقريبي بالحروف العربية، وزر
                      السماعة ينطق الاسم بالألمانية.
                    </p>
                  </>
                )
              )}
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
