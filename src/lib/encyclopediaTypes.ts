export type EncyclopediaType =
  | 'idiom'
  | 'collocation'
  | 'fixed'
  | 'redemittel'
  | 'word'
  | 'term'
  | 'abbreviation'
  | 'acronym'
  | 'contrast'
  | 'error'
  | 'slang'
  | 'synonym'
  | 'antonym'

export type EncyclopediaLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

export type EncyclopediaRegister =
  | 'neutral'
  | 'formal'
  | 'polite'
  | 'informal'
  | 'colloquial'
  | 'youth'
  | 'regional'
  | 'technical'

export type EncyclopediaDomain =
  | 'everyday'
  | 'home'
  | 'food'
  | 'shopping'
  | 'transport'
  | 'travel'
  | 'weather'
  | 'time'
  | 'money'
  | 'phone'
  | 'internet'
  | 'study'
  | 'work'
  | 'social'
  | 'greetings'
  | 'agreement'
  | 'opinion'
  | 'questions'
  | 'apology'
  | 'reactions'
  | 'feelings'
  | 'conflict'
  | 'services'
  | 'housing'
  | 'city'
  | 'leisure'
  | 'media'
  | 'culture'
  | 'nature'
  | 'clothing'
  | 'health'
  | 'authorities'
  | 'language'

export type EncyclopediaExample = {
  de: string
  ar: string
}

export type EncyclopediaDialogueLine = {
  speaker: string
  de: string
  ar: string
}

export type EncyclopediaVariant = {
  form: string
  note: string
}

export type EncyclopediaContrast = {
  other: string
  diff: string
}

export type EncyclopediaMistake = {
  wrong: string
  right: string
  why: string
}

/**
 * One encyclopedia headword.
 *
 * The type is the linguistic classification, not a topic. A transparent
 * verb + noun pairing is a collocation; a non-compositional expression is an
 * idiom; a conventional communicative formula is redemittel or fixed, never
 * an idiom merely because it is frequent.
 */
export type EncyclopediaEntry = {
  id: string
  type: EncyclopediaType
  /** The natural German form, including the article for nouns. */
  de: string
  /** The intended meaning in Arabic, never a word-for-word gloss. */
  ar: string
  /** The literal image, only where it helps explain an idiom. */
  literal?: string
  /** What the expression does in conversation. */
  function: string
  /** Concrete situations in which a speaker would choose it. */
  situations: string[]
  register: EncyclopediaRegister
  /** A precise description of the tone, not a generic "informal". */
  tone: string
  level: EncyclopediaLevel
  domains: EncyclopediaDomain[]
  /** Grammar, case, government, word order, article, plural, separable verb. */
  grammar: string
  /** What must stay fixed for the entry to remain natural. */
  fixed: string
  /** Forms the entry does allow, each with its effect. */
  variants: EncyclopediaVariant[]
  examples: EncyclopediaExample[]
  dialogue: EncyclopediaDialogueLine[]
  contrasts?: EncyclopediaContrast[]
  mistake?: EncyclopediaMistake
  /** Regional distribution, only when it is genuinely established. */
  regional?: string
  /** Temporal or generational note, especially for youth language. */
  time?: string
  note?: string
  tags: string[]
}

export type EncyclopediaScenarioLine = {
  speaker: string
  de: string
  ar: string
  note?: string
}

export type EncyclopediaScenarioPhrase = {
  de: string
  ar: string
  note?: string
}

export type EncyclopediaScenario = {
  id: string
  title: string
  titleDe: string
  domain: EncyclopediaDomain
  level: EncyclopediaLevel
  goal: string
  situation: string
  register: string
  lines: EncyclopediaScenarioLine[]
  keyPhrases: EncyclopediaScenarioPhrase[]
  after: string[]
}

/**
 * The light listing record for an entry. The index screen, the search
 * results and the saved shelf need only these fields; the full entry with
 * its dialogue and examples is loaded lazily from the detail bundle.
 */
export type EncyclopediaEntryCard = Pick<
  EncyclopediaEntry,
  'id' | 'type' | 'de' | 'ar' | 'level' | 'register' | 'domains' | 'function'
>

/**
 * The light listing record for a scenario. The line count replaces the full
 * dialogue; the full scenario lives in the scenario detail bundle.
 */
export type EncyclopediaScenarioCard = Pick<
  EncyclopediaScenario,
  'id' | 'title' | 'titleDe' | 'domain' | 'level' | 'goal' | 'situation'
> & { lineCount: number }
