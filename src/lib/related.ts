import {
  getEncyclopediaEntry,
  ENCYCLOPEDIA_SCENARIOS,
} from '../data/encyclopedia'
import { ENTRY_BRIDGES, type BridgeTab } from '../data/encyclopediaBridges'
import { PREPOSITIONS } from '../data/prepositions'
import { VERBS } from '../data/verbs'
import type { Adverb } from './adverbTypes'
import type { EncyclopediaEntry, EncyclopediaScenario } from './encyclopediaTypes'
import type { Preposition } from './prepTypes'
import type { Verb } from './types'

const TAB_PATH: Record<BridgeTab, string> = {
  noun: '/noun',
  adjective: '/adjective',
  verb: '/verb',
  preposition: '/preposition',
  adverb: '/adverb',
  conjunction: '/conjunction',
}

const TAB_LABEL: Record<BridgeTab, string> = {
  noun: 'الاسم',
  adjective: 'الصفة',
  verb: 'الفعل',
  preposition: 'حرف الجر',
  adverb: 'الظرف',
  conjunction: 'أداة الربط',
}

export type CoreBridge = {
  entry: EncyclopediaEntry
  tab: BridgeTab
  tabLabel: string
  diff: string
  path: string
  entryPath: string
}

/** entry id → the core tab it mirrors. */
export function entryBridge(entryId: string): CoreBridge | null {
  const bridge = ENTRY_BRIDGES[entryId]
  if (!bridge) return null
  const entry = getEncyclopediaEntry(entryId)
  if (!entry) return null
  return {
    entry,
    tab: bridge.tab,
    tabLabel: TAB_LABEL[bridge.tab],
    diff: bridge.diff,
    path: `${TAB_PATH[bridge.tab]}/${encodeURIComponent(bridge.id)}`,
    entryPath: `/encyclopedia/${encodeURIComponent(entry.id)}`,
  }
}

const CORE_TO_ENTRY = new Map<string, string>()
for (const [entryId, bridge] of Object.entries(ENTRY_BRIDGES)) {
  CORE_TO_ENTRY.set(`${bridge.tab}:${bridge.id}`, entryId)
}

/** The reverse direction: a core item that has an encyclopedia twin. */
export function coreBridge(
  tab: BridgeTab,
  id: string,
): CoreBridge | null {
  const entryId = CORE_TO_ENTRY.get(`${tab}:${id}`)
  return entryId ? entryBridge(entryId) : null
}

function wordIn(text: string, word: string): boolean {
  const escaped = word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-zäöüß])${escaped}([^a-zäöüß]|$)`).test(
    text.toLowerCase(),
  )
}

/**
 * The prepositions a verb's rektion actually names. “auf + Akkusativ” reaches
 * the auf page; a note that merely mentions a preposition in passing does not
 * because only `rektion` is read. The infinitive marker in “zu + Infinitiv”
 * is not a preposition and must not create a link to the zu page.
 */
export function verbPrepositions(verb: Verb): Preposition[] {
  const rektion = verb.rektion?.replace(/zu\s*\+\s*Infinitiv/gi, '')
  if (!rektion) return []
  return PREPOSITIONS.filter((prep) => wordIn(rektion, prep.lemma))
}

/** Verbs that govern this preposition, strongest first (alphabetical tie). */
export function prepositionVerbs(prep: Preposition): Verb[] {
  return VERBS.filter((verb) =>
    verbPrepositions(verb).some((item) => item.id === prep.id),
  ).sort((left, right) => {
    const level = ['A1', 'A2', 'B1', 'B2']
    return level.indexOf(left.level) - level.indexOf(right.level)
  })
}

const DOMAIN_SCENES: Record<string, string[]> = {
  everyday: ['everyday', 'home', 'food', 'shopping', 'health', 'transport'],
  work: ['work', 'authorities', 'phone', 'services'],
  social: ['social', 'greetings', 'feelings', 'conflict', 'leisure'],
  culture: ['culture', 'media', 'study', 'city', 'nature'],
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']

/** German text a scenario actually says, including its dialogue lines. */
function scenarioGermanText(scenario: EncyclopediaScenario): string {
  return [
    scenario.titleDe,
    scenario.goal,
    scenario.situation,
    ...scenario.lines.map((line) => line.de),
    ...scenario.keyPhrases.map((phrase) => phrase.de),
    ...scenario.after,
  ]
    .join(' ')
    .toLowerCase()
}

/**
 * Three real dialogues a noun leads to. Dialogues that actually say the noun
 * come first (easiest level first), then its domain fills any remaining slots.
 */
export function nounScenarios(
  noun: { lemma: string; domain: string },
  limit = 3,
): EncyclopediaScenario[] {
  const wanted = DOMAIN_SCENES[noun.domain] ?? ['everyday']
  const lemma = noun.lemma
    .toLowerCase()
    .replace(/^(der|die|das)\s+/, '')
    .trim()
  const inDomain = (scenario: EncyclopediaScenario) =>
    wanted.includes(scenario.domain)
  const mentioned = lemma
    ? ENCYCLOPEDIA_SCENARIOS.filter((scenario) =>
        scenarioGermanText(scenario).includes(lemma),
      )
    : []
  const byLevel = (left: EncyclopediaScenario, right: EncyclopediaScenario) =>
    LEVELS.indexOf(left.level) - LEVELS.indexOf(right.level)

  const picked: EncyclopediaScenario[] = []
  const seen = new Set<string>()
  const take = (list: EncyclopediaScenario[]) => {
    for (const scene of [...list].sort(byLevel)) {
      if (picked.length >= limit) return
      if (seen.has(scene.id)) continue
      seen.add(scene.id)
      picked.push(scene)
    }
  }

  take(mentioned.filter(inDomain))
  take(mentioned)
  take(ENCYCLOPEDIA_SCENARIOS.filter(inDomain))
  return picked.slice(0, limit)
}

/** The pronominal adverbs a pronoun page can hand the learner. */
export function pronominalAdverbs(adverbs: Adverb[]): Adverb[] {
  return adverbs.filter((adverb) => adverb.group === 'pronominal')
}
