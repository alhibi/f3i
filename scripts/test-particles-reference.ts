import assert from 'node:assert/strict'
import { getPreposition } from '../src/data/prepositions'
import { getAdverb } from '../src/data/adverbs'
import { getConjunction } from '../src/data/conjunctions'
import { CONJUNCTION_KIND_META } from '../src/lib/conjunctions'

// Reference rules: Duden, Komma (D 105/108): punctuation is optional
// between independent main clauses with und/oder and either–or, whereas
// aber separates adversative parts: https://www.duden.de/sprachwissen/rechtschreibregeln/komma
// Duden, ab: temporal expressions without an article may also take accusative:
// https://www.duden.de/rechtschreibung/ab_Praeposition
// Dartmouth, two-way prepositions: parken denotes location (dative):
// https://germanstudiesdepartmenaluser.host.dartmouth.edu/Prepositions/Prepositions.html
// Duden, als ob: both Konjunktiv I and II can express unreal comparison:
// https://www.duden.de/sprachwissen/sprachratgeber/Nebensatze-mit-als-ob-als-wenn-wie-wenn
// Duden Grundwissen Grammatik, example 12-5: Obwohl sie krank ist, kommt sie
// (trotzdem) zur Arbeit. Trotzdem is possible within the main clause.
// https://download.fimsschools.com/german/Duden%20Grundwissen%20Grammatik%20Fit%20f%C3%BCr%20den%20Bachelor.pdf
// Duden and DWDS list handeln von/über for a book's subject:
// https://www.dwds.de/wb/handeln

const hinter = getPreposition('hinter')!
assert.equal(hinter.wechsel?.wo.de, 'Der Parkplatz liegt hinter dem Gebäude.')
assert.equal(hinter.wechsel?.wohin.de, 'Ich stelle das Auto hinter das Gebäude.')
assert.equal(hinter.senses[0].compare?.de, 'Ich stelle das Auto hinter das Gebäude.')
const inPrep = getPreposition('in')!
assert.match(inPrep.mistakes[0].why, /حركة داخلها/)
const ab = getPreposition('ab')!
assert.match(ab.caseNote, /Akkusativ/)
assert.match(ab.caseNote, /ab kommenden Montag/)
assert.match(ab.note ?? '', /للماضي أو المستقبل/)

const trotzdem = getAdverb('trotzdem')!
assert.match(trotzdem.mistakes[0].why, /Obwohl es regnet, gehen wir trotzdem/)
assert.equal(trotzdem.mistakes[0].right, 'Es regnet, trotzdem gehen wir.')
const deshalb = getAdverb('deshalb')!
assert.match(deshalb.cohesion ?? '', /جملة سبب مع weil/)
assert.equal(deshalb.mistakes[0].right, 'Es regnet, deshalb bleiben wir drinnen.')
assert.equal(getAdverb('worueber')!.senses[1].example.ar, 'ما موضوع الكتاب؟')
assert.equal(getAdverb('angeblich')!.senses[0].example.ar, 'يُقال إنه أعاد المال.')
assert.equal(getAdverb('inzwischen')!.mistakes[0].right, 'Inzwischen bin ich angekommen.')
assert.match(getAdverb('sehr')!.note ?? '', /Ich mag das sehr/)

for (const id of ['entweder-oder', 'weder-noch', 'sowohl-als-auch']) {
  assert.match(getConjunction(id)!.punctuation, /جائزة وليست لازمة/, id)
}
assert.match(getConjunction('aber')!.punctuation, /klein, aber stark/)
assert.match(getConjunction('obwohl')!.mistakes[0].why, /gehen wir trotzdem/)
assert.match(getConjunction('als-ob')!.mistakes[0].why, /Konjunktiv I/)
assert.match(CONJUNCTION_KIND_META.coordinating.rule, /بحسب الأداة/)

console.log('Particle reference fixtures passed (prepositions, adverbs, conjunctions).')
