import assert from 'node:assert/strict'
import { ADJECTIVES } from '../src/data/adjectives'
import { NOUNS } from '../src/data/nouns'
import { VERBS } from '../src/data/verbs'
import { searchEntries, searchScenarios } from '../src/lib/encyclopediaSearch'
import { verbLemma } from '../src/lib/reflexive'
import { createSearchIndex } from '../src/lib/search'
import { normalize } from '../src/lib/text'

// --- the engine on small fixtures -----------------------------------------

const forms = createSearchIndex([
  { value: 'mail', head: ['E-Mail'], body: ['elektronische Post'] },
  { value: 'sack', head: ['Sack'], body: ['ein Sack'] },
])
assert.deepEqual(forms.search('email'), ['mail'], 'hyphen folds away')
assert.deepEqual(forms.search('E Mail'), ['mail'], 'space matches a hyphen')
assert.deepEqual(forms.search('e-mail'), ['mail'], 'the written form matches')
assert.deepEqual(forms.search('zzzz'), [], 'no invented matches')

const article = createSearchIndex([{ value: 'die', head: ['die'], body: [] }])
assert.deepEqual(article.search('die'), ['die'], 'an article alone stays a query')

const umlaut = createSearchIndex([
  { value: 'k', head: ['kündigen'], body: [] },
])
assert.deepEqual(umlaut.search('kündigen'), ['k'])
assert.deepEqual(umlaut.search('kuendigen'), ['k'], 'ue matches ü')
assert.deepEqual(umlaut.search('kundigen'), ['k'], 'u matches ü')

const arabic = createSearchIndex([
  { value: 'termin', head: ['der Termin'], body: ['موعد'] },
  { value: 'zeit', head: ['die Zeit'], body: ['وقت'] },
])
assert.deepEqual(arabic.search('موعد'), ['termin'])
assert.deepEqual(arabic.search('الموعد'), ['termin'], 'ال folds away')
assert.deepEqual(arabic.search('بالموعد'), ['termin'], 'بال folds away')
assert.deepEqual(arabic.search('لل موعد'), [], 'two tokens must both appear')

const hamza = createSearchIndex([{ value: 'x', head: ['مسؤول'], body: [] }])
assert.deepEqual(hamza.search('مسئول'), ['x'], 'both hamza spellings agree')
assert.deepEqual(hamza.search('مسول'), ['x'], 'the seat may be dropped entirely')
assert.deepEqual(hamza.search('ً'), ['x'], 'a diacritic-only query is empty')

const ranking = createSearchIndex([
  { value: 'body', head: ['etwas'], body: ['Termin im Satz'] },
  { value: 'head', head: ['Termin'], body: [] },
])
assert.deepEqual(ranking.search('Termin'), ['head', 'body'], 'head beats body')

const gloss = createSearchIndex([
  { value: 'word', head: ['der Termin', 'موعد'], body: [] },
  { value: 'phrase', head: ['الموعد يناسبني جيدًا'], body: [] },
])
assert.deepEqual(
  gloss.search('الموعد'),
  ['word', 'phrase'],
  'the exact gloss beats a phrase that starts with the query',
)

const idiom = createSearchIndex([
  { value: 'idiom', head: ['auf dem Schlauch stehen'], body: [] },
  { value: 'other', head: ['auf dem Tisch'], body: [] },
])
assert.equal(idiom.search('Schlauch auf')[0], 'idiom', 'word order is free')
assert.equal(idiom.search('auf dem Schlauch')[0], 'idiom')
assert.equal(idiom.search('auf dem Tisch')[0], 'other')

// --- the real data ---------------------------------------------------------

const verbIndex = createSearchIndex(
  VERBS.map((verb) => ({
    value: verb,
    head: [
      verbLemma(verb),
      verb.inf,
      verb.pres3,
      verb.past3,
      verb.part2,
      verb.ar,
    ],
    body: [verb.ar, verb.level, verb.rektion ?? '', verb.note ?? '', verb.life ?? '', ...verb.ex],
  })),
)
assert(
  verbIndex.search('ging').some((verb) => verb.inf === 'gehen'),
  'a preterite form must find its verb',
)
assert(
  verbIndex.search('gegangen').some((verb) => verb.inf === 'gehen'),
  'a participle must find its verb',
)
assert(
  verbIndex.search('geht').some((verb) => verb.inf === 'gehen'),
  'a present form must find its verb',
)
assert(
  verbIndex.search('sagen').some((verb) => verb.inf === 'sagen'),
  'the infinitive still works',
)

const nounIndex = createSearchIndex(
  NOUNS.map((noun) => ({
    value: noun,
    head: [
      noun.lemma,
      `${noun.article} ${noun.lemma}`,
      noun.plural ?? '',
      noun.genitive,
      noun.ar,
    ],
    body: [
      noun.ar,
      ...noun.senses.flatMap((sense) => [sense.ar, sense.de]),
      ...noun.collocations.flatMap((item) => [item.de, item.ar]),
    ],
  })),
)
assert(
  nounIndex.search('الموعد').some((noun) => normalize(noun.lemma) === 'termin'),
  'the Arabic article must not block the noun',
)
assert(
  nounIndex.search('den Termin').some((noun) => normalize(noun.lemma) === 'termin'),
  'a declined article must not block the noun',
)
assert(
  nounIndex.search('Termine').some((noun) => normalize(noun.lemma) === 'termin'),
  'a plural must find its noun',
)

const adjectiveIndex = createSearchIndex(
  ADJECTIVES.map((adjective) => ({
    value: adjective,
    head: [adjective.id, adjective.ar, adjective.comp, adjective.sup],
    body: [adjective.compAr, adjective.arAgree.m, adjective.arAgree.f],
  })),
)
assert(
  adjectiveIndex.search('groesser').some(
    (adjective) => normalize(adjective.id) === 'gross',
  ),
  'the comparative without umlauts must work',
)
assert(
  adjectiveIndex.search('كبير').some(
    (adjective) => normalize(adjective.id) === 'gross',
  ),
  'the Arabic meaning must work',
)

assert(
  searchEntries('الموعد').some((entry) => entry.id === 'word-termin'),
  'the encyclopedia must find a word through its Arabic gloss',
)
assert.equal(searchEntries('Termin', 'word')[0]?.id, 'word-termin')
assert(
  searchScenarios('موعد').length > 0,
  'scenarios must stay searchable in Arabic',
)
assert.equal(searchEntries('zzzzzz').length, 0)

console.log('search tests passed: engine, verbs, nouns, adjectives, encyclopedia')
