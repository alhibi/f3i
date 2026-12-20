import assert from 'node:assert/strict'
import {
  SEARCH_HISTORY_KEY,
  SEARCH_HISTORY_LIMIT,
  SEARCH_HISTORY_OFF_KEY,
  addHistoryEntry,
  cleanHistoryQuery,
  clearSearchHistory,
  historyKey,
  isHistoryEnabled,
  isHistoryQuery,
  readHistory,
  recordSearch,
  removeHistoryEntry,
  setHistoryEnabled,
  writeHistory,
} from '../src/lib/searchHistory'

class FakeStorage {
  private map = new Map<string, string>()
  getItem(key: string): string | null {
    return this.map.get(key) ?? null
  }
  setItem(key: string, value: string): void {
    this.map.set(key, String(value))
  }
  removeItem(key: string): void {
    this.map.delete(key)
  }
  clear(): void {
    this.map.clear()
  }
  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null
  }
  get length(): number {
    return this.map.size
  }
}

class BlockedStorage {
  getItem(): string | null {
    throw new Error('blocked')
  }
  setItem(): void {
    throw new Error('blocked')
  }
  removeItem(): void {
    throw new Error('blocked')
  }
}

const fake = new FakeStorage()
Object.defineProperty(globalThis, 'localStorage', {
  value: fake,
  configurable: true,
  writable: true,
})

// Cleaning and validation.
assert.equal(cleanHistoryQuery('  der   Termin  '), 'der Termin')
assert.equal(cleanHistoryQuery('x'.repeat(60)).length, 40)
assert.equal(historyKey('  Der  TERMIN '), 'der termin')
assert.equal(isHistoryQuery('a'), false)
assert.equal(isHistoryQuery('لا'), true)
assert.equal(isHistoryQuery('   '), false)
assert.equal(addHistoryEntry([], 'x').length, 0)

// Pure ordering, dedupe, cap.
let list: string[] = []
for (const query of ['Termin', 'موعد', 'kündigen', 'Termin', 'gehen', 'a', 'Nase']) {
  list = addHistoryEntry(list, query)
}
assert.deepEqual(list, ['Nase', 'gehen', 'Termin', 'kündigen', 'موعد'])
assert.deepEqual(addHistoryEntry(list, 'termin'), [
  'termin',
  'Nase',
  'gehen',
  'kündigen',
  'موعد',
])
let long: string[] = []
for (let i = 0; i < 12; i += 1) long = addHistoryEntry(long, `wort${i}`)
assert.equal(long.length, SEARCH_HISTORY_LIMIT)
assert.equal(long[0], 'wort11')
assert.equal(long.at(-1), 'wort4')
assert.deepEqual(removeHistoryEntry(list, 'TERMIN'), ['Nase', 'gehen', 'kündigen', 'موعد'])

// Persistence through localStorage and corrupt-data recovery.
assert.deepEqual(readHistory(), [])
assert.deepEqual(recordSearch('Termin'), ['Termin'])
assert.deepEqual(recordSearch('موعد'), ['موعد', 'Termin'])
assert.deepEqual(readHistory(), ['موعد', 'Termin'])
assert.equal(fake.getItem(SEARCH_HISTORY_OFF_KEY), null)
fake.setItem(SEARCH_HISTORY_KEY, '{not json')
assert.deepEqual(readHistory(), [])
fake.setItem(
  SEARCH_HISTORY_KEY,
  JSON.stringify(['Termin', 7, null, 'x', '  ', 'موعد']),
)
assert.deepEqual(readHistory(), ['Termin', 'موعد'])

writeHistory([])
assert.equal(fake.getItem(SEARCH_HISTORY_KEY), null)

// Opt-out clears stored data and blocks recording until re-enabled.
assert.deepEqual(recordSearch('kündigen'), ['kündigen'])
assert.equal(isHistoryEnabled(), true)
assert.deepEqual(setHistoryEnabled(false), [])
assert.equal(isHistoryEnabled(), false)
assert.equal(fake.getItem(SEARCH_HISTORY_OFF_KEY), '1')
assert.equal(fake.getItem(SEARCH_HISTORY_KEY), null)
assert.deepEqual(recordSearch('Termin'), [])
assert.equal(fake.getItem(SEARCH_HISTORY_KEY), null)
assert.deepEqual(setHistoryEnabled(true), [])
assert.equal(isHistoryEnabled(), true)
assert.equal(fake.getItem(SEARCH_HISTORY_OFF_KEY), null)
assert.deepEqual(recordSearch('gehen'), ['gehen'])

// Clear keeps the setting and only drops the list.
clearSearchHistory()
assert.deepEqual(readHistory(), [])
assert.equal(isHistoryEnabled(), true)

// Blocked storage must not throw; current-visit recording still returns data.
Object.defineProperty(globalThis, 'localStorage', {
  value: new BlockedStorage(),
  configurable: true,
  writable: true,
})
assert.doesNotThrow(() => readHistory())
assert.deepEqual(readHistory(), [])
assert.doesNotThrow(() => writeHistory(['Termin']))
assert.doesNotThrow(() => clearSearchHistory())
assert.doesNotThrow(() => setHistoryEnabled(false))
assert.doesNotThrow(() => setHistoryEnabled(true))
assert.equal(isHistoryEnabled(), true)
assert.deepEqual(recordSearch('  Termin  '), ['Termin'])

// Restore for later tests in the same process.
Object.defineProperty(globalThis, 'localStorage', {
  value: fake,
  configurable: true,
  writable: true,
})

console.log('search history tests passed')
