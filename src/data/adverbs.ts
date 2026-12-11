import type { Adverb } from '../lib/adverbTypes'
import { ADVERB_GROUP_ORDER } from '../lib/adverbs'
import { ART_ADVERBIEN } from './adverbsManner'
import { GRUND_ADVERBIEN } from './adverbsCause'
import { VERKNUEPFUNG_ADVERBIEN } from './adverbsConnective'
import { GRAD_ADVERBIEN } from './adverbsDegree'
import { HAEUFIGKEIT_ADVERBIEN } from './adverbsFrequency'
import { ORT_ADVERBIEN } from './adverbsPlace'
import { PRONOMINAL_ADVERBIEN } from './adverbsPronominal'
import { SATZ_ADVERBIEN } from './adverbsSentence'
import { ZEIT_ADVERBIEN } from './adverbsTime'
import { CORE_ADVERBS } from './adverbsCore'

export const ADVERBS: Adverb[] = [
  ...ZEIT_ADVERBIEN,
  ...ORT_ADVERBIEN,
  ...ART_ADVERBIEN,
  ...HAEUFIGKEIT_ADVERBIEN,
  ...GRAD_ADVERBIEN,
  ...GRUND_ADVERBIEN,
  ...VERKNUEPFUNG_ADVERBIEN,
  ...SATZ_ADVERBIEN,
  ...PRONOMINAL_ADVERBIEN,
  ...CORE_ADVERBS,
]

const byId = new Map(ADVERBS.map((adverb) => [adverb.id, adverb]))
const byLemma = new Map(ADVERBS.map((adverb) => [adverb.lemma, adverb]))

export function getAdverb(id: string): Adverb | undefined {
  return byId.get(id) ?? byLemma.get(id)
}

export const ADVERB_GROUPS = ADVERB_GROUP_ORDER.map((group) => ({
  group,
  items: ADVERBS.filter((adverb) => adverb.group === group),
}))

export const GRADATION_TEASER = [
  {
    id: 'gern',
    positive: 'gern',
    comparative: 'lieber',
    superlative: 'am liebsten',
  },
  {
    id: 'oft',
    positive: 'oft',
    comparative: 'öfter',
    superlative: 'am häufigsten',
  },
  {
    id: 'bald',
    positive: 'bald',
    comparative: 'eher',
    superlative: 'am ehesten',
  },
] as const

export const PRONOMINAL_TEASER = [
  { id: 'damit', thing: 'damit', person: 'mit ihm / mit ihr' },
  { id: 'darauf', thing: 'darauf', person: 'auf ihn / auf sie' },
  { id: 'womit', thing: 'womit', person: 'mit wem' },
  { id: 'worueber', thing: 'worüber', person: 'über wen' },
] as const
