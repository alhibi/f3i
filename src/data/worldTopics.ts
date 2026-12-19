import { TOPIC_ORDER, TOPIC_THEMES } from '../lib/worldTopicThemes'
import type {
  TopicSectionId,
  TopicTermRef,
  WorldTopic,
  WorldTopicData,
  WorldTopicEntry,
} from '../lib/worldTypes'
import { geographyTopic } from './topics/geography'
import { weatherTopic } from './topics/weather'
import { mineralsTopic } from './topics/minerals'
import { fungiMicrobesTopic } from './topics/fungiMicrobes'
import { spaceTopic } from './topics/space'
import { bodyTopic } from './topics/body'
import { foodTopic } from './topics/food'
import { homeTopic } from './topics/home'
import { clothingTopic } from './topics/clothing'
import { professionsTopic } from './topics/professions'
import { transportTopic } from './topics/transport'
import { musicArtsTopic } from './topics/musicArts'
import { scienceTechTopic } from './topics/scienceTech'
import { sportsTopic } from './topics/sports'
import { architectureTopic } from './topics/architecture'
import { emotionsTopic } from './topics/emotions'
import { timeMeasureTopic } from './topics/timeMeasure'

/**
 * The seventeen exploratory encyclopedia sections. Add a section by
 * appending its data file here, adding its id to TOPIC_ORDER and
 * TOPIC_THEMES, and giving it a glyph in TopicGlyph. Nothing else in the
 * explorer needs to change.
 */
const TOPIC_DATA: Record<TopicSectionId, WorldTopicData> = {
  geography: geographyTopic,
  weather: weatherTopic,
  minerals: mineralsTopic,
  fungiMicrobes: fungiMicrobesTopic,
  space: spaceTopic,
  body: bodyTopic,
  food: foodTopic,
  home: homeTopic,
  clothing: clothingTopic,
  professions: professionsTopic,
  transport: transportTopic,
  musicArts: musicArtsTopic,
  scienceTech: scienceTechTopic,
  sports: sportsTopic,
  architecture: architectureTopic,
  emotions: emotionsTopic,
  timeMeasure: timeMeasureTopic,
}

function resolveTopic(id: TopicSectionId, order: number): WorldTopic {
  const data = TOPIC_DATA[id]
  const categories = data.categories
  const types = categories.flatMap((category) => category.types)
  return {
    ...data,
    order,
    theme: TOPIC_THEMES[id],
    categoryCount: categories.length,
    typeCount: types.length,
    entryCount: types.reduce((sum, type) => sum + type.entries.length, 0),
  }
}

/** All seventeen topics in the requested exploration order. */
export const WORLD_TOPICS: WorldTopic[] = TOPIC_ORDER.map((id, index) =>
  resolveTopic(id, index + 1),
)

export const WORLD_TOPIC_MAP = Object.fromEntries(
  WORLD_TOPICS.map((topic) => [topic.id, topic]),
) as Record<TopicSectionId, WorldTopic>

export const TOPIC_ENTRY_COUNT = WORLD_TOPICS.reduce(
  (sum, topic) => sum + topic.entryCount,
  0,
)
export const TOPIC_CATEGORY_COUNT = WORLD_TOPICS.reduce(
  (sum, topic) => sum + topic.categoryCount,
  0,
)
export const TOPIC_TYPE_COUNT = WORLD_TOPICS.reduce(
  (sum, topic) => sum + topic.typeCount,
  0,
)

/** The form after the article: the entry itself or its inflected articleForm. */
export function topicArticleForm(entry: WorldTopicEntry): string {
  return entry.articleForm ?? entry.de
}

/** The German written form with its article, e.g. der Berg, das Schwarze Loch. */
export function topicWithArticle(entry: WorldTopicEntry): string {
  return `${entry.article} ${topicArticleForm(entry)}`
}

/** The text sent to the German voice, e.g. der Berg. */
export function spokenTopicEntry(entry: WorldTopicEntry): string {
  return topicWithArticle(entry)
}

/** Every topic entry with the section, category and type that lead to it. */
export const ALL_TOPIC_REFS: TopicTermRef[] = WORLD_TOPICS.flatMap((section) =>
  section.categories.flatMap((category) =>
    category.types.flatMap((type) =>
      type.entries.map((entry) => ({ entry, section, category, type })),
    ),
  ),
)
