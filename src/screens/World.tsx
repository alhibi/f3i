import { BrandMark } from '../components/BrandMark'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { WORLD_COUNTRIES } from '../data/worldCountries'
import { WORLD_PLANTS } from '../data/worldPlants'
import {
  COUNTRIES_WITH_ARTICLE,
  PLANT_FAMILY_COUNT,
  WORLD_CONTINENT_LABELS,
  WORLD_CONTINENT_ORDER,
  WORLD_GROUPS,
  WORLD_PLANT_GROUP_LABELS,
  WORLD_PLANT_GROUP_ORDER,
  WORLD_PLANT_GROUPS,
  WORLD_SECTIONS,
  createCountrySearchIndex,
  createPlantSearchIndex,
  spokenCountryName,
  spokenPlantName,
} from '../lib/world'
import type {
  PlantGroupId,
  WorldContinentId,
  WorldCountry,
  WorldPlant,
  WorldSectionId,
} from '../lib/worldTypes'
import { useInstall } from '../lib/install'
import { haptic, useSpeaker } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { CountryRow } from '../components/CountryRow'
import { PlantRow } from '../components/PlantRow'
import { InstallHelp } from '../components/InstallHelp'
import { PronunciationKey } from '../components/PronunciationKey'
import { CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type OpenChapter = 'countries' | 'plants'
type Filter = 'all' | WorldContinentId | PlantGroupId

const COUNTRY_SEARCH = createCountrySearchIndex()
const PLANT_SEARCH = createPlantSearchIndex()

const COUNTRY_FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...WORLD_CONTINENT_ORDER.map((continent) => ({
    id: continent,
    label: WORLD_CONTINENT_LABELS[continent],
  })),
]

const PLANT_FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...WORLD_PLANT_GROUP_ORDER.map((group) => ({
    id: group,
    label: WORLD_PLANT_GROUP_LABELS[group],
  })),
]

type ChapterState = {
  query: string
  filter: Filter
  scroll: number
  keyOpen: boolean
}

/** Each open chapter keeps its own search, filter, scroll and key state. */
const worldCache: {
  chapter: OpenChapter
  chapters: Record<OpenChapter, ChapterState>
} = {
  chapter: 'countries',
  chapters: {
    countries: { query: '', filter: 'all', scroll: 0, keyOpen: false },
    plants: { query: '', filter: 'all', scroll: 0, keyOpen: false },
  },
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

function plantCount(count: number): string {
  if (count === 1) return 'نبتة واحدة'
  if (count === 2) return 'نبتتان'
  if (count <= 10) return `${num(count)} نباتات`
  return `${num(count)} نبتة`
}

function resultSummary(count: number, query: string, chapter: OpenChapter): string {
  if (chapter === 'plants') {
    if (count === 0) return `لا نتائج لـ«${query}»`
    if (count === 1) return `نبتة واحدة تطابق «${query}»`
    if (count === 2) return `نبتتان تطابقان «${query}»`
    if (count <= 10) return `${num(count)} نباتات تطابق «${query}»`
    return `${num(count)} نبتة تطابق «${query}»`
  }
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

const COUNTRY_KEY_NOTES: ReactNode[] = [
  <>
    معظم أسماء الدول محايدة وتأتي بلا أداة: {bdi('Deutschland')}. الأداة
    الظاهرة ({bdi('der')} / {bdi('die')} / {bdi('das')}) جزء من الاسم، ولونها
    يتبع عرف تعلّم الألمانية: {bdi('der')} أزرق، {bdi('die')} أحمر،{' '}
    {bdi('das')} أخضر.
  </>,
  <>
    «جمع» تعني اسمًا لا مفرد له، مثل {bdi('die Niederlande')} و{bdi('die USA')}؛
    ومع الأداة يتغيّر آخر الاسم أحيانًا: {bdi('die Vereinigten Staaten')}.
  </>,
  <>
    الحركات القصيرة تُقرأ كما هي، وحروف المد (ا، و، ي) تطيل الحركة قبلها،
    والهمزة في وسط الاسم تبدأ مقطعًا جديدًا بعد مدّ: {bdi('Südafrika')}. النطق
    تقريبي؛ واضغط زر السماعة لسماع الاسم بالألمانية إن توفر صوت ألماني في
    جهازك.
  </>,
]

const PLANT_KEY_NOTES: ReactNode[] = [
  <>
    كل أسماء النباتات تحمل أداة تعريف ({bdi('der')} / {bdi('die')} /{' '}
    {bdi('das')})، ولونها يتبع عرف تعلّم الألمانية: {bdi('der')} أزرق،{' '}
    {bdi('die')} أحمر، {bdi('das')} أخضر. والجمع في الألمانية يأخذ دائمًا{' '}
    {bdi('die')}.
  </>,
  <>
    «الجمع: …» يعرض صيغة الجمع الألمانية كما تُكتب؛ وما لا جمع له في الاستعمال
    اليومي لا يُذكر له جمع. و«الفصيلة» هي الانتماء النباتي، و«النوع» شكل النمو
    أو الاستعمال: شجرة نفضية، عشبة عطرية، زهرة بصيلة.
  </>,
  <>
    الحركات القصيرة تُقرأ كما هي، وحروف المد (ا، و، ي) تطيل الحركة قبلها،
    والهمزة في وسط الاسم تبدأ مقطعًا جديدًا بعد مدّ: {bdi('Südafrika')}. النطق
    تقريبي؛ واضغط زر السماعة لسماع الاسم بالألمانية إن توفر صوت ألماني في
    جهازك.
  </>,
]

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

/** A pressed sprig behind the herbarium cover. */
function SprigGlyph() {
  return (
    <svg
      className="herb-sprig"
      viewBox="0 0 120 160"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M60 154C58 118 62 82 60 20" />
        <path d="M60 128c-18-4-28-16-30-32 16 2 28 14 30 32Z" />
        <path d="M60 112c18-4 28-16 30-32-16 2-28 14-30 32Z" />
        <path d="M60 88c-16-4-25-15-27-29 14 2 25 13 27 29Z" />
        <path d="M60 72c16-4 25-15 27-29-14 2-25 13-27 29Z" />
        <path d="M60 50c-12-3-19-11-21-22 11 2 19 10 21 22Z" />
        <path d="M60 38c12-3 19-11 21-22-11 2-19 10-21 22Z" />
      </g>
      <g fill="currentColor">
        <circle cx="60" cy="16" r="5" />
        <circle cx="51" cy="22" r="4" />
        <circle cx="69" cy="22" r="4" />
        <circle cx="60" cy="26" r="3.4" />
      </g>
    </svg>
  )
}

export function World() {
  const [chapter, setChapter] = useState<OpenChapter>(worldCache.chapter)
  const [query, setQuery] = useState(worldCache.chapters[chapter].query)
  const [filter, setFilter] = useState<Filter>(worldCache.chapters[chapter].filter)
  const [keyOpen, setKeyOpen] = useState(worldCache.chapters[chapter].keyOpen)
  const [helpOpen, setHelpOpen] = useState(false)
  const [speakingKey, setSpeakingKey] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { installed, ios, requestInstall } = useInstall()
  const { supported, speaking, speak } = useSpeaker()

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = worldCache.chapters[chapter].scroll
  }, [chapter])

  useEffect(() => {
    worldCache.chapter = chapter
  }, [chapter])

  useEffect(() => {
    worldCache.chapters[chapter].query = query
  }, [chapter, query])

  useEffect(() => {
    worldCache.chapters[chapter].filter = filter
  }, [chapter, filter])

  useEffect(() => {
    worldCache.chapters[chapter].keyOpen = keyOpen
  }, [chapter, keyOpen])

  const trimmedQuery = query.trim()
  const isSearching = normalize(trimmedQuery).length > 0
  const showOverview = !isSearching && filter === 'all'

  const results = useMemo(
    () =>
      isSearching
        ? chapter === 'countries'
          ? COUNTRY_SEARCH.search(trimmedQuery)
          : PLANT_SEARCH.search(trimmedQuery)
        : [],
    [chapter, isSearching, trimmedQuery],
  )

  const activeCountryIndex =
    chapter === 'countries' && filter !== 'all'
      ? WORLD_CONTINENT_ORDER.indexOf(filter as WorldContinentId)
      : -1
  const activeCountryGroup =
    activeCountryIndex >= 0 ? WORLD_GROUPS[activeCountryIndex] : null

  const activePlantIndex =
    chapter === 'plants' && filter !== 'all'
      ? WORLD_PLANT_GROUP_ORDER.indexOf(filter as PlantGroupId)
      : -1
  const activePlantGroup =
    activePlantIndex >= 0 ? WORLD_PLANT_GROUPS[activePlantIndex] : null

  const heading = isSearching
    ? {
        eyebrow: chapter === 'plants' ? 'بحث في النباتات' : 'بحث في البلدان',
        title: 'نتائج البحث',
        sub: resultSummary(results.length, trimmedQuery, chapter),
      }
    : chapter === 'plants'
      ? {
          eyebrow: activePlantGroup
            ? `ورقة ${arabicTwoDigit(activePlantIndex + 1)}`
            : '',
          title: activePlantGroup?.label ?? '',
          sub: activePlantGroup
            ? `${plantCount(activePlantGroup.plants.length)} · أسماؤها الألمانية وفصائلها`
            : '',
        }
      : {
          eyebrow: activeCountryGroup
            ? `لوحة ${arabicTwoDigit(activeCountryIndex + 1)}`
            : '',
          title: activeCountryGroup?.label ?? '',
          sub: activeCountryGroup
            ? `${countryCount(activeCountryGroup.countries.length)} · أسماؤها الألمانية ونطقها`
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

  function switchChapter(next: OpenChapter) {
    if (next === chapter) return
    haptic(6)
    const saved = worldCache.chapters[next]
    setChapter(next)
    setQuery(saved.query)
    setFilter(saved.filter)
    setKeyOpen(saved.keyOpen)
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

  function handleSpeakCountry(country: WorldCountry) {
    haptic(6)
    setSpeakingKey(`country:${country.de}`)
    speak(spokenCountryName(country))
  }

  function handleSpeakPlant(plant: WorldPlant) {
    haptic(6)
    setSpeakingKey(`plant:${plant.de}`)
    speak(spokenPlantName(plant))
  }

  function countryRow(country: WorldCountry) {
    return (
      <CountryRow
        key={country.de}
        country={country}
        speaking={speaking && speakingKey === `country:${country.de}`}
        canSpeak={supported}
        onSpeak={handleSpeakCountry}
      />
    )
  }

  function plantRow(plant: WorldPlant) {
    return (
      <PlantRow
        key={plant.de}
        plant={plant}
        speaking={speaking && speakingKey === `plant:${plant.de}`}
        canSpeak={supported}
        onSpeak={handleSpeakPlant}
      />
    )
  }

  const filters = chapter === 'plants' ? PLANT_FILTERS : COUNTRY_FILTERS

  return (
    <main className="screen screen--world">
      <div className="top-scrim" aria-hidden="true" />
      <div
        className="home-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          worldCache.chapters[chapter].scroll = event.currentTarget.scrollTop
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
              placeholder={
                chapter === 'plants'
                  ? 'ابحث عن نبتة بالعربية أو بالألمانية…'
                  : 'ابحث عن دولة بالعربية أو بالألمانية…'
              }
              aria-label={chapter === 'plants' ? 'ابحث عن نبتة' : 'ابحث عن دولة'}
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
            aria-label={
              chapter === 'plants'
                ? 'تصفية النباتات حسب الفئة'
                : 'تصفية البلدان حسب القارة'
            }
          >
            {filters.map((item) => (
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
                    const current = open && section.id === chapter
                    const meta =
                      section.id === 'countries'
                        ? `${num(WORLD_COUNTRIES.length)} دولة · ${num(WORLD_CONTINENT_ORDER.length)} قارات`
                        : section.id === 'plants'
                          ? `${num(WORLD_PLANTS.length)} نبتة · ${num(WORLD_PLANT_GROUP_ORDER.length)} فئات`
                          : section.preview
                    const inner = (
                      <>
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
                        <span className="world-chapter-meta">{meta}</span>
                      </>
                    )
                    return (
                      <li key={section.id}>
                        {open ? (
                          <button
                            type="button"
                            className={`world-chapter world-chapter--${section.id}${current ? ' is-current' : ' is-open'}`}
                            aria-current={current ? 'true' : undefined}
                            onClick={() =>
                              switchChapter(section.id as OpenChapter)
                            }
                          >
                            {inner}
                          </button>
                        ) : (
                          <div
                            className={`world-chapter world-chapter--${section.id} is-upcoming`}
                          >
                            {inner}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </section>

              {chapter === 'countries' ? (
                <>
                  <section className="atlas-cover" aria-labelledby="atlas-title">
                    <CompassGlyph />
                    <span className="atlas-eyebrow">
                      القسم الأول · أطلس البلدان
                    </span>
                    <h2 id="atlas-title" className="section-title atlas-title">
                      أطلس البلدان
                    </h2>
                    <p className="atlas-lede">
                      أسماء جميع الدول بالألمانية، مع أداة التعريف حيث تلزم،
                      ونطقها مكتوبًا بالحروف العربية.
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

                  <PronunciationKey
                    open={keyOpen}
                    onToggle={toggleKey}
                    notes={COUNTRY_KEY_NOTES}
                  />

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
                          {group.countries.map((country) => countryRow(country))}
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
                <>
                  <section className="herb-cover" aria-labelledby="herb-title">
                    <SprigGlyph />
                    <span className="herb-eyebrow">
                      القسم الثاني · معشبة النباتات
                    </span>
                    <h2 id="herb-title" className="section-title herb-title">
                      معشبة النباتات
                    </h2>
                    <p className="herb-lede">
                      أسماء النباتات والزهور والأشجار بالألمانية، مع أداة
                      التعريف والجمع والفصيلة النباتية، ونطقها مكتوبًا بالحروف
                      العربية.
                    </p>
                    <ul className="herb-facts">
                      <li>
                        <b>{num(WORLD_PLANTS.length)}</b>
                        <span>نبتة</span>
                      </li>
                      <li>
                        <b>{num(WORLD_PLANT_GROUP_ORDER.length)}</b>
                        <span>فئات</span>
                      </li>
                      <li>
                        <b>{num(PLANT_FAMILY_COUNT)}</b>
                        <span>فصيلة</span>
                      </li>
                    </ul>
                  </section>

                  <PronunciationKey
                    open={keyOpen}
                    onToggle={toggleKey}
                    notes={PLANT_KEY_NOTES}
                  />

                  <div className="herb-groups">
                    {WORLD_PLANT_GROUPS.map((group, index) => (
                      <section
                        className="herb-group"
                        key={group.group}
                        aria-labelledby={`herb-${group.group}`}
                      >
                        <header className="herb-group-head">
                          <div className="herb-group-top">
                            <span className="herb-group-sheet">
                              ورقة {arabicTwoDigit(index + 1)}
                            </span>
                            <span className="herb-group-count">
                              {plantCount(group.plants.length)}
                            </span>
                          </div>
                          <h3 id={`herb-${group.group}`}>
                            {group.label}
                            <span className="herb-group-de" lang="de" dir="ltr">
                              {group.german}
                            </span>
                          </h3>
                        </header>
                        <ol className="plant-list">
                          {group.plants.map((plant) => plantRow(plant))}
                        </ol>
                      </section>
                    ))}
                  </div>

                  <p className="atlas-colophon">
                    {num(WORLD_PLANTS.length)} نبتة من الحدائق والغابات
                    والمطابخ والغرف الألمانية، مرتّبة هجائيًا بالألمانية داخل
                    كل فئة.
                    <br />
                    النطق تقريبي ومكتوب بالحروف العربية؛ وزر السماعة ينطق الاسم
                    بالألمانية إن توفر صوت ألماني في جهازك.
                  </p>
                </>
              )}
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
                  chapter === 'countries' ? (
                    <ol className="country-list">
                      {(results as WorldCountry[]).map((country) =>
                        countryRow(country),
                      )}
                    </ol>
                  ) : (
                    <ol className="plant-list">
                      {(results as WorldPlant[]).map((plant) => plantRow(plant))}
                    </ol>
                  )
                ) : (
                  <div className="empty">
                    <span className="empty-mark" aria-hidden="true">
                      ؟
                    </span>
                    <h2>
                      {chapter === 'plants'
                        ? 'لا نبتة بهذا الاسم'
                        : 'لا دولة بهذا الاسم'}
                    </h2>
                    <p>
                      {chapter === 'plants'
                        ? 'جرّب البحث بالعربية أو بالألمانية، أو باسم الفئة مثل «الأشجار».'
                        : 'جرّب البحث بالعربية أو بالألمانية، أو باسم القارة مثل «أوروبا».'}
                    </p>
                    <div className="suggestions">
                      {(chapter === 'plants'
                        ? ['Rose', 'Tulpe', 'بابونج', 'Eiche']
                        : ['Deutschland', 'Schweiz', 'مصر', 'Türkei']
                      ).map((suggestion) => (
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
                )
              ) : chapter === 'countries' ? (
                activeCountryGroup && (
                  <>
                    <ol className="country-list">
                      {activeCountryGroup.countries.map((country) =>
                        countryRow(country),
                      )}
                    </ol>
                    <p className="atlas-colophon">
                      {countryCount(activeCountryGroup.countries.length)} في{' '}
                      {activeCountryGroup.label}. النطق تقريبي بالحروف العربية،
                      وزر السماعة ينطق الاسم بالألمانية.
                    </p>
                  </>
                )
              ) : (
                activePlantGroup && (
                  <>
                    <ol className="plant-list">
                      {activePlantGroup.plants.map((plant) => plantRow(plant))}
                    </ol>
                    <p className="atlas-colophon">
                      {plantCount(activePlantGroup.plants.length)} في{' '}
                      {activePlantGroup.label}. النطق تقريبي بالحروف العربية،
                      وزر السماعة ينطق الاسم بالألمانية.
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
