import { VERBS } from '../src/data/verbs'
import { SECOND_EXAMPLES } from '../src/data/verbSecondExamples'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const byInf = new Map(VERBS.map((verb) => [verb.inf, verb]))
const germanEnd = /[.!?]$/
const arabicEnd = /[.!؟]$/

for (const [inf, example] of Object.entries(SECOND_EXAMPLES)) {
  const verb = byInf.get(inf)
  if (!verb) {
    fail(`second example for unknown verb “${inf}”`)
    continue
  }
  if (!Array.isArray(example) || example.length !== 2) {
    fail(`${inf}: second example must be a German/Arabic pair`)
    continue
  }
  const [de, ar] = example
  if (!de.trim() || !ar.trim()) fail(`${inf}: empty second example`)
  if (!germanEnd.test(de.trim())) fail(`${inf}: German lacks punctuation`)
  if (!arabicEnd.test(ar.trim())) fail(`${inf}: Arabic lacks punctuation`)
  if (/\s{2,}/.test(de) || /\s{2,}/.test(ar)) fail(`${inf}: double space`)
  if (de === verb.ex[0]) fail(`${inf}: second example repeats the first`)
  if (ar === verb.ex[1]) fail(`${inf}: second Arabic repeats the first`)
  if (verb.ex2?.[0] !== de || verb.ex2?.[1] !== ar) {
    fail(`${inf}: the verb does not carry the second example`)
  }
}

for (const verb of VERBS) {
  if (!verb.ex2 && SECOND_EXAMPLES[verb.inf]) {
    fail(`${verb.inf}: second example not attached`)
  }
}

const covered = VERBS.filter((verb) => verb.ex2).length
if (covered < 50) fail(`only ${covered} verbs have a second example`)

console.log(`verb second examples: ${covered}/${VERBS.length}`)
if (problems > 0) {
  console.error(`${problems} problem(s)`)
  process.exit(1)
}
console.log('verb second examples passed')
