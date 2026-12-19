/**
 * K3 — „Der Glutlaut“ entrance: canonical clock.
 *
 * Every visual, the debug inspector and the tests read these numbers. The
 * scene owns a single GSAP timeline (drawn manually from one RAF clock), and
 * the transition to the live application runs on its own short GSAP timeline
 * only after the scene has settled AND the real home screen is ready.
 */

/** Session flag written once the entrance has handed over to the app. */
export const INTRO_SESSION_KEY = 'f3i:intro:v2'

/** Beats of the signature scene, in milliseconds from the first frame. */
export const BEAT_MS = {
  seed: 0,
  sun: 120,
  three: 360,
  k: 780,
  beast: 1180,
  life: 1760,
  sign: 2140,
  settled: 2560,
} as const

/** The scene has settled; the lockup is complete and readable. */
export const SETTLE_MS = BEAT_MS.settled

/** The sun opens onto the live home screen and the mark flies to the masthead. */
export const TRANSITION_MS = 700

/** Nominal end-to-end duration when the application is ready on time. */
export const INTRO_DURATION_MS = SETTLE_MS + TRANSITION_MS

/** How fast a skipped scene catches up to its settled frame before exiting. */
export const SKIP_CATCHUP_MS = 180

/** When the quiet skip control becomes available. */
export const SKIP_DELAY_MS = 700

/** If the application readiness probe never resolves, release the overlay. */
export const READY_TIMEOUT_MS = 9000

/** Reduced-motion static card: minimum dwell before the direct handoff. */
export const REDUCED_HOLD_MS = 850

export type ScenePhase =
  | 'seed'
  | 'kindle'
  | 'three'
  | 'letter-k'
  | 'glutlaeufer'
  | 'flame-life'
  | 'signature'
  | 'settled'

export const INTRO_BEATS = [
  { id: 'seed', label: 'Seed', time: BEAT_MS.seed },
  { id: 'sun', label: 'Sun', time: BEAT_MS.sun },
  { id: 'three', label: 'Three', time: BEAT_MS.three },
  { id: 'k', label: 'Letter K', time: BEAT_MS.k },
  { id: 'beast', label: 'Glutläufer', time: BEAT_MS.beast },
  { id: 'life', label: 'Flame life', time: BEAT_MS.life },
  { id: 'sign', label: 'Signature', time: BEAT_MS.sign },
  { id: 'settled', label: 'Settled', time: BEAT_MS.settled },
] as const

/** Fourteen deterministic frames for visual inspection. */
export const INSPECTION_POINTS = [
  0, 120, 260, 360, 560, 780, 980, 1180, 1380, 1600, 1820, 2080, 2320, 2560,
] as const

export function scenePhaseAt(ms: number): ScenePhase {
  if (ms < BEAT_MS.sun) return 'seed'
  if (ms < BEAT_MS.three) return 'kindle'
  if (ms < BEAT_MS.k) return 'three'
  if (ms < BEAT_MS.beast) return 'letter-k'
  if (ms < BEAT_MS.life) return 'glutlaeufer'
  if (ms < BEAT_MS.sign) return 'flame-life'
  if (ms < BEAT_MS.settled) return 'signature'
  return 'settled'
}

/** The slider / seek domain of the scene timeline (transition excluded). */
export const SCENE_DURATION_MS = SETTLE_MS
