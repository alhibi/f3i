import { PRONOUNS } from '../src/data/pronouns'
import { PRONOUN_KIND_ORDER, categoryExampleTotal, categoryTableTotal } from '../src/lib/pronouns'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const ids = new Set<string>()
const tableIds = new Set<string>()
const allowedKinds = new Set(PRONOUN_KIND_ORDER)

for (const category of PRONOUNS) {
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
  ] as const) {
    if (!category[field].trim()) fail(`${prefix}: empty ${field}`)
  }

  if (!['A1', 'A2', 'B1', 'B2'].includes(category.level)) {
    fail(`${prefix}: bad level ${category.level}`)
  }

  if (category.forms.length < 5) fail(`${prefix}: too few searchable forms`)
  if (category.forms.some((form) => !form.trim())) {
    fail(`${prefix}: empty searchable form`)
  }

  if (category.tables.length === 0) fail(`${prefix}: no tables`)
  for (const table of category.tables) {
    if (tableIds.has(table.id)) fail(`duplicate table id: ${table.id}`)
    tableIds.add(table.id)
    if (!table.title.trim()) fail(`${prefix}/${table.id}: empty table title`)
    if (table.columns.length < 3) fail(`${prefix}/${table.id}: too few columns`)
    if (table.rows.length === 0) fail(`${prefix}/${table.id}: no rows`)
    for (const row of table.rows) {
      if (!row.label.trim()) fail(`${prefix}/${table.id}: empty row label`)
      if (row.cells.length !== table.columns.length - 1) {
        fail(
          `${prefix}/${table.id}: ${row.cells.length} cells for ${table.columns.length} columns in "${row.label}"`,
        )
      }
      for (const cell of row.cells) {
        if (!cell.trim()) fail(`${prefix}/${table.id}: empty cell in "${row.label}"`)
        if (/undefined|NaN|\[object/.test(cell)) {
          fail(`${prefix}/${table.id}: corrupt cell "${cell}"`)
        }
      }
    }
  }

  if (category.examples.length < 5) fail(`${prefix}: too few examples`)
  for (const example of category.examples) {
    if (!example.de.trim() || !example.ar.trim() || !example.focus.trim()) {
      fail(`${prefix}: incomplete example "${example.de}"`)
    }
    if (/\s{2,}/.test(example.de)) fail(`${prefix}: double space in example`)
    if (/undefined|NaN|\[object/.test(example.de + example.ar)) {
      fail(`${prefix}: corrupt example`)
    }
  }

  if (category.contrasts.length < 2) fail(`${prefix}: too few contrasts`)
  for (const contrast of category.contrasts) {
    if (!contrast.other.trim() || !contrast.diff.trim()) {
      fail(`${prefix}: incomplete contrast "${contrast.other}"`)
    }
    if (contrast.example) {
      if (!contrast.example.de.trim() || !contrast.example.ar.trim()) {
        fail(`${prefix}: incomplete contrast example "${contrast.other}"`)
      }
    }
  }

  if (category.mistakes.length < 3) fail(`${prefix}: too few mistakes`)
  for (const mistake of category.mistakes) {
    if (!mistake.wrong.trim() || !mistake.right.trim() || !mistake.why.trim()) {
      fail(`${prefix}: incomplete mistake`)
    }
    if (mistake.wrong === mistake.right) fail(`${prefix}: mistake equals correction`)
  }

  if (category.related.length < 2) fail(`${prefix}: too few related families`)
  for (const related of category.related) {
    if (related.kind === category.id) fail(`${prefix}: self relation`)
    if (!allowedKinds.has(related.kind)) fail(`${prefix}: bad related kind ${related.kind}`)
    if (!related.reason.trim()) fail(`${prefix}: empty relation reason`)
  }
}

for (const kind of PRONOUN_KIND_ORDER) {
  if (!ids.has(kind)) fail(`missing pronoun family: ${kind}`)
}

const get = (id: string) => PRONOUNS.find((category) => category.id === id)

const personal = get('personal')
if (personal) {
  const required = ['ich', 'mich', 'mir', 'du', 'dich', 'dir', 'er', 'ihn', 'ihm', 'sie', 'ihr', 'es', 'wir', 'uns', 'euch', 'ihnen', 'Sie', 'Ihnen']
  for (const form of required) {
    if (!personal.forms.includes(form)) fail(`personal: missing ${form}`)
  }
}

const possessive = get('possessive')
if (possessive) {
  for (const form of ['mein', 'meine', 'meiner', 'meinem', 'meines', 'euer', 'Ihr']) {
    if (!possessive.forms.includes(form)) fail(`possessive: missing ${form}`)
  }
  if (!possessive.articleLink) fail('possessive: missing article link')
  const boundary = possessive.tables.find((table) => table.id === 'possessive-boundary')
  if (!boundary) fail('possessive: missing determiner boundary table')
}

const reflexive = get('reflexive')
if (reflexive) {
  for (const form of ['mich', 'mir', 'dich', 'dir', 'sich', 'uns', 'euch']) {
    if (!reflexive.forms.includes(form)) fail(`reflexive: missing ${form}`)
  }
}

const demonstrative = get('demonstrative')
if (demonstrative) {
  for (const form of ['der', 'die', 'das', 'den', 'dem', 'denen', 'dessen', 'deren', 'dieser', 'diese', 'dieses', 'derselbe', 'derjenige']) {
    if (!demonstrative.forms.includes(form)) fail(`demonstrative: missing ${form}`)
  }
  if (!demonstrative.articleLink) fail('demonstrative: missing article link')
}

const relative = get('relative')
if (relative) {
  for (const form of ['der', 'die', 'das', 'den', 'dem', 'denen', 'dessen', 'deren', 'welcher', 'wer', 'was']) {
    if (!relative.forms.includes(form)) fail(`relative: missing ${form}`)
  }
  for (const phrase of ['الجنس والعدد', 'داخل الجملة الموصولة', 'الاسم الذي يعود عليه']) {
    if (!relative.core.includes(phrase) && !relative.caseLogic.includes(phrase)) {
      fail(`relative: missing rule phrase "${phrase}"`)
    }
  }
  if (!relative.articleLink) fail('relative: missing article link')
}

const interrogative = get('interrogative')
if (interrogative) {
  for (const form of ['wer', 'wen', 'wem', 'wessen', 'was', 'welcher', 'welche', 'welches']) {
    if (!interrogative.forms.includes(form)) fail(`interrogative: missing ${form}`)
  }
  if (!interrogative.articleLink) fail('interrogative: missing article link')
}

const indefinite = get('indefinite')
if (indefinite) {
  for (const form of ['man', 'jemand', 'jemanden', 'niemand', 'etwas', 'nichts', 'jeder', 'alle']) {
    if (!indefinite.forms.includes(form)) fail(`indefinite: missing ${form}`)
  }
  if (!indefinite.articleLink) fail('indefinite: missing article link')
}

const reciprocal = get('reciprocal')
if (reciprocal) {
  for (const form of ['einander', 'miteinander', 'voneinander', 'füreinander']) {
    if (!reciprocal.forms.includes(form)) fail(`reciprocal: missing ${form}`)
  }
}

const impersonal = get('impersonal')
if (impersonal) {
  for (const form of ['es', 'man', 'Sie', 'Ihnen', 'Ihr']) {
    if (!impersonal.forms.includes(form)) fail(`impersonal: missing ${form}`)
  }
  const text = [
    ...impersonal.examples.map((example) => `${example.de} ${example.focus}`),
    ...impersonal.tables.flatMap((table) =>
      table.rows.flatMap((row) => [row.label, ...row.cells]),
    ),
  ].join(' ')
  for (const required of ['Es regnet', 'Es gibt', 'finde es', 'man', 'Sie']) {
    if (!text.includes(required)) fail(`impersonal: missing usage "${required}"`)
  }
}

const requiredArticleLinks = ['possessive', 'demonstrative', 'relative', 'interrogative', 'indefinite']
for (const kind of requiredArticleLinks) {
  const category = get(kind)
  if (category && !category.articleLink) {
    fail(`${kind}: missing cross-reference to Artikel & Determinative`)
  }
}

console.log(`pronoun families: ${PRONOUNS.length}`)
console.log(`examples (including contrasts): ${categoryExampleTotal(PRONOUNS)}`)
console.log(`tables: ${categoryTableTotal(PRONOUNS)}`)
console.log(
  `by family: ${PRONOUNS.map((category) => `${category.short} ${category.tables.length}/${category.examples.length}`).join(' · ')}`,
)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}

console.log('\nAll pronoun families passed structural checks.')
