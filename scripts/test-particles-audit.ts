import assert from 'node:assert/strict'
import { CONJUNCTIONS } from '../src/data/conjunctions'
import { ADVERBS } from '../src/data/adverbs'
import { PREPOSITIONS } from '../src/data/prepositions'
import type { Adverb } from '../src/lib/adverbTypes'
import type { Conjunction } from '../src/lib/conjunctionTypes'
import type { Preposition } from '../src/lib/prepTypes'

/**
 * Reference audit for the three particle tabs: prepositions, adverbs and
 * conjunctions. Structural checks cover every entry and every displayed field;
 * the linguistic fixtures below are selected cases whose expected value was
 * checked independently, not generated from the data under test.
 *
 * Sources for the grammar decisions exercised here (consulted 2026-12-07):
 * - Duden, „Präpositionen“: case government of während/wegen/trotz/statt and
 *   the Dativ tendency in speech.
 *   https://www.duden.de/sprachwissen/sprachratgeber/Pr%C3%A4positionen
 * - Grammis (IDS), agent phrases in the passive: von for the initiating person,
 *   durch for means/cause/intermediary; durch + persons is possible when the
 *   person is presented as an intermediary.
 *   https://grammis.ids-mannheim.de/systematische-grammatik/1361
 * - mein-deutschbuch, Finalsätze: damit is always possible, also with identical
 *   subjects; um … zu is the preferred shorter form with the same subject.
 *   https://mein-deutschbuch.de/finalsaetze
 * - Duden, „Die Konjunktion obwohl“: subordinating clause, verb final; dennoch
 *   is an independent Konjunktionaladverb and can accompany it in the main
 *   clause.
 *   https://www.duden.de/sprachwissen/sprachratgeber/Die-Konjunktion-%E2%80%9Eobwohl%E2%80%9C
 * - Deutsche Grammatik 2.0, konzessive Satzverbindung: trotzdem/dennoch as the
 *   main-clause counterpart of obwohl.
 *   https://deutschegrammatik2.de/komplexer-satz/ubersatzverbindung/satzverbindung-obwohl
 *
 * The fixtures assert editorial decisions recorded in this repository. They do
 * not by themselves prove that every sentence in the three tabs is idiomatic;
 * the structural pass only proves that no entry is missing a required field.
 */

const byId = <T extends { id: string }>(items: T[], id: string): T => {
  const found = items.find((item) => item.id === id)
  assert.ok(found, `missing entry: ${id}`)
  return found
}

const nonEmpty = (value: unknown, label: string) => {
  assert.equal(typeof value, 'string', `${label}: not a string`)
  assert.ok((value as string).trim().length > 0, `${label}: empty`)
}

const arabicNonEmpty = (value: unknown, label: string) => {
  nonEmpty(value, label)
  assert.match(value as string, /[\u0600-\u06FF]/, `${label}: no Arabic letters`)
}

const germanNonEmpty = (value: unknown, label: string) => {
  nonEmpty(value, label)
  assert.match(value as string, /[A-Za-zÄÖÜäöüß]/, `${label}: no German letters`)
}

function duplicateIds(items: { id: string }[], label: string) {
  const seen = new Set<string>()
  for (const item of items) {
    assert.ok(!seen.has(item.id), `${label}: duplicate id ${item.id}`)
    seen.add(item.id)
  }
}

/* ── Structural coverage: every entry, every displayed field ───────────── */

assert.equal(PREPOSITIONS.length, 42, 'preposition count')
assert.deepEqual(
  [...new Set(PREPOSITIONS.map((item) => item.group))].sort(),
  ['akk', 'dat', 'gen', 'wechsel'],
  'preposition groups',
)
assert.equal(PREPOSITIONS.filter((item) => item.group === 'wechsel').length, 9)
assert.equal(PREPOSITIONS.filter((item) => item.group === 'akk').length, 8)
assert.equal(PREPOSITIONS.filter((item) => item.group === 'dat').length, 14)
assert.equal(PREPOSITIONS.filter((item) => item.group === 'gen').length, 11)
duplicateIds(PREPOSITIONS, 'prepositions')

let prepSenses = 0
let prepExamples = 0
let prepCompares = 0
let prepWechselPairs = 0
let prepGovernment = 0
let prepContrasts = 0
let prepMistakes = 0
let prepContractions = 0
for (const prep of PREPOSITIONS) {
  const label = `preposition ${prep.id}`
  germanNonEmpty(prep.lemma, `${label} lemma`)
  arabicNonEmpty(prep.gloss, `${label} gloss`)
  arabicNonEmpty(prep.caseNote, `${label} caseNote`)
  if (prep.note) arabicNonEmpty(prep.note, `${label} note`)
  assert.ok(prep.senses.length > 0, `${label}: no senses`)
  for (const [index, sense] of prep.senses.entries()) {
    const senseLabel = `${label} sense ${index}`
    arabicNonEmpty(sense.ar, `${senseLabel} ar`)
    germanNonEmpty(sense.de, `${senseLabel} de`)
    germanNonEmpty(sense.example.de, `${senseLabel} example de`)
    arabicNonEmpty(sense.example.ar, `${senseLabel} example ar`)
    prepSenses += 1
    prepExamples += 1
    if (sense.compare) {
      arabicNonEmpty(sense.compare.label, `${senseLabel} compare label`)
      germanNonEmpty(sense.compare.de, `${senseLabel} compare de`)
      arabicNonEmpty(sense.compare.ar, `${senseLabel} compare ar`)
      prepCompares += 1
    }
  }
  if (prep.wechsel) {
    germanNonEmpty(prep.wechsel.wo.de, `${label} wechsel.wo de`)
    arabicNonEmpty(prep.wechsel.wo.ar, `${label} wechsel.wo ar`)
    germanNonEmpty(prep.wechsel.wohin.de, `${label} wechsel.wohin de`)
    arabicNonEmpty(prep.wechsel.wohin.ar, `${label} wechsel.wohin ar`)
    prepWechselPairs += 1
  }
  assert.ok(prep.government.length > 0, `${label}: no government`)
  for (const item of prep.government) {
    nonEmpty(item.pattern, `${label} government pattern`)
    arabicNonEmpty(item.ar, `${label} government ar`)
    prepGovernment += 1
  }
  assert.ok(prep.contrasts.length > 0, `${label}: no contrasts`)
  for (const item of prep.contrasts) {
    nonEmpty(item.other, `${label} contrast other`)
    arabicNonEmpty(item.diff, `${label} contrast diff`)
    prepContrasts += 1
  }
  assert.ok(prep.mistakes.length > 0, `${label}: no mistakes`)
  for (const item of prep.mistakes) {
    germanNonEmpty(item.wrong, `${label} mistake wrong`)
    germanNonEmpty(item.right, `${label} mistake right`)
    assert.notEqual(item.wrong, item.right, `${label}: mistake wrong equals right`)
    arabicNonEmpty(item.why, `${label} mistake why`)
    prepMistakes += 1
  }
  for (const item of prep.contractions ?? []) {
    nonEmpty(item.short, `${label} contraction short`)
    nonEmpty(item.full, `${label} contraction full`)
    prepContractions += 1
  }
}

assert.equal(ADVERBS.length, 39, 'adverb count')
assert.deepEqual(
  [...new Set(ADVERBS.map((item) => item.group))].sort(),
  ['cause', 'connective', 'degree', 'frequency', 'manner', 'place', 'pronominal', 'sentence', 'time'],
  'adverb groups',
)
duplicateIds(ADVERBS, 'adverbs')

let adverbSenses = 0
let adverbExamples = 0
let adverbStructures = 0
let adverbContrasts = 0
let adverbMistakes = 0
for (const adverb of ADVERBS) {
  const label = `adverb ${adverb.id}`
  germanNonEmpty(adverb.lemma, `${label} lemma`)
  arabicNonEmpty(adverb.gloss, `${label} gloss`)
  arabicNonEmpty(adverb.semantic, `${label} semantic`)
  arabicNonEmpty(adverb.syntax, `${label} syntax`)
  arabicNonEmpty(adverb.position, `${label} position`)
  arabicNonEmpty(adverb.scope, `${label} scope`)
  if (adverb.note) arabicNonEmpty(adverb.note, `${label} note`)
  if (adverb.cohesion) arabicNonEmpty(adverb.cohesion, `${label} cohesion`)
  assert.ok(adverb.senses.length > 0, `${label}: no senses`)
  for (const [index, sense] of adverb.senses.entries()) {
    const senseLabel = `${label} sense ${index}`
    arabicNonEmpty(sense.ar, `${senseLabel} ar`)
    germanNonEmpty(sense.de, `${senseLabel} de`)
    germanNonEmpty(sense.example.de, `${senseLabel} example de`)
    arabicNonEmpty(sense.example.ar, `${senseLabel} example ar`)
    adverbSenses += 1
    adverbExamples += 1
    if (sense.compare) {
      arabicNonEmpty(sense.compare.label, `${senseLabel} compare label`)
      germanNonEmpty(sense.compare.de, `${senseLabel} compare de`)
      arabicNonEmpty(sense.compare.ar, `${senseLabel} compare ar`)
      adverbExamples += 1
    }
  }
  assert.ok(adverb.structures.length > 0, `${label}: no structures`)
  for (const item of adverb.structures) {
    nonEmpty(item.pattern, `${label} structure pattern`)
    arabicNonEmpty(item.ar, `${label} structure ar`)
    adverbStructures += 1
  }
  assert.ok(adverb.contrasts.length > 0, `${label}: no contrasts`)
  for (const item of adverb.contrasts) {
    nonEmpty(item.other, `${label} contrast other`)
    arabicNonEmpty(item.diff, `${label} contrast diff`)
    adverbContrasts += 1
  }
  assert.ok(adverb.mistakes.length > 0, `${label}: no mistakes`)
  for (const item of adverb.mistakes) {
    germanNonEmpty(item.wrong, `${label} mistake wrong`)
    germanNonEmpty(item.right, `${label} mistake right`)
    assert.notEqual(item.wrong, item.right, `${label}: mistake wrong equals right`)
    arabicNonEmpty(item.why, `${label} mistake why`)
    adverbMistakes += 1
  }
  if (adverb.gradation) {
    for (const form of [adverb.gradation.positive, adverb.gradation.comparative, adverb.gradation.superlative]) {
      germanNonEmpty(form, `${label} gradation`)
    }
  }
  if (adverb.pronominal) {
    nonEmpty(adverb.pronominal.thing, `${label} pronominal thing`)
    nonEmpty(adverb.pronominal.person, `${label} pronominal person`)
    germanNonEmpty(adverb.pronominal.example.de, `${label} pronominal example de`)
    arabicNonEmpty(adverb.pronominal.example.ar, `${label} pronominal example ar`)
  }
}

assert.equal(CONJUNCTIONS.length, 46, 'conjunction count')
assert.deepEqual(
  CONJUNCTIONS.reduce<Record<string, number>>((counts, item) => {
    counts[item.kind] = (counts[item.kind] ?? 0) + 1
    return counts
  }, {}),
  { coordinating: 6, subordinating: 22, double: 7, adverbial: 11 },
  'conjunction kinds',
)
duplicateIds(CONJUNCTIONS, 'conjunctions')

let conjunctionExamples = 0
let conjunctionContrastExamples = 0
let conjunctionContrasts = 0
let conjunctionMistakes = 0
for (const conjunction of CONJUNCTIONS) {
  const label = `conjunction ${conjunction.id}`
  germanNonEmpty(conjunction.lemma, `${label} lemma`)
  arabicNonEmpty(conjunction.gloss, `${label} gloss`)
  arabicNonEmpty(conjunction.job, `${label} job`)
  arabicNonEmpty(conjunction.logic, `${label} logic`)
  arabicNonEmpty(conjunction.order, `${label} order`)
  arabicNonEmpty(conjunction.punctuation, `${label} punctuation`)
  if (conjunction.note) arabicNonEmpty(conjunction.note, `${label} note`)
  if (conjunction.pattern) nonEmpty(conjunction.pattern, `${label} pattern`)
  assert.ok(conjunction.examples.length > 0, `${label}: no examples`)
  for (const [index, example] of conjunction.examples.entries()) {
    germanNonEmpty(example.de, `${label} example ${index} de`)
    arabicNonEmpty(example.ar, `${label} example ${index} ar`)
    arabicNonEmpty(example.order, `${label} example ${index} order`)
    conjunctionExamples += 1
  }
  assert.ok(conjunction.contrasts.length > 0, `${label}: no contrasts`)
  for (const item of conjunction.contrasts) {
    nonEmpty(item.other, `${label} contrast other`)
    arabicNonEmpty(item.diff, `${label} contrast diff`)
    conjunctionContrasts += 1
    if (item.example) {
      germanNonEmpty(item.example.de, `${label} contrast example de`)
      arabicNonEmpty(item.example.ar, `${label} contrast example ar`)
      arabicNonEmpty(item.example.order, `${label} contrast example order`)
      conjunctionContrastExamples += 1
    }
  }
  assert.ok(conjunction.mistakes.length > 0, `${label}: no mistakes`)
  for (const item of conjunction.mistakes) {
    germanNonEmpty(item.wrong, `${label} mistake wrong`)
    germanNonEmpty(item.right, `${label} mistake right`)
    assert.notEqual(item.wrong, item.right, `${label}: mistake wrong equals right`)
    arabicNonEmpty(item.why, `${label} mistake why`)
    conjunctionMistakes += 1
  }
}

/* ── Linguistic fixtures for the corrected entries ─────────────────────── */

const prep = (id: string): Preposition => byId(PREPOSITIONS, id)
const adverb = (id: string): Adverb => byId(ADVERBS, id)
const conjunction = (id: string): Conjunction => byId(CONJUNCTIONS, id)

// hinter: German stellen is "to put/place", not "to park"; the Arabic must not
// add a meaning the verb does not have. (Duden, stellen.)
const hinter = prep('hinter')
assert.equal(hinter.wechsel?.wohin.ar, 'أضع السيارة خلف المبنى.')
assert.equal(
  hinter.senses[0].compare?.ar,
  'أضع السيارة خلف المبنى.',
)

// aus + material: Arabic takes the definite article in this predicate.
const aus = prep('aus')
assert.equal(aus.senses[1].example.de, 'Der Tisch ist aus Holz.')
assert.equal(aus.senses[1].example.ar, 'الطاولة مصنوعة من الخشب.')

// Government glosses must be complete Arabic, not a dangling "في حب".
const inPrep = prep('in')
assert.equal(
  inPrep.government.find((item) => item.pattern.startsWith('sich verlieben'))?.ar,
  'يقع في حبّ شخص',
)

// Passive agent: von is the default for the initiating person, but durch can
// name a person as intermediary (Grammis); neither note may deny that.
assert.match(prep('durch').note ?? '', /وسيط/)
assert.doesNotMatch(prep('durch').note ?? '', /لا شخصًا/)
assert.match(
  prep('durch').contrasts.find((item) => item.other === 'von')?.diff ?? '',
  /وسيط/,
)

// nach: zu is the direction preposition for people/institutions, but nach is
// not banned with persons altogether (fragen nach, rufen nach).
const nachWhy = prep('nach').mistakes[0].why
assert.match(nachWhy, /zu \+ Dativ/)
assert.match(nachWhy, /fragen nach/)
assert.doesNotMatch(nachWhy, /nach لا تستخدم مع الأشخاص/)

// jetzt: the old fixture called a correct sentence a mistake. The replacement
// is a genuine Vorfeld word-order error, with the semantic contrast left to the
// explanation.
const jetztMistake = adverb('jetzt').mistakes[0]
assert.equal(jetztMistake.wrong, 'Jetzt ich bin in Berlin angekommen.')
assert.equal(jetztMistake.right, 'Gerade bin ich in Berlin angekommen.')
assert.match(jetztMistake.why, /Vorfeld/)

// damit: um … zu is preferred with the same subject, but damit remains
// grammatical (mein-deutschbuch); only different subjects require damit.
const damit = conjunction('damit')
assert.match(damit.note ?? '', /يجوز damit/)
assert.doesNotMatch(damit.note ?? '', /فاعل واحد ← um … zu؛ فاعلان مختلفان ← damit/)
assert.match(damit.contrasts[0].diff, /يجوز damit/)

// dennoch: it is a Konjunktionaladverb, not a subordinating conjunction, but
// obwohl + dennoch in the main clause is a valid emphatic combination.
const dennoch = conjunction('dennoch')
const dennochObwohl = dennoch.contrasts.find((item) => item.other === 'obwohl')
assert.ok(dennochObwohl, 'dennoch/obwohl contrast')
assert.match(dennochObwohl.diff, /يمكن أن يرد dennoch/)
assert.doesNotMatch(dennochObwohl.diff, /لا تجمع/)

// doch: the previous mistake marked a possible emphatic inversion as wrong.
// The fixture now uses an unambiguous verb-final error instead.
const dochMistake = conjunction('doch').mistakes[0]
assert.equal(dochMistake.wrong, 'Ich habe es versucht, doch es nicht geklappt hat.')
assert.equal(dochMistake.right, 'Ich habe es versucht, doch es hat nicht geklappt.')
assert.match(dochMistake.why, /الفعل المصرّف يبقى ثانيًا/)

// Positive reference paradigms that must stay intact while editing the tabs.
const prepCases: Array<[string, string]> = [
  ['waehrend', 'Während des Unterrichts darf man nicht telefonieren.'],
  ['wegen', 'Wegen des Sturms fällt der Zug aus.'],
  ['trotz', 'Trotz des Regens gingen wir spazieren.'],
  ['statt', 'Statt eines Autos kauften sie Fahrräder.'],
  ['entlang', 'Wir gehen den Fluss entlang.'],
  ['gegenueber', 'Die Post ist gegenüber dem Rathaus.'],
  ['zufolge', 'Dem Bericht zufolge ist die Straße gesperrt.'],
  ['mangels', 'Mangels konkreter Beweise wurde das Verfahren eingestellt.'],
]
for (const [id, sentence] of prepCases) {
  assert.equal(prep(id).senses[0].example.de, sentence, `${id} reference example`)
}

const adverbCases: Array<[string, string]> = [
  ['bald', 'Der Zug kommt bald.'],
  ['damals', 'Damals gab es kein Internet.'],
  ['gern', 'Ich lese gern.'],
  ['kaum', 'Ich kann kaum stehen.'],
  ['sehr', 'Das ist sehr wichtig.'],
  ['deshalb', 'Es regnet, deshalb bleiben wir drinnen.'],
]
for (const [id, sentence] of adverbCases) {
  assert.equal(adverb(id).senses[0].example.de, sentence, `${id} reference example`)
}

const conjunctionCases: Array<[string, string]> = [
  ['weil', 'Ich bleibe zu Hause, weil ich krank bin.'],
  ['denn', 'Ich bleibe heute zu Hause, denn ich bin krank.'],
  ['obwohl', 'Obwohl es regnet, gehen wir spazieren.'],
  ['wenn', 'Wenn ich Zeit habe, lese ich.'],
  ['als', 'Als ich ein Kind war, wohnten wir in Hamburg.'],
  ['damit', 'Ich spreche langsam, damit du mich verstehst.'],
  ['je-desto', 'Je mehr ich übe, desto sicherer werde ich.'],
  ['weder-noch', 'Ich habe weder Zeit noch Geld.'],
]
for (const [id, sentence] of conjunctionCases) {
  assert.equal(conjunction(id).examples[0].de, sentence, `${id} reference example`)
}

// A mistake entry must not present the corrected sentence as the error, and
// every right-hand side must be recognisably German.
for (const item of [...PREPOSITIONS, ...ADVERBS, ...CONJUNCTIONS]) {
  for (const mistake of item.mistakes) {
    germanNonEmpty(mistake.right, `${item.id} corrected sentence`)
    assert.ok(
      !mistake.right.endsWith(' .'),
      `${item.id}: spacing before the final period`,
    )
  }
}

console.log(
  `Particle audit: ${PREPOSITIONS.length} prepositions (${prepSenses} senses, ` +
    `${prepExamples} sense examples, ${prepCompares} compare examples, ` +
    `${prepWechselPairs} Wechsel wo/wohin pairs, ${prepGovernment} government patterns, ` +
    `${prepContrasts} contrasts, ${prepMistakes} mistakes, ${prepContractions} contractions); ` +
    `${ADVERBS.length} adverbs (${adverbSenses} senses, ${adverbExamples} example pairs, ` +
    `${adverbStructures} structures, ${adverbContrasts} contrasts, ${adverbMistakes} mistakes); ` +
    `${CONJUNCTIONS.length} conjunctions (${conjunctionExamples} examples, ` +
    `${conjunctionContrastExamples} contrast examples, ${conjunctionContrasts} contrasts, ` +
    `${conjunctionMistakes} mistakes).`,
)
