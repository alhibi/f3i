export type PronounKind =
  | 'personal'
  | 'possessive'
  | 'reflexive'
  | 'demonstrative'
  | 'relative'
  | 'interrogative'
  | 'indefinite'
  | 'reciprocal'
  | 'impersonal'

export type PronounLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type PronounTableRow = {
  label: string
  labelDe?: string
  cells: string[]
  /** A row the reader should notice first: the requested form or contrast. */
  key?: boolean
}

export type PronounTable = {
  id: string
  title: string
  de?: string
  note?: string
  columns: string[]
  rows: PronounTableRow[]
  /** Prose cells may wrap; form-only cells stay on one line. */
  wrap?: boolean
}

export type PronounExample = {
  de: string
  ar: string
  /** What the example proves: case, agreement, reference or register. */
  focus: string
}

export type PronounContrast = {
  other: string
  diff: string
  example?: PronounExample
}

export type PronounMistake = {
  wrong: string
  right: string
  why: string
}

export type PronounRelated = {
  kind: PronounKind
  reason: string
}

export type PronounCategory = {
  id: PronounKind
  de: string
  ar: string
  short: string
  level: PronounLevel
  /** A functional gloss, never a bare dictionary meaning. */
  gloss: string
  /** What the whole family does in a sentence. */
  job: string
  /** The one rule that unlocks the family. */
  core: string
  intro: string
  /** How the case is chosen. */
  caseLogic: string
  /** How gender and number are chosen. */
  agreement: string
  /** Where the pronoun sits and what it can replace. */
  position: string
  /** The determiner boundary, when this family also has article forms. */
  determinerBoundary?: string
  /** Searchable key forms, including the forms named in the request. */
  forms: string[]
  tables: PronounTable[]
  examples: PronounExample[]
  contrasts: PronounContrast[]
  mistakes: PronounMistake[]
  related: PronounRelated[]
  /** When present, the text explains why the article page owns the other half. */
  articleLink?: string
}
