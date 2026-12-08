import { ENCYCLOPEDIA_ENTRIES } from '../src/data/encyclopedia'
import { dialogueUsesEntry } from '../src/lib/encyclopediaLanguage'
import type { EncyclopediaType } from '../src/lib/encyclopediaTypes'

const args = process.argv.slice(2)
const typeArg =
  args.find((arg) => arg.startsWith('--type='))?.slice('--type='.length) ??
  args.find((arg) => !arg.startsWith('--'))
const idArg = args.find((arg) => arg.startsWith('--id='))?.slice('--id='.length)
const json = args.includes('--json')

const entries = ENCYCLOPEDIA_ENTRIES.filter((entry) => {
  if (typeArg && entry.type !== typeArg) return false
  if (idArg && entry.id !== idArg) return false
  return true
})

const bad = entries.filter((entry) => !dialogueUsesEntry(entry))
const byType = new Map<EncyclopediaType, { total: number; bad: number }>()
for (const entry of entries) {
  const row = byType.get(entry.type) ?? { total: 0, bad: 0 }
  row.total += 1
  if (!dialogueUsesEntry(entry)) row.bad += 1
  byType.set(entry.type, row)
}

if (json) {
  console.log(
    JSON.stringify(
      bad.map((entry) => ({
        id: entry.id,
        type: entry.type,
        de: entry.de,
        dialogue: entry.dialogue,
      })),
      null,
      2,
    ),
  )
} else {
  for (const entry of bad) {
    console.log(`\n${entry.id}  [${entry.type}]  ${entry.de}`)
    for (const line of entry.dialogue) {
      console.log(`  ${line.speaker}: ${line.de}`)
      console.log(`     ${line.ar}`)
    }
  }
  console.log('\nby type:')
  for (const [type, row] of byType) {
    console.log(`  ${type.padEnd(13)} ${row.total - row.bad}/${row.total} anchored, ${row.bad} to fix`)
  }
  console.log(`\n${bad.length} of ${entries.length} dialogues do not use the entry`)
}

process.exit(bad.length > 0 ? 1 : 0)
