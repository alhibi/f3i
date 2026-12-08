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
import { normalize, normalizeTranslit } from './text'

export type EntryFilter = 'all' | EncyclopediaType

type IndexedEntry = {
  entry: EncyclopediaEntry
  order: number
  headBase: string
  headTranslit: string
  bareBase: string
  bareTranslit: string
  meaningBase: string
  meaningFirst: string
  functionBase: string
  functionTranslit: string
  tagsBase: string
  tagsTranslit: string
  bodyBase: string
  bodyTranslit: string
}

type IndexedScenario = {
  scenario: EncyclopediaScenario
  order: number
  titleBase: string
  titleTranslit: string
  meaningBase: string
  bodyBase: string
  bodyTranslit: string
}

const GERMAN_ARTICLE =
  /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+/i

function withoutArticle(headword: string): string {
  return headword.replace(GERMAN_ARTICLE, '')
}

function makeEntryIndex(entry: EncyclopediaEntry, order: number): IndexedEntry {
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
  ].join(' ')
  const body = [
    entry.literal ?? '',
    entry.function,
    entry.tone,
    entry.grammar,
    entry.fixed,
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
  ].join(' ')
  const head = entry.de
  const bare = withoutArticle(head)
  const meaningFirst = entry.ar.split(/[؛;،,]/)[0] ?? entry.ar

  return {
    entry,
    order,
    headBase: normalize(head),
    headTranslit: normalizeTranslit(head),
    bareBase: normalize(bare),
    bareTranslit: normalizeTranslit(bare),
    meaningBase: normalize(entry.ar),
    meaningFirst: normalize(meaningFirst),
    functionBase: normalize(entry.function),
    functionTranslit: normalizeTranslit(entry.function),
    tagsBase: normalize(tags),
    tagsTranslit: normalizeTranslit(tags),
    bodyBase: normalize(body),
    bodyTranslit: normalizeTranslit(body),
  }
}

const ENTRY_INDEX = ENCYCLOPEDIA_ENTRIES.map(makeEntryIndex)

function makeScenarioIndex(
  scenario: EncyclopediaScenario,
  order: number,
): IndexedScenario {
  const title = `${scenario.title} ${scenario.titleDe}`
  const body = [
    scenario.goal,
    scenario.situation,
    scenario.register,
    DOMAIN_META[scenario.domain].title,
    DOMAIN_META[scenario.domain].short,
    DOMAIN_META[scenario.domain].de,
    ...scenario.lines.flatMap((line) => [line.de, line.ar, line.note ?? '']),
    ...scenario.keyPhrases.flatMap((phrase) => [
      phrase.de,
      phrase.ar,
      phrase.note ?? '',
    ]),
    ...scenario.after,
  ].join(' ')

  return {
    scenario,
    order,
    titleBase: normalize(title),
    titleTranslit: normalizeTranslit(title),
    meaningBase: normalize(scenario.situation),
    bodyBase: normalize(body),
    bodyTranslit: normalizeTranslit(body),
  }
}

const SCENARIO_INDEX = ENCYCLOPEDIA_SCENARIOS.map(makeScenarioIndex)

/**
 * Relevance, not just membership:
 *   1000 exact headword, 950 exact headword without its article, 900 exact
 *   Arabic meaning, 800 prefix, 650 headword substring, 500 Arabic meaning
 *   substring, 350 tags/domain/type/register, 200 examples and dialogue.
 *
 * The caller already limited the pool by type, so filtering never changes the
 * relevance order of the remaining entries.
 */
function entryScore(
  index: IndexedEntry,
  queryBase: string,
  queryTranslit: string,
): number {
  if (
    index.headBase === queryBase ||
    index.headTranslit === queryTranslit
  ) {
    return 1000
  }
  if (
    index.bareBase === queryBase ||
    index.bareTranslit === queryTranslit
  ) {
    return 950
  }
  if (index.meaningBase === queryBase || index.meaningFirst === queryBase) {
    return 900
  }
  if (
    index.headBase.startsWith(queryBase) ||
    index.headTranslit.startsWith(queryTranslit) ||
    index.bareBase.startsWith(queryBase) ||
    index.bareTranslit.startsWith(queryTranslit)
  ) {
    return 800
  }
  if (
    index.headBase.includes(queryBase) ||
    index.headTranslit.includes(queryTranslit)
  ) {
    return 650
  }
  if (index.meaningBase.startsWith(queryBase)) return 700
  if (index.meaningBase.includes(queryBase)) return 500
  if (
    index.functionBase.startsWith(queryBase) ||
    index.functionTranslit.startsWith(queryTranslit)
  ) {
    return 450
  }
  if (
    index.functionBase.includes(queryBase) ||
    index.functionTranslit.includes(queryTranslit)
  ) {
    return 400
  }
  if (
    index.tagsBase.includes(queryBase) ||
    index.tagsTranslit.includes(queryTranslit)
  ) {
    return 350
  }
  if (
    index.bodyBase.includes(queryBase) ||
    index.bodyTranslit.includes(queryTranslit)
  ) {
    return 200
  }
  return -1
}

function scenarioScore(
  index: IndexedScenario,
  queryBase: string,
  queryTranslit: string,
): number {
  if (
    index.titleBase === queryBase ||
    index.titleTranslit === queryTranslit
  ) {
    return 1000
  }
  if (
    index.titleBase.startsWith(queryBase) ||
    index.titleTranslit.startsWith(queryTranslit)
  ) {
    return 800
  }
  if (
    index.titleBase.includes(queryBase) ||
    index.titleTranslit.includes(queryTranslit)
  ) {
    return 650
  }
  if (index.meaningBase.includes(queryBase)) return 500
  if (
    index.bodyBase.includes(queryBase) ||
    index.bodyTranslit.includes(queryTranslit)
  ) {
    return 300
  }
  return -1
}

export function searchEntries(
  query: string,
  filter: EntryFilter = 'all',
): EncyclopediaEntry[] {
  const pool =
    filter === 'all'
      ? ENTRY_INDEX
      : ENTRY_INDEX.filter((index) => index.entry.type === filter)
  const trimmed = query.trim()
  if (!trimmed) return pool.map((index) => index.entry)

  const queryBase = normalize(trimmed)
  const queryTranslit = normalizeTranslit(trimmed)
  if (!queryBase && !queryTranslit) return pool.map((index) => index.entry)
  const hits: { index: IndexedEntry; score: number }[] = []
  for (const index of pool) {
    const score = entryScore(index, queryBase, queryTranslit)
    if (score >= 0) hits.push({ index, score })
  }
  hits.sort(
    (left, right) =>
      right.score - left.score ||
      left.index.headBase.length - right.index.headBase.length ||
      left.index.order - right.index.order,
  )
  return hits.map((hit) => hit.index.entry)
}

export function searchScenarios(query: string): EncyclopediaScenario[] {
  const trimmed = query.trim()
  if (!trimmed) return SCENARIO_INDEX.map((index) => index.scenario)

  const queryBase = normalize(trimmed)
  const queryTranslit = normalizeTranslit(trimmed)
  if (!queryBase && !queryTranslit) {
    return SCENARIO_INDEX.map((index) => index.scenario)
  }
  const hits: { index: IndexedScenario; score: number }[] = []
  for (const index of SCENARIO_INDEX) {
    const score = scenarioScore(index, queryBase, queryTranslit)
    if (score >= 0) hits.push({ index, score })
  }
  hits.sort(
    (left, right) =>
      right.score - left.score ||
      left.index.titleBase.length - right.index.titleBase.length ||
      left.index.order - right.index.order,
  )
  return hits.map((hit) => hit.index.scenario)
}
