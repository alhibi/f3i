/**
 * Bestiary gate: the 120 animals, their articles, plurals, animal groups,
 * kinds, Arabic respellings, plate order and search behaviour are checked
 * before every build. The shared pronunciation key is checked here too,
 * against real entries from all three open chapters.
 */
import { WORLD_COUNTRIES } from '../src/data/worldCountries'
import { WORLD_PLANTS } from '../src/data/worldPlants'
import { WORLD_ANIMALS } from '../src/data/worldAnimals'
import {
  ANIMAL_GROUP_COUNT,
  PRONUNCIATION_KEY_ITEMS,
  WORLD_ANIMAL_GROUP_GERMAN,
  WORLD_ANIMAL_GROUP_LABELS,
  WORLD_ANIMAL_GROUP_ORDER,
  WORLD_ANIMAL_GROUP_TARGETS,
  WORLD_ANIMAL_GROUPS,
  animalWithArticle,
  createAnimalSearchIndex,
  spokenAnimalName,
} from '../src/lib/world'
import type { AnimalGroupId, WorldAnimal } from '../src/lib/worldTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ARABIC_WITH_SPACES = /^[\u0621-\u064A\u064B-\u0652 ]+$/
const LATIN = /[A-Za-z]/
const HARAKA = /[\u064B-\u0652]/
/** Short vowels only: shadda is part of the spelling of names like حبّار. */
const VOWEL_HARAKA = /[\u064B-\u0650\u0652]/
const TATWEEL = /\u0640/
const ARTICLES = new Set(['der', 'die', 'das'])
const GERMAN_NAME = /^[A-ZÄÖÜ][A-Za-zäöüßÄÖÜ -]*$/
const GERMAN_FAMILY = /^[A-ZÄÖÜ][A-Za-zäöüßÄÖÜ -]*$/

function foldGerman(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// ── Plates ──────────────────────────────────────────────────────────────────
for (const group of WORLD_ANIMAL_GROUP_ORDER) {
  if (!WORLD_ANIMAL_GROUP_LABELS[group]?.trim()) {
    fail(`${group}: missing Arabic plate label`)
  }
  if (!WORLD_ANIMAL_GROUP_GERMAN[group]?.trim()) {
    fail(`${group}: missing German plate label`)
  }
}
if (WORLD_ANIMAL_GROUPS.length !== WORLD_ANIMAL_GROUP_ORDER.length) {
  fail('WORLD_ANIMAL_GROUPS does not match the plate order')
}

const counted: Record<string, number> = {}
for (const group of WORLD_ANIMAL_GROUP_ORDER) counted[group] = 0

const germanKeys = new Map<string, string>()
const arabicNames = new Map<string, string>()
const spokenNames = new Map<string, string>()
const familyPairs = new Map<string, string>()
const familyReverse = new Map<string, string>()
const familySet = new Set<string>()

let previousInGroup: { group: AnimalGroupId; key: string; de: string } | null = null
let notes = 0
let plurals = 0
let articles = { der: 0, die: 0, das: 0 }

for (const animal of WORLD_ANIMALS) {
  const tag = `${animal.de || '(no German name)'} (${animal.ar || '—'})`

  if (!animal.de.trim()) fail(`${tag}: empty German name`)
  if (animal.de !== animal.de.trim()) fail(`${tag}: German name has outer space`)
  if (/\s{2,}/.test(animal.de)) fail(`${tag}: German name has double spaces`)
  if (/^(der|die|das)\s/i.test(animal.de)) {
    fail(`${tag}: store the article in the article field, not in de`)
  }
  if (/[.!?]$/.test(animal.de)) fail(`${tag}: German name ends with punctuation`)
  if (!GERMAN_NAME.test(animal.de)) fail(`${tag}: German name has unexpected characters`)

  const germanKey = foldGerman(animal.de)
  const germanSeen = germanKeys.get(germanKey)
  if (germanSeen) fail(`${tag}: duplicate German name with ${germanSeen}`)
  germanKeys.set(germanKey, animal.de)

  if (!WORLD_ANIMAL_GROUP_ORDER.includes(animal.group)) {
    fail(`${tag}: unknown plate ${String(animal.group)}`)
  } else {
    counted[animal.group] += 1
  }

  if (!animal.ar.trim()) fail(`${tag}: empty Arabic name`)
  if (animal.ar !== animal.ar.trim()) fail(`${tag}: Arabic name has outer space`)
  if (LATIN.test(animal.ar)) fail(`${tag}: Arabic name contains Latin letters`)
  if (VOWEL_HARAKA.test(animal.ar)) {
    fail(`${tag}: Arabic name carries vowel marks: ${animal.ar}`)
  }
  if (!ARABIC_WITH_SPACES.test(animal.ar)) {
    fail(`${tag}: Arabic name has unexpected characters`)
  }
  if (/\s{2,}/.test(animal.ar)) fail(`${tag}: Arabic name has double spaces`)
  const arabicSeen = arabicNames.get(animal.ar)
  if (arabicSeen) fail(`${tag}: duplicate Arabic name with ${arabicSeen}`)
  arabicNames.set(animal.ar, animal.de)

  if (!animal.say.trim()) fail(`${tag}: empty pronunciation`)
  if (animal.say !== animal.say.trim()) fail(`${tag}: pronunciation has outer space`)
  if (/\s{2,}/.test(animal.say)) fail(`${tag}: pronunciation has double spaces`)
  if (LATIN.test(animal.say)) fail(`${tag}: pronunciation contains Latin letters`)
  if (TATWEEL.test(animal.say)) fail(`${tag}: pronunciation contains a tatweel`)
  if (!ARABIC_WITH_SPACES.test(animal.say)) {
    fail(`${tag}: pronunciation has unexpected characters`)
  }
  if (!HARAKA.test(animal.say)) {
    fail(`${tag}: pronunciation is not vocalised: ${animal.say}`)
  }
  if (animal.say.length < 3) fail(`${tag}: pronunciation is too short`)
  const spokenSeen = spokenNames.get(animal.say)
  if (spokenSeen) fail(`${tag}: duplicate pronunciation with ${spokenSeen}`)
  spokenNames.set(animal.say, animal.de)

  if (!ARTICLES.has(animal.article)) {
    fail(`${tag}: unknown article ${String(animal.article)}`)
  } else {
    articles[animal.article] += 1
  }

  if (animal.plural !== undefined) {
    plurals += 1
    if (!animal.plural.trim()) fail(`${tag}: empty plural; omit the field`)
    if (animal.plural !== animal.plural.trim()) fail(`${tag}: plural has outer space`)
    if (/\s{2,}/.test(animal.plural)) fail(`${tag}: plural has double spaces`)
    if (!LATIN.test(animal.plural)) fail(`${tag}: plural has no Latin`)
    if (!GERMAN_NAME.test(animal.plural)) {
      fail(`${tag}: plural has unexpected characters: ${animal.plural}`)
    }
    if (/^(der|die|das)\s/i.test(animal.plural)) {
      fail(`${tag}: plural carries an article: ${animal.plural}`)
    }
    if (/[.!?]$/.test(animal.plural)) fail(`${tag}: plural ends with punctuation`)
    if (animal.plural.toLowerCase() === animal.de.toLowerCase()) {
      fail(`${tag}: plural repeats the singular; omit it`)
    }
  }

  if (!animal.family.trim()) fail(`${tag}: empty family`)
  if (animal.family !== animal.family.trim()) fail(`${tag}: family has outer space`)
  if (LATIN.test(animal.family) || !ARABIC_WITH_SPACES.test(animal.family)) {
    fail(`${tag}: family must be Arabic: ${animal.family}`)
  }
  if (animal.family.length < 4) fail(`${tag}: family is too short`)
  familySet.add(animal.family)

  if (!animal.familyDe.trim()) fail(`${tag}: empty German family`)
  if (animal.familyDe !== animal.familyDe.trim()) {
    fail(`${tag}: German family has outer space`)
  }
  if (!GERMAN_FAMILY.test(animal.familyDe)) {
    fail(`${tag}: German family has unexpected characters: ${animal.familyDe}`)
  }
  const knownDe = familyPairs.get(animal.family)
  if (knownDe && knownDe !== animal.familyDe) {
    fail(`${tag}: ${animal.family} is «${knownDe}» elsewhere, not «${animal.familyDe}»`)
  }
  familyPairs.set(animal.family, animal.familyDe)
  const knownAr = familyReverse.get(animal.familyDe)
  if (knownAr && knownAr !== animal.family) {
    fail(`${tag}: ${animal.familyDe} is «${knownAr}» elsewhere, not «${animal.family}»`)
  }
  familyReverse.set(animal.familyDe, animal.family)

  if (!animal.kind.trim()) fail(`${tag}: empty kind`)
  if (animal.kind !== animal.kind.trim()) fail(`${tag}: kind has outer space`)
  if (LATIN.test(animal.kind) || !ARABIC_WITH_SPACES.test(animal.kind)) {
    fail(`${tag}: kind must be Arabic: ${animal.kind}`)
  }
  if (animal.kind.length < 4) fail(`${tag}: kind is too short`)

  if (animal.note !== undefined) {
    notes += 1
    if (animal.note !== animal.note.trim()) fail(`${tag}: note has outer space`)
    if (animal.note.length < 8) fail(`${tag}: note is too short`)
    if (!/[\u0621-\u064A]/.test(animal.note)) {
      fail(`${tag}: note has no Arabic text`)
    }
    if (/\s{2,}/.test(animal.note)) fail(`${tag}: note has double spaces`)
  }

  // Plates are stored as contiguous blocks, each sorted by German name.
  if (previousInGroup && previousInGroup.group !== animal.group) {
    previousInGroup = null
  }
  if (previousInGroup && germanKey < previousInGroup.key) {
    fail(
      `${tag}: not alphabetical inside ${animal.group}; comes after ${previousInGroup.de}`,
    )
  }
  previousInGroup = { group: animal.group, key: germanKey, de: animal.de }
}

const EXPECTED_TOTAL = WORLD_ANIMAL_GROUP_ORDER.reduce(
  (sum, group) => sum + WORLD_ANIMAL_GROUP_TARGETS[group],
  0,
)
if (WORLD_ANIMALS.length !== EXPECTED_TOTAL) {
  fail(`animals: ${WORLD_ANIMALS.length}, expected ${EXPECTED_TOTAL}`)
}
for (const group of WORLD_ANIMAL_GROUP_ORDER) {
  const target = WORLD_ANIMAL_GROUP_TARGETS[group]
  if (counted[group] !== target) {
    fail(`${group}: ${counted[group]} animals, expected ${target}`)
  }
}

const blockOrder: AnimalGroupId[] = []
for (const animal of WORLD_ANIMALS) {
  if (blockOrder[blockOrder.length - 1] !== animal.group) {
    blockOrder.push(animal.group)
  }
}
if (blockOrder.join(',') !== WORLD_ANIMAL_GROUP_ORDER.join(',')) {
  fail(`animal plates out of order: ${blockOrder.join(', ')}`)
}

for (const group of WORLD_ANIMAL_GROUPS) {
  for (const animal of group.animals) {
    if (animal.group !== group.group) {
      fail(`${animal.de}: sits under the wrong plate group`)
    }
  }
}

if (ANIMAL_GROUP_COUNT !== familySet.size) {
  fail(`ANIMAL_GROUP_COUNT is ${ANIMAL_GROUP_COUNT}, expected ${familySet.size}`)
}
if (familySet.size < 40) {
  fail(`only ${familySet.size} animal groups; expected a rich spread`)
}
if (notes < 60) {
  fail(`only ${notes} animal notes; expected helpful notes on many entries`)
}

// ── Helper checks ───────────────────────────────────────────────────────────
function byName(de: string): WorldAnimal {
  const found = WORLD_ANIMALS.find((animal) => animal.de === de)
  if (!found) throw new Error(`Missing fixture animal ${de}`)
  return found
}

const expectedForms: [string, string][] = [
  ['Hund', 'der Hund'],
  ['Katze', 'die Katze'],
  ['Pferd', 'das Pferd'],
  ['Eichhörnchen', 'das Eichhörnchen'],
  ['Löwe', 'der Löwe'],
  ['Vogel', 'der Vogel'],
]
for (const [de, expected] of expectedForms) {
  const animal = byName(de)
  if (animalWithArticle(animal) !== expected) {
    fail(`${de}: written form ${animalWithArticle(animal)}, expected ${expected}`)
  }
  if (spokenAnimalName(animal) !== expected) {
    fail(`${de}: spoken form ${spokenAnimalName(animal)}, expected ${expected}`)
  }
}

// ── Shared pronunciation key ────────────────────────────────────────────────
if (PRONUNCIATION_KEY_ITEMS.length !== 16) {
  fail(`pronunciation key: ${PRONUNCIATION_KEY_ITEMS.length} items, expected 16`)
}
const marks = new Set<string>()
const allSpoken = new Set<string>([
  ...WORLD_COUNTRIES.map((country) => country.say),
  ...WORLD_PLANTS.map((plant) => plant.say),
  ...WORLD_ANIMALS.map((animal) => animal.say),
])
for (const item of PRONUNCIATION_KEY_ITEMS) {
  if (!item.mark.trim()) fail('pronunciation key: empty mark')
  if (marks.has(item.mark)) fail(`pronunciation key: duplicate mark ${item.mark}`)
  marks.add(item.mark)
  if (!item.rule.trim()) fail(`pronunciation key ${item.mark}: empty rule`)
  const examples = item.ex.split(' · ').map((part) => part.trim())
  if (examples.length === 0) fail(`pronunciation key ${item.mark}: no example`)
  const core = item.mark.replace(/^ـ/, '')
  for (const example of examples) {
    if (!allSpoken.has(example)) {
      fail(
        `pronunciation key ${item.mark}: example «${example}» is not a country, plant or animal pronunciation`,
      )
    }
    if (!example.includes(core)) {
      fail(
        `pronunciation key ${item.mark}: example «${example}» does not show the mark`,
      )
    }
  }
}
for (const required of ['بْف', 'شْت']) {
  if (!marks.has(required)) {
    fail(`pronunciation key: missing the ${required} mark`)
  }
}

// ── Search checks ───────────────────────────────────────────────────────────
const search = createAnimalSearchIndex()
function expectFirst(query: string, de: string) {
  const hit = search.search(query)[0]
  if (!hit || hit.de !== de) {
    fail(`animal search «${query}» opened ${hit?.de ?? 'nothing'}, expected ${de}`)
  }
}
expectFirst('hund', 'Hund')
expectFirst('der hund', 'Hund')
expectFirst('هوند', 'Hund')
expectFirst('هُونْد', 'Hund')
expectFirst('كلب', 'Hund')
expectFirst('katze', 'Katze')
expectFirst('قطة', 'Katze')
expectFirst('kater', 'Kater')
expectFirst('pferd', 'Pferd')
expectFirst('بفيرد', 'Pferd')
expectFirst('vogel', 'Vogel')
expectFirst('فُوغِل', 'Vogel')
expectFirst('wolf', 'Wolf')
expectFirst('ذئب', 'Wolf')
expectFirst('فولف', 'Wolf')
expectFirst('löwe', 'Löwe')
expectFirst('loewe', 'Löwe')
expectFirst('أسد', 'Löwe')
expectFirst('eule', 'Eule')
expectFirst('أويله', 'Eule')
expectFirst('schmetterling', 'Schmetterling')
expectFirst('فراشة', 'Schmetterling')
expectFirst('biene', 'Biene')
expectFirst('نحلة', 'Biene')
expectFirst('eichhörnchen', 'Eichhörnchen')
expectFirst('سنجاب', 'Eichhörnchen')
expectFirst('آلْ', 'Aal')
expectFirst('hunde', 'Hund')
expectFirst('pferde', 'Pferd')
expectFirst('ziegen', 'Ziege')
expectFirst('vögel', 'Vogel')
if (search.search('insekten')[0]?.group !== 'insects') {
  fail('German plate search «Insekten» did not open an insect first')
}

const plateSearch: [AnimalGroupId, string][] = [
  ['petsFarm', 'Haustiere'],
  ['wildMammals', 'Säugetiere'],
  ['birds', 'Vögel'],
  ['reptilesAmphibians', 'Reptilien'],
  ['fishWater', 'Fische'],
  ['insects', 'Insekten'],
]
for (const [group, query] of plateSearch) {
  const target = WORLD_ANIMAL_GROUP_TARGETS[group]
  const hits = search.search(query)
  const top = hits.slice(0, target)
  if (top.length !== target || top.some((animal) => animal.group !== group)) {
    fail(
      `German plate search «${query}» did not return the ${target} ${group} animals first (got ${hits.slice(0, 5).map((animal) => animal.de).join(', ') || 'nothing'})`,
    )
  }
}

// Every entry must find itself first from its own name, article form, Arabic
// name, plural and pronunciation (with and without short vowels).
const withoutHaraka = (value: string) => value.replace(/[\u064B-\u0652]/g, '')
for (const animal of WORLD_ANIMALS) {
  const queries = [
    animal.de,
    animal.ar,
    animal.say,
    withoutHaraka(animal.say),
    animalWithArticle(animal),
    ...(animal.plural ? [animal.plural] : []),
  ]
  for (const query of queries) {
    const hit = search.search(query)[0]
    if (!hit || hit.de !== animal.de) {
      fail(
        `animal search «${query}» opened ${hit?.de ?? 'nothing'}, expected ${animal.de}`,
      )
    }
  }
}

const reptiles = search.search('الزواحف والبرمائيات')
if (reptiles.length !== WORLD_ANIMAL_GROUP_TARGETS.reptilesAmphibians) {
  fail(
    `animal search «الزواحف والبرمائيات» returned ${reptiles.length}, expected ${WORLD_ANIMAL_GROUP_TARGETS.reptilesAmphibians}`,
  )
}
const insects = search.search('الحشرات واللافقاريات')
if (insects.length !== WORLD_ANIMAL_GROUP_TARGETS.insects) {
  fail(
    `animal search «الحشرات واللافقاريات» returned ${insects.length}, expected ${WORLD_ANIMAL_GROUP_TARGETS.insects}`,
  )
}
const cats = search.search('المجموعة السنورية')
if (cats.length !== 5) {
  fail(`animal search «المجموعة السنورية» returned ${cats.length}, expected 5`)
}
const pigs = search.search('المجموعة الخنزيرية')
if (pigs.length !== 3) {
  fail(`animal search «المجموعة الخنزيرية» returned ${pigs.length}, expected 3`)
}
if (search.search('zzzzzz').length !== 0) fail('a nonsense animal query returned results')
if (search.search('Deutschland').length !== 0 || search.search('Rose').length !== 0) {
  fail('a country or plant name returned animals')
}

if (issues.length > 0) {
  for (const issue of issues) console.error('✗', issue)
  console.error(`\n${issues.length} animal problem(s)`)
  process.exit(1)
}

console.log(
  `bestiary: ${WORLD_ANIMALS.length} animals across ${WORLD_ANIMAL_GROUP_ORDER.length} plates · ${familySet.size} groups · ${plurals} plurals · ${notes} notes · ${articles.der} der / ${articles.die} die / ${articles.das} das · key ${PRONUNCIATION_KEY_ITEMS.length} marks`,
)
for (const group of WORLD_ANIMAL_GROUP_ORDER) {
  console.log(`  ${WORLD_ANIMAL_GROUP_LABELS[group]}: ${counted[group]}`)
}
console.log('\nAnimal validation passed.')
