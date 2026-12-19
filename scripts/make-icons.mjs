// Builds the K3 icon set from the compact emblem (scripts/lib/k3-mark.mjs).
// The PNGs are generated from that single source on every run — never
// hand-edited.
//
//   npm run icons
//
// Design rules baked in here:
//   · every PNG is full-bleed with no baked rounded corners so Android and iOS
//     can apply their own mask;
//   · the maskable variant keeps the interlocked K3 well inside the 80% safe
//     circle;
//   · the artwork is the compact emblem: cream letterpress K, flame 3 and a
//     saffron crest on the oxblood sun, with quiet engraved rings behind.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { PALETTE, buildEmblemSvg, buildIconSvg } from './lib/k3-mark.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'icons')

await mkdir(outDir, { recursive: true })

const targets = [
  { file: 'icon-512.png', size: 512, svg: buildIconSvg({ contentScale: 0.86 }) },
  { file: 'icon-192.png', size: 192, svg: buildIconSvg({ contentScale: 0.86 }) },
  { file: 'apple-touch-icon.png', size: 180, svg: buildIconSvg({ contentScale: 0.82 }) },
  { file: 'icon-maskable-512.png', size: 512, svg: buildIconSvg({ contentScale: 0.74 }) },
]

for (const target of targets) {
  await sharp(Buffer.from(target.svg))
    .resize(target.size, target.size, { fit: 'fill' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, target.file))
  console.log(`wrote ${target.file} (${target.size}px)`)
}

const faviconSVG = buildEmblemSvg({ plate: true })
await writeFile(path.join(outDir, 'favicon.svg'), `${faviconSVG}\n`, 'utf8')
console.log('wrote favicon.svg (rounded oxblood tile)')

await sharp(Buffer.from(faviconSVG))
  .resize(32, 32, { fit: 'fill' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'favicon-32.png'))
console.log('wrote favicon-32.png (32px)')

// Verify the promised invariants: exact dimensions and opaque full-bleed
// corners (the OS applies its own mask).
for (const { file, size } of targets) {
  const full = path.join(outDir, file)
  const meta = await sharp(full).metadata()
  const { data, info } = await sharp(full)
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true })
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
  `\nicon identity: ${PALETTE.oxblood} sun · ${PALETTE.cream} K · ${PALETTE.flame} 3 · ${PALETTE.saffron} crest`,
)
