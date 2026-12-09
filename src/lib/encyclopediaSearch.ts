import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
} from '../data/encyclopedia'
import { DOMAIN_META, REGISTER_META, TYPE_META } from './encyclopedia'
import type {
  EncyclopediaEntry,
  EncyclopediaScenario,
  EncyclopediaType,
} from './encyclopediaTypes'
import { createSearchIndex } from './search'

export type EntryFilter = 'all' | EncyclopediaType

const GERMAN_ARTICLE =
  /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+/i

function withoutArticle(headword: string): string {
  return headword.replace(GERMAN_ARTICLE, '')
}

function entryBody(entry: EncyclopediaEntry): string[] {
  const type = TYPE_META[entry.type]
  const register = REGISTER_META[entry.register]
  const domains = entry.domains.flatMap((domain) => {
    const meta = DOMAIN_META[domain]
    return [meta.title, meta.short, meta.de]
  })
  const tags = [
    ...entry.tags,
    ...entry.situations,
    ...domains,
    type.title,
    type.short,
    type.de,
    register.title,
    register.short,
    register.de,
  ]

  return [
    entry.ar,
    entry.literal ?? '',
    entry.function,
    entry.tone,
    entry.grammar,
    entry.fixed,
    ...tags,
    ...entry.variants.flatMap((variant) => [variant.form, variant.note]),
    ...entry.examples.flatMap((example) => [example.de, example.ar]),
    ...entry.dialogue.flatMap((line) => [line.de, line.ar]),
    ...(entry.contrasts ?? []).flatMap((item) => [item.other, item.diff]),
    ...(entry.mistake
      ? [entry.mistake.wrong, entry.mistake.right, entry.mistake.why]
      : []),
    entry.regional ?? '',
    entry.time ?? '',
    entry.note ?? '',
  ]
}

const ENTRY_INDEX = createSearchIndex(
  ENCYCLOPEDIA_ENTRIES.map((entry) => ({
    value: entry,
    // The Arabic gloss is a primary meaning, not a body hit: a query such as
    // الموعد must reach the entry it translates, not a short abbreviation.
    head: [
      entry.de,
      withoutArticle(entry.de),
      entry.ar,
      entry.ar.split(/[؛;،,]/)[0] ?? entry.ar,
    ],
    body: entryBody(entry),
  })),
)

function scenarioBody(scenario: EncyclopediaScenario): string[] {
  const domain = DOMAIN_META[scenario.domain]
  return [
    scenario.title,
    scenario.titleDe,
    scenario.goal,
    scenario.situation,
    scenario.register,
    domain.title,
    domain.short,
    domain.de,
    ...scenario.lines.flatMap((line) => [line.de, line.ar, line.note ?? '']),
    ...scenario.keyPhrases.flatMap((phrase) => [
      phrase.de,
      phrase.ar,
      phrase.note ?? '',
    ]),
    ...scenario.after,
  ]
}

const SCENARIO_INDEX = createSearchIndex(
  ENCYCLOPEDIA_SCENARIOS.map((scenario) => ({
    value: scenario,
    head: [scenario.title, scenario.titleDe],
    body: scenarioBody(scenario),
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
): EncyclopediaEntry[] {
  const results = ENTRY_INDEX.search(query)
  return filter === 'all'
    ? results
    : results.filter((entry) => entry.type === filter)
}

export function searchScenarios(query: string): EncyclopediaScenario[] {
  return SCENARIO_INDEX.search(query)
}
