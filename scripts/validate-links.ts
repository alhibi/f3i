import { getAdjective } from '../src/data/adjectives'
import { getAdverb } from '../src/data/adverbs'
import { getConjunction } from '../src/data/conjunctions'
import { A1_SECOND_EXAMPLES } from '../src/data/encyclopediaDepth'
import {
  ENCYCLOPEDIA_ENTRIES,
  getEncyclopediaEntry,
} from '../src/data/encyclopedia'
import { ENTRY_BRIDGES, type BridgeTab } from '../src/data/encyclopediaBridges'
import { getNoun } from '../src/data/nouns'
import { getPreposition } from '../src/data/prepositions'
import { getVerb } from '../src/data/verbs'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const TARGET: Record<BridgeTab, (id: string) => unknown> = {
  noun: getNoun,
  adjective: getAdjective,
  verb: getVerb,
  preposition: getPreposition,
  adverb: getAdverb,
  conjunction: getConjunction,
}

let visible = 0
let deadTargets = 0
for (const [entryId, bridge] of Object.entries(ENTRY_BRIDGES)) {
  const entry = getEncyclopediaEntry(entryId)
  if (!entry) continue
  visible += 1
  if (!bridge.diff.trim()) fail(`${entryId}: bridge has no explanation`)
  if (!TARGET[bridge.tab]) fail(`${entryId}: unknown tab ${bridge.tab}`)
  if (!TARGET[bridge.tab](bridge.id)) {
    deadTargets += 1
    fail(`${entryId}: bridge target ${bridge.tab}:${bridge.id} does not exist`)
  }
}
if (visible < 90) fail(`visible bridges: ${visible}, need at least 90`)
console.log(`bridges: ${visible} visible, ${deadTargets} dead targets`)

const norm = (value: string) =>
  value
    .toLowerCase()
    .replace(/^(der|die|das)\s+/, '')
    .replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()

const heads = new Map<string, string>()
let duplicateHeads = 0
for (const entry of ENCYCLOPEDIA_ENTRIES) {
  const key = norm(entry.de)
  const seen = heads.get(key)
  if (seen) {
    duplicateHeads += 1
    fail(`duplicate headword “${entry.de}”: ${seen} and ${entry.id}`)
  } else {
    heads.set(key, entry.id)
  }
}
console.log(`encyclopedia headwords: ${heads.size} unique, ${duplicateHeads} duplicates`)

let depthKeys = 0
for (const [id] of Object.entries(A1_SECOND_EXAMPLES)) {
  const entry = getEncyclopediaEntry(id)
  if (!entry) {
    fail(`depth example for unknown entry “${id}”`)
    continue
  }
  if (entry.level !== 'A1') fail(`depth example for non-A1 entry “${id}”`)
  depthKeys += 1
}
console.log(`A1 depth examples: ${depthKeys}`)

if (problems > 0) {
  console.error(`\n${problems} link problem(s)`)
  process.exit(1)
}
console.log('\nLink validation passed.')
