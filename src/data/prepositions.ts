import type { Preposition } from '../lib/prepTypes'
import { PREP_CASE_ORDER, contractionList } from '../lib/prepositions'
import type { PrepGovernment } from '../lib/prepTypes'
import { AKKUSATIV_PREPOSITIONS } from './prepsAkkusativ'
import { DATIV_PREPOSITIONS } from './prepsDativ'
import { GENITIV_PREPOSITIONS } from './prepsGenitiv'
import { WECHSEL_PREPOSITIONS } from './prepsWechsel'

export const PREPOSITIONS: Preposition[] = [
  ...WECHSEL_PREPOSITIONS,
  ...AKKUSATIV_PREPOSITIONS,
  ...DATIV_PREPOSITIONS,
  ...GENITIV_PREPOSITIONS,
]

const byId = new Map(PREPOSITIONS.map((prep) => [prep.id, prep]))

export function getPreposition(id: string): Preposition | undefined {
  return byId.get(id)
}

export const PREPOSITION_GROUPS = PREP_CASE_ORDER.map((group) => ({
  group,
  items: PREPOSITIONS.filter((prep) => prep.group === group),
}))

export const CONTRACTIONS = contractionList(PREPOSITIONS)

export type RektionTeaser = {
  kind: PrepGovernment['kind']
  pattern: string
  ar: string
  prepId: string
}

export const REKTION_TEASER: RektionTeaser[] = [
  {
    kind: 'فعل',
    pattern: 'warten auf + Akk',
    ar: 'ينتظر',
    prepId: 'auf',
  },
  {
    kind: 'اسم',
    pattern: 'die Angst vor + Dat',
    ar: 'الخوف من',
    prepId: 'vor',
  },
  {
    kind: 'صفة',
    pattern: 'abhängig von + Dat',
    ar: 'معتمد على',
    prepId: 'von',
  },
  {
    kind: 'فعل',
    pattern: 'sich beschäftigen mit + Dat',
    ar: 'ينشغل بـ',
    prepId: 'mit',
  },
]
