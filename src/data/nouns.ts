import type { Noun } from '../lib/nounTypes'
import { EVERYDAY_NOUNS } from './nounsEveryday'
import { WORK_NOUNS } from './nounsWork'
import { SOCIAL_NOUNS } from './nounsSocial'
import { CULTURE_NOUNS } from './nounsCulture'

/**
 * Seventy-two nouns across four domains. The order inside each domain follows
 * how present the word is in daily German; the index map uses its own order
 * below so the first tier is the vocabulary every learner needs first.
 */
export const NOUNS: Noun[] = [
  ...EVERYDAY_NOUNS,
  ...WORK_NOUNS,
  ...SOCIAL_NOUNS,
  ...CULTURE_NOUNS,
]

/**
 * Typographic map order, most present first. Kept explicit so the cloud reads
 * well across domains instead of beginning with eighteen home nouns in a row.
 */
export const NOUN_MAP_ORDER: string[] = [
  // Tier 1 — six words that open every conversation
  'termin',
  'wohnung',
  'arbeit',
  'mensch',
  'sprache',
  'geld',
  // Tier 2 — ten anchors of the week
  'zimmer',
  'schluessel',
  'tasche',
  'brot',
  'beruf',
  'kollege',
  'nachbar',
  'hilfe',
  'geschichte',
  'name',
  // Tier 3 — sixteen everyday social nouns
  'bahnhof',
  'mahlzeit',
  'glueck',
  'chef',
  'aufgabe',
  'gast',
  'eltern',
  'leute',
  'museum',
  'thema',
  'kultur',
  'herz',
  'firma',
  'gespraech',
  'freundschaft',
  'rechnung',
  // Tier 4 — twenty working and social situations
  'einkauf',
  'verspaetung',
  'rezept',
  'kuehlschrank',
  'schrank',
  'moeglichkeit',
  'bewerbung',
  'abteilung',
  'projekt',
  'ausbildung',
  'sitzung',
  'zeugnis',
  'gesellschaft',
  'einladung',
  'streit',
  'vertrauen',
  'respekt',
  'verabredung',
  'menge',
  'mitglied',
  // Tier 5 — the longer, more specialised tail
  'laerm',
  'vertrag',
  'besprechung',
  'frist',
  'gehalt',
  'erfahrung',
  'antrag',
  'verhaeltnis',
  'missverstaendnis',
  'ausstellung',
  'konzert',
  'roman',
  'tradition',
  'brauch',
  'kunst',
  'publikum',
  'kritik',
  'einfluss',
  'interesse',
  'wissen',
]

const BY_ID = new Map(NOUNS.map((noun) => [noun.id, noun]))

export function getNoun(id: string): Noun | undefined {
  return BY_ID.get(id)
}
