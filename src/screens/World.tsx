import { BrandLockup, BrandWords } from '../components/BrandLockup'
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { WORLD_COUNTRIES } from '../data/worldCountries'
import { WORLD_PLANTS } from '../data/worldPlants'
import { WORLD_ANIMALS } from '../data/worldAnimals'
import { WORLD_TOPIC_MAP, spokenTopicEntry } from '../data/worldTopics'
import {
  ANIMAL_GROUP_COUNT,
  COUNTRIES_WITH_ARTICLE,
  PLANT_FAMILY_COUNT,
  TOPIC_SECTION_IDS,
  WORLD_ANIMAL_GROUP_LABELS,
  WORLD_ANIMAL_GROUP_ORDER,
  WORLD_ANIMAL_GROUPS,
  WORLD_CONTINENT_LABELS,
  WORLD_CONTINENT_ORDER,
  WORLD_GROUPS,
  WORLD_PLANT_GROUP_LABELS,
  WORLD_PLANT_GROUP_ORDER,
  WORLD_PLANT_GROUPS,
  WORLD_SECTIONS,
  createAnimalSearchIndex,
  createCountrySearchIndex,
  createPlantSearchIndex,
  spokenAnimalName,
  spokenCountryName,
  spokenPlantName,
} from '../lib/world'
import { takeWorldFocus } from '../lib/worldFocus'
import {
  ALL_WORLD_SEARCH,
  TOPIC_SEARCHES,
  type WorldSearchHit,
} from '../lib/topicSearch'
import type {
  AnimalGroupId,
  PlantGroupId,
  TopicSectionId,
  TopicTermRef,
  WorldAnimal,
  WorldContinentId,
  WorldCountry,
  WorldPlant,
  WorldSectionId,
} from '../lib/worldTypes'
import { useInstall } from '../lib/install'
import { haptic, useSpeaker } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { AnimalRow } from '../components/AnimalRow'
import { CountryRow } from '../components/CountryRow'
import { PlantRow } from '../components/PlantRow'
import { InstallHelp } from '../components/InstallHelp'
import { PronunciationKey } from '../components/PronunciationKey'
import { TopicExplorer } from '../components/TopicExplorer'
import { TopicGlyph } from '../components/TopicGlyph'
import { TopicRow } from '../components/TopicRow'
import { CloseIcon, InstallIcon, SearchIcon } from '../components/Icons'

type OpenChapter = WorldSectionId
type Filter = 'all' | WorldContinentId | PlantGroupId | AnimalGroupId
type SearchScope = 'section' | 'all'

const COUNTRY_SEARCH = createCountrySearchIndex()
const PLANT_SEARCH = createPlantSearchIndex()
const ANIMAL_SEARCH = createAnimalSearchIndex()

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

const ANIMAL_FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  ...WORLD_ANIMAL_GROUP_ORDER.map((group) => ({
    id: group,
    label: WORLD_ANIMAL_GROUP_LABELS[group],
  })),
]

type ChapterState = {
  query: string
  filter: Filter
  scroll: number
  keyOpen: boolean
  /** Topic chapters only: the selected category chip and the search scope. */
  categoryId: string | null
  scope: SearchScope
}

function emptyChapterState(): ChapterState {
  return {
    query: '',
    filter: 'all',
    scroll: 0,
    keyOpen: false,
    categoryId: null,
    scope: 'section',
  }
}

/** Each section keeps its own search, filter, scroll, key and topic path. */
const worldCache: {
  chapter: OpenChapter
  chapters: Record<OpenChapter, ChapterState>
} = {
  chapter: 'countries',
  chapters: Object.fromEntries(
    WORLD_SECTIONS.map((section) => [section.id, emptyChapterState()]),
  ) as Record<OpenChapter, ChapterState>,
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

function animalCount(count: number): string {
  if (count === 1) return 'حيوان واحد'
  if (count === 2) return 'حيوانان'
  if (count <= 10) return `${num(count)} حيوانات`
  return `${num(count)} حيوانًا`
}

function resultSummary(count: number, query: string, chapter: OpenChapter): string {
  if (chapter === 'animals') {
    if (count === 0) return `لا نتائج لـ«${query}»`
    if (count === 1) return `حيوان واحد يطابق «${query}»`
    if (count === 2) return `حيوانان يطابقان «${query}»`
    if (count <= 10) return `${num(count)} حيوانات تطابق «${query}»`
    return `${num(count)} حيوانًا يطابق «${query}»`
  }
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

function topicResultSummary(count: number, query: string): string {
  if (count === 0) return `لا نتائج لـ«${query}»`
  if (count === 1) return `مفردة واحدة تطابق «${query}»`
  if (count === 2) return `مفردتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} مفردات تطابق «${query}»`
  return `${num(count)} مفردة تطابق «${query}»`
}

function worldResultSummary(count: number, query: string): string {
  if (count === 0) return `لا نتائج لـ«${query}»`
  if (count === 1) return `نتيجة واحدة تطابق «${query}»`
  if (count === 2) return `نتيجتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} نتائج تطابق «${query}»`
  return `${num(count)} نتيجة تطابق «${query}»`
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
    الرسم تقريبي: الحركة الممدودة تُكتب بحرف مد (ا، و، ي)، وقد تُكتب الحركة
    القصيرة بالحرف نفسه في بعض الأسماء؛ والهمزة في وسط الاسم تبدأ مقطعًا جديدًا
    بعد مدّ: {bdi('Südafrika')}. النطق تقريبي؛ واضغط زر السماعة لسماع الاسم
    بالألمانية إن توفر صوت ألماني في جهازك.
  </>,
]

const PLANT_KEY_NOTES: ReactNode[] = [
  <>
    كل أسماء النباتات تحمل أداة تعريف ({bdi('der')} / {bdi('die')} /{' '}
    {bdi('das')})، ولونها يتبع عرف تعلّم الألمانية: {bdi('der')} أزرق،{' '}
    {bdi('die')} أحمر، {bdi('das')} أخضر. وجمع الأسماء في الرفع والنصب يأخذ{' '}
    {bdi('die')}، وفي الجر {bdi('den')} مع نون الجمع حيث تلزم (إلا إذا انتهى
    الجمع بـ {bdi('-n')} أو {bdi('-s')}).
  </>,
  <>
    «الجمع: …» يعرض صيغة الجمع الألمانية كما تُكتب؛ وما لا جمع له في الاستعمال
    اليومي أو ما يتطابق مفرده وجمعه لا يُذكر له جمع. و«الفصيلة» هي الانتماء
    النباتي، و«النوع» شكل النمو أو الاستعمال: شجرة نفضية، عشبة عطرية، زهرة
    بصيلية.
  </>,
  <>
    الرسم تقريبي: الحركة الممدودة تُكتب بحرف مد (ا، و، ي)، وقد تُكتب الحركة
    القصيرة بالحرف نفسه في بعض الأسماء؛ والهمزة في وسط الاسم تبدأ مقطعًا جديدًا
    بعد مدّ: {bdi('Südafrika')}. النطق تقريبي؛ واضغط زر السماعة لسماع الاسم
    بالألمانية إن توفر صوت ألماني في جهازك.
  </>,
]

const ANIMAL_KEY_NOTES: ReactNode[] = [
  <>
    كل أسماء الحيوانات تحمل أداة تعريف ({bdi('der')} / {bdi('die')} /{' '}
    {bdi('das')})، ولونها يتبع عرف تعلّم الألمانية: {bdi('der')} أزرق،{' '}
    {bdi('die')} أحمر، {bdi('das')} أخضر. وجمع الأسماء في الرفع والنصب يأخذ{' '}
    {bdi('die')}، وفي الجر {bdi('den')} مع نون الجمع حيث تلزم (إلا إذا انتهى
    الجمع بـ {bdi('-n')} أو {bdi('-s')}).
  </>,
  <>
    «الجمع: …» يعرض صيغة الجمع الألمانية كما تُكتب؛ وما لا يتغير مفرده وجمعه
    لا يُذكر له جمع، مثل {bdi('der Adler')} و{bdi('das Kaninchen')}. والمجموعة
    هي التصنيف الحيواني، والنوع طبيعة الحيوان: ثديي أليف، طائر جارح، زاحف
    سام، حشرة اجتماعية.
  </>,
  <>
    لبعض الحيوانات اسم خاص للمذكر والمؤنث: {bdi('der Hund')} /{' '}
    {bdi('die Hündin')}، و{bdi('der Kater')} / {bdi('die Katze')}، و{bdi('der Hahn')}{' '}
    / {bdi('die Henne')}. تجد أسماء المذكر والمؤنث في الملاحظة أو في مدخلها
    المستقل، وجمع الحيوان في سطر المجموعة حين يختلف عن مفرده.
  </>,
  <>
    الرسم تقريبي: الحركة الممدودة تُكتب بحرف مد (ا، و، ي)، وقد تُكتب الحركة
    القصيرة بالحرف نفسه في بعض الأسماء؛ والهمزة في وسط الاسم تبدأ مقطعًا جديدًا
    بعد مدّ. النطق تقريبي؛ واضغط زر السماعة لسماع الاسم بالألمانية إن توفر صوت
    ألماني في جهازك.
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

/** An engraved stag head behind the bestiary cover. */
function StagGlyph() {
  return (
    <svg
      className="fauna-stag"
      viewBox="0 0 140 150"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="70" cy="78" r="56" />
        <circle cx="70" cy="78" r="49" strokeDasharray="2 6" />
        <path d="M70 126V96" />
        <path d="M64 70C56 58 48 48 36 40" />
        <path d="M56 60c-8-4-16-6-25-5" />
        <path d="M48 51c-2-9-2-17 1-26" />
        <path d="M42 44c-8-2-14-7-18-14" />
        <path d="M76 70c8-12 16-22 28-30" />
        <path d="M84 60c8-4 16-6 25-5" />
        <path d="M92 51c2-9 2-17-1-26" />
        <path d="M98 44c8-2 14-7 18-14" />
        <path d="M60 77c-9-5-16-4-22 2 6 5 14 5 22 1" />
        <path d="M80 77c9-5 16-4 22 2-6 5-14 5-22 1" />
        <path d="M70 66c9 0 14 8 13 18-1 9-5 18-13 25-8-7-12-16-13-25-1-10 4-18 13-18Z" />
        <path d="M63 91c2 2 4 3 7 3s5-1 7-3" />
        <circle cx="64" cy="84" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="76" cy="84" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="70" cy="90.5" r="1.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export function World() {
  // A global search hit hands over its section and term here. Apply it to the
  // chapter cache once (the reducer is pure and safe under StrictMode), so the
  // first render already opens the right section with the term searched.
  const [initial] = useState(() => {
    const focus = takeWorldFocus()
    if (focus) {
      const valid = focus.section
        ? WORLD_SECTIONS.find((section) => section.id === focus.section)
        : undefined
      const next = (valid?.id ?? worldCache.chapter) as OpenChapter
      worldCache.chapter = next
      const state = worldCache.chapters[next]
      state.query = focus.query ?? ''
      state.filter = 'all'
      state.keyOpen = false
      state.categoryId = null
      state.scope = 'section'
      state.scroll = 0
    }
    return { chapter: worldCache.chapter, ...worldCache.chapters[worldCache.chapter] }
  })
  const [chapter, setChapter] = useState<OpenChapter>(initial.chapter)
  const [query, setQuery] = useState(initial.query)
  const [filter, setFilter] = useState<Filter>(initial.filter)
  const [keyOpen, setKeyOpen] = useState(initial.keyOpen)
  const [categoryId, setCategoryId] = useState<string | null>(initial.categoryId)
  const [scope, setScope] = useState<SearchScope>(initial.scope)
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

  useEffect(() => {
    worldCache.chapters[chapter].categoryId = categoryId
  }, [chapter, categoryId])

  useEffect(() => {
    worldCache.chapters[chapter].scope = scope
  }, [chapter, scope])

  const trimmedQuery = query.trim()
  const isSearching = normalize(trimmedQuery).length > 0
  const topic = TOPIC_SECTION_IDS.has(chapter)
    ? WORLD_TOPIC_MAP[chapter as TopicSectionId]
    : null
  const activeTopicCategory =
    topic && categoryId
      ? (topic.categories.find((category) => category.id === categoryId) ?? null)
      : null
  const showOverview =
    !isSearching && (topic ? activeTopicCategory === null : filter === 'all')
  const showRack = showOverview

  useEffect(() => {
    if (!showRack) return
    const current = document.querySelector<HTMLElement>(
      '.world-chapter-list .world-chapter.is-current',
    )
    const rail = current?.closest<HTMLElement>('.world-chapter-list')
    if (!current || !rail) return
    // Scroll only the chapter rail, never the page: scrollIntoView would also
    // shift the RTL home scroll container horizontally to centre the card.
    const railRect = rail.getBoundingClientRect()
    const itemRect = current.getBoundingClientRect()
    const delta =
      itemRect.left + itemRect.width / 2 - (railRect.left + railRect.width / 2)
    rail.scrollLeft += delta
  }, [chapter, showRack])

  const allScopeSearch = isSearching && scope === 'all'

  const results = useMemo(
    () =>
      isSearching && !topic && scope === 'section'
        ? chapter === 'countries'
          ? COUNTRY_SEARCH.search(trimmedQuery)
          : chapter === 'plants'
            ? PLANT_SEARCH.search(trimmedQuery)
            : ANIMAL_SEARCH.search(trimmedQuery)
        : [],
    [chapter, isSearching, scope, topic, trimmedQuery],
  )

  const worldResults = useMemo(
    () =>
      allScopeSearch ? ALL_WORLD_SEARCH.search(trimmedQuery) : [],
    [allScopeSearch, trimmedQuery],
  )

  const topicResults = useMemo(
    () =>
      isSearching && topic && scope === 'section'
        ? TOPIC_SEARCHES[topic.id].search(trimmedQuery)
        : [],
    [isSearching, scope, topic, trimmedQuery],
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

  const activeAnimalIndex =
    chapter === 'animals' && filter !== 'all'
      ? WORLD_ANIMAL_GROUP_ORDER.indexOf(filter as AnimalGroupId)
      : -1
  const activeAnimalGroup =
    activeAnimalIndex >= 0 ? WORLD_ANIMAL_GROUPS[activeAnimalIndex] : null

  const heading = isSearching
    ? allScopeSearch
      ? {
          eyebrow: 'بحث في كل الأقسام',
          title: 'نتائج البحث',
          sub: worldResultSummary(worldResults.length, trimmedQuery),
        }
      : {
          eyebrow:
            chapter === 'countries'
              ? 'بحث في البلدان'
              : chapter === 'plants'
                ? 'بحث في النباتات'
                : 'بحث في الحيوانات',
          title: 'نتائج البحث',
          sub: resultSummary(results.length, trimmedQuery, chapter),
        }
    : chapter === 'countries'
      ? {
          eyebrow: activeCountryGroup
            ? `لوحة ${arabicTwoDigit(activeCountryIndex + 1)}`
            : '',
          title: activeCountryGroup?.label ?? '',
          sub: activeCountryGroup
            ? `${countryCount(activeCountryGroup.countries.length)} · أسماؤها الألمانية ونطقها`
            : '',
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
            eyebrow: activeAnimalGroup
              ? `لوحة ${arabicTwoDigit(activeAnimalIndex + 1)}`
              : '',
            title: activeAnimalGroup?.label ?? '',
            sub: activeAnimalGroup
              ? `${animalCount(activeAnimalGroup.animals.length)} · أسماؤها الألمانية ومجموعاتها`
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
    if (normalize(value)) {
      if (filter !== 'all') setFilter('all')
      if (categoryId !== null) setCategoryId(null)
    }
    if (!normalize(value) && scope !== 'section') setScope('section')
    requestAnimationFrame(revealResults)
  }

  function changeFilter(next: Filter) {
    haptic(5)
    setFilter(next)
    setQuery('')
    setScope('section')
    requestAnimationFrame(revealResults)
  }

  function changeTopicCategory(nextId: string | null) {
    if (nextId === categoryId) return
    haptic(5)
    setCategoryId(nextId)
    setQuery('')
    setScope('section')
    requestAnimationFrame(revealResults)
  }

  function changeScope(next: SearchScope) {
    if (next === scope) return
    haptic(5)
    setScope(next)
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
    setCategoryId(saved.categoryId)
    setScope(saved.scope)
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

  function handleSpeakAnimal(animal: WorldAnimal) {
    haptic(6)
    setSpeakingKey(`animal:${animal.de}`)
    speak(spokenAnimalName(animal))
  }

  function topicKey(ref: TopicTermRef): string {
    return `topic:${ref.section.id}/${ref.category.id}/${ref.type.id}/${ref.entry.de}`
  }

  function handleSpeakTopic(ref: TopicTermRef) {
    haptic(6)
    setSpeakingKey(topicKey(ref))
    speak(spokenTopicEntry(ref.entry))
  }

  function countryRow(country: WorldCountry) {
    return (
      <CountryRow
        key={`country:${country.de}`}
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
        key={`plant:${plant.de}`}
        plant={plant}
        speaking={speaking && speakingKey === `plant:${plant.de}`}
        canSpeak={supported}
        onSpeak={handleSpeakPlant}
      />
    )
  }

  function animalRow(animal: WorldAnimal) {
    return (
      <AnimalRow
        key={`animal:${animal.de}`}
        animal={animal}
        speaking={speaking && speakingKey === `animal:${animal.de}`}
        canSpeak={supported}
        onSpeak={handleSpeakAnimal}
      />
    )
  }

  function topicRow(ref: TopicTermRef, path?: 'section' | 'category') {
    const key = topicKey(ref)
    return (
      <TopicRow
        key={key}
        termRef={ref}
        speaking={speaking && speakingKey === key}
        canSpeak={supported}
        onSpeak={handleSpeakTopic}
        path={path}
      />
    )
  }

  function worldHitRow(hit: WorldSearchHit) {
    if (hit.kind === 'country') return countryRow(hit.country)
    if (hit.kind === 'plant') return plantRow(hit.plant)
    if (hit.kind === 'animal') return animalRow(hit.animal)
    return (
      <TopicRow
        key={hit.key}
        termRef={hit.ref}
        speaking={speaking && speakingKey === topicKey(hit.ref)}
        canSpeak={supported}
        onSpeak={handleSpeakTopic}
        path="section"
      />
    )
  }

  const filters =
    chapter === 'countries'
      ? COUNTRY_FILTERS
      : chapter === 'plants'
        ? PLANT_FILTERS
        : ANIMAL_FILTERS

  const chipItems: { id: string; label: string }[] = topic
    ? [
        { id: 'all', label: 'الكل' },
        ...topic.categories.map((category) => ({
          id: category.id,
          label: category.name,
        })),
      ]
    : filters
  const activeChipId = topic ? (activeTopicCategory?.id ?? 'all') : filter

  const topicSuggestions = topic
    ? [
        topic.categories[0]?.types[0]?.entries[0]?.de,
        topic.categories[0]?.types[0]?.entries[1]?.de,
        topic.categories[1]?.types[0]?.entries[0]?.de,
        topic.categories[2]?.types[0]?.entries[0]?.de,
      ].filter((value): value is string => Boolean(value))
    : []

  const rackStyle = (id: TopicSectionId) => {
    const theme = WORLD_TOPIC_MAP[id].theme
    return {
      '--chapter-accent': theme.accent,
      '--chapter-deep': theme.deep,
      '--chapter-ink': theme.ink,
      '--chapter-cream': theme.cream,
      '--chapter-soft': theme.soft,
    } as CSSProperties
  }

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
                topic
                  ? 'ابحث عن مفردة بالعربية أو بالألمانية…'
                  : chapter === 'countries'
                    ? 'ابحث عن دولة بالعربية أو بالألمانية…'
                    : chapter === 'plants'
                      ? 'ابحث عن نبتة بالعربية أو بالألمانية…'
                      : 'ابحث عن حيوان بالعربية أو بالألمانية…'
              }
              aria-label={
                topic
                  ? 'ابحث في موسوعة العالم'
                  : chapter === 'countries'
                    ? 'ابحث عن دولة'
                    : chapter === 'plants'
                      ? 'ابحث عن نبتة'
                      : 'ابحث عن حيوان'
              }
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
              topic
                ? 'تصفية المفردات حسب الفئة'
                : chapter === 'countries'
                  ? 'تصفية البلدان حسب القارة'
                  : chapter === 'plants'
                    ? 'تصفية النباتات حسب الفئة'
                    : 'تصفية الحيوانات حسب الفئة'
            }
          >
            {chipItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip${activeChipId === item.id ? ' is-active' : ''}`}
                aria-pressed={activeChipId === item.id}
                onClick={() => {
                  if (topic) changeTopicCategory(item.id === 'all' ? null : item.id)
                  else changeFilter(item.id as Filter)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {isSearching && (
            <div className="topic-scope" role="group" aria-label="نطاق البحث">
              <button
                type="button"
                className={`topic-scope-btn${scope === 'section' ? ' is-active' : ''}`}
                aria-pressed={scope === 'section'}
                onClick={() => changeScope('section')}
              >
                هذا القسم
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
        </div>

        <div className="home-body world-body">
          {showRack && (
            <section
              className="world-chapters"
              aria-labelledby="world-chapters-title"
            >
              <div className="world-chapters-head">
                <h2 className="eyebrow" id="world-chapters-title">
                  أقسام العالم
                </h2>
                <span className="world-chapters-count">
                  {num(WORLD_SECTIONS.length)} قسمًا
                </span>
              </div>
              <ol className="world-chapter-list">
                {WORLD_SECTIONS.map((section, index) => {
                  const open = section.status === 'open'
                  const current = open && section.id === chapter
                  const topicSection = TOPIC_SECTION_IDS.has(section.id)
                    ? WORLD_TOPIC_MAP[section.id as TopicSectionId]
                    : null
                  const meta = topicSection
                    ? `${num(topicSection.entryCount)} مفردة · ${num(topicSection.categoryCount)} فئات`
                    : section.id === 'countries'
                      ? `${num(WORLD_COUNTRIES.length)} دولة · ${num(WORLD_CONTINENT_ORDER.length)} قارات`
                      : section.id === 'plants'
                        ? `${num(WORLD_PLANTS.length)} نبتة · ${num(WORLD_PLANT_GROUP_ORDER.length)} فئات`
                        : `${num(WORLD_ANIMALS.length)} حيوانًا · ${num(WORLD_ANIMAL_GROUP_ORDER.length)} فئات`
                  const inner = (
                    <>
                      <span className="world-chapter-top">
                        <span className="world-chapter-icon" aria-hidden="true">
                          {topicSection ? (
                            <TopicGlyph id={topicSection.id} size={17} />
                          ) : (
                            <ChapterGlyph id={section.id} />
                          )}
                        </span>
                        <span className="world-chapter-badge">
                          {open ? `القسم ${arabicTwoDigit(index + 1)}` : 'قريبًا'}
                        </span>
                      </span>
                      <span className="world-chapter-name">{section.name}</span>
                      <span className="world-chapter-meta">{meta}</span>
                    </>
                  )
                  return (
                    <li key={section.id}>
                      {open ? (
                        <button
                          type="button"
                          className={`world-chapter world-chapter--${section.id}${topicSection ? ' world-chapter--topic' : ''}${current ? ' is-current' : ' is-open'}`}
                          style={topicSection ? rackStyle(topicSection.id) : undefined}
                          aria-current={current ? 'true' : undefined}
                          onClick={() => switchChapter(section.id)}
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
          )}

          {topic ? (
            isSearching ? (
              <section aria-label="نتائج البحث">
                <div className="section-head results-head">
                  <span className="eyebrow">
                    {scope === 'all' ? 'بحث في كل الأقسام' : `بحث في ${topic.name}`}
                  </span>
                  <h2 className="section-title">نتائج البحث</h2>
                  <p className="section-sub" aria-live="polite">
                    {scope === 'all'
                      ? worldResultSummary(worldResults.length, trimmedQuery)
                      : topicResultSummary(
                          (topicResults as TopicTermRef[]).length,
                          trimmedQuery,
                        )}
                  </p>
                </div>

                {(scope === 'all' ? worldResults.length : topicResults.length) > 0 ? (
                  scope === 'all' ? (
                    <ol className="world-search-results">
                      {worldResults.map((hit) => worldHitRow(hit))}
                    </ol>
                  ) : (
                    <ol className="topic-list">
                      {(topicResults as TopicTermRef[]).map((ref) =>
                        topicRow(ref, 'category'),
                      )}
                    </ol>
                  )
                ) : (
                  <div className="empty">
                    <span className="empty-mark" aria-hidden="true">
                      ؟
                    </span>
                    <h2>لا مفردة بهذا الاسم</h2>
                    <p>
                      {scope === 'all'
                        ? 'جرّب البحث بالعربية أو بالألمانية في كل الأقسام، أو بدّل إلى «هذا القسم».'
                        : 'جرّب البحث بالعربية أو بالألمانية داخل هذا القسم، أو بدّل إلى «كل الأقسام».'}
                    </p>
                    <div className="suggestions">
                      {(scope === 'all'
                        ? ['Berg', 'Sonne', 'قمر', 'مطر']
                        : topicSuggestions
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
                )}
              </section>
            ) : (
              <TopicExplorer
                topic={topic}
                categoryId={activeTopicCategory?.id ?? null}
                keyOpen={keyOpen}
                onToggleKey={toggleKey}
                canSpeak={supported}
                speakingKey={speaking ? speakingKey : null}
                onSpeak={handleSpeakTopic}
              />
            )
          ) : showOverview ? (
            <>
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
              ) : chapter === 'plants' ? (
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
              ) : (
                <>
                  <section className="fauna-cover" aria-labelledby="fauna-title">
                    <StagGlyph />
                    <span className="fauna-eyebrow">
                      القسم الثالث · كتاب الحيوان
                    </span>
                    <h2 id="fauna-title" className="section-title fauna-title">
                      كتاب الحيوان
                    </h2>
                    <p className="fauna-lede">
                      أسماء الحيوانات والطيور والزواحف والأسماك والحشرات
                      بالألمانية، مع أداة التعريف والجمع والمجموعة، ونطقها مكتوبًا
                      بالحروف العربية.
                    </p>
                    <ul className="fauna-facts">
                      <li>
                        <b>{num(WORLD_ANIMALS.length)}</b>
                        <span>حيوانًا</span>
                      </li>
                      <li>
                        <b>{num(WORLD_ANIMAL_GROUP_ORDER.length)}</b>
                        <span>فئات</span>
                      </li>
                      <li>
                        <b>{num(ANIMAL_GROUP_COUNT)}</b>
                        <span>مجموعة</span>
                      </li>
                    </ul>
                  </section>

                  <PronunciationKey
                    open={keyOpen}
                    onToggle={toggleKey}
                    notes={ANIMAL_KEY_NOTES}
                  />

                  <div className="fauna-groups">
                    {WORLD_ANIMAL_GROUPS.map((group, index) => (
                      <section
                        className="fauna-group"
                        key={group.group}
                        aria-labelledby={`fauna-${group.group}`}
                      >
                        <header className="fauna-group-head">
                          <div className="fauna-group-top">
                            <span className="fauna-group-plate">
                              لوحة {arabicTwoDigit(index + 1)}
                            </span>
                            <span className="fauna-group-count">
                              {animalCount(group.animals.length)}
                            </span>
                          </div>
                          <h3 id={`fauna-${group.group}`}>
                            {group.label}
                            <span className="fauna-group-de" lang="de" dir="ltr">
                              {group.german}
                            </span>
                          </h3>
                        </header>
                        <ol className="animal-list">
                          {group.animals.map((animal) => animalRow(animal))}
                        </ol>
                      </section>
                    ))}
                  </div>

                  <p className="atlas-colophon">
                    {num(WORLD_ANIMALS.length)} حيوانًا من البيوت والمزارع
                    والغابات والبحار والسماء، مرتّبة هجائيًا بالألمانية داخل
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
                allScopeSearch ? (
                  worldResults.length > 0 ? (
                    <ol className="world-search-results">
                      {worldResults.map((hit) => worldHitRow(hit))}
                    </ol>
                  ) : (
                    <div className="empty">
                      <span className="empty-mark" aria-hidden="true">
                        ؟
                      </span>
                      <h2>لا نتيجة بهذا الاسم</h2>
                      <p>
                        جرّب البحث بالعربية أو بالألمانية في كل الأقسام، أو بدّل
                        إلى «هذا القسم».
                      </p>
                      <div className="suggestions">
                        {['Berg', 'Sonne', 'مطر', 'قمر'].map((suggestion) => (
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
                ) : results.length > 0 ? (
                  chapter === 'countries' ? (
                    <ol className="country-list">
                      {(results as WorldCountry[]).map((country) =>
                        countryRow(country),
                      )}
                    </ol>
                  ) : chapter === 'plants' ? (
                    <ol className="plant-list">
                      {(results as WorldPlant[]).map((plant) => plantRow(plant))}
                    </ol>
                  ) : (
                    <ol className="animal-list">
                      {(results as WorldAnimal[]).map((animal) =>
                        animalRow(animal),
                      )}
                    </ol>
                  )
                ) : (
                  <div className="empty">
                    <span className="empty-mark" aria-hidden="true">
                      ؟
                    </span>
                    <h2>
                      {chapter === 'countries'
                        ? 'لا دولة بهذا الاسم'
                        : chapter === 'plants'
                          ? 'لا نبتة بهذا الاسم'
                          : 'لا حيوان بهذا الاسم'}
                    </h2>
                    <p>
                      {chapter === 'countries'
                        ? 'جرّب البحث بالعربية أو بالألمانية، أو باسم القارة مثل «أوروبا».'
                        : chapter === 'plants'
                          ? 'جرّب البحث بالعربية أو بالألمانية، أو باسم الفئة مثل «الأشجار».'
                          : 'جرّب البحث بالعربية أو بالألمانية، أو باسم الفئة مثل «الطيور».'}
                    </p>
                    <div className="suggestions">
                      {(chapter === 'countries'
                        ? ['Deutschland', 'Schweiz', 'مصر', 'Türkei']
                        : chapter === 'plants'
                          ? ['Rose', 'Tulpe', 'بابونج', 'Eiche']
                          : ['Hund', 'Katze', 'أسد', 'Eule']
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
              ) : chapter === 'plants' ? (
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
              ) : (
                activeAnimalGroup && (
                  <>
                    <ol className="animal-list">
                      {activeAnimalGroup.animals.map((animal) =>
                        animalRow(animal),
                      )}
                    </ol>
                    <p className="atlas-colophon">
                      {animalCount(activeAnimalGroup.animals.length)} في{' '}
                      {activeAnimalGroup.label}. النطق تقريبي بالحروف العربية،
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
