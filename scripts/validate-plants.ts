/**
 * Herbarium gate: the 124 plants, their articles, plurals, botanical
 * families, growth types, Arabic respellings, sheet order and search
 * behaviour are checked before every build. The shared pronunciation key
 * is checked here too, against real entries from all three open chapters.
 */
import { WORLD_COUNTRIES } from '../src/data/worldCountries'
import { WORLD_PLANTS } from '../src/data/worldPlants'
import { WORLD_ANIMALS } from '../src/data/worldAnimals'
import {
  PLANT_FAMILY_COUNT,
  PRONUNCIATION_KEY_ITEMS,
  WORLD_PLANT_GROUP_GERMAN,
  WORLD_PLANT_GROUP_LABELS,
  WORLD_PLANT_GROUP_ORDER,
  WORLD_PLANT_GROUP_TARGETS,
  WORLD_PLANT_GROUPS,
  createPlantSearchIndex,
  plantWithArticle,
  spokenPlantName,
} from '../src/lib/world'
import type { PlantGroupId, WorldPlant } from '../src/lib/worldTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ARABIC_WITH_SPACES = /^[\u0621-\u064A\u064B-\u0652 ]+$/
const LATIN = /[A-Za-z]/
const HARAKA = /[\u064B-\u0652]/
/** Short vowels only: shadda is part of the spelling of names like خبّازى. */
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

// ── Sheets ──────────────────────────────────────────────────────────────────
for (const group of WORLD_PLANT_GROUP_ORDER) {
  if (!WORLD_PLANT_GROUP_LABELS[group]?.trim()) {
    fail(`${group}: missing Arabic sheet label`)
  }
  if (!WORLD_PLANT_GROUP_GERMAN[group]?.trim()) {
    fail(`${group}: missing German sheet label`)
  }
}
if (WORLD_PLANT_GROUPS.length !== WORLD_PLANT_GROUP_ORDER.length) {
  fail('WORLD_PLANT_GROUPS does not match the sheet order')
}

const counted: Record<string, number> = {}
for (const group of WORLD_PLANT_GROUP_ORDER) counted[group] = 0

const germanKeys = new Map<string, string>()
const arabicNames = new Map<string, string>()
const spokenNames = new Map<string, string>()
const familyPairs = new Map<string, string>()
const familyReverse = new Map<string, string>()
const familySet = new Set<string>()

let previousInGroup: { group: PlantGroupId; key: string; de: string } | null = null
let notes = 0
let plurals = 0

for (const plant of WORLD_PLANTS) {
  const tag = `${plant.de || '(no German name)'} (${plant.ar || '—'})`

  if (!plant.de.trim()) fail(`${tag}: empty German name`)
  if (plant.de !== plant.de.trim()) fail(`${tag}: German name has outer space`)
  if (/\s{2,}/.test(plant.de)) fail(`${tag}: German name has double spaces`)
  if (/^(der|die|das)\s/i.test(plant.de)) {
    fail(`${tag}: store the article in the article field, not in de`)
  }
  if (/[.!?]$/.test(plant.de)) fail(`${tag}: German name ends with punctuation`)
  if (!GERMAN_NAME.test(plant.de)) fail(`${tag}: German name has unexpected characters`)

  const germanKey = foldGerman(plant.de)
  const germanSeen = germanKeys.get(germanKey)
  if (germanSeen) fail(`${tag}: duplicate German name with ${germanSeen}`)
  germanKeys.set(germanKey, plant.de)

  if (!WORLD_PLANT_GROUP_ORDER.includes(plant.group)) {
    fail(`${tag}: unknown sheet ${String(plant.group)}`)
  } else {
    counted[plant.group] += 1
  }

  if (!plant.ar.trim()) fail(`${tag}: empty Arabic name`)
  if (plant.ar !== plant.ar.trim()) fail(`${tag}: Arabic name has outer space`)
  if (LATIN.test(plant.ar)) fail(`${tag}: Arabic name contains Latin letters`)
  if (VOWEL_HARAKA.test(plant.ar)) {
    fail(`${tag}: Arabic name carries vowel marks: ${plant.ar}`)
  }
  if (!ARABIC_WITH_SPACES.test(plant.ar)) {
    fail(`${tag}: Arabic name has unexpected characters`)
  }
  if (/\s{2,}/.test(plant.ar)) fail(`${tag}: Arabic name has double spaces`)
  const arabicSeen = arabicNames.get(plant.ar)
  if (arabicSeen) fail(`${tag}: duplicate Arabic name with ${arabicSeen}`)
  arabicNames.set(plant.ar, plant.de)

  if (!plant.say.trim()) fail(`${tag}: empty pronunciation`)
  if (plant.say !== plant.say.trim()) fail(`${tag}: pronunciation has outer space`)
  if (/\s{2,}/.test(plant.say)) fail(`${tag}: pronunciation has double spaces`)
  if (LATIN.test(plant.say)) fail(`${tag}: pronunciation contains Latin letters`)
  if (TATWEEL.test(plant.say)) fail(`${tag}: pronunciation contains a tatweel`)
  if (!ARABIC_WITH_SPACES.test(plant.say)) {
    fail(`${tag}: pronunciation has unexpected characters`)
  }
  if (!HARAKA.test(plant.say)) {
    fail(`${tag}: pronunciation is not vocalised: ${plant.say}`)
  }
  if (plant.say.length < 3) fail(`${tag}: pronunciation is too short`)
  const spokenSeen = spokenNames.get(plant.say)
  if (spokenSeen) fail(`${tag}: duplicate pronunciation with ${spokenSeen}`)
  spokenNames.set(plant.say, plant.de)

  if (!ARTICLES.has(plant.article)) {
    fail(`${tag}: unknown article ${String(plant.article)}`)
  }

  if (plant.plural !== undefined) {
    plurals += 1
    if (!plant.plural.trim()) fail(`${tag}: empty plural; omit the field`)
    if (plant.plural !== plant.plural.trim()) fail(`${tag}: plural has outer space`)
    if (/\s{2,}/.test(plant.plural)) fail(`${tag}: plural has double spaces`)
    if (!LATIN.test(plant.plural)) fail(`${tag}: plural has no Latin`)
    if (!GERMAN_NAME.test(plant.plural)) {
      fail(`${tag}: plural has unexpected characters: ${plant.plural}`)
    }
    if (/^(der|die|das)\s/i.test(plant.plural)) {
      fail(`${tag}: plural carries an article: ${plant.plural}`)
    }
    if (/[.!?]$/.test(plant.plural)) fail(`${tag}: plural ends with punctuation`)
    if (foldGerman(plant.plural) === germanKey) {
      fail(`${tag}: plural repeats the singular; omit it`)
    }
  }

  if (!plant.family.trim()) fail(`${tag}: empty family`)
  if (plant.family !== plant.family.trim()) fail(`${tag}: family has outer space`)
  if (LATIN.test(plant.family) || !ARABIC_WITH_SPACES.test(plant.family)) {
    fail(`${tag}: family must be Arabic: ${plant.family}`)
  }
  if (plant.family.length < 4) fail(`${tag}: family is too short`)
  familySet.add(plant.family)

  if (!plant.familyDe.trim()) fail(`${tag}: empty German family`)
  if (plant.familyDe !== plant.familyDe.trim()) {
    fail(`${tag}: German family has outer space`)
  }
  if (!GERMAN_FAMILY.test(plant.familyDe)) {
    fail(`${tag}: German family has unexpected characters: ${plant.familyDe}`)
  }
  const knownDe = familyPairs.get(plant.family)
  if (knownDe && knownDe !== plant.familyDe) {
    fail(`${tag}: ${plant.family} is «${knownDe}» elsewhere, not «${plant.familyDe}»`)
  }
  familyPairs.set(plant.family, plant.familyDe)
  const knownAr = familyReverse.get(plant.familyDe)
  if (knownAr && knownAr !== plant.family) {
    fail(`${tag}: ${plant.familyDe} is «${knownAr}» elsewhere, not «${plant.family}»`)
  }
  familyReverse.set(plant.familyDe, plant.family)

  if (!plant.kind.trim()) fail(`${tag}: empty kind`)
  if (plant.kind !== plant.kind.trim()) fail(`${tag}: kind has outer space`)
  if (LATIN.test(plant.kind) || !ARABIC_WITH_SPACES.test(plant.kind)) {
    fail(`${tag}: kind must be Arabic: ${plant.kind}`)
  }
  if (plant.kind.length < 4) fail(`${tag}: kind is too short`)

  if (plant.note !== undefined) {
    notes += 1
    if (plant.note !== plant.note.trim()) fail(`${tag}: note has outer space`)
    if (plant.note.length < 8) fail(`${tag}: note is too short`)
    if (!/[\u0621-\u064A]/.test(plant.note)) {
      fail(`${tag}: note has no Arabic text`)
    }
    if (/\s{2,}/.test(plant.note)) fail(`${tag}: note has double spaces`)
  }

  // Sheets are stored as contiguous blocks, each sorted by German name.
  if (previousInGroup && previousInGroup.group !== plant.group) {
    previousInGroup = null
  }
  if (previousInGroup && germanKey < previousInGroup.key) {
    fail(
      `${tag}: not alphabetical inside ${plant.group}; comes after ${previousInGroup.de}`,
    )
  }
  previousInGroup = { group: plant.group, key: germanKey, de: plant.de }
}

const EXPECTED_TOTAL = WORLD_PLANT_GROUP_ORDER.reduce(
  (sum, group) => sum + WORLD_PLANT_GROUP_TARGETS[group],
  0,
)
if (WORLD_PLANTS.length !== EXPECTED_TOTAL) {
  fail(`plants: ${WORLD_PLANTS.length}, expected ${EXPECTED_TOTAL}`)
}
for (const group of WORLD_PLANT_GROUP_ORDER) {
  const target = WORLD_PLANT_GROUP_TARGETS[group]
  if (counted[group] !== target) {
    fail(`${group}: ${counted[group]} plants, expected ${target}`)
  }
}

const blockOrder: PlantGroupId[] = []
for (const plant of WORLD_PLANTS) {
  if (blockOrder[blockOrder.length - 1] !== plant.group) {
    blockOrder.push(plant.group)
  }
}
if (blockOrder.join(',') !== WORLD_PLANT_GROUP_ORDER.join(',')) {
  fail(`plant sheets out of order: ${blockOrder.join(', ')}`)
}

for (const group of WORLD_PLANT_GROUPS) {
  for (const plant of group.plants) {
    if (plant.group !== group.group) {
      fail(`${plant.de}: sits under the wrong sheet group`)
    }
  }
}

if (PLANT_FAMILY_COUNT !== familySet.size) {
  fail(`PLANT_FAMILY_COUNT is ${PLANT_FAMILY_COUNT}, expected ${familySet.size}`)
}
if (familySet.size < 30) {
  fail(`only ${familySet.size} botanical families; expected a rich spread`)
}

// ── Helper checks ───────────────────────────────────────────────────────────
function byName(de: string): WorldPlant {
  const found = WORLD_PLANTS.find((plant) => plant.de === de)
  if (!found) throw new Error(`Missing fixture plant ${de}`)
  return found
}

const expectedForms: [string, string][] = [
  ['Rose', 'die Rose'],
  ['Eisenhut', 'der Eisenhut'],
  ['Basilikum', 'das Basilikum'],
  ['Pfingstrose', 'die Pfingstrose'],
  ['Stiefmütterchen', 'das Stiefmütterchen'],
  ['Weißdorn', 'der Weißdorn'],
]
for (const [de, expected] of expectedForms) {
  const plant = byName(de)
  if (plantWithArticle(plant) !== expected) {
    fail(`${de}: written form ${plantWithArticle(plant)}, expected ${expected}`)
  }
  if (spokenPlantName(plant) !== expected) {
    fail(`${de}: spoken form ${spokenPlantName(plant)}, expected ${expected}`)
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
const search = createPlantSearchIndex()
function expectFirst(query: string, de: string) {
  const hit = search.search(query)[0]
  if (!hit || hit.de !== de) {
    fail(`plant search «${query}» opened ${hit?.de ?? 'nothing'}, expected ${de}`)
  }
}
expectFirst('روز', 'Rose')
expectFirst('روزه', 'Rose')
expectFirst('وردة', 'Rose')
expectFirst('rose', 'Rose')
expectFirst('die rose', 'Rose')
expectFirst('tulpe', 'Tulpe')
expectFirst('زنبق', 'Lilie')
expectFirst('بابونج', 'Kamille')
expectFirst('eiche', 'Eiche')
expectFirst('أيشه', 'Eiche')
expectFirst('buche', 'Buche')
expectFirst('blutbuche', 'Blutbuche')
expectFirst('pfefferminze', 'Pfefferminze')
expectFirst('minze', 'Minze')
expectFirst('نعناع', 'Minze')
expectFirst('نعناع فلفلي', 'Pfefferminze')
expectFirst('stiefmütterchen', 'Stiefmütterchen')
expectFirst('stiefmuetterchen', 'Stiefmütterchen')
expectFirst('pfingstrose', 'Pfingstrose')
expectFirst('بفينغستروزه', 'Pfingstrose')
expectFirst('stechpalme', 'Stechpalme')
expectFirst('شْتِشْبَالْمِه', 'Stechpalme')
expectFirst('orchidee', 'Orchidee')
expectFirst('سحلبية', 'Orchidee')

const flowers = search.search('الزهور')
if (flowers.length !== WORLD_PLANT_GROUP_TARGETS.flowers) {
  fail(
    `plant search «الزهور» returned ${flowers.length}, expected ${WORLD_PLANT_GROUP_TARGETS.flowers}`,
  )
}
const trees = search.search('الأشجار')
if (trees.length !== WORLD_PLANT_GROUP_TARGETS.trees) {
  fail(
    `plant search «الأشجار» returned ${trees.length}, expected ${WORLD_PLANT_GROUP_TARGETS.trees}`,
  )
}
const roses = search.search('الفصيلة الوردية')
if (roses.length !== 9 || roses[0]?.de !== 'Rose') {
  fail(
    `plant search «الفصيلة الوردية» returned ${roses.map((p) => p.de).join(', ') || 'nothing'}; expected 9 plants led by Rose`,
  )
}
if (search.search('zzzzzz').length !== 0) fail('a nonsense plant query returned results')
if (search.search('Deutschland').length !== 0 || search.search('بريطانيا').length !== 0) {
  fail('a country name returned plants')
}

if (issues.length > 0) {
  for (const issue of issues) console.error('✗', issue)
  console.error(`\n${issues.length} plant problem(s)`)
  process.exit(1)
}

console.log(
  `herbarium: ${WORLD_PLANTS.length} plants across ${WORLD_PLANT_GROUP_ORDER.length} sheets · ${familySet.size} families · ${plurals} plurals · ${notes} notes · key ${PRONUNCIATION_KEY_ITEMS.length} marks`,
)
for (const group of WORLD_PLANT_GROUP_ORDER) {
  console.log(`  ${WORLD_PLANT_GROUP_LABELS[group]}: ${counted[group]}`)
}
console.log('\nPlant validation passed.')
