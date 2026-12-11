import type { Conjunction } from '../lib/conjunctionTypes'
import { CONJUNCTION_KIND_ORDER } from '../lib/conjunctions'
import { ADVERBIAL_CONJUNCTIONS } from './conjunctionsAdverbs'
import { COORDINATING_CONJUNCTIONS } from './conjunctionsCoordination'
import { DOUBLE_CONJUNCTIONS } from './conjunctionsDouble'
import { SUBORDINATING_CONJUNCTIONS } from './conjunctionsSubordination'
import { EXTRA_CONJUNCTIONS } from './conjunctionsExtra'

export const CONJUNCTIONS: Conjunction[] = [
  ...COORDINATING_CONJUNCTIONS,
  ...SUBORDINATING_CONJUNCTIONS,
  ...DOUBLE_CONJUNCTIONS,
  ...ADVERBIAL_CONJUNCTIONS,
  ...EXTRA_CONJUNCTIONS,
]

const byId = new Map(CONJUNCTIONS.map((item) => [item.id, item]))
const byLemma = new Map(CONJUNCTIONS.map((item) => [item.lemma, item]))

export function getConjunction(id: string): Conjunction | undefined {
  return byId.get(id) ?? byLemma.get(id)
}

export const CONJUNCTION_GROUPS = CONJUNCTION_KIND_ORDER.map((kind) => ({
  kind,
  items: CONJUNCTIONS.filter((item) => item.kind === kind),
}))

export const CONJUNCTION_PAIR_IDS = {
  weil: ['weil', 'denn'],
  concessive: ['obwohl', 'trotzdem'],
  temporal: ['als', 'wenn', 'wann'],
  purpose: ['damit'],
} as const
