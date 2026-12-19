import assert from 'node:assert/strict'
import { ADJECTIVES } from '../src/data/adjectives'
import { NOUNS, noun } from '../src/data/adjectiveNouns'
import { adjectiveDetail, exampleCount } from '../src/lib/adjectives'
import { ARTICLES, getArticleCategory } from '../src/data/articles'
import type { ArticleCategory, ArticleTable } from '../src/lib/articleTypes'

/**
 * Reference fixtures for the adjective and article tabs.
 *
 * The forms and grids below are transcribed from standard reference tables,
 * not produced by the generators under test:
 *   Duden — Adjektivdeklination: guter/gute/gutes/gute, hoher/hohe/hohes/hohe
 *   Duden — Steigerung: gut/besser/am besten, hoch/höher/am höchsten,
 *           nah/näher/am nächsten, teuer/teurer/am teuersten
 *   Duden — der/die/das, ein/eine, kein/keine, mein-, dieser, jener, solcher
 *   Duden — derselbe/dieselbe/dasselbe, derjenige/diejenige/dasjenige
 *   Duden — welcher/welche/welches, was für ein
 *   Duden — all-: «all die Leute», singular «aller Wein» with mass nouns
 *
 * The Arabic strings are authored regression expectations, not quotations:
 * a broad reference does not attest every one of these sentences.
 */

const adjective = (id: string) => {
  const found = ADJECTIVES.find((item) => item.id === id)
  assert.ok(found, `missing adjective: ${id}`)
  return found
}

// ── Inflection and degree reference ────────────────────────────────────────

const paradigms: Record<string, { m: string; f: string; n: string; pl: string }> = {
  gut: { m: 'guter', f: 'gute', n: 'gutes', pl: 'gute' },
  groß: { m: 'großer', f: 'große', n: 'großes', pl: 'große' },
  klein: { m: 'kleiner', f: 'kleine', n: 'kleines', pl: 'kleine' },
  neu: { m: 'neuer', f: 'neue', n: 'neues', pl: 'neue' },
  hoch: { m: 'hoher', f: 'hohe', n: 'hohes', pl: 'hohe' },
  teuer: { m: 'teurer', f: 'teure', n: 'teures', pl: 'teure' },
  dunkel: { m: 'dunkler', f: 'dunkle', n: 'dunkles', pl: 'dunkle' },
  müde: { m: 'müder', f: 'müde', n: 'müdes', pl: 'müde' },
  leise: { m: 'leiser', f: 'leise', n: 'leises', pl: 'leise' },
}
for (const [id, expected] of Object.entries(paradigms)) {
  const forms = adjectiveDetail(adjective(id)).forms
  assert.deepEqual(
    { m: forms.m, f: forms.f, n: forms.n, pl: forms.pl },
    expected,
    `${id}: adjective endings`,
  )
}

const degrees: Record<string, [string, string]> = {
  gut: ['besser', 'am besten'],
  groß: ['größer', 'am größten'],
  hoch: ['höher', 'am höchsten'],
  nah: ['näher', 'am nächsten'],
  teuer: ['teurer', 'am teuersten'],
  dunkel: ['dunkler', 'am dunkelsten'],
  alt: ['älter', 'am ältesten'],
}
for (const [id, [comparative, superlative]] of Object.entries(degrees)) {
  const forms = adjectiveDetail(adjective(id)).forms
  assert.equal(forms.comparative, comparative, `${id}: comparative`)
  assert.equal(forms.superlative, superlative, `${id}: superlative`)
}

// ── Every generated adjective sentence ─────────────────────────────────────

const ARABIC = /^[\u0600-\u06FF0-9\s.,،؛:!?()«»\-/]+$/
let sentenceTotal = 0
for (const adj of ADJECTIVES) {
  const detail = adjectiveDetail(adj)
  const all = [
    detail.hero,
    ...detail.degrees.flatMap((block) => block.examples),
    ...detail.genders.flatMap((block) => block.examples),
  ]
  assert.equal(exampleCount(detail), adj.nonGradable ? 16 : 22, `${adj.id}: example count`)
  sentenceTotal += all.length

  const german = new Set<string>()
  for (const item of all) {
    assert.ok(item.de && item.ar, `${adj.id}: empty example ${item.key}`)
    assert.doesNotMatch(item.de, /undefined|null|\s{2,}/, `${adj.id}: ${item.de}`)
    assert.doesNotMatch(item.ar, /undefined|null|\s{2,}/, `${adj.id}: ${item.ar}`)
    assert.match(item.de, /^[A-ZÄÖÜ].*\.$/, `${adj.id}: German sentence ${item.de}`)
    assert.match(item.ar, ARABIC, `${adj.id}: Arabic sentence ${item.ar}`)
    assert.ok(item.ar.endsWith('.'), `${adj.id}: Arabic full stop ${item.ar}`)
    assert.ok(!german.has(item.de), `${adj.id}: duplicate German ${item.de}`)
    german.add(item.de)
  }

  // The three gender examples must use the bank noun, its plural, and the
  // indefinite article that belongs to the German gender.
  for (const block of detail.genders) {
    assert.equal(block.examples.length, 3, `${adj.id}/${block.id}: examples`)
    const keys = block.id === 'pl'
      ? [adj.nouns.m[0], adj.nouns.f[0], adj.nouns.n[0]]
      : adj.nouns[block.id]
    block.examples.forEach((item, index) => {
      const itemNoun = noun(keys[index])
      if (block.id === 'pl') {
        assert.ok(item.de.includes(itemNoun.plural), `${adj.id}: plural noun in ${item.de}`)
        const first = item.de.split(' ')[0]
        assert.equal(first, `${block.form.charAt(0).toUpperCase()}${block.form.slice(1)}`, `${adj.id}: plural adjective ${item.de}`)
      } else {
        const article = itemNoun.gender === 'f' ? 'Eine' : 'Ein'
        assert.ok(item.de.startsWith(`${article} ${block.form} ${itemNoun.de}.`), `${adj.id}: gender frame ${item.de}`)
      }
      assert.ok(item.ar.includes(itemNoun.ar) || item.ar.includes(itemNoun.arPlural), `${adj.id}: Arabic noun ${item.ar}`)
    })
  }

  // Positive, comparative and superlative frames. Non-gradable adjectives
  // (gleich, möglich, besetzt) carry only the positive degree block.
  assert.equal(detail.degrees.length, adj.nonGradable ? 1 : 3, `${adj.id}: degree blocks`)
  const [positive, comparative, superlative] = detail.degrees
  assert.equal(positive.form, adj.id, `${adj.id}: positive form`)
  for (const item of positive.examples) assert.ok(item.de.includes(` ist ${adj.id}.`), `${adj.id}: positive ${item.de}`)
  if (!adj.nonGradable) {
    assert.equal(comparative.form, adj.comp, `${adj.id}: comparative form`)
    assert.equal(superlative.form, `am ${adj.sup}`, `${adj.id}: superlative form`)
    for (const item of comparative.examples) {
      assert.ok(item.de.includes(` ${adj.comp} `), `${adj.id}: comparative ${item.de}`)
    }
    for (const item of superlative.examples) {
      assert.ok(
        item.de.startsWith('Das ist das ') || item.de.includes(` am ${adj.sup}.`),
        `${adj.id}: superlative ${item.de}`,
      )
    }
  }
}

// ── Corrected content regressions ──────────────────────────────────────────

const sentences = (id: string) => {
  const detail = adjectiveDetail(adjective(id))
  return [...detail.degrees, ...detail.genders].flatMap((block) => block.examples)
}

// jung: adults are «شاب», but a child stays «صغير».
const jung = sentences('jung')
assert.deepEqual(jung.find((item) => item.de === 'Ein junger Mann.'), {
  key: 'm-1',
  de: 'Ein junger Mann.',
  ar: 'رجل شاب.',
})
assert.equal(jung.find((item) => item.de === 'Ein junges Kind.')?.ar, 'طفل صغير.')
assert.ok(jung.some((item) => item.de === 'Junge Hunde.'), 'jung: animal plural kept')

// glücklich: a party is not «glücklich»; a friend is.
const glücklich = sentences('glücklich')
assert.ok(glücklich.some((item) => item.de === 'Eine glückliche Freundin.'))
assert.ok(!glücklich.some((item) => /Party/.test(item.de)))

// weit: «weit» in front of a noun can mean wide or vast, so the Arabic
// predicate must not always be «بعيد».
const weit = sentences('weit')
assert.equal(weit.find((item) => item.de === 'Ein weiter Garten.')?.ar, 'حديقة واسعة.')
assert.equal(weit.find((item) => item.de === 'Ein weites Meer.')?.ar, 'بحر واسع.')
assert.equal(weit.find((item) => item.de === 'Der Weg ist weit.')?.ar, 'الطريق بعيد.')
assert.ok(weit.some((item) => item.de === 'Der Weg ist weiter als früher.'), 'weit: natural change example')
assert.ok(!weit.some((item) => /weiter geworden/.test(item.de)), 'weit: no «weiter geworden»')

// Collocations that the generator used to pair wrongly.
for (const id of ['leise', 'laut']) {
  assert.ok(
    !sentences(id).some((item) => /(leise|laute) (Verbindung|Mannschaft)/.test(item.de)),
    `${id}: bad collocation`,
  )
}
assert.ok(!sentences('bequem').some((item) => /bequeme Tasche/.test(item.de)), 'bequem: bag removed')

// süß: Kuchen and Torte must not render as the same Arabic noun.
const süß = sentences('süß')
assert.equal(süß.find((item) => item.de === 'Die Torte ist süß.')?.ar, 'التورتة حلوة.')
assert.equal(süß.find((item) => item.de === 'Der Kuchen ist süß.')?.ar, 'الكعكة حلوة.')

// Park is a public park (منتزه), not a garden (حديقة).
const schmutzig = adjective('schmutzig')
assert.equal(schmutzig.pairs[0].ar, 'الشارع أقذر من المنتزه.')
assert.equal(adjective('gefährlich').pairs[0].ar, 'الشارع أخطر من المنتزه.')

// The bank is wired into every adjective.
for (const adj of ADJECTIVES) {
  for (const key of [...adj.nouns.m, ...adj.nouns.f, ...adj.nouns.n]) {
    assert.ok(NOUNS[key], `${adj.id}: unknown noun ${key}`)
    assert.ok(noun(key).de && noun(key).ar, `${adj.id}: incomplete noun ${key}`)
  }
}

// ── Article reference grids ────────────────────────────────────────────────

type Grid = [string, string, string, string]
const grids: Record<string, Grid[]> = {
  'definite-paradigm': [
    ['der', 'die', 'das', 'die'],
    ['den', 'die', 'das', 'die'],
    ['dem', 'der', 'dem', 'den'],
    ['des', 'der', 'des', 'der'],
  ],
  'indefinite-paradigm': [
    ['ein', 'eine', 'ein', '—'],
    ['einen', 'eine', 'ein', '—'],
    ['einem', 'einer', 'einem', '—'],
    ['eines', 'einer', 'eines', '—'],
  ],
  'negative-paradigm': [
    ['kein', 'keine', 'kein', 'keine'],
    ['keinen', 'keine', 'kein', 'keine'],
    ['keinem', 'keiner', 'keinem', 'keinen'],
    ['keines', 'keiner', 'keines', 'keiner'],
  ],
  'possessive-paradigm': [
    ['mein', 'meine', 'mein', 'meine'],
    ['meinen', 'meine', 'mein', 'meine'],
    ['meinem', 'meiner', 'meinem', 'meinen'],
    ['meines', 'meiner', 'meines', 'meiner'],
  ],
  'possessive-euer': [
    ['euer', 'eure', 'euer', 'eure'],
    ['euren', 'eure', 'euer', 'eure'],
    ['eurem', 'eurer', 'eurem', 'euren'],
    ['eures', 'eurer', 'eures', 'eurer'],
  ],
  'demonstrative-dieser': [
    ['dieser', 'diese', 'dieses', 'diese'],
    ['diesen', 'diese', 'dieses', 'diese'],
    ['diesem', 'dieser', 'diesem', 'diesen'],
    ['dieses', 'dieser', 'dieses', 'dieser'],
  ],
  'demonstrative-jener': [
    ['jener', 'jene', 'jenes', 'jene'],
    ['jenen', 'jene', 'jenes', 'jene'],
    ['jenem', 'jener', 'jenem', 'jenen'],
    ['jenes', 'jener', 'jenes', 'jener'],
  ],
  'demonstrative-derselbe': [
    ['derselbe', 'dieselbe', 'dasselbe', 'dieselben'],
    ['denselben', 'dieselbe', 'dasselbe', 'dieselben'],
    ['demselben', 'derselben', 'demselben', 'denselben'],
    ['desselben', 'derselben', 'desselben', 'derselben'],
  ],
  'demonstrative-derjenige': [
    ['derjenige', 'diejenige', 'dasjenige', 'diejenigen'],
    ['denjenigen', 'diejenige', 'dasjenige', 'diejenigen'],
    ['demjenigen', 'derjenigen', 'demjenigen', 'denjenigen'],
    ['desjenigen', 'derjenigen', 'desjenigen', 'derjenigen'],
  ],
  'demonstrative-solcher': [
    ['solcher', 'solche', 'solches', 'solche'],
    ['solchen', 'solche', 'solches', 'solche'],
    ['solchem', 'solcher', 'solchem', 'solchen'],
    ['solches', 'solcher', 'solches', 'solcher'],
  ],
  'interrogative-welcher': [
    ['welcher', 'welche', 'welches', 'welche'],
    ['welchen', 'welche', 'welches', 'welche'],
    ['welchem', 'welcher', 'welchem', 'welchen'],
    ['welches', 'welcher', 'welches', 'welcher'],
  ],
  'interrogative-was-fuer': [
    ['was für ein', 'was für eine', 'was für ein', 'was für —'],
    ['was für einen', 'was für eine', 'was für ein', 'was für —'],
    ['was für einem', 'was für einer', 'was für einem', 'was für —'],
    ['was für eines', 'was für einer', 'was für eines', 'was für —'],
  ],
  'quantifier-jeder': [
    ['jeder', 'jede', 'jedes', '—'],
    ['jeden', 'jede', 'jedes', '—'],
    ['jedem', 'jeder', 'jedem', '—'],
    ['jedes', 'jeder', 'jedes', '—'],
  ],
}

const tableById = (category: ArticleCategory, id: string): ArticleTable => {
  const table = category.tables.find((item) => item.id === id)
  assert.ok(table, `${category.id}: missing table ${id}`)
  return table
}

for (const [id, rows] of Object.entries(grids)) {
  const category = ARTICLES.find((item) => item.tables.some((table) => table.id === id))
  assert.ok(category, `missing article table: ${id}`)
  const table = tableById(category, id)
  assert.equal(table.rows.length, 4, `${id}: row count`)
  table.rows.forEach((row, index) => {
    assert.deepEqual(row.cells, rows[index], `${id}: row ${row.label}`)
  })
}

// The definite article plural dative is den (+ noun -n); denen is a
// demonstrative/relative pronoun, so it must not be listed as the article.
const definite = getArticleCategory('definite')!
assert.ok(!definite.forms.includes('denen'), 'definite article: denen is not an article form')
assert.ok(definite.forms.includes('den'), 'definite article: den missing')

// ── Every article category ─────────────────────────────────────────────────

const expectedKinds = [
  'definite',
  'indefinite',
  'negative',
  'possessive',
  'demonstrative',
  'interrogative',
  'quantifier',
  'zero',
]
assert.deepEqual(ARTICLES.map((category) => category.id), expectedKinds, 'article kinds')
for (const category of ARTICLES) {
  assert.ok(category.de && category.ar && category.job && category.core, `${category.id}: prose`)
  assert.ok(category.forms.length > 0, `${category.id}: forms`)
  assert.ok(category.examples.length >= 4, `${category.id}: examples`)
  for (const table of category.tables) {
    assert.ok(table.columns.length >= 3, `${category.id}/${table.id}: table width`)
    for (const row of table.rows) {
      assert.equal(row.cells.length, table.columns.length - 1, `${category.id}/${table.id}: cells in ${row.label}`)
      for (const cell of row.cells) assert.ok(cell.trim(), `${category.id}/${table.id}: empty cell`)
    }
  }
  for (const item of category.examples) {
    assert.ok(item.de && item.ar, `${category.id}: empty example`)
    assert.doesNotMatch(item.de, /undefined|\s{2,}/, `${category.id}: ${item.de}`)
    assert.match(item.ar, /[.؟!]$/, `${category.id}: Arabic final punctuation ${item.ar}`)
  }
  // Contrast examples may be noun phrases, so they only need content.
  for (const item of category.contrasts.flatMap((c) => (c.example ? [c.example] : []))) {
    assert.ok(item.de && item.ar, `${category.id}: empty contrast example`)
    assert.doesNotMatch(item.de, /undefined|\s{2,}/, `${category.id}: ${item.de}`)
  }
  for (const item of category.contrasts) {
    assert.ok(item.other && item.diff, `${category.id}: incomplete contrast`)
    assert.ok(item.example?.de, `${category.id}: contrast example`)
  }
  for (const item of category.mistakes) {
    assert.ok(item.wrong && item.right && item.why, `${category.id}: incomplete mistake`)
    assert.notEqual(item.wrong, item.right, `${category.id}: mistake equals correction`)
  }
}

// ── Corrected article regressions ──────────────────────────────────────────

// Park is a public park, not a garden.
const indefinite = getArticleCategory('indefinite')!
const parkExample = indefinite.examples.find((item) => item.de.includes('einen Park'))
assert.equal(parkExample?.ar, 'هناك منتزه قريب.')

// The plural contrast must keep the plural in Arabic.
const zero = getArticleCategory('zero')!
const apples = zero.contrasts.find((item) => item.other === 'Äpfel / keine Äpfel')
assert.equal(apples?.example?.ar, 'لدي تفاح. / ليست لدي تفاحات.')

// Arabic negation agrees with the negated noun's gender and number.
const negative = getArticleCategory('negative')!
const noTime = negative.examples.find((item) => item.de === 'Ich habe keine Zeit.')
assert.equal(noTime?.ar, 'ليس لديّ وقت.')
const noChildren = negative.examples.find((item) => item.de === 'Wir haben keine Kinder.')
assert.equal(noChildren?.ar, 'ليس لدينا أطفال.')

// Language names take das Deutsche in the definite form.
const languageRow = zero.tables.find((table) => table.id === 'zero-contexts')!.rows
  .find((row) => row.label === 'لغة')
assert.equal(languageRow?.cells[0], 'das Deutsche')

// alle is not only plural: mass nouns take the singular article word.
const quantifier = getArticleCategory('quantifier')!
assert.match(quantifier.core, /aller Wein/, 'quantifier: singular all-')
assert.match(quantifier.intro + quantifier.agreement, /alle/, 'quantifier: alle mentioned')
assert.doesNotMatch(
  quantifier.tables.find((table) => table.id === 'quantifier-alle-beide')!.title,
  /الجمع فقط/,
  'quantifier: the table title must not contradict singular aller Wein',
)
assert.match(
  quantifier.mistakes.find((item) => item.wrong === 'Alle Kind spielt.')!.why,
  /غير المعدود/,
  'quantifier: the countable-noun mistake should state the mass-noun exception',
)

console.log(
  `Adjective/article audit passed: ${ADJECTIVES.length} adjectives (${sentenceTotal} sentences), ` +
    `${Object.keys(paradigms).length} inflection paradigms, ${Object.keys(degrees).length} degree series, ` +
    `${Object.keys(grids).length} article grids, ${ARTICLES.length} article categories.`,
)
