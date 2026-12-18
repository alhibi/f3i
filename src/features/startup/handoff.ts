import { BEAT_MS, PORTAL_DELAY_MS } from './StartupTimeline'

/**
 * The last chord of the title sequence: the film hands over to the real page.
 *
 * The aperture is not born under the collision any more. A small glow travels
 * from the impact point to the search field and the page opens from there —
 * the first thing the visitor came for. The masthead period of `f3i.` is held
 * back behind a small organic seal for the whole opening, and the copper dot
 * of the `i` leaves the collision, arcs to the masthead and lands on that
 * seal as its last flight. The seal closes into the dot, the copper cools to
 * the brand's vermilion and fades, and the page is left untouched.
 *
 * Every value is a pure function of timeline time, so the handoff is identical
 * at any frame rate and exact under `seek()`. All coordinates are composite
 * UV (origin bottom-left); distances are in screen-height units, like the
 * aperture in composite.ts.
 */

export type Point = { x: number; y: number }

export type PixelRect = { left: number; top: number; width: number; height: number }
export type Viewport = { width: number; height: number }

/** Measured anchors of the real home screen, in composite UV. */
export type HandoffAnchors = {
  /** App-frame centre: where the collision happens. */
  frame: Point
  /** Centre of the home search field: where the page opens first. */
  search: Point
  /** Ink centre of the period in the masthead `f3i.`. */
  brand: Point
  /** Ink radius of that period, in screen-height units. */
  brandRadius: number
}

/** Reusable output of `sampleHandoff` (flat to avoid per-frame allocation). */
export type HandoffSample = {
  apertureX: number
  apertureY: number
  /** Aperture radius at portal = 1, in screen-height units. */
  cover: number
  sealX: number
  sealY: number
  sealRadius: number
  sealIntensity: number
  emberX: number
  emberY: number
  emberRadius: number
  emberEnergy: number
  /** 0 = white-gold copper, 1 = the brand's own vermilion period. */
  emberSettle: number
  tailX: number
  tailY: number
  tailWidth: number
  tailEnergy: number
}

/** Clamp for the masthead period's ink radius, in screen-height units. */
export const BRAND_RADIUS_RANGE = { min: 0.0015, max: 0.012 } as const

export const HANDOFF = {
  /** Read the real DOM from here on; the home screen is painted by then. */
  measureAt: BEAT_MS.impact + 100,
  /** First visible aperture: the portal tween starts `PORTAL_DELAY_MS` into the beat. */
  apertureVisibleAt: BEAT_MS.aperture + PORTAL_DELAY_MS,
  origin: {
    /** The aperture centre glides from the impact to the search field. */
    start: BEAT_MS.aperture + 20,
    end: BEAT_MS.aperture + 160,
  },
  seal: {
    /** Brand seal radius, in screen-height units (~15 px at 844 px tall). */
    radius: 0.0175,
    fadeInMs: 100,
    holdUntil: BEAT_MS.aperture + 560,
    collapseMs: 180,
    baseIntensity: 0.95,
    flareIntensity: 0.65,
  },
  ember: {
    start: BEAT_MS.aperture + 30,
    land: BEAT_MS.aperture + 730,
    fadeInMs: 60,
    settleMs: 70,
    fadeStart: BEAT_MS.aperture + 790,
    fadeMs: 90,
    startRadius: 0.0115,
    minLandRadius: 0.0026,
    maxLandRadius: 0.0065,
    /** Control-point bow as a fraction of the chord; apex deviation is half. */
    bow: 0.26,
    tailLagMs: 46,
    tailEnergy: 0.52,
    landingPulse: 0.22,
  },
  /**
   * Conservative floor below the weakest organic aperture profile value in
   * composite.ts: its harmonics sum to 0.168, so the true minimum is 0.832.
   * test-core.ts checks this against the shader source.
   */
  profileFloor: 0.82,
} as const

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}
/** 6th-order smoothstep: zero velocity and zero acceleration at both ends. */
const smoother = (value: number) => {
  const t = clamp01(value)
  return t * t * t * (t * (t * 6 - 15) + 10)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export function createHandoffSample(): HandoffSample {
  return {
    apertureX: 0.5,
    apertureY: 0.5,
    cover: 1.2,
    sealX: 0.5,
    sealY: 0.5,
    sealRadius: 0,
    sealIntensity: 0,
    emberX: 0.5,
    emberY: 0.5,
    emberRadius: 0,
    emberEnergy: 0,
    emberSettle: 0,
    tailX: 0.5,
    tailY: 0.5,
    tailWidth: 0,
    tailEnergy: 0,
  }
}

function clampUv(point: Point): Point {
  return {
    x: Math.min(0.98, Math.max(0.02, point.x)),
    y: Math.min(0.98, Math.max(0.02, point.y)),
  }
}

/**
 * Where the handoff lands when the real DOM cannot be measured. The home
 * masthead and search field sit at fixed pixel offsets from the top of the
 * app frame, so the fallback uses those, not proportions of the frame.
 */
export function fallbackAnchors(frame: PixelRect, viewport: Viewport): HandoffAnchors {
  const width = Math.max(viewport.width, 1)
  const height = Math.max(viewport.height, 1)
  const toUv = (x: number, y: number): Point =>
    clampUv({ x: x / width, y: 1 - y / height })
  const centre = toUv(frame.left + frame.width / 2, frame.top + frame.height / 2)
  const search = toUv(frame.left + frame.width / 2, frame.top + 100)
  const brand = toUv(
    frame.left + frame.width - Math.min(26, frame.width * 0.1),
    frame.top + 44,
  )
  return {
    frame: centre,
    search,
    brand,
    brandRadius: Math.min(BRAND_RADIUS_RANGE.max, Math.max(BRAND_RADIUS_RANGE.min, 3 / height)),
  }
}

/** Convert a measured DOM point (viewport pixels) to clamped composite UV. */
export function uvFromViewport(x: number, y: number, viewport: Viewport): Point {
  return clampUv({
    x: x / Math.max(viewport.width, 1),
    y: 1 - y / Math.max(viewport.height, 1),
  })
}

/**
 * The radius that guarantees the organic aperture covers the whole viewport
 * at portal = 1 for any origin: the farthest corner divided by the weakest
 * profile value, plus a hairline for antialiasing.
 */
export function portalCoverRadius(origin: Point, aspect: number): number {
  let farthest = 0
  for (const x of [0, aspect]) {
    for (const y of [0, 1]) {
      const dx = x - origin.x * aspect
      const dy = y - origin.y
      farthest = Math.max(farthest, Math.hypot(dx, dy))
    }
  }
  return farthest / HANDOFF.profileFloor + 0.05
}

type Curve = {
  from: Point
  control: Point
  to: Point
  aspect: number
}

/**
 * The ember's bow: a quadratic curve from the frame centre to the brand
 * period that bends toward the middle of the frame (never toward the outer
 * edge), so the dot sweeps through the open composition instead of hugging
 * the masthead side.
 */
function emberCurve(anchors: HandoffAnchors, aspect: number): Curve {
  const from = anchors.frame
  const to = anchors.brand
  const ax = from.x * aspect
  const ay = from.y
  const bx = to.x * aspect
  const by = to.y
  const dx = bx - ax
  const dy = by - ay
  const chord = Math.hypot(dx, dy)
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  if (chord < 1e-4) {
    return { from: { x: ax, y: ay }, control: { x: mx, y: my }, to: { x: bx, y: by }, aspect }
  }
  const nx = -dy / chord
  const ny = dx / chord
  const bow = chord * HANDOFF.ember.bow
  const c1 = { x: mx + nx * bow, y: my + ny * bow }
  const c2 = { x: mx - nx * bow, y: my - ny * bow }
  // Bend toward the frame's own axis: the inward control is the one whose x
  // offset opposes the chord's direction.
  const control = dx >= 0 ? (c1.x <= c2.x ? c1 : c2) : c1.x >= c2.x ? c1 : c2
  return { from: { x: ax, y: ay }, control, to: { x: bx, y: by }, aspect }
}

function curvePoint(curve: Curve, t: number): Point {
  const u = 1 - t
  const x = u * u * curve.from.x + 2 * u * t * curve.control.x + t * t * curve.to.x
  const y = u * u * curve.from.y + 2 * u * t * curve.control.y + t * t * curve.to.y
  return { x: x / curve.aspect, y }
}

/** Write the handoff for timeline time `timeMs` into `out`. */
export function sampleHandoff(
  timeMs: number,
  anchors: HandoffAnchors,
  aspect: number,
  out: HandoffSample,
): HandoffSample {
  const safeAspect = Math.max(aspect, 0.05)
  const t = timeMs

  // ── Aperture origin: impact → search field ────────────────────────────────
  const originU = smoother(
    (t - HANDOFF.origin.start) / (HANDOFF.origin.end - HANDOFF.origin.start),
  )
  out.apertureX = lerp(anchors.frame.x, anchors.search.x, originU)
  out.apertureY = lerp(anchors.frame.y, anchors.search.y, originU)
  out.cover = portalCoverRadius(anchors.search, safeAspect)

  // ── Brand seal: a held-back dot at the masthead period ────────────────────
  const seal = HANDOFF.seal
  const collapseStart = seal.holdUntil
  const collapseEnd = collapseStart + seal.collapseMs
  const collapse = clamp01((t - collapseStart) / seal.collapseMs)
  // Ease-in cubic: the seal lingers, then is drawn quickly into the dot.
  const sealShrink = collapse * collapse * collapse
  const sealRadius = seal.radius * (1 - sealShrink)
  const sealFadeIn = smooth((t - HANDOFF.apertureVisibleAt) / seal.fadeInMs)
  const sealTailFade = 1 - smooth((t - (collapseEnd - 24)) / 24)
  const sealIntensity =
    sealFadeIn * (seal.baseIntensity + seal.flareIntensity * smooth(collapse)) * sealTailFade
  out.sealX = anchors.brand.x
  out.sealY = anchors.brand.y
  out.sealRadius = sealRadius > 0.00005 ? sealRadius : 0
  out.sealIntensity = out.sealRadius > 0 ? sealIntensity : 0

  // ── Copper ember: the i-dot's last flight ─────────────────────────────────
  const ember = HANDOFF.ember
  const travel = Math.max(1, ember.land - ember.start)
  const u = clamp01((t - ember.start) / travel)
  const progress = smoother(u)
  const curve = emberCurve(anchors, safeAspect)
  const head = curvePoint(curve, progress)
  const landRadius = Math.min(
    ember.maxLandRadius,
    Math.max(ember.minLandRadius, anchors.brandRadius),
  )
  const fadeIn = smooth((t - ember.start) / ember.fadeInMs)
  const pulse = 1 + ember.landingPulse * Math.exp(-Math.pow((t - ember.land) / 55, 2))
  const fadeOut = 1 - smooth((t - ember.fadeStart) / ember.fadeMs)
  const energy = fadeIn * pulse * fadeOut
  const radius = lerp(ember.startRadius, landRadius, smooth(u))

  out.emberX = head.x
  out.emberY = head.y
  out.emberRadius = radius
  out.emberEnergy = energy
  out.emberSettle = smooth((t - ember.land) / ember.settleMs)

  // A short tapered tail sampled from the same curve, a breath behind.
  const lagged = clamp01(u - ember.tailLagMs / travel)
  const tail = curvePoint(curve, smoother(lagged))
  const tailShape = smooth(u / 0.12) * (1 - smooth((u - 0.72) / 0.28))
  out.tailX = tail.x
  out.tailY = tail.y
  out.tailWidth = radius * 1.0
  out.tailEnergy = energy * ember.tailEnergy * tailShape

  return out
}

