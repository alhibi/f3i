/**
 * Regression checks for the app shell: URL parsing, focus keys, noun-driven
 * scenario relevance, German voice choice, and cross-tab saved shelf sync.
 */
import { focusKeyForRoute, parseHash } from '../src/lib/route'
import { haptic, pickGermanVoice } from '../src/lib/speech'
import { nounScenarios } from '../src/lib/related'
import { NOUNS } from '../src/data/nouns'
import { ENCYCLOPEDIA_SCENARIOS } from '../src/data/encyclopedia'
import type { EncyclopediaScenario } from '../src/lib/encyclopediaTypes'

let problems = 0
const check = (condition: boolean, message: string) => {
  if (!condition) {
    problems += 1
    console.error('✗', message)
  }
}

// ── Routing ────────────────────────────────────────────────────────────────
check(
  parseHash('#/verb/').name === 'home',
  'a bare /verb/ link falls back to home, not an empty verb detail',
)
check(
  parseHash('#/verb/gehen').name === 'verb' &&
    (parseHash('#/verb/gehen') as { inf: string }).inf === 'gehen',
  '/verb/gehen still resolves',
)
check(
  focusKeyForRoute({ name: 'pronoun', pronoun: 'relative' }) ===
    'pronoun:relative',
  'pronoun return focus key',
)
check(
  focusKeyForRoute({ name: 'article', article: 'definite' }) ===
    'article:definite',
  'article return focus key',
)
check(
  focusKeyForRoute({ name: 'adverb', adv: 'gern' }) === 'adverb:gern',
  'adverb return focus key',
)
check(
  focusKeyForRoute({ name: 'conjunction', konj: 'weil' }) ===
    'conjunction:weil',
  'conjunction return focus key',
)

// ── Speech voice selection ─────────────────────────────────────────────────
check(
  pickGermanVoice([{ lang: 'en-US' }, { lang: 'de-AT' }, { lang: 'de-DE' }])
    ?.lang === 'de-DE',
  'a native de-DE voice wins over other German voices',
)
check(
  pickGermanVoice([{ lang: 'en-US' }, { lang: 'de_AT' }])?.lang === 'de_AT',
  'underscore tags and regional German voices are accepted',
)
check(pickGermanVoice([{ lang: 'en-US' }]) === undefined, 'no German voice')

// ── Noun → scenario relevance ──────────────────────────────────────────────
function scenarioText(scenario: EncyclopediaScenario): string {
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
const lemmaOf = (lemma: string) =>
  lemma
    .toLowerCase()
    .replace(/^(der|die|das)\s+/, '')
    .trim()

const mentioned = NOUNS.filter((noun) => {
  const lemma = lemmaOf(noun.lemma)
  return (
    lemma.length > 0 &&
    ENCYCLOPEDIA_SCENARIOS.some((scenario) =>
      scenarioText(scenario).includes(lemma),
    )
  )
})
check(
  mentioned.length > 50,
  `expected many nouns to appear in scenarios, found ${mentioned.length}`,
)
for (const noun of mentioned.slice(0, 25)) {
  const lemma = lemmaOf(noun.lemma)
  const scenes = nounScenarios(noun, 3)
  check(
    scenes.length === 3,
    `nounScenarios(${noun.lemma}) must return 3 distinct scenes`,
  )
  check(
    new Set(scenes.map((scene) => scene.id)).size === scenes.length,
    `nounScenarios(${noun.lemma}) returned duplicates`,
  )
  check(
    !!scenes[0] && scenarioText(scenes[0]).includes(lemma),
    `nounScenarios(${noun.lemma}) must put a dialogue that says the noun first`,
  )
}
check(nounScenarios(mentioned[0], 1).length === 1, 'nounScenarios respects limit')

const unmentioned = NOUNS.find((noun) => {
  const lemma = lemmaOf(noun.lemma)
  return !ENCYCLOPEDIA_SCENARIOS.some((scenario) =>
    scenarioText(scenario).includes(lemma),
  )
})
check(!!unmentioned, 'expected at least one noun without a direct scenario')
if (unmentioned) {
  const fill = nounScenarios(unmentioned, 3)
  check(fill.length === 3, 'a noun without a mention still gets three scenes')
}

// ── Saved shelf: migration, clearing, and cross-tab sync ───────────────────
const store = new Map<string, string>()
const shim = {
  getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
  setItem: (key: string, value: string) => {
    store.set(key, value)
  },
  removeItem: (key: string) => {
    store.delete(key)
  },
  clear: () => store.clear(),
  key: (index: number) => [...store.keys()][index] ?? null,
  get length() {
    return store.size
  },
}
Object.defineProperty(globalThis, 'localStorage', {
  value: shim,
  configurable: true,
})
const handlers: Record<string, ((event: { key: string | null }) => void) | undefined> = {}
Object.defineProperty(globalThis, 'window', {
  value: {
    addEventListener(type: string, fn: (event: { key: string | null }) => void) {
      handlers[type] = fn
    },
  },
  configurable: true,
})

// ── Haptics follow the dial's saved preference everywhere ──────────────────
const vibrations: number[] = []
Object.defineProperty(globalThis, 'navigator', {
  value: {
    vibrate(ms: number) {
      vibrations.push(ms)
      return true
    },
  },
  configurable: true,
})
store.set('f3i:arc-dial-haptics', 'off')
haptic(9)
check(vibrations.length === 0, 'haptic() must stay silent when the dial pref is off')
store.set('f3i:arc-dial-haptics', 'on')
haptic(9)
check(
  vibrations.length === 1 && vibrations[0] === 9,
  'haptic() vibrates again when the dial pref is on',
)

store.set('jubba:saved:v1', JSON.stringify(['gehen', 'kommen']))
const storage = await import('../src/lib/storage')
check(storage.loadSaved().length === 2, 'legacy v1 shelf still migrates')

store.set(
  'f3i:saved:v2',
  JSON.stringify([
    { kind: 'noun', id: 'termin' },
    { kind: 'verb', id: 'gehen' },
    { kind: 'adverb', id: 'gern' },
  ]),
)
handlers.storage?.({ key: 'f3i:saved:v2' })
check(storage.savedCount() === 3, 'a storage event adopts another tab shelf')

store.set('f3i:saved:v2', JSON.stringify([{ kind: 'noun', id: 'termin' }]))
handlers.storage?.({ key: 'f3i:unrelated' })
check(
  storage.savedCount() === 3,
  'a storage event for another key leaves the shelf alone',
)

handlers.storage?.({ key: null })
check(storage.savedCount() === 1, 'storage.clear() is adopted too')

// Clearing every item must not resurrect the legacy list on the next load.
store.set('f3i:saved:v2', JSON.stringify([]))
handlers.storage?.({ key: 'f3i:saved:v2' })
check(storage.savedCount() === 0, 'clearing the shelf in another tab empties it')
check(
  storage.loadSaved().length === 0,
  'an explicit empty v2 shelf never falls back to legacy v1',
)

storage.toggleSavedItem('adverb', 'gern')
check(storage.savedCount() === 1, 'toggleSavedItem still writes locally')
check(
  (shim.getItem('f3i:saved:v2') ?? '').includes('"gern"'),
  'toggleSavedItem persists the new item',
)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('core regressions passed: routing, focus keys, speech, scenarios, saved shelf')
