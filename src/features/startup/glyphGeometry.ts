import {
  ExtrudeGeometry,
  Path,
  Shape,
  Vector2,
  type BufferGeometry,
} from 'three'
import { WORDMARK, type GlyphContour, type GlyphOutline } from './glyphOutlines.generated'

export const GLYPH_KEYS = ['f', '3', 'i'] as const
export type GlyphKey = (typeof GLYPH_KEYS)[number]

export type GlyphFragments = {
  count: number
  origins: Float32Array
  directions: Float32Array
  seeds: Float32Array
  delays: Float32Array
  sizes: Float32Array
}

export type GlyphAsset = {
  key: GlyphKey
  char: string
  geometry: BufferGeometry
  /** Glyph bbox centre in font units, relative to the wordmark centre. */
  offset: { x: number; y: number }
  /** Glyph bbox half-size in font units (used by the heat core falloff). */
  halfSize: { x: number; y: number }
  /** Glyph width in font units (velocity stretch span). */
  width: number
  /**
   * A detached accent mark (the cut dot of the `i`), relative to the glyph
   * pivot and in font units. `null` when the glyph is a single contour.
   */
  accent: { x: number; y: number; halfWidth: number; halfHeight: number } | null
  fragments: GlyphFragments
}

// Extrusion in font units. This is 11.8% of the cap height: cinematic depth,
// never chunky. The bevel is broad enough to catch a specular line.
const DEPTH = 118
const BEVEL_SIZE = 9
const BEVEL_THICKNESS = 13
const BEVEL_SEGMENTS = 3
const CURVE_SEGMENTS = 12

const WORDMARK_CENTER = {
  x: (WORDMARK.bounds.minX + WORDMARK.bounds.maxX) / 2,
  y: (WORDMARK.bounds.minY + WORDMARK.bounds.maxY) / 2,
}

const WORDMARK_WIDTH = WORDMARK.bounds.maxX - WORDMARK.bounds.minX
const WORDMARK_HEIGHT = WORDMARK.bounds.maxY - WORDMARK.bounds.minY

export const WORDMARK_METRICS = {
  width: WORDMARK_WIDTH,
  height: WORDMARK_HEIGHT,
  unitsPerEm: WORDMARK.unitsPerEm,
  minX: WORDMARK.bounds.minX,
  centerX: WORDMARK_CENTER.x,
  centerY: WORDMARK_CENTER.y,
}

function sampleContour(contour: GlyphContour): Vector2[] {
  const points: Vector2[] = []
  let i = 0
  let x = 0
  let y = 0
  while (i < contour.length) {
    const code = contour[i]
    if (code === 0) {
      x = contour[i + 1]
      y = contour[i + 2]
      points.push(new Vector2(x, y))
      i += 3
    } else if (code === 1) {
      x = contour[i + 1]
      y = contour[i + 2]
      points.push(new Vector2(x, y))
      i += 3
    } else if (code === 2) {
      const cx = contour[i + 1]
      const cy = contour[i + 2]
      const nx = contour[i + 3]
      const ny = contour[i + 4]
      for (let s = 1; s <= 8; s += 1) {
        const t = s / 8
        const inv = 1 - t
        points.push(
          new Vector2(
            inv * inv * x + 2 * inv * t * cx + t * t * nx,
            inv * inv * y + 2 * inv * t * cy + t * t * ny,
          ),
        )
      }
      x = nx
      y = ny
      i += 5
    } else if (code === 3) {
      const c1x = contour[i + 1]
      const c1y = contour[i + 2]
      const c2x = contour[i + 3]
      const c2y = contour[i + 4]
      const nx = contour[i + 5]
      const ny = contour[i + 6]
      for (let s = 1; s <= 10; s += 1) {
        const t = s / 10
        const inv = 1 - t
        points.push(
          new Vector2(
            inv * inv * inv * x + 3 * inv * inv * t * c1x + 3 * inv * t * t * c2x + t * t * t * nx,
            inv * inv * inv * y + 3 * inv * inv * t * c1y + 3 * inv * t * t * c2y + t * t * t * ny,
          ),
        )
      }
      x = nx
      y = ny
      i += 7
    } else {
      i += 1
    }
  }
  return points
}

function applyContour(target: Shape | Path, contour: GlyphContour) {
  let i = 0
  while (i < contour.length) {
    const code = contour[i]
    if (code === 0) {
      target.moveTo(contour[i + 1], contour[i + 2])
      i += 3
    } else if (code === 1) {
      target.lineTo(contour[i + 1], contour[i + 2])
      i += 3
    } else if (code === 2) {
      target.quadraticCurveTo(
        contour[i + 1],
        contour[i + 2],
        contour[i + 3],
        contour[i + 4],
      )
      i += 5
    } else if (code === 3) {
      target.bezierCurveTo(
        contour[i + 1],
        contour[i + 2],
        contour[i + 3],
        contour[i + 4],
        contour[i + 5],
        contour[i + 6],
      )
      i += 7
    } else {
      i += 1
    }
  }
  target.closePath()
}

function polygonArea(points: Vector2[]): number {
  let area = 0
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    area += points[j].x * points[i].y - points[i].x * points[j].y
  }
  return Math.abs(area) / 2
}

function pointInPolygon(point: Vector2, polygon: Vector2[]): boolean {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const xi = polygon[i].x
    const yi = polygon[i].y
    const xj = polygon[j].x
    const yj = polygon[j].y
    if (yi > point.y !== yj > point.y) {
      const x = ((xj - xi) * (point.y - yi)) / (yj - yi) + xi
      if (point.x < x) inside = !inside
    }
  }
  return inside
}

function buildShapes(glyph: GlyphOutline): Shape[] {
  const sampled = glyph.contours.map((contour) => ({
    contour,
    points: sampleContour(contour),
    area: polygonArea(sampleContour(contour)),
    holeOf: -1,
  }))

  // Resolve contour nesting so counters would render as holes if a glyph ever
  // had them (the f, 3 and i do not, but the pipeline stays honest).
  sampled.forEach((candidate, index) => {
    if (candidate.points.length < 3) return
    const probe = candidate.points[0]
    let best = -1
    let bestArea = Infinity
    sampled.forEach((other, otherIndex) => {
      if (otherIndex === index || other.points.length < 3) return
      if (other.area < bestArea && pointInPolygon(probe, other.points)) {
        best = otherIndex
        bestArea = other.area
      }
    })
    candidate.holeOf = best
  })

  return sampled
    .filter((entry) => entry.holeOf === -1)
    .map((entry) => {
      const shape = new Shape()
      applyContour(shape, entry.contour)
      sampled.forEach((hole) => {
        if (hole.holeOf === -1 || sampled[hole.holeOf] !== entry) return
        const path = new Path()
        applyContour(path, hole.contour)
        shape.holes.push(path)
      })
      return shape
    })
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type ContourBounds = { minX: number; minY: number; maxX: number; maxY: number }

function contourBounds(contour: GlyphContour): ContourBounds {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const include = (x: number, y: number) => {
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
  }
  let i = 0
  while (i < contour.length) {
    const code = contour[i]
    if (code === 0 || code === 1) {
      include(contour[i + 1], contour[i + 2])
      i += 3
    } else if (code === 2) {
      include(contour[i + 1], contour[i + 2])
      include(contour[i + 3], contour[i + 4])
      i += 5
    } else if (code === 3) {
      include(contour[i + 1], contour[i + 2])
      include(contour[i + 3], contour[i + 4])
      include(contour[i + 5], contour[i + 6])
      i += 7
    } else {
      i += 1
    }
  }
  return { minX, minY, maxX, maxY }
}

/**
 * Finds the detached accent contour above the main body (the dot of the `i`),
 * so the shader can colour it copper and let it move a beat behind the stem.
 */
function findAccent(
  glyph: GlyphOutline,
  pivotX: number,
  pivotY: number,
): GlyphAsset['accent'] {
  if (glyph.contours.length < 2) return null
  const bounds = glyph.contours.map((contour) => contourBounds(contour))
  let main = 0
  let mainArea = -1
  bounds.forEach((box, index) => {
    const area = (box.maxX - box.minX) * (box.maxY - box.minY)
    if (area > mainArea) {
      mainArea = area
      main = index
    }
  })
  for (let index = 0; index < bounds.length; index += 1) {
    if (index === main) continue
    const box = bounds[index]
    if (box.minY <= bounds[main].maxY) continue
    return {
      x: (box.minX + box.maxX) / 2 - pivotX,
      y: (box.minY + box.maxY) / 2 - pivotY,
      halfWidth: (box.maxX - box.minX) / 2,
      halfHeight: (box.maxY - box.minY) / 2,
    }
  }
  return null
}

function buildFragments(glyph: GlyphOutline, index: number): GlyphFragments {
  const count = 34
  const random = mulberry32(0x9e3779b9 ^ (index * 2654435761))
  const outline: Vector2[] = []

  for (const shape of buildShapes(glyph)) {
    outline.push(...shape.getPoints(3))
    for (const hole of shape.holes) outline.push(...hole.getPoints(3))
  }
  if (outline.length === 0) outline.push(new Vector2(0, 0))

  const centerX = glyph.bbox ? (glyph.bbox.minX + glyph.bbox.maxX) / 2 : 0
  const centerY = glyph.bbox ? (glyph.bbox.minY + glyph.bbox.maxY) / 2 : 0

  const origins = new Float32Array(count * 3)
  const directions = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const delays = new Float32Array(count)
  const sizes = new Float32Array(count)

  for (let i = 0; i < count; i += 1) {
    const point = outline[Math.floor(random() * outline.length)]
    const jitterX = (random() - 0.5) * 16
    const jitterY = (random() - 0.5) * 16
    origins[i * 3] = point.x + jitterX - centerX
    origins[i * 3 + 1] = point.y + jitterY - centerY
    origins[i * 3 + 2] = (random() - 0.5) * DEPTH

    const outwardX = point.x + jitterX - centerX
    const outwardY = point.y + jitterY - centerY
    const length = Math.hypot(outwardX, outwardY) || 1
    const speed = 26 + random() * 74
    directions[i * 3] = (outwardX / length) * speed
    directions[i * 3 + 1] = (outwardY / length) * speed
    directions[i * 3 + 2] = (random() - 0.5) * 46

    seeds[i] = random()
    delays[i] = random() * 0.42
    sizes[i] = 0.9 + random() * 1.9
  }

  return { count, origins, directions, seeds, delays, sizes }
}

/** Builds the three independent extruded glyph assets for one scene. */
export function buildGlyphAssets(): GlyphAsset[] {
  return WORDMARK.glyphs.map((glyph, index) => {
    const shapes = buildShapes(glyph)
    const geometry = new ExtrudeGeometry(shapes, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: BEVEL_THICKNESS,
      bevelSize: BEVEL_SIZE,
      bevelSegments: BEVEL_SEGMENTS,
      curveSegments: CURVE_SEGMENTS,
      steps: 1,
    })

    // The mesh is positioned at its glyph centre (offset from the wordmark
    // centre below), so the geometry itself must be centred on that pivot.
    // Translating by the wordmark centre here would shift each glyph twice.
    const bboxEarly = glyph.bbox
    const pivotX = bboxEarly ? (bboxEarly.minX + bboxEarly.maxX) / 2 : WORDMARK_CENTER.x
    const pivotY = bboxEarly ? (bboxEarly.minY + bboxEarly.maxY) / 2 : WORDMARK_CENTER.y
    geometry.translate(-pivotX, -pivotY, 0)
    geometry.computeBoundingBox()
    const box = geometry.boundingBox!
    geometry.translate(0, 0, -(box.min.z + box.max.z) / 2)
    geometry.computeBoundingBox()
    geometry.computeBoundingSphere()

    const bbox = glyph.bbox ?? {
      minX: WORDMARK.bounds.minX,
      minY: WORDMARK.bounds.minY,
      maxX: WORDMARK.bounds.maxX,
      maxY: WORDMARK.bounds.maxY,
    }
    const centerX = (bbox.minX + bbox.maxX) / 2
    const centerY = (bbox.minY + bbox.maxY) / 2

    return {
      key: GLYPH_KEYS[index],
      char: glyph.char,
      geometry,
      offset: {
        x: centerX - WORDMARK_CENTER.x,
        y: centerY - WORDMARK_CENTER.y,
      },
      halfSize: {
        x: Math.max(1, (bbox.maxX - bbox.minX) / 2),
        y: Math.max(1, (bbox.maxY - bbox.minY) / 2),
      },
      width: bbox.maxX - bbox.minX,
      accent: findAccent(glyph, pivotX, pivotY),
      fragments: buildFragments(glyph, index),
    }
  })
}
