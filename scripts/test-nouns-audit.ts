import assert from 'node:assert/strict'
import { getNoun, NOUNS, NOUN_MAP_ORDER } from '../src/data/nouns'
import type { CaseName } from '../src/lib/nounTypes'
import { CASE_ORDER, nounCases } from '../src/lib/nouns'

// Independent reference data for this audit. The forms and meanings below come
// from dictionary entries and grammar references, not from the app's tables:
// Duden declension index: https://www.duden.de/deklination/substantive
// IDS case system: https://grammis.ids-mannheim.de/systematische-grammatik/273
// Duden entries consulted for the corrected fields:
// https://www.duden.de/rechtschreibung/Bewerbung
// https://www.duden.de/rechtschreibung/Brauch
// https://www.duden.de/rechtschreibung/Einladung
// https://www.duden.de/rechtschreibung/Gleis
// https://www.duden.de/rechtschreibung/Bahnsteig
// https://www.duden.de/rechtschreibung/Mahl_Essen
// https://www.duden.de/rechtschreibung/Publikum
// DWDS idiom: https://www.dwds.de/wb/das%20Herz%20auf%20der%20Zunge%20tragen
// DWDS government: https://www.dwds.de/wb/zur%C3%BCckziehen
// DWDS “einen Brauch pflegen”: https://de.thefreedictionary.com/Brauch

type Reference = readonly [id: string, article: string, plural: string | null, genitive: string]

const reference: readonly Reference[] = [
  // Everyday
  ['termin', 'der', 'Termine', 'Termins'],
  ['wohnung', 'die', 'Wohnungen', 'Wohnung'],
  ['zimmer', 'das', 'Zimmer', 'Zimmers'],
  ['schluessel', 'der', 'Schlüssel', 'Schlüssels'],
  ['tasche', 'die', 'Taschen', 'Tasche'],
  ['brot', 'das', 'Brote', 'Brotes'],
  ['einkauf', 'der', 'Einkäufe', 'Einkaufs'],
  ['rechnung', 'die', 'Rechnungen', 'Rechnung'],
  ['bahnhof', 'der', 'Bahnhöfe', 'Bahnhofs'],
  ['verspaetung', 'die', 'Verspätungen', 'Verspätung'],
  ['rezept', 'das', 'Rezepte', 'Rezepts'],
  ['kuehlschrank', 'der', 'Kühlschränke', 'Kühlschranks'],
  ['mahlzeit', 'die', 'Mahlzeiten', 'Mahlzeit'],
  ['geld', 'das', 'Gelder', 'Geldes'],
  ['laerm', 'der', null, 'Lärms'],
  ['moeglichkeit', 'die', 'Möglichkeiten', 'Möglichkeit'],
  ['glueck', 'das', null, 'Glücks'],
  ['schrank', 'der', 'Schränke', 'Schranks'],
  ['arzt', 'der', 'Ärzte', 'Arztes'],
  ['apotheke', 'die', 'Apotheken', 'Apotheke'],
  ['fahrkarte', 'die', 'Fahrkarten', 'Fahrkarte'],
  // Work
  ['arbeit', 'die', 'Arbeiten', 'Arbeit'],
  ['beruf', 'der', 'Berufe', 'Berufs'],
  ['bewerbung', 'die', 'Bewerbungen', 'Bewerbung'],
  ['vertrag', 'der', 'Verträge', 'Vertrags'],
  ['besprechung', 'die', 'Besprechungen', 'Besprechung'],
  ['kollege', 'der', 'Kollegen', 'Kollegen'],
  ['firma', 'die', 'Firmen', 'Firma'],
  ['chef', 'der', 'Chefs', 'Chefs'],
  ['frist', 'die', 'Fristen', 'Frist'],
  ['gehalt', 'das', 'Gehälter', 'Gehalts'],
  ['erfahrung', 'die', 'Erfahrungen', 'Erfahrung'],
  ['antrag', 'der', 'Anträge', 'Antrags'],
  ['abteilung', 'die', 'Abteilungen', 'Abteilung'],
  ['projekt', 'das', 'Projekte', 'Projekts'],
  ['zeugnis', 'das', 'Zeugnisse', 'Zeugnisses'],
  ['aufgabe', 'die', 'Aufgaben', 'Aufgabe'],
  ['sitzung', 'die', 'Sitzungen', 'Sitzung'],
  ['ausbildung', 'die', 'Ausbildungen', 'Ausbildung'],
  ['kuendigung', 'die', 'Kündigungen', 'Kündigung'],
  ['krankmeldung', 'die', 'Krankmeldungen', 'Krankmeldung'],
  ['homeoffice', 'das', null, 'Homeoffice'],
  // Social
  ['freundschaft', 'die', 'Freundschaften', 'Freundschaft'],
  ['nachbar', 'der', 'Nachbarn', 'Nachbarn'],
  ['gesellschaft', 'die', 'Gesellschaften', 'Gesellschaft'],
  ['gespraech', 'das', 'Gespräche', 'Gesprächs'],
  ['einladung', 'die', 'Einladungen', 'Einladung'],
  ['streit', 'der', 'Streite', 'Streits'],
  ['hilfe', 'die', 'Hilfen', 'Hilfe'],
  ['vertrauen', 'das', null, 'Vertrauens'],
  ['respekt', 'der', null, 'Respekts'],
  ['verabredung', 'die', 'Verabredungen', 'Verabredung'],
  ['verhaeltnis', 'das', 'Verhältnisse', 'Verhältnisses'],
  ['gast', 'der', 'Gäste', 'Gastes'],
  ['menge', 'die', 'Mengen', 'Menge'],
  ['mitglied', 'das', 'Mitglieder', 'Mitglieds'],
  ['mensch', 'der', 'Menschen', 'Menschen'],
  ['eltern', 'die', 'Eltern', ''],
  ['leute', 'die', 'Leute', ''],
  ['missverstaendnis', 'das', 'Missverständnisse', 'Missverständnisses'],
  ['meinung', 'die', 'Meinungen', 'Meinung'],
  ['gefuehl', 'das', 'Gefühle', 'Gefühls'],
  ['entschuldigung', 'die', 'Entschuldigungen', 'Entschuldigung'],
  // Culture
  ['sprache', 'die', 'Sprachen', 'Sprache'],
  ['geschichte', 'die', 'Geschichten', 'Geschichte'],
  ['museum', 'das', 'Museen', 'Museums'],
  ['ausstellung', 'die', 'Ausstellungen', 'Ausstellung'],
  ['roman', 'der', 'Romane', 'Romans'],
  ['konzert', 'das', 'Konzerte', 'Konzerts'],
  ['tradition', 'die', 'Traditionen', 'Tradition'],
  ['brauch', 'der', 'Bräuche', 'Brauchs'],
  ['kunst', 'die', 'Künste', 'Kunst'],
  ['publikum', 'das', null, 'Publikums'],
  ['kritik', 'die', 'Kritiken', 'Kritik'],
  ['einfluss', 'der', 'Einflüsse', 'Einflusses'],
  ['thema', 'das', 'Themen', 'Themas'],
  ['interesse', 'das', 'Interessen', 'Interesses'],
  ['name', 'der', 'Namen', 'Namens'],
  ['herz', 'das', 'Herzen', 'Herzens'],
  ['wissen', 'das', null, 'Wissens'],
  ['kultur', 'die', 'Kulturen', 'Kultur'],
  ['film', 'der', 'Filme', 'Films'],
  ['musik', 'die', null, 'Musik'],
  ['feiertag', 'der', 'Feiertage', 'Feiertags'],
  // Core A1
  ['wasser', 'das', 'Wasser', 'Wassers'],
  ['kaffee', 'der', 'Kaffees', 'Kaffees'],
  ['essen', 'das', 'Essen', 'Essens'],
  ['tisch', 'der', 'Tische', 'Tisches'],
  ['stuhl', 'der', 'Stühle', 'Stuhls'],
  ['tuer', 'die', 'Türen', 'Tür'],
  ['fenster', 'das', 'Fenster', 'Fensters'],
  ['haus', 'das', 'Häuser', 'Hauses'],
  ['kueche', 'die', 'Küchen', 'Küche'],
  ['bad', 'das', 'Bäder', 'Bades'],
  ['auto', 'das', 'Autos', 'Autos'],
  ['zug', 'der', 'Züge', 'Zuges'],
  ['bus', 'der', 'Busse', 'Busses'],
  ['fahrrad', 'das', 'Fahrräder', 'Fahrrads'],
  ['strasse', 'die', 'Straßen', 'Straße'],
  ['stadt', 'die', 'Städte', 'Stadt'],
  ['land', 'das', 'Länder', 'Landes'],
  ['schule', 'die', 'Schulen', 'Schule'],
  ['familie', 'die', 'Familien', 'Familie'],
  ['mutter', 'die', 'Mütter', 'Mutter'],
  ['vater', 'der', 'Väter', 'Vaters'],
  ['kind', 'das', 'Kinder', 'Kindes'],
  ['freund', 'der', 'Freunde', 'Freundes'],
  ['tag', 'der', 'Tage', 'Tages'],
  ['woche', 'die', 'Wochen', 'Woche'],
  ['monat', 'der', 'Monate', 'Monats'],
  ['jahr', 'das', 'Jahre', 'Jahres'],
  ['stunde', 'die', 'Stunden', 'Stunde'],
  ['zeit', 'die', 'Zeiten', 'Zeit'],
  ['wetter', 'das', 'Wetter', 'Wetters'],
  // Everyday and body
  ['buch', 'das', 'Bücher', 'Buches'],
  ['zeitung', 'die', 'Zeitungen', 'Zeitung'],
  ['telefon', 'das', 'Telefone', 'Telefons'],
  ['handy', 'das', 'Handys', 'Handys'],
  ['computer', 'der', 'Computer', 'Computers'],
  ['internet', 'das', null, 'Internets'],
  ['bank', 'die', 'Banken', 'Bank'],
  ['konto', 'das', 'Konten', 'Kontos'],
  ['krankenhaus', 'das', 'Krankenhäuser', 'Krankenhauses'],
  ['medikament', 'das', 'Medikamente', 'Medikaments'],
  ['gesundheit', 'die', null, 'Gesundheit'],
  ['koerper', 'der', 'Körper', 'Körpers'],
  ['kopf', 'der', 'Köpfe', 'Kopfes'],
  ['hand', 'die', 'Hände', 'Hand'],
  ['auge', 'das', 'Augen', 'Auges'],
  ['kleidung', 'die', null, 'Kleidung'],
  ['reise', 'die', 'Reisen', 'Reise'],
  ['urlaub', 'der', 'Urlaube', 'Urlaubs'],
  ['hotel', 'das', 'Hotels', 'Hotels'],
  ['restaurant', 'das', 'Restaurants', 'Restaurants'],
  ['versicherung', 'die', 'Versicherungen', 'Versicherung'],
  ['steuer', 'die', 'Steuern', 'Steuer'],
  ['herausforderung', 'die', 'Herausforderungen', 'Herausforderung'],
  ['entwicklung', 'die', 'Entwicklungen', 'Entwicklung'],
  ['verantwortung', 'die', 'Verantwortungen', 'Verantwortung'],
  ['zusammenhang', 'der', 'Zusammenhänge', 'Zusammenhangs'],
  // Everyday life in Germany
  ['krankenkasse', 'die', 'Krankenkassen', 'Krankenkasse'],
  ['aufenthaltstitel', 'der', 'Aufenthaltstitel', 'Aufenthaltstitels'],
  ['anmeldung', 'die', 'Anmeldungen', 'Anmeldung'],
  ['buergeramt', 'das', 'Bürgerämter', 'Bürgeramts'],
  ['kaution', 'die', 'Kautionen', 'Kaution'],
  ['miete', 'die', 'Mieten', 'Miete'],
  ['vermieter', 'der', 'Vermieter', 'Vermieters'],
  ['nebenkosten', 'die', 'Nebenkosten', ''],
  ['lebenslauf', 'der', 'Lebensläufe', 'Lebenslaufs'],
  ['arbeitsvertrag', 'der', 'Arbeitsverträge', 'Arbeitsvertrags'],
  ['vorstellungsgespraech', 'das', 'Vorstellungsgespräche', 'Vorstellungsgesprächs'],
  ['haltestelle', 'die', 'Haltestellen', 'Haltestelle'],
  // Advanced B2
  ['voraussetzung', 'die', 'Voraussetzungen', 'Voraussetzung'],
  ['auswirkung', 'die', 'Auswirkungen', 'Auswirkung'],
  ['anspruch', 'der', 'Ansprüche', 'Anspruchs'],
  ['massnahme', 'die', 'Maßnahmen', 'Maßnahme'],
  ['nachhaltigkeit', 'die', null, 'Nachhaltigkeit'],
  ['mehrwert', 'der', 'Mehrwerte', 'Mehrwerts'],
  ['wahrnehmung', 'die', 'Wahrnehmungen', 'Wahrnehmung'],
  ['bereitschaft', 'die', null, 'Bereitschaft'],
  ['wandel', 'der', null, 'Wandels'],
  ['fortschritt', 'der', 'Fortschritte', 'Fortschritts'],
  ['belastung', 'die', 'Belastungen', 'Belastung'],
  ['verguetung', 'die', 'Vergütungen', 'Vergütung'],
  // Second B2 batch
  ['vorstellung', 'die', 'Vorstellungen', 'Vorstellung'],
  ['untersuchung', 'die', 'Untersuchungen', 'Untersuchung'],
  ['verhandlung', 'die', 'Verhandlungen', 'Verhandlung'],
  ['auswahl', 'die', 'Auswahlen', 'Auswahl'],
  ['begriff', 'der', 'Begriffe', 'Begriffs'],
  ['bereich', 'der', 'Bereiche', 'Bereichs'],
  ['bedingung', 'die', 'Bedingungen', 'Bedingung'],
  ['folge', 'die', 'Folgen', 'Folge'],
  ['rahmen', 'der', 'Rahmen', 'Rahmens'],
  ['genehmigung', 'die', 'Genehmigungen', 'Genehmigung'],
  ['mittel', 'das', 'Mittel', 'Mittels'],
  ['leistung', 'die', 'Leistungen', 'Leistung'],
]

const noun = (id: string) => {
  const found = getNoun(id)
  assert.ok(found, `missing noun ${id}`)
  return found
}
const example = (id: string, kasus: CaseName) => {
  const entry = noun(id)
  const found = entry.examples.find((item) => item.kasus === kasus)
  assert.ok(found, `${id}: missing ${kasus} example`)
  return found
}

// 1. Principal parts: article, nominative plural, genitive singular.
assert.equal(reference.length, 176, 'expected 176 reference nouns')
assert.deepEqual(
  new Set(reference.map(([id]) => id)),
  new Set(NOUNS.map((item) => item.id)),
  'reference list must cover every noun exactly once',
)
for (const [id, article, plural, genitive] of reference) {
  const entry = noun(id)
  assert.equal(entry.article, article, `${id}: article`)
  assert.equal(entry.plural, plural, `${id}: plural`)
  assert.equal(entry.genitive, genitive, `${id}: genitive`)
  assert.equal(
    entry.article,
    { m: 'der', f: 'die', n: 'das' }[entry.gender],
    `${id}: article/gender agreement`,
  )
}

// 2. Case tables that the article-and-ending rule does not produce by itself.
const SINGULAR_COLUMNS: Record<string, string[]> = {
  kollege: ['der Kollege', 'den Kollegen', 'dem Kollegen', 'des Kollegen'],
  nachbar: ['der Nachbar', 'den Nachbarn', 'dem Nachbarn', 'des Nachbarn'],
  mensch: ['der Mensch', 'den Menschen', 'dem Menschen', 'des Menschen'],
  name: ['der Name', 'den Namen', 'dem Namen', 'des Namens'],
  herz: ['das Herz', 'das Herz', 'dem Herzen', 'des Herzens'],
}
for (const [id, expected] of Object.entries(SINGULAR_COLUMNS)) {
  const rows = nounCases(noun(id))
  assert.deepEqual(
    rows.map((row) => row.singular),
    expected,
    `${id}: singular column`,
  )
  assert.deepEqual(
    rows.map((row) => row.kasus),
    CASE_ORDER,
    `${id}: case order`,
  )
}

// An independent copy of the dative-plural rule, so the table is compared
// against the rule rather than against the function that produced it.
const referenceDativePlural = (plural: string) => (/(n|s)$/.test(plural) ? plural : `${plural}n`)

for (const id of ['eltern', 'leute']) {
  const rows = nounCases(noun(id))
  const plural = noun(id).plural
  assert.ok(plural, `${id}: plural-only noun without plural`)
  assert.ok(rows.every((row) => row.singular === null), `${id}: plural-only singular`)
  assert.deepEqual(
    rows.map((row) => row.plural),
    [`die ${plural}`, `die ${plural}`, `den ${referenceDativePlural(plural)}`, `der ${plural}`],
    `${id}: plural column`,
  )
}
const DATIVE_PLURALS: Record<string, string> = {
  termin: 'Terminen',
  einkauf: 'Einkäufen',
  bahnhof: 'Bahnhöfen',
  kuehlschrank: 'Kühlschränken',
  schrank: 'Schränken',
  beruf: 'Berufen',
  vertrag: 'Verträgen',
  kollege: 'Kollegen',
  firma: 'Firmen',
  chef: 'Chefs',
  gehalt: 'Gehältern',
  antrag: 'Anträgen',
  zeugnis: 'Zeugnissen',
  gespraech: 'Gesprächen',
  verhaeltnis: 'Verhältnissen',
  gast: 'Gästen',
  mitglied: 'Mitgliedern',
  museum: 'Museen',
  brauch: 'Bräuchen',
  kunst: 'Künsten',
  einfluss: 'Einflüssen',
  interesse: 'Interessen',
  name: 'Namen',
  herz: 'Herzen',
  leute: 'Leuten',
}
for (const [id, expected] of Object.entries(DATIVE_PLURALS)) {
  const entry = noun(id)
  assert.equal(entry.plural && referenceDativePlural(entry.plural), expected, `${id}: dative plural rule`)
  const dative = nounCases(entry).find((row) => row.kasus === 'dat')
  assert.equal(dative?.plural, `den ${expected}`, `${id}: dative plural row`)
}

// 3. Corrected content: each of these was wrong in a specific, checkable way.
{
  const bewerbung = noun('bewerbung')
  const nom = example('bewerbung', 'nom')
  assert.equal(nom.ar, 'يجب أن يصل الطلب بحلول الجمعة.', 'the translation must keep the full clause and render bis as “by”')
  const gen = example('bewerbung', 'gen')
  assert.equal(gen.de, 'Die Frist der Bewerbung für das Stipendium ist kurz.')
  assert.equal(gen.ar, 'مهلة التقديم للمنحة قصيرة.')
  assert.equal(gen.sense, 2, 'the sentence illustrates the scholarship sense')
  assert.ok(
    bewerbung.collocations.some((item) => item.de === 'eine Bewerbung zurückziehen' && item.ar === 'يسحب الطلب'),
    'withdrawing an application is zurückziehen, not absagen',
  )
  assert.ok(
    !bewerbung.collocations.some((item) => item.de.includes('absagen')),
    'an application is not “abgesagt”; the employer rejects it',
  )
}

{
  const herz = example('herz', 'akk')
  assert.equal(herz.de, 'Sie trägt das Herz auf der Zunge.')
  assert.equal(herz.ar, 'تقول ما في قلبها بلا تحفظ.')
  assert.equal(herz.sense, 3, 'the idiom illustrates the feelings sense')
}

{
  const einladung = example('einladung', 'dat')
  assert.equal(einladung.de, 'In der Einladung ist die Anfahrt beschrieben.')
  assert.equal(einladung.ar, 'في الدعوة وصف لطريق الوصول.')
}

{
  const brauch = example('brauch', 'nom')
  assert.equal(brauch.de, 'Der Brauch wird jedes Jahr im Dorf gepflegt.')
  assert.equal(brauch.ar, 'يُحافظ على هذا التقليد كل عام في القرية.')
}

{
  assert.equal(example('zimmer', 'gen').sense, 1, 'room rent is not the hotel sense')
  assert.equal(example('schrank', 'dat').sense, 1, 'towels are stored in an ordinary cupboard')
  assert.equal(example('einkauf', 'gen').sense, 1, 'purchasing costs are the process, not the department')
  assert.equal(example('verabredung', 'gen').sense, 1, 'the place belongs to the meeting sense')
  assert.equal(example('leute', 'akk').sense, 1, 'people from a course are not a workforce')
  assert.equal(example('frist', 'dat').sense, 1, 'a general deadline, not a statutory one')
  assert.equal(example('frist', 'gen').sense, 1, 'a general deadline, not a statutory one')
  assert.equal(example('einfluss', 'akk').sense, 1, 'an influence on development, not leverage in a decision')
}

{
  assert.equal(example('chef', 'akk').ar, 'أطلب الإذن من المدير.')
  const schluessel = noun('schluessel')
  assert.ok(
    schluessel.derivations.some((item) => item.de === 'aufschließen' && item.ar === 'يفتح بالمفتاح'),
    'aufschließen unlocks with a key',
  )
  const bahnhof = noun('bahnhof')
  assert.ok(
    bahnhof.confusions.some(
      (item) => item.other === 'das Gleis' && item.diff.includes('Bahnsteig'),
      'Gleis is the track; Bahnsteig is the platform',
    ),
  )
  const publikum = noun('publikum')
  assert.equal(publikum.senses[1]?.ar, 'قراء أو مشاهدون، أو جمهور مستهدف')
  const mahlzeit = noun('mahlzeit')
  assert.ok(
    mahlzeit.derivations.some((item) => item.de === 'das Mahl'),
    'das Mahl belongs to the Mahlzeit word family; das Essen is only a synonym',
  )
  assert.ok(
    !mahlzeit.derivations.some((item) => item.de === 'das Essen'),
    'das Essen is not a derivation of Mahlzeit',
  )
  const einkauf = noun('einkauf')
  assert.ok(
    einkauf.confusions.some(
      (item) => item.other === 'der Kauf' && item.diff.startsWith('عملية شراء واحدة'),
      'Kauf is a single purchase, not a sales contract',
    ),
  )
}

// 3b. Second B2 batch: stable senses and illustrative case examples.
{
  assert.equal(noun('mittel').senses.length, 3, 'Mittel has three senses')
  assert.equal(example('mittel', 'gen').sense, 3, 'public funds illustrate the financial sense')
  assert.equal(example('begriff', 'akk').sense, 2, 'the glossary use is the term sense')
  assert.equal(noun('rahmen').plural, 'Rahmen', 'Rahmen keeps the same plural')
  assert.equal(noun('auswahl').plural, 'Auswahlen', 'Auswahl plural')
  assert.equal(
    example('auswahl', 'gen').de,
    'Die Kriterien der Auswahl werden vorher bekannt gegeben.',
    'Auswahl genitive example must show a true genitive',
  )
  for (const id of [
    'vorstellung',
    'untersuchung',
    'verhandlung',
    'auswahl',
    'begriff',
    'bereich',
    'bedingung',
    'folge',
    'rahmen',
    'genehmigung',
    'mittel',
    'leistung',
  ]) {
    const entry = noun(id)
    assert.equal(entry.level, 'B2', `${id}: B2 level`)
    assert.ok(entry.senses.length >= 2, `${id}: at least two senses`)
  }
}

// 4. Whole-tab consistency: every entry, every field, every sense reference.
const SENSES = new Set(['nom', 'akk', 'dat', 'gen'])
let senses = 0
let unillustrated = 0
const sentence = /^[A-ZÄÖÜ].*[.!?]$/
for (const entry of NOUNS) {
  assert.ok(entry.ar.trim(), `${entry.id}: empty gloss`)
  assert.ok(entry.senses.length > 0 && entry.senses.length <= 4, `${entry.id}: sense count`)
  entry.senses.forEach((sense, index) => {
    assert.ok(sense.ar.trim(), `${entry.id} sense ${index + 1}: empty Arabic`)
    assert.ok(sense.de.trim(), `${entry.id} sense ${index + 1}: empty German`)
    assert.ok(/[A-Za-zÄÖÜäöüß]/.test(sense.de), `${entry.id} sense ${index + 1}: definition is not German`)
  })
  assert.equal(entry.examples.length, 4, `${entry.id}: four case examples`)
  assert.deepEqual(
    entry.examples.map((item) => item.kasus),
    CASE_ORDER,
    `${entry.id}: examples in case order`,
  )
  for (const item of entry.examples) {
    assert.ok(SENSES.has(item.kasus), `${entry.id}: unknown case ${item.kasus}`)
    assert.match(item.de, sentence, `${entry.id} ${item.kasus}: German punctuation`)
    assert.match(item.ar, /[.!؟]$/, `${entry.id} ${item.kasus}: Arabic punctuation`)
    assert.equal(typeof item.sense, 'number', `${entry.id} ${item.kasus}: sense tag missing`)
    assert.ok(
      item.sense !== undefined && item.sense >= 1 && item.sense <= entry.senses.length,
      `${entry.id} ${item.kasus}: sense tag ${item.sense} outside 1..${entry.senses.length}`,
    )
    assert.match(
      item.de,
      new RegExp(`\\b${entry.lemma.slice(0, Math.max(3, entry.lemma.length - 2))}`, 'i'),
      `${entry.id} ${item.kasus}: sentence does not contain the noun stem`,
    )
  }
  const illustrated = new Set(entry.examples.map((item) => item.sense))
  senses += entry.senses.length
  for (let index = 1; index <= entry.senses.length; index += 1) {
    const own = entry.senses[index - 1]?.examples?.length ?? 0
    if (!illustrated.has(index) && own === 0) unillustrated += 1
  }
  for (const sense of entry.senses) {
    for (const example of sense.examples ?? []) {
      assert.match(example.de, /[.!?]$/, `${entry.id}: sense example German punctuation`)
      assert.match(example.ar, /[.!؟]$/, `${entry.id}: sense example Arabic punctuation`)
    }
  }
  assert.equal(unillustrated, 0, `${entry.id}: every sense must have an example`)
  assert.ok(entry.collocations.length >= 3, `${entry.id}: at least three collocations`)
  assert.ok(entry.derivations.length >= 3, `${entry.id}: at least three derivations`)
  for (const item of entry.collocations) {
    assert.ok(item.de.trim() && item.ar.trim(), `${entry.id}: incomplete collocation`)
    assert.ok(!/undefined|NaN/.test(item.de + item.ar), `${entry.id}: corrupt collocation`)
  }
  for (const item of entry.derivations) {
    assert.ok(item.de.trim() && item.ar.trim() && item.kind.trim(), `${entry.id}: incomplete derivation`)
  }
  assert.ok(entry.confusions.length >= 2, `${entry.id}: at least two confusions`)
  assert.ok(entry.mistakes.length >= 1, `${entry.id}: at least one typical mistake`)
  for (const item of entry.mistakes) {
    assert.ok(item.wrong.trim() && item.right.trim() && item.why.trim(), `${entry.id}: incomplete mistake`)
    assert.notEqual(item.wrong, item.right, `${entry.id}: mistake equals correction`)
  }
}

// 5. The index screen must reach every noun exactly once.
assert.equal(NOUN_MAP_ORDER.length, NOUNS.length, 'map order length')
assert.equal(new Set(NOUN_MAP_ORDER).size, NOUN_MAP_ORDER.length, 'map order duplicates')
assert.deepEqual(new Set(NOUN_MAP_ORDER), new Set(NOUNS.map((entry) => entry.id)), 'map order coverage')
for (const domain of ['everyday', 'work', 'social', 'culture'] as const) {
  // The core expansion deliberately deepens the everyday field; every domain
  // keeps at least the original 21 entries and none may disappear.
  assert.ok(
    NOUNS.filter((entry) => entry.domain === domain).length >= 21,
    `${domain}: at least 21 entries`,
  )
}

console.log(
  `Noun audit passed: ${NOUNS.length} nouns, ${senses} senses, ${NOUNS.reduce((sum, entry) => sum + entry.examples.length, 0)} examples, ${NOUNS.reduce((sum, entry) => sum + entry.collocations.length, 0)} collocations, ${NOUNS.reduce((sum, entry) => sum + entry.derivations.length, 0)} derivations. Senses without an illustrating example: ${unillustrated}.`,
)
