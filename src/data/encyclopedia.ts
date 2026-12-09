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
import { SYNONYM_ENTRIES } from './encyclopediaSynonyms'
import { ANTONYM_ENTRIES } from './encyclopediaNuanceExtra'
import { ACRONYM_ENTRIES } from './encyclopediaAcronyms'
import { LAYER_ENTRIES } from './encyclopediaLayers'
import { SPEECH_ENTRIES } from './encyclopediaSpeech'
import { REGIONAL_ENTRIES } from './encyclopediaRegional'
import { HUMOR_ENTRIES } from './encyclopediaHumor'
import { LANGUAGE_SCENARIOS } from './encyclopediaScenariosLanguage'

export const ENCYCLOPEDIA_ENTRIES: EncyclopediaEntry[] = [
  ...REDEMITTEL_ENTRIES,
  ...FIXED_ENTRIES,
  ...IDIOM_ENTRIES,
  ...COLLOCATION_ENTRIES,
  ...LEXICON_ENTRIES,
  ...CONTRAST_ENTRIES,
  ...ERROR_ENTRIES,
  ...EXTRA_ENTRIES,
  ...SLANG_ENTRIES,
  ...SYNONYM_ENTRIES,
  ...ANTONYM_ENTRIES,
  ...ACRONYM_ENTRIES,
  ...LAYER_ENTRIES,
  ...SPEECH_ENTRIES,
  ...REGIONAL_ENTRIES,
  ...HUMOR_ENTRIES,
]

export const ENCYCLOPEDIA_BY_ID = new Map(
  ENCYCLOPEDIA_ENTRIES.map((entry) => [entry.id, entry]),
)

export const ENCYCLOPEDIA_SCENARIOS: EncyclopediaScenario[] = [
  ...SCENARIOS,
  ...EXTRA_SCENARIOS,
  ...LANGUAGE_SCENARIOS,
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
