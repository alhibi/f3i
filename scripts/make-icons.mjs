import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as fontkitNS from 'fontkit'
import sharp from 'sharp'

const fontkit = fontkitNS.default ?? fontkitNS
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'icons')
const fontPath = path.join(
  root,
  'public',
  'fonts',
  'thmanyah-serif-display-Bold.woff2',
)

const PAPER = '#F3EDE2'
const GOLD = '#A47F45'
const RED = '#A1312A'

const font = fontkit.openSync(fontPath)
const run = font.layout('جُ')

let pen = 0
let minX = Infinity
let minY = Infinity
let maxX = -Infinity
let maxY = -Infinity
const parts = []

for (let i = 0; i < run.glyphs.length; i += 1) {
  const glyph = run.glyphs[i]
  const position = run.positions[i]
  const gx = pen + (position.xOffset ?? 0)
  const gy = position.yOffset ?? 0
  const box = glyph.bbox

  if (box) {
    minX = Math.min(minX, gx + box.minX)
    minY = Math.min(minY, gy + box.minY)
    maxX = Math.max(maxX, gx + box.maxX)
    maxY = Math.max(maxY, gy + box.maxY)
  }

  parts.push(
    `<path d="${glyph.path.toSVG()}" transform="translate(${gx.toFixed(2)} ${gy.toFixed(2)})"/>`,
  )
  pen += position.xAdvance
}

console.log(
  `glyph box: ${minX.toFixed(1)} ${minY.toFixed(1)} ${maxX.toFixed(1)} ${maxY.toFixed(1)}  advance=${pen.toFixed(1)}`,
)

function buildSVG({ contentScale = 1, rounded = true, frame = true } = {}) {
  const boxW = 306 * contentScale
  const boxH = 300 * contentScale
  const scale = Math.min(boxW / (maxX - minX), boxH / (maxY - minY))
  const centerX = 256
  const centerY = 232
  const tx = centerX - scale * ((minX + maxX) / 2)
  const ty = centerY + scale * ((minY + maxY) / 2)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#262018"/>
      <stop offset="0.55" stop-color="#1D1812"/>
      <stop offset="1" stop-color="#14100C"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.2"/>
      <stop offset="0.55" stop-color="${GOLD}" stop-opacity="0.05"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" ${rounded ? 'rx="112"' : ''} fill="url(#bg)"/>
  <circle cx="256" cy="150" r="250" fill="url(#glow)"/>
  ${
    frame
      ? `<rect x="23" y="23" width="466" height="466" rx="96" fill="none" stroke="${GOLD}" stroke-opacity="0.32" stroke-width="1.4"/>`
      : ''
  }
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)} ${(-scale).toFixed(4)})" fill="${PAPER}">
    ${parts.join('\n    ')}
  </g>
  <rect x="226" y="404" width="60" height="3" rx="1.5" fill="${GOLD}"/>
  <circle cx="256" cy="429" r="6.5" fill="${RED}"/>
</svg>`
}

await mkdir(outDir, { recursive: true })

const targets = [
  {
    file: 'icon-512.png',
    size: 512,
    svg: buildSVG(),
  },
  {
    file: 'icon-192.png',
    size: 192,
    svg: buildSVG(),
  },
  {
    file: 'icon-maskable-512.png',
    size: 512,
    svg: buildSVG({ contentScale: 0.94, rounded: false, frame: false }),
  },
  {
    file: 'apple-touch-icon.png',
    size: 180,
    svg: buildSVG({ contentScale: 0.94, rounded: false, frame: false }),
  },
]

for (const target of targets) {
  await sharp(Buffer.from(target.svg))
    .resize(target.size, target.size)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, target.file))
  console.log(`wrote ${target.file}`)
}

await sharp(Buffer.from(buildSVG())).resize(32, 32).png().toFile(
  path.join(outDir, 'favicon-32.png'),
)

await writeFile(
  path.join(outDir, 'favicon.svg'),
  buildSVG().replace('width="512" height="512"', 'width="64" height="64"'),
  'utf8',
)

console.log('wrote favicon.svg')
