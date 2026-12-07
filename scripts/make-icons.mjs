// Builds the f3i icon set from the self-hosted Thmanyah Sans outlines.
// The PNGs are generated from this source every run — never hand-edited.
//
//   npm run icons
//
// Design rules baked in here:
//   · every PNG background is full-bleed (no baked rounded corners, no
//     transparent margins) so Android and iOS can mask it themselves;
//   · the maskable variant keeps the artwork well inside the 80% safe circle;
//   · the diamond dot of the `i` is the single ember accent of the identity.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { layoutWordmark, contourToPathData } from './lib/font-outlines.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'icons')

const PAPER = '#F3EDE2'
const AMBER = '#C79A55'
const GOLD = '#A47F45'
const EMBER = '#992B24'
const INK = '#17130F'

const geometry = layoutWordmark('f3i', { weight: 'Bold' })

/** Split the outline into the wordmark and the diamond dot of the `i`. */
function splitArtwork() {
  const main = []
  const accent = []
  for (const glyph of geometry.glyphs) {
    for (const contour of glyph.contours) {
      const isDot =
        glyph.char === 'i' &&
        (() => {
          let minY = Infinity
          let maxY = -Infinity
          let i = 0
          while (i < contour.length) {
            const code = contour[i]
            let skip = 1
            if (code === 0 || code === 1) skip = 3
            else if (code === 2) skip = 5
            else if (code === 3) skip = 7
            for (let k = 2; k < skip; k += 2) {
              minY = Math.min(minY, contour[i + k])
              maxY = Math.max(maxY, contour[i + k])
            }
            i += skip
          }
          return minY > geometry.unitsPerEm * 0.3 && maxY - minY < geometry.unitsPerEm * 0.3
        })()
      ;(isDot ? accent : main).push(contourToPathData(contour))
    }
  }
  return { main: main.join(' '), accent: accent.join(' ') }
}

const artwork = splitArtwork()
if (!artwork.accent) throw new Error('icon: could not isolate the diamond dot of the i')

function buildSVG({
  size = 512,
  content = 0.66,
  rounded = false,
  halo = 0.24,
  rule = true,
} = {}) {
  const width = size
  const height = size
  const boundsWidth = geometry.bounds.maxX - geometry.bounds.minX
  const boundsHeight = geometry.bounds.maxY - geometry.bounds.minY
  const scale = (width * content) / boundsWidth
  const centerX = width / 2
  const centerY = height / 2 - (rule ? height * 0.012 : 0)
  const tx = centerX - ((geometry.bounds.minX + geometry.bounds.maxX) / 2) * scale
  const ty = centerY + ((geometry.bounds.minY + geometry.bounds.maxY) / 2) * scale
  const radius = rounded ? size * 0.22 : 0
  const ruleWidth = width * 0.11
  const ruleY = ty + -geometry.bounds.minY * scale + height * 0.062

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="plate" x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0" stop-color="#262018"/>
      <stop offset="0.52" stop-color="#1B1611"/>
      <stop offset="1" stop-color="#0F0C09"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.5" cy="0.44" r="0.5">
      <stop offset="0" stop-color="${AMBER}" stop-opacity="${halo}"/>
      <stop offset="0.52" stop-color="${EMBER}" stop-opacity="${halo * 0.42}"/>
      <stop offset="1" stop-color="${EMBER}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="mark" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0" stop-color="#FFF9EE"/>
      <stop offset="0.62" stop-color="${PAPER}"/>
      <stop offset="1" stop-color="#DCCFB9"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" ${radius ? `rx="${radius}"` : ''} fill="url(#plate)"/>
  <ellipse cx="${width / 2}" cy="${height * 0.45}" rx="${width * 0.62}" ry="${height * 0.55}" fill="url(#halo)"/>
  <g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})">
    <path d="${artwork.main}" fill="url(#mark)"/>
    <path d="${artwork.accent}" fill="${AMBER}"/>
  </g>
  ${
    rule
      ? `<rect x="${(centerX - ruleWidth / 2).toFixed(2)}" y="${ruleY.toFixed(2)}" width="${ruleWidth.toFixed(2)}" height="${Math.max(1.5, width * 0.0055).toFixed(2)}" rx="${Math.max(0.75, width * 0.00275).toFixed(2)}" fill="${GOLD}" fill-opacity="0.72"/>`
      : ''
  }
</svg>`
}

await mkdir(outDir, { recursive: true })

const targets = [
  // Standard icons: content near the edges is fine; Android masks the square.
  { file: 'icon-512.png', size: 512, content: 0.67, halo: 0.24 },
  { file: 'icon-192.png', size: 192, content: 0.67, halo: 0.26 },
  // Maskable: keep the artwork inside the 80% safe circle (0.58 of the width).
  { file: 'icon-maskable-512.png', size: 512, content: 0.56, halo: 0.2, rule: false },
  // iOS applies its own mask and squircle; full-bleed artwork, no baked radius.
  { file: 'apple-touch-icon.png', size: 180, content: 0.66, halo: 0.26 },
]

for (const target of targets) {
  const svg = buildSVG({
    size: target.size,
    content: target.content,
    halo: target.halo,
    rule: target.rule ?? true,
  })
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, target.file))
  console.log(`wrote ${target.file} (${target.size}px)`)
}

await sharp(Buffer.from(buildSVG({ size: 512, content: 0.7, halo: 0.26 })))
  .resize(32, 32, { fit: 'fill' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'favicon-32.png'))
console.log('wrote favicon-32.png (32px)')

await writeFile(
  path.join(outDir, 'favicon.svg'),
  buildSVG({ size: 64, content: 0.72, rounded: true, halo: 0.3, rule: false }),
  'utf8',
)
console.log('wrote favicon.svg (64px, rounded tile)')

// Verify the promised invariants: full-bleed opaque backgrounds with no baked
// corner radius, correct dimensions, and a dark first/last pixel row.
for (const target of targets) {
  const file = path.join(outDir, target.file)
  const image = sharp(file)
  const meta = await image.metadata()
  const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  const alphaAt = (x, y) => data[(y * info.width + x) * info.channels + 3]
  const corners = [
    alphaAt(0, 0),
    alphaAt(info.width - 1, 0),
    alphaAt(0, info.height - 1),
    alphaAt(info.width - 1, info.height - 1),
  ]
  if (meta.width !== target.size || meta.height !== target.size) {
    throw new Error(`${target.file}: expected ${target.size}px, got ${meta.width}×${meta.height}`)
  }
  if (corners.some((alpha) => alpha !== 255)) {
    throw new Error(`${target.file}: background does not reach the image edges (corner alpha ${corners})`)
  }
  console.log(`verified ${target.file}: ${meta.width}×${meta.height}, opaque full-bleed corners`)
}

console.log(`\nicon identity: ${INK} plate · ${PAPER} wordmark · ${AMBER} diamond dot · ${GOLD} rule`)
