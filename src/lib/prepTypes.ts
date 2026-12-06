export type PrepCaseKey = 'wechsel' | 'akk' | 'dat' | 'gen'

export type PrepDomain =
  | 'local'
  | 'temporal'
  | 'causal'
  | 'modal'
  | 'final'
  | 'concessive'
  | 'other'

export type PrepLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type PrepExample = {
  de: string
  ar: string
}

export type PrepCompare = {
  label: string
  de: string
  ar: string
}

export type PrepSense = {
  domain: PrepDomain
  ar: string
  de: string
  example: PrepExample
  compare?: PrepCompare
}

export type PrepGovernment = {
  kind: 'فعل' | 'اسم' | 'صفة' | 'تركيب'
  pattern: string
  ar: string
}

export type PrepContrast = {
  other: string
  diff: string
}

export type PrepMistake = {
  wrong: string
  right: string
  why: string
}

export type PrepContraction = {
  short: string
  full: string
  note?: string
}

export type PrepWechsel = {
  wo: PrepExample
  wohin: PrepExample
}

export type Preposition = {
  id: string
  lemma: string
  group: PrepCaseKey
  level: PrepLevel
  /** A functional hint, never a fixed one-word translation. */
  gloss: string
  caseNote: string
  note?: string
  wechsel?: PrepWechsel
  senses: PrepSense[]
  government: PrepGovernment[]
  contrasts: PrepContrast[]
  mistakes: PrepMistake[]
  contractions?: PrepContraction[]
}
