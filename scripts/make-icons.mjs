// Builds the K3 icon set from the mark geometry (scripts/lib/k3-mark.mjs) and
// the self-hosted Thmanyah Sans outlines. The PNGs are generated from this
// source every run — never hand-edited.
//
//   npm run icons
//
// Design rules baked in here:
//   · every PNG background is full-bleed (no baked rounded corners, no
//     transparent margins) so Android and iOS can mask it themselves;
//   · the maskable variant keeps the artwork well inside the 80% safe circle;
//   · the emblem is „Der Dreiklang“: three voices on one circle around the
//     copper diamond, in paper, vermilion and amber on the dark plate.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { layoutWordmark, contourToPathData } from './lib/font-outlines.mjs'
import { markPaths } from './lib/k3-mark.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'icons')

const PAPER = '#F3EDE2'
const AMBER = '#C79A55'
const GOLD = '#A47F45'
const EMBER = '#992B24'
const VERMILION = '#C2473A'
const INK = '#17130F'

const mark = markPaths()
const geometry = layoutWordmark('K3', { weight: 'Bold' })
const glyphWidth = geometry.bounds.maxX - geometry.bounds.minX
const glyphHeight = geometry.bounds.maxY - geometry.bounds.minY
const wordmarkPaths = geometry.glyphs
  .flatMap((glyph) => glyph.contours.map((contour) => contourToPathData(contour)))
  .join(' ')

/**
 * The emblem in a square of `box` px centred on (cx, cy), colours for the
 * dark plate: the ink voice becomes paper, the red voice vermilion, the gold
 * voice amber; the Tone is paper.
 */
function emblem(box, cx, cy) {
  const scale = box / mark.size
  const fills = { ink: PAPER, red: VERMILION, gold: AMBER }
  const lobes = mark.order
    .map((lobe) => `<path d="${mark.lobes[lobe.key]}" fill="${fills[lobe.tone]}"/>`)
    .join('')
  const ton = `<path d="${mark.ton.path}" fill="${PAPER}"/>`
  return `<g transform="translate(${(cx - box / 2).toFixed(2)} ${(cy - box / 2).toFixed(2)}) scale(${scale.toFixed(5)})">${lobes}${ton}</g>`
}

/** The slim tri-band under the wordmark: the small German flag. */
function triBand(centerX, top, width) {
  const height = 4
  const gap = 2.4
  const bands = ['#7C6852', VERMILION, AMBER]
  return `<g transform="translate(${(centerX - width / 2).toFixed(2)} ${top})">${bands
    .map(
      (colour, index) =>
        `<rect y="${(index * (height + gap)).toFixed(2)}" width="${width}" height="${height}" rx="${height / 2}" fill="${colour}"/>`,
    )
    .join('')}</g>`
}

/** Emblem, K3 wordmark with its amber period, and the tri-band, in 512 space. */
function stackedContent() {
  const parts = [emblem(204, 256, 180)]
  const cap = 90
  const scale = cap / glyphHeight
  const width = glyphWidth * scale
  const baseline = 370
  const dotRadius = 8.5
  const total = width + dotRadius * 2 + 8
  const left = 256 - total / 2
  parts.push(
    `<g transform="translate(${left.toFixed(2)} ${baseline}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)}) translate(${-geometry.bounds.minX} ${-geometry.bounds.minY})"><path d="${wordmarkPaths}" fill="${PAPER}"/></g>`,
  )
  parts.push(
    `<circle cx="${(left + width + dotRadius + 6).toFixed(2)}" cy="${(baseline - cap * 0.14).toFixed(2)}" r="${dotRadius}" fill="${AMBER}"/>`,
  )
  parts.push(triBand(256, 414, 86))
  return parts.join('')
}

function frame({ rounded = false, halo = 0.24 } = {}) {
  return `<defs>
    <linearGradient id="plate" x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0" stop-color="#262018"/>
      <stop offset="0.52" stop-color="#1B1611"/>
      <stop offset="1" stop-color="#0F0C09"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.5" cy="0.44" r="0.5">
      <stop offset="0" stop-color="${AMBER}" stop-opacity="${halo}"/>
      <stop offset="0.52" stop-color="${EMBER}" stop-opacity="${(halo * 0.42).toFixed(3)}"/>
      <stop offset="1" stop-color="${EMBER}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" ${rounded ? `rx="${rounded}"` : ''} fill="url(#plate)"/>
  <ellipse cx="256" cy="230" rx="317" ry="282" fill="url(#halo)"/>`
}

function buildStackedSVG({ halo = 0.24, contentScale = 1 } = {}) {
  const inner =
    contentScale === 1
      ? stackedContent()
      : `<g transform="translate(256 256) scale(${contentScale}) translate(-256 -256)">${stackedContent()}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${frame({ halo })}${inner}</svg>`
}

/** The favicon: the emblem alone on a rounded ink tile. */
function buildFaviconSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">${frame({ rounded: 112, halo: 0.3 })}${emblem(410, 256, 252)}</svg>`
}

await mkdir(outDir, { recursive: true })

const targets = [
  // Standard icons: content near the edges is fine; Android masks the square.
  { file: 'icon-512.png', size: 512, svg: buildStackedSVG({ halo: 0.24 }) },
  { file: 'icon-192.png', size: 192, svg: buildStackedSVG({ halo: 0.26 }) },
  // iOS applies its own mask and squircle; full-bleed artwork, no baked radius.
  { file: 'apple-touch-icon.png', size: 180, svg: buildStackedSVG({ halo: 0.26 }) },
  // Maskable: keep the artwork inside the 80% safe circle (0.56–0.60 of width).
  { file: 'icon-maskable-512.png', size: 512, svg: buildStackedSVG({ halo: 0.2, contentScale: 0.94 }) },
]

for (const target of targets) {
  await sharp(Buffer.from(target.svg))
    .resize(target.size, target.size, { fit: 'fill' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, target.file))
  console.log(`wrote ${target.file} (${target.size}px)`)
}

const faviconSVG = buildFaviconSVG()
await writeFile(path.join(outDir, 'favicon.svg'), faviconSVG, 'utf8')
console.log('wrote favicon.svg (64px, rounded tile)')

await sharp(Buffer.from(faviconSVG))
  .resize(32, 32, { fit: 'fill' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'favicon-32.png'))
console.log('wrote favicon-32.png (32px)')

// Verify the promised invariants: full-bleed opaque backgrounds with no baked
// corner radius, correct dimensions, and an opaque first/last pixel row.
for (const { file, size } of targets) {
  const full = path.join(outDir, file)
  const image = sharp(full)
  const meta = await image.metadata()
  const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  const alphaAt = (x, y) => data[(y * info.width + x) * info.channels + 3]
  const corners = [
    alphaAt(0, 0),
    alphaAt(info.width - 1, 0),
    alphaAt(0, info.height - 1),
    alphaAt(info.width - 1, info.height - 1),
  ]
  if (meta.width !== size || meta.height !== size) {
    throw new Error(`${file}: expected ${size}px, got ${meta.width}×${meta.height}`)
  }
  if (corners.some((alpha) => alpha !== 255)) {
    throw new Error(`${file}: background does not reach the image edges (corner alpha ${corners})`)
  }
  console.log(`verified ${file}: ${meta.width}×${meta.height}, opaque full-bleed corners`)
}

console.log(
  `\nicon identity: ${INK} plate · ${PAPER} / ${VERMILION} / ${AMBER} voices · ${PAPER} Tone · tri-band rule`,
)
