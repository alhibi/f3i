import assert from 'node:assert/strict'
import {
  ENCYCLOPEDIA_ENTRIES,
  TYPE_COUNTS,
} from '../src/data/encyclopedia'
import {
  searchEntries,
  searchScenarios,
} from '../src/lib/encyclopediaSearch'

function firstId(query: string, filter: Parameters<typeof searchEntries>[1] = 'all') {
  return searchEntries(query, filter)[0]?.id
}

assert.equal(firstId('Termin'), 'word-termin')
assert.equal(firstId('der Termin'), 'word-termin')
assert.equal(firstId('kuendigen'), 'word-kuendigen')
assert.equal(firstId('kündigen'), 'word-kuendigen')
assert.equal(firstId('kaese'), 'word-kaese')
assert.equal(firstId('Käse'), 'word-kaese')
assert.equal(firstId('auf dem Schlauch'), 'idiom-schlauch-stehen')

assert(
  searchEntries('ueber').some((entry) => entry.de === 'die Überstunde'),
  'ueber should find Überstunde',
)
assert(
  searchEntries('über').some((entry) => entry.de === 'die Überstunde'),
  'über should find Überstunde',
)
assert.deepEqual(
  searchEntries('straße').map((entry) => entry.id),
  searchEntries('strasse').map((entry) => entry.id),
  'ß and ss should return the same entries in the same order',
)

assert.equal(searchEntries('', 'all').length, ENCYCLOPEDIA_ENTRIES.length)
assert.equal(searchEntries('', 'idiom').length, TYPE_COUNTS.idiom)
assert.equal(searchEntries('', 'word').length, TYPE_COUNTS.word)

const noseIdioms = searchEntries('Nase', 'idiom')
assert(noseIdioms.length > 0, 'Nase should find idioms')
assert(
  noseIdioms.every((entry) => entry.type === 'idiom'),
  'the idiom filter must apply to a search',
)
assert(
  noseIdioms.some((entry) => entry.id === 'idiom-nase-voll'),
  'Nase should find die Nase voll haben',
)

const terminWords = searchEntries('Termin', 'word')
assert(terminWords.length > 0, 'Termin should find words')
assert(
  terminWords.every((entry) => entry.type === 'word'),
  'the word filter must apply to a search',
)

assert.equal(firstId('موعد'), 'word-termin')
assert(
  searchEntries('اعتذار').some(
    (entry) => entry.type === 'redemittel' || entry.type === 'fixed',
  ),
  'an Arabic function query should find communicative entries',
)

assert(searchScenarios('Termin').length > 0, 'scenes should be searchable')
assert(searchScenarios('موعد').length > 0, 'scenes should be searchable in Arabic')
assert.equal(searchEntries('zzzzzz').length, 0)
assert.equal(searchScenarios('zzzzzz').length, 0)

console.log('encyclopedia search tests passed')
