/**
 * Encyclopedia gate: the seventeen exploratory topic sections, their
 * section → category → type → entry hierarchy, articles, plurals, Arabic
 * meanings and respellings, scientific terms, notes and search behaviour
 * (scoped per section and across all twenty World sections) are checked
 * before every build.
 */
import { WORLD_COUNTRIES } from '../src/data/worldCountries'
import { WORLD_PLANTS } from '../src/data/worldPlants'
import { WORLD_ANIMALS } from '../src/data/worldAnimals'
import {
  ALL_TOPIC_REFS,
  TOPIC_CATEGORY_COUNT,
  TOPIC_ENTRY_COUNT,
  TOPIC_TYPE_COUNT,
  WORLD_TOPICS,
  topicWithArticle,
} from '../src/data/worldTopics'
import { WORLD_SECTIONS, TOPIC_SECTION_IDS } from '../src/lib/world'
import { ALL_WORLD_SEARCH, TOPIC_SEARCHES } from '../src/lib/topicSearch'
import { TOPIC_ORDER, TOPIC_THEMES } from '../src/lib/worldTopicThemes'
import type { TopicSectionId } from '../src/lib/worldTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ARABIC_WITH_SPACES = /^[\u0621-\u064A\u064B-\u0652 ]+$/
const LATIN = /[A-Za-z]/
const HARAKA = /[\u064B-\u0652]/
/** Arabic names and kinds carry no vowel marks; shadda is tolerated in names. */
const ARABIC_NAME_MARKS = /[\u064B-\u064D\u064E-\u0650\u0652]/
const TATWEEL = /\u0640/
const ARTICLES = new Set(['der', 'die', 'das'])
const GERMAN_NOUN = /^[A-ZÄÖÜ][A-Za-zäöüßÄÖÜ -]*$/
const GERMAN_PLURAL = /^[A-ZÄÖÜ][A-Za-zäöüßÄÖÜ -]*$/
const SCIENTIFIC = /^[A-Za-zÄÖÜäöüß0-9 ().,\u00B2\u2080-\u2089\u00B7-]+$/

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

// ── Section shelf ──────────────────────────────────────────────────────────
if (WORLD_SECTIONS.length !== 20) {
  fail(`world sections: ${WORLD_SECTIONS.length}, expected 20`)
}
const originals = ['countries', 'plants', 'animals']
for (let index = 0; index < originals.length; index += 1) {
  if (
    WORLD_SECTIONS[index]?.id !== originals[index] ||
    WORLD_SECTIONS[index]?.status !== 'open'
  ) {
    fail(`${originals[index]} must stay the open chapter at position ${index + 1}`)
  }
}
if (WORLD_TOPICS.length !== 17) {
  fail(`topics: ${WORLD_TOPICS.length}, expected 17`)
}
if (TOPIC_ORDER.length !== 17) fail(`TOPIC_ORDER: ${TOPIC_ORDER.length}, expected 17`)
if (TOPIC_ORDER.some((id, index) => id !== WORLD_TOPICS[index]?.id)) {
  fail('WORLD_TOPICS order does not match TOPIC_ORDER')
}
WORLD_TOPICS.forEach((topic, index) => {
  const section = WORLD_SECTIONS[index + 3]
  if (!section || section.id !== topic.id) {
    fail(`world section ${index + 4}: expected ${topic.id}, found ${section?.id ?? 'nothing'}`)
  } else if (section.status !== 'open') {
    fail(`${topic.id}: topic section must be open`)
  }
  if (TOPIC_SECTION_IDS.has(topic.id) !== true) fail(`${topic.id}: missing from TOPIC_SECTION_IDS`)
  if (TOPIC_THEMES[topic.id]?.pattern !== topic.id) {
    fail(`${topic.id}: theme pattern does not match the section id`)
  }
  if (topic.order !== index + 1) fail(`${topic.id}: order ${topic.order}, expected ${index + 1}`)
})
for (const id of TOPIC_ORDER) {
  if (!TOPIC_SECTION_IDS.has(id)) fail(`${id}: not registered in TOPIC_SECTION_IDS`)
}

// ── Topics, categories, types and entries ──────────────────────────────────
const categoryNames = new Map<string, string>()
const typeNames = new Map<string, string>()
const germanNames = new Map<string, string>()
const arabicNames = new Map<string, string>()
const originalDe = new Map<string, string>([
  ...WORLD_COUNTRIES.map((country) => [foldGerman(country.de), `country ${country.de}`]),
  ...WORLD_PLANTS.map((plant) => [foldGerman(plant.de), `plant ${plant.de}`]),
  ...WORLD_ANIMALS.map((animal) => [foldGerman(animal.de), `animal ${animal.de}`]),
])

let notes = 0
let scientific = 0
let plurals = 0
const articles = { der: 0, die: 0, das: 0 }

for (const topic of WORLD_TOPICS) {
  const topicTag = topic.id
  if (!topic.name.trim()) fail(`${topicTag}: empty Arabic name`)
  if (topic.name !== topic.name.trim()) fail(`${topicTag}: Arabic name has outer space`)
  if (!ARABIC_WITH_SPACES.test(topic.name)) fail(`${topicTag}: Arabic name has unexpected characters`)
  if (!topic.german.trim()) fail(`${topicTag}: empty German name`)
  if (topic.german !== topic.german.trim()) fail(`${topicTag}: German name has outer space`)
  if (!LATIN.test(topic.german)) fail(`${topicTag}: German name has no Latin`)
  if (!topic.preview.trim()) fail(`${topicTag}: empty preview`)
  if (!topic.lede.trim() || topic.lede.length < 20) fail(`${topicTag}: lede is missing or too short`)
  if (topic.categories.length < 4) {
    fail(`${topicTag}: ${topic.categories.length} categories, expected at least 4`)
  }

  const localCategoryIds = new Set<string>()
  const localTypeIds = new Set<string>()
  let topicEntries = 0
  let topicTypes = 0

  for (const category of topic.categories) {
    const catTag = `${topicTag}/${category.id}`
    if (!/^[a-z][A-Za-z0-9-]*$/.test(category.id)) fail(`${catTag}: bad category id`)
    if (localCategoryIds.has(category.id)) fail(`${catTag}: duplicate category id`)
    localCategoryIds.add(category.id)
    if (!category.name.trim() || !ARABIC_WITH_SPACES.test(category.name)) {
      fail(`${catTag}: bad Arabic category name`)
    }
    const knownCategory = categoryNames.get(category.name)
    if (knownCategory) fail(`${catTag}: category name «${category.name}» already used in ${knownCategory}`)
    categoryNames.set(category.name, catTag)
    if (!category.german.trim() || !LATIN.test(category.german)) {
      fail(`${catTag}: bad German category name`)
    }
    if (!category.blurb.trim() || category.blurb.length < 12) fail(`${catTag}: blurb is missing`)
    if (category.types.length < 2) {
      fail(`${catTag}: ${category.types.length} types, expected at least 2`)
    }

    const localTypeNames = new Set<string>()
    for (const type of category.types) {
      const typeTag = `${catTag}/${type.id}`
      topicTypes += 1
      if (!/^[a-z][A-Za-z0-9-]*$/.test(type.id)) fail(`${typeTag}: bad type id`)
      if (localTypeIds.has(type.id)) fail(`${typeTag}: duplicate type id in topic`)
      localTypeIds.add(type.id)
      if (!type.name.trim() || !ARABIC_WITH_SPACES.test(type.name)) {
        fail(`${typeTag}: bad Arabic type name`)
      }
      if (localTypeNames.has(type.name)) fail(`${typeTag}: duplicate type name in category`)
      localTypeNames.add(type.name)
      const knownType = typeNames.get(type.name)
      if (knownType) fail(`${typeTag}: type name «${type.name}» already used in ${knownType}`)
      typeNames.set(type.name, typeTag)
      if (!type.german.trim() || !LATIN.test(type.german)) {
        fail(`${typeTag}: bad German type name`)
      }
      if (!type.intro.trim() || type.intro.length < 10) fail(`${typeTag}: intro is missing`)
      if (type.entries.length < 2) {
        fail(`${typeTag}: ${type.entries.length} entries, expected at least 2`)
      }

      for (const entry of type.entries) {
        const tag = `${typeTag}/${entry.de || '(no German)'}`
        topicEntries += 1

        if (!entry.de.trim()) fail(`${tag}: empty German name`)
        if (entry.de !== entry.de.trim()) fail(`${tag}: German name has outer space`)
        if (/\s{2,}/.test(entry.de)) fail(`${tag}: German name has double spaces`)
        if (/^(der|die|das)\s/i.test(entry.de)) fail(`${tag}: article belongs in the article field`)
        if (/[.!?]$/.test(entry.de)) fail(`${tag}: German name ends with punctuation`)
        if (!GERMAN_NOUN.test(entry.de)) fail(`${tag}: German name has unexpected characters`)

        const germanKey = foldGerman(entry.de)
        const seenGerman = germanNames.get(germanKey)
        if (seenGerman) fail(`${tag}: duplicate German name with ${seenGerman}`)
        germanNames.set(germanKey, tag)
        const clashOriginal = originalDe.get(germanKey)
        if (clashOriginal) fail(`${tag}: German name clashes with ${clashOriginal}`)

        if (!entry.ar.trim()) fail(`${tag}: empty Arabic name`)
        if (entry.ar !== entry.ar.trim()) fail(`${tag}: Arabic name has outer space`)
        if (/\s{2,}/.test(entry.ar)) fail(`${tag}: Arabic name has double spaces`)
        if (LATIN.test(entry.ar)) fail(`${tag}: Arabic name has Latin letters`)
        if (ARABIC_NAME_MARKS.test(entry.ar)) fail(`${tag}: Arabic name carries vowel marks`)
        if (!ARABIC_WITH_SPACES.test(entry.ar)) fail(`${tag}: Arabic name has unexpected characters`)
        const seenArabic = arabicNames.get(entry.ar)
        if (seenArabic) fail(`${tag}: duplicate Arabic name «${entry.ar}» with ${seenArabic}`)
        arabicNames.set(entry.ar, tag)

        if (!entry.say.trim()) fail(`${tag}: empty pronunciation`)
        if (entry.say !== entry.say.trim()) fail(`${tag}: pronunciation has outer space`)
        if (/\s{2,}/.test(entry.say)) fail(`${tag}: pronunciation has double spaces`)
        if (LATIN.test(entry.say)) fail(`${tag}: pronunciation has Latin letters`)
        if (TATWEEL.test(entry.say)) fail(`${tag}: pronunciation has a tatweel`)
        if (!ARABIC_WITH_SPACES.test(entry.say)) fail(`${tag}: pronunciation has unexpected characters`)
        if (!HARAKA.test(entry.say)) fail(`${tag}: pronunciation is not vocalised: ${entry.say}`)
        if (entry.say.length < 3) fail(`${tag}: pronunciation is too short`)

        if (!ARTICLES.has(entry.article)) {
          fail(`${tag}: unknown article ${String(entry.article)}`)
        } else {
          articles[entry.article] += 1
        }

        if (entry.plural !== undefined) {
          plurals += 1
          if (!entry.plural.trim()) fail(`${tag}: empty plural; omit the field`)
          if (entry.plural !== entry.plural.trim()) fail(`${tag}: plural has outer space`)
          if (/\s{2,}/.test(entry.plural)) fail(`${tag}: plural has double spaces`)
          if (/^(der|die|das)\s/i.test(entry.plural)) fail(`${tag}: plural carries an article`)
          if (/[.!?]$/.test(entry.plural)) fail(`${tag}: plural ends with punctuation`)
          if (!GERMAN_PLURAL.test(entry.plural)) {
            fail(`${tag}: plural has unexpected characters: ${entry.plural}`)
          }
          if (entry.plural.toLowerCase() === entry.de.toLowerCase()) {
            fail(`${tag}: plural repeats the singular; omit it`)
          }
        }

        if (!entry.kind.trim()) fail(`${tag}: empty kind`)
        if (entry.kind !== entry.kind.trim()) fail(`${tag}: kind has outer space`)
        if (/\s{2,}/.test(entry.kind)) fail(`${tag}: kind has double spaces`)
        if (LATIN.test(entry.kind)) fail(`${tag}: kind has Latin letters`)
        if (!ARABIC_WITH_SPACES.test(entry.kind)) fail(`${tag}: kind must be Arabic`)
        if (entry.kind.length < 4) fail(`${tag}: kind is too short`)

        if (entry.scientific !== undefined) {
          scientific += 1
          if (entry.scientific !== entry.scientific.trim()) fail(`${tag}: scientific has outer space`)
          if (!LATIN.test(entry.scientific)) fail(`${tag}: scientific has no Latin`)
          if (!SCIENTIFIC.test(entry.scientific)) {
            fail(`${tag}: scientific has unexpected characters: ${entry.scientific}`)
          }
          if (entry.scientific.toLowerCase() === germanKey) {
            fail(`${tag}: scientific repeats the common name`)
          }
        }

        if (entry.articleForm !== undefined) {
          if (entry.articleForm !== entry.articleForm.trim()) {
            fail(`${tag}: articleForm has outer space`)
          }
          if (!GERMAN_NOUN.test(entry.articleForm)) {
            fail(`${tag}: articleForm has unexpected characters: ${entry.articleForm}`)
          }
          if (entry.articleForm.toLowerCase() === germanKey) {
            fail(`${tag}: articleForm repeats de; omit it`)
          }
        }

        if (entry.note !== undefined) {
          notes += 1
          if (entry.note !== entry.note.trim()) fail(`${tag}: note has outer space`)
          if (/\s{2,}/.test(entry.note)) fail(`${tag}: note has double spaces`)
          if (entry.note.length < 8) fail(`${tag}: note is too short`)
          if (!/[\u0621-\u064A]/.test(entry.note)) fail(`${tag}: note has no Arabic text`)
        }
      }
    }
  }

  if (topic.entryCount !== topicEntries) {
    fail(`${topicTag}: entryCount ${topic.entryCount} does not match ${topicEntries}`)
  }
  if (topic.categoryCount !== topic.categories.length) {
    fail(`${topicTag}: categoryCount does not match the categories`)
  }
  if (topic.typeCount !== topicTypes) {
    fail(`${topicTag}: typeCount ${topic.typeCount} does not match ${topicTypes}`)
  }
  if (topicEntries < 20) fail(`${topicTag}: only ${topicEntries} entries; expected a rich section`)
}

if (TOPIC_ENTRY_COUNT !== ALL_TOPIC_REFS.length) {
  fail(`TOPIC_ENTRY_COUNT is ${TOPIC_ENTRY_COUNT}, ALL_TOPIC_REFS has ${ALL_TOPIC_REFS.length}`)
}
if (TOPIC_ENTRY_COUNT !== WORLD_TOPICS.reduce((sum, topic) => sum + topic.entryCount, 0)) {
  fail('TOPIC_ENTRY_COUNT does not match the topics')
}
if (TOPIC_CATEGORY_COUNT !== WORLD_TOPICS.reduce((sum, topic) => sum + topic.categoryCount, 0)) {
  fail('TOPIC_CATEGORY_COUNT does not match the topics')
}
if (TOPIC_TYPE_COUNT !== WORLD_TOPICS.reduce((sum, topic) => sum + topic.typeCount, 0)) {
  fail('TOPIC_TYPE_COUNT does not match the topics')
}
if (notes < 10) fail(`only ${notes} topic notes; expected helpful notes`)
if (scientific < 18) fail(`only ${scientific} scientific terms; expected the common/scientific split`)
if (plurals < 200) fail(`only ${plurals} topic plurals recorded`)
if (articles.der < 100 || articles.das < 100 || articles.die < 100) {
  fail(`unbalanced articles: der ${articles.der}, die ${articles.die}, das ${articles.das}`)
}

// ── Helper checks ──────────────────────────────────────────────────────────
function refByDe(de: string) {
  const ref = ALL_TOPIC_REFS.find((item) => item.entry.de === de)
  if (!ref) throw new Error(`Missing fixture topic entry ${de}`)
  return ref
}
const forms: [string, string][] = [
  ['Berg', 'der Berg'],
  ['Küste', 'die Küste'],
  ['Schwarzes Loch', 'das Schwarze Loch'],
]
for (const [de, expected] of forms) {
  const ref = refByDe(de)
  if (topicWithArticle(ref.entry) !== expected) {
    fail(`${de}: written form ${topicWithArticle(ref.entry)}, expected ${expected}`)
  }
}

// ── Search checks: scoped per section ──────────────────────────────────────
function expectFirstInTopic(topicId: TopicSectionId, query: string, de: string) {
  const hit = TOPIC_SEARCHES[topicId].search(query)[0]
  if (!hit || hit.entry.de !== de) {
    fail(`topic search «${query}» in ${topicId} opened ${hit?.entry.de ?? 'nothing'}, expected ${de}`)
  }
}

for (const ref of ALL_TOPIC_REFS) {
  const { entry, section } = ref
  const topicId = section.id
  expectFirstInTopic(topicId, entry.de, entry.de)
  expectFirstInTopic(topicId, topicWithArticle(entry), entry.de)
  expectFirstInTopic(topicId, entry.ar, entry.de)
  expectFirstInTopic(topicId, entry.say, entry.de)
  if (entry.plural) expectFirstInTopic(topicId, entry.plural, entry.de)
  if (entry.scientific) expectFirstInTopic(topicId, entry.scientific, entry.de)

  const allHit = ALL_WORLD_SEARCH.search(entry.de)[0]
  if (
    !allHit ||
    allHit.kind !== 'topic' ||
    allHit.ref.entry !== entry ||
    allHit.ref.section.id !== topicId
  ) {
    fail(
      `all-sections search «${entry.de}» opened ${allHit ? `${allHit.kind}:${allHit.key}` : 'nothing'}, expected ${topicId}/${entry.de}`,
    )
  }
}

// Category and type names open with all their own entries near the top. An
// entry whose own name matches the query may come before them, so the window
// allows two such direct-name hits but never a missing entry.
for (const topic of WORLD_TOPICS) {
  const index = TOPIC_SEARCHES[topic.id]
  for (const category of topic.categories) {
    const own = category.types.flatMap((type) => type.entries)
    const window = index.search(category.name).slice(0, own.length + 2)
    const missing = own.filter(
      (entry) => !window.some((hit) => hit.entry === entry),
    )
    if (missing.length > 0) {
      fail(
        `topic search «${category.name}» in ${topic.id} misses ${missing.length}/${own.length} entries near the top: ${missing.map((entry) => entry.de).join(', ')}`,
      )
    }
  }
  for (const category of topic.categories) {
    for (const type of category.types) {
      const window = index.search(type.name).slice(0, type.entries.length + 2)
      const missing = type.entries.filter(
        (entry) => !window.some((hit) => hit.entry === entry),
      )
      if (missing.length > 0) {
        fail(
          `topic search «${type.name}» in ${topic.id} misses ${missing.length}/${type.entries.length} entries near the top: ${missing.map((entry) => entry.de).join(', ')}`,
        )
      }
    }
  }
}

// ── Search checks: across all twenty World sections ────────────────────────
function expectWorld(query: string, de: string, kind: 'country' | 'plant' | 'animal' | 'topic') {
  const hit = ALL_WORLD_SEARCH.search(query)[0]
  if (!hit || hit.kind !== kind) {
    fail(`world search «${query}» opened ${hit ? `${hit.kind}:${hit.key}` : 'nothing'}, expected ${kind}:${de}`)
    return
  }
  if (hit.kind === 'topic' && hit.ref.entry.de !== de) {
    fail(`world search «${query}» opened topic ${hit.ref.entry.de}, expected ${de}`)
  }
  if (hit.kind === 'country' && hit.country.de !== de) {
    fail(`world search «${query}» opened country ${hit.country.de}, expected ${de}`)
  }
  if (hit.kind === 'plant' && hit.plant.de !== de) {
    fail(`world search «${query}» opened plant ${hit.plant.de}, expected ${de}`)
  }
  if (hit.kind === 'animal' && hit.animal.de !== de) {
    fail(`world search «${query}» opened animal ${hit.animal.de}, expected ${de}`)
  }
}
expectWorld('Deutschland', 'Deutschland', 'country')
expectWorld('Rose', 'Rose', 'plant')
expectWorld('Hund', 'Hund', 'animal')
expectWorld('Berg', 'Berg', 'topic')
expectWorld('der Berg', 'Berg', 'topic')
expectWorld('مطر', 'Regen', 'topic')
expectWorld('Schnee', 'Schnee', 'topic')
expectWorld('قمر', 'Mond', 'topic')
expectWorld('Agaricus bisporus', 'Champignon', 'topic')
expectWorld('Siliziumdioxid', 'Quarz', 'topic')
expectWorld('مفتاح', 'Schlüssel', 'topic')
const riceHits = ALL_WORLD_SEARCH.search('أرز')
if (
  riceHits[0]?.kind !== 'topic' ||
  riceHits[0].ref.entry.de !== 'Reis' ||
  riceHits[1]?.kind !== 'plant' ||
  riceHits[1].plant.de !== 'Zeder'
) {
  fail(
    `world search «أرز» should rank Reis before Zeder, got ${riceHits
      .slice(0, 2)
      .map((hit) => (hit.kind === 'topic' ? hit.ref.entry.de : hit.kind === 'plant' ? hit.plant.de : hit.kind))
      .join(', ')}`,
  )
}
expectFirstInTopic('geography', 'جبل', 'Berg')
expectFirstInTopic('geography', 'قمة', 'Gipfel')
expectFirstInTopic('weather', 'مطر', 'Regen')
expectFirstInTopic('weather', 'ثلج', 'Schnee')
expectFirstInTopic('timeMeasure', 'الاثنين', 'Montag')
expectFirstInTopic('timeMeasure', 'montag', 'Montag')
if (TOPIC_SEARCHES.geography.search('zzzzzz').length !== 0) {
  fail('a nonsense topic query returned results')
}
if (ALL_WORLD_SEARCH.search('zzzzzz').length !== 0) {
  fail('a nonsense world query returned results')
}

if (issues.length > 0) {
  for (const issue of issues) console.error('✗', issue)
  console.error(`\n${issues.length} topic problem(s)`)
  process.exit(1)
}

console.log(
  `topics: ${WORLD_TOPICS.length} sections · ${TOPIC_CATEGORY_COUNT} categories · ${TOPIC_TYPE_COUNT} types · ${TOPIC_ENTRY_COUNT} entries`,
)
console.log(
  `  articles: der ${articles.der} · die ${articles.die} · das ${articles.das} · ${plurals} plurals · ${scientific} scientific terms · ${notes} notes`,
)
for (const topic of WORLD_TOPICS) {
  console.log(
    `  ${String(topic.order + 3).padStart(2, '0')} ${topic.name}: ${topic.categoryCount} categories, ${topic.typeCount} types, ${topic.entryCount} entries`,
  )
}
console.log('\nTopic validation passed.')
