import { ARTICLES } from '../src/data/articles'
import {
  ARTICLE_KIND_ORDER,
  categoryExampleTotal,
  categoryTableTotal,
} from '../src/lib/articles'
import { PRONOUN_KIND_ORDER } from '../src/lib/pronouns'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const ids = new Set<string>()
const tableIds = new Set<string>()
const allowedKinds = new Set(ARTICLE_KIND_ORDER)
const allowedPronouns = new Set(PRONOUN_KIND_ORDER)

for (const category of ARTICLES) {
  const prefix = category.id
  if (!allowedKinds.has(category.id)) fail(`${prefix}: unknown kind`)
  if (ids.has(category.id)) fail(`${prefix}: duplicate kind`)
  ids.add(category.id)

  for (const field of [
    'de',
    'ar',
    'short',
    'gloss',
    'job',
    'core',
    'intro',
    'caseLogic',
    'agreement',
    'position',
    'use',
  ] as const) {
    if (!category[field].trim()) fail(`${prefix}: empty ${field}`)
  }

  if (!['A1', 'A2', 'B1', 'B2'].includes(category.level)) {
    fail(`${prefix}: bad level ${category.level}`)
  }

  if (category.forms.length < 6) fail(`${prefix}: too few searchable forms`)
  if (category.forms.some((form) => !form.trim())) {
    fail(`${prefix}: empty searchable form`)
  }

  if (category.tables.length < 2) fail(`${prefix}: too few tables`)
  for (const table of category.tables) {
    if (tableIds.has(table.id)) fail(`duplicate table id: ${table.id}`)
    tableIds.add(table.id)
    if (!table.title.trim()) fail(`${prefix}/${table.id}: empty table title`)
    if (!table.note?.trim()) fail(`${prefix}/${table.id}: empty table note`)
    if (table.columns.length < 3) {
      fail(`${prefix}/${table.id}: too few columns`)
    }
    if (table.rows.length < 3) fail(`${prefix}/${table.id}: too few rows`)
    if (!table.rows.some((row) => row.key)) {
      fail(`${prefix}/${table.id}: no key row`)
    }
    for (const row of table.rows) {
      if (!row.label.trim()) fail(`${prefix}/${table.id}: empty row label`)
      if (row.cells.length !== table.columns.length - 1) {
        fail(
          `${prefix}/${table.id}: ${row.cells.length} cells for ${table.columns.length} columns in "${row.label}"`,
        )
      }
      for (const cell of row.cells) {
        if (!cell.trim()) {
          fail(`${prefix}/${table.id}: empty cell in "${row.label}"`)
        }
        if (/undefined|NaN|\[object/.test(cell)) {
          fail(`${prefix}/${table.id}: corrupt cell "${cell}"`)
        }
      }
    }
  }

  if (category.examples.length < 6) fail(`${prefix}: too few examples`)
  for (const example of category.examples) {
    if (!example.de.trim() || !example.ar.trim() || !example.focus.trim()) {
      fail(`${prefix}: incomplete example "${example.de}"`)
    }
    if (/\s{2,}/.test(example.de)) {
      fail(`${prefix}: double space in example "${example.de}"`)
    }
    if (!/[.?!]$/.test(example.de.trim())) {
      fail(`${prefix}: example lacks final punctuation "${example.de}"`)
    }
    if (/undefined|NaN|\[object/.test(example.de + example.ar)) {
      fail(`${prefix}: corrupt example`)
    }
  }

  if (category.contrasts.length < 3) fail(`${prefix}: too few contrasts`)
  for (const contrast of category.contrasts) {
    if (!contrast.other.trim() || !contrast.diff.trim()) {
      fail(`${prefix}: incomplete contrast "${contrast.other}"`)
    }
    if (contrast.example) {
      if (
        !contrast.example.de.trim() ||
        !contrast.example.ar.trim() ||
        !contrast.example.focus.trim()
      ) {
        fail(`${prefix}: incomplete contrast example "${contrast.other}"`)
      }
    }
  }

  if (category.mistakes.length < 3) fail(`${prefix}: too few mistakes`)
  for (const mistake of category.mistakes) {
    if (!mistake.wrong.trim() || !mistake.right.trim() || !mistake.why.trim()) {
      fail(`${prefix}: incomplete mistake`)
    }
    if (mistake.wrong === mistake.right) {
      fail(`${prefix}: mistake equals correction "${mistake.wrong}"`)
    }
  }

  if (!category.pronoun.title.trim() || !category.pronoun.reason.trim()) {
    fail(`${prefix}: incomplete pronoun bridge`)
  }
  if (!allowedPronouns.has(category.pronoun.kind)) {
    fail(`${prefix}: bad pronoun kind ${category.pronoun.kind}`)
  }
}

for (const kind of ARTICLE_KIND_ORDER) {
  if (!ids.has(kind)) fail(`missing article family: ${kind}`)
}

const get = (id: string) => ARTICLES.find((category) => category.id === id)
const formSet = (id: string) => new Set(get(id)?.forms ?? [])
const allText = (id: string) => {
  const category = get(id)
  if (!category) return ''
  return [
    ...category.examples.map((example) => `${example.de} ${example.ar}`),
    ...category.tables.flatMap((table) =>
      table.rows.flatMap((row) => [row.label, ...row.cells]),
    ),
  ].join(' ')
}

const definite = get('definite')
if (definite) {
  for (const form of ['der', 'die', 'das', 'den', 'dem', 'des']) {
    if (!formSet('definite').has(form)) fail(`definite: missing ${form}`)
  }
}

const indefinite = get('indefinite')
if (indefinite) {
  for (const form of ['ein', 'eine', 'einen', 'einem', 'eines']) {
    if (!formSet('indefinite').has(form)) fail(`indefinite: missing ${form}`)
  }
}

const negative = get('negative')
if (negative) {
  for (const form of ['kein', 'keine', 'keinen', 'keinem', 'keines']) {
    if (!formSet('negative').has(form)) fail(`negative: missing ${form}`)
  }
  const text = allText('negative')
  for (const required of ['kein Auto', 'keine Zeit', 'keinen Aufzug']) {
    if (!text.includes(required)) fail(`negative: missing usage "${required}"`)
  }
}

const possessive = get('possessive')
if (possessive) {
  for (const form of [
    'mein',
    'meine',
    'meinen',
    'meinem',
    'meines',
    'euer',
    'eure',
    'unser',
    'Ihr',
  ]) {
    if (!formSet('possessive').has(form)) fail(`possessive: missing ${form}`)
  }
  const text = allText('possessive')
  for (const required of ['meinen Bruder', 'meiner Mutter', 'eure']) {
    if (!text.includes(required)) fail(`possessive: missing usage "${required}"`)
  }
}

const demonstrative = get('demonstrative')
if (demonstrative) {
  for (const form of [
    'dieser',
    'diese',
    'dieses',
    'diesen',
    'diesem',
    'jener',
    'derselbe',
    'derjenige',
    'solcher',
  ]) {
    if (!formSet('demonstrative').has(form)) {
      fail(`demonstrative: missing ${form}`)
    }
  }
  for (const tableId of [
    'demonstrative-dieser',
    'demonstrative-jener',
    'demonstrative-derselbe',
    'demonstrative-derjenige',
    'demonstrative-solcher',
  ]) {
    if (!demonstrative.tables.some((table) => table.id === tableId)) {
      fail(`demonstrative: missing table ${tableId}`)
    }
  }
}

const interrogative = get('interrogative')
if (interrogative) {
  for (const form of [
    'welcher',
    'welche',
    'welches',
    'welchen',
    'welchem',
    'was für ein',
  ]) {
    if (!formSet('interrogative').has(form)) {
      fail(`interrogative: missing ${form}`)
    }
  }
  if (!allText('interrogative').includes('was für')) {
    fail('interrogative: missing was für usage')
  }
}

const quantifier = get('quantifier')
if (quantifier) {
  for (const form of [
    'jeder',
    'jede',
    'jedes',
    'alle',
    'beide',
    'einige',
    'mehrere',
    'viele',
    'wenige',
  ]) {
    if (!formSet('quantifier').has(form)) fail(`quantifier: missing ${form}`)
  }
  const text = allText('quantifier')
  for (const required of ['Jeder', 'Alle Kinder', 'Beide', 'mehrere']) {
    if (!text.includes(required)) fail(`quantifier: missing usage "${required}"`)
  }
}

const zero = get('zero')
if (zero) {
  const text = allText('zero')
  for (const required of [
    'Äpfel',
    'Kaffee',
    'Ärztin',
    'Deutsch',
    'Deutschland',
    'Schweiz',
    'zu Fuß',
  ]) {
    if (!text.includes(required)) fail(`zero: missing usage "${required}"`)
  }
}

console.log(`article families: ${ARTICLES.length}`)
console.log(`examples (including contrasts): ${categoryExampleTotal(ARTICLES)}`)
console.log(`tables: ${categoryTableTotal(ARTICLES)}`)
console.log(
  `by family: ${ARTICLES.map((category) => `${category.short} ${category.tables.length}/${category.examples.length}`).join(' · ')}`,
)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}

console.log('\nAll article families passed structural checks.')
