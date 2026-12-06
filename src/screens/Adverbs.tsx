import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  ADVERBS,
  ADVERB_GROUPS,
  GRADATION_TEASER,
  PRONOMINAL_TEASER,
} from '../data/adverbs'
import type { AdverbGroup } from '../lib/adverbTypes'
import {
  ADVERB_GROUP_META,
  ADVERB_GROUP_ORDER,
  adverbCountLabel,
  exampleCount,
  searchSummary,
  tileHint,
  wordClassLabel,
} from '../lib/adverbs'
import { useInstall } from '../lib/install'
import { haptic } from '../lib/speech'
import { normalize, num } from '../lib/text'
import { InstallHelp } from '../components/InstallHelp'
import { TabBar } from '../components/TabBar'
import {
  ChevronLeftIcon,
  CloseIcon,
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

const TOTAL_SENSES = ADVERBS.reduce(
  (total, adverb) => total + adverb.senses.length,
  0,
)
const TOTAL_EXAMPLES = ADVERBS.reduce(
  (total, adverb) => total + exampleCount(adverb),
  0,
)
const TOTAL_STRUCTURES = ADVERBS.reduce(
  (total, adverb) => total + adverb.structures.length,
  0,
)
const TOTAL_GRADATIONS = ADVERBS.filter((adverb) => adverb.gradation).length

const PARTICLES = [
  { word: 'ja', adverb: 'نعم', particle: 'كما تعلم، معلومة مشتركة' },
  { word: 'doch', adverb: 'مع ذلك، أو بلى', particle: 'دعوة أو تشجيع' },
  { word: 'mal', adverb: 'مرة، أو مرة واحدة', particle: 'تلطيف الطلب' },
  { word: 'eben', adverb: 'للتو، أو بالضبط', particle: 'هكذا هو الأمر، بقبول' },
]

const LINKS = [
  { id: 'deshalb', word: 'deshalb', label: 'نتيجة' },
  { id: 'trotzdem', word: 'trotzdem', label: 'تنازل' },
  { id: 'ausserdem', word: 'außerdem', label: 'إضافة' },
  { id: 'allerdings', word: 'allerdings', label: 'تقييد' },
]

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
              <section
                className="adv-spotlight"
                aria-labelledby="adv-order-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Wortstellung
                </span>
                <h2 className="adv-spotlight-title" id="adv-order-title">
                  الظرف يتحرك، لكن ليس عشوائيًا
                </h2>
                <p className="adv-lede">
                  الظرف يمكن أن يفتح الجملة أو يقف بعد الفعل. ما يتغير ليس
                  القاعدة، بل المحور الذي تبرزه.
                </p>

                <div className="adv-order">
                  <div className="adv-order-row">
                    <span className="adv-order-tag">Vorfeld</span>
                    <div className="adv-order-body">
                      <p className="adv-order-de" dir="ltr" lang="de">
                        Gestern <em>war</em> ich krank.
                      </p>
                      <p className="adv-order-ar">أمس كنت مريضًا.</p>
                      <p className="adv-order-hint">
                        الظرف أولًا، والفعل المصرّف ثانيًا.
                      </p>
                    </div>
                  </div>
                  <div className="adv-order-row">
                    <span className="adv-order-tag">Mittelfeld</span>
                    <div className="adv-order-body">
                      <p className="adv-order-de" dir="ltr" lang="de">
                        Ich <em>war</em> gestern krank.
                      </p>
                      <p className="adv-order-ar">كنت مريضًا أمس.</p>
                      <p className="adv-order-hint">
                        الترتيب الحيادي، من غير تركيز خاص.
                      </p>
                    </div>
                  </div>
                  <div className="adv-order-row is-focus">
                    <span className="adv-order-tag">Fokus</span>
                    <div className="adv-order-body">
                      <p className="adv-order-de" dir="ltr" lang="de">
                        Ich war krank – <em>gestern</em>.
                      </p>
                      <p className="adv-order-ar">كنت مريضًا... أمس.</p>
                      <p className="adv-order-hint">
                        في النهاية، بفاصل ونبرة: التركيز على «أمس».
                      </p>
                    </div>
                  </div>
                </div>

                <p className="adv-order-note">
                  الميل الشائع: الزمان قبل السبب قبل الطريقة قبل المكان
                  (TeKaMoLo). لكنه ميل يخدم ما تبرزه، لا قاعدة جامدة. غيّر
                  الموقع، يتغير المحور.
                </p>
              </section>

              <section
                className="adv-boundary"
                aria-labelledby="adv-boundary-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Grenzfall
                </span>
                <h2 className="adv-boundary-title" id="adv-boundary-title">
                  ظرف أم صفة؟
                </h2>
                <p className="adv-lede">
                  الألمانية لا تضيف -ly. الصفة نفسها تعمل ظرفًا بلا تصريف، لكنها
                  تتصرف إذا وصفت اسمًا.
                </p>

                <div className="adv-boundary-rows">
                  <div className="adv-boundary-row">
                    <span className="adv-boundary-tag is-adverb">ظرف</span>
                    <div>
                      <p className="adv-boundary-de" dir="ltr" lang="de">
                        Sie fährt <em>schnell</em>.
                      </p>
                      <p className="adv-boundary-ar">هي تقود بسرعة.</p>
                      <p className="adv-boundary-hint">
                        تعدّل الفعل، ولا تتصرف.
                      </p>
                    </div>
                  </div>
                  <div className="adv-boundary-row">
                    <span className="adv-boundary-tag is-adj">صفة</span>
                    <div>
                      <p className="adv-boundary-de" dir="ltr" lang="de">
                        die <em>schnelle</em> Fahrt
                      </p>
                      <p className="adv-boundary-ar">الرحلة السريعة.</p>
                      <p className="adv-boundary-hint">
                        تتصرف قبل الاسم وتصفه.
                      </p>
                    </div>
                  </div>
                  <div className="adv-boundary-row">
                    <span className="adv-boundary-tag is-pred">خبر</span>
                    <div>
                      <p className="adv-boundary-de" dir="ltr" lang="de">
                        Die Fahrt ist <em>schnell</em>.
                      </p>
                      <p className="adv-boundary-ar">الرحلة سريعة.</p>
                      <p className="adv-boundary-hint">
                        خبر يبقى بلا تصريف.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="adv-boundary-note">
                  gern وhier وdeshalb ظروف أصلية لا تصلح للوصف الاسمي، أما
                  schnell فصفة تعمل ظرفًا. الاختبار: هل يمكن أن تسبق اسمًا
                  وتتصرف؟
                </p>
              </section>

              <div className="section-head adv-map-head">
                <span className="eyebrow">Function map</span>
                <h2 className="section-title">تسع عائلات</h2>
                <p className="section-sub">
                  الظروف مرتّبة بحسب وظيفتها، لا بحسب ترجمتها العربية. اضغط أي
                  ظرف لترى موقعه ونطاقه وفروقه.
                </p>
              </div>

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

              <section
                className="adv-grad-teaser"
                aria-labelledby="adv-grad-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Steigerung
                </span>
                <h2 id="adv-grad-title">ليست كل الظروف تُقارن</h2>
                <p className="adv-side-lede">
                  gern وoft وbald لها صيغ خاصة. immer وnie وsehr مطلقة، فلا
                  تُدرّج.
                </p>
                <div className="adv-grad-teaser-grid">
                  {GRADATION_TEASER.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpen(item.id)}
                    >
                      <span className="adv-grad-chain" dir="ltr" lang="de">
                        <b>{item.positive}</b>
                        <i aria-hidden="true">→</i>
                        <b>{item.comparative}</b>
                        <i aria-hidden="true">→</i>
                        <b>{item.superlative}</b>
                      </span>
                      <span className="adv-grad-open">التفصيل ←</span>
                    </button>
                  ))}
                </div>
                <p className="adv-side-note">
                  الصيغة الألمانية لا تعني بالضرورة مقارنة المعنى نفسه: eher
                  تعني «في وقت أبكر» أو «بالأحرى»، وam ehesten قد تعني «الأرجح»
                  أو «الأقرب زمنيًا» بحسب السياق.
                </p>
              </section>

              <section
                className="adv-side-card"
                aria-labelledby="adv-pron-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Pronominaladverbien
                </span>
                <h2 id="adv-pron-title">شيء أم شخص؟</h2>
                <p className="adv-side-lede">
                  da(r)- وwo(r)- تشير إلى شيء أو معنى أو جملة، لا إلى شخص.
                  الشخص يأخذ ضميرًا شخصيًا مع حرف الجر.
                </p>
                <div className="adv-pron-table">
                  <div className="adv-pron-head">
                    <span>لشيء أو معنى</span>
                    <span>لشخص</span>
                  </div>
                  {PRONOMINAL_TEASER.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="adv-pron-row"
                      onClick={() => onOpen(item.id)}
                    >
                      <bdi dir="ltr" lang="de">
                        {item.thing}
                      </bdi>
                      <bdi dir="ltr" lang="de">
                        {item.person}
                      </bdi>
                    </button>
                  ))}
                </div>
                <p className="adv-side-note">
                  هذا ميل قوي لا قاعدة مطلقة: مع مرجع مذكر واضح قد يظهر الضمير
                  الشخصي (auf ihn) بدل darauf، خاصة في الكلام.
                </p>
              </section>

              <section
                className="adv-side-card"
                aria-labelledby="adv-particle-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Adverb oder Partikel?
                </span>
                <h2 id="adv-particle-title">ظرف أم جسيم؟</h2>
                <p className="adv-side-lede">
                  الكلمة نفسها قد تكون ظرفًا في جملة وجسيمًا في أخرى. الوظيفة
                  هي التي تحدد، لا الشكل.
                </p>
                <div className="adv-particle-list">
                  {PARTICLES.map((item) => (
                    <div className="adv-particle-row" key={item.word}>
                      <bdi
                        className="adv-particle-word"
                        dir="ltr"
                        lang="de"
                      >
                        {item.word}
                      </bdi>
                      <div className="adv-particle-cell">
                        <span>ظرف</span>
                        <p>{item.adverb}</p>
                      </div>
                      <div className="adv-particle-cell is-particle">
                        <span>جسيم</span>
                        <p>{item.particle}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="adv-side-note">
                  الجسيم لا يجيب عن سؤال، ولا يشغل Vorfeld، وغالبًا يمكن حذفه
                  دون تغيير الحقيقة. الظرف يحمل معنى ويجيب عن سؤال.
                </p>
              </section>

              <section
                className="adv-side-card"
                aria-labelledby="adv-link-title"
              >
                <span className="adv-eyebrow" lang="de">
                  Textverknüpfung
                </span>
                <h2 id="adv-link-title">ظروف تربط النص</h2>
                <p className="adv-side-lede">
                  هذه الظروف تعلن علاقة الجملة بما قبلها: نتيجة، تنازل، إضافة،
                  أو تقييد.
                </p>
                <div className="adv-link-grid">
                  {LINKS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpen(item.id)}
                    >
                      <bdi dir="ltr" lang="de">
                        {item.word}
                      </bdi>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                <p className="adv-side-note">
                  كلها ظروف تشغل Vorfeld فيأتي الفعل بعدها. ليست حروف عطف مثل
                  und/aber، ولا أدوات ربط تابعة مثل weil/obwohl.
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

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(ADVERBS.length)} ظرفًا · {num(TOTAL_SENSES)} معنى ·{' '}
              {num(TOTAL_EXAMPLES)} مثالًا
            </p>
            <p className="footer-note">
              {num(TOTAL_STRUCTURES)} تركيبًا · {num(TOTAL_GRADATIONS)} سلاسل
              مقارنة.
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

      <TabBar current="adverbs" savedCount={savedCount} />

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
