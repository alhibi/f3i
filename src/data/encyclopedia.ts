import type {
  EncyclopediaDomain,
  EncyclopediaEntry,
  EncyclopediaLevel,
  EncyclopediaRegister,
  EncyclopediaScenario,
  EncyclopediaType,
} from '../lib/encyclopediaTypes'
import { COLLOCATION_ENTRIES } from './encyclopediaCollocations'
import { CONTRAST_ENTRIES } from './encyclopediaContrasts'
import { ERROR_ENTRIES } from './encyclopediaErrors'
import { FIXED_ENTRIES } from './encyclopediaFixed'
import { IDIOM_ENTRIES } from './encyclopediaIdioms'
import { LEXICON_ENTRIES } from './encyclopediaLexicon'
import { EXTRA_ENTRIES } from './encyclopediaExtra'
import { REDEMITTEL_ENTRIES } from './encyclopediaRedemittel'
import { SCENARIOS } from './encyclopediaScenarios'
import { EXTRA_SCENARIOS } from './encyclopediaScenariosExtra'
import { SLANG_ENTRIES } from './encyclopediaSlang'
import { SLANG2_ENTRIES } from './encyclopediaSlangExtra'
import { SYNONYM_ENTRIES } from './encyclopediaSynonyms'
import { ANTONYM_ENTRIES } from './encyclopediaNuanceExtra'
import { ACRONYM_ENTRIES } from './encyclopediaAcronyms'
import { LAYER_ENTRIES } from './encyclopediaLayers'
import { SPEECH_ENTRIES } from './encyclopediaSpeech'
import { REGIONAL_ENTRIES } from './encyclopediaRegional'
import { HUMOR_ENTRIES } from './encyclopediaHumor'
import { LANGUAGE_SCENARIOS } from './encyclopediaScenariosLanguage'
import { EVERYDAY_NOUN_ENTRIES } from './encyclopediaEverydayNouns'
import { EVERYDAY_VERB_ENTRIES } from './encyclopediaEverydayVerbs'
import { FIXED2_ENTRIES } from './encyclopediaFixedExtra'
import { IDIOM2_ENTRIES } from './encyclopediaIdiomsExtra'
import { COLLOCATION2_ENTRIES } from './encyclopediaCollocationsExtra'
import { DAILY_SCENARIOS } from './encyclopediaScenariosDaily'
import { REDEMITTEL2_ENTRIES } from './encyclopediaRedemittelExtra'
import { TERM2_ENTRIES } from './encyclopediaTermsExtra'
import { IDIOM3_ENTRIES } from './encyclopediaIdiomsExtra2'
import { COLLOCATION3_ENTRIES } from './encyclopediaCollocationsExtra2'
import {
  ANTONYM2_ENTRIES,
  CONTRAST2_ENTRIES,
  ERROR2_ENTRIES,
  SYNONYM2_ENTRIES,
} from './encyclopediaFinePoints'
import { EXTRA2_SCENARIOS } from './encyclopediaScenariosExtra2'
import { EVERYDAY_NOUN2_ENTRIES } from './encyclopediaEverydayNouns2'
import { FIXED3_ENTRIES } from './encyclopediaFixedExtra2'
import { IDIOM4_ENTRIES } from './encyclopediaIdiomsExtra3'
import { COLLOCATION4_ENTRIES } from './encyclopediaCollocationsExtra3'
import { REDEMITTEL3_ENTRIES } from './encyclopediaRedemittelExtra2'
import { TERM3_ENTRIES } from './encyclopediaTermsExtra2'
import { EXTRA3_SCENARIOS } from './encyclopediaScenariosExtra3'
import { CORE_SCENARIOS } from './encyclopediaScenariosCore'
import { MORE_SCENARIOS } from './encyclopediaScenariosMore'
import { ERROR_EXTRA_ENTRIES } from './encyclopediaErrorsExtra'
import { A1_SECOND_EXAMPLES } from './encyclopediaDepth'

const RAW_ENTRIES: EncyclopediaEntry[] = [
  ...REDEMITTEL_ENTRIES,
  ...FIXED_ENTRIES,
  ...IDIOM_ENTRIES,
  ...COLLOCATION_ENTRIES,
  ...LEXICON_ENTRIES,
  ...CONTRAST_ENTRIES,
  ...ERROR_ENTRIES,
  ...EXTRA_ENTRIES,
  ...SLANG_ENTRIES,
  ...SLANG2_ENTRIES,
  ...SYNONYM_ENTRIES,
  ...ANTONYM_ENTRIES,
  ...ACRONYM_ENTRIES,
  ...LAYER_ENTRIES,
  ...SPEECH_ENTRIES,
  ...REGIONAL_ENTRIES,
  ...HUMOR_ENTRIES,
  ...EVERYDAY_NOUN_ENTRIES,
  ...EVERYDAY_VERB_ENTRIES,
  ...FIXED2_ENTRIES,
  ...IDIOM2_ENTRIES,
  ...COLLOCATION2_ENTRIES,
  ...REDEMITTEL2_ENTRIES,
  ...TERM2_ENTRIES,
  ...IDIOM3_ENTRIES,
  ...COLLOCATION3_ENTRIES,
  ...ERROR2_ENTRIES,
  ...CONTRAST2_ENTRIES,
  ...SYNONYM2_ENTRIES,
  ...ANTONYM2_ENTRIES,
  ...EVERYDAY_NOUN2_ENTRIES,
  ...FIXED3_ENTRIES,
  ...IDIOM4_ENTRIES,
  ...COLLOCATION4_ENTRIES,
  ...REDEMITTEL3_ENTRIES,
  ...TERM3_ENTRIES,
  ...ERROR_EXTRA_ENTRIES,
]

/**
 * Headwords that exist twice under two types. The richer or more accurate
 * entry stays; the other is dropped here so the map, the search index and the
 * validators all see one entry. Each id names the version that is superseded.
 */
const SUPERSEDED = new Set([
  // The Redemittel carries the conversation; the fixed copy repeats it.
  'fixed-kein-problem',
  'fixed-schon-gut',
  'fixed-nicht-so-schlimm',
  'fixed-schoenen-tag-noch',
  'fixed-das-war-nicht-so-gemeint',
  // One regional greeting, not two.
  'fixed-moin',
  // The layered note is the fuller treatment.
  'fixed-passt-schon',
  // The apology formula keeps its fixed entry; the bare noun is elsewhere.
  'word-entschuldigung',
  'fixed-das-tut-mir-leid',
  // The governed phrase is a collocation, not a bare verb.
  'word-beschweren',
  // Abbreviations belong to the abbreviation shelf.
  'word-u-bahn',
  'abbr-gmbh',
  'abbr-hbf',
  'abbr-kita',
  // The contrast entry compares three verbs; the synonym compares two.
  'syn-sehen-schauen',
  // The contrast entry explains the tone better than the slang row.
  'slang-mist',
  // The contrast entry owns Rat/Ratschlag; the bare word repeats it.
  'word-rat',
  // Slang owns Digga; the word entry repeats it.
  'word-digga',
])

/**
 * The A1 depth pass: a second example for every A1 entry that had only one.
 * It stays in its own record so the source shelves are not rewritten. The
 * merge is a no-op for every other entry and for any id no longer present.
 */
export const ENCYCLOPEDIA_ENTRIES: EncyclopediaEntry[] = RAW_ENTRIES.filter(
  (entry) => !SUPERSEDED.has(entry.id),
).map((entry) => {
  const second = A1_SECOND_EXAMPLES[entry.id]
  return second
    ? { ...entry, examples: [...entry.examples, second] }
    : entry
})

export const ENCYCLOPEDIA_BY_ID = new Map(
  ENCYCLOPEDIA_ENTRIES.map((entry) => [entry.id, entry]),
)

export const ENCYCLOPEDIA_SCENARIOS: EncyclopediaScenario[] = [
  ...SCENARIOS,
  ...EXTRA_SCENARIOS,
  ...LANGUAGE_SCENARIOS,
  ...DAILY_SCENARIOS,
  ...EXTRA2_SCENARIOS,
  ...EXTRA3_SCENARIOS,
  ...CORE_SCENARIOS,
  ...MORE_SCENARIOS,
]

export const SCENARIO_BY_ID = new Map(
  ENCYCLOPEDIA_SCENARIOS.map((scenario) => [scenario.id, scenario]),
)

export function getEncyclopediaEntry(id: string): EncyclopediaEntry | undefined {
  return ENCYCLOPEDIA_BY_ID.get(id)
}

export function getEncyclopediaScenario(
  id: string,
): EncyclopediaScenario | undefined {
  return SCENARIO_BY_ID.get(id)
}

export const TYPE_COUNTS = ENCYCLOPEDIA_ENTRIES.reduce<
  Record<EncyclopediaType, number>
>(
  (counts, entry) => {
    counts[entry.type] += 1
    return counts
  },
  {
    redemittel: 0,
    fixed: 0,
    idiom: 0,
    collocation: 0,
    word: 0,
    term: 0,
    abbreviation: 0,
    contrast: 0,
    error: 0,
    slang: 0,
    synonym: 0,
    antonym: 0,
    acronym: 0,
  },
)

export const DOMAIN_COUNTS = ENCYCLOPEDIA_ENTRIES.reduce<
  Partial<Record<EncyclopediaDomain, number>>
>((counts, entry) => {
  for (const domain of entry.domains) {
    counts[domain] = (counts[domain] ?? 0) + 1
  }
  return counts
}, {})

export const LEVEL_COUNTS = ENCYCLOPEDIA_ENTRIES.reduce<
  Record<EncyclopediaLevel, number>
>(
  (counts, entry) => {
    counts[entry.level] += 1
    return counts
  },
  { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 },
)

export const REGISTER_COUNTS = ENCYCLOPEDIA_ENTRIES.reduce<
  Record<EncyclopediaRegister, number>
>(
  (counts, entry) => {
    counts[entry.register] += 1
    return counts
  },
  {
    neutral: 0,
    formal: 0,
    polite: 0,
    informal: 0,
    colloquial: 0,
    youth: 0,
    regional: 0,
    technical: 0,
  },
)

export const TOTAL_EXAMPLES = ENCYCLOPEDIA_ENTRIES.reduce(
  (total, entry) => total + entry.examples.length,
  0,
)

export const TOTAL_DIALOGUE_LINES = ENCYCLOPEDIA_ENTRIES.reduce(
  (total, entry) => total + entry.dialogue.length,
  0,
)

export const TOTAL_VARIANTS = ENCYCLOPEDIA_ENTRIES.reduce(
  (total, entry) => total + entry.variants.length,
  0,
)

export const TOTAL_SCENARIO_LINES = ENCYCLOPEDIA_SCENARIOS.reduce(
  (total, scenario) => total + scenario.lines.length,
  0,
)

/**
 * A deliberate first shelf: one strong example per layer, including the
 * everyday/work registers that make the encyclopedia feel like a living
 * reference rather than a grammar appendix.
 */
const FEATURED_IDS = [
  'idiom-nase-voll',
  'red-opinion-01',
  'koll-entscheidung-treffen',
  'fixed-kein-problem',
  'word-termin',
  'idiom-daumen-druecken',
  'koll-termin-vereinbaren',
  'red-check-01',
  'fixed-alles-gute',
  'word-wohnung',
  'idiom-katze-sack',
  'red-repeat-01',
  'koll-rolle-spielen',
  'fixed-guten-appetit',
  'abbr-iban',
  'idiom-schlauch-stehen',
  'idiom-fettnaepfchen',
  'koll-rechnung-begleichen',
  'word-feierabend',
  'kennen-wissen',
  'error-alter-sein',
]

export const FEATURED_ENTRIES = FEATURED_IDS.map(getEncyclopediaEntry).filter(
  (entry): entry is EncyclopediaEntry => Boolean(entry),
)

export const SCENARIO_DOMAINS = Array.from(
  new Set(ENCYCLOPEDIA_SCENARIOS.map((scenario) => scenario.domain)),
)
