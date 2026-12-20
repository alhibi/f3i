import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { VERBS } from '../src/data/verbs'
import { conjugate } from '../src/lib/grammar'
import { matchingExample } from '../src/lib/exampleFrames'
import { reflexiveAlternative, reflexiveForm, reflexiveImperative, verbLemma, withoutReflexiveForm } from '../src/lib/reflexive'
import { TenseCard } from '../src/components/TenseCard'
import { FormLens } from '../src/components/FormLens'
import { VerbDetail } from '../src/screens/VerbDetail'

// Independent reference forms: https://www.duden.de/konjugation/bewerben
// https://www.duden.de/konjugation/interessieren,
// https://www.duden.de/konjugation/wuenschen and
// https://www.duden.de/konjugation/anmelden (consulted 2026-12-07).
// The meanings and the government of the originally reported reflexive verbs:
// https://www.duden.de/rechtschreibung/bewerben
// https://www.duden.de/rechtschreibung/interessieren
const verb = (inf: string) => {
  const found = VERBS.find((item) => item.inf === inf)
  assert.ok(found, `missing ${inf}`)
  return found
}
const bewerben = verb('bewerben')
const interessieren = verb('interessieren')
const wünschen = verb('wünschen')
const anmelden = { ...verb('anmelden'), reflexive: 'acc' as const }
const treffen = verb('treffen')

// This metadata check records the current sense choices. Unlike the dictionary
// fixtures below, it does not establish that every listed meaning must be
// reflexive in every context: some of these verbs also have non-reflexive uses.
const senses: Record<string, 'acc' | 'dat'> = {
  fühlen: 'acc', interessieren: 'acc', erinnern: 'acc', entscheiden: 'acc',
  bewerben: 'acc', wünschen: 'dat', entschuldigen: 'acc', informieren: 'acc',
  freuen: 'acc', ärgern: 'acc', kümmern: 'acc', beeilen: 'acc', erholen: 'acc',
  // The entry teaches sich setzen; the transitive use is a separate sense.
  setzen: 'acc',
}
for (const [inf, expectedCase] of Object.entries(senses)) {
  const item = verb(inf)
  assert.equal(item.reflexive, expectedCase, inf)
  for (const mood of conjugate(item).moods) for (const tense of mood.tenses) {
    assert.equal(tense.forms.length, 6, `${inf} ${tense.id}`)
    tense.forms.forEach((form, person) => {
      const display = reflexiveForm(item, form, person)
      const pronoun = (expectedCase === 'dat'
        ? ['mir', 'dir', 'sich', 'uns', 'euch', 'sich']
        : ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'])[person]
      assert.equal(display.split(' ')[1], pronoun, `${inf} ${tense.id} ${person}`)
      assert.equal(reflexiveForm(item, display, person), display, `${inf} ${tense.id} duplicate`)
      const example = matchingExample(item, tense.id, person, withoutReflexiveForm(item, display, person))
      assert.ok(example, `${inf} ${tense.id} example`)
      assert.equal(example.de.split(/\W+/).filter((word) => word === pronoun).length, 1, example.de)
    })
  }
}

function forms(v: typeof bewerben, tenseId: string): string[] {
  const tense = conjugate(v).moods.flatMap((m) => m.tenses).find((t) => t.id === tenseId)
  assert.ok(tense, `missing ${tenseId}`)
  return tense.forms.map((form, person) => reflexiveForm(v, form, person))
}

const setzen = verb('setzen')
assert.equal(verbLemma(bewerben), 'sich bewerben')
assert.equal(verbLemma(interessieren), 'sich interessieren')
assert.equal(verbLemma(setzen), 'sich setzen')
assert.equal(verbLemma(treffen), 'treffen')
assert.equal(setzen.senses?.length, 2, 'setzen keeps transitive and reflexive senses apart')
assert.deepEqual(forms(setzen, 'ind.praesens'), [
  'setze mich', 'setzt dich', 'setzt sich', 'setzen uns', 'setzt euch', 'setzen sich',
])
assert.equal(forms(setzen, 'ind.perfekt')[0], 'habe mich gesetzt')
assert.equal(reflexiveImperative(setzen, 'setz', 'du'), 'setz dich')
assert.equal(reflexiveImperative(setzen, 'setzen Sie', 'sie'), 'setzen Sie sich')
assert.equal(
  matchingExample(setzen, 'ind.praesens', 0, withoutReflexiveForm(setzen, forms(setzen, 'ind.praesens')[0], 0))?.de,
  'Ich setze mich auf den Stuhl.',
)
assert.deepEqual(forms(bewerben, 'ind.praesens'), [
  'bewerbe mich', 'bewirbst dich', 'bewirbt sich', 'bewerben uns', 'bewerbt euch', 'bewerben sich',
])
assert.deepEqual(forms(interessieren, 'ind.praesens'), [
  'interessiere mich', 'interessierst dich', 'interessiert sich', 'interessieren uns', 'interessiert euch', 'interessieren sich',
])
assert.deepEqual(forms(bewerben, 'ind.perfekt'), [
  'habe mich beworben', 'hast dich beworben', 'hat sich beworben', 'haben uns beworben', 'habt euch beworben', 'haben sich beworben',
])
// Duden's perfect paradigm for interessieren, not generated from the tested
// present tense: both verbs named in the report must survive compound tenses.
assert.deepEqual(forms(interessieren, 'ind.perfekt'), [
  'habe mich interessiert', 'hast dich interessiert', 'hat sich interessiert', 'haben uns interessiert', 'habt euch interessiert', 'haben sich interessiert',
])
assert.deepEqual(forms(bewerben, 'ind.futur1'), [
  'werde mich bewerben', 'wirst dich bewerben', 'wird sich bewerben', 'werden uns bewerben', 'werdet euch bewerben', 'werden sich bewerben',
])
const expectedFirstPerson: Record<string, string> = {
  'ind.praesens': 'bewerbe mich',
  'ind.perfekt': 'habe mich beworben',
  'ind.praeteritum': 'bewarb mich',
  'ind.plusquamperfekt': 'hatte mich beworben',
  'ind.futur1': 'werde mich bewerben',
  'ind.futur2': 'werde mich beworben haben',
  'k1.praesens': 'bewerbe mich',
  'k1.perfekt': 'habe mich beworben',
  'k1.futur1': 'werde mich bewerben',
  'k1.futur2': 'werde mich beworben haben',
  'k2.praeteritum': 'bewürbe mich',
  'k2.plusquamperfekt': 'hätte mich beworben',
  'k2.futur1': 'würde mich bewerben',
  'k2.futur2': 'würde mich beworben haben',
}
for (const [tense, expected] of Object.entries(expectedFirstPerson)) {
  assert.equal(forms(bewerben, tense)[0], expected, tense)
}
assert.deepEqual(forms(wünschen, 'ind.praesens'), [
  'wünsche mir', 'wünschst dir', 'wünscht sich', 'wünschen uns', 'wünscht euch', 'wünschen sich',
])
assert.equal(forms(anmelden, 'ind.praesens')[0], 'melde mich an')
assert.equal(forms(anmelden, 'ind.perfekt')[0], 'habe mich angemeldet')
assert.equal(reflexiveImperative(bewerben, 'bewirb', 'du'), 'bewirb dich')
assert.equal(reflexiveImperative(bewerben, 'bewerbt', 'ihr'), 'bewerbt euch')
assert.equal(reflexiveImperative(bewerben, 'bewerben Sie', 'sie'), 'bewerben Sie sich')
assert.equal(reflexiveImperative(wünschen, 'wünsch', 'du'), 'wünsch dir')
assert.equal(reflexiveImperative(anmelden, 'melde an', 'du'), 'melde dich an')
assert.equal(reflexiveImperative(anmelden, 'melden Sie an', 'sie'), 'melden Sie sich an')
assert.equal(reflexiveAlternative(bewerben, 'würde bewerben', 1), 'würdest dich bewerben')
assert.equal(reflexiveAlternative(bewerben, 'würde bewerben', 5), 'würden sich bewerben')
assert.equal(reflexiveForm(treffen, 'treffe', 0), 'treffe')
assert.equal(reflexiveImperative(treffen, 'triff', 'du'), 'triff')

// Rendering is tested at the same boundaries that supply the visible form and lens.
const mood = conjugate(bewerben).moods[0]
const present = mood.tenses.find((t) => t.id === 'ind.praesens')!
const card = renderToStaticMarkup(createElement(TenseCard, { verb: bewerben, tense: present, onOpen: () => {} }))
assert.match(card, /aria-label="ich bewerbe mich/)
assert.match(card, /aria-label="du bewirbst dich/)
assert.match(card, /class="de-part de-part--pron">mich<\/span>/)
const lens = renderToStaticMarkup(createElement(FormLens, { verb: bewerben, mood, tense: present, person: 0, onPerson: () => {}, onClose: () => {} }))
const detailText = renderToStaticMarkup(createElement(VerbDetail, { verb: bewerben, saved: false, onToggleSaved: () => {}, onBack: () => {} })).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
assert.match(detailText, /bewirb dich/)
assert.match(detailText, /bewerben Sie sich/)
assert.match(lens, /Ich bewerbe mich um die Stelle\./)
assert.doesNotMatch(lens, /mich mich/)

// Verify the actual rendered card and lens for the other reported verb as
// well. Duden documents sich interessieren für + accusative and distinguishes
// it from the transitive sense "das Buch interessiert mich".
const interestMood = conjugate(interessieren).moods[0]
const interestPresent = interestMood.tenses.find((t) => t.id === 'ind.praesens')!
const interestCard = renderToStaticMarkup(createElement(TenseCard, { verb: interessieren, tense: interestPresent, onOpen: () => {} }))
assert.match(interestCard, /aria-label="ich interessiere mich/)
assert.match(interestCard, /aria-label="du interessierst dich/)
const interestLens = renderToStaticMarkup(createElement(FormLens, { verb: interessieren, mood: interestMood, tense: interestPresent, person: 0, onPerson: () => {}, onClose: () => {} }))
assert.match(interestLens, /Ich interessiere mich für Kunst\./)
assert.doesNotMatch(interestLens, /mich mich/)
const displayed = reflexiveForm(bewerben, present.forms[0], 0)
assert.equal(withoutReflexiveForm(bewerben, displayed, 0), 'bewerbe')
assert.equal(matchingExample(bewerben, present.id, 0, withoutReflexiveForm(bewerben, displayed, 0))?.de, 'Ich bewerbe mich um die Stelle.')
console.log('Reflexive reference checks passed.')
