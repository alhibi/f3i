import { WORLD_COUNTRIES } from '../data/worldCountries'
import { WORLD_PLANTS } from '../data/worldPlants'
import { WORLD_ANIMALS } from '../data/worldAnimals'
import { ALL_TOPIC_REFS, topicWithArticle } from '../data/worldTopics'
import { createSearchIndex, type SearchIndex, type SearchSource } from './search'
import {
  animalSearchSource,
  countrySearchSource,
  plantSearchSource,
} from './world'
import { TOPIC_ORDER } from './worldTopicThemes'
import type {
  TopicSectionId,
  TopicTermRef,
  WorldAnimal,
  WorldCountry,
  WorldPlant,
} from './worldTypes'

/**
 * One search hit across the whole World tab: an atlas country, a plant, an
 * animal or a topic entry with the path that leads to it.
 */
export type WorldSearchHit =
  | { kind: 'country'; key: string; country: WorldCountry }
  | { kind: 'plant'; key: string; plant: WorldPlant }
  | { kind: 'animal'; key: string; animal: WorldAnimal }
  | { kind: 'topic'; key: string; ref: TopicTermRef }

/**
 * Arabic names written with the article (القمر) must still be found by the
 * bare noun (قمر) as an exact headword, not only as an inner substring.
 */
function arabicBare(ar: string): string {
  return ar.startsWith('ال') && ar.length > 3 ? ar.slice(2) : ar
}

/**
 * The headwords and body text of one topic entry. Shared by the per-section
 * indexes and the combined world index so both always score the same fields.
 */
export function topicSearchFields(ref: TopicTermRef): {
  head: string[]
  body: string[]
} {
  const { entry, section, category, type } = ref
  return {
    head: [
      entry.de,
      topicWithArticle(entry),
      entry.ar,
      arabicBare(entry.ar),
      entry.say,
      ...(entry.plural ? [entry.plural] : []),
      ...(entry.scientific ? [entry.scientific] : []),
    ],
    body: [
      entry.note ?? '',
      entry.kind,
      section.name,
      section.german,
      category.name,
      category.german,
      type.name,
      type.german,
    ],
  }
}

/** The index of the seventeen topic sections, one per section. */
export function createTopicSearchIndex(
  refs: TopicTermRef[] = ALL_TOPIC_REFS,
): SearchIndex<TopicTermRef> {
  return createSearchIndex(
    refs.map((ref) => ({ value: ref, ...topicSearchFields(ref) })),
  )
}

/** A scoped search index for every topic section. */
export const TOPIC_SEARCHES = Object.fromEntries(
  TOPIC_ORDER.map((id) => [
    id,
    createTopicSearchIndex(ALL_TOPIC_REFS.filter((ref) => ref.section.id === id)),
  ]),
) as Record<TopicSectionId, SearchIndex<TopicTermRef>>

/**
 * The combined index reuses the exact source fields of the three original
 * chapters. Topics come first so a legitimate Arabic homonym shared with a
 * plant (أرز: Reis «طعام» / Zeder «شجر») opens the everyday topic word first.
 */
const ALL_WORLD_SOURCES: SearchSource<WorldSearchHit>[] = [
  ...ALL_TOPIC_REFS.map((ref) => {
    const fields = topicSearchFields(ref)
    return {
      ...fields,
      value: {
        kind: 'topic',
        key: `topic:${ref.section.id}:${ref.entry.de}`,
        ref,
      } as WorldSearchHit,
    }
  }),
  ...WORLD_COUNTRIES.map((country) => {
    const fields = countrySearchSource(country)
    return {
      ...fields,
      value: {
        kind: 'country',
        key: `country:${country.de}`,
        country,
      } as WorldSearchHit,
    }
  }),
  ...WORLD_PLANTS.map((plant) => {
    const fields = plantSearchSource(plant)
    return {
      ...fields,
      value: { kind: 'plant', key: `plant:${plant.de}`, plant } as WorldSearchHit,
    }
  }),
  ...WORLD_ANIMALS.map((animal) => {
    const fields = animalSearchSource(animal)
    return {
      ...fields,
      value: {
        kind: 'animal',
        key: `animal:${animal.de}`,
        animal,
      } as WorldSearchHit,
    }
  }),
]

/** One combined index across all twenty World sections. */
export const ALL_WORLD_SEARCH = createSearchIndex<WorldSearchHit>(ALL_WORLD_SOURCES)
