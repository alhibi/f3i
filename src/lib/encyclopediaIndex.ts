/**
 * Light encyclopedia index for lists, guides, saved rows, bridges and search
 * results. Full entries and full scenarios live in lazy detail bundles and
 * are loaded only when a detail screen opens.
 */
import {
  ENCYCLOPEDIA_ENTRY_CARDS,
  ENCYCLOPEDIA_SCENARIO_CARDS,
  ENCYCLOPEDIA_TOTAL_DIALOGUE_LINES,
  ENCYCLOPEDIA_TOTAL_EXAMPLES,
  ENCYCLOPEDIA_TOTAL_SCENARIO_LINES,
  ENCYCLOPEDIA_TOTAL_VARIANTS,
  ENCYCLOPEDIA_TYPE_COUNTS,
} from '../data/encyclopediaIndex.generated'
import { canonicalEncyclopediaId } from '../data/encyclopediaAliases'
import type {
  EncyclopediaEntryCard,
  EncyclopediaScenarioCard,
} from './encyclopediaTypes'

export const ENTRY_CARDS: EncyclopediaEntryCard[] = ENCYCLOPEDIA_ENTRY_CARDS
export const SCENARIO_CARDS: EncyclopediaScenarioCard[] =
  ENCYCLOPEDIA_SCENARIO_CARDS
export const TYPE_COUNTS = ENCYCLOPEDIA_TYPE_COUNTS
export const TOTAL_EXAMPLES = ENCYCLOPEDIA_TOTAL_EXAMPLES
export const TOTAL_DIALOGUE_LINES = ENCYCLOPEDIA_TOTAL_DIALOGUE_LINES
export const TOTAL_VARIANTS = ENCYCLOPEDIA_TOTAL_VARIANTS
export const TOTAL_SCENARIO_LINES = ENCYCLOPEDIA_TOTAL_SCENARIO_LINES

const ENTRY_BY_ID = new Map(ENTRY_CARDS.map((entry) => [entry.id, entry]))
const SCENARIO_BY_ID = new Map(
  SCENARIO_CARDS.map((scenario) => [scenario.id, scenario]),
)

/** Resolve legacy ids through the alias table before the index lookup. */
export function getEntryCard(id: string): EncyclopediaEntryCard | undefined {
  return ENTRY_BY_ID.get(canonicalEncyclopediaId(id))
}

export function getScenarioCard(
  id: string,
): EncyclopediaScenarioCard | undefined {
  return SCENARIO_BY_ID.get(id)
}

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

export const FEATURED_CARDS = FEATURED_IDS.map(getEntryCard).filter(
  (entry): entry is EncyclopediaEntryCard => Boolean(entry),
)
