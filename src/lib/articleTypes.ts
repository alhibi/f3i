import type { PronounKind } from './pronounTypes'

export type ArticleKind =
  | 'definite'
  | 'indefinite'
  | 'negative'
  | 'possessive'
  | 'demonstrative'
  | 'interrogative'
  | 'quantifier'
  | 'zero'

export type ArticleLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type ArticleTableRow = {
  label: string
  labelDe?: string
  cells: string[]
  /** The row the reader should notice first: the requested form or contrast. */
  key?: boolean
}

export type ArticleTable = {
  id: string
  title: string
  de?: string
  columns: string[]
  rows: ArticleTableRow[]
  note?: string
  /** Prose cells may wrap; form-only cells stay on one line. */
  wrap?: boolean
}

export type ArticleExample = {
  de: string
  ar: string
  /** What the example proves: case, agreement, article use or meaning. */
  focus: string
}

export type ArticleContrast = {
  other: string
  diff: string
  example?: ArticleExample
}

export type ArticleMistake = {
  wrong: string
  right: string
  why: string
}

export type ArticlePronounLink = {
  kind: PronounKind
  title: string
  reason: string
}

export type ArticleCategory = {
  id: ArticleKind
  de: string
  ar: string
  short: string
  level: ArticleLevel
  /** A functional gloss, never a bare dictionary meaning. */
  gloss: string
  /** What the family does in the noun phrase. */
  job: string
  /** The one rule that unlocks the family. */
  core: string
  intro: string
  /** How the case is chosen. */
  caseLogic: string
  /** How gender and number are chosen. */
  agreement: string
  /** Where the determiner sits and what it cannot precede. */
  position: string
  /** When the speaker picks this determiner. */
  use: string
  /** Searchable key forms. */
  forms: string[]
  tables: ArticleTable[]
  examples: ArticleExample[]
  contrasts: ArticleContrast[]
  mistakes: ArticleMistake[]
  /** The standalone-pronoun side of the same word. */
  pronoun: ArticlePronounLink
}
