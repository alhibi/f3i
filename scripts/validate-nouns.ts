import {
  NOUNS,
  NOUN_MAP_ORDER,
  getNoun,
} from '../src/data/nouns'
import { CASE_ORDER, dativePlural, nounCases } from '../src/lib/nouns'
import type { CaseName, Noun } from '../src/lib/nounTypes'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const ARTICLES = { m: 'der', f: 'die', n: 'das' } as const
const DOMAINS = ['everyday', 'work', 'social', 'culture'] as const
const GERMAN_END = /[.!?]$/
const ARABIC_END = /[.!؟]$/

const seen = new Set<string>()

for (const noun of NOUNS) {
  if (seen.has(noun.id)) fail(`duplicate noun: ${noun.id}`)
  seen.add(noun.id)

  if (!noun.lemma.trim()) fail(`${noun.id}: empty lemma`)
  if (noun.article !== ARTICLES[noun.gender]) {
    fail(`${noun.id}: article ${noun.article} does not match gender ${noun.gender}`)
  }
  if (!noun.ar.trim()) fail(`${noun.id}: missing Arabic gloss`)
  if (!noun.senses.length) fail(`${noun.id}: no senses`)

  if (noun.pluralOnly) {
    if (!noun.plural) fail(`${noun.id}: plural-only noun without plural`)
    if (noun.genitive) fail(`${noun.id}: plural-only noun should not set a genitive`)
  } else if (!noun.genitive.trim()) {
    fail(`${noun.id}: missing genitive singular`)
  }

  if (noun.plural !== null && !noun.plural.trim()) {
    fail(`${noun.id}: empty plural string`)
  }

  noun.senses.forEach((sense, index) => {
    if (!sense.ar.trim()) fail(`${noun.id}: sense ${index + 1} has no Arabic`)
    if (!sense.de.trim()) fail(`${noun.id}: sense ${index + 1} has no German`)
    if (/undefined|NaN|\[object/.test(sense.ar + sense.de)) {
      fail(`${noun.id}: corrupt sense ${index + 1}`)
    }
    for (const example of sense.examples ?? []) {
      if (!example.de.trim() || !example.ar.trim()) {
        fail(`${noun.id}: sense ${index + 1} has an incomplete example`)
      }
      if (/undefined|NaN|\[object/.test(example.de + example.ar)) {
        fail(`${noun.id}: sense ${index + 1} has a corrupt example`)
      }
      if (!/[.!?]$/.test(example.de)) {
        fail(`${noun.id}: sense ${index + 1} example needs German punctuation`)
      }
      if (!/[.!؟]$/.test(example.ar)) {
        fail(`${noun.id}: sense ${index + 1} example needs Arabic punctuation`)
      }
    }
  })

  if (noun.senses.length > 4) {
    fail(`${noun.id}: ${noun.senses.length} senses, keep at most four`)
  }

  if (noun.examples.length !== 4) {
    fail(`${noun.id}: ${noun.examples.length} examples, expected 4`)
  }
  const cases = new Set<CaseName>()
  const sentences = new Set<string>()
  for (const example of noun.examples) {
    if (!CASE_ORDER.includes(example.kasus)) {
      fail(`${noun.id}: unknown case ${example.kasus}`)
    }
    if (cases.has(example.kasus)) fail(`${noun.id}: duplicate case ${example.kasus}`)
    cases.add(example.kasus)

    const sentence = example.de.trim()
    if (!sentence) fail(`${noun.id} ${example.kasus}: empty German example`)
    if (sentences.has(sentence)) {
      fail(`${noun.id}: duplicate sentence “${sentence}”`)
    }
    sentences.add(sentence)
    if (!GERMAN_END.test(sentence)) {
      fail(`${noun.id} ${example.kasus}: German lacks punctuation`)
    }
    if (!example.ar.trim()) fail(`${noun.id} ${example.kasus}: empty Arabic example`)
    if (!ARABIC_END.test(example.ar.trim())) {
      fail(`${noun.id} ${example.kasus}: Arabic lacks punctuation`)
    }
    if (/\s{2,}/.test(example.de) || /\s{2,}/.test(example.ar)) {
      fail(`${noun.id} ${example.kasus}: double space`)
    }
    if (/undefined|NaN|\[object/.test(example.de + example.ar)) {
      fail(`${noun.id} ${example.kasus}: corrupt example`)
    }
    if (!/[A-ZÄÖÜ]/.test(sentence) || !/^[A-ZÄÖÜ]/.test(sentence)) {
      fail(`${noun.id} ${example.kasus}: German sentence should start uppercase`)
    }
    if (
      example.sense !== undefined &&
      (example.sense < 1 || example.sense > noun.senses.length)
    ) {
      fail(`${noun.id} ${example.kasus}: sense ${example.sense} does not exist`)
    }
  }
  for (const kasus of CASE_ORDER) {
    if (!cases.has(kasus)) fail(`${noun.id}: missing ${kasus} example`)
  }

  if (noun.collocations.length < 3) {
    fail(`${noun.id}: ${noun.collocations.length} collocations, need at least 3`)
  }
  for (const collocation of noun.collocations) {
    if (!collocation.de.trim() || !collocation.ar.trim()) {
      fail(`${noun.id}: empty collocation`)
    }
  }

  if (noun.derivations.length < 3) {
    fail(`${noun.id}: ${noun.derivations.length} derivations, need at least 3`)
  }
  for (const derivation of noun.derivations) {
    if (!derivation.de.trim() || !derivation.ar.trim() || !derivation.kind.trim()) {
      fail(`${noun.id}: incomplete derivation`)
    }
  }

  if (!noun.confusions.length) fail(`${noun.id}: no confusions`)
  for (const confusion of noun.confusions) {
    if (!confusion.other.trim() || !confusion.diff.trim()) {
      fail(`${noun.id}: incomplete confusion`)
    }
  }

  if (!noun.mistakes.length) fail(`${noun.id}: no typical mistake`)
  for (const mistake of noun.mistakes) {
    if (!mistake.wrong.trim() || !mistake.right.trim() || !mistake.why.trim()) {
      fail(`${noun.id}: incomplete mistake`)
    }
  }

  if (
    noun.declension === 'weak' &&
    (!noun.accusativeSingular || !noun.dativeSingular)
  ) {
    fail(`${noun.id}: weak noun must supply accusative and dative stems`)
  }

  // The case table must always be complete.
  const rows = nounCases(noun)
  for (const row of rows) {
    if (!row.singular && !noun.pluralOnly) fail(`${noun.id} ${row.kasus}: no singular`)
    if (!row.plural && noun.plural) fail(`${noun.id} ${row.kasus}: no plural form`)
  }

  if (noun.plural) {
    const dative = dativePlural(noun.plural)
    if (/\s/.test(dative) || /nn$/.test(dative)) {
      fail(`${noun.id}: suspicious dative plural “${dative}”`)
    }
  }
}

for (const domain of DOMAINS) {
  const count = NOUNS.filter((noun) => noun.domain === domain).length
  if (count < 15) fail(`domain ${domain}: only ${count} nouns`)
}

const mapIds = new Set(NOUN_MAP_ORDER)
if (NOUN_MAP_ORDER.length !== NOUNS.length) {
  fail(
    `map order has ${NOUN_MAP_ORDER.length} ids for ${NOUNS.length} nouns`,
  )
}
for (const id of NOUN_MAP_ORDER) {
  if (!getNoun(id)) fail(`map order references unknown noun “${id}”`)
}
for (const noun of NOUNS) {
  if (!mapIds.has(noun.id)) fail(`noun “${noun.id}” is missing from the map`)
}

const EXPECTED_FORMS: Record<string, { plural: string | null; genitive: string }> = {
  termin: { plural: 'Termine', genitive: 'Termins' },
  brot: { plural: 'Brote', genitive: 'Brotes' },
  kollege: { plural: 'Kollegen', genitive: 'Kollegen' },
  nachbar: { plural: 'Nachbarn', genitive: 'Nachbarn' },
  mensch: { plural: 'Menschen', genitive: 'Menschen' },
  name: { plural: 'Namen', genitive: 'Namens' },
  herz: { plural: 'Herzen', genitive: 'Herzens' },
  interesse: { plural: 'Interessen', genitive: 'Interesses' },
  eltern: { plural: 'Eltern', genitive: '' },
  leute: { plural: 'Leute', genitive: '' },
  publikum: { plural: null, genitive: 'Publikums' },
  gehalt: { plural: 'Gehälter', genitive: 'Gehalts' },
}

for (const [id, expected] of Object.entries(EXPECTED_FORMS)) {
  const noun = getNoun(id)
  if (!noun) {
    fail(`missing sample noun “${id}”`)
    continue
  }
  if (noun.plural !== expected.plural) {
    fail(`${id}: plural ${noun.plural}, expected ${expected.plural}`)
  }
  if (noun.genitive !== expected.genitive) {
    fail(`${id}: genitive ${noun.genitive}, expected ${expected.genitive}`)
  }
}

const levelCounts = ['A1', 'A2', 'B1', 'B2'].map((level) => [
  level,
  NOUNS.filter((noun) => noun.level === level).length,
])

console.log(`nouns: ${NOUNS.length}`)
console.log(`domains:`, Object.fromEntries(
  DOMAINS.map((domain) => [domain, NOUNS.filter((noun) => noun.domain === domain).length]),
))
console.log(`levels:`, Object.fromEntries(levelCounts))
console.log(`examples: ${NOUNS.reduce((total, noun) => total + noun.examples.length, 0)}`)
console.log(`senses: ${NOUNS.reduce((total, noun) => total + noun.senses.length, 0)}`)
console.log(
  `collocations: ${NOUNS.reduce((total, noun) => total + noun.collocations.length, 0)}`,
)
console.log(
  `derivations: ${NOUNS.reduce((total, noun) => total + noun.derivations.length, 0)}`,
)

function printNoun(noun: Noun) {
  console.log(
    `\n── ${noun.article} ${noun.lemma} — ${noun.ar} · ${noun.declension} · ${noun.countability}`,
  )
  for (const row of nounCases(noun)) {
    console.log(
      `  ${row.label.padEnd(10)} ${String(row.singular ?? '—').padEnd(18)} ${row.plural ?? '—'}`,
    )
  }
  for (const example of noun.examples) {
    console.log(`    ${example.kasus}  ${example.de} — ${example.ar}`)
  }
}

for (const id of ['termin', 'kollege', 'name', 'herz', 'eltern', 'brot']) {
  const noun = getNoun(id)
  if (noun) printNoun(noun)
}

if (NOUNS.length !== 176) fail(`expected 176 nouns, found ${NOUNS.length}`)
if (NOUNS.filter((noun) => noun.level === 'B2').length < 28) {
  fail(`expected at least 28 B2 nouns, found ${NOUNS.filter((noun) => noun.level === 'B2').length}`)
}
if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('\nAll nouns passed structural and example checks.')
