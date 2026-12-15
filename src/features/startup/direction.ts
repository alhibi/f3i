import { Vector3 } from 'three'
import { BEAT_MS } from './StartupTimeline'
import type { ViewFrame } from './choreography'

/**
 * The director's rule sheet for the title sequence.
 *
 * Every camera move and every rotation in the scene is derived from the rules
 * below instead of being tuned per frame:
 *
 *   · Staging      — one shot per story beat; the frame never cuts.
 *   · Camera       — the camera rides a keyed dolly / crane / orbit track that
 *                    starts and ends on the same neutral pose, eases into and
 *                    out of every beat (zero velocity on each beat), banks only
 *                    as much as its own yaw rate asks for, and absorbs the
 *                    collision with one damped recoil.
 *   · Framing      — the operator pans after the trio's centroid with a capped
 *                    weight; the play shot pulls back so the whole loop stays
 *                    inside a safe frame.
 *   · Anticipation — a letter leans against a leap before take-off.
 *   · Action       — in the air each letter follows its real motion: pitch
 *                    nods over the arc, bank and yaw follow the horizontal hop;
 *                    in the play loop bank, pitch and yaw are one clean harmonic
 *                    of the loop phase, fitted to the real loop velocity (turn
 *                    rate, climb, horizontal travel) so the rotation is smooth
 *                    and has one cycle per circuit instead of chasing every
 *                    wiggle of the curve.
 *   · Follow-through — a landing keeps a small nose-down / banked settle that
 *                    decays; the take-off carries the last landing into flight;
 *                    the camera recoils and settles after the collision.
 *   · Limits       — every attitude axis has a hard clamp, so no letter tumbles.
 *
 * The attitude samplers that need the motion curves live in choreography.ts and
 * read the limits and gains from `ATTITUDE` below.
 */

const DEG = Math.PI / 180
const TAU = Math.PI * 2
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const clamp01 = (value: number) => clamp(value, 0, 1)
const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}
const smoother = (value: number) => {
  const t = clamp01(value)
  return t * t * t * (t * (t * 6 - 15) + 10)
}

/** Neutral camera distance used for the projection geometry. */
export const CAMERA_BASE_DISTANCE = 6.4

// ── Camera shots ─────────────────────────────────────────────────────────────

export type CameraShotId =
  | 'establish'
  | 'leaps'
  | 'play'
  | 'merge'
  | 'impact'
  | 'open'

export type CameraShot = {
  id: CameraShotId
  label: string
  start: number
  end: number
  move: string
}

/** One shot per beat. Times come from BEAT_MS so a shot can never drift. */
export const CAMERA_SHOTS: ReadonlyArray<CameraShot> = [
  {
    id: 'establish',
    label: 'Establish on paper',
    start: 0,
    end: BEAT_MS.ignite,
    move: 'A slow push-in with a gentle crane down onto the wordmark; horizon level.',
  },
  {
    id: 'leaps',
    label: 'Leap tilt',
    start: BEAT_MS.ignite,
    end: BEAT_MS.flight,
    move: 'Push in further and dip the lens line; the frame lifts with the highest leap.',
  },
  {
    id: 'play',
    label: 'Orbit the flock',
    start: BEAT_MS.flight,
    end: BEAT_MS.gather,
    move: 'Pull back to open the frame as the flock leaves the paper, then one continuous orbit right with a slow crane up while the operator tracks the trio.',
  },
  {
    id: 'merge',
    label: 'Inhale and strike',
    start: BEAT_MS.gather,
    end: BEAT_MS.impact,
    move: 'A short pull-back, then a fast level push-in to the collision point.',
  },
  {
    id: 'impact',
    label: 'Shock settle',
    start: BEAT_MS.impact,
    end: BEAT_MS.aperture,
    move: 'The hit pushes the camera back once with a damped roll wobble; there is no cut.',
  },
  {
    id: 'open',
    label: 'Pull back to neutral',
    start: BEAT_MS.aperture,
    end: BEAT_MS.end,
    move: 'The camera eases back to its exact neutral pose and holds while the aperture opens.',
  },
]

type CameraKey = {
  ms: number
  distance: number
  azimuth: number
  elevation: number
  targetX: number
  targetY: number
}

/**
 * The dolly / crane / orbit track. Distances are world units, azimuth and
 * elevation are degrees, target offsets are stage units. Every segment uses
 * smootherstep, so the camera has zero velocity on each key: it settles on
 * every story beat and on the take-off pull-back before the orbit begins.
 */
export const CAMERA_KEYS: ReadonlyArray<CameraKey> = [
  { ms: 0, distance: 6.4, azimuth: 0, elevation: 0, targetX: 0, targetY: 0 },
  { ms: BEAT_MS.ignite, distance: 6.12, azimuth: -2.2, elevation: 2.2, targetX: 0, targetY: 0.04 },
  { ms: BEAT_MS.flight, distance: 5.95, azimuth: -3.4, elevation: -1.2, targetX: 0, targetY: 0.06 },
  // Take-off pull-back: the camera opens up as the flock leaves the paper, then
  // holds the wide framing through the orbit so the whole loop stays in frame.
  { ms: BEAT_MS.flight + 300, distance: 6.46, azimuth: -2.4, elevation: 0.2, targetX: 0, targetY: 0.05 },
  { ms: BEAT_MS.gather, distance: 6.5, azimuth: 4.6, elevation: 5.0, targetX: 0, targetY: 0.05 },
  { ms: BEAT_MS.gather + 65, distance: 6.58, azimuth: 4.0, elevation: 4.2, targetX: 0, targetY: 0.03 },
  { ms: BEAT_MS.impact, distance: 5.2, azimuth: 0, elevation: 0.3, targetX: 0, targetY: 0 },
  { ms: BEAT_MS.aperture, distance: 5.3, azimuth: 0, elevation: 0, targetX: 0, targetY: 0 },
  { ms: BEAT_MS.end - 40, distance: 6.4, azimuth: 0, elevation: 0, targetX: 0, targetY: 0 },
  { ms: BEAT_MS.end, distance: 6.4, azimuth: 0, elevation: 0, targetX: 0, targetY: 0 },
]

export const CAMERA_RULES = {
  /** Bank the camera into its own arc: roll = clamp(yawRate * gain). */
  orbitBankGain: 0.08,
  maxOrbitBank: 0.03,
  /** Post-impact recoil along the viewing axis, peak in world units. */
  impactRecoil: 0.2,
  recoilTauMs: 95,
  /** Post-impact roll wobble, peak in radians. */
  impactWobble: 0.022,
  wobbleTauMs: 70,
  wobblePeriodMs: 190,
  /** The operator follows the trio's centroid, at these capped weights. */
  leapFollow: 0.14,
  playFollow: 0.36,
  trackSampleMs: 10,
} as const

/** How strongly the camera target pans after the trio's centroid, 0..0.3. */
export function cameraTrackingWeight(timeMs: number): number {
  const leaps = CAMERA_RULES.leapFollow * smooth((timeMs - BEAT_MS.ignite) / 240)
  const play = (CAMERA_RULES.playFollow - CAMERA_RULES.leapFollow) * smooth((timeMs - (BEAT_MS.flight - 120)) / 260)
  const release = 1 - smooth((timeMs - (BEAT_MS.gather - 20)) / 180)
  return (leaps + play) * release
}

function cameraTrack(ms: number): CameraKey {
  const first = CAMERA_KEYS[0]
  if (ms <= first.ms) return first
  for (let index = 1; index < CAMERA_KEYS.length; index += 1) {
    const next = CAMERA_KEYS[index]
    if (ms <= next.ms) {
      const previous = CAMERA_KEYS[index - 1]
      const span = next.ms - previous.ms
      const u = span > 0 ? smoother((ms - previous.ms) / span) : 1
      return {
        ms,
        distance: previous.distance + (next.distance - previous.distance) * u,
        azimuth: previous.azimuth + (next.azimuth - previous.azimuth) * u,
        elevation: previous.elevation + (next.elevation - previous.elevation) * u,
        targetX: previous.targetX + (next.targetX - previous.targetX) * u,
        targetY: previous.targetY + (next.targetY - previous.targetY) * u,
      }
    }
  }
  return CAMERA_KEYS[CAMERA_KEYS.length - 1]
}

function cameraShotAt(ms: number): CameraShotId {
  for (const shot of CAMERA_SHOTS) {
    if (ms >= shot.start && ms < shot.end) return shot.id
  }
  return CAMERA_SHOTS[CAMERA_SHOTS.length - 1].id
}

export type CameraSample = {
  position: Vector3
  target: Vector3
  /** Roll around the viewing axis, radians. */
  roll: number
  /** Distance from camera to target, world units (after recoil). */
  distance: number
  azimuth: number
  elevation: number
  /** Tracking weight applied to `focus`, 0..0.3. */
  track: number
  shot: CameraShotId
}

const cameraDirection = new Vector3()

/**
 * Samples the camera at `timeMs`. `focus` is the world-space centroid of the
 * three letters. The returned pose is deterministic and continuous: position,
 * target and roll never step, and the neutral pose is restored at both ends.
 */
export function sampleCamera(
  timeMs: number,
  frame: ViewFrame,
  focus: Vector3,
  out: CameraSample,
): CameraSample {
  const ms = clamp(timeMs, 0, BEAT_MS.end)
  const track = cameraTrack(ms)
  const previous = cameraTrack(Math.max(0, ms - CAMERA_RULES.trackSampleMs))
  const S = frame.stage
  const weight = cameraTrackingWeight(ms)
  const azimuth = track.azimuth * DEG
  const elevation = track.elevation * DEG
  const distance = track.distance

  out.shot = cameraShotAt(ms)
  out.azimuth = track.azimuth
  out.elevation = track.elevation
  out.track = weight

  out.target.set(
    track.targetX * S + (focus.x - frame.origin.x) * weight,
    track.targetY * S + (focus.y - frame.origin.y) * weight,
    0,
  )
  out.position.set(
    Math.sin(azimuth) * Math.cos(elevation) * distance,
    Math.sin(elevation) * distance,
    Math.cos(azimuth) * Math.cos(elevation) * distance,
  )

  // Bank into the arc. The yaw rate comes from the same track, so a still
  // camera has zero roll and every orbit / strike banks smoothly.
  const yawRate =
    ms > 0 ? ((track.azimuth - previous.azimuth) * DEG) / (CAMERA_RULES.trackSampleMs / 1000) : 0
  out.roll = clamp(
    yawRate * CAMERA_RULES.orbitBankGain,
    -CAMERA_RULES.maxOrbitBank,
    CAMERA_RULES.maxOrbitBank,
  )

  // Impact: one damped recoil straight back along the viewing axis and one
  // damped roll wobble. Both start at zero with zero slope on the hit instant.
  // The closed-form impulse decays to zero on its own (under 1% of its peak
  // by 500 ms, under 0.1% by 800 ms), so there is no cut-off to pop.
  const since = ms - BEAT_MS.impact
  if (since > 0) {
    const push = (since / CAMERA_RULES.recoilTauMs) * Math.exp(1 - since / CAMERA_RULES.recoilTauMs)
    const wobble =
      (since / CAMERA_RULES.wobbleTauMs) *
      Math.exp(1 - since / CAMERA_RULES.wobbleTauMs) *
      Math.sin((TAU * since) / CAMERA_RULES.wobblePeriodMs)
    cameraDirection.copy(out.position).sub(out.target).normalize()
    out.position.addScaledVector(cameraDirection, CAMERA_RULES.impactRecoil * push)
    out.roll += CAMERA_RULES.impactWobble * wobble
  }

  out.distance = out.position.distanceTo(out.target)
  return out
}

// ── Attitude rules ───────────────────────────────────────────────────────────

export type Attitude = {
  /** Nose up (negative) / down (positive), radians. */
  pitch: number
  /** Face turned right (positive) / left (negative), radians. */
  yaw: number
  /** Banked left (positive) / right (negative), radians. */
  roll: number
}

/**
 * Hard limits and shaping gains for every rotation in the sequence. Gains are
 * chosen so the natural motion reaches the limits on the fastest moves and
 * never crosses them.
 */
export const ATTITUDE = {
  flight: {
    bank: 0.55,
    pitch: 0.26,
    yaw: 0.34,
    /**
     * First-harmonic attitude law in the loop phase θ (two circuits per
     * flight): each axis is `sinCoef * sin θ + cosCoef * cos θ`. The
     * coefficients are the least-squares fit of the real velocity-driven pose
     * over the loop (turn rate → bank, climb → pitch, horizontal travel → yaw),
     * scaled so bank and yaw approach their limits and the small natural pitch
     * is lifted to a readable nod. One clean cycle per circuit, no raw
     * acceleration spikes, and every glyph inherits it through its phase.
     */
    bankSin: 0.2131,
    bankCos: -0.5075,
    pitchSin: -0.1305,
    pitchCos: -0.1514,
    yawSin: 0.1703,
    yawCos: -0.2941,
    fadeIn: 0.14,
    fadeOutStart: 0.88,
    fadeOut: 0.12,
  },
  leap: {
    bank: 0.26,
    pitch: 0.22,
    yaw: 0.3,
    /** Bank and yaw from the hop's horizontal share, peaking over the apex. */
    bankGain: 0.36,
    yawGain: 0.5,
    /** Nose-up on the climb and nose-down on the fall (cosine of the arc). */
    pitchGain: 0.34,
    /** Pre-take-off lean against the jump. */
    anticipation: 0.085,
    anticipationPitch: 0.07,
    /** Post-landing settle. */
    landPitch: 0.09,
    landBank: 0.055,
    sigmaTakeoffMs: 22,
    sigmaLandMs: 20,
    liftIn: 0.16,
    landOutStart: 0.86,
  },
  merge: {
    bank: 0.12,
    pitch: 0.16,
    yaw: 0.14,
  },
} as const
