import type { Level } from './types'

export type Gender = 'm' | 'f' | 'n' | 'pl'

export type AdjTheme =
  | 'core'
  | 'dimension'
  | 'speed'
  | 'evaluation'
  | 'weather'
  | 'money'
  | 'age'
  | 'taste'
  | 'emotion'
  | 'health'
  | 'strength'
  | 'sound'
  | 'light'
  | 'clean'
  | 'quantity'
  | 'weight'
  | 'character'
  | 'safety'
  | 'time'
  | 'comfort'
  | 'fame'

/**
 * A noun in the shared bank. German gender and Arabic gender do not always
 * agree (der Baum is شجرة, feminine), so both are stored.
 */
export type BankNoun = {
  de: string
  gender: 'm' | 'f' | 'n'
  plural: string
  ar: string
  arPlural: string
  /** Definite forms for idafa or noun+adjective labels (سيارة أجرة → سيارة الأجرة). */
  defAr?: string
  defArPlural?: string
  arGender: 'm' | 'f'
  /** Human plurals take a masculine plural adjective in Arabic. */
  human?: boolean
  /** A human too young for an adult-only agreement (Kind, Mädchen). */
  child?: boolean
}

export type AdjPair = {
  /** Nominative noun phrase, e.g. “Berlin” or “Mein Bruder”. */
  a: string
  /** The second term after “als”. */
  b: string
  /** A finished Arabic sentence; pronouns such as “مني” resist generation. */
  ar: string
  /** German copula for the subject; defaults to “ist”. */
  copula?: 'bin' | 'ist' | 'sind'
}

export type NounSet = [string, string, string]

export type Adjective = {
  /** Positive form, also the route id. */
  id: string
  ar: string
  level: Level
  theme: AdjTheme
  comp: string
  /** Superlative without “am”, e.g. “größten”. */
  sup: string
  /** Arabic positive agreement: masculine, feminine, human plural. */
  arAgree: { m: string; f: string; p: string }
  /**
   * Arabic agreement for people when the positive meaning differs from the
   * general one: jung is «صغير» for things and animals, but «شاب» for adults.
   * Only used when the bank noun is marked human; children keep arAgree.
   */
  arHuman?: { m: string; f: string; p: string }
  /**
   * Per-noun Arabic predicate when one German adjective covers two senses:
   * weit is «بعيد» for a way, but «واسع» for a sea or a landscape. Keyed by
   * the bank noun, and only used for the positive agreement.
   */
  arNoun?: Record<string, string>
  /**
   * Per-noun Arabic override for non-human plurals (e.g. Äpfel → تفاح حامض).
   * The plural block shows only the first noun of each gender, so overrides are
   * read for `nouns.m[0]`, `nouns.f[0]` and `nouns.n[0]` only.
   */
  arNounPlural?: Record<string, string>
  /**
   * True for adjectives standard German does not normally compare (möglich,
   * besetzt, gleich in the "same" sense). The detail page then shows the
   * positive examples only and explains the point in its note.
   */
  nonGradable?: boolean
  /**
   * True when comparison is rare but real (gleich, möglich): the page still
   * shows the comparative and superlative forms, marked as rare, while the
   * examples stay at the positive degree to avoid forcing odd sentences.
   */
  rareGradation?: boolean
  /** Hand-written superlative examples when the generic frame would mislead. */
  superlativeOverride?: AdjExample[]
  /** Arabic comparative = superlative (the elative), e.g. “أكبر”. */
  compAr: string
  /** Inflection stem when the positive drops letters (teuer → teur). */
  stem?: string
  nouns: { m: NounSet; f: NounSet; n: NounSet }
  pairs: [AdjPair, AdjPair]
  note?: string
  /** A hand-written “ist … geworden” sentence when the frame would be odd. */
  change?: { de: string; ar: string }
}

export type AdjExample = {
  de: string
  ar: string
  /** Stable key for the speaker state. */
  key: string
}

export type DegreeBlock = {
  id: 'positive' | 'comparative' | 'superlative'
  label: string
  ar: string
  form: string
  examples: AdjExample[]
}

export type GenderBlock = {
  id: Gender
  label: string
  ar: string
  form: string
  examples: AdjExample[]
}

export type AdjectiveDetail = {
  degrees: DegreeBlock[]
  genders: GenderBlock[]
  hero: AdjExample
  forms: {
    positive: string
    comparative: string
    superlative: string
    m: string
    f: string
    n: string
    pl: string
  }
}
