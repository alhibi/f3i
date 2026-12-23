import { useCallback, useEffect, useMemo, useState } from 'react'
import { canonicalEncyclopediaId } from '../data/encyclopediaAliases'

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

/** Where the current shelf really lives: on the device or only in memory. */
export type SavedPersistence = 'device' | 'session'

export type ImportSavedResult =
  | { ok: true; valid: number; added: number; skipped: number }
  | { ok: false; error: string }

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
 * Replaces merged encyclopedia ids with their surviving entry and removes the
 * duplicates this can create, keeping the first position of each item.
 */
export function canonicalizeSaved(items: SavedItem[]): SavedItem[] {
  const seen = new Set<string>()
  const next: SavedItem[] = []
  for (const item of items) {
    const id =
      item.kind === 'encyclopedia'
        ? canonicalEncyclopediaId(item.id)
        : item.id
    const key = `${item.kind}:${id}`
    if (seen.has(key)) continue
    seen.add(key)
    next.push({ kind: item.kind, id })
  }
  return next
}

/**
 * A v2 key that exists is the whole truth, even when it holds an empty list.
 * Only an absent or malformed v2 key falls back to the legacy v1 shelf, so
 * clearing every saved item never resurrects the old jubba list.
 */
export function loadSaved(): SavedItem[] {
  const current = readJson(SAVED_KEY)
  const source = Array.isArray(current)
    ? parseSavedItems(current)
    : migrateLegacySaved(readJson(LEGACY_KEY))
  const canonical = canonicalizeSaved(source)
  const changed =
    source.length !== canonical.length ||
    source.some(
      (item, index) =>
        item.kind !== canonical[index]?.kind || item.id !== canonical[index]?.id,
    )
  // Persist aliases/dedupe and legacy migration so the stored ids stop
  // pointing at retired entries. A refused write only affects this session.
  if (changed) writeSaved(canonical)
  return canonical
}

/**
 * Returns false when the browser refuses the write (quota, private mode).
 * The caller must not report a device save in that case.
 */
function writeSaved(items: SavedItem[]): boolean {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(items))
    return true
  } catch {
    return false
  }
}

/**
 * One module-level shelf, so the detail screen that saves an item and the
 * saved screen that lists it always read the same state without prop drilling.
 */
let shelf: SavedItem[] = loadSaved()
let persistence: SavedPersistence = 'device'
let lastRemoved: { item: SavedItem; index: number } | null = null
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

function sameShelf(left: SavedItem[], right: SavedItem[]): boolean {
  return (
    left.length === right.length &&
    left.every(
      (item, index) =>
        item.kind === right[index].kind && item.id === right[index].id,
    )
  )
}

/**
 * Writes first, then adopts the state. A refused write keeps the change in
 * memory and marks the shelf as session-only, so the UI can warn and retry.
 */
function commit(next: SavedItem[]) {
  shelf = next
  persistence = writeSaved(shelf) ? 'device' : 'session'
  notify()
}

/** Another tab changed the shelf: adopt its state without writing it back. */
function refreshFromStorage() {
  const next = loadSaved()
  if (sameShelf(next, shelf)) return
  shelf = next
  // The other tab wrote successfully, so storage is writable again.
  if (persistence === 'session') persistence = 'device'
  notify()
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

export function savedPersistence(): SavedPersistence {
  return persistence
}

function addSavedItem(kind: SavedKind, id: string) {
  if (lastRemoved && lastRemoved.item.kind === kind && lastRemoved.item.id === id) {
    lastRemoved = null
  }
  commit([{ kind, id }, ...shelf])
}

export function removeSavedItem(kind: SavedKind, id: string): boolean {
  const index = shelf.findIndex(
    (item) => item.kind === kind && item.id === id,
  )
  if (index < 0) return false
  lastRemoved = { item: shelf[index], index }
  commit(shelf.filter((_, itemIndex) => itemIndex !== index))
  return true
}

export function restoreSavedItem(kind: SavedKind, id: string) {
  if (shelf.some((item) => item.kind === kind && item.id === id)) return
  addSavedItem(kind, id)
}

/** Returns the new saved state: true when the item was added, false when removed. */
export function toggleSavedItem(kind: SavedKind, id: string): boolean {
  const exists = shelf.some((item) => item.kind === kind && item.id === id)
  if (exists) {
    removeSavedItem(kind, id)
    return false
  }
  addSavedItem(kind, id)
  return true
}

/** Puts the last removed item back at its old position. */
export function undoRemove(): boolean {
  if (!lastRemoved) return false
  const { item, index } = lastRemoved
  lastRemoved = null
  if (shelf.some((entry) => entry.kind === item.kind && entry.id === item.id)) {
    notify()
    return true
  }
  const next = [...shelf]
  next.splice(Math.min(index, next.length), 0, item)
  commit(next)
  return true
}

export function dismissUndo() {
  if (!lastRemoved) return
  lastRemoved = null
  notify()
}

/** Tries to write the current shelf again after a refused write. */
export function retryPersist(): boolean {
  persistence = writeSaved(shelf) ? 'device' : 'session'
  notify()
  return persistence === 'device'
}

/** A portable JSON backup of the shelf. */
export function exportSavedJson(): string {
  return JSON.stringify(
    {
      app: 'K3',
      version: 2,
      exportedAt: new Date().toISOString(),
      items: shelf,
    },
    null,
    2,
  )
}

/**
 * Imports a backup exported above, or a bare array of { kind, id } rows.
 * Old encyclopedia ids are canonicalized before merging and duplicates are
 * counted as already present, never duplicated on the shelf.
 */
export function importSavedJson(raw: string): ImportSavedResult {
  let data: unknown
  try {
    data = JSON.parse(raw) as unknown
  } catch {
    return { ok: false, error: 'الملف ليس بصيغة JSON صالحة.' }
  }
  let rows: unknown[] | null = null
  if (Array.isArray(data)) {
    rows = data
  } else if (
    data &&
    typeof data === 'object' &&
    Array.isArray((data as { items?: unknown }).items)
  ) {
    rows = (data as { items: unknown[] }).items
  }
  if (!rows) {
    return { ok: false, error: 'لم نعثر على قائمة محفوظات في الملف.' }
  }
  const parsed = canonicalizeSaved(parseSavedItems(rows))
  if (parsed.length === 0) {
    return {
      ok: false,
      error:
        rows.length === 0
          ? 'الملف لا يحتوي على عناصر محفوظة.'
          : 'لا توجد عناصر صالحة في الملف.',
    }
  }
  const existing = new Set(shelf.map((item) => `${item.kind}:${item.id}`))
  const additions = parsed.filter(
    (item) => !existing.has(`${item.kind}:${item.id}`),
  )
  if (additions.length > 0) commit([...additions, ...shelf])
  return {
    ok: true,
    valid: parsed.length,
    added: additions.length,
    skipped: rows.length - parsed.length,
  }
}

export function useSaved() {
  const [, setVersion] = useState(0)

  useEffect(() => {
    const listener = () => setVersion((version) => version + 1)
    listeners.add(listener)
    listener()
    return () => {
      listeners.delete(listener)
    }
  }, [])

  const saved = shelf
  const toggleSaved = useCallback((kind: SavedKind, id: string) => {
    toggleSavedItem(kind, id)
  }, [])
  const removeSaved = useCallback((kind: SavedKind, id: string) => {
    removeSavedItem(kind, id)
  }, [])
  const restoreSaved = useCallback((kind: SavedKind, id: string) => {
    restoreSavedItem(kind, id)
  }, [])
  const undo = useCallback(() => {
    undoRemove()
  }, [])
  const dismiss = useCallback(() => {
    dismissUndo()
  }, [])
  const retry = useCallback(() => retryPersist(), [])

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

  return {
    saved,
    grouped,
    toggleSaved,
    removeSaved,
    restoreSaved,
    isSaved,
    persistence,
    lastRemoved: lastRemoved?.item ?? null,
    undoRemove: undo,
    dismissUndo: dismiss,
    retryPersist: retry,
  }
}
