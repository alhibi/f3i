export type ConjunctionKind =
  | 'coordinating'
  | 'subordinating'
  | 'double'
  | 'adverbial'

export type ConjunctionRelation =
  | 'additive'
  | 'alternative'
  | 'adversative'
  | 'causal'
  | 'concessive'
  | 'temporal'
  | 'local'
  | 'conditional'
  | 'final'
  | 'consecutive'
  | 'modal'
  | 'complement'
  | 'comparative'

export type ConjunctionLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type ConjunctionExample = {
  de: string
  ar: string
  /** Where the finite verb sits, in Arabic, for this exact sentence. */
  order: string
}

export type ConjunctionContrast = {
  other: string
  diff: string
  example?: ConjunctionExample
}

export type ConjunctionMistake = {
  wrong: string
  right: string
  why: string
}

export type Conjunction = {
  id: string
  lemma: string
  kind: ConjunctionKind
  relation: ConjunctionRelation
  level: ConjunctionLevel
  /** A functional hint in Arabic, never a bare dictionary gloss. */
  gloss: string
  /** What the connector does inside the sentence. */
  job: string
  /** The logical relation it creates between the two units. */
  logic: string
  /** Its effect on the finite verb. */
  order: string
  /** The punctuation it requires or allows. */
  punctuation: string
  /** For paired structures: the full frame. */
  pattern?: string
  /** For paired structures: the two halves, in order. */
  parts?: readonly [string, string]
  note?: string
  examples: ConjunctionExample[]
  contrasts: ConjunctionContrast[]
  mistakes: ConjunctionMistake[]
}
