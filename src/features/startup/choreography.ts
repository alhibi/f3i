import { QuadraticBezierCurve3, Vector3 } from 'three'
import type { GlyphKey } from './glyphGeometry'

/**
 * A playful hopscotch, authored as offsets from each glyph's home in half-
 * viewport units. Each entry is one landing; `lift` is the arc height of the
 * hop that ends there. The last landing of every track is exactly the glyph's
 * home, so the wordmark is precisely re-set when the flight ends, on every
 * viewport.
 *
 *   f  stays left, bouncing with a low, heavy hop
 *   3  bounces at the centre with a taller arc
 *   i  the smallest one hops highest on the right
 *
 * The lanes never cross: the wordmark stays readable while the letters jump.
 */
export type HopWaypoint = {
  dx: number
  dy: number
  dz: number
  lift: number
}

export const HOP_TRACKS: Record<GlyphKey, ReadonlyArray<HopWaypoint>> = {
  f: [
    { dx: -0.085, dy: 0.07, dz: 0.03, lift: 0.1 },
    { dx: 0, dy: 0, dz: 0, lift: 0.065 },
  ],
  '3': [
    { dx: 0.022, dy: 0.11, dz: -0.02, lift: 0.14 },
    { dx: 0, dy: 0, dz: 0, lift: 0.085 },
  ],
  i: [
    { dx: 0.078, dy: 0.13, dz: 0.04, lift: 0.17 },
    { dx: 0, dy: 0, dz: 0, lift: 0.105 },
  ],
}

/** Home orientation, in radians. Just enough tilt to prove the objects are toys. */
export const HOME_ROTATION: Record<GlyphKey, readonly [number, number, number]> = {
  f: [0.015, -0.075, -0.016],
  '3': [-0.02, 0.055, 0.02],
  i: [0.008, -0.05, 0.012],
}

/** Home depth offsets, in world units, for the initial parallax. */
export const HOME_DEPTH: Record<GlyphKey, number> = {
  f: 0.03,
  '3': -0.04,
  i: 0.08,
}

/** Per-glyph micro-breathing phase. */
export const BREATH_PHASE: Record<GlyphKey, number> = {
  f: 0.2,
  '3': 2.1,
  i: 4.3,
}

/** Per-glyph arrival start, in milliseconds from the top of the intro. */
export const ARRIVAL_MS: Record<GlyphKey, number> = {
  f: 0,
  '3': 110,
  i: 230,
}

export const ARRIVAL_DURATION_MS = 540
/** Fraction of the arrival spent falling; the rest is a small rebound. */
export const ARRIVAL_DROP = 0.55
export const ARRIVAL_SETTLE = 0.82
/** Fall height and rebound height, in half-viewport units. */
export const ARRIVAL_LIFT = 0.24
export const ARRIVAL_REBOUND = 0.05

export type ArrivalSample = {
  /** 1 at the top of the fall, 0 after the first contact. */
  airborne: number
  /** 1 → 0 as the letter falls; 1 on the ground. */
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

/** Per-glyph ignition stagger and energy, all relative to the ignition beat. */
export const IGNITE_DELAY_MS: Record<GlyphKey, number> = {
  f: 0,
  '3': 35,
  i: 70,
}

export const IGNITE_HOP_MS = 530
export const IGNITE_ANTICIPATION = 0.18
export const IGNITE_LAND = 0.82

/** Hop height in half-viewport units: low on the left, highest on the right. */
export const IGNITE_LIFT: Record<GlyphKey, number> = {
  f: 0.045,
  '3': 0.06,
  i: 0.076,
}

export type IgnitionSample = {
  /** 0..1 progress inside this glyph's ignition hop. */
  progress: number
  /** Anticipation crouch, 0..1 before take-off. */
  crouch: number
  /** Parabolic arc, 0 on the ground, 1 at the apex. */
  arc: number
  /** Squash impulse at the landing. */
  contact: number
}

export function sampleIgnition(
  timeMs: number,
  startMs: number,
  key: GlyphKey,
  out: IgnitionSample,
): IgnitionSample {
  const local = (timeMs - startMs - IGNITE_DELAY_MS[key]) / IGNITE_HOP_MS
  const u = clamp01(local)
  const crouch = Math.sin(Math.PI * clamp01(u / IGNITE_ANTICIPATION))
  const flight = clamp01((u - IGNITE_ANTICIPATION) / (IGNITE_LAND - IGNITE_ANTICIPATION))
  out.progress = u
  out.crouch = crouch
  out.arc = Math.sin(Math.PI * flight)
  out.contact = Math.exp(-Math.pow((u - IGNITE_LAND) / 0.06, 2))
  return out
}

/**
 * Per-glyph flight offsets (ms from the flight beat) and durations. Each glyph
 * finishes at the same moment — 1350 ms after the beat starts — so the wordmark
 * re-forms in one exact pose.
 */
export const FLIGHT_DELAY_MS: Record<GlyphKey, number> = {
  f: 0,
  '3': 50,
  i: 100,
}

export const FLIGHT_DURATION_MS: Record<GlyphKey, number> = {
  f: 1350,
  '3': 1300,
  i: 1250,
}

export type ViewFrame = {
  halfWidth: number
  halfHeight: number
  origin: Vector3
}

export type PathTable = {
  points: Float32Array
  tangents: Float32Array
  speeds: Float32Array
  accels: Float32Array
  count: number
  maxSpeed: number
}

export type HopSample = {
  position: Vector3
  tangent: Vector3
  /** 0 at take-off and landing, 1 at the apex. */
  airborne: number
  /** Squash impulse at the contact instant, brief and sharp. */
  land: number
  /** Squash impulse at the push-off instant, brief and sharp. */
  takeoff: number
  /** Position inside the current hop, 0..1. */
  phase: number
}

const countOf = (key: GlyphKey) => HOP_TRACKS[key].length
/** Rest fraction at each end of a hop, before take-off and after landing. */
export const HOP_DWELL = 0.14

// Single-threaded scratch vectors: sampling must not allocate per frame.
const scratchFrom = new Vector3()
const scratchTo = new Vector3()

/** The end of a hop track is the glyph's home, so it just returns home. */
export function hopEnd(home: Vector3, target: Vector3): Vector3 {
  return target.copy(home)
}

const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

/**
 * Samples the hop track. A short rest at each end of a hop makes each landing
 * legible; the flight itself eases horizontally and follows a true parabola
 * vertically. Squash impulses are brief spikes at take-off and contact, never a
 * paused compression during the rest.
 */
export function sampleHopTrack(
  key: GlyphKey,
  progress: number,
  home: Vector3,
  frame: ViewFrame,
  out: HopSample,
): HopSample {
  const track = HOP_TRACKS[key]
  const count = countOf(key)
  const p = clamp01(progress)
  const scaled = p * count
  const index = Math.min(count - 1, Math.floor(scaled))
  const local = p >= 1 ? 1 : scaled - index
  const previous = index === 0 ? home : worldAt(key, index - 1, home, frame, scratchFrom)
  const target = worldAt(key, index, home, frame, scratchTo)

  const flight = clamp01((local - HOP_DWELL) / (1 - HOP_DWELL * 2))
  const eased = smooth(flight)
  const arc = Math.sin(Math.PI * flight)
  const fromX = previous.x
  const fromY = previous.y
  const fromZ = previous.z
  const x = fromX + (target.x - fromX) * eased
  const y = fromY + (target.y - fromY) * eased + track[index].lift * frame.halfHeight * arc
  const z = fromZ + (target.z - fromZ) * eased + arc * 0.09

  out.position.set(x, y, z)

  if (flight <= 0 || flight >= 1) {
    out.tangent.set(0, 0, 1)
  } else {
    // Tangent of the sampled curve: horizontal smoothstep slope plus the
    // vertical derivative of the parabolic arc.
    const dx = target.x - fromX
    const dy = target.y - fromY
    const dz = target.z - fromZ
    const slope = 6 * flight * (1 - flight)
    const vertical = track[index].lift * frame.halfHeight * Math.PI * Math.cos(Math.PI * flight)
    out.tangent.set(
      dx * slope,
      dy * slope + vertical,
      dz * slope + 0.09 * Math.PI * Math.cos(Math.PI * flight),
    )
    if (out.tangent.lengthSq() < 1e-8) out.tangent.set(0, 0, 1)
    else out.tangent.normalize()
  }

  out.airborne = arc
  // Brief impulses around the take-off (local = HOP_DWELL) and the landing
  // (local = 1 - HOP_DWELL). Their tails are ~0 during the rests.
  out.takeoff = Math.exp(-Math.pow((local - HOP_DWELL) / 0.055, 2))
  out.land = Math.exp(-Math.pow((local - (1 - HOP_DWELL)) / 0.055, 2))
  out.phase = flight
  return out
}

function worldAt(
  key: GlyphKey,
  index: number,
  home: Vector3,
  frame: ViewFrame,
  target: Vector3,
): Vector3 {
  const point = HOP_TRACKS[key][index]
  return target.set(
    home.x + point.dx * frame.halfWidth,
    home.y + point.dy * frame.halfHeight,
    home.z + point.dz,
  )
}

/** Time (ms) at which hop `hopIndex` of `key` touches the paper. */
export function hopLandingTime(key: GlyphKey, flightStartMs: number, hopIndex: number): number {
  const count = countOf(key)
  return (
    flightStartMs +
    FLIGHT_DURATION_MS[key] * ((hopIndex + (1 - HOP_DWELL)) / count)
  )
}

export function buildConvergenceCurve(
  start: Vector3,
  frame: ViewFrame,
  key: GlyphKey,
): QuadraticBezierCurve3 {
  const origin = frame.origin
  const midpoint = start.clone().lerp(origin, 0.52)
  const lateral =
    key === 'f'
      ? new Vector3(-0.14, -0.05, 0.14)
      : key === '3'
        ? new Vector3(0.04, 0.04, -0.12)
        : new Vector3(-0.03, 0.12, 0.1)
  midpoint.add(new Vector3(lateral.x * frame.halfWidth, lateral.y * frame.halfHeight, lateral.z))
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
