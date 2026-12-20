import { ENCYCLOPEDIA_ENTRIES, ENCYCLOPEDIA_SCENARIOS } from '../src/data/encyclopedia'
import { SECOND_EXAMPLES } from '../src/data/encyclopediaSecondExamples'
import { dialogueUsesEntry } from '../src/lib/encyclopediaLanguage'
import {
  DOMAIN_META,
  LEVEL_ORDER,
  REGISTER_META,
  TYPE_META,
} from '../src/lib/encyclopedia'
import type {
  EncyclopediaDomain,
  EncyclopediaLevel,
  EncyclopediaRegister,
  EncyclopediaType,
} from '../src/lib/encyclopediaTypes'

const TYPES = Object.keys(TYPE_META) as EncyclopediaType[]
const DOMAINS = Object.keys(DOMAIN_META) as EncyclopediaDomain[]
const REGISTERS = Object.keys(REGISTER_META) as EncyclopediaRegister
const LEVELS = new Set<EncyclopediaLevel>(LEVEL_ORDER)

const errors: string[] = []
const ids = new Set<string>()
const heads = new Set<string>()
const typeCounts = new Map<EncyclopediaType, number>()
const domainCounts = new Map<EncyclopediaDomain, number>()
const levelCounts = new Map<EncyclopediaLevel, number>()
const registerCounts = new Map<EncyclopediaRegister, number>()

function need(condition: boolean, message: string) {
  if (!condition) errors.push(message)
}

function nonEmpty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

for (const entry of ENCYCLOPEDIA_ENTRIES) {
  const where = `entry ${entry.id || '(missing id)'}`
  need(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id), `${where}: id is not kebab-case`)
  need(!ids.has(entry.id), `${where}: duplicate id`)
  ids.add(entry.id)

  const headKey = `${entry.type}:${entry.de.toLowerCase().replace(/\s+/g, ' ').trim()}`
  need(!heads.has(headKey), `${where}: duplicate headword in the same type (${entry.de})`)
  heads.add(headKey)

  need(TYPES.includes(entry.type), `${where}: invalid type ${entry.type}`)
  typeCounts.set(entry.type, (typeCounts.get(entry.type) ?? 0) + 1)

  need(nonEmpty(entry.de), `${where}: missing German headword`)
  need(nonEmpty(entry.ar), `${where}: missing Arabic meaning`)
  need(nonEmpty(entry.function), `${where}: missing communicative function`)
  need(nonEmpty(entry.tone), `${where}: missing tone`)
  need(nonEmpty(entry.grammar), `${where}: missing grammar/constraints`)
  need(nonEmpty(entry.fixed), `${where}: missing fixed element note`)
  need(Array.isArray(entry.situations) && entry.situations.length >= 2, `${where}: fewer than 2 situations`)
  need(Array.isArray(entry.domains) && entry.domains.length >= 1, `${where}: no domain`)
  for (const domain of entry.domains) {
    need(DOMAINS.includes(domain), `${where}: invalid domain ${domain}`)
    domainCounts.set(domain, (domainCounts.get(domain) ?? 0) + 1)
  }
  need(REGISTERS.includes(entry.register), `${where}: invalid register ${entry.register}`)
  registerCounts.set(entry.register, (registerCounts.get(entry.register) ?? 0) + 1)
  need(LEVELS.has(entry.level), `${where}: invalid level ${entry.level}`)
  levelCounts.set(entry.level, (levelCounts.get(entry.level) ?? 0) + 1)
  need(Array.isArray(entry.variants), `${where}: variants is not an array`)
  for (const variant of entry.variants) {
    need(nonEmpty(variant.form) && nonEmpty(variant.note), `${where}: incomplete variant`)
  }
  need(Array.isArray(entry.examples) && entry.examples.length >= 2, `${where}: fewer than 2 examples`)
  for (const example of entry.examples) {
    need(nonEmpty(example.de) && nonEmpty(example.ar), `${where}: incomplete example`)
  }
  if (entry.examples.length >= 2) {
    need(
      entry.examples[0]!.de.trim() !== entry.examples[1]!.de.trim(),
      `${where}: second German example repeats the first`,
    )
    // Some contextual extensions keep the same Arabic rendering while the
    // German wording differs; an identical German+Arabic pair is a copy.
    need(
      entry.examples[0]!.de.trim() !== entry.examples[1]!.de.trim() ||
        entry.examples[0]!.ar.trim() !== entry.examples[1]!.ar.trim(),
      `${where}: second example is a verbatim copy of the first`,
    )
  }
  need(Array.isArray(entry.dialogue) && entry.dialogue.length >= 2, `${where}: fewer than 2 dialogue lines`)
  for (const line of entry.dialogue) {
    need(nonEmpty(line.speaker) && nonEmpty(line.de) && nonEmpty(line.ar), `${where}: incomplete dialogue line`)
  }
  need(Array.isArray(entry.tags) && entry.tags.length >= 3, `${where}: fewer than 3 tags`)
  need(
    Array.isArray(entry.tags) && new Set(entry.tags).size === entry.tags.length,
    `${where}: duplicate tags`,
  )
  need(
    Array.isArray(entry.tags) && entry.tags.every(nonEmpty),
    `${where}: empty tag`,
  )
  need(
    dialogueUsesEntry(entry),
    `${where}: dialogue never uses the headword`,
  )

  if (entry.type === 'idiom') {
    need(nonEmpty(entry.literal), `${where}: idiom without a literal image`)
  }
  if (entry.type === 'error') {
    need(Boolean(entry.mistake), `${where}: error entry without mistake`)
  }
  if (entry.type === 'contrast') {
    need(Array.isArray(entry.contrasts) && entry.contrasts.length >= 1, `${where}: contrast entry without contrasts`)
  }
}

for (const id of Object.keys(SECOND_EXAMPLES)) {
  need(ids.has(id), `second example targets unknown entry ${id}`)
}
need(
  Object.keys(SECOND_EXAMPLES).length === 682,
  `second-example set has ${Object.keys(SECOND_EXAMPLES).length} entries, expected 682`,
)

const scenarioIds = new Set<string>()
for (const scenario of ENCYCLOPEDIA_SCENARIOS) {
  const where = `scenario ${scenario.id || '(missing id)'}`
  need(/^scene-[a-z0-9-]+$/.test(scenario.id), `${where}: id is not scene-kebab-case`)
  need(!scenarioIds.has(scenario.id), `${where}: duplicate id`)
  scenarioIds.add(scenario.id)
  need(nonEmpty(scenario.title) && nonEmpty(scenario.titleDe), `${where}: missing title`)
  need(nonEmpty(scenario.goal) && nonEmpty(scenario.situation), `${where}: missing goal/situation`)
  need(nonEmpty(scenario.register), `${where}: missing register`)
  need(DOMAINS.includes(scenario.domain), `${where}: invalid domain`)
  need(LEVELS.has(scenario.level), `${where}: invalid level`)
  need(scenario.lines.length >= 6, `${where}: fewer than 6 dialogue lines`)
  need(scenario.keyPhrases.length >= 5, `${where}: fewer than 5 key phrases`)
  need(scenario.after.length >= 2, `${where}: fewer than 2 practical notes`)
  for (const line of scenario.lines) {
    need(nonEmpty(line.speaker) && nonEmpty(line.de) && nonEmpty(line.ar), `${where}: incomplete line`)
  }
  for (const phrase of scenario.keyPhrases) {
    need(nonEmpty(phrase.de) && nonEmpty(phrase.ar), `${where}: incomplete phrase`)
  }
}

const totalExamples = ENCYCLOPEDIA_ENTRIES.reduce((n, e) => n + e.examples.length, 0)
const totalDialogue = ENCYCLOPEDIA_ENTRIES.reduce((n, e) => n + e.dialogue.length, 0)
const totalScenarioLines = ENCYCLOPEDIA_SCENARIOS.reduce((n, s) => n + s.lines.length, 0)
const a1ScenarioCount = ENCYCLOPEDIA_SCENARIOS.filter(
  (scenario) => scenario.level === 'A1',
).length
need(
  totalExamples === ENCYCLOPEDIA_ENTRIES.length * 2,
  `every entry must have exactly two examples: ${totalExamples} for ${ENCYCLOPEDIA_ENTRIES.length} entries`,
)

console.log('encyclopedia')
console.log(`  entries: ${ENCYCLOPEDIA_ENTRIES.length}`)
console.log(`  examples: ${totalExamples} · entry dialogue lines: ${totalDialogue}`)
console.log(`  scenarios: ${ENCYCLOPEDIA_SCENARIOS.length} (${a1ScenarioCount} A1) · scenario lines: ${totalScenarioLines}`)
console.log(
  `  types: ${TYPES.map((type) => `${type} ${typeCounts.get(type) ?? 0}`).join(' · ')}`,
)
console.log(
  `  levels: ${LEVEL_ORDER.map((level) => `${level} ${levelCounts.get(level) ?? 0}`).join(' · ')}`,
)
console.log(
  `  registers: ${REGISTERS.map((register) => `${register} ${registerCounts.get(register) ?? 0}`).join(' · ')}`,
)
console.log(
  `  domains covered: ${domainCounts.size}/${DOMAINS.length}`,
)

need(
  (typeCounts.get('idiom') ?? 0) >= 150,
  'coverage: fewer than 150 idioms',
)
need(
  (typeCounts.get('collocation') ?? 0) >= 150,
  'coverage: fewer than 150 collocations',
)
need(
  (typeCounts.get('fixed') ?? 0) >= 120,
  'coverage: fewer than 120 fixed phrases',
)
need(
  (typeCounts.get('redemittel') ?? 0) >= 240,
  'coverage: fewer than 240 Redemittel',
)
need(
  (typeCounts.get('word') ?? 0) + (typeCounts.get('term') ?? 0) >= 250,
  'coverage: fewer than 250 words/terms',
)
need(
  (typeCounts.get('abbreviation') ?? 0) >= 25,
  'coverage: fewer than 25 abbreviations',
)
need(
  (typeCounts.get('contrast') ?? 0) >= 15,
  'coverage: fewer than 15 contrast entries',
)
need(
  (typeCounts.get('error') ?? 0) >= 15,
  'coverage: fewer than 15 error entries',
)
need(
  (typeCounts.get('slang') ?? 0) >= 30,
  'coverage: fewer than 30 slang entries',
)
need(
  (typeCounts.get('synonym') ?? 0) >= 15,
  'coverage: fewer than 15 synonym entries',
)
need(
  (typeCounts.get('antonym') ?? 0) >= 12,
  'coverage: fewer than 12 antonym entries',
)
need(
  (typeCounts.get('acronym') ?? 0) >= 20,
  'coverage: fewer than 20 acronym entries',
)
need(ENCYCLOPEDIA_SCENARIOS.length >= 30, 'coverage: fewer than 30 scenarios')
need(a1ScenarioCount >= 30, `coverage: fewer than 30 A1 scenarios (${a1ScenarioCount})`)
need(domainCounts.size >= 28, 'coverage: fewer than 28 domains used')
need(levelCounts.get('A1')! + levelCounts.get('A2')! >= 50, 'coverage: not enough A1/A2 entries')

if (errors.length > 0) {
  console.error(`\nencyclopedia validation failed (${errors.length}):`)
  for (const error of errors.slice(0, 80)) console.error(`  - ${error}`)
  if (errors.length > 80) console.error(`  ... and ${errors.length - 80} more`)
  process.exit(1)
}

console.log('encyclopedia validation passed')
