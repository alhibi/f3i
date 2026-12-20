import { VERBS } from '../data/verbs'
import { verbLemma } from './reflexive'
import { createSearchIndex } from './search'
import type { Verb } from './types'

/**
 * Headwords and principal parts outrank examples: «ging», «gegangen» and
 * «geht» all reach gehen, and a query in Arabic reaches the gloss. Both
 * example columns are indexed, so the second example is searchable too.
 */
export const VERB_SEARCH = createSearchIndex<Verb>(
  VERBS.map((verb) => ({
    value: verb,
    head: [
      verbLemma(verb),
      verb.inf,
      verb.pres3,
      verb.past3,
      verb.part2,
      verb.k2 ?? '',
      verb.impDu ?? '',
      verb.ar,
    ],
    body: [
      verb.ar,
      verb.level,
      verb.rektion ?? '',
      verb.note ?? '',
      verb.life ?? '',
      ...verb.ex,
      ...(verb.ex2 ?? []),
    ],
  })),
)
