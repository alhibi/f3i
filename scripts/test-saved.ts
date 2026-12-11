/**
 * The saved shelf has to survive the rename from jubba:saved:v1 to
 * f3i:saved:v2, and it has to hold all ten kinds. This test runs without a
 * browser by shimming localStorage before the storage module is imported.
 */

const store = new Map<string, string>()
const shim = {
  getItem(key: string) {
    return store.has(key) ? store.get(key)! : null
  },
  setItem(key: string, value: string) {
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

if (problems > 0) {
  console.error(`\n${problems} saved-storage problem(s)`)
  process.exit(1)
}
console.log('saved storage: v1 migration, 10 kinds, toggle, parser — passed')
