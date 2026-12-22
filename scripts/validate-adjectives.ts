import { ADJECTIVES } from '../src/data/adjectives'
import { NOUNS } from '../src/data/adjectiveNouns'
import {
  adjectiveDetail,
  exampleCount,
  formCount,
  knownNoun,
} from '../src/lib/adjectives'

let problems = 0
let generatedExamples = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

// Gradable adjectives: 3 degrees + 4 genders, three examples each, plus the
// hero card. Non-gradable adjectives (gleich, möglich, besetzt) show only the
// positive degree plus the four gender blocks.
const expectedBlocks = (adjective: { nonGradable?: boolean }) =>
  adjective.nonGradable ? 5 : 7
const expectedExamples = (adjective: { nonGradable?: boolean }) =>
  adjective.nonGradable ? 16 : 22

const seen = new Set<string>()

for (const adjective of ADJECTIVES) {
  if (seen.has(adjective.id)) fail(`duplicate adjective: ${adjective.id}`)
  seen.add(adjective.id)

  if (!adjective.ar.trim()) fail(`${adjective.id}: missing Arabic gloss`)
  if (!adjective.comp.trim()) fail(`${adjective.id}: missing comparative`)
  if (!adjective.sup.trim()) fail(`${adjective.id}: missing superlative`)
  if (!adjective.comp.endsWith('er')) fail(`${adjective.id}: comparative does not end in -er: ${adjective.comp}`)
  if (!adjective.sup.endsWith('en')) fail(`${adjective.id}: superlative does not end in -en: ${adjective.sup}`)
  if (!adjective.compAr.trim()) fail(`${adjective.id}: missing Arabic comparative`)
  for (const key of ['m', 'f', 'p'] as const) {
    if (!adjective.arAgree[key].trim()) fail(`${adjective.id}: empty arAgree.${key}`)
  }
  if (adjective.pairs.length !== 2) fail(`${adjective.id}: ${adjective.pairs.length} comparison pairs`)

  for (const pair of adjective.pairs) {
    if (!pair.a.trim() || !pair.b.trim()) fail(`${adjective.id}: empty comparison term`)
    if (!pair.ar.trim()) fail(`${adjective.id}: empty Arabic comparison`)
    if (!/[.؟]$/.test(pair.ar)) fail(`${adjective.id}: Arabic comparison lacks punctuation: ${pair.ar}`)
  }

  let hasUnknownNoun = false
  for (const gender of ['m', 'f', 'n'] as const) {
    const keys = adjective.nouns[gender]
    if (keys.length !== 3) fail(`${adjective.id}: ${gender} has ${keys.length} nouns`)
    for (const key of keys) {
      if (!knownNoun(key)) {
        fail(`${adjective.id}: unknown noun “${key}”`)
        hasUnknownNoun = true
        continue
      }
      if (NOUNS[key].gender !== gender) {
        fail(`${adjective.id}: noun “${key}” is ${NOUNS[key].gender}, used as ${gender}`)
      }
    }
  }
  if (hasUnknownNoun) continue

  const pluralBases = [
    adjective.nouns.m[0],
    adjective.nouns.f[0],
    adjective.nouns.n[0],
  ]
  for (const key of pluralBases) {
    const item = NOUNS[key]
    if (item?.human && item.arGender === 'f') {
      fail(`${adjective.id}: plural base “${key}” is a feminine human; Arabic needs a feminine plural form`)
    }
  }

  const detail = adjectiveDetail(adjective)
  generatedExamples += exampleCount(detail)
  if (!detail.hero.de || !detail.hero.ar) fail(`${adjective.id}: empty hero example`)
  const degreesExpected = adjective.nonGradable ? 1 : 3
  if (detail.degrees.length !== degreesExpected) {
    fail(
      `${adjective.id}: ${detail.degrees.length} degree blocks, expected ${degreesExpected}`,
    )
  }
  if (detail.genders.length !== 4) {
    fail(`${adjective.id}: ${detail.genders.length} gender blocks, expected 4`)
  }
  if (formCount(detail) !== expectedBlocks(adjective)) {
    fail(
      `${adjective.id}: ${formCount(detail)} form blocks, expected ${expectedBlocks(adjective)}`,
    )
  }
  if (exampleCount(detail) !== expectedExamples(adjective)) {
    fail(
      `${adjective.id}: ${exampleCount(detail)} examples, expected ${expectedExamples(adjective)}`,
    )
  }

  const sentences = new Set<string>()
  const allExamples = [
    detail.hero,
    ...detail.degrees.flatMap((block) => block.examples),
    ...detail.genders.flatMap((block) => block.examples),
  ]
  if (allExamples.length !== expectedExamples(adjective)) {
    fail(`${adjective.id}: ${allExamples.length} displayed examples`)
  }
  for (const item of allExamples) {
    const sentence = item.de.trim()
    if (sentences.has(sentence)) {
      fail(`${adjective.id}: duplicate displayed sentence “${sentence}”`)
    }
    sentences.add(sentence)
  }

  for (const block of [...detail.degrees, ...detail.genders]) {
    if (block.examples.length !== 3) {
      fail(`${adjective.id} ${block.id}: ${block.examples.length} examples`)
    }
    const keys = new Set<string>()
    for (const item of block.examples) {
      if (keys.has(item.key)) fail(`${adjective.id} ${block.id}: duplicate key ${item.key}`)
      keys.add(item.key)
      if (!item.de.trim()) fail(`${adjective.id} ${block.id}: empty German example`)
      if (!item.ar.trim()) fail(`${adjective.id} ${block.id}: empty Arabic example`)
      if (/undefined|NaN|\[object/.test(item.de + item.ar)) {
        fail(`${adjective.id} ${block.id}: corrupt example`)
      }
      if (/\s{2,}/.test(item.de) || /\s{2,}/.test(item.ar)) {
        fail(`${adjective.id} ${block.id}: double space`)
      }
      if (!/[.؟!]$/.test(item.de)) fail(`${adjective.id} ${block.id}: German example lacks punctuation: ${item.de}`)
      if (!/[.؟!]$/.test(item.ar)) fail(`${adjective.id} ${block.id}: Arabic example lacks punctuation: ${item.ar}`)
    }
  }
}

const levels = ['A1', 'A2', 'B1', 'B2'] as const
console.log(`adjectives: ${ADJECTIVES.length}`)
console.log(`levels:`, Object.fromEntries(levels.map((level) => [level, ADJECTIVES.filter((item) => item.level === level).length])))
console.log(
  `generated examples: ${generatedExamples} (${generatedExamples / ADJECTIVES.length} per adjective)`,
)
const totalExpected = ADJECTIVES.reduce(
  (sum, adjective) => sum + expectedExamples(adjective),
  0,
)
if (generatedExamples !== totalExpected) {
  fail(`example total ${generatedExamples} != ${totalExpected}`)
}
console.log(`unique nouns used: ${new Set(ADJECTIVES.flatMap((item) => [...item.nouns.m, ...item.nouns.f, ...item.nouns.n])).size}`)

for (const id of ['gut', 'groß', 'hoch', 'teuer', 'dunkel', 'müde', 'pünktlich', 'zufrieden']) {
  const adjective = ADJECTIVES.find((item) => item.id === id)
  if (!adjective) {
    fail(`missing sample ${id}`)
    continue
  }
  const detail = adjectiveDetail(adjective)
  console.log(`\n── ${adjective.id} · ${adjective.ar} · ${adjective.comp} · am ${adjective.sup}`)
  console.log(`forms: ${detail.forms.m} | ${detail.forms.f} | ${detail.forms.n} | ${detail.forms.pl}`)
  console.log(`hero: ${detail.hero.de} — ${detail.hero.ar}`)
  for (const block of [...detail.degrees, ...detail.genders]) {
    console.log(`  ${block.label.padEnd(13)} ${block.form}`)
    for (const item of block.examples) console.log(`    ${item.de}  —  ${item.ar}`)
  }
}

if (ADJECTIVES.length !== 140) fail(`expected 140 adjectives, found ${ADJECTIVES.length}`)
if (ADJECTIVES.filter((item) => item.level === 'B2').length < 31) {
  fail(`expected at least 31 B2 adjectives, found ${ADJECTIVES.filter((item) => item.level === 'B2').length}`)
}
if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('\nAll adjectives passed structural and example checks.')
