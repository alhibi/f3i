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
import { Vector3 } from 'three'
import {
  BEAT_MS,
  INSPECTION_POINTS,
  INTRO_DURATION_MS,
  createIntroState,
  createIntroTimeline,
  phaseAt,
} from '../src/features/startup/StartupTimeline'
import {
  ARRIVAL_DROP,
  ARRIVAL_DURATION_MS,
  ARRIVAL_MS,
  FLIGHT_DELAY_MS,
  FLIGHT_DURATION_MS,
  HOP_TRACKS,
  arrivalLift,
  buildConvergenceCurve,
  buildPathTable,
  sampleArrival,
  sampleHopTrack,
  sampleIgnition,
  sampleTrack,
  type ArrivalSample,
  type HopSample,
  type IgnitionSample,
  type ViewFrame,
} from '../src/features/startup/choreography'
import { buildGlyphAssets, type GlyphKey } from '../src/features/startup/glyphGeometry'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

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

// ── Startup title sequence: beats, end state, and motion continuity ────────
const GLYPH_KEYS: GlyphKey[] = ['f', '3', 'i']
check(BEAT_MS.end === 4800 && INTRO_DURATION_MS === 4800, 'intro lasts 4.8 s')
const orderedBeats = [
  BEAT_MS.ignite,
  BEAT_MS.flight,
  BEAT_MS.gather,
  BEAT_MS.impact,
  BEAT_MS.aperture,
  BEAT_MS.end,
]
check(
  orderedBeats.every((beat, index) => index === 0 || beat > orderedBeats[index - 1]),
  'beat boundaries are strictly increasing',
)
check(phaseAt(0) === 'emergence', 'phase 0 is emergence')
check(phaseAt(BEAT_MS.ignite) === 'ignition', 'ignition starts on its beat')
check(phaseAt(BEAT_MS.flight) === 'flight', 'flight starts on its beat')
check(phaseAt(BEAT_MS.gather) === 'transformation', 'gather starts on its beat')
check(phaseAt(BEAT_MS.impact) === 'collision', 'impact starts on its beat')
check(phaseAt(BEAT_MS.aperture) === 'aperture', 'aperture starts on its beat')
check(phaseAt(INTRO_DURATION_MS) === 'revealed', 'phase ends revealed')
check(
  INSPECTION_POINTS.length === 14 &&
    INSPECTION_POINTS[0] === 0 &&
    INSPECTION_POINTS[INSPECTION_POINTS.length - 1] === INTRO_DURATION_MS &&
    INSPECTION_POINTS.every((point, index) =>
      index === 0 ? true : point > INSPECTION_POINTS[index - 1],
    ),
  'the 14 inspection points cover 0..4800 in order',
)

const state = createIntroState()
check(
  state.revealF === 0 && state.dimF === 1 && state.rule === 0 && state.portal === 0,
  'intro starts on a clean first-frame state',
)
const timeline = createIntroTimeline(state)
timeline.time(0.8)
check(
  state.revealF === 1 && state.reveal3 === 1 && state.revealI === 1 && state.rule > 0.5,
  'by 800 ms every letter is revealed and the baseline rule is drawing',
)
check(
  state.flightF === 0 && state.stage === 0 && state.igniteF === 0,
  'paper stage stays untouched through arrival',
)
timeline.time(1.3)
check(
  state.igniteF > state.ignite3 && state.ignite3 > state.igniteI && state.igniteI > 0,
  'ignition keeps the f → 3 → i stagger',
)
check(state.stage === 0 && state.convergeF === 0, 'ignition stays on paper')
timeline.time(3.14)
check(
  state.flightF > 0.98 && state.flight3 > 0.98 && state.flightI > 0.98,
  'all three hop tracks finish just before the gather beat',
)
timeline.time(3.3)
check(state.rule === 0 && state.stage < 0.2, 'the paper starts dimming as the gather begins')
check(state.morphF === 0 && state.dimF === 1, 'letters stay solid until the last 90 ms')
timeline.time(3.4)
check(state.stage > 0.9 && state.convergeF > 0.2 && state.convergeF < 0.9, 'gather is on the dark stage and mid-flight at 3.4 s')
timeline.time(3.515)
check(
  state.morphF > 0.75 && state.dimF < 0.2 && state.dim3 < 0.25 && state.dimI < 0.3,
  'bodies dissolve into light just before impact',
)
timeline.time(BEAT_MS.impact / 1000)
check(state.dimF === 0 && state.dim3 === 0 && state.dimI === 0, 'no body survives into the impact')
timeline.time(3.56)
check(state.core > 0.6 && state.flash > 0.3 && state.portal === 0, 'impact starts with the core and no aperture yet')
timeline.time(4.3)
check(state.portal > 0.3 && state.portal < 0.95, 'aperture is mid-open at 4.3 s')
check(state.rim > 0 && state.core < 0.2, 'the rim carries the aperture while the core fades')
timeline.time(INTRO_DURATION_MS / 1000)
check(
  state.portal === 1 && state.rim === 0 && state.core === 0 && state.flash === 0,
  'the last frame is a fully open, quiet aperture',
)
check(
  state.morphF === 1 && state.morph3 === 1 && state.morphI === 1 && state.dimF === 0,
  'the end state is settled and deterministic',
)

const arrival: ArrivalSample = { airborne: 0, drop: 0, progress: 0, bounce: 0, contact: 0, rebound: 0 }
for (const key of GLYPH_KEYS) {
  const start = ARRIVAL_MS[key]
  const landAt = start + ARRIVAL_DROP * ARRIVAL_DURATION_MS
  const endAt = start + ARRIVAL_DURATION_MS
  sampleArrival(start, key, arrival)
  check(
    arrival.airborne === 1 && arrival.drop === 0 && arrivalLift(arrival) > 0.2,
    `${key} starts its arrival at the top of the fall`,
  )
  sampleArrival(landAt, key, arrival)
  check(
    arrival.drop === 1 && arrival.airborne === 0 && arrival.contact > 0.9,
    `${key} has one crisp contact at the end of the fall`,
  )
  sampleArrival(endAt, key, arrival)
  check(
    Math.abs(arrivalLift(arrival)) < 0.002 && arrival.contact < 0.02 && arrival.rebound < 0.02,
    `${key} settles exactly on home at the end of its arrival`,
  )
}

const frame: ViewFrame = { halfWidth: 1.6, halfHeight: 1.2, origin: new Vector3(0, 0, 0) }
const hop: HopSample = {
  position: new Vector3(),
  tangent: new Vector3(),
  airborne: 0,
  land: 0,
  takeoff: 0,
  phase: 0,
}
for (const key of GLYPH_KEYS) {
  const home = new Vector3(-0.6 + GLYPH_KEYS.indexOf(key) * 0.6, 0.1, 0.05)
  const lastWaypoint = HOP_TRACKS[key][HOP_TRACKS[key].length - 1]
  check(
    lastWaypoint.dx === 0 && lastWaypoint.dy === 0 && lastWaypoint.dz === 0,
    `${key} has home as its final hop landing`,
  )
  sampleHopTrack(key, 1, home, frame, hop)
  check(hop.position.distanceTo(home) < 1e-6, `${key} returns exactly home at the end of the flight`)
  check(hop.airborne < 1e-6 && hop.land < 0.02, `${key} is at rest on its final landing`)
  sampleHopTrack(key, 0, home, frame, hop)
  check(hop.position.distanceTo(home) < 1e-6, `${key} starts its hop track at home`)
  let peak = 0
  for (let step = 0; step <= 20; step += 1) {
    sampleHopTrack(key, step / 20, home, frame, hop)
    peak = Math.max(peak, hop.position.y - home.y)
  }
  check(peak > 0.05, `${key} actually leaves the paper during its hop track`)
  const flightEnd = BEAT_MS.flight + FLIGHT_DELAY_MS[key] + FLIGHT_DURATION_MS[key]
  check(flightEnd === BEAT_MS.gather, `${key} lands home exactly on the gather beat`)

  const curve = buildConvergenceCurve(home.clone(), frame, key)
  const table = buildPathTable(curve, 24)
  const sample = { position: new Vector3(), tangent: new Vector3(), speed: 0, accel: 0 }
  sampleTrack(table, 0, sample)
  check(sample.position.distanceTo(home) < 1e-4, `${key} convergence starts from home`)
  sampleTrack(table, 1, sample)
  check(
    sample.position.distanceTo(frame.origin) < 1e-4,
    `${key} convergence ends at the portal origin`,
  )
}

const ignition: IgnitionSample = { progress: 0, crouch: 0, arc: 0, contact: 0 }
for (const key of GLYPH_KEYS) {
  sampleIgnition(BEAT_MS.ignite + 100 + 530, BEAT_MS.ignite, key, ignition)
  check(
    ignition.arc < 0.02 && ignition.crouch < 0.02 && ignition.contact < 0.02,
    `${key} ignition hop ends at rest`,
  )
}

const assets = buildGlyphAssets()
const dot = assets.find((asset) => asset.key === 'i')?.accent
const others = assets.filter((asset) => asset.key !== 'i')
check(
  Boolean(dot && dot.halfWidth > 0 && dot.halfHeight > 0 && dot.y > 136 && dot.y < 385),
  'the i carries the detached copper dot accent above its stem',
)
check(
  others.every((asset) => asset.accent === null),
  'f and 3 keep a single ink body with no accent mask',
)

// GLSL ES 3.00 rejects trailing commas in argument lists. A browser's WebGL
// compiler is less forgiving than TypeScript, so guard the shader source here.
const shaderFiles: string[] = []
const collectShaders = (dir: string) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) collectShaders(full)
    else if (/\.(ts|tsx)$/.test(entry.name)) shaderFiles.push(full)
  }
}
collectShaders('src/features/startup')
const badCalls: string[] = []
for (const file of shaderFiles) {
  const source = readFileSync(file, 'utf8')
  for (const match of source.matchAll(/`([^`]*)`/g)) {
    const text = match[1]
    if (!/void\s+main|gl_FragColor|gl_Position|outColor/.test(text)) continue
    for (const call of text.matchAll(/(\w+\([^;{}]*?)\s*,\s*\)/g)) {
      if (call[1].includes('(')) badCalls.push(`${file}: ${call[0].slice(-48)}`)
    }
  }
}
check(badCalls.length === 0, `GLSL argument lists have no trailing commas (${badCalls.join('; ')})`)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('core regressions passed: routing, focus keys, speech, scenarios, saved shelf, startup timeline')
