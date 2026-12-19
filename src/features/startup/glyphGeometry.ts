import {
  ExtrudeGeometry,
  Path,
  Shape,
  Vector2,
  type BufferGeometry,
} from 'three'
import {
  MARK_OUTLINE,
  type GlyphContour,
  type MarkToneName,
} from './glyphOutlines.generated'

/**
 * The three voices of the K3 mark («Der Dreiklang»). The start-up cinematic
 * plays these three bodies and the Tone (the copper diamond at the centre);
 * at home they rest exactly where the flat mark puts them, so the handoff to
 * the DOM mark is seamless.
 */
export const GLYPH_KEYS = ['klang', 'kontext', 'kultur'] as const
export type GlyphKey = (typeof GLYPH_KEYS)[number]
export type { MarkToneName }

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
  tone: MarkToneName
  geometry: BufferGeometry
  /** Lobe bbox centre in mark units, relative to the Tone (mark centre). */
  offset: { x: number; y: number }
  /** Lobe bbox half-size in mark units (used by the heat core falloff). */
  halfSize: { x: number; y: number }
  /** Lobe width in mark units (velocity stretch span). */
  width: number
  fragments: GlyphFragments
}

/** The Tone: a small copper diamond that sits at the mark centre. */
export type TonAsset = {
  geometry: BufferGeometry
  offset: { x: number; y: number }
  halfSize: { x: number; y: number }
  fragments: GlyphFragments
}

// Extrusion in mark units (the mark is 1000 units across). The depth is
// generous enough to read as a solid body when a voice banks, but never
// chunky; the bevel is broad enough to catch a specular line.
const DEPTH = 104
const BEVEL_SIZE = 9
const BEVEL_THICKNESS = 13
const BEVEL_SEGMENTS = 3
const CURVE_SEGMENTS = 12
const TON_DEPTH = 76
const TON_BEVEL_SIZE = 7
const TON_BEVEL_THICKNESS = 10
const TON_FRAGMENT_COUNT = 16

const MARK_CENTER = MARK_OUTLINE.center
const MARK_WIDTH = MARK_OUTLINE.bounds.maxX - MARK_OUTLINE.bounds.minX
const MARK_HEIGHT = MARK_OUTLINE.bounds.maxY - MARK_OUTLINE.bounds.minY

export const MARK_METRICS = {
  width: MARK_WIDTH,
  height: MARK_HEIGHT,
  unitsPerEm: MARK_OUTLINE.units,
  minX: MARK_OUTLINE.bounds.minX - MARK_CENTER.x,
  centerX: MARK_CENTER.x,
  centerY: MARK_CENTER.y,
}

function sampleContour(contour: GlyphContour): Vector2[] {
  const points: Vector2[] = []
  let i = 0
  let x = 0
  let y = 0
  while (i < contour.length) {
    const code = contour[i]
    if (code === 0 || code === 1) {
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

function buildShapes(contours: readonly GlyphContour[]): Shape[] {
  const sampled = contours.map((contour) => {
    const points = sampleContour(contour)
    return {
      contour,
      points,
      area: polygonArea(points),
      holeOf: -1,
    }
  })

  // Resolve contour nesting so counters render as holes if a contour ever
  // carried one (the mark's lobes are single closed outlines, but the
  // pipeline stays honest).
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

type MarkBox = { minX: number; minY: number; maxX: number; maxY: number }

function squareBox(box: MarkBox): MarkBox {
  const cx = (box.minX + box.maxX) / 2
  const cy = (box.minY + box.maxY) / 2
  const half = Math.max(box.maxX - box.minX, box.maxY - box.minY) / 2
  return { minX: cx - half, minY: cy - half, maxX: cx + half, maxY: cy + half }
}

function buildFragments(
  contours: readonly GlyphContour[],
  bbox: MarkBox,
  index: number,
  count: number,
): GlyphFragments {
  const random = mulberry32(0x9e3779b9 ^ (index * 2654435761))
  const outline: Vector2[] = []

  for (const shape of buildShapes(contours)) {
    outline.push(...shape.getPoints(3))
    for (const hole of shape.holes) outline.push(...hole.getPoints(3))
  }
  if (outline.length === 0) outline.push(new Vector2(0, 0))

  const centerX = (bbox.minX + bbox.maxX) / 2
  const centerY = (bbox.minY + bbox.maxY) / 2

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

function extrude(
  contours: readonly GlyphContour[],
  bbox: MarkBox,
  depth: number,
  bevelSize: number,
  bevelThickness: number,
): BufferGeometry {
  const shapes = buildShapes(contours)
  const geometry = new ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: BEVEL_SEGMENTS,
    curveSegments: CURVE_SEGMENTS,
    steps: 1,
  })

  // The mesh is positioned at the body's own bbox centre (offset from the
  // Tone below), so the geometry itself must be centred on that pivot.
  const pivotX = (bbox.minX + bbox.maxX) / 2
  const pivotY = (bbox.minY + bbox.maxY) / 2
  geometry.translate(-pivotX, -pivotY, 0)
  geometry.computeBoundingBox()
  const box = geometry.boundingBox!
  geometry.translate(0, 0, -(box.min.z + box.max.z) / 2)
  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()
  return geometry
}

/** Builds the three independent extruded voice bodies for one scene. */
export function buildGlyphAssets(): GlyphAsset[] {
  return MARK_OUTLINE.lobes.map((lobe, index) => {
    const bbox = lobe.bbox
    const centerX = (bbox.minX + bbox.maxX) / 2
    const centerY = (bbox.minY + bbox.maxY) / 2
    return {
      key: lobe.key,
      tone: lobe.tone,
      geometry: extrude(lobe.contours, bbox, DEPTH, BEVEL_SIZE, BEVEL_THICKNESS),
      offset: {
        x: centerX - MARK_CENTER.x,
        y: centerY - MARK_CENTER.y,
      },
      halfSize: {
        x: Math.max(1, (bbox.maxX - bbox.minX) / 2),
        y: Math.max(1, (bbox.maxY - bbox.minY) / 2),
      },
      width: bbox.maxX - bbox.minX,
      fragments: buildFragments(lobe.contours, squareBox(bbox), index, 34),
    }
  })
}

/** Builds the Tone: the small copper diamond at the centre of the mark. */
export function buildTonAsset(): TonAsset {
  const bbox = MARK_OUTLINE.ton.bbox
  return {
    geometry: extrude(
      MARK_OUTLINE.ton.contours,
      bbox,
      TON_DEPTH,
      TON_BEVEL_SIZE,
      TON_BEVEL_THICKNESS,
    ),
    offset: {
      x: (bbox.minX + bbox.maxX) / 2 - MARK_CENTER.x,
      y: (bbox.minY + bbox.maxY) / 2 - MARK_CENTER.y,
    },
    halfSize: {
      x: Math.max(1, (bbox.maxX - bbox.minX) / 2),
      y: Math.max(1, (bbox.maxY - bbox.minY) / 2),
    },
    fragments: buildFragments(MARK_OUTLINE.ton.contours, squareBox(bbox), 3, TON_FRAGMENT_COUNT),
  }
}
