/**
 * The saved shelf has to survive the rename from jubba:saved:v1 to
 * f3i:saved:v2, and it has to hold all ten kinds. This test runs without a
 * browser by shimming localStorage before the storage module is imported.
 */

import { ENCYCLOPEDIA_ID_ALIASES } from '../src/data/encyclopediaAliases'

const store = new Map<string, string>()
let failWrites = false
const shim = {
  getItem(key: string) {
    return store.has(key) ? store.get(key)! : null
  },
  setItem(key: string, value: string) {
    if (failWrites) throw new Error('QuotaExceededError')
    store.set(key, value)
  },
  removeItem(key: string) {
    store.delete(key)
  },
  clear() {
    store.clear()
  },
  key(index: number) {
    return [...store.keys()][index] ?? null
  },
  get length() {
    return store.size
  },
}

Object.defineProperty(globalThis, 'localStorage', {
  value: shim,
  configurable: true,
})

let problems = 0
const check = (condition: boolean, message: string) => {
  if (!condition) {
    problems += 1
    console.error('✗', message)
  }
}

// The old key stored bare infinitives, with a duplicate and an empty row.
store.set(
  'jubba:saved:v1',
  JSON.stringify(['gehen', 'sein', 'gehen', '', 42]),
)

const storage = await import('../src/lib/storage')

const migrated = storage.loadSaved()
check(migrated.length === 2, `migration kept ${migrated.length} rows, expected 2`)
check(
  migrated[0].kind === 'verb' && migrated[0].id === 'gehen',
  'migration did not keep gehen as a verb',
)
check(
  migrated[1].kind === 'verb' && migrated[1].id === 'sein',
  'migration did not keep sein as a verb',
)

// Every kind must be storable, and a second toggle must remove it.
const kinds = [
  'verb',
  'adjective',
  'noun',
  'article',
  'pronoun',
  'preposition',
  'adverb',
  'conjunction',
  'encyclopedia',
  'scenario',
] as const

for (const kind of kinds) {
  storage.toggleSavedItem(kind, `sample-${kind}`)
}
check(storage.savedCount() === 12, `after 10 saves: ${storage.savedCount()}, expected 12`)

const written = JSON.parse(store.get('f3i:saved:v2') ?? '[]') as unknown[]
check(written.length === 12, `v2 key has ${written.length} rows`)
check(
  written.every(
    (row) =>
      typeof row === 'object' &&
      row !== null &&
      typeof (row as { kind?: unknown }).kind === 'string' &&
      typeof (row as { id?: unknown }).id === 'string',
  ),
  'v2 rows are not { kind, id } objects',
)

storage.toggleSavedItem('noun', 'sample-noun')
check(storage.savedCount() === 11, 'toggle did not remove a saved noun')
storage.toggleSavedItem('noun', 'sample-noun')
check(storage.savedCount() === 12, 'toggle did not re-add a saved noun')

const parsed = storage.parseSavedItems([
  { kind: 'noun', id: 'wasser' },
  { kind: 'noun', id: 'wasser' },
  { kind: 'bogus', id: 'x' },
  { kind: 'verb', id: '' },
  'nope',
])
check(parsed.length === 1, `parser kept ${parsed.length} rows, expected 1`)

const legacy = storage.migrateLegacySaved(['gehen', 'gehen', 7])
check(legacy.length === 1, 'legacy migration did not deduplicate')

// Old encyclopedia ids resolve to their surviving entry and dedupe on load.
for (const [oldId, targetId] of Object.entries(ENCYCLOPEDIA_ID_ALIASES)) {
  const entry = await import('../src/data/encyclopedia').then((mod) =>
    mod.getEncyclopediaEntry(oldId),
  )
  check(entry?.id === targetId, `old link ${oldId} resolved to ${entry?.id ?? 'nothing'}, expected ${targetId}`)
}
store.set(
  'f3i:saved:v2',
  JSON.stringify([
    { kind: 'encyclopedia', id: 'fixed-kein-problem' },
    { kind: 'encyclopedia', id: 'red-react-01' },
    { kind: 'noun', id: 'haus' },
  ]),
)
const canonical = storage.loadSaved()
check(canonical.length === 2, `canonical load kept ${canonical.length} rows, expected 2`)
check(
  canonical[0].kind === 'encyclopedia' && canonical[0].id === 'red-react-01',
  'old encyclopedia id was not mapped to red-react-01',
)

// A refused write must be reported, and retry must persist the pending row.
failWrites = true
storage.toggleSavedItem('verb', 'lesen')
check(storage.savedCount() === 13, 'failed write should still apply in memory')
check(
  storage.savedPersistence() === 'session',
  'refused write must mark the shelf session-only',
)
failWrites = false
check(storage.retryPersist() === true, 'retryPersist did not succeed after storage recovered')
check(storage.savedPersistence() === 'device', 'persistence did not return to device')
const afterRetry = JSON.parse(store.get('f3i:saved:v2') ?? '[]') as { kind: string; id: string }[]
check(
  afterRetry.some((row) => row.kind === 'verb' && row.id === 'lesen'),
  'retryPersist did not write the pending row',
)

// A refused removal is session-only; retry writes the removal.
failWrites = true
storage.toggleSavedItem('verb', 'lesen')
check(storage.savedPersistence() === 'session', 'refused removal must mark session-only')
check(storage.savedCount() === 12, 'refused removal should apply in memory for the session')
failWrites = false
storage.retryPersist()
const afterRemovalRetry = JSON.parse(store.get('f3i:saved:v2') ?? '[]') as { kind: string; id: string }[]
check(
  !afterRemovalRetry.some((row) => row.kind === 'verb' && row.id === 'lesen'),
  'retryPersist did not write the removal',
)

// Undo restores the removed item at its old position and persists it.
const orderBefore = storage.loadSaved().map((item) => `${item.kind}:${item.id}`)
storage.toggleSavedItem('noun', 'sample-noun')
check(storage.savedCount() === 11, 'removal for undo did not remove the item')
check(storage.undoRemove() === true, 'undoRemove returned false after a removal')
const orderAfter = storage.loadSaved().map((item) => `${item.kind}:${item.id}`)
check(
  JSON.stringify(orderAfter) === JSON.stringify(orderBefore),
  'undo did not restore the original order',
)

// Export/import round-trip: old ids canonicalize, duplicates stay single.
const backup = JSON.parse(storage.exportSavedJson()) as {
  app?: string
  items?: unknown[]
}
check(backup.app === 'K3' && backup.items?.length === 12, 'export did not include all 12 rows')
const importText = JSON.stringify({
  items: [
    { kind: 'encyclopedia', id: 'fixed-kein-problem' },
    { kind: 'noun', id: 'haus' },
    { kind: 'bogus', id: 'x' },
  ],
})
const imported = storage.importSavedJson(importText)
check(
  imported.ok && imported.added === 2 && imported.skipped === 1,
  `import result unexpected: ${JSON.stringify(imported)}`,
)
const storedAfterImport = storage.loadSaved()
check(storage.savedCount() === 14, `after import: ${storage.savedCount()}, expected 14`)
check(
  storedAfterImport.some(
    (item) => item.kind === 'encyclopedia' && item.id === 'red-react-01',
  ),
  'import did not canonicalize the old encyclopedia id',
)
check(
  !storedAfterImport.some((item) => item.id === 'fixed-kein-problem'),
  'import kept the superseded encyclopedia id',
)
const again = storage.importSavedJson(importText)
check(again.ok && again.added === 0, 'a duplicate import must add nothing')
check(storage.importSavedJson('not json').ok === false, 'invalid JSON should be rejected')

if (problems > 0) {
  console.error(`\n${problems} saved-storage problem(s)`)
  process.exit(1)
}
console.log('saved storage: v1 migration, 10 kinds, toggle, parser — passed')
