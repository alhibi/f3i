import type { Level } from './types'

export type NounGender = 'm' | 'f' | 'n'
export type NounDomain = 'everyday' | 'work' | 'social' | 'culture'
export type Countability = 'count' | 'mass' | 'both'
export type Declension = 'strong' | 'weak' | 'mixed'
export type CaseName = 'nom' | 'akk' | 'dat' | 'gen'
export type Register = 'neutral' | 'formal' | 'colloquial' | 'figurative'

export type SenseExample = {
  de: string
  ar: string
}

export type NounSense = {
  /** Arabic meaning as it appears in this context. */
  ar: string
  /** Short German paraphrase, the way a dictionary defines the sense. */
  de: string
  register?: Register
  /** A hint about the difference from the other senses. */
  note?: string
  /** Sense-level example when no case example is tagged with this meaning. */
  examples?: SenseExample[]
}

export type NounExample = {
  kasus: CaseName
  de: string
  /** Contextual Arabic, not a word-for-word gloss. */
  ar: string
  /** 1-based index of the sense this sentence illustrates. */
  sense?: number
}

export type NounCollocation = {
  de: string
  ar: string
}

export type NounDerivation = {
  de: string
  ar: string
  /** Nomen, Verb, Adjektiv … */
  kind: string
}

export type NounConfusion = {
  other: string
  diff: string
}

export type NounMistake = {
  wrong: string
  right: string
  why: string
}

/**
 * A German noun with everything the detail screen needs: the article, both
 * stems that drive the case table, the senses, one example per case, and the
 * usage material that dictionaries usually scatter across several entries.
 */
export type Noun = {
  /** Lemma without article, also the route id. */
  id: string
  lemma: string
  article: 'der' | 'die' | 'das'
  gender: NounGender
  /** Nominative plural without article; null when the noun has no plural. */
  plural: string | null
  pluralNote?: string
  /** Genitive singular without article, e.g. “Termins”, “Kollegen”. */
  genitive: string
  /** Accusative singular when it differs from the lemma (weak/mixed nouns). */
  accusativeSingular?: string
  /** Dative singular when it differs from the lemma (weak/mixed nouns). */
  dativeSingular?: string
  declension: Declension
  declensionNote?: string
  level: Level
  domain: NounDomain
  countability: Countability
  countNote?: string
  ar: string
  /** Irregularity or special behaviour of this noun. */
  note?: string
  /** Special use: plural-only, nominalised verb, homograph, and so on. */
  special?: string
  pluralOnly?: boolean
  senses: NounSense[]
  /** One sentence per case, so the case section is always complete. */
  examples: NounExample[]
  collocations: NounCollocation[]
  derivations: NounDerivation[]
  confusions: NounConfusion[]
  mistakes: NounMistake[]
}

export type PluralPattern =
  | 'none'
  | 'same'
  | 'e'
  | 'umlaut-e'
  | 'er'
  | 'umlaut-er'
  | 'n'
  | 'en'
  | 's'
  | 'umlaut'
  | 'irregular'

export type NounCaseRow = {
  kasus: CaseName
  label: string
  ar: string
  singular: string | null
  plural: string | null
}
