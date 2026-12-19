import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PRONOUNS, PRONOUNS_BY_KIND } from '../src/data/pronouns'
import {
  PRONOUN_KIND_ORDER,
  categoryCountLabel,
  categoryExampleTotal,
  exampleCount,
  exampleCountLabel,
  formTokens,
  searchSummary,
  tableCountLabel,
} from '../src/lib/pronouns'

// Reference paradigms are transcribed from dictionary/grammar tables, not
// derived from the data under test. They pin the forms the app teaches, while
// the prose checks below only enforce structure and a small set of
// hand-reviewed corrections. They are not a full linguistic proof of every
// sentence: Arabic tense/aspect and some register choices remain contextual.
//
// Personal and possessive pronouns (Duden):
// https://www.duden.de/sprachwissen/fuer-lernende/wortarten-pronomen
// https://deutsch.lingolia.com/de/grammatik/pronomen/personalpronomen
// https://deutsch.lingolia.com/de/grammatik/pronomen/possessivpronomen
// Reflexive and relative pronouns:
// https://deutsch.lingolia.com/de/grammatik/pronomen/reflexivpronomen
// https://deutsch.lingolia.com/de/grammatik/pronomen/relativpronomen
// Demonstrative and interrogative pronouns:
// https://deutsch.lingolia.com/de/grammatik/pronomen/demonstrativpronomen
// https://deutsch.lingolia.com/de/grammatik/pronomen/interrogativpronomen
// W-pronouns: https://grammis.ids-mannheim.de/systematische-grammatik/405
// niemand (Akkusativ/Dativ may be endingless):
// https://www.duden.de/rechtschreibung/niemand
// https://www.duden.de/sprachwissen/sprachratgeber/Deklination-von-niemand
// was Genitiv wessen: https://www.duden.de/rechtschreibung/was_Interrogativpronomen
// Korrelat es with finden: https://grammis.ids-mannheim.de/progr@mm/1553

const kinds = PRONOUNS.map((category) => category.id)
assert.deepEqual(kinds, PRONOUN_KIND_ORDER, 'family order')
assert.equal(new Set(kinds).size, 9, 'nine distinct families')
assert.equal(PRONOUNS_BY_KIND.size, 9, 'nine indexed families')

function category(kind: (typeof PRONOUN_KIND_ORDER)[number]) {
  const found = PRONOUNS_BY_KIND.get(kind)
  assert.ok(found, `missing family ${kind}`)
  return found
}

function getTable(id: string) {
  for (const entry of PRONOUNS) {
    for (const table of entry.tables) if (table.id === id) return table
  }
  assert.fail(`missing table ${id}`)
}

function assertRows(id: string, expected: Record<string, string[]>) {
  const table = getTable(id)
  for (const [label, cells] of Object.entries(expected)) {
    const row = table.rows.find((item) => item.label === label)
    assert.ok(row, `${id}: missing row ${label}`)
    assert.deepEqual(row.cells, cells, `${id}: ${label}`)
  }
  assert.equal(table.rows.length, Object.keys(expected).length, `${id}: unexpected extra rows`)
  assert.ok(table.columns.length >= 2, `${id}: too few columns`)
  // The first column carries the row label, so each row holds one fewer cell.
  for (const row of table.rows) {
    assert.equal(row.cells.length, table.columns.length - 1, `${id}: ${row.label} width`)
  }
}

// ── Personal pronouns: nine person/number rows in four cases ─────────────
assertRows('personal-cases', {
  'أنا': ['ich', 'mich', 'mir', 'meiner'],
  'أنت': ['du', 'dich', 'dir', 'deiner'],
  'هو': ['er', 'ihn', 'ihm', 'seiner'],
  'هي': ['sie', 'sie', 'ihr', 'ihrer'],
  'محايد': ['es', 'es', 'ihm', 'seiner'],
  'نحن': ['wir', 'uns', 'uns', 'unser'],
  'أنتم': ['ihr', 'euch', 'euch', 'euer'],
  'هم / هن': ['sie', 'sie', 'ihnen', 'ihrer'],
  'أنتم الرسمي': ['Sie', 'Sie', 'Ihnen', 'Ihrer'],
})

// ── Possessive pronoun standing alone: case × gender/number ───────────────
assertRows('possessive-standalone', {
  Nominativ: ['meiner', 'mein(e)s', 'meine', 'meine'],
  Akkusativ: ['meinen', 'mein(e)s', 'meine', 'meine'],
  Dativ: ['meinem', 'meinem', 'meiner', 'meinen'],
  Genitiv: ['meines', 'meines', 'meiner', 'meiner'],
})

// ── Reflexive pronoun: accusative and dative, no nominative row ──────────
assertRows('reflexive-cases', {
  'أنا': ['mich', 'mir'],
  'أنت': ['dich', 'dir'],
  'هو / هي / محايد': ['sich', 'sich'],
  'نحن': ['uns', 'uns'],
  'أنتم': ['euch', 'euch'],
  'هم / هن': ['sich', 'sich'],
  'أنتم الرسمي': ['sich', 'sich'],
})

// ── Demonstrative pronouns ────────────────────────────────────────────────
assertRows('demonstrative-der', {
  Nominativ: ['der', 'die', 'das', 'die'],
  Akkusativ: ['den', 'die', 'das', 'die'],
  Dativ: ['dem', 'der', 'dem', 'denen'],
  Genitiv: ['dessen', 'deren', 'dessen', 'deren'],
})
assertRows('demonstrative-dieser', {
  Nominativ: ['dieser', 'diese', 'dieses', 'diese'],
  Akkusativ: ['diesen', 'diese', 'dieses', 'diese'],
  Dativ: ['diesem', 'dieser', 'diesem', 'diesen'],
  Genitiv: ['dieses', 'dieser', 'dieses', 'dieser'],
})
assertRows('demonstrative-derselbe', {
  Nominativ: ['derselbe', 'dieselbe', 'dasselbe', 'dieselben'],
  Akkusativ: ['denselben', 'dieselbe', 'dasselbe', 'dieselben'],
  Dativ: ['demselben', 'derselben', 'demselben', 'denselben'],
  Genitiv: ['desselben', 'derselben', 'desselben', 'derselben'],
})
assertRows('demonstrative-derjenige', {
  Nominativ: ['derjenige', 'diejenige', 'dasjenige', 'diejenigen'],
  Akkusativ: ['denjenigen', 'diejenige', 'dasjenige', 'diejenigen'],
  Dativ: ['demjenigen', 'derjenigen', 'demjenigen', 'denjenigen'],
  Genitiv: ['desjenigen', 'derjenigen', 'desjenigen', 'derjenigen'],
})

// ── Relative pronouns ─────────────────────────────────────────────────────
assertRows('relative-der', {
  Nominativ: ['der', 'die', 'das', 'die'],
  Akkusativ: ['den', 'die', 'das', 'die'],
  Dativ: ['dem', 'der', 'dem', 'denen'],
  Genitiv: ['dessen', 'deren', 'dessen', 'deren'],
})
assertRows('relative-welcher', {
  Nominativ: ['welcher', 'welche', 'welches', 'welche'],
  Akkusativ: ['welchen', 'welche', 'welches', 'welche'],
  Dativ: ['welchem', 'welcher', 'welchem', 'welchen'],
})
assertRows('relative-wer-was', {
  'شخص': ['wer', 'wen', 'wem', 'wessen'],
  'شيء / جملة': ['was', 'was', '—', 'wessen'],
})

// ── Interrogative pronouns ────────────────────────────────────────────────
assertRows('interrogative-wer-was', {
  'شخص': ['wer', 'wen', 'wem', 'wessen'],
  'شيء': ['was', 'was', '—', 'wessen'],
})
assertRows('interrogative-welcher', {
  Nominativ: ['welcher', 'welche', 'welches', 'welche'],
  Akkusativ: ['welchen', 'welche', 'welches', 'welche'],
  Dativ: ['welchem', 'welcher', 'welchem', 'welchen'],
  Genitiv: ['welches', 'welcher', 'welches', 'welcher'],
})
assertRows('interrogative-was-fuer', {
  Nominativ: ['was für ein', 'was für eine', 'was für ein', 'was für'],
  Akkusativ: ['was für einen', 'was für eine', 'was für ein', 'was für'],
  Dativ: ['was für einem', 'was für einer', 'was für einem', 'was für'],
  Genitiv: ['was für eines', 'was für einer', 'was für eines', 'was für'],
})

// ── Indefinite pronouns ───────────────────────────────────────────────────
assertRows('indefinite-common', {
  'العموم': ['man', '—', '—', '—'],
  'العموم (بدل المفعول)': ['—', 'einen', 'einem', '—'],
  'شخص ما': ['jemand', 'jemanden', 'jemandem', 'jemandes'],
  'لا أحد': ['niemand', 'niemanden', 'niemandem', 'niemandes'],
  'شيء ما': ['etwas', 'etwas', 'etwas', '—'],
  'لا شيء': ['nichts', 'nichts', 'nichts', '—'],
  'كل شيء': ['alles', 'alles', 'allem', '—'],
})
assertRows('indefinite-jeder', {
  Nominativ: ['jeder', 'jede', 'jedes', '—'],
  Akkusativ: ['jeden', 'jede', 'jedes', '—'],
  Dativ: ['jedem', 'jeder', 'jedem', '—'],
  Genitiv: ['jedes', 'jeder', 'jedes', '—'],
})
assertRows('indefinite-plural', {
  Nominativ: ['alle', 'beide', 'viele', 'einige'],
  Akkusativ: ['alle', 'beide', 'viele', 'einige'],
  Dativ: ['allen', 'beiden', 'vielen', 'einigen'],
  Genitiv: ['aller', 'beider', 'vieler', 'einiger'],
})

// ── Reciprocal pronoun: preposition + einander ────────────────────────────
const reciprocal = getTable('reciprocal-patterns')
assert.equal(reciprocal.rows.length, 8, 'reciprocal patterns')
for (const row of reciprocal.rows) {
  const example = row.cells[1]
  assert.match(example, /einander/, `reciprocal ${row.label} example`)
  assert.doesNotMatch(example, /mit einander/, `reciprocal ${row.label} separated form`)
}
for (const form of ['einander', 'miteinander', 'voneinander', 'füreinander', 'aufeinander', 'gegeneinander', 'nebeneinander', 'ohne einander']) {
  assert.ok(reciprocal.rows.some((row) => row.label === form), `reciprocal missing ${form}`)
}

// ── Impersonal reference: es functions, address and formal Sie ────────────
assertRows('impersonal-es', {
  'ضمير محايد': ['يعود على اسم أو محتوى', 'Das Buch ist neu. Ich habe es gekauft.', 'اشتريته.'],
  'فاعل صوري': ['طقس / وقت / جو', 'Es regnet. Es ist kalt.', 'تمطر. الجو بارد.'],
  'وجود': ['es gibt + Akkusativ', 'Es gibt einen Park.', 'هناك حديقة.'],
  'تمهيد': ['جملة أو مصدر لاحق', 'Ich finde es gut, dass du kommst.', 'أجد أنه من الجيد أن تأتي.'],
  'مبني للمجهول': ['فاعل غير شخصي', 'Es wird viel gearbeitet.', 'يُعمل كثيراً.'],
  'تعبير ثابت': ['es geht / es handelt sich um', 'Es geht mir gut.', 'أنا بخير.'],
})
assertRows('impersonal-sie', {
  Nominativ: ['Sie', 'Sie kommen morgen.'],
  Akkusativ: ['Sie', 'Ich sehe Sie.'],
  Dativ: ['Ihnen', 'Ich helfe Ihnen.'],
  Genitiv: ['Ihrer', 'Wir gedenken Ihrer.'],
  'الملكية': ['Ihr / Ihre / Ihres', 'Ihre Tasche steht dort.'],
})

// ── Cross-family text and example invariants ──────────────────────────────
const arabicWithLatin = /[A-Za-zÄÖÜäöüß]/
let exampleTotal = 0
let tableTotal = 0
for (const entry of PRONOUNS) {
  assert.ok(entry.gloss.length > 10, `${entry.id}: gloss`)
  assert.ok(entry.job.length > 20, `${entry.id}: job`)
  assert.ok(entry.core.length > 10, `${entry.id}: core`)
  assert.ok(entry.intro.length > 40, `${entry.id}: intro`)
  assert.ok(entry.caseLogic.length > 20, `${entry.id}: caseLogic`)
  assert.ok(entry.agreement.length > 20, `${entry.id}: agreement`)
  assert.ok(entry.position.length > 20, `${entry.id}: position`)
  assert.ok(entry.forms.length >= 8, `${entry.id}: too few searchable forms`)
  assert.ok(entry.tables.length >= 1, `${entry.id}: no tables`)
  assert.ok(entry.examples.length >= 6, `${entry.id}: too few examples`)
  assert.ok(entry.contrasts.length >= 3, `${entry.id}: too few contrasts`)
  assert.ok(entry.mistakes.length >= 4, `${entry.id}: too few mistakes`)

  const ids = entry.tables.map((table) => table.id)
  assert.equal(new Set(ids).size, ids.length, `${entry.id}: duplicate table ids`)
  for (const table of entry.tables) {
    assert.ok(table.title.length > 3, `${table.id}: title`)
    assert.ok(table.columns.length >= 2, `${table.id}: columns`)
    assert.ok(table.rows.length >= 2, `${table.id}: rows`)
    for (const row of table.rows) {
      assert.equal(row.cells.length, table.columns.length - 1, `${table.id}: ${row.label} width`)
      assert.ok(row.label.length > 0, `${table.id}: empty row label`)
    }
  }

  const examples = [...entry.examples]
  for (const contrast of entry.contrasts) if (contrast.example) examples.push(contrast.example)
  assert.equal(exampleCount(entry), examples.length, `${entry.id}: example count`)
  for (const example of examples) {
    assert.ok(example.de.length > 3, `${entry.id}: empty German example`)
    assert.match(example.de, /[.?!…]$/, `${entry.id}: German punctuation: ${example.de}`)
    assert.match(example.de, /^[A-ZÄÖÜ„"']/, `${entry.id}: German capitalisation: ${example.de}`)
    assert.ok(example.ar.length > 3, `${entry.id}: empty Arabic translation`)
    assert.match(example.ar, /[.؟!…]$/, `${entry.id}: Arabic punctuation: ${example.de}`)
    assert.doesNotMatch(example.ar, arabicWithLatin, `${entry.id}: Latin in Arabic: ${example.ar}`)
    assert.ok(example.focus.length > 15, `${entry.id}: weak focus: ${example.de}`)
  }
  for (const contrast of entry.contrasts) {
    assert.ok(contrast.other.length > 2, `${entry.id}: contrast label`)
    assert.ok(contrast.diff.length > 20, `${entry.id}: contrast explanation`)
  }
  for (const mistake of entry.mistakes) {
    assert.notEqual(mistake.wrong, mistake.right, `${entry.id}: mistake not corrected`)
    assert.ok(mistake.why.length > 20, `${entry.id}: mistake explanation`)
  }
  exampleTotal += exampleCount(entry)
  tableTotal += entry.tables.length
}
assert.equal(categoryExampleTotal(PRONOUNS), exampleTotal, 'total example count')
assert.ok(exampleTotal >= 70, `examples: ${exampleTotal}`)
assert.ok(tableTotal >= 20, `tables: ${tableTotal}`)

// ── Hand-reviewed corrections that must not regress ───────────────────────
function exampleOf(kind: (typeof PRONOUN_KIND_ORDER)[number], de: string) {
  const entry = category(kind)
  const found = [...entry.examples, ...entry.contrasts.map((contrast) => contrast.example)].find(
    (example) => example?.de === de,
  )
  assert.ok(found, `${kind}: missing example ${de}`)
  return found
}

assert.deepEqual(exampleOf('personal', 'Ich sehe ihn, aber er sieht mich nicht.'), {
  de: 'Ich sehe ihn, aber er sieht mich nicht.',
  ar: 'أراه، لكنه لا يراني.',
  focus: 'ich وer فاعلان في Nominativ؛ ihn وmich مفعولان مباشران في Akkusativ.',
})
assert.deepEqual(exampleOf('reflexive', 'Ich wasche mir die Hände.'), {
  de: 'Ich wasche mir die Hände.',
  ar: 'أغسل يديّ.',
  focus: 'die Hände مفعول مباشر، لذا يأخذ الضمير الانعكاسي Dativ: mir.',
})
assert.equal(
  exampleOf('demonstrative', 'Der hier ist mir zu teuer.').ar,
  'هذا الذي هنا غالٍ جدًا بالنسبة لي.',
)
assert.equal(
  exampleOf('relative', 'Die Kinder, deren Eltern arbeiten, sind bei der Oma.').ar,
  'الأطفال الذين يعمل والداهم موجودون عند الجدة.',
)
const sieKommtFocus = exampleOf('personal', 'Sie kommt heute später.').focus
assert.match(
  sieKommtFocus,
  /الغائبة المفردة/,
  'sentence-initial Sie with singular kommt is feminine or neuter, never formal address',
)
assert.match(
  sieKommtFocus,
  /المخاطبة الرسمية تأخذ kommen/,
  'formal address Sie always takes the plural verb kommen',
)
assert.equal(exampleOf('interrogative', 'Wem hast du geholfen?').ar, 'من ساعدت؟')
assert.equal(exampleOf('indefinite', 'Ich habe niemanden gesehen.').ar, 'لم أر أحداً.')
assert.equal(exampleOf('reciprocal', 'Die beiden vertrauen einander.').ar, 'يثق كل منهما بالآخر.')
assert.equal(exampleOf('impersonal', 'Wie geht es Ihnen?').ar, 'كيف حالكم؟')

// The possessive contrast must compare the owner's noun with someone else's,
// not a noun with itself.
const possessiveContrast = category('possessive').contrasts.find(
  (contrast) => contrast.other === 'mein / meiner / meins',
)
assert.ok(possessiveContrast?.example, 'possessive contrast')
assert.equal(
  possessiveContrast.example.de,
  'Dein Hund ist alt; meiner ist noch älter. Dein Buch ist neu; meins ist das Neueste.',
)
assert.equal(
  possessiveContrast.example.ar,
  'كلبك عجوز، وكلبي أكبر منه سنًّا. كتابك جديد، وكتابي هو الأحدث.',
)
assert.doesNotMatch(possessiveContrast.example.ar, /وكلبي أقدم/)

// Duden allows the endingless forms jemand/niemand in accusative and dative,
// so the app must not present "Ich habe niemand gesehen." as an error.
const indefiniteMistakes = category('indefinite').mistakes
assert.ok(
  indefiniteMistakes.every((mistake) => mistake.wrong !== 'Ich habe niemand gesehen.'),
  'endingless niemand wrongly marked as an error',
)
assert.ok(
  indefiniteMistakes.some(
    (mistake) => mistake.wrong === 'Ich habe niemandem gesehen.' && mistake.right === 'Ich habe niemanden gesehen.',
  ),
  'niemand case error missing',
)
assert.match(category('indefinite').caseLogic, /بلا نهاية/)
assert.match(getTable('indefinite-common').note ?? '', /Ich habe niemand gesehen/)

// The correlate es is usual with finden, but its omission is a register
// choice, not an outright error; a fixed expression error replaces it.
const impersonalMistakes = category('impersonal').mistakes
assert.ok(
  impersonalMistakes.every((mistake) => mistake.wrong !== 'Ich finde gut, dass du kommst.'),
  'colloquial omission wrongly marked as an error',
)
assert.ok(
  impersonalMistakes.some(
    (mistake) => mistake.wrong === 'Es handelt sich ein Problem.' && mistake.right === 'Es handelt sich um ein Problem.',
  ),
  'sich handeln um error missing',
)
assert.match(getTable('impersonal-es').note ?? '', /Ich finde es gut, dass/)

// ── Search coverage and Arabic count labels ───────────────────────────────
const personalTokens = formTokens(category('personal'))
for (const token of ['ich', 'mich', 'mir', 'Ihnen', 'Ihrer']) {
  assert.ok(personalTokens.includes(token), `personal tokens missing ${token}`)
}
const demonstrativeTokens = formTokens(category('demonstrative'))
for (const token of ['der', 'den', 'denen', 'dessen', 'deren']) {
  assert.ok(demonstrativeTokens.includes(token), `demonstrative tokens missing ${token}`)
}

assert.equal(exampleCountLabel(1), 'مثال واحد')
assert.equal(exampleCountLabel(2), 'مثالان')
assert.equal(exampleCountLabel(5), '٥ أمثلة')
assert.equal(exampleCountLabel(12), '١٢ مثالًا')
assert.equal(categoryCountLabel(1), 'عائلة واحدة')
assert.equal(categoryCountLabel(2), 'عائلتان')
assert.equal(categoryCountLabel(5), '٥ عائلات')
assert.equal(categoryCountLabel(12), '١٢ عائلة')
assert.equal(tableCountLabel(1), 'جدول واحد')
assert.equal(tableCountLabel(2), 'جدولان')
assert.equal(tableCountLabel(5), '٥ جداول')
assert.equal(tableCountLabel(12), '١٢ جدولًا')
assert.equal(searchSummary(2, 'dessen'), 'عائلتان تطابقان «dessen»')

// The guide heading is Arabic prose outside the data files; keep the fixed
// agreement (ثلاثة ضمائر) from regressing.
const guideSource = readFileSync(new URL('../src/screens/PronomenGuide.tsx', import.meta.url), 'utf8')
assert.match(guideSource, /ثلاثة ضمائر تخرج/)
assert.doesNotMatch(guideSource, /ثلاثة تخرج/)

console.log(
  `Pronoun audit passed: ${PRONOUNS.length} families, ${tableTotal} tables, ${exampleTotal} examples, ` +
    `${PRONOUNS.reduce((total, entry) => total + entry.mistakes.length, 0)} mistakes.`,
)
