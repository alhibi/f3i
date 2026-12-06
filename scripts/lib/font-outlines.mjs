// Build-time typography extraction shared by scripts/make-glyphs.mjs and
// scripts/make-icons.mjs. Uses the existing self-hosted Thmanyah font files
// (Thmanyah Font License — https://font.thmanyah.com/licenses).
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as fontkitNS from 'fontkit'

const fontkit = fontkitNS.default ?? fontkitNS
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export const FONT_DIR = path.join(root, 'public', 'fonts')
export function fontPath(weight = 'Medium') {
  return path.join(FONT_DIR, `thmanyah-sans-${weight}.woff2`)
}

const COMMAND_CODE = {
  moveTo: 0,
  lineTo: 1,
  quadraticCurveTo: 2,
  bezierCurveTo: 3,
  closePath: 4,
}

/**
 * Convert a fontkit path into compact numeric contour commands:
 *   [0, x, y] moveTo · [1, x, y] lineTo · [2, cx, cy, x, y] quadratic
 *   [3, c1x, c1y, c2x, c2y, x, y] cubic · [4] closePath
 * Coordinates stay in font units (y grows upwards), already offset by the
 * layout pen position so the whole wordmark shares one coordinate space.
 */
export function layoutWordmark(text, { weight = 'Medium' } = {}) {
  const font = fontkit.openSync(fontPath(weight))
  const run = font.layout(text)
  const glyphs = []
  let pen = 0

  for (let i = 0; i < run.glyphs.length; i += 1) {
    const glyph = run.glyphs[i]
    const position = run.positions[i]
    const dx = pen + (position.xOffset ?? 0)
    const dy = position.yOffset ?? 0
    const contours = []
    let current = null

    for (const command of glyph.path.commands) {
      const code = COMMAND_CODE[command.command]
      if (code === undefined) continue
      const args = command.args.map((value) => Number(value.toFixed(3)))

      if (code === 0) {
        current = [0, args[0] + dx, args[1] + dy]
        contours.push(current)
      } else if (code === 4) {
        current = null
      } else if (current) {
        if (code === 1) current.push(1, args[0] + dx, args[1] + dy)
        else if (code === 2) current.push(2, args[0] + dx, args[1] + dy, args[2] + dx, args[3] + dy)
        else
          current.push(
            3,
            args[0] + dx,
            args[1] + dy,
            args[2] + dx,
            args[3] + dy,
            args[4] + dx,
            args[5] + dy,
          )
      }
    }

    const box = glyph.bbox
    glyphs.push({
      char: text[i] ?? '',
      advance: round(position.xAdvance),
      x: round(dx),
      y: round(dy),
      contours: contours.filter((contour) => contour.length >= 7),
      bbox: box
        ? {
            minX: round(box.minX + dx),
            minY: round(box.minY + dy),
            maxX: round(box.maxX + dx),
            maxY: round(box.maxY + dy),
          }
        : null,
    })
    pen += position.xAdvance
  }

  const boxes = glyphs.map((glyph) => glyph.bbox).filter(Boolean)
  const bounds = {
    minX: Math.min(...boxes.map((box) => box.minX)),
    minY: Math.min(...boxes.map((box) => box.minY)),
    maxX: Math.max(...boxes.map((box) => box.maxX)),
    maxY: Math.max(...boxes.map((box) => box.maxY)),
  }

  return {
    text,
    weight,
    unitsPerEm: font.unitsPerEm,
    advance: round(pen),
    bounds,
    glyphs,
  }
}

function round(value) {
  return Number(value.toFixed(3))
}

function fmt(value) {
  return Number(value).toFixed(2)
}

/** SVG path data for one contour command list. */
export function contourToPathData(contour) {
  let d = ''
  let i = 0
  while (i < contour.length) {
    const code = contour[i]
    if (code === 0) {
      d += `M${fmt(contour[i + 1])} ${fmt(contour[i + 2])}`
      i += 3
    } else if (code === 1) {
      d += `L${fmt(contour[i + 1])} ${fmt(contour[i + 2])}`
      i += 3
    } else if (code === 2) {
      d += `Q${fmt(contour[i + 1])} ${fmt(contour[i + 2])} ${fmt(contour[i + 3])} ${fmt(contour[i + 4])}`
      i += 5
    } else if (code === 3) {
      d += `C${fmt(contour[i + 1])} ${fmt(contour[i + 2])} ${fmt(contour[i + 3])} ${fmt(contour[i + 4])} ${fmt(contour[i + 5])} ${fmt(contour[i + 6])}`
      i += 7
    } else {
      d += 'Z'
      i += 1
    }
  }
  return `${d}Z`.replace(/ZZ$/, 'Z')
}

/**
 * Wordmark as a single SVG path group, measured against the layout bounds.
 * The caller supplies a transform (translate + scale) in font units.
 */
export function wordmarkPathData(geometry) {
  const parts = []
  for (const glyph of geometry.glyphs) {
    for (const contour of glyph.contours) parts.push(contourToPathData(contour))
  }
  return parts.join(' ')
}

export function layoutMetrics(geometry) {
  const width = geometry.bounds.maxX - geometry.bounds.minX
  const height = geometry.bounds.maxY - geometry.bounds.minY
  return { width, height }
}
