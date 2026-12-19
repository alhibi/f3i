import type { CSSProperties, ReactNode } from 'react'
import type {
  TopicTermRef,
  WorldTopic,
  WorldTopicCategory,
  WorldTopicType,
} from '../lib/worldTypes'
import { num } from '../lib/text'
import { PronunciationKey } from './PronunciationKey'
import { TopicGlyph } from './TopicGlyph'
import { TopicRow } from './TopicRow'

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
    أحمر، {bdi('das')} أخضر. والجمع في حالة الرفع يأخذ دائمًا {bdi('die')}، وفي
    الجر {bdi('den')} مع نون الجمع حيث تلزم.
  </>,
  <>
    «الجمع: …» يعرض صيغة الجمع حين تختلف عن المفرد؛ وما لا جمع شائع له أو يتساوى
    مفرده وجمعه لا يُذكر له جمع. و«المصطلح العلمي» منفصل عن الاسم الشائع ويظهر في
    سطر المفردة حيث يلزم، مثل {bdi('Agaricus bisporus')} للفطر الزراعي.
  </>,
  <>
    الجيم في {bdi('Ingenieur')} و{bdi('Regisseur')} تقارب صوت [ʒ] الفرنسي
    (جيم معطّشة) لا dsch الألمانية؛ والصوت الغليظ في بعض الكلمات مثل{' '}
    {bdi('Bach')} يُكتب خ: {bdi('بَاخ')}.
  </>,
  <>
    الرسم تقريبي: الحركة الممدودة تُكتب بحرف مد (ا، و، ي)، وقد تُكتب الحركة
    القصيرة بالحرف نفسه في بعض الأسماء؛ والهمزة في وسط الاسم تبدأ مقطعًا جديدًا
    بعد مدّ. النطق تقريبي؛ واضغط زر السماعة لسماع الاسم بالألمانية إن توفر صوت
    ألماني في جهازك.
  </>,
]

type SpeakProps = {
  canSpeak: boolean
  speakingKey: string | null
  onSpeak: (ref: TopicTermRef) => void
}

type ExplorerProps = SpeakProps & {
  topic: WorldTopic
  /** The selected category chip, or null for the whole section. */
  categoryId: string | null
  keyOpen: boolean
  onToggleKey: () => void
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

function categoryEntryCount(category: WorldTopicCategory): number {
  return category.types.reduce((sum, type) => sum + type.entries.length, 0)
}

function TopicCover({ topic }: { topic: WorldTopic }) {
  const number = topic.order + 3

  return (
    <section
      className={`topic-cover topic-pattern--${topic.id}`}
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

type TypeBlockProps = SpeakProps & {
  topic: WorldTopic
  category: WorldTopicCategory
  type: WorldTopicType
  /** h4 under an overview group h3; h3 under the filtered category h2. */
  headingLevel: 3 | 4
}

/** One type inside a category: its heading, one-line intro and all its rows. */
function TopicTypeBlock({
  topic,
  category,
  type,
  headingLevel,
  canSpeak,
  speakingKey,
  onSpeak,
}: TypeBlockProps) {
  const headingId = `topic-${category.id}-${type.id}`
  const Heading = headingLevel === 3 ? 'h3' : 'h4'

  return (
    <section className="topic-type-block" aria-labelledby={headingId}>
      <header className="topic-type-head">
        <Heading id={headingId} className="topic-type-title">
          <span className="topic-type-name">{type.name}</span>
          <span className="topic-type-de" lang="de" dir="ltr">
            {type.german}
          </span>
        </Heading>
        <span className="topic-type-count">{termCount(type.entries.length)}</span>
      </header>
      <p className="topic-type-intro">{type.intro}</p>
      <ol className="topic-list">
        {type.entries.map((entry) => {
          const key = `topic:${topic.id}/${category.id}/${type.id}/${entry.de}`
          const ref: TopicTermRef = { entry, section: topic, category, type }
          return (
            <TopicRow
              key={key}
              termRef={ref}
              speaking={speakingKey === key}
              canSpeak={canSpeak}
              onSpeak={onSpeak}
            />
          )
        })}
      </ol>
    </section>
  )
}

function TopicTypeBlocks({
  topic,
  category,
  headingLevel = 4,
  canSpeak,
  speakingKey,
  onSpeak,
}: SpeakProps & {
  topic: WorldTopic
  category: WorldTopicCategory
  headingLevel?: 3 | 4
}) {
  return (
    <div className="topic-type-blocks">
      {category.types.map((type) => (
        <TopicTypeBlock
          key={type.id}
          topic={topic}
          category={category}
          type={type}
          headingLevel={headingLevel}
          canSpeak={canSpeak}
          speakingKey={speakingKey}
          onSpeak={onSpeak}
        />
      ))}
    </div>
  )
}

type GroupProps = SpeakProps & {
  topic: WorldTopic
  category: WorldTopicCategory
  index: number
}

/** One category group on the section page, like a continent or plant group. */
function TopicGroup({
  topic,
  category,
  index,
  canSpeak,
  speakingKey,
  onSpeak,
}: GroupProps) {
  const headingId = `topic-group-${category.id}`

  return (
    <section className="topic-group" aria-labelledby={headingId}>
      <header className="topic-group-head">
        <div className="topic-group-top">
          <span className="topic-group-plate">
            فئة {arabicTwoDigit(index + 1)}
          </span>
          <span className="topic-group-count">
            {termCount(categoryEntryCount(category))} ·{' '}
            {typeCount(category.types.length)}
          </span>
        </div>
        <h3 id={headingId}>
          {category.name}
          <span className="topic-group-de" lang="de" dir="ltr">
            {category.german}
          </span>
        </h3>
        <p className="topic-group-blurb">{category.blurb}</p>
      </header>
      <TopicTypeBlocks
        topic={topic}
        category={category}
        canSpeak={canSpeak}
        speakingKey={speakingKey}
        onSpeak={onSpeak}
      />
    </section>
  )
}

/**
 * The exploratory sections, arranged like the atlas, herbarium and bestiary:
 * a section page opens with its cover, the pronunciation key and every
 * category group with its types and term rows on one scroll. A category chip
 * narrows the page to that group alone. The section → category → type → term
 * hierarchy stays visible in the headings without hiding anything behind taps.
 */
export function TopicExplorer({
  topic,
  categoryId,
  keyOpen,
  onToggleKey,
  canSpeak,
  speakingKey,
  onSpeak,
}: ExplorerProps) {
  const categoryIndex = categoryId
    ? topic.categories.findIndex((category) => category.id === categoryId)
    : -1
  const category = categoryIndex >= 0 ? topic.categories[categoryIndex] : null
  const style = themeStyle(topic)

  if (category) {
    const entries = categoryEntryCount(category)
    return (
      <div className="topic-overview" style={style}>
        <div className="section-head results-head">
          <span className="eyebrow">فئة {arabicTwoDigit(categoryIndex + 1)}</span>
          <h2 className="section-title">{category.name}</h2>
          <p className="section-sub">
            {termCount(entries)} · {category.blurb}
          </p>
        </div>
        <TopicTypeBlocks
          topic={topic}
          category={category}
          headingLevel={3}
          canSpeak={canSpeak}
          speakingKey={speakingKey}
          onSpeak={onSpeak}
        />
        <p className="atlas-colophon">
          {termCount(entries)} في «{category.name}». النطق تقريبي بالحروف العربية،
          وزر السماعة ينطق الاسم بالألمانية.
        </p>
      </div>
    )
  }

  return (
    <div className="topic-overview" style={style}>
      <TopicCover topic={topic} />

      <PronunciationKey open={keyOpen} onToggle={onToggleKey} notes={TOPIC_KEY_NOTES} />

      <div className="topic-groups">
        {topic.categories.map((item, index) => (
          <TopicGroup
            key={item.id}
            topic={topic}
            category={item}
            index={index}
            canSpeak={canSpeak}
            speakingKey={speakingKey}
            onSpeak={onSpeak}
          />
        ))}
      </div>

      <p className="atlas-colophon">
        {termCount(topic.entryCount)} في {categoryCount(topic.categoryCount)} و
        {typeCount(topic.typeCount)} داخل «{topic.name}»، مرتّبة تحت أنواعها.
        <br />
        النطق تقريبي ومكتوب بالحروف العربية؛ وزر السماعة ينطق الاسم بالألمانية إن
        توفر صوت ألماني في جهازك.
      </p>
    </div>
  )
}
