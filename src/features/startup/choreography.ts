import { CatmullRomCurve3, QuadraticBezierCurve3, Vector3 } from 'three'
import type { GlyphAsset, GlyphKey } from './glyphGeometry'

/**
 * Hand-authored flight choreography. Every coordinate is normalised against the
 * visible frame (x and y in half-viewport units, z in world units), so the same
 * composition holds on a 320px phone and a 1440px desktop without random
 * generation. The three tracks are deliberately different in character:
 *
 *   f  a wide, confident sweeping arc that owns the frame's outer edge
 *   3  a tighter, more curved path with the deepest near/far crossing
 *   i  the agile one: a fast diagonal cut straight through the gap between them
 *
 * The first point is replaced by each glyph's actual wordmark home, so the
 * flight always begins exactly where the object was standing. The last point is
 * the staging position for the convergence into the collision.
 */
export const FLIGHT_TRACKS: Record<GlyphKey, ReadonlyArray<readonly [number, number, number]>> = {
  f: [
    [0, 0, 0],
    [-0.8, 0.52, -0.35],
    [-1.02, -0.1, 0.6],
    [-0.34, -0.7, 0.12],
    [0.6, -0.32, -0.8],
    [0.94, 0.36, 0.32],
    [0.24, 0.74, -0.18],
    [-0.44, 0.34, 0.22],
  ],
  '3': [
    [0, 0, 0],
    [-0.16, -0.6, 0.42],
    [0.54, -0.26, -0.7],
    [0.38, 0.5, 0.52],
    [-0.3, 0.34, -0.36],
    [-0.44, -0.2, 0.4],
    [0.58, -0.1, -0.34],
  ],
  i: [
    [0, 0, 0],
    [-0.64, -0.3, 0.56],
    [-0.04, 0.08, -0.52],
    [0.46, 0.54, 0.24],
    [0.08, -0.62, 0.16],
    [-0.52, -0.3, -0.3],
    [-0.08, -0.6, 0.2],
  ],
}

/** Home orientation, in radians. Just enough tilt to prove the objects are dimensional. */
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

function toWorld(
  point: readonly [number, number, number],
  frame: ViewFrame,
  target: Vector3,
): Vector3 {
  return target.set(
    frame.origin.x + point[0] * frame.halfWidth,
    frame.origin.y + point[1] * frame.halfHeight,
    frame.origin.z + point[2],
  )
}

export function buildFlightCurve(
  asset: GlyphAsset,
  frame: ViewFrame,
  /** World units per font unit (emWorld / unitsPerEm). */
  fontUnit: number,
): CatmullRomCurve3 {
  const track = FLIGHT_TRACKS[asset.key]
  const points: Vector3[] = []

  const home = new Vector3(
    frame.origin.x + asset.offset.x * fontUnit,
    frame.origin.y + asset.offset.y * fontUnit,
    frame.origin.z + HOME_DEPTH[asset.key],
  )
  points.push(home)

  for (let i = 1; i < track.length; i += 1) {
    points.push(toWorld(track[i], frame, new Vector3()))
  }

  return new CatmullRomCurve3(points, false, 'catmullrom', 0.5)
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
export function buildPathTable(curve: { getPoint(t: number, target: Vector3): Vector3; getTangent(t: number, target: Vector3): Vector3 }, samples = 160): PathTable {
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
