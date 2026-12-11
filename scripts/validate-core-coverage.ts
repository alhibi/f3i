import { ADJECTIVES } from '../src/data/adjectives'
import { ADVERBS } from '../src/data/adverbs'
import { CONJUNCTIONS } from '../src/data/conjunctions'
import { NOUNS } from '../src/data/nouns'
import { PREPOSITIONS } from '../src/data/prepositions'
import { VERBS } from '../src/data/verbs'
import {
  CORE_ADJECTIVES,
  CORE_ADVERBS,
  CORE_CONJUNCTIONS,
  CORE_NOUNS,
  CORE_PREPOSITIONS,
  CORE_VERBS,
} from './core-syllabus'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

function check(
  label: string,
  required: string[],
  present: Set<string>,
  minimum: number,
) {
  if (required.length < minimum) {
    fail(`${label}: the core list has ${required.length}, need at least ${minimum}`)
  }
  if (new Set(required).size !== required.length) {
    fail(`${label}: duplicate ids in the core list`)
  }
  for (const id of required) {
    if (!present.has(id)) fail(`${label}: core id “${id}” is missing`)
  }
  console.log(`${label}: ${required.length} required, ${present.size} available`)
}

check('verbs', CORE_VERBS, new Set(VERBS.map((item) => item.inf)), 100)
check('nouns', CORE_NOUNS, new Set(NOUNS.map((item) => item.id)), 120)
check(
  'adjectives',
  CORE_ADJECTIVES,
  new Set(ADJECTIVES.map((item) => item.id)),
  80,
)
check('adverbs', CORE_ADVERBS, new Set(ADVERBS.map((item) => item.id)), 30)
check(
  'conjunctions',
  CORE_CONJUNCTIONS,
  new Set(CONJUNCTIONS.map((item) => item.id)),
  20,
)
check(
  'prepositions',
  CORE_PREPOSITIONS,
  new Set(PREPOSITIONS.map((item) => item.id)),
  30,
)

if (problems > 0) {
  console.error(`\n${problems} core coverage problem(s)`)
  process.exit(1)
}
console.log('\nCore coverage passed.')
