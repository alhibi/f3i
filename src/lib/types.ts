export type Level = 'A1' | 'A2' | 'B1' | 'B2'
export type Aux = 'haben' | 'sein'
export type Kind = 'weak' | 'strong' | 'mixed' | 'modal' | 'irregular'

export type VerbSense = {
  /** German label of the sense, e.g. "sich setzen". */
  de: string
  /** Arabic meaning of this sense alone. */
  ar: string
  /** Government of this sense when it differs from the entry's general note. */
  rektion?: string
  /** A natural example for this sense and its Arabic rendering. */
  example: [string, string]
  /** A short contrast or usage hint. */
  note?: string
}

export type Verb = {
  /** Infinitive, including any separable prefix. */
  inf: string
  /** Arabic gloss. */
  ar: string
  /** 3rd person singular present, without a separable prefix. */
  pres3: string
  /** 3rd person singular preterite, without a separable prefix. */
  past3: string
  /** Partizip II, including any separable prefix. */
  part2: string
  aux: Aux
  kind: Kind
  level: Level
  /** Separable prefix, e.g. "vor" in "vorstellen". */
  prefix?: string
  /** Explicit present forms (without prefix) when the verb is irregular. */
  pres?: [string, string, string, string, string, string]
  /** Explicit preterite forms (without prefix). */
  past?: [string, string, string, string, string, string]
  /** Explicit Konjunktiv I forms (without prefix). */
  k1?: [string, string, string, string, string, string]
  /** Konjunktiv II, 3rd person singular (without prefix). */
  k2?: string
  /** du-imperative base, without prefix. */
  impDu?: string
  /** Full Sie-imperative for truly irregular verbs. */
  impSie?: string
  /** Reflexive case for the meaning represented by this entry, if applicable. */
  reflexive?: 'acc' | 'dat'
  /** Case / preposition government. */
  rektion?: string
  /** Independent senses, when one Arabic gloss cannot hold the verb's uses. */
  senses?: VerbSense[]
  ex: [string, string]
  /** A second, different example: another person, tense or use. */
  ex2?: [string, string]
  note?: string
  /** Practical note about using this verb in Germany. */
  life?: string
}
