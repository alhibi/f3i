import assert from 'node:assert/strict'
import {
  ARC_DIAL_CONFIG as C,
  arcPointAtDistance,
  decayVelocity,
  directionSign,
  inertiaStep,
  itemVisual,
  rubberBand,
  sampleVelocity,
  selectedItem,
  snapTarget,
  springStep,
} from '../src/lib/arcDialPhysics'

// ── Snap target ────────────────────────────────────────────────────────────
assert.equal(snapTarget(1.4, 10), 1)
assert.equal(snapTarget(1.6, 10), 2)
assert.equal(snapTarget(-0.4, 10), 0)
assert.equal(snapTarget(9.4, 10), 9)
assert.equal(snapTarget(2.1, 10, 0.5, C.snapThreshold), 3, 'forward nudge')
assert.equal(snapTarget(2.9, 10, -0.5, C.snapThreshold), 2, 'backward nudge')
assert.equal(selectedItem(4.49, 10), 4)
assert.equal(selectedItem(4.51, 10), 5)

// ── Velocity decay ─────────────────────────────────────────────────────────
const oneSecond = decayVelocity(10, C.friction, 1)
assert.ok(oneSecond > 0 && oneSecond < 1, `decayed to ${oneSecond}`)
assert.equal(decayVelocity(0, C.friction, 0.5), 0)
assert.ok(decayVelocity(10, 0, 0.5) === 10, 'zero friction preserves velocity')
const glide = inertiaStep(2, 10, C, 1 / 60)
assert.ok(glide.position > 2, 'glide moves forward')
assert.ok(glide.velocity < 10, 'glide loses velocity')
const glideBack = inertiaStep(2, -10, C, 1 / 60)
assert.ok(glideBack.position < 2, 'glide direction is preserved')

// ── Rubber-band bounds ─────────────────────────────────────────────────────
assert.equal(rubberBand(4, 0, 9, 0.6), 4, 'inside is untouched')
const below = rubberBand(-2, 0, 9, 0.6)
const above = rubberBand(11, 0, 9, 0.6)
assert.ok(below < 0 && below > -0.6, `below bound: ${below}`)
assert.ok(above > 9 && above < 9.6, `above bound: ${above}`)
assert.ok(rubberBand(-100, 0, 9, 0.6) > -0.6, 'asymptotic lower resistance')
assert.ok(rubberBand(100, 0, 9, 0.6) < 9.6, 'asymptotic upper resistance')

// ── RTL / LTR mapping ──────────────────────────────────────────────────────
assert.equal(directionSign('rtl'), -1)
assert.equal(directionSign('ltr'), 1)
const ltr = arcPointAtDistance(1, C.iconRadius, C.spacing, 1)
const rtl = arcPointAtDistance(1, C.iconRadius, C.spacing, -1)
assert.ok(ltr.x > 0 && rtl.x < 0, 'x mirrors between LTR and RTL')
assert.equal(ltr.y, rtl.y, 'y is identical in both directions')
assert.ok(ltr.rotation > 0 && rtl.rotation < 0, 'tangent rotation mirrors')
assert.ok(Math.abs(ltr.x) > 41, 'a one-item offset is visible')

// ── Visual derivation ─────────────────────────────────────────────────────
const centerItem = itemVisual(3, 3, C, -1)
assert.ok(centerItem.opacity > 0.95, 'center item is visible as the active icon')
const neighbour = itemVisual(4, 3, C, -1)
assert.ok(neighbour.opacity > 0.5, 'neighbour stays legible')
assert.ok(centerItem.scale > neighbour.scale, 'active icon is larger than its neighbour')
assert.ok(centerItem.scale >= 1.09 && centerItem.scale <= 1.11)
assert.ok(neighbour.scale >= 1 && neighbour.scale <= 1.02)

// ── Spring: critical damping, no oscillation, exact rest ──────────────────
let spring = { position: 2.4, velocity: 0, settled: false }
let previousDistance = Math.abs(spring.position)
for (let i = 0; i < 240 && !spring.settled; i += 1) {
  spring = springStep(spring, 3, C, 1 / 60)
  const distance = Math.abs(spring.position - 3)
  assert.ok(distance <= previousDistance + 0.0001, 'spring must not overshoot')
  previousDistance = distance
}
assert.ok(spring.settled, 'spring settles')
assert.equal(spring.position, 3)
assert.equal(spring.velocity, 0)
assert.equal(springStep(spring, 3, C, 0), spring, 'zero dt is a no-op')

// ── Sample velocity: last 80–100ms, smoothing, direction ──────────────────
const samples = [
  { position: 0, time: 0 },
  { position: 0.25, time: 25 },
  { position: 0.6, time: 50 },
  { position: 1.0, time: 75 },
  { position: 1.45, time: 100 },
]
const v = sampleVelocity(samples, 100, C)
assert.ok(v > 0, 'velocity follows forward movement')
const backwards = sampleVelocity(
  samples.map((sample) => ({ ...sample, position: -sample.position })),
  100,
  C,
)
assert.ok(backwards < 0, 'velocity follows backward movement')
assert.equal(sampleVelocity([], 100, C), 0)
assert.equal(sampleVelocity([samples[0]], 100, C), 0)
assert.equal(
  sampleVelocity([{ position: 0, time: 0 }, { position: 1, time: 100 }], 300, C),
  0,
  'a finger at rest for 200ms is not a fling',
)

console.log('Arc Dial physics fixtures passed (snap, friction, spring, rubber-band, RTL).')
