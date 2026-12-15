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
  FLIGHT_DURATION_MS,
  LEAP_HOPS,
  LEAP_SPAN_MS,
  arrivalLift,
  buildConvergenceCurve,
  buildPathTable,
  flightEnd,
  sampleArrival,
  sampleFlight,
  sampleLeap,
  sampleTrack,
  type ArrivalSample,
  type FlightSample,
  type LeapSample,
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
check(
  BEAT_MS.flight - BEAT_MS.ignite === LEAP_SPAN_MS,
  'the leap beat lasts exactly as long as the authored leap tracks',
)
check(
  BEAT_MS.gather - BEAT_MS.flight === FLIGHT_DURATION_MS,
  'the bird-play beat lasts exactly as long as the flight sampler assumes',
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
timeline.time(0.85)
check(
  state.revealF === 1 && state.reveal3 === 1 && state.revealI === 1 && state.rule > 0.9,
  'by 850 ms every letter is revealed and the baseline rule is drawn',
)
check(
  state.flightF === 0 && state.stage === 0 && state.igniteF === 0,
  'paper stage stays untouched through arrival',
)
timeline.time(1.2)
check(
  state.igniteF > state.ignite3 && state.ignite3 > state.igniteI && state.igniteI > 0,
  'leaps keep the f → 3 → i stagger',
)
check(state.stage === 0 && state.convergeF === 0, 'leaps stay on paper')
timeline.time(1.49)
check(
  state.flightF === 0 && state.flight3 === 0 && state.flightI === 0,
  'the flight starts exactly on its beat',
)
timeline.time(1.7)
check(
  state.flightF > 0.05 && state.flightF < 0.2 && state.stage === 0,
  'the flight is under way on paper at 1.7 s',
)
check(state.rule < 1, 'the baseline rule leaves as the letters take off')
timeline.time(3.34)
check(
  state.flightF > 0.98 && state.flight3 > 0.98 && state.flightI > 0.98,
  'all three flight loops finish just before the merge beat',
)
check(state.stage === 0 && state.convergeF === 0, 'the flight ends on warm paper')
timeline.time(3.45)
check(
  state.rule === 0 && state.stage > 0.1 && state.stage < 0.5,
  'the paper starts dimming as the merge begins',
)
check(
  state.convergeF > 0.03 && state.convergeF < 0.9,
  'the letters are already accelerating inward at 3.45 s',
)
check(state.morphF === 0 && state.dimF === 1, 'letters stay solid until the last 80 ms')
timeline.time(3.595)
check(
  state.morphF > 0.75 && state.dimF < 0.2 && state.dim3 < 0.25 && state.dimI < 0.3,
  'bodies dissolve into light just before impact',
)
timeline.time(BEAT_MS.impact / 1000)
check(state.dimF === 0 && state.dim3 === 0 && state.dimI === 0, 'no body survives into the impact')
timeline.time(3.64)
check(state.core > 0.6 && state.flash > 0.3 && state.portal === 0, 'impact starts with the core and no aperture yet')
timeline.time(4.35)
check(state.portal > 0.3 && state.portal < 0.95, 'aperture is mid-open at 4.35 s')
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

// Stage frame and realistic homes for the motion samplers.
const frame: ViewFrame = { halfWidth: 2.2, halfHeight: 1.4, stage: 1.2, origin: new Vector3(0, 0, 0) }
const homes: Record<GlyphKey, Vector3> = {
  f: new Vector3(-0.2 * frame.stage, 0, 0.03),
  '3': new Vector3(0.025 * frame.stage, -0.005 * frame.stage, -0.04),
  i: new Vector3(0.227 * frame.stage, 0.005 * frame.stage, 0.08),
}
const trackSample = { position: new Vector3(), tangent: new Vector3(), speed: 0, accel: 0 }

// Leaps: two overlapping hops per letter, fanning out and landing home together.
const leap: LeapSample = {
  position: new Vector3(),
  tangent: new Vector3(),
  phase: 0,
  arc: 0,
  takeoff: 0,
  land: 0,
  active: false,
}
const leapStartOf: Record<GlyphKey, number> = { f: -1, '3': -1, i: -1 }
for (const key of GLYPH_KEYS) {
  const home = homes[key]
  const hops = LEAP_HOPS[key]
  check(hops.length === 2, `${key} has two leaps`)
  const last = hops[hops.length - 1]
  check(last.dx === 0 && last.dz === 0, `${key} lands its last leap exactly home`)
  check(last.end === LEAP_SPAN_MS, `${key} lands home on the flight beat`)
  check(
    hops.every((hop, index) => hop.start < hop.end && (index === 0 || hop.start > hops[index - 1].end)),
    `${key} leaps are ordered and never overlap`,
  )
  leapStartOf[key] = hops[0].start

  sampleLeap(key, 0, home, frame, leap)
  check(leap.position.distanceTo(home) < 1e-6, `${key} starts its leaps at home`)
  sampleLeap(key, LEAP_SPAN_MS, home, frame, leap)
  check(
    leap.position.distanceTo(home) < 1e-6 && !leap.active && leap.arc === 0,
    `${key} rests at home at the end of the leaps`,
  )

  const first = hops[0]
  sampleLeap(key, first.end, home, frame, leap)
  const landX = home.x + first.dx * frame.stage
  const landZ = home.z + first.dz * frame.stage
  check(
    Math.abs(leap.position.x - landX) < 1e-6 &&
      Math.abs(leap.position.y - home.y) < 1e-6 &&
      Math.abs(leap.position.z - landZ) < 1e-6,
    `${key} first leap lands back on the paper at its offset`,
  )

  let peak = 0
  let maxStep = 0
  const previous = home.clone()
  for (let t = 0; t <= LEAP_SPAN_MS; t += 2) {
    sampleLeap(key, t, home, frame, leap)
    peak = Math.max(peak, leap.position.y - home.y)
    if (t > 0) maxStep = Math.max(maxStep, leap.position.distanceTo(previous))
    previous.copy(leap.position)
  }
  check(peak > 0.15 * frame.stage, `${key} leaves the paper in a high arc`)
  check(maxStep < 0.06 * frame.stage, `${key} leaps are continuous, with no positional jump`)

  // Leaps hand over to the flight at zero velocity: the take-off is smooth.
  sampleLeap(key, LEAP_SPAN_MS - 1, home, frame, leap)
  const before = leap.position.clone()
  sampleLeap(key, LEAP_SPAN_MS, home, frame, leap)
  check(
    leap.position.distanceTo(before) < 0.03 * frame.stage,
    `${key} settles gently into the flight hand-over`,
  )
}
check(
  leapStartOf.f < leapStartOf['3'] && leapStartOf['3'] < leapStartOf.i,
  'leaps start in the f → 3 → i ripple order',
)

// Bird play: home → hover loop → convergence, with real 3D separation.
const flightSample: FlightSample = {
  position: new Vector3(),
  velocity: new Vector3(),
  acceleration: new Vector3(),
  speed: 0,
  energy: 0,
  u: 0,
}
const endPoint = new Vector3()
const flightSamples: Record<GlyphKey, FlightSample>[] = []
const FLIGHT_STEPS = 180
for (const key of GLYPH_KEYS) {
  const home = homes[key]
  sampleFlight(key, 0, home, frame, flightSample)
  check(
    flightSample.position.distanceTo(home) < 1e-6,
    `${key} starts the flight from its home`,
  )
  check(flightSample.speed < 0.05, `${key} takes off with zero speed`)
  sampleFlight(key, 1, home, frame, flightSample)
  check(flightSample.speed < 0.05, `${key} hovers at zero speed at the end of the flight`)
  check(flightSample.u === 1, `${key} finishes its flight exactly on the merge beat`)
  flightEnd(key, home, frame, endPoint)
  check(
    endPoint.distanceTo(flightSample.position) < 1e-5,
    `${key} flightEnd() matches the final sampled position`,
  )

  const curve = buildConvergenceCurve(endPoint.clone(), frame, key)
  const table = buildPathTable(curve, 24)
  sampleTrack(table, 0, trackSample)
  check(
    trackSample.position.distanceTo(endPoint) < 1e-4,
    `${key} convergence starts where the flight ends`,
  )
  sampleTrack(table, 1, trackSample)
  check(
    trackSample.position.distanceTo(frame.origin) < 1e-4,
    `${key} convergence ends at the collision origin`,
  )
}

for (let step = 0; step <= FLIGHT_STEPS; step += 1) {
  const u = step / FLIGHT_STEPS
  const row = {} as Record<GlyphKey, FlightSample>
  for (const key of GLYPH_KEYS) {
    const sample: FlightSample = {
      position: new Vector3(),
      velocity: new Vector3(),
      acceleration: new Vector3(),
      speed: 0,
      energy: 0,
      u: 0,
    }
    sampleFlight(key, u, homes[key], frame, sample)
    row[key] = sample
  }
  flightSamples.push(row)
}

let minPair2D = Infinity
let minPair3D = Infinity
let minX = Infinity
let maxX = -Infinity
let minY = Infinity
let maxY = -Infinity
let minZ = Infinity
let maxZ = -Infinity
let speedSum = 0
let speedCount = 0
let peakSpeed = 0
for (let step = 0; step <= FLIGHT_STEPS; step += 1) {
  const u = step / FLIGHT_STEPS
  const row = flightSamples[step]
  for (const key of GLYPH_KEYS) {
    const s = row[key]
    const rel = s.position.clone().sub(frame.origin)
    if (u >= 0.2 && u <= 0.96) {
      minX = Math.min(minX, rel.x)
      maxX = Math.max(maxX, rel.x)
      minY = Math.min(minY, rel.y)
      maxY = Math.max(maxY, rel.y)
      minZ = Math.min(minZ, rel.z)
      maxZ = Math.max(maxZ, rel.z)
    }
    if (u > 0.05 && u < 0.95) {
      speedSum += s.speed
      speedCount += 1
      peakSpeed = Math.max(peakSpeed, s.speed)
    }
    check(
      s.energy >= 0 && s.energy <= 1.3,
      `${key} flight energy stays in range at step ${step}`,
    )
  }
  if (u >= 0.22) {
    for (let a = 0; a < GLYPH_KEYS.length; a += 1) {
      for (let b = a + 1; b < GLYPH_KEYS.length; b += 1) {
        const A = row[GLYPH_KEYS[a]].position
        const B = row[GLYPH_KEYS[b]].position
        minPair2D = Math.min(minPair2D, Math.hypot(A.x - B.x, A.y - B.y))
        minPair3D = Math.min(
          minPair3D,
          Math.hypot(A.x - B.x, A.y - B.y, A.z - B.z),
        )
      }
    }
  }
}
check(
  minPair2D > 0.26 * frame.stage && minPair3D > 0.36 * frame.stage,
  `flight glyphs keep clear of each other (2D ${minPair2D.toFixed(3)}, 3D ${minPair3D.toFixed(3)})`,
)
check(
  minX > -0.85 * frame.stage &&
    maxX < 0.85 * frame.stage &&
    minY > -0.1 * frame.stage &&
    maxY < 0.62 * frame.stage &&
    minZ > -0.45 * frame.stage &&
    maxZ < 0.45 * frame.stage,
  `flight loop stays inside the stage (x ${(minX / frame.stage).toFixed(2)}..${(maxX / frame.stage).toFixed(2)}, y ${(minY / frame.stage).toFixed(2)}..${(maxY / frame.stage).toFixed(2)})`,
)
const averageFlightSpeed = speedCount > 0 ? speedSum / speedCount : 0
check(
  maxX - minX > 1.2 * frame.stage && maxY - minY > 0.4 * frame.stage,
  'the flight actually travels around the centre in a wide 3D loop',
)
check(
  peakSpeed > averageFlightSpeed * 2.2,
  `the bird play has darting speed bursts and slow glides (peak ${(peakSpeed / frame.stage).toFixed(1)} vs mean ${(averageFlightSpeed / frame.stage).toFixed(1)} stage/s)`,
)
check(
  peakSpeed < 26 * frame.stage,
  `flight speed stays below the sanity cap (peak ${(peakSpeed / frame.stage).toFixed(1)} stage/s)`,
)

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
