import type { Noun } from '../lib/nounTypes'
import { EVERYDAY_NOUNS } from './nounsEveryday'
import { WORK_NOUNS } from './nounsWork'
import { SOCIAL_NOUNS } from './nounsSocial'
import { CULTURE_NOUNS } from './nounsCulture'
import { EXTRA_NOUNS } from './nounsExtra'
import { CORE_NOUNS } from './nounsCore'
import { ADVANCED_NOUNS } from './nounsAdvanced'
import { EVERYDAY_LIFE_NOUNS } from './nounsEverydayLife'
import { ADVANCED_B2_NOUNS } from './nounsAdvancedB2'
import { ADVANCED_B2_NOUNS_MORE } from './nounsAdvancedB2More'
import { NOUN_SENSE_EXAMPLES } from './nounSenseExamples'

/**
 * 176 nouns across four domains. The order inside each domain follows
 * how present the word is in daily German; the index map uses its own order
 * below so the first tier is the vocabulary every learner needs first.
 */
export const NOUNS: Noun[] = [
  ...CORE_NOUNS,
  ...EVERYDAY_NOUNS,
  ...WORK_NOUNS,
  ...SOCIAL_NOUNS,
  ...CULTURE_NOUNS,
  ...EXTRA_NOUNS,
  ...ADVANCED_NOUNS,
  ...EVERYDAY_LIFE_NOUNS,
  ...ADVANCED_B2_NOUNS,
  ...ADVANCED_B2_NOUNS_MORE,
].map((noun) => ({
  ...noun,
  senses: noun.senses.map((sense, index) => {
    if (sense.examples?.length) return sense
    const example = NOUN_SENSE_EXAMPLES[`${noun.id}:${index + 1}`]
    return example ? { ...sense, examples: [example] } : sense
  }),
}))

/**
 * Typographic map order, most present first. Kept explicit so the cloud reads
 * well across domains instead of beginning with eighteen home nouns in a row.
 */
export const NOUN_MAP_ORDER: string[] = [
  // The first week: the thirty words a beginner actually needs.
  ...CORE_NOUNS.map((noun) => noun.id),
  // Tier 1 — six words that open every conversation
  'termin',
  'wohnung',
  'arbeit',
  'mensch',
  'sprache',
  'geld',
  // Tier 2 — ten anchors of a normal week
  'arzt',
  'apotheke',
  'fahrkarte',
  'meinung',
  'gefuehl',
  'film',
  'musik',
  'zimmer',
  'schluessel',
  'tasche',
  // Tier 3 — sixteen everyday social nouns
  'brot',
  'beruf',
  'kollege',
  'nachbar',
  'hilfe',
  'geschichte',
  'name',
  'bahnhof',
  'mahlzeit',
  'glueck',
  'chef',
  'aufgabe',
  'gast',
  'eltern',
  'leute',
  'museum',
  // Tier 4 — twenty working and social situations
  'kuendigung',
  'krankmeldung',
  'homeoffice',
  'thema',
  'entschuldigung',
  'feiertag',
  'kultur',
  'herz',
  'firma',
  'gespraech',
  'freundschaft',
  'rechnung',
  'einkauf',
  'verspaetung',
  'rezept',
  'kuehlschrank',
  'schrank',
  'moeglichkeit',
  'bewerbung',
  'abteilung',
  // Tier 5 — twenty more working and social situations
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
  'laerm',
  'vertrag',
  'besprechung',
  'frist',
  'gehalt',
  'erfahrung',
  'antrag',
  'verhaeltnis',
  // Tier 6 — the longer, more specialised tail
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
  'krankenkasse',
  'anmeldung',
  'miete',
  'vermieter',
  'haltestelle',
  'buergeramt',
  'kaution',
  'nebenkosten',
  'aufenthaltstitel',
  'lebenslauf',
  'arbeitsvertrag',
  'vorstellungsgespraech',
  ...ADVANCED_NOUNS.map((noun) => noun.id),
  ...ADVANCED_B2_NOUNS.map((noun) => noun.id),
  ...ADVANCED_B2_NOUNS_MORE.map((noun) => noun.id),
]

const BY_ID = new Map(NOUNS.map((noun) => [noun.id, noun]))

export function getNoun(id: string): Noun | undefined {
  return BY_ID.get(id)
}
