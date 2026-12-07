/**
 * Arc Dial — pure motion model.
 *
 * The only continuous state is `position`, measured in item units:
 * 0 is the first item at the crown, 1 is the next item, and so on.
 * Every visual value is derived from it; nothing here touches the DOM.
 *
 * The tuning object lives at the top on purpose: it is the single place to
 * adjust the feel without changing the gesture or rendering code.
 */

export type ArcDialConfig = Readonly<{
  outerRadius: number
  iconRadius: number
  separatorRadius: number
  spacing: number
  friction: number
  springStiffness: number
  springDamping: number
  snapThreshold: number
  rubberBandFactor: number
  maxVelocity: number
  minFlingVelocity: number
  restVelocity: number
  velocityWindowMs: number
  dragSlopPx: number
  longPressMs: number
  hapticMs: number
  maxFrameDelta: number
}>

export const ARC_DIAL_CONFIG: ArcDialConfig = {
  // Geometry in CSS px, matching the Arc Dial specification.
  outerRadius: 800,
  iconRadius: 766,
  separatorRadius: 748,
  spacing: 42,
  // Physics. Friction is per second; stiffness/damping are a critically
  // damped spring (2 * sqrt(600) ≈ 48.99) so a snap never oscillates.
  friction: 3.4,
  springStiffness: 600,
  springDamping: 49,
  snapThreshold: 0.08,
  rubberBandFactor: 0.6,
  maxVelocity: 30,
  minFlingVelocity: 0.55,
  restVelocity: 0.07,
  velocityWindowMs: 90,
  // Gesture constants live here too so the physical feel is one object.
  dragSlopPx: 6,
  longPressMs: 620,
  hapticMs: 4,
  maxFrameDelta: 1 / 30,
}

/** CSS direction is mirrored through this sign, never through duplicated math. */
export type DirectionSign = 1 | -1

export function directionSign(direction: string | undefined | null): DirectionSign {
  return direction === 'rtl' ? -1 : 1
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function smoothstep(edge0: number, edge1: number, value: number): number {
  if (edge0 === edge1) return value < edge0 ? 0 : 1
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

/**
 * Compress out-of-range movement instead of clamping it.
 * The result approaches `min - factor` / `max + factor` asymptotically.
 */
export function rubberBand(value: number, min: number, max: number, factor: number): number {
  if (value < min) {
    const over = min - value
    return min - (factor * over) / (factor + over)
  }
  if (value > max) {
    const over = value - max
    return max + (factor * over) / (factor + over)
  }
  return value
}

export function selectedItem(position: number, count: number): number {
  if (count <= 0) return 0
  return clamp(Math.round(position), 0, count - 1)
}

/**
 * Pick the item the dial should rest on. At rest this is the nearest item;
 * a small release velocity biases toward the direction of travel so a gentle
 * nudge does not feel sticky.
 */
export function snapTarget(
  position: number,
  count: number,
  velocity = 0,
  threshold = 0.08,
): number {
  if (count <= 0) return 0
  const p = clamp(position, 0, count - 1)
  if (velocity > threshold) return clamp(Math.ceil(p - 0.0001), 0, count - 1)
  if (velocity < -threshold) return clamp(Math.floor(p + 0.0001), 0, count - 1)
  return clamp(Math.round(p), 0, count - 1)
}

/** Exponential friction: velocity decays by a constant ratio per second. */
export function decayVelocity(velocity: number, friction: number, dt: number): number {
  return velocity * Math.exp(-Math.max(0, friction) * Math.max(0, dt))
}

export type InertiaState = {
  position: number
  velocity: number
  resting: boolean
}

/**
 * Integrate a friction-only glide. Uses the average of the start/end velocity
 * so the distance travelled is correct for exponential friction.
 */
export function inertiaStep(
  position: number,
  velocity: number,
  config: ArcDialConfig,
  dt: number,
): InertiaState {
  const step = clamp(dt, 0, config.maxFrameDelta)
  const nextVelocity = decayVelocity(velocity, config.friction, step)
  const nextPosition = position + ((velocity + nextVelocity) / 2) * step
  return {
    position: nextPosition,
    velocity: nextVelocity,
    resting: Math.abs(nextVelocity) <= config.restVelocity,
  }
}

export type MotionSample = {
  position: number
  time: number
}

/**
 * Estimate item-units-per-second from the last 80–100 ms of pointer samples.
 * Weighting newer deltas avoids a stale sample dominating a quick flick.
 */
export function sampleVelocity(
  samples: readonly MotionSample[],
  now: number,
  config: ArcDialConfig,
): number {
  if (samples.length < 2) return 0
  let recent = samples.filter((sample) => now - sample.time <= config.velocityWindowMs)
  if (recent.length < 2) {
    const tail = samples.slice(-2)
    // A finger that has been resting for longer than the sampling window is
    // not a fling, even if the last two old samples were fast.
    if (now - tail[tail.length - 1].time > config.velocityWindowMs) return 0
    recent = tail
  }

  let weightedVelocity = 0
  let totalWeight = 0
  for (let i = 1; i < recent.length; i += 1) {
    const previous = recent[i - 1]
    const current = recent[i]
    const dt = (current.time - previous.time) / 1000
    if (dt <= 0) continue
    const age = Math.max(0, now - current.time)
    const weight = Math.max(0.05, 1 - age / config.velocityWindowMs) * dt
    weightedVelocity += ((current.position - previous.position) / dt) * weight
    totalWeight += weight
  }
  if (totalWeight === 0) return 0
  return clamp(weightedVelocity / totalWeight, -config.maxVelocity, config.maxVelocity)
}

export type SpringState = {
  position: number
  velocity: number
  settled: boolean
}

/**
 * Critically damped spring step. The exact solution is used when damping is
 * critical (the shipped tuning); otherwise a stable semi-implicit integrator
 * is used with fixed substeps. There is deliberately no per-frame snap logic.
 */
export function springStep(
  state: SpringState,
  target: number,
  config: ArcDialConfig,
  dt: number,
): SpringState {
  const step = clamp(dt, 0, config.maxFrameDelta)
  if (step === 0) return state

  const omega = Math.sqrt(config.springStiffness)
  let position = state.position
  let velocity = state.velocity
  const critical = 2 * omega
  if (Math.abs(config.springDamping - critical) <= 0.2) {
    const displacement = position - target
    const coefficient = velocity + omega * displacement
    const decay = Math.exp(-omega * step)
    position = target + (displacement + coefficient * step) * decay
    velocity = (coefficient - omega * (displacement + coefficient * step)) * decay
  } else {
    const substeps = Math.max(1, Math.ceil(step / (1 / 240)))
    const h = step / substeps
    for (let i = 0; i < substeps; i += 1) {
      const acceleration =
        -config.springStiffness * (position - target) - config.springDamping * velocity
      velocity += acceleration * h
      position += velocity * h
    }
  }

  if (Math.abs(position - target) <= 0.0015 && Math.abs(velocity) <= 0.02) {
    return { position: target, velocity: 0, settled: true }
  }
  return { position, velocity, settled: false }
}

export type ArcPoint = {
  x: number
  y: number
  rotation: number
}

/**
 * Place a point at a given distance (in item units) from the crown.
 * `direction` mirrors x and the tangent rotation for RTL, while y stays the
 * same, so the arc is physically identical in both directions.
 */
export function arcPointAtDistance(
  distance: number,
  radius: number,
  spacing: number,
  direction: DirectionSign,
): ArcPoint {
  const angle = (distance * spacing) / radius
  return {
    x: direction * radius * Math.sin(angle),
    y: radius * (1 - Math.cos(angle)),
    rotation: direction * (angle * 180) / Math.PI,
  }
}

export type ItemVisual = ArcPoint & {
  distance: number
  scale: number
  opacity: number
}

export function itemVisual(
  index: number,
  position: number,
  config: ArcDialConfig,
  direction: DirectionSign,
): ItemVisual {
  const distance = index - position
  const point = arcPointAtDistance(distance, config.iconRadius, config.spacing, direction)
  const proximity = Math.exp(-(distance * distance) / 0.42)
  const scale = 1 + 0.18 * proximity
  // The item exactly under the fixed pearl is hidden by a short cross-fade,
  // while the pearl's own icon takes over. Neighbours stay legible.
  const centerMask = smoothstep(0.1, 0.55, Math.abs(distance))
  const distanceFade = 0.55 + 0.45 * clamp(1 - Math.abs(distance) / 5.5, 0, 1)
  return {
    ...point,
    distance,
    scale,
    opacity: centerMask * distanceFade,
  }
}

export type SeparatorVisual = ArcPoint & {
  distance: number
  opacity: number
}

export function separatorVisual(
  boundary: number,
  position: number,
  config: ArcDialConfig,
  direction: DirectionSign,
): SeparatorVisual {
  // Boundary 0 sits halfway between item 0 and item 1.
  const distance = boundary + 0.5 - position
  const point = arcPointAtDistance(
    distance,
    config.separatorRadius,
    config.spacing,
    direction,
  )
  return {
    ...point,
    distance,
    opacity: 0.55 + 0.45 * clamp(1 - Math.abs(distance) / 5, 0, 1),
  }
}

export function pearlScale(position: number): number {
  const fractional = Math.abs(position - Math.round(position))
  return 1 - 0.012 * smoothstep(0, 0.5, fractional)
}

export function isPointVisible(
  x: number,
  viewportWidth: number,
  margin = 56,
): boolean {
  return Math.abs(x) <= viewportWidth / 2 + margin
}
