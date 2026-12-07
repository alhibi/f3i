import assert from 'node:assert/strict'
import { ADJECTIVES } from '../src/data/adjectives'
import { NOUNS as ADJECTIVE_NOUNS } from '../src/data/adjectiveNouns'
import { ARTICLES } from '../src/data/articles'
import { NOUNS } from '../src/data/nouns'
import { PRONOUNS } from '../src/data/pronouns'
import { adjectiveDetail } from '../src/lib/adjectives'
import { nounCases } from '../src/lib/nouns'

// Reference data below is transcribed from independent grammatical descriptions;
// it is not calculated from the application’s own paradigms.
// IDS: https://grammis.ids-mannheim.de/progr@mm/4067
// Hueber (irregular adjective stems): https://edit.hueber.de/media/36/Akademie_Deutsch_Adjektivdeklination.pdf
// Duden (müde): https://www.duden.de/deklination/adjektive/muede
const adjectiveForms = [
  ['gut', 'besser', 'am besten', 'guter', 'gute', 'gutes', 'gute'],
  ['groß', 'größer', 'am größten', 'großer', 'große', 'großes', 'große'],
  ['hoch', 'höher', 'am höchsten', 'hoher', 'hohe', 'hohes', 'hohe'],
  ['teuer', 'teurer', 'am teuersten', 'teurer', 'teure', 'teures', 'teure'],
  ['dunkel', 'dunkler', 'am dunkelsten', 'dunkler', 'dunkle', 'dunkles', 'dunkle'],
  ['müde', 'müder', 'am müdesten', 'müder', 'müde', 'müdes', 'müde'],
] as const
for (const [id, comparative, superlative, m, f, n, pl] of adjectiveForms) {
  const adjective = ADJECTIVES.find((item) => item.id === id)
  assert.ok(adjective, `missing adjective ${id}`)
  const { forms } = adjectiveDetail(adjective)
  assert.deepEqual([forms.comparative, forms.superlative, forms.m, forms.f, forms.n, forms.pl],
    [comparative, superlative, m, f, n, pl], id)
}

// IDS noun cases and plural endings: https://grammis.ids-mannheim.de/systematische-grammatik/273
// DWDS lexical forms: https://www.dwds.de/wb/Kollege and https://www.dwds.de/wb/Interesse
const nounForms = [
  ['kollege', ['der Kollege', 'den Kollegen', 'dem Kollegen', 'des Kollegen'], ['die Kollegen', 'die Kollegen', 'den Kollegen', 'der Kollegen']],
  ['herz', ['das Herz', 'das Herz', 'dem Herzen', 'des Herzens'], ['die Herzen', 'die Herzen', 'den Herzen', 'der Herzen']],
  ['name', ['der Name', 'den Namen', 'dem Namen', 'des Namens'], ['die Namen', 'die Namen', 'den Namen', 'der Namen']],
  ['interesse', ['das Interesse', 'das Interesse', 'dem Interesse', 'des Interesses'], ['die Interessen', 'die Interessen', 'den Interessen', 'der Interessen']],
  ['museum', ['das Museum', 'das Museum', 'dem Museum', 'des Museums'], ['die Museen', 'die Museen', 'den Museen', 'der Museen']],
  ['chef', ['der Chef', 'den Chef', 'dem Chef', 'des Chefs'], ['die Chefs', 'die Chefs', 'den Chefs', 'der Chefs']],
] as const
for (const [id, singular, plural] of nounForms) {
  const noun = NOUNS.find((item) => item.id === id)
  assert.ok(noun, `missing noun ${id}`)
  const rows = nounCases(noun)
  assert.deepEqual(rows.map((row) => row.singular), [...singular], `${id} singular`)
  assert.deepEqual(rows.map((row) => row.plural), [...plural], `${id} plural`)
}

// Independent paradigms: IDS https://grammis.ids-mannheim.de/systematische-grammatik/2264
// IDS possessive pronouns: https://grammis.ids-mannheim.de/systematische-grammatik/385
const definite = ARTICLES.find((item) => item.id === 'definite')?.tables.find((table) => table.id === 'definite-paradigm')
assert.ok(definite)
assert.deepEqual(definite.rows.map((row) => row.cells), [
  ['der', 'die', 'das', 'die'], ['den', 'die', 'das', 'die'],
  ['dem', 'der', 'dem', 'den'], ['des', 'der', 'des', 'der'],
])
const possessive = PRONOUNS.find((item) => item.id === 'possessive')?.tables.find((table) => table.id === 'possessive-standalone')
assert.ok(possessive)
assert.deepEqual(possessive.rows.map((row) => row.cells), [
  ['meiner', 'mein(e)s', 'meine', 'meine'], ['meinen', 'mein(e)s', 'meine', 'meine'],
  ['meinem', 'meinem', 'meiner', 'meinen'], ['meines', 'meines', 'meiner', 'meiner'],
])

// Standard noun cases governed by these prepositions: https://de.pons.com/p/wissensecke/grammatik-to-go/praepositionen-mit-genitiv
// Corrected examples use mit/nach, which govern the dative:
// https://grammis.ids-mannheim.de/sgt/2212
for (const [id, sentence] of [
  ['verspaetung', 'Mit dieser Verspätung verpasse ich den Anschluss.'],
  ['frist', 'Mit dieser Frist kommen wir gut aus.'],
  ['ausbildung', 'Mit der Ausbildung beginnt sie im September.'],
  ['missverstaendnis', 'Nach dem Missverständnis kam es zu Streit.'],
  ['hilfe', 'Mit deiner Hilfe schaffe ich das.'],
] as const) {
  const item = NOUNS.find((noun) => noun.id === id)
  assert.ok(item, `missing noun ${id}`)
  assert.ok(item.examples.some((example) => example.kasus === 'dat' && example.de === sentence), id)
}

// Arabic definite spelling of selected manquṣ nouns and a generated sentence.
for (const [key, expected] of [['saenger', 'المغنّي'], ['koch', 'الطاهي'], ['tal', 'الوادي']] as const) {
  assert.equal(ADJECTIVE_NOUNS[key]?.defAr, expected, key)
}
for (const [id, expected] of [
  ['berühmt', 'المغنّي هو الأشهر.'],
] as const) {
  const adjective = ADJECTIVES.find((item) => item.id === id)
  assert.ok(adjective)
  assert.ok(adjectiveDetail(adjective).degrees.flatMap((degree) => degree.examples).some((example) => example.ar === expected), id)
}
const possessiveCategory = PRONOUNS.find((item) => item.id === 'possessive')
assert.ok(possessiveCategory?.position.includes('Das ist meins / meines'))
assert.ok(!possessiveCategory.position.includes('Das ist meiner'))

console.log(`Reference checks passed: ${adjectiveForms.length} adjectives, ${nounForms.length} noun paradigms, 2 determiner/pronoun tables, 5 corrected noun examples, 5 Arabic/pronoun regressions.`)
