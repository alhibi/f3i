/**
 * World tab gate: the atlas countries, their articles and their Arabic
 * respellings are checked for completeness, uniqueness, sorting, script
 * hygiene, and search behaviour before every build.
 */
import { WORLD_COUNTRIES } from '../src/data/worldCountries'
import { WORLD_TOPICS } from '../src/data/worldTopics'
import {
  COUNTRIES_WITH_ARTICLE,
  WORLD_CONTINENT_LABELS,
  WORLD_CONTINENT_ORDER,
  WORLD_CONTINENT_TARGETS,
  WORLD_GROUPS,
  WORLD_SECTIONS,
  countryWithArticle,
  createCountrySearchIndex,
  spokenCountryName,
} from '../src/lib/world'
import type { WorldContinentId, WorldCountry } from '../src/lib/worldTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ARABIC_WITH_SPACES = /^[\u0621-\u064A\u064B-\u0652 ]+$/
const LATIN = /[A-Za-z]/
const HARAKA = /[\u064B-\u0652]/
const TATWEEL = /\u0640/
const ARTICLES = new Set(['der', 'die', 'das'])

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

// ── Sections ────────────────────────────────────────────────────────────────
if (WORLD_SECTIONS.length !== 20) {
  fail(`world sections: ${WORLD_SECTIONS.length}, expected 20`)
}
if (WORLD_SECTIONS[0]?.id !== 'countries' || WORLD_SECTIONS[0]?.status !== 'open') {
  fail('the countries chapter must be the first open chapter')
}
if (WORLD_SECTIONS[1]?.id !== 'plants' || WORLD_SECTIONS[1]?.status !== 'open') {
  fail('the plants chapter must be the second open chapter')
}
if (WORLD_SECTIONS[2]?.id !== 'animals' || WORLD_SECTIONS[2]?.status !== 'open') {
  fail('the animals chapter must be the third open chapter')
}
const topicSections = WORLD_SECTIONS.slice(3)
if (
  topicSections.length !== WORLD_TOPICS.length ||
  topicSections.some(
    (section, index) =>
      section.id !== WORLD_TOPICS[index]?.id || section.status !== 'open',
  )
) {
  fail('the seventeen topic sections must follow the three original chapters in order')
}
for (const section of WORLD_SECTIONS) {
  if (!section.name.trim()) fail(`${section.id}: empty chapter name`)
  if (!section.preview.trim()) fail(`${section.id}: empty chapter preview`)
}

// ── Continents ──────────────────────────────────────────────────────────────
const continentSet = new Set<string>(WORLD_CONTINENT_ORDER)
for (const continent of WORLD_CONTINENT_ORDER) {
  if (!WORLD_CONTINENT_LABELS[continent]?.trim()) {
    fail(`${continent}: missing Arabic label`)
  }
}

const counted: Record<string, number> = {}
for (const continent of WORLD_CONTINENT_ORDER) counted[continent] = 0

const germanKeys = new Map<string, string>()
const arabicNames = new Map<string, string>()
const aliasOwners = new Map<string, string>()
const articleForms: string[] = []

let previousInContinent: { continent: WorldContinentId; key: string; de: string } | null =
  null
let notes = 0

for (const country of WORLD_COUNTRIES) {
  const tag = `${country.de || '(no German name)'} (${country.ar || '—'})`

  if (!country.de.trim()) fail(`${tag}: empty German name`)
  if (country.de !== country.de.trim()) fail(`${tag}: German name has outer space`)
  if (/\s{2,}/.test(country.de)) fail(`${tag}: German name has double spaces`)
  if (/^(der|die|das)\s/i.test(country.de)) {
    fail(`${tag}: store the article in the article field, not in de`)
  }
  if (/[.!?]$/.test(country.de)) fail(`${tag}: German name ends with punctuation`)

  const germanKey = foldGerman(country.de)
  const germanSeen = germanKeys.get(germanKey)
  if (germanSeen) fail(`${tag}: duplicate German name with ${germanSeen}`)
  germanKeys.set(germanKey, country.de)

  if (!continentSet.has(country.continent)) {
    fail(`${tag}: unknown continent ${String(country.continent)}`)
  } else {
    counted[country.continent] += 1
  }

  if (!country.ar.trim()) fail(`${tag}: empty Arabic name`)
  if (country.ar !== country.ar.trim()) fail(`${tag}: Arabic name has outer space`)
  if (LATIN.test(country.ar)) fail(`${tag}: Arabic name contains Latin letters`)
  if (!ARABIC_WITH_SPACES.test(country.ar)) {
    fail(`${tag}: Arabic name has unexpected characters`)
  }
  if (/\s{2,}/.test(country.ar)) fail(`${tag}: Arabic name has double spaces`)
  const arabicSeen = arabicNames.get(country.ar)
  if (arabicSeen) fail(`${tag}: duplicate Arabic name with ${arabicSeen}`)
  arabicNames.set(country.ar, country.de)

  if (country.aliases !== undefined) {
    if (country.aliases.length === 0) fail(`${tag}: aliases is empty; omit the field`)
    if (country.aliases.length > 3) fail(`${tag}: too many aliases (${country.aliases.length})`)
    const localAliases = new Set<string>()
    for (const alias of country.aliases) {
      if (!alias.trim()) fail(`${tag}: empty alias`)
      if (alias !== alias.trim()) fail(`${tag}: alias «${alias}» has outer space`)
      if (LATIN.test(alias) || !ARABIC_WITH_SPACES.test(alias)) {
        fail(`${tag}: alias «${alias}» must be Arabic`)
      }
      if (HARAKA.test(alias)) fail(`${tag}: alias «${alias}» carries harakat`)
      if (alias === country.ar) fail(`${tag}: alias repeats the Arabic name: ${alias}`)
      if (localAliases.has(alias)) fail(`${tag}: duplicate alias ${alias}`)
      localAliases.add(alias)
      const aliasOwner = aliasOwners.get(alias)
      if (aliasOwner) fail(`${tag}: alias «${alias}» is already used by ${aliasOwner}`)
      aliasOwners.set(alias, country.de)
    }
  }

  if (!country.say.trim()) fail(`${tag}: empty pronunciation`)
  if (country.say !== country.say.trim()) fail(`${tag}: pronunciation has outer space`)
  if (/\s{2,}/.test(country.say)) fail(`${tag}: pronunciation has double spaces`)
  if (LATIN.test(country.say)) fail(`${tag}: pronunciation contains Latin letters`)
  if (TATWEEL.test(country.say)) fail(`${tag}: pronunciation contains a tatweel`)
  if (!ARABIC_WITH_SPACES.test(country.say)) {
    fail(`${tag}: pronunciation has unexpected characters`)
  }
  if (!HARAKA.test(country.say)) {
    fail(`${tag}: pronunciation is not vocalised: ${country.say}`)
  }
  if (country.say.length < 3) fail(`${tag}: pronunciation is too short`)

  if (country.article !== undefined) {
    if (!ARTICLES.has(country.article)) {
      fail(`${tag}: unknown article ${String(country.article)}`)
    }
    if (country.plural && country.article !== 'die') {
      fail(`${tag}: plural names take die`)
    }
  } else {
    if (country.plural) fail(`${tag}: a plural name needs die`)
    if (country.articleForm) fail(`${tag}: articleForm without an article`)
  }

  if (country.articleForm !== undefined) {
    if (country.articleForm !== country.articleForm.trim()) {
      fail(`${tag}: articleForm has outer space`)
    }
    if (!LATIN.test(country.articleForm)) fail(`${tag}: articleForm has no Latin`)
    if (country.articleForm === country.de) {
      fail(`${tag}: articleForm repeats de; omit it`)
    }
    if (country.article && articleForms.includes(`${country.article} ${country.articleForm}`)) {
      fail(`${tag}: duplicate article form`)
    }
    articleForms.push(`${country.article} ${country.articleForm}`)
  }

  if (country.note !== undefined) {
    notes += 1
    if (country.note !== country.note.trim()) fail(`${tag}: note has outer space`)
    if (country.note.length < 8) fail(`${tag}: note is too short`)
    if (!/[\u0621-\u064A]/.test(country.note)) {
      fail(`${tag}: note has no Arabic text`)
    }
    if (/\s{2,}/.test(country.note)) fail(`${tag}: note has double spaces`)
  }

  // Continents are stored as contiguous blocks, each sorted by German name.
  if (previousInContinent && previousInContinent.continent !== country.continent) {
    previousInContinent = null
  }
  if (previousInContinent) {
    if (germanKey < previousInContinent.key) {
      fail(
        `${tag}: not alphabetical inside ${country.continent}; comes after ${previousInContinent.de}`,
      )
    }
  }
  previousInContinent = {
    continent: country.continent,
    key: germanKey,
    de: country.de,
  }
}

const EXPECTED_TOTAL = WORLD_CONTINENT_ORDER.reduce(
  (sum, continent) => sum + WORLD_CONTINENT_TARGETS[continent],
  0,
)
if (WORLD_COUNTRIES.length !== EXPECTED_TOTAL) {
  fail(`countries: ${WORLD_COUNTRIES.length}, expected ${EXPECTED_TOTAL}`)
}
for (const continent of WORLD_CONTINENT_ORDER) {
  const target = WORLD_CONTINENT_TARGETS[continent]
  if (counted[continent] !== target) {
    fail(`${continent}: ${counted[continent]} countries, expected ${target}`)
  }
}

for (const [alias, de] of aliasOwners) {
  const owner = arabicNames.get(alias)
  if (owner) fail(`${de}: alias «${alias}» equals the Arabic name of ${owner}`)
}

// The continent blocks must also appear in atlas order, with no interleaving.
const blockOrder: WorldContinentId[] = []
for (const country of WORLD_COUNTRIES) {
  if (blockOrder[blockOrder.length - 1] !== country.continent) {
    blockOrder.push(country.continent)
  }
}
if (blockOrder.join(',') !== WORLD_CONTINENT_ORDER.join(',')) {
  fail(`continent blocks out of order: ${blockOrder.join(', ')}`)
}

for (const group of WORLD_GROUPS) {
  for (const country of group.countries) {
    if (country.continent !== group.continent) {
      fail(`${country.de}: sits under the wrong continent group`)
    }
  }
}

// ── Article and helper checks ───────────────────────────────────────────────
function byName(de: string): WorldCountry {
  const found = WORLD_COUNTRIES.find((country) => country.de === de)
  if (!found) throw new Error(`Missing fixture country ${de}`)
  return found
}

if (COUNTRIES_WITH_ARTICLE !== WORLD_COUNTRIES.filter((c) => c.article).length) {
  fail('COUNTRIES_WITH_ARTICLE does not match the shelf')
}
if (COUNTRIES_WITH_ARTICLE < 25) {
  fail(`only ${COUNTRIES_WITH_ARTICLE} countries carry an article`)
}
const expectedForms: [string, string][] = [
  ['Deutschland', 'Deutschland'],
  ['Schweiz', 'die Schweiz'],
  ['Niederlande', 'die Niederlande'],
  ['Iran', 'der Iran'],
  ['Vereinigtes Königreich', 'das Vereinigte Königreich'],
  ['Vereinigte Staaten', 'die Vereinigten Staaten'],
  ['Vereinigte Arabische Emirate', 'die Vereinigten Arabischen Emirate'],
]
for (const [de, expected] of expectedForms) {
  const country = byName(de)
  if (countryWithArticle(country) !== expected) {
    fail(`${de}: written form ${countryWithArticle(country)}, expected ${expected}`)
  }
  if (spokenCountryName(country) !== expected) {
    fail(`${de}: spoken form ${spokenCountryName(country)}, expected ${expected}`)
  }
}
for (const country of WORLD_COUNTRIES) {
  if (country.plural && !countryWithArticle(country).startsWith('die ')) {
    fail(`${country.de}: plural name lacks die`)
  }
}

// ── Search checks ───────────────────────────────────────────────────────────
const search = createCountrySearchIndex()
function expectFirst(query: string, de: string) {
  const hit = search.search(query)[0]
  if (!hit || hit.de !== de) {
    fail(`search «${query}» opened ${hit?.de ?? 'nothing'}, expected ${de}`)
  }
}
expectFirst('ألمانيا', 'Deutschland')
expectFirst('المانيا', 'Deutschland')
expectFirst('deutschland', 'Deutschland')
expectFirst('دويتشلاند', 'Deutschland')
expectFirst('دُويْتْشْلَانْد', 'Deutschland')
expectFirst('schweiz', 'Schweiz')
expectFirst('die schweiz', 'Schweiz')
expectFirst('سويسرا', 'Schweiz')
expectFirst('الولايات المتحدة', 'Vereinigte Staaten')
expectFirst('usa', 'Vereinigte Staaten')
expectFirst('هولندا', 'Niederlande')
expectFirst('holland', 'Niederlande')
expectFirst('oesterreich', 'Österreich')
expectFirst('österreich', 'Österreich')
expectFirst('اليابان', 'Japan')
expectFirst('جيبوتي', 'Dschibuti')
expectFirst('قبرص', 'Zypern')
expectFirst('بريطانيا', 'Vereinigtes Königreich')
expectFirst('أمريكا', 'Vereinigte Staaten')
expectFirst('الولايات المتحدة الأمريكية', 'Vereinigte Staaten')
expectFirst('بورما', 'Myanmar')
expectFirst('سوازيلاند', 'Eswatini')
expectFirst('روسيا البيضاء', 'Belarus')
expectFirst('قيرغيزستان', 'Kirgisistan')
expectFirst('الإمارات', 'Vereinigte Arabische Emirate')
expectFirst('كوت ديفوار', 'Elfenbeinküste')
expectFirst('تشيكيا', 'Tschechien')
expectFirst('مولدافيا', 'Moldau')
expectFirst('كابو فيردي', 'Kap Verde')
expectFirst('تيمور ليشتي', 'Osttimor')
expectFirst('المملكة العربية السعودية', 'Saudi-Arabien')

const europeResults = search.search('أوروبا')
if (europeResults.length !== WORLD_CONTINENT_TARGETS.europe) {
  fail(
    `search «أوروبا» returned ${europeResults.length} countries, expected ${WORLD_CONTINENT_TARGETS.europe}`,
  )
}
const germanyResults = search.search('المانيا')
if (germanyResults.length !== 2 || germanyResults[0]?.de !== 'Deutschland') {
  fail(
    `search «المانيا» returned ${germanyResults.map((c) => c.de).join(', ') || 'nothing'}; expected Deutschland first, then Rumänien`,
  )
}
if (search.search('zzzzzz').length !== 0) fail('a nonsense query returned results')

if (issues.length > 0) {
  for (const issue of issues) console.error('✗', issue)
  console.error(`\n${issues.length} world problem(s)`)
  process.exit(1)
}

console.log(
  `world atlas: ${WORLD_COUNTRIES.length} countries across ${WORLD_CONTINENT_ORDER.length} continents · ${COUNTRIES_WITH_ARTICLE} with an article · ${aliasOwners.size} search aliases · ${notes} notes`,
)
for (const continent of WORLD_CONTINENT_ORDER) {
  console.log(`  ${WORLD_CONTINENT_LABELS[continent]}: ${counted[continent]}`)
}
console.log('\nWorld validation passed.')
