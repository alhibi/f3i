import { VERBS } from '../src/data/verbs'
import { conjugate, totalForms } from '../src/lib/grammar'
import { ARABIC } from '../src/lib/arabic'

let problems = 0
const fail = (msg: string) => {
  problems += 1
  console.error('✗', msg)
}

const seen = new Set<string>()
for (const v of VERBS) {
  if (seen.has(v.inf)) fail(`duplicate infinitive: ${v.inf}`)
  seen.add(v.inf)
  if (!ARABIC[v.inf]) fail(`${v.inf}: missing Arabic meaning spec`)
  const c = conjugate(v)
  const all = c.moods.flatMap((m) => m.tenses)
  if (all.length !== 14) fail(`${v.inf}: ${all.length} tenses`)
  for (const t of all) {
    if (t.forms.length !== 6) fail(`${v.inf} ${t.id}: ${t.forms.length} forms`)
    for (const f of t.forms) {
      if (!f.trim()) fail(`${v.inf} ${t.id}: empty form`)
      if (/\s{2,}/.test(f)) fail(`${v.inf} ${t.id}: double space in "${f}"`)
    }
    if (t.translations.length !== 6) fail(`${v.inf} ${t.id}: ${t.translations.length} translations`)
    t.translations.forEach((translation, index) => {
      if (!translation || !translation.trim()) fail(`${v.inf} ${t.id} [${index}]: empty translation`)
      if (/undefined|NaN|\[object/.test(translation)) fail(`${v.inf} ${t.id} [${index}]: corrupt translation "${translation}"`)
      if (/\s{2,}/.test(translation)) fail(`${v.inf} ${t.id} [${index}]: double space in "${translation}"`)
    })
  }
  if (c.imperative && !c.imperativeAr) fail(`${v.inf}: no Arabic imperative`)
  if (c.imperativeAr) {
    for (const value of Object.values(c.imperativeAr)) {
      if (!value || !value.trim()) fail(`${v.inf}: empty Arabic imperative`)
    }
  }
  if (c.praeteritum.includes('  ')) fail(`${v.inf}: principal parts spacing`)
  if (c.imperative) {
    if (v.kind === 'modal') fail(`${v.inf}: modal has imperative`)
  } else if (v.kind !== 'modal') {
    fail(`${v.inf}: missing imperative`)
  }
}

const total = VERBS.reduce((sum, v) => sum + totalForms(v), 0)
console.log(`verbs: ${VERBS.length}`)
console.log(`generated forms: ${total}`)
console.log(`life verbs: ${VERBS.filter((v) => v.life).length}`)
console.log(`levels:`, Object.fromEntries(
  ['A1', 'A2', 'B1', 'B2'].map((l) => [l, VERBS.filter((v) => v.level === l).length]),
))

const samples = ['sein', 'sagen', 'fahren', 'anfangen', 'aussehen', 'vorstellen', 'vergessen', 'empfehlen', 'halten', 'wissen', 'arbeiten', 'handeln', 'können', 'umziehen', 'vergleichen', 'essen', 'frühstücken', 'aufstehen', 'bewerben', 'entlassen', 'zuhören', 'kennenlernen', 'herunterladen', 'atmen', 'spazieren']
for (const inf of samples) {
  const v = VERBS.find((x) => x.inf === inf)!
  if (!v) {
    console.log('missing sample', inf)
    continue
  }
  const c = conjugate(v)
  console.log(`\n${inf} — ${v.ar}`)
  for (const t of c.moods.flatMap((m) => m.tenses)) {
    console.log(t.id.padEnd(22), t.forms.join(' | '))
  }
  console.log('imperative'.padEnd(22), c.imperative ? `${c.imperative.du} | ${c.imperative.ihr} | ${c.imperative.sie}` : '—')
}

if (VERBS.length !== 240) fail(`expected 240 verbs, found ${VERBS.length}`)
if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('\nAll verbs passed structural checks.')
