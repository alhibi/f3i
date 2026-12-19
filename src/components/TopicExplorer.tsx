import type { CSSProperties, ReactNode } from 'react'
import type { TopicTermRef, WorldTopic } from '../lib/worldTypes'
import { num } from '../lib/text'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'
import { PronunciationKey } from './PronunciationKey'
import { TopicGlyph } from './TopicGlyph'
import { TopicTermCard } from './TopicTermCard'

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

function arabicTwoDigit(value: number): string {
  return String(value)
    .padStart(2, '0')
    .replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)])
}

function termCount(count: number): string {
  if (count === 1) return 'مفردة واحدة'
  if (count === 2) return 'مفردتان'
  if (count <= 10) return `${num(count)} مفردات`
  return `${num(count)} مفردة`
}

function typeCount(count: number): string {
  if (count === 1) return 'نوع واحد'
  if (count === 2) return 'نوعان'
  if (count <= 10) return `${num(count)} أنواع`
  return `${num(count)} نوعًا`
}

function categoryCount(count: number): string {
  if (count === 1) return 'فئة واحدة'
  if (count === 2) return 'فئتان'
  if (count <= 10) return `${num(count)} فئات`
  return `${num(count)} فئة`
}

function bdi(text: string): ReactNode {
  return (
    <bdi lang="de" dir="ltr">
      {text}
    </bdi>
  )
}

const TOPIC_KEY_NOTES: ReactNode[] = [
  <>
    كل مفردات الموسوعة أسماء ألمانية تحمل أداة تعريف ({bdi('der')} / {bdi('die')} /{' '}
    {bdi('das')})، ولونها يتبع عرف تعلّم الألمانية: {bdi('der')} أزرق، {bdi('die')}{' '}
    أحمر، {bdi('das')} أخضر. والجمع في الألمانية يأخذ دائمًا {bdi('die')}.
  </>,
  <>
    «الجمع: …» يعرض صيغة الجمع حين تختلف عن المفرد؛ وما لا جمع شائع له أو يتساوى
    مفرده وجمعه لا يُذكر له جمع. و«المصطلح العلمي» منفصل عن الاسم الشائع ويظهر في
    تفاصيل المفردة حيث يلزم، مثل {bdi('Agaricus bisporus')} للفطر الزراعي.
  </>,
  <>
    الجيم في {bdi('Ingenieur')} و{bdi('Regisseur')} تقارب صوت [ʒ] الفرنسي
    (جيم معطّشة) لا dsch الألمانية؛ والصوت الغليظ في بعض الكلمات مثل{' '}
    {bdi('Bach')} يُكتب خ: {bdi('بَاخ')}.
  </>,
  <>
    الحركات القصيرة تُقرأ كما هي، وحروف المد (ا، و، ي) تطيل الحركة قبلها، والهمزة
    في وسط الاسم تبدأ مقطعًا جديدًا بعد مدّ. النطق تقريبي؛ واضغط زر السماعة لسماع
    الاسم بالألمانية إن توفر صوت ألماني في جهازك.
  </>,
]

type Props = {
  topic: WorldTopic
  categoryId: string | null
  typeId: string | null
  onNavigate: (next: { categoryId: string | null; typeId: string | null }) => void
  keyOpen: boolean
  onToggleKey: () => void
  canSpeak: boolean
  speakingKey: string | null
  onSpeak: (ref: TopicTermRef) => void
}

function themeStyle(topic: WorldTopic): CSSProperties {
  const { theme } = topic
  return {
    '--t-accent': theme.accent,
    '--t-deep': theme.deep,
    '--t-ink': theme.ink,
    '--t-cream': theme.cream,
    '--t-soft': theme.soft,
  } as CSSProperties
}

function TopicCover({ topic }: { topic: WorldTopic }) {
  const number = topic.order + 3

  return (
    <section
      className={`topic-cover topic-pattern--${topic.id}`}
      style={themeStyle(topic)}
      aria-labelledby="topic-title"
    >
      <span className="topic-cover-glyph" aria-hidden="true">
        <TopicGlyph id={topic.id} size={152} />
      </span>
      <span className="topic-cover-eyebrow">
        القسم {arabicTwoDigit(number)} · موسوعة العالم
      </span>
      <h2 id="topic-title" className="section-title topic-cover-title">
        {topic.name}
      </h2>
      <span className="topic-cover-de" lang="de" dir="ltr">
        {topic.german}
      </span>
      <p className="topic-cover-lede">{topic.lede}</p>
      <ul className="topic-cover-facts">
        <li>
          <b>{num(topic.entryCount)}</b>
          <span>مفردة</span>
        </li>
        <li>
          <b>{num(topic.categoryCount)}</b>
          <span>فئات</span>
        </li>
        <li>
          <b>{num(topic.typeCount)}</b>
          <span>أنواع</span>
        </li>
      </ul>
    </section>
  )
}

/**
 * The progressive explorer of one topic section: section overview →
 * category → type → term cards with expandable details. The original three
 * chapters keep their own screens untouched.
 */
export function TopicExplorer({
  topic,
  categoryId,
  typeId,
  onNavigate,
  keyOpen,
  onToggleKey,
  canSpeak,
  speakingKey,
  onSpeak,
}: Props) {
  const category = topic.categories.find((item) => item.id === categoryId) ?? null
  const type = category?.types.find((item) => item.id === typeId) ?? null
  const sectionNumber = topic.order + 3
  const style = themeStyle(topic)

  if (!category) {
    return (
      <div className="topic-overview" style={style}>
        <TopicCover topic={topic} />

        <PronunciationKey open={keyOpen} onToggle={onToggleKey} notes={TOPIC_KEY_NOTES} />

        <div className="topic-cats-head">
          <h3 className="eyebrow">فئات القسم</h3>
          <span className="topic-cats-count">
            {categoryCount(topic.categoryCount)} · {typeCount(topic.typeCount)} ·{' '}
            {termCount(topic.entryCount)}
          </span>
        </div>
        <ol className="topic-category-list">
          {topic.categories.map((item, index) => {
            const types = item.types
            const entries = types.reduce((sum, entryType) => sum + entryType.entries.length, 0)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="topic-category-card"
                  onClick={() => onNavigate({ categoryId: item.id, typeId: null })}
                >
                  <span className="topic-category-top">
                    <span className="topic-category-ord">
                      فئة {arabicTwoDigit(index + 1)}
                    </span>
                    <span className="topic-category-icon" aria-hidden="true">
                      <TopicGlyph id={topic.id} size={17} />
                    </span>
                  </span>
                  <span className="topic-category-name">{item.name}</span>
                  <span className="topic-category-de" lang="de" dir="ltr">
                    {item.german}
                  </span>
                  <span className="topic-category-blurb">{item.blurb}</span>
                  <span className="topic-category-meta">
                    {typeCount(types.length)} · {termCount(entries)}
                    <ChevronLeftIcon size={14} className="topic-card-arrow" />
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
        <p className="atlas-colophon">
          {termCount(topic.entryCount)} في {categoryCount(topic.categoryCount)} و
          {typeCount(topic.typeCount)} داخل «{topic.name}». اختر فئة لتظهر أنواعها، ثم
          افتح نوعًا لتقرأ مفرداته وتفاصيلها.
          <br />
          النطق تقريبي ومكتوب بالحروف العربية؛ وزر السماعة ينطق الاسم بالألمانية إن
          توفر صوت ألماني في جهازك.
        </p>
      </div>
    )
  }

  if (!type) {
    const categoryEntries = category.types.reduce(
      (sum, item) => sum + item.entries.length,
      0,
    )
    return (
      <div className="topic-view" style={style}>
        <nav className="topic-crumbs" aria-label="مسار التصفح">
          <button
            type="button"
            className="topic-crumb"
            onClick={() => onNavigate({ categoryId: null, typeId: null })}
          >
            القسم {arabicTwoDigit(sectionNumber)}
          </button>
          <span className="topic-crumb-sep" aria-hidden="true">
            ›
          </span>
          <span className="topic-crumb is-current" aria-current="page">
            {category.name}
          </span>
        </nav>
        <button
          type="button"
          className="topic-back"
          onClick={() => onNavigate({ categoryId: null, typeId: null })}
        >
          <ChevronRightIcon size={14} />
          العودة إلى {topic.name}
        </button>

        <header className="topic-view-head">
          <span className="eyebrow">
            القسم {arabicTwoDigit(sectionNumber)} · {topic.name}
          </span>
          <h2 className="section-title topic-view-title">{category.name}</h2>
          <span className="topic-view-de" lang="de" dir="ltr">
            {category.german}
          </span>
          <p className="section-sub">{category.blurb}</p>
          <p className="topic-view-meta">
            {typeCount(category.types.length)} · {termCount(categoryEntries)}
          </p>
        </header>

        <ol className="topic-type-list">
          {category.types.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                className="topic-type-card"
                onClick={() => onNavigate({ categoryId: category.id, typeId: item.id })}
              >
                <span className="topic-type-ord">نوع {arabicTwoDigit(index + 1)}</span>
                <span className="topic-type-copy">
                  <span className="topic-type-name">{item.name}</span>
                  <span className="topic-type-de" lang="de" dir="ltr">
                    {item.german}
                  </span>
                  <span className="topic-type-intro">{item.intro}</span>
                </span>
                <span className="topic-type-side">
                  <span className="topic-type-count">{termCount(item.entries.length)}</span>
                  <ChevronLeftIcon size={15} className="topic-card-arrow" />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div className="topic-view" style={style}>
      <nav className="topic-crumbs" aria-label="مسار التصفح">
        <button
          type="button"
          className="topic-crumb"
          onClick={() => onNavigate({ categoryId: null, typeId: null })}
        >
          القسم {arabicTwoDigit(sectionNumber)}
        </button>
        <span className="topic-crumb-sep" aria-hidden="true">
          ›
        </span>
        <button
          type="button"
          className="topic-crumb"
          onClick={() => onNavigate({ categoryId: category.id, typeId: null })}
        >
          {category.name}
        </button>
        <span className="topic-crumb-sep" aria-hidden="true">
          ›
        </span>
        <span className="topic-crumb is-current" aria-current="page">
          {type.name}
        </span>
      </nav>
      <button
        type="button"
        className="topic-back"
        onClick={() => onNavigate({ categoryId: category.id, typeId: null })}
      >
        <ChevronRightIcon size={14} />
        العودة إلى {category.name}
      </button>

      <header className="topic-view-head">
        <span className="eyebrow">
          {category.name} · {topic.name}
        </span>
        <h2 className="section-title topic-view-title">{type.name}</h2>
        <span className="topic-view-de" lang="de" dir="ltr">
          {type.german}
        </span>
        <p className="section-sub">{type.intro}</p>
        <p className="topic-view-meta">
          {termCount(type.entries.length)} · اضغط المفردة لعرض تفاصيلها
        </p>
      </header>

      <ol className="topic-term-list">
        {type.entries.map((entry) => {
          const ref: TopicTermRef = { entry, section: topic, category, type }
          const key = `topic:${topic.id}/${category.id}/${type.id}/${entry.de}`
          return (
            <TopicTermCard
              key={key}
              termRef={ref}
              speaking={speakingKey === key}
              canSpeak={canSpeak}
              onSpeak={onSpeak}
            />
          )
        })}
      </ol>

      <p className="atlas-colophon">
        {termCount(type.entries.length)} في «{type.name}» من {category.name}. النطق
        تقريبي بالحروف العربية، وزر السماعة ينطق الاسم بالألمانية.
      </p>
    </div>
  )
}
