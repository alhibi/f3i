export type AdverbGroup =
  | 'time'
  | 'place'
  | 'manner'
  | 'frequency'
  | 'degree'
  | 'cause'
  | 'connective'
  | 'sentence'
  | 'pronominal'

export type AdverbLevel = 'A1' | 'A2' | 'B1' | 'B2'

/**
 * adverb: a word that is only an adverb (gern, hier, deshalb).
 * adjective-adverb: an adjective used adverbially without inflection
 * (schnell fahren), which still inflects when it attributes a noun.
 */
export type AdverbWordClass = 'adverb' | 'adjective-adverb'

export type AdverbExample = {
  de: string
  ar: string
}

export type AdverbCompare = {
  label: string
  de: string
  ar: string
}

export type AdverbSense = {
  /** The contextual meaning, not a fixed dictionary gloss. */
  ar: string
  /** A short German paraphrase of the function. */
  de: string
  example: AdverbExample
  compare?: AdverbCompare
}

export type AdverbStructure = {
  pattern: string
  ar: string
}

export type AdverbContrast = {
  other: string
  diff: string
}

export type AdverbMistake = {
  wrong: string
  right: string
  why: string
}

export type AdverbGradation = {
  positive: string
  comparative: string
  superlative: string
  note?: string
}

export type AdverbPronominal = {
  /** How the form refers to a thing, a proposition or a whole clause. */
  thing: string
  /** The personal form used for people. */
  person: string
  example: AdverbExample
  note?: string
}

export type Adverb = {
  id: string
  lemma: string
  group: AdverbGroup
  level: AdverbLevel
  /** A functional hint, never a fixed one-word translation. */
  gloss: string
  /** Semantic job: what relation or evaluation the adverb contributes. */
  semantic: string
  /** Grammatical job: what it modifies and whether it can inflect. */
  syntax: string
  /** Usual position, with the effect of moving it. */
  position: string
  /** How far its meaning reaches: word, phrase, clause or text. */
  scope: string
  note?: string
  wordClass: AdverbWordClass
  gradation?: AdverbGradation
  /** For connectives and sentence adverbs: what they do to the text. */
  cohesion?: string
  /** For da(r)- / wo(r)- forms: thing versus person reference. */
  pronominal?: AdverbPronominal
  senses: AdverbSense[]
  structures: AdverbStructure[]
  contrasts: AdverbContrast[]
  mistakes: AdverbMistake[]
}
