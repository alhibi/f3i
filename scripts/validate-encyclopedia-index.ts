/**
 * Drift and bundle-boundary gate for the split encyclopedia artifacts.
 *
 * 1. The committed generated files must equal what the builder produces now.
 * 2. The light index must cover every entry and scenario in order, and its
 *    counts must match the full data.
 * 3. No runtime file under src/ may import the full data/encyclopedia module;
 *    only scripts and the generator may read it.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import {
  ENCYCLOPEDIA_ENTRIES,
  ENCYCLOPEDIA_SCENARIOS,
  TYPE_COUNTS as FULL_TYPE_COUNTS,
  TOTAL_DIALOGUE_LINES,
  TOTAL_EXAMPLES,
  TOTAL_SCENARIO_LINES,
  TOTAL_VARIANTS,
} from '../src/data/encyclopedia'
import { ENTRY_BRIDGES } from '../src/data/encyclopediaBridges'
import { canonicalEncyclopediaId } from '../src/data/encyclopediaAliases'
import {
  ENCYCLOPEDIA_ENTRY_CARDS,
  ENCYCLOPEDIA_SCENARIO_CARDS,
  ENCYCLOPEDIA_TOTAL_DIALOGUE_LINES,
  ENCYCLOPEDIA_TOTAL_EXAMPLES,
  ENCYCLOPEDIA_TOTAL_SCENARIO_LINES,
  ENCYCLOPEDIA_TOTAL_VARIANTS,
  ENCYCLOPEDIA_TYPE_COUNTS,
} from '../src/data/encyclopediaIndex.generated'
import {
  ENCYCLOPEDIA_ENTRY_SEARCH_BODIES,
  ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES,
} from '../src/data/encyclopediaSearchIndex.generated'
import {
  RELATED_ENTRY_CARDS,
  RELATED_SCENARIO_CARDS,
  RELATED_SCENARIO_TEXT,
} from '../src/data/encyclopediaRelated.generated'
import { buildArtifacts } from './lib/encyclopediaIndexBuilder'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const artifacts = buildArtifacts()
for (const [path, expected] of artifacts) {
  let actual: string
  try {
    actual = readFileSync(path, 'utf8')
  } catch {
    fail(`${path}: missing; run npx tsx scripts/build-encyclopedia-index.ts`)
    continue
  }
  if (actual !== expected) {
    fail(`${path}: stale; run npx tsx scripts/build-encyclopedia-index.ts`)
  }
}

const detailsDir = 'src/data/encyclopediaDetails'
try {
  for (const name of readdirSync(detailsDir)) {
    const relative = `${detailsDir}/${name}`
    if (name.endsWith('.generated.ts') && !artifacts.has(relative)) {
      fail(`${relative}: stale generated file; run the generator`)
    }
  }
} catch {
  fail(`${detailsDir}: missing generated detail bundle directory`)
}

if (ENCYCLOPEDIA_ENTRY_CARDS.length !== ENCYCLOPEDIA_ENTRIES.length) {
  fail(
    `index cards: ${ENCYCLOPEDIA_ENTRY_CARDS.length}, entries: ${ENCYCLOPEDIA_ENTRIES.length}`,
  )
}
if (ENCYCLOPEDIA_SCENARIO_CARDS.length !== ENCYCLOPEDIA_SCENARIOS.length) {
  fail(
    `scenario cards: ${ENCYCLOPEDIA_SCENARIO_CARDS.length}, scenarios: ${ENCYCLOPEDIA_SCENARIOS.length}`,
  )
}
if (new Set(ENCYCLOPEDIA_ENTRY_CARDS.map((card) => card.id)).size !== ENCYCLOPEDIA_ENTRY_CARDS.length) {
  fail('duplicate entry id in the card index')
}
if (new Set(ENCYCLOPEDIA_SCENARIO_CARDS.map((card) => card.id)).size !== ENCYCLOPEDIA_SCENARIO_CARDS.length) {
  fail('duplicate scenario id in the card index')
}
for (let i = 0; i < ENCYCLOPEDIA_ENTRIES.length; i += 1) {
  const entry = ENCYCLOPEDIA_ENTRIES[i]
  const card = ENCYCLOPEDIA_ENTRY_CARDS[i]
  if (!card || card.id !== entry.id || card.de !== entry.de || card.type !== entry.type) {
    fail(`entry card ${i}: does not match ${entry.id}`)
    break
  }
}
for (let i = 0; i < ENCYCLOPEDIA_SCENARIOS.length; i += 1) {
  const scenario = ENCYCLOPEDIA_SCENARIOS[i]
  const card = ENCYCLOPEDIA_SCENARIO_CARDS[i]
  if (!card || card.id !== scenario.id || card.titleDe !== scenario.titleDe || card.lineCount !== scenario.lines.length) {
    fail(`scenario card ${i}: does not match ${scenario.id}`)
    break
  }
}
if (ENCYCLOPEDIA_ENTRY_SEARCH_BODIES.length !== ENCYCLOPEDIA_ENTRY_CARDS.length) {
  fail('entry search body count differs from entry card count')
}
if (ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES.length !== ENCYCLOPEDIA_SCENARIO_CARDS.length) {
  fail('scenario search body count differs from scenario card count')
}
if (
  ENCYCLOPEDIA_ENTRY_SEARCH_BODIES.some(
    (body) =>
      !Array.isArray(body) ||
      body.length === 0 ||
      body.some((field) => typeof field !== 'string' || !field.trim()),
  )
) {
  fail('an entry search body is empty or has an empty field')
}
if (
  ENCYCLOPEDIA_SCENARIO_SEARCH_BODIES.some(
    (body) =>
      !Array.isArray(body) ||
      body.length === 0 ||
      body.some((field) => typeof field !== 'string' || !field.trim()),
  )
) {
  fail('a scenario search body is empty or has an empty field')
}
for (const type of Object.keys(FULL_TYPE_COUNTS) as Array<keyof typeof FULL_TYPE_COUNTS>) {
  if (ENCYCLOPEDIA_TYPE_COUNTS[type] !== FULL_TYPE_COUNTS[type]) {
    fail(`index TYPE_COUNTS differ from the full data for ${type}`)
  }
}
if (ENCYCLOPEDIA_TOTAL_EXAMPLES !== TOTAL_EXAMPLES) {
  fail('index TOTAL_EXAMPLES differs from the full data')
}
if (ENCYCLOPEDIA_TOTAL_DIALOGUE_LINES !== TOTAL_DIALOGUE_LINES) {
  fail('index TOTAL_DIALOGUE_LINES differs from the full data')
}
if (ENCYCLOPEDIA_TOTAL_VARIANTS !== TOTAL_VARIANTS) {
  fail('index TOTAL_VARIANTS differs from the full data')
}
if (ENCYCLOPEDIA_TOTAL_SCENARIO_LINES !== TOTAL_SCENARIO_LINES) {
  fail('index TOTAL_SCENARIO_LINES differs from the full data')
}
if (RELATED_SCENARIO_CARDS.length !== ENCYCLOPEDIA_SCENARIOS.length) {
  fail('related scenario cards do not cover every scenario')
}
if (RELATED_SCENARIO_TEXT.length !== ENCYCLOPEDIA_SCENARIOS.length) {
  fail('related scenario German texts are not aligned with scenarios')
}
const relatedIds = new Set(RELATED_ENTRY_CARDS.map((card) => card.id))
for (const id of Object.keys(ENTRY_BRIDGES)) {
  const canonical = canonicalEncyclopediaId(id)
  if (!relatedIds.has(canonical)) fail(`related entry cards miss bridge ${id}`)
}

// Guard the bundle boundary: runtime code must use the index or the lazy
// detail loader, never the full data module.
function walk(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) out.push(...walk(path))
    else if (/\.(ts|tsx)$/.test(name)) out.push(path)
  }
  return out
}
const dataImport = /(?:from\s+|import\s*\(\s*)['"](?:\.\.?\/)+data\/encyclopedia(?:\.ts)?['"]/
const sameDirectoryImport = /(?:from\s+|import\s*\(\s*)['"]\.\/encyclopedia(?:\.ts)?['"]/
const dataDir = join('src', 'data')
for (const path of walk('src')) {
  if (path === join('src', 'data', 'encyclopedia.ts')) continue
  const source = readFileSync(path, 'utf8')
  const importsFull =
    dataImport.test(source) ||
    (path.startsWith(`${dataDir}/`) && sameDirectoryImport.test(source))
  if (importsFull) {
    fail(`${path}: imports the full encyclopedia data; use encyclopediaIndex or encyclopediaDetails`)
  }
}

if (problems > 0) {
  console.error(`\n${problems} encyclopedia index problem(s)`)
  process.exit(1)
}
console.log(
  `encyclopedia index in sync: ${ENCYCLOPEDIA_ENTRY_CARDS.length} entry cards, ${ENCYCLOPEDIA_SCENARIO_CARDS.length} scenario cards, ${artifacts.size} generated files`,
)
