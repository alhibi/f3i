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
import { PerspectiveCamera, Vector3 } from 'three'
import {
  BEAT_MS,
  INSPECTION_POINTS,
  INTRO_DURATION_MS,
  PORTAL_DELAY_MS,
  createIntroState,
  createIntroTimeline,
  phaseAt,
} from '../src/features/startup/StartupTimeline'
import {
  ARRIVAL_DROP,
  ARRIVAL_DURATION_MS,
  ARRIVAL_MS,
  FLIGHT_DURATION_MS,
  HOME_DEPTH,
  LEAP_HOPS,
  LEAP_SPAN_MS,
  arrivalLift,
  buildConvergenceCurve,
  buildPathTable,
  flightAttitude,
  flightEnd,
  mergeAttitude,
  sampleArrival,
  sampleFlight,
  sampleLeap,
  sampleTrack,
  type ArrivalSample,
  type FlightSample,
  type LeapSample,
  type ViewFrame,
} from '../src/features/startup/choreography'
import {
  ATTITUDE,
  CAMERA_BASE_DISTANCE,
  CAMERA_KEYS,
  CAMERA_RULES,
  CAMERA_SHOTS,
  cameraTrackingWeight,
  sampleCamera,
  type Attitude,
  type CameraSample,
} from '../src/features/startup/direction'
import {
  HANDOFF,
  createHandoffSample,
  fallbackAnchors,
  portalCoverRadius,
  sampleHandoff,
  uvFromViewport,
  type PixelRect,
} from '../src/features/startup/handoff'
import { screenSettleOffset } from '../src/features/startup/domAnchors'
import {
  MARK_METRICS,
  buildGlyphAssets,
  buildTonAsset,
  type GlyphKey,
} from '../src/features/startup/glyphGeometry'
import { TON_INK, VOICE_INK } from '../src/features/startup/materials/glyphMaterial'
import { MARK_OUTLINE } from '../src/features/startup/glyphOutlines.generated'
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
const GLYPH_KEYS: GlyphKey[] = ['klang', 'kontext', 'kultur']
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
  state.revealKlang === 0 && state.dimKlang === 1 && state.rule === 0 && state.portal === 0 &&
    state.tonReveal === 0 && state.tonMorph === 0 && state.tonDim === 1,
  'intro starts on a clean first-frame state',
)
const timeline = createIntroTimeline(state)
timeline.time(0.85)
check(
  state.revealKlang === 1 && state.revealKontext === 1 && state.revealKultur === 1 && state.rule > 0.9,
  'by 850 ms every voice is revealed, the rule is drawn and the Tone has woken',
)
check(state.tonReveal === 1, 'the Tone wakes with the hairline rule, from 380 to 820 ms')
check(
  state.flightKlang === 0 && state.stage === 0 && state.igniteKlang === 0,
  'paper stage stays untouched through arrival',
)
timeline.time(1.2)
check(
  state.igniteKlang > state.igniteKontext && state.igniteKontext > state.igniteKultur && state.igniteKultur > 0,
  'leaps keep the klang → kontext → kultur stagger',
)
check(state.stage === 0 && state.convergeKlang === 0, 'leaps stay on paper')
timeline.time(1.49)
check(
  state.flightKlang === 0 && state.flightKontext === 0 && state.flightKultur === 0,
  'the flight starts exactly on its beat',
)
timeline.time(1.7)
check(
  state.flightKlang > 0.05 && state.flightKlang < 0.2 && state.stage === 0,
  'the flight is under way on paper at 1.7 s',
)
check(state.rule < 1, 'the hairline rule leaves as the voices take off')
timeline.time(3.34)
check(
  state.flightKlang > 0.98 && state.flightKontext > 0.98 && state.flightKultur > 0.98,
  'all three flight loops finish just before the merge beat',
)
check(state.stage === 0 && state.convergeKlang === 0, 'the flight ends on warm paper')
timeline.time(3.45)
check(
  state.rule === 0 && state.stage > 0.1 && state.stage < 0.5,
  'the paper starts dimming as the merge begins',
)
check(
  state.convergeKlang > 0.03 && state.convergeKlang < 0.9,
  'the voices are already accelerating inward at 3.45 s',
)
check(state.morphKlang === 0 && state.dimKlang === 1, 'voices stay solid until the last 80 ms')
check(state.tonMorph === 0 && state.tonDim === 1, 'the Tone stays solid beside them until the last 80 ms')
timeline.time(3.595)
check(
  state.morphKlang > 0.75 && state.dimKlang < 0.2 && state.dimKontext < 0.25 && state.dimKultur < 0.3,
  'bodies dissolve into light just before impact',
)
check(state.tonMorph > 0.75 && state.tonDim < 0.2, 'the Tone dissolves with the voices')
timeline.time(BEAT_MS.impact / 1000)
check(state.dimKlang === 0 && state.dimKontext === 0 && state.dimKultur === 0, 'no body survives into the impact')
check(state.tonDim === 0, 'the Tone does not survive into the impact either')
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
  state.morphKlang === 1 && state.morphKontext === 1 && state.morphKultur === 1 && state.dimKlang === 0,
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
// The three lobes of the mark resting around the Tone: top-right, left and bottom.
const homes: Record<GlyphKey, Vector3> = {
  klang: new Vector3(0.119 * frame.stage, 0.079 * frame.stage, 0.03),
  kontext: new Vector3(-0.141 * frame.stage, 0.065 * frame.stage, -0.04),
  kultur: new Vector3(0.006 * frame.stage, -0.165 * frame.stage, 0.08),
}
const trackSample = { position: new Vector3(), tangent: new Vector3(), speed: 0, accel: 0 }

// Leaps: two overlapping hops per voice, fanning out and landing home together.
const leap: LeapSample = {
  position: new Vector3(),
  tangent: new Vector3(),
  phase: 0,
  arc: 0,
  takeoff: 0,
  land: 0,
  active: false,
  roll: 0,
  pitch: 0,
  yaw: 0,
}
const leapStartOf: Record<GlyphKey, number> = { klang: -1, kontext: -1, kultur: -1 }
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
  leapStartOf.klang < leapStartOf.kontext && leapStartOf.kontext < leapStartOf.kultur,
  'leaps start in the klang → kontext → kultur ripple order',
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

// ── Direction rules: camera shots, framing and attitude ─────────────────────
const DIR_DEG = Math.PI / 180
const easeSmooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}
const testView = (width: number, height: number, fov: number): ViewFrame => {
  const aspect = width / height
  const halfHeight = Math.tan((fov * DIR_DEG) / 2) * CAMERA_BASE_DISTANCE
  const halfWidth = halfHeight * aspect
  return {
    halfWidth,
    halfHeight,
    stage: Math.min(halfWidth * 0.92, halfHeight * 0.95),
    origin: new Vector3(0, 0, 0),
  }
}
const cameraOut: CameraSample = {
  position: new Vector3(),
  target: new Vector3(),
  roll: 0,
  distance: 0,
  azimuth: 0,
  elevation: 0,
  track: 0,
  shot: 'establish',
}
const noFocus = new Vector3()
const phoneView = testView(390, 844, 34)

// Six shots, one per story beat, with no gaps and no cuts.
check(CAMERA_SHOTS.length === 6, 'the camera has one shot per story beat')
check(
  CAMERA_SHOTS[0].start === 0 &&
    CAMERA_SHOTS[CAMERA_SHOTS.length - 1].end === INTRO_DURATION_MS &&
    CAMERA_SHOTS.every((shot, index) => index === 0 || shot.start === CAMERA_SHOTS[index - 1].end),
  'camera shots cover 0..4800 in order with no gap or overlap',
)
check(
  CAMERA_SHOTS[1].start === BEAT_MS.ignite &&
    CAMERA_SHOTS[2].start === BEAT_MS.flight &&
    CAMERA_SHOTS[3].start === BEAT_MS.gather &&
    CAMERA_SHOTS[4].start === BEAT_MS.impact &&
    CAMERA_SHOTS[5].start === BEAT_MS.aperture,
  'camera shots change on the canonical beats',
)
const firstKey = CAMERA_KEYS[0]
const lastKey = CAMERA_KEYS[CAMERA_KEYS.length - 1]
check(
  firstKey.distance === CAMERA_BASE_DISTANCE &&
    firstKey.azimuth === 0 &&
    firstKey.elevation === 0 &&
    firstKey.targetX === 0 &&
    firstKey.targetY === 0 &&
    lastKey.distance === CAMERA_BASE_DISTANCE &&
    lastKey.azimuth === 0 &&
    lastKey.elevation === 0 &&
    lastKey.targetX === 0 &&
    lastKey.targetY === 0,
  'the camera track starts and ends on the neutral pose',
)
for (const t of [0, BEAT_MS.end - 40, BEAT_MS.end]) {
  sampleCamera(t, phoneView, noFocus, cameraOut)
  check(
    Math.abs(cameraOut.position.x) < 1e-3 &&
      Math.abs(cameraOut.position.y) < 1e-3 &&
      Math.abs(cameraOut.position.z - CAMERA_BASE_DISTANCE) < 1e-3 &&
      cameraOut.target.length() < 1e-6 &&
      Math.abs(cameraOut.roll) < 1e-6,
    `camera sits on its neutral pose at ${t} ms`,
  )
}

// No cuts: position, target and roll are continuous at 4 ms steps.
let camMaxStep = 0
let camMaxTargetStep = 0
let camMaxRollStep = 0
let camMaxRoll = 0
const prevCamPos = new Vector3()
const prevCamTarget = new Vector3()
let prevCamRoll = 0
for (let t = 0; t <= INTRO_DURATION_MS; t += 4) {
  sampleCamera(t, phoneView, noFocus, cameraOut)
  if (t > 0) {
    camMaxStep = Math.max(camMaxStep, cameraOut.position.distanceTo(prevCamPos))
    camMaxTargetStep = Math.max(camMaxTargetStep, cameraOut.target.distanceTo(prevCamTarget))
    camMaxRollStep = Math.max(camMaxRollStep, Math.abs(cameraOut.roll - prevCamRoll))
  }
  camMaxRoll = Math.max(camMaxRoll, Math.abs(cameraOut.roll))
  prevCamPos.copy(cameraOut.position)
  prevCamTarget.copy(cameraOut.target)
  prevCamRoll = cameraOut.roll
}
check(
  camMaxStep < 0.075,
  `camera never jumps (max ${camMaxStep.toFixed(4)} world units per 4 ms)`,
)
check(
  camMaxTargetStep < 0.01,
  `camera target never jumps (max ${camMaxTargetStep.toFixed(4)} per 4 ms)`,
)
check(
  camMaxRollStep < 0.006 && camMaxRoll < 0.05,
  `camera roll is banked and clamped (max ${(camMaxRoll / DIR_DEG).toFixed(2)}°, step ${camMaxRollStep.toFixed(4)})`,
)

// Shot rules: the play shot orbits and tracks; the strike pushes in; the hit
// recoils once; the camera is settled before the aperture opens.
sampleCamera(BEAT_MS.flight, phoneView, noFocus, cameraOut)
const azAtTakeOff = cameraOut.azimuth
const distAtTakeOff = cameraOut.distance
sampleCamera(BEAT_MS.gather, phoneView, noFocus, cameraOut)
check(
  cameraOut.azimuth - azAtTakeOff > 6 && cameraOut.distance > distAtTakeOff,
  `the play shot pulls back and orbits right (${azAtTakeOff}° → ${cameraOut.azimuth}°, ${distAtTakeOff.toFixed(2)} → ${cameraOut.distance.toFixed(2)})`,
)
check(
  cameraTrackingWeight(BEAT_MS.ignite) === 0 &&
    Math.abs(cameraTrackingWeight(2400) - CAMERA_RULES.playFollow) < 1e-9 &&
    cameraTrackingWeight(BEAT_MS.impact) === 0,
  'operator tracking is off on paper, capped in play and released for the merge',
)
sampleCamera(BEAT_MS.impact, phoneView, noFocus, cameraOut)
const distAtImpact = cameraOut.distance
let recoilPeak = 0
for (let t = BEAT_MS.impact; t <= BEAT_MS.aperture; t += 4) {
  sampleCamera(t, phoneView, noFocus, cameraOut)
  recoilPeak = Math.max(recoilPeak, cameraOut.distance)
}
check(
  distAtImpact < 5.3 && recoilPeak > distAtImpact + 0.15,
  `the strike lands close and the hit recoils once (${distAtImpact.toFixed(2)} → ${recoilPeak.toFixed(2)})`,
)
sampleCamera(BEAT_MS.aperture, phoneView, noFocus, cameraOut)
check(Math.abs(cameraOut.roll) < 0.01, 'the camera has settled before the aperture opens')

// Framing: with the real glyph positions, the operator track and the orbit,
// every voice (including its bounding sphere) stays inside a safe frame.
const directAssets = buildGlyphAssets()
const markWidth = MARK_METRICS.width / MARK_METRICS.unitsPerEm
const markHeight = MARK_METRICS.height / MARK_METRICS.unitsPerEm
const framingState = createIntroState()
const framingTimeline = createIntroTimeline(framingState)
const glyphOut = [new Vector3(), new Vector3(), new Vector3()]
const framingFocus = new Vector3()
const framingArrival: ArrivalSample = {
  airborne: 0,
  drop: 0,
  progress: 0,
  bounce: 0,
  contact: 0,
  rebound: 0,
}
const framingLeap: LeapSample = {
  position: new Vector3(),
  tangent: new Vector3(),
  phase: 0,
  arc: 0,
  takeoff: 0,
  land: 0,
  active: false,
  roll: 0,
  pitch: 0,
  yaw: 0,
}
const framingFlight: FlightSample = {
  position: new Vector3(),
  velocity: new Vector3(),
  acceleration: new Vector3(),
  speed: 0,
  energy: 0,
  u: 0,
}
for (const [width, height, fov] of [
  [390, 844, 34],
  [320, 568, 34],
  [1440, 900, 32],
] as const) {
  const view = testView(width, height, fov)
  const aspect = width / height
  const emWorld = Math.min(
    (0.48 * view.halfWidth) / markWidth,
    (0.34 * view.halfHeight) / markHeight,
  )
  const unit = emWorld / MARK_METRICS.unitsPerEm
  const rigs = directAssets.map((asset) => {
    const home = new Vector3(
      asset.offset.x * unit,
      asset.offset.y * unit,
      HOME_DEPTH[asset.key],
    )
    const end = new Vector3()
    flightEnd(asset.key, home, view, end)
    const convergence = buildPathTable(buildConvergenceCurve(end, view, asset.key), 72)
    const halfD = ((104 + 26) / 2 / MARK_METRICS.unitsPerEm) * emWorld
    return {
      key: asset.key,
      home,
      convergence,
      radius:
        Math.hypot(asset.halfSize.x * unit, asset.halfSize.y * unit, halfD) * 1.08,
    }
  })
  const camera = new PerspectiveCamera(fov, aspect, 0.1, 60)
  let minMargin = Infinity
  let worstMoment = ''
  for (let t = 520; t <= 3580; t += 20) {
    framingTimeline.time(t / 1000)
    rigs.forEach((rig, index) => {
      const key = rig.key
      const side = key === 'klang' ? 0 : key === 'kontext' ? -1 : 1
      if (t < BEAT_MS.flight) {
        sampleArrival(t, key, framingArrival)
        sampleLeap(key, t - BEAT_MS.ignite, rig.home, view, framingLeap)
        const fall = 1 - easeSmooth(framingArrival.drop)
        glyphOut[index].copy(framingLeap.position)
        glyphOut[index].x += side * 0.03 * view.halfWidth * fall
        glyphOut[index].y += arrivalLift(framingArrival) * view.halfHeight
        glyphOut[index].z -= 0.16 * fall
      } else if (t < BEAT_MS.gather) {
        const progress =
          key === 'klang'
            ? framingState.flightKlang
            : key === 'kontext'
              ? framingState.flightKontext
              : framingState.flightKultur
        sampleFlight(key, progress, rig.home, view, framingFlight)
        glyphOut[index].copy(framingFlight.position)
      } else {
        const converge =
          key === 'klang'
            ? framingState.convergeKlang
            : key === 'kontext'
              ? framingState.convergeKontext
              : framingState.convergeKultur
        sampleTrack(rig.convergence, converge, trackSample)
        glyphOut[index].copy(trackSample.position)
      }
    })
    framingFocus.copy(glyphOut[0]).add(glyphOut[1]).add(glyphOut[2]).multiplyScalar(1 / 3)
    sampleCamera(t, view, framingFocus, cameraOut)
    camera.position.copy(cameraOut.position)
    camera.up.set(0, 1, 0)
    camera.lookAt(cameraOut.target)
    camera.rotateZ(cameraOut.roll)
    camera.updateMatrixWorld()
    for (let i = 0; i < rigs.length; i += 1) {
      const distance = camera.position.distanceTo(glyphOut[i])
      const ndc = glyphOut[i].clone().project(camera)
      const radiusNdcY = rigs[i].radius / (distance * Math.tan((fov * DIR_DEG) / 2))
      const radiusNdcX = radiusNdcY / aspect
      const margin = Math.min(
        1 - Math.abs(ndc.x) - radiusNdcX,
        1 - Math.abs(ndc.y) - radiusNdcY,
      )
      if (margin < minMargin) {
        minMargin = margin
        worstMoment = `${t}ms ${rigs[i].key}`
      }
    }
  }
  check(
    minMargin > 0.1,
    `framing keeps every voice inside the safe frame (${width}×${height}: worst ${worstMoment}, margin ${minMargin.toFixed(3)} NDC)`,
  )
}

// Attitude rules.
const directionAttitude: Attitude = { pitch: 0, yaw: 0, roll: 0 }

// Flight: first harmonic of the loop phase, eased to level at both hand-overs.
for (const key of GLYPH_KEYS) {
  flightAttitude(key, 0, directionAttitude)
  check(
    Math.abs(directionAttitude.roll) < 1e-6 &&
      Math.abs(directionAttitude.pitch) < 1e-6 &&
      Math.abs(directionAttitude.yaw) < 1e-6,
    `${key} flight attitude starts level`,
  )
  flightAttitude(key, 1, directionAttitude)
  check(
    Math.abs(directionAttitude.roll) +
      Math.abs(directionAttitude.pitch) +
      Math.abs(directionAttitude.yaw) <
      1e-4,
    `${key} flight attitude levels out for the merge`,
  )
  let rollHi = -Infinity
  let rollLo = Infinity
  let pitchHi = -Infinity
  let pitchLo = Infinity
  let yawHi = -Infinity
  let yawLo = Infinity
  let maxStep = 0
  let prevRoll = 0
  let prevPitch = 0
  let prevYaw = 0
  for (let i = 0; i <= 500; i += 1) {
    flightAttitude(key, i / 500, directionAttitude)
    rollHi = Math.max(rollHi, directionAttitude.roll)
    rollLo = Math.min(rollLo, directionAttitude.roll)
    pitchHi = Math.max(pitchHi, directionAttitude.pitch)
    pitchLo = Math.min(pitchLo, directionAttitude.pitch)
    yawHi = Math.max(yawHi, directionAttitude.yaw)
    yawLo = Math.min(yawLo, directionAttitude.yaw)
    maxStep = Math.max(
      maxStep,
      Math.abs(directionAttitude.roll - prevRoll),
      Math.abs(directionAttitude.pitch - prevPitch),
      Math.abs(directionAttitude.yaw - prevYaw),
    )
    prevRoll = directionAttitude.roll
    prevPitch = directionAttitude.pitch
    prevYaw = directionAttitude.yaw
  }
  check(
    rollHi <= ATTITUDE.flight.bank + 1e-6 &&
      rollLo >= -ATTITUDE.flight.bank - 1e-6 &&
      pitchHi <= ATTITUDE.flight.pitch + 1e-6 &&
      pitchLo >= -ATTITUDE.flight.pitch - 1e-6 &&
      yawHi <= ATTITUDE.flight.yaw + 1e-6 &&
      yawLo >= -ATTITUDE.flight.yaw - 1e-6,
    `${key} flight attitude stays inside its limits`,
  )
  check(
    rollHi > 0.48 &&
      rollLo < -0.48 &&
      pitchHi > 0.15 &&
      pitchLo < -0.15 &&
      yawHi > 0.3 &&
      yawLo < -0.3,
    `${key} flight attitude uses the full bank, nod and turn range on both sides`,
  )
  check(
    maxStep < 0.05,
    `${key} flight attitude moves smoothly (max ${maxStep.toFixed(4)} rad per 0.002 progress)`,
  )
}

// Leaps: anticipation against the jump, nose-up climb, nose-down landing
// settle, banked and yawed with the horizontal travel, and hard limits.
for (const key of GLYPH_KEYS) {
  const home = homes[key]
  const firstHop = LEAP_HOPS[key][0]
  const dirX = Math.sign(firstHop.dx)
  const hopLength = firstHop.end - firstHop.start
  sampleLeap(key, firstHop.start - 4, home, frame, leap)
  const anticipRoll = leap.roll
  const anticipPitch = leap.pitch
  sampleLeap(key, firstHop.start + hopLength * 0.25, home, frame, leap)
  const climbPitch = leap.pitch
  sampleLeap(key, firstHop.start + hopLength * 0.5, home, frame, leap)
  const apexRoll = leap.roll
  check(
    Math.abs(anticipRoll) > 0.03 &&
      Math.abs(apexRoll) > 0.05 &&
      Math.sign(anticipRoll) === dirX &&
      Math.sign(anticipRoll) === -Math.sign(apexRoll),
    `${key} leaps anticipate against the jump, then bank into it`,
  )
  check(
    anticipPitch > 0.04 && climbPitch < -0.05,
    `${key} leaps crouch nose-down, then lift nose-up`,
  )
  let maxRoll = 0
  let maxPitch = 0
  let maxYaw = 0
  let maxStep = 0
  let prevRoll = 0
  let prevPitch = 0
  let prevYaw = 0
  for (let ms = -40; ms <= LEAP_SPAN_MS + 100; ms += 2) {
    sampleLeap(key, ms, home, frame, leap)
    maxRoll = Math.max(maxRoll, Math.abs(leap.roll))
    maxPitch = Math.max(maxPitch, Math.abs(leap.pitch))
    maxYaw = Math.max(maxYaw, Math.abs(leap.yaw))
    maxStep = Math.max(
      maxStep,
      Math.abs(leap.roll - prevRoll),
      Math.abs(leap.pitch - prevPitch),
      Math.abs(leap.yaw - prevYaw),
    )
    prevRoll = leap.roll
    prevPitch = leap.pitch
    prevYaw = leap.yaw
  }
  check(
    maxRoll <= ATTITUDE.leap.bank + 1e-6 &&
      maxPitch <= ATTITUDE.leap.pitch + 1e-6 &&
      maxYaw <= ATTITUDE.leap.yaw + 1e-6,
    `${key} leap attitude stays inside its limits`,
  )
  check(
    maxStep < 0.03,
    `${key} leap attitude moves smoothly (max ${maxStep.toFixed(4)} rad per 2 ms)`,
  )
  for (const hop of LEAP_HOPS[key]) {
    sampleLeap(key, hop.end + 6, home, frame, leap)
    check(
      leap.pitch > 0.05,
      `${key} hop ending at ${hop.end} ms settles nose-down after contact`,
    )
  }
  sampleLeap(key, LEAP_SPAN_MS + 100, home, frame, leap)
  check(
    Math.abs(leap.roll) + Math.abs(leap.pitch) + Math.abs(leap.yaw) < 1e-3,
    `${key} leap attitude has fully settled before the flight hand-over carry ends`,
  )
}

// Merge: each voice folds into its convergence path, level at the hand-over.
for (const key of GLYPH_KEYS) {
  const end = new Vector3()
  flightEnd(key, homes[key], frame, end)
  const table = buildPathTable(buildConvergenceCurve(end, frame, key), 72)
  sampleTrack(table, 0, trackSample)
  mergeAttitude(trackSample.tangent, 0, directionAttitude)
  check(
    Math.abs(directionAttitude.roll) +
      Math.abs(directionAttitude.pitch) +
      Math.abs(directionAttitude.yaw) <
      1e-6,
    `${key} merge attitude starts level`,
  )
  let maxRoll = 0
  let maxPitch = 0
  let maxYaw = 0
  let maxStep = 0
  let prevRoll = 0
  let prevPitch = 0
  let prevYaw = 0
  for (let c = 0; c <= 1.0001; c += 0.01) {
    sampleTrack(table, c, trackSample)
    mergeAttitude(trackSample.tangent, c, directionAttitude)
    maxRoll = Math.max(maxRoll, Math.abs(directionAttitude.roll))
    maxPitch = Math.max(maxPitch, Math.abs(directionAttitude.pitch))
    maxYaw = Math.max(maxYaw, Math.abs(directionAttitude.yaw))
    maxStep = Math.max(
      maxStep,
      Math.abs(directionAttitude.roll - prevRoll),
      Math.abs(directionAttitude.pitch - prevPitch),
      Math.abs(directionAttitude.yaw - prevYaw),
    )
    prevRoll = directionAttitude.roll
    prevPitch = directionAttitude.pitch
    prevYaw = directionAttitude.yaw
  }
  check(
    maxRoll <= ATTITUDE.merge.bank + 1e-6 &&
      maxPitch <= ATTITUDE.merge.pitch + 1e-6 &&
      maxYaw <= ATTITUDE.merge.yaw + 1e-6 &&
      maxStep < 0.01,
    `${key} merge attitude folds in smoothly inside its limits`,
  )
}

// ── Handoff: the aperture opens from the search field and ends on the brand ─
// The home screen's two anchors are measured from the DOM, but every rule is
// pure timeline math; these checks cover phone, tablet and desktop frames.
const handoffViewports = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 760, height: 1024 },
  { width: 1440, height: 900 },
]
const handoffFrameFor = (viewport: { width: number; height: number }): PixelRect => {
  // Desktop fine pointers see the 430px phone frame; touch tablets get the page.
  if (viewport.width >= 1200 && viewport.height >= 700) {
    const width = 430
    const height = Math.min(880, viewport.height - 92)
    return {
      left: (viewport.width - width) / 2,
      top: (viewport.height - height) / 2 - 15,
      width,
      height,
    }
  }
  return { left: 0, top: 0, width: viewport.width, height: viewport.height }
}
const handoffSealEnd = HANDOFF.seal.holdUntil + HANDOFF.seal.collapseMs
const handoffEmberEnd = HANDOFF.ember.fadeStart + HANDOFF.ember.fadeMs
check(
  HANDOFF.origin.start < HANDOFF.apertureVisibleAt &&
    HANDOFF.ember.start < HANDOFF.ember.land &&
    HANDOFF.ember.land <= handoffSealEnd &&
    handoffSealEnd - HANDOFF.ember.land <= 20 &&
    handoffSealEnd < HANDOFF.ember.fadeStart &&
    handoffEmberEnd < INTRO_DURATION_MS &&
    HANDOFF.apertureVisibleAt === BEAT_MS.aperture + PORTAL_DELAY_MS,
  'handoff beats sit inside the aperture beat: origin, seal, ember landing and fade',
)

// DOM pixels → composite UV, and the home screen's entrance offset.
{
  const viewport = { width: 390, height: 844 }
  const centre = uvFromViewport(195, 422, viewport)
  const corner = uvFromViewport(-50, 9999, viewport)
  check(
    Math.abs(centre.x - 0.5) < 1e-9 &&
      Math.abs(centre.y - 0.5) < 1e-9 &&
      corner.x === 0.02 &&
      corner.y === 0.02,
    'DOM pixels convert to composite UV with the origin at the bottom-left and clamp to the frame',
  )

  const scope = globalThis as { getComputedStyle?: unknown }
  const original = scope.getComputedStyle
  const withTransform = (transform: string) => {
    scope.getComputedStyle = () => ({ transform })
  }
  try {
    withTransform('matrix(1, 0, 0, 1, 0, 8)')
    const entering = screenSettleOffset({} as Element)
    withTransform('matrix(1, 0, 0, 1, 0, 0)')
    const rested = screenSettleOffset({} as Element)
    withTransform('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 6, 0, 1)')
    const deep = screenSettleOffset({} as Element)
    withTransform('none')
    const still = screenSettleOffset({} as Element)
    check(
      entering === 8 && rested === 0 && deep === 6 && still === 0 && screenSettleOffset(null) === 0,
      'the home screen entrance offset is read from the computed transform and is zero at rest',
    )
  } finally {
    scope.getComputedStyle = original
  }
}
// The origin is still hidden by the portal when it starts to move, and the
// portal is already open long before the seal collapses.
{
  const probeState = createIntroState()
  const probeTimeline = createIntroTimeline(probeState)
  probeTimeline.time(HANDOFF.origin.start / 1000)
  const portalAtOriginStart = probeState.portal
  probeTimeline.time((HANDOFF.apertureVisibleAt - 1) / 1000)
  const portalBeforeVisible = probeState.portal
  probeTimeline.time((HANDOFF.apertureVisibleAt + 10) / 1000)
  const portalJustVisible = probeState.portal
  probeTimeline.time(HANDOFF.ember.land / 1000)
  const portalAtLanding = probeState.portal
  check(
    portalAtOriginStart === 0 && portalBeforeVisible === 0 && portalJustVisible > 0,
    'the aperture stays invisible until 3920 ms while its origin starts earlier',
  )
  check(
    portalAtLanding > 0.6 && portalAtLanding < 0.98,
    'the page is mostly open when the ember lands',
  )
  probeTimeline.time(HANDOFF.seal.holdUntil / 1000)
  check(probeState.rim > 0.2, 'the aperture rim is still alive while the seal holds')
}

for (const viewport of handoffViewports) {
  const aspect = viewport.width / viewport.height
  const frame = handoffFrameFor(viewport)
  const fallback = fallbackAnchors(frame, viewport)
  const searchPx = fallback.search.x * viewport.width
  const searchPy = (1 - fallback.search.y) * viewport.height
  const brandPx = fallback.brand.x * viewport.width
  const brandPy = (1 - fallback.brand.y) * viewport.height
  check(
    fallback.search.x > 0 &&
      fallback.search.x < 1 &&
      fallback.search.y > fallback.frame.y &&
      fallback.brand.y > fallback.search.y &&
      searchPy > brandPy + 20 &&
      fallback.brandRadius > 0,
    `fallback anchors put the search below the masthead and the brand above it (${viewport.width}×${viewport.height})`,
  )

  // Use the fallback anchors plus realistic ink radii for the pure sampler.
  const anchors = fallback
  const sample = createHandoffSample()
  const heightUnits = (a: { x: number; y: number }, b: { x: number; y: number }) =>
    Math.hypot((b.x - a.x) * aspect, b.y - a.y)

  sampleHandoff(HANDOFF.origin.start - 20, anchors, aspect, sample)
  check(
    Math.abs(sample.apertureX - anchors.frame.x) < 1e-9 &&
      Math.abs(sample.apertureY - anchors.frame.y) < 1e-9,
    `aperture origin waits on the impact point before it travels (${viewport.width}×${viewport.height})`,
  )
  sampleHandoff(HANDOFF.origin.end, anchors, aspect, sample)
  const originSettled = { x: sample.apertureX, y: sample.apertureY }
  check(
    Math.abs(originSettled.x - anchors.search.x) < 1e-9 &&
      Math.abs(originSettled.y - anchors.search.y) < 1e-9,
    `aperture origin rests on the search field before the portal opens (${viewport.width}×${viewport.height})`,
  )
  sampleHandoff((HANDOFF.origin.start + HANDOFF.origin.end) / 2, anchors, aspect, sample)
  check(
    sample.apertureX >= Math.min(anchors.frame.x, anchors.search.x) - 1e-9 &&
      sample.apertureX <= Math.max(anchors.frame.x, anchors.search.x) + 1e-9 &&
      sample.apertureY > anchors.frame.y &&
      sample.apertureY < anchors.search.y,
    `the aperture origin travels between the impact and the search field (${viewport.width}×${viewport.height})`,
  )

  // Cover radius guarantees every viewport corner at the weakest profile.
  const cover = portalCoverRadius(anchors.search, aspect)
  let farthest = 0
  for (const cx of [0, aspect]) {
    for (const cy of [0, 1]) {
      farthest = Math.max(
        farthest,
        Math.hypot(cx - anchors.search.x * aspect, cy - anchors.search.y),
      )
    }
  }
  check(
    cover * HANDOFF.profileFloor >= farthest + 0.04 &&
      Math.abs(sample.cover - cover) < 1e-9,
    `the aperture cover radius clears every corner through the weakest profile (${viewport.width}×${viewport.height})`,
  )

  // Ember endpoints, landing and the tail.
  sampleHandoff(HANDOFF.ember.start, anchors, aspect, sample)
  check(
    Math.abs(sample.emberX - anchors.frame.x) < 1e-9 &&
      Math.abs(sample.emberY - anchors.frame.y) < 1e-9 &&
      Math.abs(sample.emberRadius - HANDOFF.ember.startRadius) < 1e-9,
    `the ember leaves from the impact point at its starting size (${viewport.width}×${viewport.height})`,
  )
  check(sample.emberEnergy === 0 || sample.emberEnergy < 0.02, 'the ember fades in from zero energy')
  sampleHandoff(HANDOFF.ember.land, anchors, aspect, sample)
  const landRadius = Math.min(
    HANDOFF.ember.maxLandRadius,
    Math.max(HANDOFF.ember.minLandRadius, anchors.brandRadius),
  )
  check(
    Math.abs(sample.emberX - anchors.brand.x) < 1e-9 &&
      Math.abs(sample.emberY - anchors.brand.y) < 1e-9 &&
      Math.abs(sample.emberRadius - landRadius) < 1e-6 &&
      sample.emberEnergy > 0.9 &&
      sample.emberSettle === 0,
    `the ember lands exactly on the masthead period at dot size (${viewport.width}×${viewport.height})`,
  )
  sampleHandoff(HANDOFF.ember.fadeStart + HANDOFF.ember.fadeMs, anchors, aspect, sample)
  check(
    sample.emberEnergy === 0 &&
      sample.tailEnergy === 0 &&
      sample.sealRadius === 0 &&
      sample.sealIntensity === 0 &&
      sample.emberSettle === 1,
    `the ember, its tail and the seal are completely gone before the overlay leaves (${viewport.width}×${viewport.height})`,
  )
  sampleHandoff((HANDOFF.ember.start + HANDOFF.ember.land) / 2, anchors, aspect, sample)
  const chordMid = {
    x: ((anchors.frame.x + anchors.brand.x) / 2) * aspect,
    y: (anchors.frame.y + anchors.brand.y) / 2,
  }
  const bow = Math.hypot(sample.emberX * aspect - chordMid.x, sample.emberY - chordMid.y)
  check(
    bow > 0.02 && sample.tailEnergy > 0.1 && sample.emberEnergy > 0.5,
    `the ember bows through the open frame with a live tail (${viewport.width}×${viewport.height})`,
  )
  sampleHandoff(HANDOFF.ember.land + 20, anchors, aspect, sample)
  check(
    Math.abs(sample.tailEnergy) < 0.02,
    `the tail dies before the period is stamped (${viewport.width}×${viewport.height})`,
  )

  // Seal: centred on the brand, holds, then shrinks monotonically to zero.
  sampleHandoff(HANDOFF.apertureVisibleAt + HANDOFF.seal.fadeInMs, anchors, aspect, sample)
  const sealHoldRadius = sample.sealRadius
  const sealedCentre = { x: sample.sealX, y: sample.sealY }
  check(
    Math.abs(sample.sealX - anchors.brand.x) < 1e-9 &&
      Math.abs(sample.sealY - anchors.brand.y) < 1e-9 &&
      Math.abs(sealHoldRadius - HANDOFF.seal.radius) < 1e-9 &&
      sample.sealIntensity > 0.4,
    `the brand seal sits on the period and glows while it holds (${viewport.width}×${viewport.height})`,
  )

  // Continuity sweep across the whole handoff at 4 ms steps.
  let maxOriginStep = 0
  let maxEmberStep = 0
  let maxSealStep = 0
  let previous = createHandoffSample()
  sampleHandoff(3760, anchors, aspect, previous)
  let lastSealRadius = previous.sealRadius
  let emberStrayed = false
  let sealGrew = false
  let sealCentreDrift = 0
  for (let t = 3764; t <= INTRO_DURATION_MS; t += 4) {
    sampleHandoff(t, anchors, aspect, sample)
    maxOriginStep = Math.max(
      maxOriginStep,
      heightUnits(
        { x: previous.apertureX, y: previous.apertureY },
        { x: sample.apertureX, y: sample.apertureY },
      ),
    )
    maxEmberStep = Math.max(
      maxEmberStep,
      heightUnits(
        { x: previous.emberX, y: previous.emberY },
        { x: sample.emberX, y: sample.emberY },
      ),
    )
    maxSealStep = Math.max(maxSealStep, Math.abs(sample.sealRadius - previous.sealRadius))
    if (t > HANDOFF.seal.holdUntil && sample.sealRadius > lastSealRadius + 1e-9) {
      sealGrew = true
    }
    if (Math.abs(sample.sealX - sealedCentre.x) > 1e-9 || Math.abs(sample.sealY - sealedCentre.y) > 1e-9) {
      sealCentreDrift += 1
    }
    lastSealRadius = sample.sealRadius
    if (
      t >= HANDOFF.ember.start &&
      t <= handoffEmberEnd &&
      (sample.emberX < 0 ||
        sample.emberX > 1 ||
        sample.emberY < 0 ||
        sample.emberY > 1 ||
        sample.tailX < 0 ||
        sample.tailX > 1 ||
        sample.tailY < 0 ||
        sample.tailY > 1)
    ) {
      emberStrayed = true
    }
    if (t >= handoffEmberEnd) {
      const still =
        Math.abs(sample.emberX - anchors.brand.x) < 1e-9 &&
        Math.abs(sample.emberY - anchors.brand.y) < 1e-9 &&
        sample.emberEnergy === 0 &&
        sample.sealRadius === 0
      if (!still) emberStrayed = true
    }
    Object.assign(previous, sample)
  }
  check(
    maxOriginStep < 0.03,
    `the aperture origin glides without a jump (${viewport.width}×${viewport.height}: max ${maxOriginStep.toFixed(4)} height units per 4 ms)`,
  )
  check(
    maxEmberStep < 0.012,
    `the ember flies without a jump (${viewport.width}×${viewport.height}: max ${maxEmberStep.toFixed(4)} height units per 4 ms)`,
  )
  check(
    maxSealStep < 0.002 && !sealGrew && sealCentreDrift === 0 && !emberStrayed,
    `the seal holds its centre and only closes; the ember stays on screen and ends on the period (${viewport.width}×${viewport.height})`,
  )
  check(
    HANDOFF.seal.radius > 0.012 &&
      HANDOFF.seal.radius * viewport.height > 9 &&
      HANDOFF.seal.radius * viewport.height < 22,
    `the brand seal is large enough to read but not a blob (${viewport.width}×${viewport.height})`,
  )
}

// The mark's 3D cast: three identical voices chasing clockwise around the
// Tone, the diamond at the centre. Each voice wears its band's ink.
const assets = buildGlyphAssets()
const ton = buildTonAsset()
check(
  assets.map((asset) => asset.key).join(' ') === 'klang kontext kultur' &&
    assets.map((asset) => asset.tone).join(' ') === 'ink red gold',
  'the cast keeps the klang → kontext → kultur order and the ink / red / gold tones',
)
const voiceAngles = assets
  .map((asset) => (Math.atan2(asset.offset.y, asset.offset.x) * 180) / Math.PI)
  .map((angle) => (angle + 360) % 360)
  .sort((a, b) => a - b)
const voiceGaps = voiceAngles.map((angle, index) =>
  index === 0 ? angle + 360 - voiceAngles[voiceAngles.length - 1] : angle - voiceAngles[index - 1],
)
check(
  voiceGaps.every((gap) => gap > 112 && gap < 128) &&
    assets.every((asset) => {
      const radius = Math.hypot(asset.offset.x, asset.offset.y)
      return radius > 200 && radius < 340
    }),
  `the voices sit evenly around the Tone at 120° (gaps ${voiceGaps.map((gap) => gap.toFixed(1)).join('° / ')}°)`,
)
check(
  Math.hypot(ton.offset.x, ton.offset.y) < 1e-6 &&
    ton.halfSize.x > 40 && ton.halfSize.y > 40 &&
    ton.geometry.getAttribute('position').count > 60,
  'the Tone is a small extruded diamond at the mark centre',
)
const lobeContours = MARK_OUTLINE.lobes.map((lobe) => lobe.contours[0])
const lobeArea = (contour: readonly number[]) => {
  const points: Array<[number, number]> = []
  for (let i = 0; i < contour.length; ) {
    const code = contour[i]
    if (code === 0 || code === 1) {
      points.push([contour[i + 1], contour[i + 2]])
      i += 3
    } else {
      i += 1
    }
  }
  let area = 0
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    area += points[j][0] * points[i][1] - points[i][0] * points[j][1]
  }
  return Math.abs(area) / 2
}
const lobeAreas = lobeContours.map(lobeArea)
const lobeVertices = assets.map((asset) => asset.geometry.getAttribute('position').count)
check(
  lobeContours.every((contour) => contour.length === lobeContours[0].length) &&
    lobeAreas.every((area) => Math.abs(area - lobeAreas[0]) < 0.5) &&
    lobeVertices.every((count) => count === lobeVertices[0] && count > 300),
  `the three voices are identical solids (equal areas ${lobeAreas.map((area) => area.toFixed(0)).join(' / ')} units², equal vertex counts)`,
)
check(
  new Set([VOICE_INK.klang, VOICE_INK.kontext, VOICE_INK.kultur, TON_INK]).size === 4,
  'each voice wears its own ink and the Tone wears copper',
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

// The 3D read depends on the fixed studio rig and the copper edge material.
const glyphShader = readFileSync('src/features/startup/shaders/glyph.ts', 'utf8')
check(
  glyphShader.includes('keyDir') &&
    glyphShader.includes('fillDir') &&
    glyphShader.includes('rimDir') &&
    glyphShader.includes('stripA') &&
    glyphShader.includes('copperLit') &&
    !glyphShader.includes('uAccent') &&
    !glyphShader.includes('uDotLift'),
  'the glyph material keeps the view-space three-point studio rig and copper reflections, with no cut-dot accent left',
)

// The handoff lives in the composite: a held-back brand seal, and the ember
// that lands on it as the page opens.
const compositeShader = readFileSync('src/features/startup/shaders/composite.ts', 'utf8')
const sealCutsOpening =
  /float openDistance = min\(signedDistance, mix\(1000\.0, -sealSD, sealActive\)\);/.test(
    compositeShader,
  )
const sealRimMasked =
  /float rimVisible = 1\.0 - sealActive \* smoothstep\(-aa, aa, sealSD\);/.test(compositeShader)
const emberDrawnLast =
  /color = mix\(color, emberColour, emberCoverage\);\s*alpha = max\(alpha, emberCoverage\);/.test(
    compositeShader,
  )
check(
  compositeShader.includes('uniform vec4 uSeal;') &&
    compositeShader.includes('uniform vec4 uEmberDot;') &&
    compositeShader.includes('uniform vec4 uEmberTail;') &&
    compositeShader.includes('uEmberSettle') &&
    compositeShader.includes('float sealSD = uSeal.z * sealProfile - length(sealCentered);') &&
    compositeShader.includes('float emberCoverage = clamp(uEmberDot.w * (core + corona * 0.38) + tail, 0.0, 1.0);') &&
    sealCutsOpening &&
    sealRimMasked &&
    emberDrawnLast,
  'the composite cuts the opening around the brand seal, masks the main rim inside it and draws the ember last',
)

// The cover radius must clear the weakest value the organic aperture profile
// can take: read the real harmonic amplitudes from the shader source.
const profileBlock = /float apertureProfile\([^)]*\) \{([\s\S]*?)return max\(/.exec(compositeShader)
const harmonicAmplitudes = profileBlock
  ? [...profileBlock[1].matchAll(/profile \+= ([0-9.]+) \*/g)].map((match) => Number(match[1]))
  : []
const shaderProfileFloor = 1 - harmonicAmplitudes.reduce((sum, value) => sum + value, 0)
check(
  harmonicAmplitudes.length === 7 &&
    profileBlock !== null &&
    profileBlock[1].includes('float profile = 1.0;') &&
    shaderProfileFloor >= HANDOFF.profileFloor,
  `the aperture cover radius clears the shader's own organic profile floor (${shaderProfileFloor.toFixed(3)} >= ${HANDOFF.profileFloor})`,
)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('core regressions passed: routing, focus keys, speech, scenarios, saved shelf, startup timeline')
