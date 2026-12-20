/**
 * Regenerates the encyclopedia index, search bodies, related lookup and lazy
 * detail bundles. Run after any change to src/data/encyclopedia.ts:
 *   npx tsx scripts/build-encyclopedia-index.ts
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { buildArtifacts } from './lib/encyclopediaIndexBuilder'

const files = buildArtifacts()
let written = 0
let unchanged = 0

for (const [path, content] of files) {
  mkdirSync(dirname(path), { recursive: true })
  if (existsSync(path) && readFileSync(path, 'utf8') === content) {
    unchanged += 1
    continue
  }
  writeFileSync(path, content)
  written += 1
}

// Drop stale generated detail bundles so removed types never linger.
const detailsDir = 'src/data/encyclopediaDetails'
try {
  for (const name of readdirSync(detailsDir)) {
    const relative = `${detailsDir}/${name}`
    if (name.endsWith('.generated.ts') && !files.has(relative)) {
      rmSync(relative)
    }
  }
} catch {
  /* directory is created by the loop above */
}

console.log(
  `encyclopedia artifacts: ${files.size} files (${written} written, ${unchanged} unchanged)`,
)
