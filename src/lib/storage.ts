import { useCallback, useEffect, useMemo, useState } from 'react'

/**
 * The ten shelves of the app. A saved item keeps the shelf it came from, so
 * the saved screen can resolve it without guessing from the id alone.
 */
export type SavedKind =
  | 'verb'
  | 'adjective'
  | 'noun'
  | 'article'
  | 'pronoun'
  | 'preposition'
  | 'adverb'
  | 'conjunction'
  | 'encyclopedia'
  | 'scenario'

export type SavedItem = {
  kind: SavedKind
  id: string
}

const SAVED_KEY = 'f3i:saved:v2'
const LEGACY_KEY = 'jubba:saved:v1'

const KINDS: SavedKind[] = [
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
]

const KIND_SET = new Set<string>(KINDS)

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as unknown) : null
  } catch {
    return null
  }
}

/** v2 rows only. A malformed row must not take the whole shelf down. */
export function parseSavedItems(raw: unknown): SavedItem[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const items: SavedItem[] = []
  for (const row of raw) {
    if (!row || typeof row !== 'object') continue
    const { kind, id } = row as { kind?: unknown; id?: unknown }
    if (typeof kind !== 'string' || !KIND_SET.has(kind)) continue
    if (typeof id !== 'string' || !id.trim()) continue
    const key = `${kind}:${id}`
    if (seen.has(key)) continue
    seen.add(key)
    items.push({ kind: kind as SavedKind, id })
  }
  return items
}

/** The old key stored bare verb infinitives. Keep every one of them. */
export function migrateLegacySaved(raw: unknown): SavedItem[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const items: SavedItem[] = []
  for (const row of raw) {
    if (typeof row !== 'string' || !row.trim()) continue
    if (seen.has(row)) continue
    seen.add(row)
    items.push({ kind: 'verb', id: row })
  }
  return items
}

/**
 * A v2 key that exists is the whole truth, even when it holds an empty list.
 * Only an absent or malformed v2 key falls back to the legacy v1 shelf, so
 * clearing every saved item never resurrects the old jubba list.
 */
export function loadSaved(): SavedItem[] {
  const current = readJson(SAVED_KEY)
  if (Array.isArray(current)) return parseSavedItems(current)
  return migrateLegacySaved(readJson(LEGACY_KEY))
}

function writeSaved(items: SavedItem[]) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(items))
  } catch {
    /* storage may be unavailable in private mode */
  }
}

/**
 * One module-level shelf, so the detail screen that saves an item and the
 * saved screen that lists it always read the same state without prop drilling.
 */
let shelf: SavedItem[] = loadSaved()
const listeners = new Set<() => void>()

function commit(next: SavedItem[]) {
  shelf = next
  writeSaved(shelf)
  for (const listener of listeners) listener()
}

/** Another tab changed the shelf: adopt its state without writing it back. */
function refreshFromStorage() {
  const next = loadSaved()
  const same =
    next.length === shelf.length &&
    next.every(
      (item, index) =>
        item.kind === shelf[index].kind && item.id === shelf[index].id,
    )
  if (same) return
  shelf = next
  for (const listener of listeners) listener()
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (
      event.key !== null &&
      event.key !== SAVED_KEY &&
      event.key !== LEGACY_KEY
    ) {
      return
    }
    refreshFromStorage()
  })
}

export function savedCount(): number {
  return shelf.length
}

export function toggleSavedItem(kind: SavedKind, id: string) {
  const exists = shelf.some((item) => item.kind === kind && item.id === id)
  commit(
    exists
      ? shelf.filter((item) => item.kind !== kind || item.id !== id)
      : [{ kind, id }, ...shelf],
  )
}

export function useSaved() {
  const [saved, setSaved] = useState<SavedItem[]>(shelf)

  useEffect(() => {
    const listener = () => setSaved(shelf)
    listeners.add(listener)
    listener()
    return () => {
      listeners.delete(listener)
    }
  }, [])

  const toggleSaved = useCallback((kind: SavedKind, id: string) => {
    toggleSavedItem(kind, id)
  }, [])

  const isSaved = useCallback(
    (kind: SavedKind, id: string) =>
      saved.some((item) => item.kind === kind && item.id === id),
    [saved],
  )

  const grouped = useMemo(() => {
    const map = new Map<SavedKind, SavedItem[]>()
    for (const kind of KINDS) map.set(kind, [])
    for (const item of saved) map.get(item.kind)?.push(item)
    return map
  }, [saved])

  return { saved, grouped, toggleSaved, isSaved }
}
