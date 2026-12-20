/**
 * Lazy detail loader for encyclopedia entries and scenarios.
 *
 * Each entry type ships as its own generated chunk, so opening a detail page
 * downloads only the layer that owns that entry. A failed chunk load is not
 * cached, which lets the next navigation retry.
 */
import type {
  EncyclopediaEntry,
  EncyclopediaScenario,
  EncyclopediaType,
} from '../lib/encyclopediaTypes'
import { canonicalEncyclopediaId } from './encyclopediaAliases'

type EntryDetailModule = { DETAIL_ENTRIES: EncyclopediaEntry[] }

const ENTRY_LOADERS: Record<
  EncyclopediaType,
  () => Promise<EntryDetailModule>
> = {
  redemittel: () => import('./encyclopediaDetails/redemittel.generated'),
  fixed: () => import('./encyclopediaDetails/fixed.generated'),
  idiom: () => import('./encyclopediaDetails/idiom.generated'),
  collocation: () => import('./encyclopediaDetails/collocation.generated'),
  slang: () => import('./encyclopediaDetails/slang.generated'),
  synonym: () => import('./encyclopediaDetails/synonym.generated'),
  antonym: () => import('./encyclopediaDetails/antonym.generated'),
  word: () => import('./encyclopediaDetails/word.generated'),
  term: () => import('./encyclopediaDetails/term.generated'),
  acronym: () => import('./encyclopediaDetails/acronym.generated'),
  abbreviation: () => import('./encyclopediaDetails/abbreviation.generated'),
  contrast: () => import('./encyclopediaDetails/contrast.generated'),
  error: () => import('./encyclopediaDetails/error.generated'),
}

const entryMaps = new Map<
  EncyclopediaType,
  Promise<Map<string, EncyclopediaEntry>>
>()

function loadTypeMap(
  type: EncyclopediaType,
): Promise<Map<string, EncyclopediaEntry>> {
  let cached = entryMaps.get(type)
  if (!cached) {
    cached = ENTRY_LOADERS[type]()
      .then(
        (module) =>
          new Map(module.DETAIL_ENTRIES.map((entry) => [entry.id, entry])),
      )
      .catch((error: unknown) => {
        entryMaps.delete(type)
        throw error
      })
    entryMaps.set(type, cached)
  }
  return cached
}

export async function loadEncyclopediaEntry(
  type: EncyclopediaType,
  rawId: string,
): Promise<EncyclopediaEntry | undefined> {
  const map = await loadTypeMap(type)
  const id = canonicalEncyclopediaId(rawId)
  return map.get(id) ?? map.get(rawId)
}

let scenarioMap: Promise<Map<string, EncyclopediaScenario>> | null = null

function loadScenarioMap(): Promise<Map<string, EncyclopediaScenario>> {
  if (!scenarioMap) {
    scenarioMap = import('./encyclopediaScenarioDetails.generated')
      .then(
        (module) =>
          new Map(
            module.DETAIL_SCENARIOS.map((scenario) => [scenario.id, scenario]),
          ),
      )
      .catch((error: unknown) => {
        scenarioMap = null
        throw error
      })
  }
  return scenarioMap
}

export async function loadEncyclopediaScenario(
  id: string,
): Promise<EncyclopediaScenario | undefined> {
  const map = await loadScenarioMap()
  return map.get(id)
}
