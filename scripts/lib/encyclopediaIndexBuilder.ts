/**
 * Builds the light encyclopedia index, the search-only bodies, the small
 * related lookup, and the lazy detail bundles from src/data/encyclopedia.ts.
 *
 * The same function feeds the generator CLI and the drift validator, so the
 * committed artifacts always have exactly one source of truth.
 */
import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
} from '../../src/data/encyclopedia'
import { ENTRY_BRIDGES } from '../../src/data/encyclopediaBridges'
import { canonicalEncyclopediaId } from '../../src/data/encyclopediaAliases'
import {
  DOMAIN_META,
  ENCYCLOPEDIA_TYPE_ORDER,
  REGISTER_META,
  TYPE_META,
} from '../../src/lib/encyclopedia'
import type {
  EncyclopediaEntry,
  EncyclopediaEntryCard,
  EncyclopediaScenario,
  EncyclopediaScenarioCard,
  EncyclopediaType,
} from '../../src/lib/encyclopediaTypes'

export const GENERATED_HEADER = `/**
 * AUTO-GENERATED FILE — do not edit by hand.
 * Run \`npx tsx scripts/build-encyclopedia-index.ts\` to regenerate.
 * Source: src/data/encyclopedia.ts
 */`

const clean = (value: string) => value.replace(/\s+/g, ' ').trim()
const joinText = (parts: Array<string | undefined>) =>
  parts
    .map((part) => (part ? clean(part) : ''))
    .filter(Boolean)
    .join(' ')

/**
 * Search fields keep their original boundaries (and raw text, as the pre-split
 * index did): createSearchIndex scores an exact field match and a word-start
 * differently from a hit inside a long joined string, so joining these fields
 * into one string silently changes the ranking.
 */
const searchFields = (parts: Array<string | undefined>): string[] =>
  parts.filter(
    (part): part is string => typeof part === 'string' && part.trim().length > 0,
  )

export function entryCard(entry: EncyclopediaEntry): EncyclopediaEntryCard {
  return {
    id: entry.id,
    type: entry.type,
    de: entry.de,
    ar: entry.ar,
    level: entry.level,
    register: entry.register,
    domains: entry.domains,
    function: entry.function,
  }
}

export function scenarioCard(
  scenario: EncyclopediaScenario,
): EncyclopediaScenarioCard {
  return {
    id: scenario.id,
    title: scenario.title,
    titleDe: scenario.titleDe,
    domain: scenario.domain,
    level: scenario.level,
    goal: scenario.goal,
    situation: scenario.situation,
    lineCount: scenario.lines.length,
  }
}

/** Every field an entry can be found by, kept as separate search fields. */
export function entrySearchBody(entry: EncyclopediaEntry): string[] {
  const type = TYPE_META[entry.type]
  const register = REGISTER_META[entry.register]
  const domains = entry.domains.flatMap((domain) => {
    const meta = DOMAIN_META[domain]
    return [meta.title, meta.short, meta.de]
  })
  return searchFields([
    entry.ar,
    entry.literal,
    entry.function,
    entry.tone,
    entry.grammar,
    entry.fixed,
    ...entry.tags,
    ...entry.situations,
    ...domains,
    type.title,
    type.short,
    type.de,
    register.title,
    register.short,
    register.de,
    ...entry.variants.flatMap((variant) => [variant.form, variant.note]),
    ...entry.examples.flatMap((example) => [example.de, example.ar]),
    ...entry.dialogue.flatMap((line) => [line.de, line.ar]),
    ...(entry.contrasts ?? []).flatMap((item) => [item.other, item.diff]),
    ...(entry.mistake
      ? [entry.mistake.wrong, entry.mistake.right, entry.mistake.why]
      : []),
    entry.regional,
    entry.time,
    entry.note,
  ])
}

/** Every field a scenario can be found by, kept as separate search fields. */
export function scenarioSearchBody(scenario: EncyclopediaScenario): string[] {
  const domain = DOMAIN_META[scenario.domain]
  return searchFields([
    scenario.title,
    scenario.titleDe,
    scenario.goal,
    scenario.situation,
    scenario.register,
    domain.title,
    domain.short,
    domain.de,
    ...scenario.lines.flatMap((line) => [line.de, line.ar, line.note]),
    ...scenario.keyPhrases.flatMap((phrase) => [
      phrase.de,
      phrase.ar,
      phrase.note,
    ]),
    ...scenario.after,
  ])
}

/**
 * The German text a scenario actually says, used by the noun page to find
 * dialogues that mention a noun. It stays separate from the much larger
 * bilingual search body.
 */
export function scenarioGermanText(scenario: EncyclopediaScenario): string {
  return joinText([
    scenario.titleDe,
    scenario.goal,
    scenario.situation,
    ...scenario.lines.map((line) => line.de),
    ...scenario.keyPhrases.map((phrase) => phrase.de),
    ...scenario.after,
  ])
}

function arrayBlock(
  name: string,
  type: string,
  items: unknown[],
  chunkSize = 100,
): string {
  if (items.length <= chunkSize) {
    const rows = items.map((item) => `  ${JSON.stringify(item)},`).join('\n')
    return `export const ${name}: ${type}[] = [\n${rows}\n]\n`
  }
  // Large object arrays are declared in chunks: one giant literal makes
  // TypeScript's union inference for the literal far too complex to check.
  const chunks: string[] = []
  const names: string[] = []
  for (let start = 0; start < items.length; start += chunkSize) {
    const partName = `${name}_PART_${Math.floor(start / chunkSize) + 1}`
    names.push(partName)
    const rows = items
      .slice(start, start + chunkSize)
      .map((item) => `  ${JSON.stringify(item)},`)
      .join('\n')
    chunks.push(`const ${partName}: ${type}[] = [\n${rows}\n]`)
  }
  return `${chunks.join('\n\n')}\n\nexport const ${name}: ${type}[] = [${names
    .map((part) => `...${part}`)
    .join(', ')}]\n`
}

function stringArrayBlock(name: string, items: string[]): string {
  const rows = items.map((item) => `  ${JSON.stringify(item)},`).join('\n')
  return `export const ${name}: string[] = [\n${rows}\n]\n`
}

function detailFile(
  relativeTypeImport: string,
  typeName: 'EncyclopediaEntry' | 'EncyclopediaScenario',
  exportName: 'DETAIL_ENTRIES' | 'DETAIL_SCENARIOS',
  items: unknown[],
): string {
  return `${GENERATED_HEADER}
import type { ${typeName} } from '${relativeTypeImport}'

${arrayBlock(exportName, typeName, items)}`
}

/**
 * Returns every generated file keyed by its project-relative path. The caller
 * writes or compares them; nothing here touches the filesystem.
 */
export function buildArtifacts(): Map<string, string> {
  const files = new Map<string, string>()
  const entryCards = ENCYCLOPEDIA_ENTRIES.map(entryCard)
  const scenarioCards = ENCYCLOPEDIA_SCENARIOS.map(scenarioCard)
  const entryBodies = ENCYCLOPEDIA_ENTRIES.map(entrySearchBody)
  const scenarioBodies = ENCYCLOPEDIA_SCENARIOS.map(scenarioSearchBody)

  const typeCounts = Object.fromEntries(
    ENCYCLOPEDIA_TYPE_ORDER.map((type) => [type, 0]),
  ) as Record<EncyclopediaType, number>
  for (const entry of ENCYCLOPEDIA_ENTRIES) typeCounts[entry.type] += 1

  const totalExamples = ENCYCLOPEDIA_ENTRIES.reduce(
    (total, entry) => total + entry.examples.length,
    0,
  )
  const totalDialogueLines = ENCYCLOPEDIA_ENTRIES.reduce(
    (total, entry) => total + entry.dialogue.length,
    0,
  )
  const totalVariants = ENCYCLOPEDIA_ENTRIES.reduce(
    (total, entry) => total + entry.variants.length,
    0,
  )
  const totalScenarioLines = ENCYCLOPEDIA_SCENARIOS.reduce(
    (total, scenario) => total + scenario.lines.length,
    0,
  )

  files.set(
    'src/data/encyclopediaIndex.generated.ts',
    `${GENERATED_HEADER}
import type {
  EncyclopediaEntryCard,
  EncyclopediaScenarioCard,
  EncyclopediaType,
} from '../lib/encyclopediaTypes'

${arrayBlock('ENCYCLOPEDIA_ENTRY_CARDS', 'EncyclopediaEntryCard', entryCards)}
${arrayBlock('ENCYCLOPEDIA_SCENARIO_CARDS', 'EncyclopediaScenarioCard', scenarioCards)}
export const ENCYCLOPEDIA_TYPE_COUNTS: Record<EncyclopediaType, number> = ${JSON.stringify(
      typeCounts,
      null,
      2,
    )}

export const ENCYCLOPEDIA_TOTAL_EXAMPLES = ${totalExamples}
export const ENCYCLOPEDIA_TOTAL_DIALOGUE_LINES = ${totalDialogueLines}
export const ENCYCLOPEDIA_TOTAL_VARIANTS = ${totalVariants}
export const ENCYCLOPEDIA_TOTAL_SCENARIO_LINES = ${totalScenarioLines}
`,
  )

  files.set(
    'src/data/encyclopediaSearchIndex.generated.ts',
    `${GENERATED_HEADER}
// One array of searchable fields per card, in the same order as
// ENCYCLOPEDIA_ENTRY_CARDS and ENCYCLOPEDIA_SCENARIO_CARDS.
${arrayBlock('ENCYCLOPEDIA_ENTRY_SEARCH_BODIES', 'string[]', entryBodies)}
${arrayBlock('ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES', 'string[]', scenarioBodies)}`,
  )

  // Bridge keys can be legacy ids; the card index stores canonical ids only.
  const bridgeIds = new Set(
    Object.keys(ENTRY_BRIDGES).map((id) => canonicalEncyclopediaId(id)),
  )
  const relatedEntryCards = entryCards.filter((card) => bridgeIds.has(card.id))
  files.set(
    'src/data/encyclopediaRelated.generated.ts',
    `${GENERATED_HEADER}
import type {
  EncyclopediaEntryCard,
  EncyclopediaScenarioCard,
} from '../lib/encyclopediaTypes'

${arrayBlock('RELATED_ENTRY_CARDS', 'EncyclopediaEntryCard', relatedEntryCards)}
${arrayBlock('RELATED_SCENARIO_CARDS', 'EncyclopediaScenarioCard', scenarioCards)}
${stringArrayBlock(
      'RELATED_SCENARIO_TEXT',
      ENCYCLOPEDIA_SCENARIOS.map(scenarioGermanText),
    )}`,
  )

  for (const type of ENCYCLOPEDIA_TYPE_ORDER) {
    const entries = ENCYCLOPEDIA_ENTRIES.filter((entry) => entry.type === type)
    files.set(
      `src/data/encyclopediaDetails/${type}.generated.ts`,
      detailFile(
        '../../lib/encyclopediaTypes',
        'EncyclopediaEntry',
        'DETAIL_ENTRIES',
        entries,
      ),
    )
  }

  files.set(
    'src/data/encyclopediaScenarioDetails.generated.ts',
    detailFile(
      '../lib/encyclopediaTypes',
      'EncyclopediaScenario',
      'DETAIL_SCENARIOS',
      ENCYCLOPEDIA_SCENARIOS,
    ),
  )

  return files
}
