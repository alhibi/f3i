// The K3 mark — „Der Dreiklang“ (the triad).
//
// One circle, three voices, one tone. Three identical tapered strokes (each a
// quotation mark and a fading wave at once) chase one another head-to-tail on
// a single circle, in the three bands of the flag — ink, vermilion, gold —
// around a copper diamond, the „Ton“. The three gaps fall 120° apart, so the
// hidden skeleton of the mark is an equilateral triangle (Dreieck → Drei).
//
// Geometry lives in one design box (120 × 120, y down, centre 60,60). Every
// surface reads from this module so the SVG mark, the app icons and the 3D
// start-up voices are always the same drawing:
//   · scripts/make-glyphs.mjs → src/features/brand/mark.generated.ts
//                             → src/features/startup/glyphOutlines.generated.ts
//   · scripts/make-icons.mjs  → public/icons/*

export const MARK_BOX = 120
export const MARK_CENTER = 60

/** One tapered voice on the shared circle. Angles are degrees, y up. */
export const LOBE = {
  outerRadius: 48,
  headWidth: 16,
  /** Degrees swept from the round head to the tail. */
  sweep: 95,
  /** Width falls as (1 - t)^taper from the head to the tail. */
  taper: 0.85,
  /** The tail keeps a small rounded tip instead of a needle point. */
  tailWidth: 2.6,
}

/** The copper diamond at the still centre of the circle. */
export const TON = { radius: 6.6 }

export const MARK_TONES = { klang: 'ink', kontext: 'red', kultur: 'gold' }

/**
 * The three voices. Head angles put one bulb at the top (ink), one at the
 * lower left (red) and one at the lower right (gold); clockwise the heads lead
 * and the tails follow, leaving a 25° breath between each tail and the next
 * head.
 */
export const MARK_LOBES = [
  { key: 'klang', tone: 'ink', headAngle: 78 },
  { key: 'kontext', tone: 'red', headAngle: 198 },
  { key: 'kultur', tone: 'gold', headAngle: 318 },
]

const rad = (deg) => (deg * Math.PI) / 180
const round = (value, digits = 2) => Number(value.toFixed(digits))

function polar(cx, cy, r, deg) {
  const a = rad(deg)
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)]
}

/** Screen-space radial unit vector at `deg` (points away from the centre). */
function radial(deg) {
  const a = rad(deg)
  return [Math.cos(a), -Math.sin(a)]
}

/** Screen-space unit vector in the direction of decreasing angle (the sweep). */
function forward(deg) {
  const a = rad(deg)
  return [Math.sin(a), Math.cos(a)]
}

/**
 * Closed outline of one voice: outer arc, rounded tail, inner arc, round head.
 * Points are in the 120-box, y down.
 */
export function lobePolygon(headAngle, { steps = 40 } = {}) {
  const { outerRadius: R, headWidth: W, sweep, taper, tailWidth: TW } = LOBE
  const cx = MARK_CENTER
  const cy = MARK_CENTER
  const a0 = headAngle
  const a1 = headAngle - sweep
  const points = []

  // Outer edge, head → tail.
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    points.push(polar(cx, cy, R, a0 + (a1 - a0) * t))
  }

  // Rounded tail tip, bending forward along the sweep.
  const tail = polar(cx, cy, R - TW / 2, a1)
  const tailRad = radial(a1)
  const tailFwd = forward(a1)
  const tailSteps = 6
  for (let i = 1; i < tailSteps; i += 1) {
    const phi = (Math.PI * i) / tailSteps
    points.push([
      tail[0] + (TW / 2) * (Math.cos(phi) * tailRad[0] + Math.sin(phi) * tailFwd[0]),
      tail[1] + (TW / 2) * (Math.cos(phi) * tailRad[1] + Math.sin(phi) * tailFwd[1]),
    ])
  }

  // Inner edge, tail → head; the width tapers from the head to the tail.
  for (let i = steps; i >= 0; i -= 1) {
    const t = i / steps
    const width = Math.max(W * Math.pow(1 - t, taper), TW)
    points.push(polar(cx, cy, R - width, a0 + (a1 - a0) * t))
  }

  // Round head bulb, closing the contour from the inner edge to the outer.
  const head = polar(cx, cy, R - W / 2, a0)
  const headRad = radial(a0)
  const headBack = forward(a0).map((component) => -component)
  const headSteps = 16
  // Walk from the inner point, round the back of the head, to the outer
  // point that closes the contour (so the path never crosses itself).
  for (let i = headSteps - 1; i >= 1; i -= 1) {
    const phi = (Math.PI * i) / headSteps
    points.push([
      head[0] + (W / 2) * (Math.cos(phi) * headRad[0] + Math.sin(phi) * headBack[0]),
      head[1] + (W / 2) * (Math.cos(phi) * headRad[1] + Math.sin(phi) * headBack[1]),
    ])
  }

  return points
}

/** The centre diamond as a closed polygon in the 120-box. */
export function tonPolygon() {
  const c = MARK_CENTER
  const r = TON.radius
  return [
    [c, c - r],
    [c + r, c],
    [c, c + r],
    [c - r, c],
  ]
}

function pathFrom(points, digits = 2) {
  const body = points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x, digits)} ${round(y, digits)}`)
    .join('')
  return `${body}Z`
}

/** SVG path data for every voice, keyed by voice and by tone. */
export function markPaths() {
  const lobes = {}
  for (const lobe of MARK_LOBES) lobes[lobe.key] = pathFrom(lobePolygon(lobe.headAngle))
  return {
    viewBox: `0 0 ${MARK_BOX} ${MARK_BOX}`,
    size: MARK_BOX,
    lobes,
    ton: { cx: MARK_CENTER, cy: MARK_CENTER, radius: TON.radius, path: pathFrom(tonPolygon()) },
    order: MARK_LOBES.map((lobe) => ({ key: lobe.key, tone: lobe.tone })),
  }
}

function boundsOf(points) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const [x, y] of points) {
    minX = Math.min(minX, x)
    minY = Math.min(minY, y)
    maxX = Math.max(maxX, x)
    maxY = Math.max(maxY, y)
  }
  return { minX, minY, maxX, maxY }
}

/**
 * The same drawing in y-up mark units centred on the Tone (default 1000 units
 * across the 120-box), encoded as the contour command streams the 3D pipeline
 * extrudes: [0,x,y] moveTo · [1,x,y] lineTo · [4] close.
 */
export function markOutlines(units = 1000) {
  const scale = units / MARK_BOX
  const toUnits = ([x, y]) => [round((x - MARK_CENTER) * scale, 3), round((MARK_CENTER - y) * scale, 3)]
  const contourOf = (points) => {
    const flat = []
    points.forEach((point, index) => {
      const [x, y] = toUnits(point)
      flat.push(index === 0 ? 0 : 1, x, y)
    })
    flat.push(4)
    return flat
  }

  const lobes = MARK_LOBES.map((lobe) => {
    const polygon = lobePolygon(lobe.headAngle)
    const points = polygon.map(toUnits)
    const box = boundsOf(points)
    return {
      key: lobe.key,
      tone: lobe.tone,
      bbox: {
        minX: round(box.minX, 3),
        minY: round(box.minY, 3),
        maxX: round(box.maxX, 3),
        maxY: round(box.maxY, 3),
      },
      contours: [contourOf(polygon)],
    }
  })

  const tonPoints = tonPolygon().map(toUnits)
  const tonBox = boundsOf(tonPoints)
  const all = lobes.map((lobe) => lobe.bbox)
  const bounds = {
    minX: Math.min(...all.map((box) => box.minX)),
    minY: Math.min(...all.map((box) => box.minY)),
    maxX: Math.max(...all.map((box) => box.maxX)),
    maxY: Math.max(...all.map((box) => box.maxY)),
  }

  return {
    design: 'K3 Dreiklang',
    units,
    bounds,
    center: { x: 0, y: 0 },
    lobes,
    ton: {
      bbox: {
        minX: round(tonBox.minX, 3),
        minY: round(tonBox.minY, 3),
        maxX: round(tonBox.maxX, 3),
        maxY: round(tonBox.maxY, 3),
      },
      contours: [contourOf(tonPolygon())],
    },
  }
}
