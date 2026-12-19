import { QuadraticBezierCurve3, Vector3 } from 'three'
import { ATTITUDE, type Attitude } from './direction'
import type { GlyphKey } from './glyphGeometry'

const TAU = Math.PI * 2
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}
const smoother = (value: number) => {
  const t = clamp01(value)
  return t * t * t * (t * (t * 6 - 15) + 10)
}

/** Home orientation, in radians. Just enough tilt to prove the objects are toys. */
export const HOME_ROTATION: Record<GlyphKey, readonly [number, number, number]> = {
  klang: [0.015, -0.075, -0.016],
  kontext: [-0.02, 0.055, 0.02],
  kultur: [0.008, -0.05, 0.012],
}

/** Home depth offsets, in world units, for the initial parallax. */
export const HOME_DEPTH: Record<GlyphKey, number> = {
  klang: 0.03,
  kontext: -0.04,
  kultur: 0.08,
}

/** Per-glyph micro-breathing phase. */
export const BREATH_PHASE: Record<GlyphKey, number> = {
  klang: 0.2,
  kontext: 2.1,
  kultur: 4.3,
}

/**
 * The stage is the shared unit for every choreographed move after arrival:
 * roughly one screen-half of room on narrow viewports and the available
 * height on wide ones. Homes, leaps, the flight loop and the convergence bow
 * are all expressed in stage units, so the composition keeps the same shape
 * on a 320px phone and a 1440px desktop.
 */
export type ViewFrame = {
  halfWidth: number
  halfHeight: number
  /** Stage unit in world units: min(halfWidth * 0.92, halfHeight * 0.95). */
  stage: number
  origin: Vector3
}

// ── Arrival ─────────────────────────────────────────────────────────────────

/** Per-glyph arrival start, in milliseconds from the top of the intro. */
export const ARRIVAL_MS: Record<GlyphKey, number> = {
  klang: 0,
  kontext: 90,
  kultur: 190,
}

export const ARRIVAL_DURATION_MS = 520
/** Fraction of the arrival spent falling; the rest is a small rebound. */
export const ARRIVAL_DROP = 0.56
export const ARRIVAL_SETTLE = 0.84
/** Fall height and rebound height, in half-viewport units. */
export const ARRIVAL_LIFT = 0.24
export const ARRIVAL_REBOUND = 0.045

export type ArrivalSample = {
  /** 1 at the top of the fall, 0 after the first contact. */
  airborne: number
  /** 1 → 0 as the voice falls; 1 on the ground. */
  drop: number
  /** 0..1 progress inside the arrival. */
  progress: number
  /** Small hop after the first contact. */
  bounce: number
  /** Squash impulse at the first contact. */
  contact: number
  /** Squash impulse at the rebound contact. */
  rebound: number
}

/** Analytic arrival curve: a clean fall, one crisp contact, a small rebound. */
export function sampleArrival(timeMs: number, key: GlyphKey, out: ArrivalSample): ArrivalSample {
  const u = clamp01((timeMs - ARRIVAL_MS[key]) / ARRIVAL_DURATION_MS)
  const dropU = clamp01(u / ARRIVAL_DROP)
  const fall = 1 - dropU * dropU
  const airborne = u < ARRIVAL_DROP ? fall : 0
  const reboundU = clamp01((u - ARRIVAL_DROP) / (ARRIVAL_SETTLE - ARRIVAL_DROP))
  const bounce = u > ARRIVAL_DROP && u < ARRIVAL_SETTLE ? Math.sin(Math.PI * reboundU) : 0

  out.drop = u < ARRIVAL_DROP ? dropU : 1
  out.airborne = airborne
  out.bounce = bounce
  out.progress = u
  out.contact = Math.exp(-Math.pow((u - ARRIVAL_DROP) / 0.045, 2))
  out.rebound = Math.exp(-Math.pow((u - ARRIVAL_SETTLE) / 0.04, 2))
  return out
}

/** Lift of an arrival sample, in half-viewport units. */
export function arrivalLift(sample: ArrivalSample): number {
  return ARRIVAL_LIFT * sample.airborne + ARRIVAL_REBOUND * sample.bounce
}

// ── Leaps ───────────────────────────────────────────────────────────────────

/**
 * Two overlapping hops per voice. Every hop lands on the paper (its centre
 * returns to the home height), so each landing has weight and a paper ripple.
 * The first hop of each voice blooms outward from the mark centre — ink to the
 * right, red to the left, gold down-right — the tracks never cross, and every
 * voice ends at its exact home position on the last beat, on every viewport.
 */
export type LeapHop = {
  /** Start and end of the hop, in milliseconds from the ignition beat. */
  start: number
  end: number
  /** Landing offset from home, in stage units. */
  dx: number
  dz: number
  /** Apex height above the landing line, in stage units. */
  lift: number
}

export const LEAP_SPAN_MS = 600

export const LEAP_HOPS: Record<GlyphKey, ReadonlyArray<LeapHop>> = {
  klang: [
    { start: 0, end: 270, dx: 0.2, dz: 0.05, lift: 0.28 },
    { start: 306, end: 600, dx: 0, dz: 0, lift: 0.17 },
  ],
  kontext: [
    { start: 40, end: 300, dx: -0.24, dz: 0.04, lift: 0.34 },
    { start: 338, end: 600, dx: 0, dz: 0, lift: 0.21 },
  ],
  kultur: [
    { start: 80, end: 320, dx: 0.2, dz: -0.05, lift: 0.4 },
    { start: 356, end: 600, dx: 0, dz: 0, lift: 0.27 },
  ],
}

export type LeapSample = {
  position: Vector3
  /** Unit direction of travel while airborne; (0, 0, 1) at rest. */
  tangent: Vector3
  /** 0..1 inside the current hop; 0 at rest. */
  phase: number
  /** Parabolic height at the current point, 0..1. */
  arc: number
  /** Brief impulse around take-off, 0..1. */
  takeoff: number
  /** Brief impulse around the landing, 0..1. */
  land: number
  /** True while a hop is in the air. */
  active: boolean
  /** Attitude for this instant, from the rules in direction.ts. */
  roll: number
  pitch: number
  yaw: number
}

/**
 * Samples the leap track. Horizontal travel is a smooth S-curve, the vertical
 * profile is a true ballistic arc, and a small forward bow in depth keeps each
 * hop from reading as a flat up-and-down. The take-off and landing impulses
 * are smooth gaussians that begin before lift-off and peak at contact, so the
 * squash eases in and out instead of snapping on at a beat boundary.
 */
export function sampleLeap(
  key: GlyphKey,
  localMs: number,
  home: Vector3,
  frame: ViewFrame,
  out: LeapSample,
): LeapSample {
  const hops = LEAP_HOPS[key]
  const S = frame.stage
  const rules = ATTITUDE.leap
  let landingDx = 0
  let landingDz = 0
  let roll = 0
  let pitch = 0
  out.active = false
  out.phase = 0
  out.arc = 0
  out.takeoff = 0
  out.land = 0
  out.tangent.set(0, 0, 1)
  out.roll = 0
  out.pitch = 0
  out.yaw = 0

  for (let index = 0; index < hops.length; index += 1) {
    const hop = hops[index]
    const hopLength = Math.hypot(hop.dx, hop.dz)
    const dirX = hopLength > 1e-6 ? hop.dx / hopLength : 0
    // How much of the hop is horizontal travel: a vertical hop stays level.
    const share = hopLength > 1e-6 ? hopLength / Math.hypot(hopLength, hop.lift) : 0
    const takeoff = Math.exp(-Math.pow((localMs - hop.start) / rules.sigmaTakeoffMs, 2))
    const land = Math.exp(-Math.pow((localMs - hop.end) / rules.sigmaLandMs, 2))
    if (takeoff > out.takeoff) out.takeoff = takeoff
    if (land > out.land) out.land = land
    // Anticipation: lean against the jump before take-off. Follow-through:
    // the settle after each landing keeps a small nose-down, banked pose.
    roll += (dirX * rules.anticipation * takeoff - dirX * rules.landBank * land)
    pitch += rules.anticipationPitch * takeoff + rules.landPitch * land
    if (localMs >= hop.end) {
      landingDx = hop.dx
      landingDz = hop.dz
      continue
    }
    if (localMs < hop.start) break

    const duration = hop.end - hop.start
    const flight = clamp01((localMs - hop.start) / duration)
    const eased = smooth(flight)
    const arc = Math.sin(Math.PI * flight)
    const fromX = home.x + landingDx * S
    const fromZ = home.z + landingDz * S
    const toX = home.x + hop.dx * S
    const toZ = home.z + hop.dz * S
    out.position.set(
      fromX + (toX - fromX) * eased,
      home.y + hop.lift * S * arc,
      fromZ + (toZ - fromZ) * eased + 0.06 * S * arc,
    )

    const seconds = duration / 1000
    const horizontalSlope = 6 * flight * (1 - flight)
    const vx = ((toX - fromX) * horizontalSlope) / seconds
    const vy = (hop.lift * S * Math.PI * Math.cos(Math.PI * flight)) / seconds
    const vz =
      ((toZ - fromZ) * horizontalSlope + 0.06 * S * Math.PI * Math.cos(Math.PI * flight)) / seconds
    const length = Math.hypot(vx, vy, vz)
    if (length > 1e-6) out.tangent.set(vx / length, vy / length, vz / length)
    // Action: bank and yaw follow the hop's horizontal direction, peaking over
    // the apex (sin of the arc); pitch nods over the arc with cos, nose-up on
    // the climb and nose-down on the fall. The rise envelope eases in after
    // lift-off and back to level before contact, where the landing settle
    // takes over, so the hand-over never pops.
    const rise =
      smooth(flight / rules.liftIn) *
      (1 - smooth((flight - rules.landOutStart) / (1 - rules.landOutStart)))
    const bank = clamp(-dirX * share * rules.bankGain, -rules.bank, rules.bank) * arc * rise
    const nod =
      clamp(-Math.cos(Math.PI * flight) * rules.pitchGain, -rules.pitch, rules.pitch) * rise
    roll += bank
    pitch += nod
    out.phase = flight
    out.arc = arc
    out.active = true
    out.roll = clamp(roll, -rules.bank, rules.bank)
    out.pitch = clamp(pitch, -rules.pitch, rules.pitch)
    out.yaw = clamp(dirX * share * rules.yawGain, -rules.yaw, rules.yaw) * arc * rise
    return out
  }

  out.position.set(home.x + landingDx * S, home.y, home.z + landingDz * S)
  out.roll = clamp(roll, -rules.bank, rules.bank)
  out.pitch = clamp(pitch, -rules.pitch, rules.pitch)
  return out
}

// ── Bird play ────────────────────────────────────────────────────────────────

/**
 * The three voices take off into a shared 3D play loop around the Tone, two
 * full circuits in 1.86s. Each voice is a fixed phase ahead on the same loop,
 * with slightly staggered take-off, so they chase, spread on the wide petals,
 * dip through the middle together, pass in front of and behind one another in
 * depth, and slow into a hovering triangle before the merge.
 *
 * The loop is a closed harmonic curve: three incomplete petals in the screen
 * plane plus a slower out-of-plane wave. The tempo function is smootherstep
 * with a small two-cycle ripple, so the birds accelerate into quick darts and
 * glide through the turns instead of moving at a constant carousel speed, and
 * arrive with zero speed at both ends.
 */
export const FLIGHT_DURATION_MS = 1860
/** Normalised start delay per glyph inside the flight window. */
export const FLIGHT_DELAY: Record<GlyphKey, number> = {
  klang: 0,
  kontext: 0.018,
  kultur: 0.036,
}
export const FLIGHT_LAUNCH = 0.16
export const FLIGHT_TURNS = 2
export const FLIGHT_SPEED_REF = 12

const FLIGHT_CURVE = {
  lift: 0.3346,
  ax1: 0.5898,
  px1: 3.218,
  ax2: 0.2479,
  px2: 3.4897,
  ax3: 0.0476,
  px3: 2.151,
  ay2: 0.1995,
  py2: 4.9221,
  ay1: 0.1429,
  py1: 4.9633,
  ay3: 0.0162,
  py3: 0.0976,
  az1: 0.24,
  pz1: 6.0266,
  az2: 0.13,
  pz2: 2.1792,
  az3: 0.05,
  pz3: 2.1004,
} as const

const FLIGHT_PHASE: Record<GlyphKey, number> = {
  klang: 0.34,
  kontext: 0.34 + 2.0613,
  kultur: 0.34 + 4.3424,
}

const FLIGHT_KEY_INDEX: Record<GlyphKey, number> = { klang: 0, kontext: 1, kultur: 2 }

const FLIGHT_TEMPO = { mix: 0.2, cycles: 2, phase: 0.6 } as const
const FLIGHT_FLUTTER = { amplitude: 0.012, cycles: 7 } as const

function flightTempo(u: number): number {
  const g = smoother(u)
  return g + FLIGHT_TEMPO.mix * g * (1 - g) * Math.sin(TAU * FLIGHT_TEMPO.cycles * u + FLIGHT_TEMPO.phase)
}

function flightProgress(key: GlyphKey, progress: number): number {
  const delay = FLIGHT_DELAY[key]
  return clamp01((progress - delay) / (1 - delay))
}

const flightScratchA = new Vector3()
const flightScratchB = new Vector3()

function flightPosition(
  key: GlyphKey,
  progress: number,
  home: Vector3,
  frame: ViewFrame,
  target: Vector3,
): Vector3 {
  const S = frame.stage
  const u = flightProgress(key, progress)
  const phase = FLIGHT_PHASE[key] + TAU * FLIGHT_TURNS * flightTempo(u)
  const c = FLIGHT_CURVE
  const x = c.ax1 * Math.sin(phase + c.px1) + c.ax2 * Math.sin(2 * phase + c.px2) + c.ax3 * Math.sin(3 * phase + c.px3)
  let y = c.lift + c.ay2 * Math.sin(2 * phase + c.py2) + c.ay1 * Math.sin(phase + c.py1) + c.ay3 * Math.sin(3 * phase + c.py3)
  const z = c.az1 * Math.cos(phase + c.pz1) + c.az2 * Math.sin(2 * phase + c.pz2) + c.az3 * Math.sin(3 * phase + c.pz3)
  // A very small wing-beat bob: it fades out at launch and at the hover.
  const window = smoother(Math.min(1, u / 0.12)) * smoother(Math.min(1, (1 - u) / 0.12))
  y += FLIGHT_FLUTTER.amplitude * window * Math.sin(TAU * FLIGHT_FLUTTER.cycles * u + FLIGHT_KEY_INDEX[key] * 1.7)

  // Blend from the home position onto the play loop while it is still slow.
  const w = smoother(u / FLIGHT_LAUNCH)
  target.set(
    home.x + (frame.origin.x + x * S - home.x) * w,
    home.y + (frame.origin.y + y * S - home.y) * w,
    home.z + (frame.origin.z + z * S - home.z) * w,
  )
  return target
}

export type FlightSample = {
  position: Vector3
  /** World-space velocity, per second. */
  velocity: Vector3
  /** World-space acceleration, per second squared. */
  acceleration: Vector3
  /** Speed in world units per second. */
  speed: number
  /** Speed normalised against FLIGHT_SPEED_REF, clamped to 0..1.3. */
  energy: number
  /** Local progress of this glyph inside the flight, 0..1. */
  u: number
}

const FLIGHT_SECONDS = FLIGHT_DURATION_MS / 1000
const FLIGHT_DERIVATIVE_STEP = 0.003

export function sampleFlight(
  key: GlyphKey,
  progress: number,
  home: Vector3,
  frame: ViewFrame,
  out: FlightSample,
): FlightSample {
  const U = clamp01(progress)
  flightPosition(key, U, home, frame, out.position)

  const ua = Math.max(0, U - FLIGHT_DERIVATIVE_STEP)
  const ub = Math.min(1, U + FLIGHT_DERIVATIVE_STEP)
  flightPosition(key, ua, home, frame, flightScratchA)
  flightPosition(key, ub, home, frame, flightScratchB)

  const seconds = (ub - ua) * FLIGHT_SECONDS
  if (seconds > 1e-6) {
    out.velocity.copy(flightScratchB).sub(flightScratchA).multiplyScalar(1 / seconds)
  } else {
    out.velocity.set(0, 0, 0)
  }

  const step = FLIGHT_DERIVATIVE_STEP * FLIGHT_SECONDS
  out.acceleration
    .copy(flightScratchB)
    .add(flightScratchA)
    .addScaledVector(out.position, -2)
    .multiplyScalar(1 / (step * step))

  out.speed = out.velocity.length()
  out.energy = Math.min(1.3, out.speed / (frame.stage * FLIGHT_SPEED_REF))
  out.u = flightProgress(key, U)
  return out
}

/** The point where the flight hands the glyph over to the convergence curve. */
export function flightEnd(key: GlyphKey, home: Vector3, frame: ViewFrame, out: Vector3): Vector3 {
  return flightPosition(key, 1, home, frame, out)
}

// ── Flight attitude ──────────────────────────────────────────────────────────

/**
 * Bird-play attitude: one clean first harmonic of the loop phase θ, where
 * θ advances two full circuits over the flight. The coefficients in
 * `ATTITUDE.flight` are fitted to the real velocity-driven pose (turn rate →
 * bank, climb → pitch, horizontal travel → yaw), so the rotation is tied to
 * the loop's true geometry but has no spikes from its tight bends. Each glyph
 * inherits the same law shifted by its own phase, and the envelope eases every
 * axis to zero at take-off and at the final hover, so the hand-overs to the
 * leaps and to the merge are exact.
 */
export function flightAttitude(key: GlyphKey, progress: number, out: Attitude): Attitude {
  const rules = ATTITUDE.flight
  const u = flightProgress(key, clamp01(progress))
  const phase = FLIGHT_PHASE[key] + TAU * FLIGHT_TURNS * flightTempo(u)
  const sine = Math.sin(phase)
  const cosine = Math.cos(phase)
  const envelope =
    smooth(u / rules.fadeIn) * (1 - smooth((u - rules.fadeOutStart) / rules.fadeOut))
  out.roll = clamp(rules.bankSin * sine + rules.bankCos * cosine, -rules.bank, rules.bank) * envelope
  out.pitch =
    clamp(rules.pitchSin * sine + rules.pitchCos * cosine, -rules.pitch, rules.pitch) * envelope
  out.yaw = clamp(rules.yawSin * sine + rules.yawCos * cosine, -rules.yaw, rules.yaw) * envelope
  return out
}

/**
 * Merge attitude: each voice leans into its convergence path and folds
 * inward, reaching the full pose near the centre. At converge 0 the attitude
 * is exactly zero, matching the end of the hover.
 */
export function mergeAttitude(tangent: Vector3, converge: number, out: Attitude): Attitude {
  const rules = ATTITUDE.merge
  const lean = smooth(converge / 0.6)
  out.yaw = clamp(Math.atan2(tangent.x, 1.6) * 0.18 * lean, -rules.yaw, rules.yaw)
  out.pitch = clamp(Math.atan2(-tangent.y, 1.6) * 0.2 * lean, -rules.pitch, rules.pitch)
  out.roll = clamp(-tangent.x * 0.16 * lean, -rules.bank, rules.bank)
  return out
}

// ── Convergence ─────────────────────────────────────────────────────────────

/**
 * A quadratic swoop from the hover point of the flight into the collision
 * centre, bowed slightly sideways so the three voices fold inward on
 * different arcs. The easing is applied by the timeline (`power2.in`), so the
 * curve itself is sampled by arc progress.
 */
export function buildConvergenceCurve(
  start: Vector3,
  frame: ViewFrame,
  key: GlyphKey,
): QuadraticBezierCurve3 {
  const origin = frame.origin
  const midpoint = start.clone().lerp(origin, 0.54)
  const lateral =
    key === 'klang'
      ? new Vector3(-0.06, -0.1, 0.16)
      : key === 'kontext'
        ? new Vector3(0.1, 0.08, -0.12)
        : new Vector3(0.02, 0.1, 0.12)
  midpoint.addScaledVector(lateral, frame.stage)
  return new QuadraticBezierCurve3(start.clone(), midpoint, origin.clone())
}

/** Dense analytic table so per-frame motion reads velocity without allocating. */
export function buildPathTable(
  curve: {
    getPoint(t: number, target: Vector3): Vector3
    getTangent(t: number, target: Vector3): Vector3
  },
  samples = 160,
): PathTable {
  const count = samples
  const points = new Float32Array(count * 3)
  const tangents = new Float32Array(count * 3)
  const speeds = new Float32Array(count)
  const accels = new Float32Array(count)

  const scratch = new Vector3()
  const tangent = new Vector3()

  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0 : i / (count - 1)
    curve.getPoint(t, scratch)
    curve.getTangent(t, tangent)
    points[i * 3] = scratch.x
    points[i * 3 + 1] = scratch.y
    points[i * 3 + 2] = scratch.z
    tangents[i * 3] = tangent.x
    tangents[i * 3 + 1] = tangent.y
    tangents[i * 3 + 2] = tangent.z
  }

  let maxSpeed = 0
  for (let i = 0; i < count; i += 1) {
    const previous = Math.max(0, i - 1)
    const next = Math.min(count - 1, i + 1)
    const dx = points[next * 3] - points[previous * 3]
    const dy = points[next * 3 + 1] - points[previous * 3 + 1]
    const dz = points[next * 3 + 2] - points[previous * 3 + 2]
    const step = next - previous || 1
    const speed = Math.hypot(dx, dy, dz) / step
    speeds[i] = speed
    maxSpeed = Math.max(maxSpeed, speed)
  }

  for (let i = 0; i < count; i += 1) {
    const previous = Math.max(0, i - 1)
    const next = Math.min(count - 1, i + 1)
    accels[i] = (speeds[next] - speeds[previous]) / (next - previous || 1)
  }

  return { points, tangents, speeds, accels, count, maxSpeed: maxSpeed || 1 }
}

export type PathTable = {
  points: Float32Array
  tangents: Float32Array
  speeds: Float32Array
  accels: Float32Array
  count: number
  maxSpeed: number
}

export type TrackSample = {
  position: Vector3
  tangent: Vector3
  speed: number
  accel: number
}

/**
 * Samples a precomputed table. Writes into `out.position` / `out.tangent` and
 * returns normalized speed and acceleration in 0..1.
 */
export function sampleTrack(table: PathTable, progress: number, out: TrackSample) {
  const clamped = Math.min(Math.max(progress, 0), 1)
  const scaled = clamped * (table.count - 1)
  const index = Math.floor(scaled)
  const next = Math.min(table.count - 1, index + 1)
  const blend = scaled - index

  const ix = index * 3
  const nx = next * 3
  out.position.set(
    table.points[ix] + (table.points[nx] - table.points[ix]) * blend,
    table.points[ix + 1] + (table.points[nx + 1] - table.points[ix + 1]) * blend,
    table.points[ix + 2] + (table.points[nx + 2] - table.points[ix + 2]) * blend,
  )
  out.tangent
    .set(
      table.tangents[ix] + (table.tangents[nx] - table.tangents[ix]) * blend,
      table.tangents[ix + 1] + (table.tangents[nx + 1] - table.tangents[ix + 1]) * blend,
      table.tangents[ix + 2] + (table.tangents[nx + 2] - table.tangents[ix + 2]) * blend,
    )
    .normalize()

  const speed = table.speeds[index] + (table.speeds[next] - table.speeds[index]) * blend
  const accel = table.accels[index] + (table.accels[next] - table.accels[index]) * blend
  out.speed = Math.min(1, speed / table.maxSpeed)
  out.accel = Math.min(1, Math.max(0, accel / table.maxSpeed))
  return out
}
