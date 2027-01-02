/**
 * Regression checks for the app shell: URL parsing, focus keys, noun-driven
 * scenario relevance, German voice choice, cross-tab saved shelf sync, and the
 * K3 „Der Glutlaut“ entrance contract (clock, geometry, assets, handoff).
 */
import { focusKeyForRoute, parseHash } from '../src/lib/route'
import { haptic, isCancelError, pickGermanVoice } from '../src/lib/speech'
import { nounScenarios } from '../src/lib/related'
import { NOUNS } from '../src/data/nouns'
import { ENCYCLOPEDIA_SCENARIOS } from '../src/data/encyclopedia'
import type { EncyclopediaScenario } from '../src/lib/encyclopediaTypes'
import { existsSync, readFileSync } from 'node:fs'
import {
  BEAT_MS,
  INSPECTION_POINTS,
  INTRO_BEATS,
  INTRO_DURATION_MS,
  READY_TIMEOUT_MS,
  REDUCED_HOLD_MS,
  SCENE_DURATION_MS,
  SETTLE_MS,
  SKIP_CATCHUP_MS,
  SKIP_DELAY_MS,
  TRANSITION_MS,
  scenePhaseAt,
} from '../src/features/startup/StartupTimeline'
import { K3_COMPACT, K3_PALETTE } from '../src/features/brand/mark.compact.generated'
import { K3_FULL } from '../src/features/brand/mark.full.generated'
import {
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../src/data/polyglot'
import { polyglotKnownCount } from '../src/lib/polyglot'
import {
  dailyDateParts,
  dailyEntry,
  localDateKey,
  previousDateKey,
} from '../src/lib/polyglotDaily'
import {
  applyFlashcard,
  applyMatchBoard,
  applyQuizRound,
  emptyPolyglotProgress,
  FLASHCARD_XP,
  MATCH_XP_BOARD,
  MATCH_XP_PAIR,
  MATCH_XP_PERFECT,
  parsePolyglotProgress,
  polyglotRank,
  QUIZ_LENGTH,
  QUIZ_XP_CORRECT,
  QUIZ_XP_FINISH,
  QUIZ_XP_PERFECT,
} from '../src/lib/polyglotProgress'
import {
  buildQuiz,
  POLYGLOT_QUIZ_KINDS,
} from '../src/lib/polyglotQuiz'
import {
  buildMatchSession,
  MATCH_BOARDS,
  MATCH_MAX_TEXT,
  MATCH_PAIRS,
} from '../src/lib/polyglotMatch'

let problems = 0
const check = (condition: boolean, message: string) => {
  if (!condition) {
    problems += 1
    console.error('✗', message)
  }
}

// ── Routing ────────────────────────────────────────────────────────────────
check(
  parseHash('#/verb/').name === 'verbs',
  'a bare /verb/ link falls back to the verb shelf, not an empty verb detail',
)
check(
  parseHash('#/').name === 'today' &&
    parseHash('').name === 'today' &&
    parseHash('#/verbs').name === 'verbs' &&
    parseHash('#/unknown-route').name === 'today',
  'the root, empty and unknown links open Today, and /verbs opens the verb shelf',
)
check(
  parseHash('#/verb/gehen').name === 'verb' &&
    (parseHash('#/verb/gehen') as { inf: string }).inf === 'gehen',
  '/verb/gehen still resolves',
)
check(
  parseHash('#/polyglot').name === 'polyglot' &&
    parseHash('#/polyglot/').name === 'today',
  '/polyglot opens the five-language tab',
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
check(
  isCancelError('canceled') && isCancelError('interrupted'),
  'deliberate speech cancels must be ignored',
)
check(!isCancelError('not-allowed'), 'real speech errors must stay errors')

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
// nounScenarios returns lightweight cards for the split bundle; the full
// dialogue lives in the scenario detail bundle, so the test joins the two by
// scenario id instead of reading `lines` from the card.
const SCENARIO_TEXT_BY_ID = new Map(
  ENCYCLOPEDIA_SCENARIOS.map((scenario) => [scenario.id, scenarioText(scenario)]),
)
const SCENARIO_LINE_COUNT = new Map(
  ENCYCLOPEDIA_SCENARIOS.map((scenario) => [scenario.id, scenario.lines.length]),
)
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
    !!scenes[0] && (SCENARIO_TEXT_BY_ID.get(scenes[0].id) ?? '').includes(lemma),
    `nounScenarios(${noun.lemma}) must put a dialogue that says the noun first`,
  )
  check(
    scenes.every(
      (scene) =>
        scene.lineCount === SCENARIO_LINE_COUNT.get(scene.id) &&
        scene.title.length > 0 &&
        scene.goal.length > 0,
    ),
    `nounScenarios(${noun.lemma}) cards must carry the real line count and summary`,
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

// ── K3 entrance: „Der Glutlaut“ clock, identity data and handoff contract ──
check(
  INTRO_DURATION_MS === SETTLE_MS + TRANSITION_MS &&
    INTRO_DURATION_MS >= 2500 &&
    INTRO_DURATION_MS <= 3500,
  `the entrance fits the 2.5–3.5 s budget (${INTRO_DURATION_MS} ms)`,
)
check(
  SETTLE_MS === BEAT_MS.settled && SCENE_DURATION_MS === SETTLE_MS,
  'the settled beat, settle time and scene duration are one number',
)
check(
  TRANSITION_MS >= 600 && TRANSITION_MS <= 800,
  `the handoff is a quick, deliberate beat (${TRANSITION_MS} ms)`,
)
check(SKIP_DELAY_MS < SETTLE_MS, 'skip becomes available during the scene, not after it')
check(SKIP_CATCHUP_MS < TRANSITION_MS, 'a skipped scene catches up faster than the handoff itself')
check(
  READY_TIMEOUT_MS > SETTLE_MS && REDUCED_HOLD_MS > 0,
  'readiness waits for the real page, and the reduced-motion card has a calm hold',
)

const orderedBeats = INTRO_BEATS.map((beat) => beat.time)
check(
  orderedBeats.length === 8 &&
    orderedBeats[0] === 0 &&
    orderedBeats[orderedBeats.length - 1] === SETTLE_MS,
  'the eight entrance beats span 0..settled',
)
check(
  orderedBeats.every((beat, index) => index === 0 || beat > orderedBeats[index - 1]),
  'entrance beats are strictly increasing',
)
check(
  BEAT_MS.seed === 0 &&
    BEAT_MS.sun === 120 &&
    BEAT_MS.three === 360 &&
    BEAT_MS.k === 780 &&
    BEAT_MS.beast === 1180 &&
    BEAT_MS.life === 1760 &&
    BEAT_MS.sign === 2140 &&
    BEAT_MS.settled === 2560,
  'the authored beat boundaries match the storyboard',
)
check(
  scenePhaseAt(0) === 'seed' &&
    scenePhaseAt(BEAT_MS.sun) === 'kindle' &&
    scenePhaseAt(BEAT_MS.three) === 'three' &&
    scenePhaseAt(BEAT_MS.k) === 'letter-k' &&
    scenePhaseAt(BEAT_MS.beast) === 'glutlaeufer' &&
    scenePhaseAt(BEAT_MS.life) === 'flame-life' &&
    scenePhaseAt(BEAT_MS.sign) === 'signature' &&
    scenePhaseAt(SETTLE_MS) === 'settled',
  'every scene phase starts exactly on its beat',
)
check(
  INSPECTION_POINTS.length === 14 &&
    INSPECTION_POINTS[0] === 0 &&
    INSPECTION_POINTS[INSPECTION_POINTS.length - 1] === SETTLE_MS &&
    INSPECTION_POINTS.every((point, index) =>
      index === 0 ? true : point > INSPECTION_POINTS[index - 1],
    ),
  'the 14 inspection points cover 0..settled in order',
)

// Geometry: one full signature, one compact emblem, one palette.
check(
  K3_FULL.viewBox === '0 0 1000 640' &&
    K3_FULL.width === 1000 &&
    K3_FULL.height === 640,
  'the full signature keeps its 1000 × 640 artboard',
)
check(
  K3_FULL.sun.cx === 678 &&
    K3_FULL.sun.cy === 318 &&
    K3_FULL.sun.r === 236 &&
    K3_FULL.sun.rings.length === 10 &&
    K3_FULL.sun.ticks.length === 36 &&
    K3_FULL.sun.path.startsWith('M ') &&
    K3_FULL.sun.outer.startsWith('M '),
  'the oxblood sun is a hand-cut disc with ten engraved rings and 36 rays',
)
const pathLengthOk = (d: string, min: number) =>
  d.startsWith('M ') && d.includes('C ') && d.length > min
check(
  pathLengthOk(K3_FULL.k.stem, 120) &&
    pathLengthOk(K3_FULL.k.arm, 80) &&
    pathLengthOk(K3_FULL.k.leg, 80) &&
    K3_FULL.k.forkCut.length > 20 &&
    K3_FULL.k.grainLines.length === 2,
  'the custom K contributes a bracketed stem, two chiselled blades and carved details',
)
check(
  pathLengthOk(K3_FULL.three.body, 300) && K3_FULL.three.engravings.length === 3,
  'the custom 3 is a drawn two-bowl flame form, not typeset text',
)
check(
  pathLengthOk(K3_FULL.head.skull, 200) &&
    pathLengthOk(K3_FULL.head.breath, 80) &&
    K3_FULL.head.cheek.length === 2 &&
    K3_FULL.head.ears.length === 2 &&
    K3_FULL.head.whiskers.length === 2 &&
    K3_FULL.head.eye.length > 30,
  'the Glutläufer head carries breath, horns, cheek strokes, whiskers and an eye',
)
check(
  K3_FULL.beast.body.startsWith('M ') &&
    K3_FULL.beast.body.includes(' L ') &&
    K3_FULL.beast.body.length > 2500 &&
    K3_FULL.beast.maskPath.startsWith('M ') &&
    K3_FULL.beast.maskPath.includes(' L ') &&
    K3_FULL.beast.maskPath.length > 1200 &&
    K3_FULL.beast.maskStrokeWidth >= 120 &&
    K3_FULL.beast.paws.length === 2 &&
    K3_FULL.beast.claws.length === 4 &&
    K3_FULL.beast.markings.length === 4 &&
    K3_FULL.beast.spine.length > 60,
  'the Glutläufer body is a continuous ribbon with paws, claws, spine and markings',
)
check(
  (K3_FULL.beast.maskPath.match(/ L /g) ?? []).length >= 60,
  'the creature reveal path is sampled densely enough to read as a smooth run',
)
check(
  K3_FULL.flames.back.length > 500 &&
    K3_FULL.flames.tall.length > 500 &&
    K3_FULL.flames.front.length > 500 &&
    K3_FULL.flames.frontCurl.length > 200 &&
    K3_FULL.flames.backCurl.length > 200 &&
    K3_FULL.flames.embers.length === 5 &&
    K3_FULL.flames.embers.every((ember) => ember.path.startsWith('M ') && ember.r >= 4),
  'three flame tails, two curls and five rising embers dress the sun edge',
)
check(
  K3_FULL.marks.ruleTop.startsWith('M ') &&
    K3_FULL.marks.ruleBottom.startsWith('M ') &&
    K3_FULL.marks.diamondTop.endsWith('Z') &&
    K3_FULL.marks.crosshair.r === 12,
  'print rules, diamonds and a registration crosshair frame the signature',
)
check(
  K3_COMPACT.viewBox === '0 0 120 120' &&
    K3_COMPACT.size === 120 &&
    K3_COMPACT.plate.width === 120 &&
    K3_COMPACT.plate.rx === 28 &&
    K3_COMPACT.frame.rx === 24 &&
    K3_COMPACT.kTransform.startsWith('translate(') &&
    K3_COMPACT.threeTransform.startsWith('translate(') &&
    K3_COMPACT.crest.startsWith('M ') &&
    K3_COMPACT.k.stem === K3_FULL.k.stem &&
    K3_COMPACT.three === K3_FULL.three.body,
  'the compact emblem reuses the very same K and 3 geometry as the full signature',
)
const compactWidth = K3_COMPACT.glyphBounds.maxX - K3_COMPACT.glyphBounds.minX
const compactHeight = K3_COMPACT.glyphBounds.maxY - K3_COMPACT.glyphBounds.minY
check(
  compactWidth > 95 &&
    compactWidth < 112 &&
    compactHeight > 60 &&
    compactHeight < 80 &&
    K3_COMPACT.glyphBounds.minX > 4 &&
    K3_COMPACT.glyphBounds.maxX < 116,
  `the compact K3 stays large inside its tile but clear of the rounded edge (${compactWidth.toFixed(1)}×${compactHeight.toFixed(1)})`,
)
const paletteValues = Object.values(K3_PALETTE)
check(
  paletteValues.length === 7 &&
    new Set(paletteValues).size === 7 &&
    K3_PALETTE.paper === '#F3EDE2' &&
    K3_PALETTE.oxblood === '#91231A' &&
    K3_PALETTE.ink === '#15100C' &&
    K3_PALETTE.flame === '#EF5F26' &&
    K3_PALETTE.saffron === '#F0AE45',
  'the palette is seven committed inks: paper, cream, ink, oxblood, deep oxblood, flame, saffron',
)

// Reusable vector assets are emitted from the same source.
for (const asset of [
  'public/brand/k3-signature.svg',
  'public/brand/k3-signature-mono.svg',
  'public/brand/k3-emblem.svg',
  'public/brand/k3-emblem-mono.svg',
  'public/brand/k3-icon.svg',
]) {
  check(existsSync(asset) && readFileSync(asset, 'utf8').includes('<svg'), `${asset} exists as vector SVG`)
}
const monoSignature = readFileSync('public/brand/k3-signature-mono.svg', 'utf8')
check(
  monoSignature.includes('sig-mono-gap') &&
    monoSignature.includes('sig-mono-bodycut') &&
    !monoSignature.includes('#EF5F26') &&
    !monoSignature.includes('#91231A'),
  'the monochrome signature uses one ink with carved negative-space gaps',
)
const signatureFile = readFileSync('public/brand/k3-signature.svg', 'utf8')
check(
  signatureFile.includes('viewBox="0 0 1000 640"') &&
    signatureFile.includes(K3_PALETTE.flame) &&
    signatureFile.includes(K3_PALETTE.oxblood) &&
    signatureFile.includes(K3_PALETTE.saffron) &&
    signatureFile.includes(K3_FULL.beast.body.slice(0, 80)),
  'the colour signature vector is generated from the live geometry',
)
for (const icon of [
  'public/icons/icon-512.png',
  'public/icons/icon-192.png',
  'public/icons/icon-maskable-512.png',
  'public/icons/apple-touch-icon.png',
  'public/icons/favicon-32.png',
  'public/icons/favicon.svg',
]) {
  check(existsSync(icon), `${icon} is generated from the compact emblem`)
}

// Architecture + wiring guards for the entrance implementation.
const sceneSource = readFileSync('src/features/startup/SignatureScene.ts', 'utf8')
const experienceSource = readFileSync('src/components/StartupExperience.tsx', 'utf8')
const artSource = readFileSync('src/features/startup/SignatureArt.tsx', 'utf8')
const timelineSource = readFileSync('src/features/startup/StartupTimeline.ts', 'utf8')
const brandMarkSource = readFileSync('src/components/BrandMark.tsx', 'utf8')
const startupCss = readFileSync('src/styles/startup.css', 'utf8')
const homeCss = readFileSync('src/styles/home.css', 'utf8')
const indexHtml = readFileSync('index.html', 'utf8')
const errorBoundary = readFileSync('src/components/ErrorBoundary.tsx', 'utf8')
const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}
check(
  !packageJson.dependencies?.three && !packageJson.devDependencies?.['@types/three'],
  'three.js is gone: the entrance is SVG + Canvas FX + GSAP, with no unused WebGL dependency',
)
check(
  Boolean(packageJson.dependencies?.gsap),
  'GSAP stays the single timeline engine of the entrance',
)
check(
  indexHtml.includes('f3i:intro:v2') &&
    timelineSource.includes("INTRO_SESSION_KEY = 'f3i:intro:v2'") &&
    experienceSource.includes('INTRO_SESSION_KEY') &&
    sceneSource.includes('INTRO_SESSION_KEY') &&
    errorBoundary.includes('f3i:intro:v2') &&
    !indexHtml.includes('f3i:intro:v1') &&
    !experienceSource.includes("'f3i:intro:v2'") &&
    !sceneSource.includes("'f3i:intro:v2'"),
  'the inline bootstrap, React, the scene and the crash boundary share one session key',
)
check(
  brandMarkSource.includes("from '../features/brand/mark.compact.generated'") &&
    !brandMarkSource.includes('mark.full.generated') &&
    sceneSource.includes("from '../brand/mark.full.generated'") &&
    artSource.includes("from '../brand/mark.full.generated'") &&
    !existsSync('src/features/brand/mark.generated.ts'),
  'the eager masthead mark loads only the compact emblem data; the full signature stays in the lazy entrance chunk',
)
check(
  artSource.includes("data-fx=\"reveal-hole\"") &&
    artSource.includes("data-fx=\"beast-mask\"") &&
    artSource.includes("data-fx=\"camera\"") &&
    artSource.includes("data-fx=\"three-nib\"") &&
    artSource.includes("data-fx=\"three-sheen\"") &&
    artSource.includes("data-fx=\"k-sheen-wrap\"") &&
    artSource.includes("data-fx=\"wait-spark\"") &&
    artSource.includes("data-fx=\"rim-main\"") &&
    artSource.includes('id="k3-mask-three"') &&
    artSource.includes('id="k3-sheen-band"') &&
    artSource.includes('id="intro-reveal-mask" maskUnits="userSpaceOnUse" x="-380" y="-150" width="1400" height="920"'),
  'the vector scene exposes camera, feathered ink masks, nib, sheen, beast, waiting and handoff hooks',
)
check(
  artSource.indexOf('data-fx="head"') < artSource.indexOf('data-fx="k"') &&
    artSource.indexOf('data-fx="k"') < artSource.indexOf('data-fx="beast"'),
  'layer order inks the head behind K, K over the 3, and the beast in front',
)
check(
  sceneSource.includes('e.kStemFill') &&
    sceneSource.includes('e.threeFill') &&
    sceneSource.includes('e.headFill') &&
    sceneSource.includes('e.cameraMove') &&
    sceneSource.includes("svgOrigin: '500 320'") &&
    sceneSource.includes('applyFlames') &&
    sceneSource.includes('drawFx') &&
    sceneSource.includes('drawExitFx') &&
    sceneSource.includes('mulberry32') &&
    sceneSource.includes("ease: 'power3.inOut'") &&
    sceneSource.includes('measureSealTarget') &&
    sceneSource.includes('getScreenCTM') &&
    sceneSource.includes('setWaiting(true)') &&
    sceneSource.includes('requestSkip()'),
  'the scene sweeps feathered masks, runs procedural flames and deterministic canvas FX, and flies the seal on handoff',
)
check(
  experienceSource.includes('<canvas className="intro__fx" ref={fxRef}') &&
    experienceSource.includes('canvas,'),
  'the entrance overlay carries the canvas ember layer above the SVG',
)
check(
  sceneSource.includes('SKIP_CATCHUP_MS') &&
    experienceSource.includes('waitForHomeReady') &&
    experienceSource.includes('loadDisplayFonts') &&
    experienceSource.includes('prefers-reduced-motion') &&
    experienceSource.includes('REDUCED_HOLD_MS'),
  'the handoff is gated on real home readiness and fonts, with a measured skip and reduced path',
)
const revealRunBlock =
  startupCss.match(
    /html\.intro-revealing \.screen--today \.masthead,[\s\S]*?animation-play-state: running !important;/,
  )?.[0] ?? ''
check(
  startupCss.includes('mask-image: radial-gradient(') &&
    startupCss.includes('intro-revealing .screen--today .today-sky') &&
    startupCss.includes('@keyframes intro-rise-in') &&
    startupCss.includes('html.intro-seen .screen--today .today-sky') &&
    startupCss.includes('@media (prefers-reduced-motion: reduce)'),
  'the paper curtain opens with a circular mask while Today content enters in sequence',
)
check(
  startupCss.includes(
    'html.intro-active:not(.intro-revealing) #root * {\n  animation-play-state: paused !important;\n}',
  ) &&
    !startupCss.includes('html.intro-active #root *') &&
    startupCss.includes(
      'html.intro-revealing .app-frame * {\n  animation-play-state: paused !important;\n}',
    ) &&
    startupCss.includes(
      'html.intro-revealing .screen--today,\nhtml.intro-seen .screen--today {\n  animation: none !important;',
    ) &&
    revealRunBlock.includes('.today-sky') &&
    revealRunBlock.includes('.today-card-slot') &&
    revealRunBlock.includes('.today-foot') &&
    !startupCss.includes('.screen--today .arc-dial'),
  'the hidden-app pause rule releases every Today reveal target during intro-revealing so the live page animates under the opening circle',
)
check(
  experienceSource.includes('const showWaiting = waiting || (reduced && reducedHoldPassed && !ready)') &&
    experienceSource.includes('role="status"') &&
    experienceSource.includes('reducedHoldPassed') &&
    experienceSource.includes('{!debug && (') &&
    !experienceSource.includes('!reduced && !debug') &&
    sceneSource.includes('reduced: Boolean(this.o.reduced)') &&
    startupCss.includes('.intro--reduced .intro__wait-note') &&
    !startupCss.includes('.intro--reduced .intro-skip'),
  'reduced motion keeps a static wait note and the skip escape hatch, and the scene reports its reduced flag truthfully',
)
check(
  !existsSync('src/features/startup/StartupScene.ts') &&
    !existsSync('src/features/startup/shaders/glyph.ts') &&
    !existsSync('src/features/startup/glyphOutlines.generated.ts'),
  'the previous WebGL scene and its generated 3D outlines are removed, not left unused',
)

// Mastheads: every tab wears the same seal-tile lockup + red dot, never a
// typeset black K3, and the brand line above search is Klang · Kontext · Kultur.
const lexiconTabs = [
  'Today',
  'Home',
  'Adjectives',
  'Adverbs',
  'Artikel',
  'Encyclopedia',
  'Konjunktionen',
  'Nouns',
  'Prepositions',
  'Pronomen',
  'World',
  'Polyglot',
] as const
const tabSources = lexiconTabs.map((name) => ({
  name,
  source: readFileSync(`src/screens/${name}.tsx`, 'utf8'),
}))
const savedSource = readFileSync('src/screens/Saved.tsx', 'utf8')
const todaySource = readFileSync('src/screens/Today.tsx', 'utf8')
check(
  !todaySource.includes('type="search"') &&
    !todaySource.includes('search-field') &&
    !todaySource.includes('SearchIcon') &&
    !readFileSync('src/components/TodaySky.tsx', 'utf8').includes('search-field') &&
    !readFileSync('src/components/CardStudio.tsx', 'utf8').includes('type="search"'),
  'Today has no search section or search field: it is the opening tab, not a lexicon shelf',
)
const brandLockupSource = readFileSync('src/components/BrandLockup.tsx', 'utf8')
check(
  tabSources.every(
    ({ source }) => source.includes('<BrandLockup />') && source.includes('<BrandWords />'),
  ),
  'every lexicon tab shares the seal-tile lockup and the three K-words above search',
)
check(
  tabSources.every(
    ({ source }) =>
      !source.includes('K3<span className="brand-dot">') &&
      !source.includes('<BrandMark className="brand-mark"'),
  ) &&
    savedSource.includes('<BrandLockup as="span" className="saved-brand" />') &&
    savedSource.includes('<BrandMark className="empty-watermark" />') &&
    !savedSource.includes('K3<span className="brand-dot">') &&
    !/empty-watermark[^>]*>\s*K3/.test(savedSource),
  'no tab draws a typeset black K3 beside the seal tile, and the empty Saved shelf shows the faded seal instead of typed K3',
)
check(
  brandLockupSource.includes('<BrandMark className="brand-mark" title="K3" />') &&
    brandLockupSource.includes('Klang') &&
    brandLockupSource.includes('Kontext') &&
    brandLockupSource.includes('Kultur') &&
    brandLockupSource.includes('aria-hidden="true"') &&
    homeCss.includes('.brand p .brand-words') &&
    homeCss.includes('font-weight: 300') &&
    homeCss.includes('.saved-brand .brand-mark'),
  'the shared lockup names K3 accessibly, hides the dot, and sets the three K-words in a soft small Latin line',
)
check(
  todaySource.includes('<BrandLockup />') &&
    !todaySource.includes('<BrandMark') &&
    !readFileSync('src/components/TodaySky.tsx', 'utf8').includes('BrandMark') &&
    !readFileSync('src/components/IdCard.tsx', 'utf8').includes('BrandMark'),
  'Today keeps the seal tile only in its masthead: the sky-card stamp and both personal-card faces draw no BrandMark',
)
// خمس لغات: one Arabic phrase on the right, five stacked language rows on
// the left, an always-shown Arabic-script pronunciation, hairline threads
// that do not thicken when the SVG stretches, a redesigned top card, a colour
// token per language, no toggle, no notes and no search field.
const polyglotSource = readFileSync('src/screens/Polyglot.tsx', 'utf8')
const polyglotCss = readFileSync('src/styles/polyglot.css', 'utf8')
const arcDialSource = readFileSync('src/components/ArcDial.tsx', 'utf8')
check(
  polyglotSource.includes('<BrandLockup />') &&
    polyglotSource.includes('<BrandWords />') &&
    !polyglotSource.includes('type="search"') &&
    polyglotSource.includes('className="poly-hub"') &&
    polyglotSource.includes('className="poly-threads"') &&
    polyglotSource.includes('vectorEffect="non-scaling-stroke"') &&
    polyglotSource.includes('className="poly-langs"') &&
    polyglotSource.includes('poly-lang__say') &&
    polyglotSource.includes('— ${translation.say} — ${lang.arName}') &&
    !polyglotSource.includes('poly-say-toggle') &&
    !polyglotSource.includes('f3i:polyglot:say') &&
    !polyglotSource.includes('poly-hub__tip') &&
    !polyglotSource.includes('poly-hub__kind') &&
    !polyglotCss.includes('poly-say-toggle') &&
    !polyglotCss.includes('poly-hub__tip') &&
    !polyglotCss.includes('poly-hub__glyph') &&
    !polyglotCss.includes('poly-hub__knot') &&
    !polyglotCss.includes('.poly-card::before') &&
    !polyglotCss.includes('poly-thread-halo') &&
    polyglotSource.includes('POLYGLOT_LANGUAGES.map') &&
    polyglotSource.includes('PolyStar') &&
    ['de', 'en', 'fr', 'ru', 'es'].every(
      (id) =>
        polyglotCss.includes(`--poly-${id}:`) &&
        polyglotCss.includes(`.poly-${id} {`),
    ) &&
    polyglotCss.includes('grid-auto-rows') &&
    polyglotCss.includes('non-scaling-stroke') &&
    polyglotCss.includes('prefers-reduced-motion'),
  'the five-language tab sets each Arabic phrase alone at the right, threads it to five colour-coded rows with an always-shown pronunciation, keeps a redesigned single top card, and has no toggle or notes',
)

// خمس لغات — the learning studio: a ten-question quiz built from the shelf
// with four unique options and one correct answer, a day-stable daily phrase,
// and local-only progress (XP, rank, streak, mastered cards, best round).
const studioSource = readFileSync('src/components/PolyglotStudio.tsx', 'utf8')
const studioQuizSource = readFileSync('src/components/PolyglotQuiz.tsx', 'utf8')
const studioFlashSource = readFileSync(
  'src/components/PolyglotFlashcards.tsx',
  'utf8',
)
const studioMatchSource = readFileSync('src/components/PolyglotMatch.tsx', 'utf8')
const studioCss = readFileSync('src/styles/polyglot-studio.css', 'utf8')
const progressSource = readFileSync('src/lib/polyglotProgress.ts', 'utf8')
let quizSeed = 7
const quizRng = () => {
  quizSeed = (quizSeed * 1664525 + 1013904223) % 4294967296
  return quizSeed / 4294967296
}
const quizRound = buildQuiz(
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
  QUIZ_LENGTH,
  quizRng,
)
check(
  quizRound.length === QUIZ_LENGTH &&
    new Set(quizRound.map((question) => question.entry.id)).size ===
      quizRound.length &&
    quizRound.every((question) => {
      const texts = question.options.map((option) => option.text)
      const correct =
        question.kind === 'lang-to-ar'
          ? question.entry.ar
          : question.entry.tr[question.lang.id].text
      return (
        question.options.length === 4 &&
        new Set(texts).size === 4 &&
        question.answer >= 0 &&
        question.options[question.answer]?.text === correct &&
        texts.filter((text) => text === correct).length === 1 &&
        POLYGLOT_QUIZ_KINDS.includes(question.kind)
      )
    }),
  'the quiz round draws ten different phrases, each with four unique options and exactly one correct answer',
)
check(
  new Set(quizRound.map((question) => question.kind)).size ===
    POLYGLOT_QUIZ_KINDS.length &&
    new Set(quizRound.map((question) => question.lang.id)).size ===
      POLYGLOT_LANGUAGES.length,
  'one quiz round covers all three question kinds and all five languages',
)
let matchSeed = 11
const matchRng = () => {
  matchSeed = (matchSeed * 1664525 + 1013904223) % 4294967296
  return matchSeed / 4294967296
}
const matchBoards = buildMatchSession(
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
  MATCH_PAIRS,
  MATCH_BOARDS,
  matchRng,
)
const matchPairs = matchBoards.flatMap((board) => board.prompts)
check(
  matchBoards.length === MATCH_BOARDS &&
    new Set(matchPairs.map((entry) => entry.id)).size ===
      MATCH_PAIRS * MATCH_BOARDS &&
    matchBoards.every((board) => {
      const ids = board.prompts.map((entry) => entry.id)
      const choiceIds = board.choices.map((choice) => choice.entry.id)
      const texts = board.choices.map((choice) => choice.text)
      return (
        board.prompts.length === MATCH_PAIRS &&
        board.choices.length === MATCH_PAIRS &&
        ids.every((id) => choiceIds.includes(id)) &&
        new Set(ids).size === MATCH_PAIRS &&
        new Set(texts).size === MATCH_PAIRS &&
        texts.every((text) => text.length <= MATCH_MAX_TEXT) &&
        board.choices.every(
          (choice) =>
            choice.text === choice.entry.tr[choice.lang.id].text,
        )
      )
    }) &&
    new Set(
      matchBoards.flatMap((board) =>
        board.choices.map((choice) => choice.lang.id),
      ),
    ).size === POLYGLOT_LANGUAGES.length,
  'the matching session builds three boards of four unique pairs, short unique translations, one choice per phrase, and all five languages',
)
const shortMatchBoards = buildMatchSession(
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
  2,
  2,
  matchRng,
  30,
)
const soloMatchBoards = buildMatchSession(
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
  1,
  2,
  matchRng,
)
check(
  shortMatchBoards.length === 2 &&
    shortMatchBoards.every(
      (board) =>
        board.prompts.length === 2 &&
        board.choices.length === 2 &&
        board.choices.every((choice) => choice.text.length <= 30),
    ) &&
    soloMatchBoards.length === 2 &&
    soloMatchBoards.every(
      (board) =>
        board.prompts.length === 1 && board.choices.length === 1,
    ) &&
    buildMatchSession([], POLYGLOT_LANGUAGES).length === 0 &&
    buildMatchSession(POLYGLOT_ENTRIES, []).length === 0,
  'the matching session honours a short text cap, keeps single-pair boards for tiny sessions, and returns nothing for an empty shelf or language list',
)
const dayEntry = dailyEntry(POLYGLOT_ENTRIES, '2026-12-31')
check(
  dayEntry !== null &&
    dayEntry === dailyEntry(POLYGLOT_ENTRIES, '2026-12-31') &&
    POLYGLOT_ENTRIES.includes(dayEntry) &&
    localDateKey(new Date(2026, 11, 31)) === '2026-12-31' &&
    previousDateKey('2026-03-01') === '2026-02-28' &&
    dailyDateParts(new Date(2026, 11, 31)).day === 31 &&
    dailyDateParts(new Date(2026, 11, 31)).month === 'ديسمبر' &&
    new Set(
      Array.from({ length: 20 }, (_, day) =>
        dailyEntry(POLYGLOT_ENTRIES, `2026-12-${String(day + 1).padStart(2, '0')}`)?.id,
      ),
    ).size > 1,
  'the daily phrase is stable for one local day, walks across the shelf, and the date helpers cross months correctly',
)
const baseProgress = emptyPolyglotProgress()
const perfectRound = applyQuizRound(baseProgress, 10, 10, '2026-12-30')
const mixedRound = applyQuizRound(perfectRound.progress, 4, 10, '2026-12-31')
check(
  perfectRound.xpEarned ===
    10 * QUIZ_XP_CORRECT + QUIZ_XP_FINISH + QUIZ_XP_PERFECT &&
    perfectRound.isBest &&
    perfectRound.progress.xp === perfectRound.xpEarned &&
    perfectRound.progress.streak === 1 &&
    mixedRound.xpEarned === 4 * QUIZ_XP_CORRECT + QUIZ_XP_FINISH &&
    !mixedRound.isBest &&
    mixedRound.progress.best === 10 &&
    mixedRound.progress.bestTotal === 10 &&
    mixedRound.progress.streak === 2 &&
    applyQuizRound(mixedRound.progress, 3, 10, '2026-12-31').progress.streak ===
      2 &&
    applyQuizRound(mixedRound.progress, 3, 10, '2027-01-02').progress.streak ===
      1,
  'quiz scoring pays per answer plus finish and perfect bonuses, keeps the best round, and grows the day streak only on consecutive days',
)
const firstCard = applyFlashcard(mixedRound.progress, 'marhaban', true, '2026-12-31')
const sameCard = applyFlashcard(firstCard.progress, 'marhaban', true, '2026-12-31')
const reviewCard = applyFlashcard(sameCard.progress, 'sabah-al-khayr', false, '2026-12-31')
check(
  firstCard.xpEarned === FLASHCARD_XP &&
    firstCard.progress.known.includes('marhaban') &&
    sameCard.xpEarned === 0 &&
    sameCard.progress.known.length === 1 &&
    reviewCard.xpEarned === 0 &&
    !reviewCard.progress.known.includes('sabah-al-khayr'),
  'marking a flashcard known pays once, never pays twice, and a review mark pays nothing',
)
const zeroRound = applyQuizRound(
  emptyPolyglotProgress(),
  0,
  QUIZ_LENGTH,
  '2026-12-31',
)
check(
  !zeroRound.isBest &&
    zeroRound.progress.bestTotal === 0 &&
    zeroRound.progress.xp === QUIZ_XP_FINISH &&
    polyglotKnownCount(['marhaban', 'not-a-real-id']) === 1 &&
    polyglotKnownCount([]) === 0,
  'a zero-score round is never a record, and saved known ids outside the shelf are not counted',
)
const cleanBoard = applyMatchBoard(
  emptyPolyglotProgress(),
  MATCH_PAIRS,
  true,
  '2026-12-31',
)
const messyBoard = applyMatchBoard(
  cleanBoard.progress,
  MATCH_PAIRS,
  false,
  '2026-12-31',
)
const emptyBoard = applyMatchBoard(emptyPolyglotProgress(), 0, true, '2026-12-31')
check(
  cleanBoard.xpEarned ===
    MATCH_PAIRS * MATCH_XP_PAIR + MATCH_XP_BOARD + MATCH_XP_PERFECT &&
    cleanBoard.isClean &&
    cleanBoard.progress.streak === 1 &&
    messyBoard.xpEarned === MATCH_PAIRS * MATCH_XP_PAIR + MATCH_XP_BOARD &&
    !messyBoard.isClean &&
    messyBoard.progress.streak === 1 &&
    messyBoard.progress.xp === cleanBoard.progress.xp + messyBoard.xpEarned &&
    messyBoard.progress.bestTotal === 0 &&
    messyBoard.progress.rounds === 0 &&
    emptyBoard.xpEarned === 0 &&
    !emptyBoard.isClean,
  'a match board pays per pair plus finish and clean bonuses, keeps the streak, and leaves the quiz best and round count untouched',
)
const dirtyProgress = parsePolyglotProgress(
  JSON.stringify({ xp: -5, streak: 'x', known: ['a', 'a', 5], best: 12, bestTotal: 10 }),
)
check(
  polyglotRank(0).title === 'أول خيط' &&
    polyglotRank(0).nextAt === 80 &&
    polyglotRank(400).title === 'سفير الخمس' &&
    polyglotRank(99999).nextAt === null &&
    polyglotRank(99999).pct === 100 &&
    parsePolyglotProgress('{bad').xp === 0 &&
    dirtyProgress.xp === 0 &&
    dirtyProgress.streak === 0 &&
    dirtyProgress.known.length === 1 &&
    dirtyProgress.best >= dirtyProgress.bestTotal,
  'ranks step with XP, and corrupted or hostile saved progress falls back to a clean local sheet',
)
check(
  polyglotSource.includes('<PolyglotStudio') &&
    polyglotSource.includes('openStudio') &&
    polyglotSource.includes("openStudio('match')") &&
    polyglotSource.includes('poly-hero__go') &&
    studioSource.includes('role="tablist"') &&
    studioSource.includes('aria-selected={active}') &&
    studioSource.includes('role="tabpanel"') &&
    studioSource.includes('polyglotRank') &&
    studioQuizSource.includes('buildQuiz') &&
    studioQuizSource.includes('applyQuizRound') &&
    studioFlashSource.includes('applyFlashcard') &&
    studioSource.includes("id: 'match'") &&
    studioSource.includes('<PolyglotMatch') &&
    studioMatchSource.includes('buildMatchSession') &&
    studioMatchSource.includes('applyMatchBoard') &&
    studioMatchSource.includes('poly-match__speak') &&
    studioCss.includes('.poly-match') &&
    progressSource.includes('f3i:polyglot:progress:v1') &&
    studioCss.includes('prefers-reduced-motion') &&
    studioCss.includes('rotateY(180deg)') &&
    !studioSource.includes('fetch(') &&
    !studioQuizSource.includes('fetch(') &&
    !studioFlashSource.includes('fetch(') &&
    !studioMatchSource.includes('fetch(') &&
    !progressSource.includes('fetch('),
  'the studio has four accessible tabs (daily, quiz, flashcards, match), flip-card geometry, a matching board, reduced-motion rules and local-only progress',
)
check(
  arcDialSource.includes("id: 'polyglot', label: 'خمس لغات', path: '/polyglot'") &&
    arcDialSource.indexOf("id: 'polyglot'") <
      arcDialSource.indexOf("id: 'today'") &&
    parseHash('#/polyglot').name === 'polyglot',
  'the new five-language tab sits on the dial right before Today and opens /polyglot',
)
check(
  startupCss.includes('.intro__fx {') &&
    startupCss.includes('mask-image: radial-gradient(') &&
    experienceSource.includes('data-fx="type-item"'),
  'the overlay styles the FX canvas and the masked running-head lines',
)
check(
  experienceSource.includes('transitioning') &&
    experienceSource.includes('onTransitionChange') &&
    experienceSource.includes("' is-transitioning'") &&
    sceneSource.includes('onTransitionChange?.(true)'),
  'the handoff class has a React owner, so a waiting-hold render cannot drop the circular reveal mask',
)

if (problems > 0) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log('core regressions passed: routing, focus keys, speech, scenarios, saved shelf, K3 entrance contract')
