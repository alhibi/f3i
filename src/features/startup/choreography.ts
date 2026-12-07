import { QuadraticBezierCurve3, Vector3 } from 'three'
import type { GlyphKey } from './glyphGeometry'

/**
 * A playful hopscotch, authored in half-viewport units. Each entry is the
 * landing spot of one hop; `lift` is the arc height of the hop that ends there.
 * The glyphs are small on purpose: the stage is a warm sheet of paper, and the
 * letters are toys that bounce around it rather than a cinematic monolith.
 *
 *   f  stays left, bouncing with a low, heavy hop
 *   3  bounces at the centre with the tallest arc
 *   i  the smallest one hops highest on the right
 *
 * The lanes never cross: the wordmark stays readable while the letters jump.
 */
export type HopWaypoint = {
  x: number
  y: number
  lift: number
}

export const HOP_TRACKS: Record<GlyphKey, ReadonlyArray<HopWaypoint>> = {
  f: [
    { x: -0.4, y: 0.07, lift: 0.1 },
    { x: -0.32, y: 0.0, lift: 0.075 },
  ],
  '3': [
    { x: 0.02, y: 0.12, lift: 0.14 },
    { x: 0.03, y: 0.0, lift: 0.08 },
  ],
  i: [
    { x: 0.4, y: 0.16, lift: 0.16 },
    { x: 0.36, y: 0.0, lift: 0.1 },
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

/** Per-glyph arrival delay, in milliseconds. */
export const ARRIVAL_MS: Record<GlyphKey, number> = {
  f: 90,
  '3': 230,
  i: 370,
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
  /** 0 at take-off, 1 at the apex, 0 at landing. */
  airborne: number
  /** 1 exactly at contact, falling quickly after. */
  land: number
  /** 1 exactly at take-off, falling quickly after. */
  takeoff: number
  /** Position inside the current hop, 0..1. */
  phase: number
}

const countOf = (key: GlyphKey) => HOP_TRACKS[key].length
const HOP_DWELL = 0.16

// Single-threaded scratch vectors: sampling must not allocate per frame.
const scratchFrom = new Vector3()
const scratchTo = new Vector3()

/** World position of a hop landing, used as the start of the convergence. */
export function hopEnd(key: GlyphKey, frame: ViewFrame, target: Vector3): Vector3 {
  const track = HOP_TRACKS[key]
  const end = track[track.length - 1]
  return target.set(
    frame.origin.x + end.x * frame.halfWidth,
    frame.origin.y + end.y * frame.halfHeight,
    frame.origin.z + 0.04,
  )
}

const smooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

/**
 * Samples the hop track. Horizontal travel eases in and out of each landing,
 * while the vertical arc is a true parabola. The returned `land`/`takeoff`
 * envelopes drive the squash and stretch in the renderer.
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
  const p = Math.min(1, Math.max(0, progress))
  const scaled = p * count
  const index = Math.min(count - 1, Math.floor(scaled))
  const local = index === count - 1 && p >= 1 ? 1 : scaled - index
  const previous = index === 0 ? home : worldAt(key, index - 1, frame, scratchFrom)
  const target = worldAt(key, index, frame, scratchTo)

  // Anticipation and recovery: a short crouch before every take-off and a
  // short settle after every landing. Without this dwell the letters drift.
  const flight = Math.min(1, Math.max(0, (local - HOP_DWELL) / (1 - HOP_DWELL * 2)))
  const eased = smooth(flight)
  const arc = Math.sin(Math.PI * flight)
  const fromX = previous.x
  const fromY = previous.y
  const fromZ = previous.z
  const x = fromX + (target.x - fromX) * eased
  const y = fromY + (target.y - fromY) * eased + track[index].lift * frame.halfHeight * arc
  const z = fromZ + (target.z - fromZ) * eased + arc * 0.16

  out.position.set(x, y, z)

  // Analytic-ish tangent: horizontal delta plus the vertical arc derivative.
  const dx = target.x - fromX
  const dy = target.y - fromY
  const dz = target.z - fromZ
  const slope = 6 * flight * (1 - flight)
  const vertical = track[index].lift * frame.halfHeight * Math.PI * Math.cos(Math.PI * flight)
  out.tangent.set(
    dx * slope,
    dy * slope + vertical,
    dz * slope + 0.16 * Math.PI * Math.cos(Math.PI * flight),
  )
  if (out.tangent.lengthSq() < 1e-8) out.tangent.set(0, 0, 1)
  else out.tangent.normalize()

  out.airborne = arc
  out.land = Math.exp(-Math.pow((1 - flight) / 0.15, 2))
  out.takeoff = Math.exp(-Math.pow(flight / 0.15, 2))
  out.phase = flight
  return out
}

function worldAt(key: GlyphKey, index: number, frame: ViewFrame, target: Vector3): Vector3 {
  const point = HOP_TRACKS[key][index]
  return target.set(
    frame.origin.x + point.x * frame.halfWidth,
    frame.origin.y + point.y * frame.halfHeight,
    frame.origin.z + 0.04,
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
      ? new Vector3(-0.16, -0.06, 0.16)
      : key === '3'
        ? new Vector3(0.05, 0.04, -0.14)
        : new Vector3(-0.02, 0.14, 0.1)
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
