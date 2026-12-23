import assert from 'node:assert/strict'
import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
  TYPE_COUNTS,
} from '../src/data/encyclopedia'
import { DOMAIN_META, REGISTER_META, TYPE_META } from '../src/lib/encyclopedia'
import {
  searchEntries,
  searchScenarios,
} from '../src/lib/encyclopediaSearch'
import type {
  EncyclopediaEntry,
  EncyclopediaScenario,
} from '../src/lib/encyclopediaTypes'
import { createSearchIndex } from '../src/lib/search'

function firstId(query: string, filter: Parameters<typeof searchEntries>[1] = 'all') {
  return searchEntries(query, filter)[0]?.id
}

assert.equal(firstId('Termin'), 'word-termin')
assert.equal(firstId('der Termin'), 'word-termin')
assert.equal(firstId('kuendigen'), 'word-kuendigen')
assert.equal(firstId('kündigen'), 'word-kuendigen')
assert.equal(firstId('kaese'), 'word-kaese')
assert.equal(firstId('Käse'), 'word-kaese')
assert.equal(firstId('auf dem Schlauch'), 'idiom-schlauch-stehen')

assert(
  searchEntries('ueber').some((entry) => entry.de === 'die Überstunde'),
  'ueber should find Überstunde',
)
assert(
  searchEntries('über').some((entry) => entry.de === 'die Überstunde'),
  'über should find Überstunde',
)
assert.deepEqual(
  searchEntries('straße').map((entry) => entry.id),
  searchEntries('strasse').map((entry) => entry.id),
  'ß and ss should return the same entries in the same order',
)

assert.equal(searchEntries('', 'all').length, ENCYCLOPEDIA_ENTRIES.length)
assert.equal(searchEntries('', 'idiom').length, TYPE_COUNTS.idiom)
assert.equal(searchEntries('', 'word').length, TYPE_COUNTS.word)

const noseIdioms = searchEntries('Nase', 'idiom')
assert(noseIdioms.length > 0, 'Nase should find idioms')
assert(
  noseIdioms.every((entry) => entry.type === 'idiom'),
  'the idiom filter must apply to a search',
)
assert(
  noseIdioms.some((entry) => entry.id === 'idiom-nase-voll'),
  'Nase should find die Nase voll haben',
)

const terminWords = searchEntries('Termin', 'word')
assert(terminWords.length > 0, 'Termin should find words')
assert(
  terminWords.every((entry) => entry.type === 'word'),
  'the word filter must apply to a search',
)

assert.equal(firstId('موعد'), 'word-termin')
assert(
  searchEntries('اعتذار').some(
    (entry) => entry.type === 'redemittel' || entry.type === 'fixed',
  ),
  'an Arabic function query should find communicative entries',
)

assert(searchScenarios('Termin').length > 0, 'scenes should be searchable')
assert(searchScenarios('موعد').length > 0, 'scenes should be searchable in Arabic')
assert.equal(searchEntries('zzzzzz').length, 0)
assert.equal(searchScenarios('zzzzzz').length, 0)

// ── Differential guard: the split bundle must rank exactly like the full one ──
// Before the split, every body field was passed to createSearchIndex as its
// own field. Joining those fields into one string changes exact-field and
// word-start scores, so this reference index is built straight from the full
// data with the original per-field shape, and every query must return the
// same ids in the same order.
const GERMAN_ARTICLE =
  /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+/i
const withoutArticle = (headword: string) =>
  headword.replace(GERMAN_ARTICLE, '')
const referenceFields = (parts: Array<string | undefined>) =>
  parts.filter(
    (part): part is string => typeof part === 'string' && part.trim().length > 0,
  )

function referenceEntryBody(entry: EncyclopediaEntry): string[] {
  const type = TYPE_META[entry.type]
  const register = REGISTER_META[entry.register]
  const domains = entry.domains.flatMap((domain) => {
    const meta = DOMAIN_META[domain]
    return [meta.title, meta.short, meta.de]
  })
  return referenceFields([
    entry.ar,
    entry.literal ?? '',
    entry.function,
    entry.tone,
    entry.grammar,
    entry.fixed,
    ...entry.tags,
    ...entry.situations,
    ...domains,
    type.title,
    type.short,
    type.de,
    register.title,
    register.short,
    register.de,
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
  ])
}

function referenceScenarioBody(scenario: EncyclopediaScenario): string[] {
  const domain = DOMAIN_META[scenario.domain]
  return referenceFields([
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
  ])
}

const referenceEntries = createSearchIndex(
  ENCYCLOPEDIA_ENTRIES.map((entry) => ({
    value: entry,
    head: [
      entry.de,
      withoutArticle(entry.de),
      entry.ar,
      entry.ar.split(/[؛;،,]/)[0] ?? entry.ar,
    ],
    body: referenceEntryBody(entry),
  })),
)
const referenceScenarios = createSearchIndex(
  ENCYCLOPEDIA_SCENARIOS.map((scenario) => ({
    value: scenario,
    head: [scenario.title, scenario.titleDe],
    body: referenceScenarioBody(scenario),
  })),
)

const entryQueries = [
  'slang',
  'Termin',
  'term',
  'der Termin',
  'Arbeit',
  'البنك',
  'الموعد',
  'موعد',
  'اعتذار',
  'Nase',
  'auf dem Schlauch',
  'Straße',
  'strasse',
  'kuendigen',
  'kündigen',
  'Käse',
  'kaese',
  'Stress',
  'Gesundheit',
  'Bewerbung',
  'Auswirkung',
  'auswirken',
]
for (const query of entryQueries) {
  assert.deepEqual(
    searchEntries(query).map((entry) => entry.id),
    referenceEntries.search(query).map((entry) => entry.id),
    `entry ranking differs from the full per-field index for «${query}»`,
  )
}

const scenarioQueries = [
  'Termin',
  'موعد',
  'اعتذار',
  'Bank',
  'Gesundheit',
  'Arbeit',
  'Bewerbung',
  'Arzt',
  'Wohnung',
  'Ausländerbehörde',
]
for (const query of scenarioQueries) {
  assert.deepEqual(
    searchScenarios(query).map((scenario) => scenario.id),
    referenceScenarios.search(query).map((scenario) => scenario.id),
    `scenario ranking differs from the full per-field index for «${query}»`,
  )
}

console.log('encyclopedia search tests passed')
