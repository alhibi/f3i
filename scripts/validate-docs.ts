/**
 * Documentation drift gate. The home-screen meta description, the PWA manifest
 * description, and the README numbers are read by people and by search and
 * install surfaces, so they must match the data shelves exactly.
 */
import { readFileSync } from 'node:fs'
import { VERBS } from '../src/data/verbs'
import { ADJECTIVES } from '../src/data/adjectives'
import { NOUNS } from '../src/data/nouns'
import { PRONOUNS } from '../src/data/pronouns'
import { ARTICLES } from '../src/data/articles'
import { PREPOSITIONS } from '../src/data/prepositions'
import { ADVERBS } from '../src/data/adverbs'
import { CONJUNCTIONS } from '../src/data/conjunctions'
import { WORLD_COUNTRIES } from '../src/data/worldCountries'
import { WORLD_PLANTS } from '../src/data/worldPlants'
import { WORLD_ANIMALS } from '../src/data/worldAnimals'
import {
  TOPIC_CATEGORY_COUNT,
  TOPIC_ENTRY_COUNT,
  TOPIC_TYPE_COUNT,
  WORLD_TOPICS,
} from '../src/data/worldTopics'
import {
  ANIMAL_GROUP_COUNT,
  PLANT_FAMILY_COUNT,
  PRONUNCIATION_KEY_ITEMS,
  WORLD_SECTIONS,
} from '../src/lib/world'
import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
} from '../src/data/encyclopedia'
import { ENTRY_BRIDGES } from '../src/data/encyclopediaBridges'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'
const ar = (value: number) =>
  String(value).replace(/\d/g, (digit) => AR_DIGITS[Number(digit)])
const western = (value: number) => value.toLocaleString('en-US')

const a1SecondExamples = ENCYCLOPEDIA_ENTRIES.filter(
  (entry) => entry.level === 'A1' && entry.examples.length >= 2,
).length

const descriptionTokens = (n: (value: number) => string) => [
  `${n(VERBS.length)} فعلًا`,
  `${n(ADJECTIVES.length)} صفة`,
  `${n(NOUNS.length)} اسمًا`,
  `${n(ARTICLES.length)} عائلات أدوات`,
  `${n(PRONOUNS.length)} عائلات ضمائر`,
  `${n(PREPOSITIONS.length)} حرف جر`,
  `${n(ADVERBS.length)} ظرفًا`,
  `${n(CONJUNCTIONS.length)} أداة ربط`,
  `${n(ENCYCLOPEDIA_ENTRIES.length)} مدخلًا`,
  `${n(ENCYCLOPEDIA_SCENARIOS.length)} موقفًا`,
  `${n(WORLD_COUNTRIES.length)} دولة`,
  `${n(WORLD_PLANTS.length)} نبتة`,
  `${n(WORLD_ANIMALS.length)} حيوانًا`,
  `${n(WORLD_SECTIONS.length)} قسمًا`,
  `${n(TOPIC_ENTRY_COUNT)} مفردة`,
]

const index = readFileSync('index.html', 'utf8')
const vite = readFileSync('vite.config.ts', 'utf8')
const readme = readFileSync('README.md', 'utf8')

for (const token of descriptionTokens(ar)) {
  if (!index.includes(token)) {
    fail(`index.html meta description is stale: missing «${token}»`)
  }
  if (!vite.includes(token)) {
    fail(`vite.config.ts manifest description is stale: missing «${token}»`)
  }
}

for (const stale of ['٢١٠ فعلًا', '٧٦ صفة', '٨٤ اسمًا', '٣٩ ظرفًا', '٤٦ أداة ربط', '١٥٠٥ مدخلًا', '٢٦١٣ مدخلًا']) {
  if (index.includes(stale)) fail(`index.html still has stale count «${stale}»`)
  if (vite.includes(stale)) fail(`vite.config.ts still has stale count «${stale}»`)
}

const readmeTokens = [
  `${western(VERBS.length)} فعلًا`,
  `${western(ADJECTIVES.length)} صفة`,
  `${western(NOUNS.length)} اسمًا`,
  `${western(ARTICLES.length)} عائلات أدوات`,
  `${western(PRONOUNS.length)} عائلات ضمائر`,
  `${western(PREPOSITIONS.length)} حرف جر`,
  `${western(ADVERBS.length)} ظرفًا`,
  `${western(CONJUNCTIONS.length)} أداة ربط`,
  `${western(ENCYCLOPEDIA_ENTRIES.length)} مدخلًا`,
  `${western(ENCYCLOPEDIA_SCENARIOS.length)} موقفًا`,
  `${western(WORLD_COUNTRIES.length)} دولة`,
  `${western(WORLD_PLANTS.length)} نبتة`,
  `${western(PLANT_FAMILY_COUNT)} فصيلة نباتية`,
  `${western(WORLD_ANIMALS.length)} حيوانًا`,
  `${western(ANIMAL_GROUP_COUNT)} مجموعة حيوانية`,
  `${western(WORLD_SECTIONS.length)} قسمًا`,
  `${western(WORLD_TOPICS.length)} قسمًا استكشافيًا`,
  `${western(TOPIC_ENTRY_COUNT)} مفردة`,
  `${western(TOPIC_CATEGORY_COUNT)} فئة`,
  `${western(TOPIC_TYPE_COUNT)} نوعًا`,
  `${western(PRONUNCIATION_KEY_ITEMS.length)} رمزًا`,
]
for (const token of readmeTokens) {
  if (!readme.includes(token)) fail(`README.md is stale: missing «${token}»`)
}
if (!readme.includes(`الـ**${a1SecondExamples}**`)) {
  fail(
    `README.md is stale: expected the A1 second-example count الـ**${a1SecondExamples}** (${a1SecondExamples} entries)`,
  )
}
if (readme.includes('198 مدخلًا A1')) {
  fail('README.md still has the old 198 A1 second-example claim')
}
if (Object.keys(ENTRY_BRIDGES).length < 1) {
  fail('ENTRY_BRIDGES is empty')
}

if (problems > 0) {
  console.error(`\n${problems} documentation problem(s)`)
  process.exit(1)
}
console.log(
  `docs in sync: ${VERBS.length} verbs, ${ENCYCLOPEDIA_ENTRIES.length} entries, ${a1SecondExamples} A1 second examples`,
)
