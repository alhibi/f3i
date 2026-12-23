import {
  ENCYCLOPEDIA_ENTRY_CARDS,
  ENCYCLOPEDIA_SCENARIO_CARDS,
} from '../data/encyclopediaIndex.generated'
import {
  ENCYCLOPEDIA_ENTRY_SEARCH_BODIES,
  ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES,
} from '../data/encyclopediaSearchIndex.generated'
import type {
  EncyclopediaEntryCard,
  EncyclopediaScenarioCard,
  EncyclopediaType,
} from './encyclopediaTypes'
import { createSearchIndex } from './search'

export type EntryFilter = 'all' | EncyclopediaType

const GERMAN_ARTICLE =
  /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+/i

function withoutArticle(headword: string): string {
  return headword.replace(GERMAN_ARTICLE, '')
}

// Card fields and the prebuilt search field arrays stay aligned by index. The
// field arrays are generated from the full entries, so the search sees every
// example, dialogue line, variant, note and Arabic meaning without loading
// the full detail bundles into the listing screen, while keeping the exact
// per-field scoring the index had before the split.
const ENTRY_INDEX = createSearchIndex(
  ENCYCLOPEDIA_ENTRY_CARDS.map((entry, index) => ({
    value: entry,
    // The Arabic gloss is a primary meaning, not a body hit: a query such as
    // الموعد must reach the entry it translates, not a short abbreviation.
    head: [
      entry.de,
      withoutArticle(entry.de),
      entry.ar,
      entry.ar.split(/[؛;،,]/)[0] ?? entry.ar,
    ],
    body: ENCYCLOPEDIA_ENTRY_SEARCH_BODIES[index] ?? [],
  })),
)

const SCENARIO_INDEX = createSearchIndex(
  ENCYCLOPEDIA_SCENARIO_CARDS.map((scenario, index) => ({
    value: scenario,
    head: [scenario.title, scenario.titleDe],
    body: ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES[index] ?? [],
  })),
)

/**
 * Ranked search: an exact headword, then a headword prefix, then the Arabic
 * meaning, then anything in the body. The filter limits the pool by type
 * without changing the relevance order inside it.
 */
export function searchEntries(
  query: string,
  filter: EntryFilter = 'all',
): EncyclopediaEntryCard[] {
  const results = ENTRY_INDEX.search(query)
  return filter === 'all'
    ? results
    : results.filter((entry) => entry.type === filter)
}

export function searchScenarios(query: string): EncyclopediaScenarioCard[] {
  return SCENARIO_INDEX.search(query)
}
