import type { Verb } from './types'

const PRONOUNS = {
  acc: ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'],
  dat: ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'],
} as const

/** Dictionary heading for the sense represented by the entry. */
export function verbLemma(verb: Verb): string {
  return verb.reflexive ? `sich ${verb.inf}` : verb.inf
}

/** Insert the person-specific object after the finite verb (before any prefix). */
export function reflexiveForm(verb: Verb, form: string, person: number): string {
  if (!verb.reflexive) return form
  const pronoun = PRONOUNS[verb.reflexive][person]
  if (!pronoun) throw new RangeError(`Invalid reflexive person: ${person}`)
  const [head, ...rest] = form.split(' ')
  if (!head || rest[0] === pronoun) return form
  return [head, pronoun, ...rest].join(' ')
}

/** The generic würde alternative must agree with the selected person. */
export function reflexiveAlternative(verb: Verb, form: string, person: number): string {
  if (!verb.reflexive) return form
  const auxiliary = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'][person]
  if (!auxiliary) throw new RangeError(`Invalid reflexive person: ${person}`)
  return reflexiveForm(verb, form.replace(/^würde\b/, auxiliary), person)
}

/** Remove the displayed pronoun before passing a form to the example builder,
 * which places its own pronoun alongside the example's complement. */
export function withoutReflexiveForm(verb: Verb, form: string, person: number): string {
  if (!verb.reflexive) return form
  const pronoun = PRONOUNS[verb.reflexive][person]
  const words = form.split(' ')
  if (words[1] === pronoun) words.splice(1, 1)
  return words.join(' ')
}

/** du and ihr have no subject in the imperative; formal Sie precedes sich. */
export function reflexiveImperative(verb: Verb, form: string, person: 'du' | 'ihr' | 'sie'): string {
  if (!verb.reflexive) return form
  const pronoun = PRONOUNS[verb.reflexive][person === 'du' ? 1 : person === 'ihr' ? 4 : 5]
  const words = form.split(' ')
  const after = person === 'sie' && words[1] === 'Sie' ? 2 : 1
  if (words[after] !== pronoun) words.splice(after, 0, pronoun)
  return words.join(' ')
}
