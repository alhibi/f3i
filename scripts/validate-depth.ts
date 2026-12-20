import { ADJECTIVES } from '../src/data/adjectives'
import { ADVERBS } from '../src/data/adverbs'
import { CONJUNCTIONS } from '../src/data/conjunctions'
import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
} from '../src/data/encyclopedia'
import { NOUNS } from '../src/data/nouns'
import { PREPOSITIONS } from '../src/data/prepositions'
import { VERBS } from '../src/data/verbs'
import { adjectiveDeclensionTables } from '../src/data/adjectiveDeclension'
import { nounCases, pluralPattern } from '../src/lib/nouns'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

for (const verb of VERBS) {
  if (!verb.ex2) fail(`${verb.inf}: no second example`)
  if (verb.ex2 && verb.ex2[0] === verb.ex[0]) {
    fail(`${verb.inf}: second example repeats the first`)
  }
  if (verb.ex2 && verb.ex2[1] === verb.ex[1]) {
    fail(`${verb.inf}: second Arabic repeats the first`)
  }
}

const life = VERBS.filter((verb) => verb.life).length
if (life < 40) fail(`life notes: ${life}, need at least 40`)
console.log(`verbs: ${VERBS.length} examples ${VERBS.filter((v) => v.ex2).length} · life ${life}`)

// A few loanwords have one lexical sense in standard German; an invented
// second sense would teach a wrong meaning. Handy (Duden) means only the
// mobile phone; the phone number is Handynummer, not a second sense.
// The same rule applies to these everyday terms: each names one thing in
// standard German, and a split into two "senses" would be invented.
const SINGLE_SENSE_NOUNS = new Set([
  'handy',
  'aufenthaltstitel',
  'buergeramt',
  'vermieter',
  'nebenkosten',
  'arbeitsvertrag',
  'vorstellungsgespraech',
  'haltestelle',
  'auswirkung',
  'massnahme',
  'wandel',
])

for (const noun of NOUNS) {
  const cases = nounCases(noun)
  if (cases.length !== 4) fail(`${noun.id}: ${cases.length} case rows`)
  if (cases.some((row) => !row.singular && !noun.pluralOnly)) {
    fail(`${noun.id}: a case row has no singular`)
  }
  const minSenses = SINGLE_SENSE_NOUNS.has(noun.id) ? 1 : 2
  if (noun.senses.length < minSenses) fail(`${noun.id}: fewer than ${minSenses} senses`)
  const pattern = pluralPattern(noun)
  if (!pattern) fail(`${noun.id}: no plural pattern`)
  if (noun.plural && pattern === 'none') fail(`${noun.id}: plural but pattern none`)
}
console.log(`nouns: ${NOUNS.length} with 4 cases and a plural pattern`)

for (const adjective of ADJECTIVES) {
  const tables = adjectiveDeclensionTables(adjective)
  if (tables.length !== 3) fail(`${adjective.id}: ${tables.length} declension tables`)
  for (const table of tables) {
    if (table.rows.length !== 4) fail(`${adjective.id} ${table.id}: ${table.rows.length} rows`)
    for (const row of table.rows) {
      if (row.cells.length !== 4) {
        fail(`${adjective.id} ${table.id} ${row.label}: ${row.cells.length} cells`)
      }
      if (row.cells.some((cell) => !cell.trim())) {
        fail(`${adjective.id} ${table.id} ${row.label}: empty form`)
      }
    }
  }
}
console.log(`adjectives: ${ADJECTIVES.length} with 3 full declension tables`)

for (const prep of PREPOSITIONS) {
  if (prep.senses.length < 2) fail(`${prep.id}: fewer than two senses`)
}
console.log(`prepositions: ${PREPOSITIONS.length} senses ${PREPOSITIONS.reduce((n, p) => n + p.senses.length, 0)}`)

for (const adverb of ADVERBS) {
  if (adverb.senses.length < 2) fail(`${adverb.id}: fewer than two senses`)
}
console.log(`adverbs: ${ADVERBS.length} senses ${ADVERBS.reduce((n, a) => n + a.senses.length, 0)}`)

for (const conjunction of CONJUNCTIONS) {
  if (conjunction.examples.length < 2) {
    fail(`${conjunction.id}: fewer than two examples`)
  }
  if (conjunction.contrasts.length < 2) {
    fail(`${conjunction.id}: fewer than two contrasts`)
  }
}
console.log(`conjunctions: ${CONJUNCTIONS.length} with 2 examples and 2 contrasts`)

const a1Entries = ENCYCLOPEDIA_ENTRIES.filter((entry) => entry.level === 'A1')
const thinEntries = ENCYCLOPEDIA_ENTRIES.filter(
  (entry) => entry.examples.length < 2,
)
if (thinEntries.length > 0) {
  fail(
    `entries with fewer than two examples: ${thinEntries.length} (${thinEntries.slice(0, 5).map((e) => e.id).join(', ')})`,
  )
}
const a1Scenes = ENCYCLOPEDIA_SCENARIOS.filter((scene) => scene.level === 'A1')
if (a1Scenes.length < 30) fail(`A1 scenarios: ${a1Scenes.length}, need 30`)
console.log(
  `encyclopedia: ${ENCYCLOPEDIA_ENTRIES.length} entries (${a1Entries.length} A1) with two examples, ${a1Scenes.length} A1 scenarios`,
)

if (problems > 0) {
  console.error(`\n${problems} depth problem(s)`)
  process.exit(1)
}
console.log('\nDepth validation passed.')
