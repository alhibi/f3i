import type { PronounCategory } from '../lib/pronounTypes'
import { PRONOUN_KIND_ORDER } from '../lib/pronouns'
import {
  PERSONAL_PRONOUN,
  POSSESSIVE_PRONOUN,
  REFLEXIVE_PRONOUN,
} from './pronounsPersonal'
import {
  DEMONSTRATIVE_PRONOUN,
  INTERROGATIVE_PRONOUN,
  RELATIVE_PRONOUN,
} from './pronounsReference'
import {
  IMPERSONAL_PRONOUN,
  INDEFINITE_PRONOUN,
  RECIPROCAL_PRONOUN,
} from './pronounsGeneral'

export const PRONOUNS: PronounCategory[] = [
  PERSONAL_PRONOUN,
  POSSESSIVE_PRONOUN,
  REFLEXIVE_PRONOUN,
  DEMONSTRATIVE_PRONOUN,
  RELATIVE_PRONOUN,
  INTERROGATIVE_PRONOUN,
  INDEFINITE_PRONOUN,
  RECIPROCAL_PRONOUN,
  IMPERSONAL_PRONOUN,
]

export const PRONOUNS_BY_KIND = new Map(
  PRONOUNS.map((category) => [category.id, category]),
)

export function getPronounCategory(id: string): PronounCategory | undefined {
  return PRONOUNS_BY_KIND.get(id as PronounCategory['id'])
}

export const PRONOUN_GROUPS = PRONOUN_KIND_ORDER.map((kind) => ({
  kind,
  category: PRONOUNS_BY_KIND.get(kind)!,
}))
