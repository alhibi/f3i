/**
 * Local search history for the home search box.
 *
 * Nothing leaves the device: the list lives in localStorage, is capped, and
 * can be switched off. Switching it off clears the stored list; switching it
 * back on starts empty. Blocked storage or private mode never throws into the
 * interface — the in-memory list still works for the current visit.
 */
export const SEARCH_HISTORY_KEY = 'f3i:search-history:v1'
export const SEARCH_HISTORY_OFF_KEY = 'f3i:search-history:off:v1'
export const SEARCH_HISTORY_LIMIT = 8
export const SEARCH_HISTORY_MIN = 2
const SEARCH_HISTORY_MAX = 40

/** Collapse whitespace, trim, and clamp a raw query for display and storage. */
export function cleanHistoryQuery(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, SEARCH_HISTORY_MAX).trim()
}

/** Case-insensitive identity used to replace an older repeat. */
export function historyKey(raw: string): string {
  return cleanHistoryQuery(raw).toLowerCase()
}

/** One-character searches are noise and stay out of the list. */
export function isHistoryQuery(raw: string): boolean {
  return historyKey(raw).length >= SEARCH_HISTORY_MIN
}

/** Pure update: newest first, duplicates replaced, capped. */
export function addHistoryEntry(
  list: readonly string[],
  raw: string,
  limit = SEARCH_HISTORY_LIMIT,
): string[] {
  const query = cleanHistoryQuery(raw)
  if (!isHistoryQuery(query)) return [...list]
  const key = historyKey(query)
  const next = [query, ...list.filter((item) => historyKey(item) !== key)]
  return next.slice(0, limit)
}

/** Pure removal by identity. */
export function removeHistoryEntry(
  list: readonly string[],
  raw: string,
): string[] {
  const key = historyKey(raw)
  return list.filter((item) => historyKey(item) !== key)
}

function storage(): Storage | null {
  if (typeof localStorage === 'undefined') return null
  try {
    return localStorage
  } catch {
    return null
  }
}

/** Read and sanitize the stored list. Corrupt data reads as empty. */
export function readHistory(): string[] {
  const store = storage()
  if (!store) return []
  try {
    const raw = store.getItem(SEARCH_HISTORY_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Stored newest first; keep that order, drop junk and repeats.
    const list: string[] = []
    const seen = new Set<string>()
    for (const item of parsed) {
      if (typeof item !== 'string') continue
      const query = cleanHistoryQuery(item)
      if (!isHistoryQuery(query)) continue
      const key = historyKey(query)
      if (seen.has(key)) continue
      seen.add(key)
      list.push(query)
      if (list.length >= SEARCH_HISTORY_LIMIT) break
    }
    return list
  } catch {
    return []
  }
}

export function writeHistory(list: readonly string[]): void {
  const store = storage()
  if (!store) return
  try {
    const clean = list
      .map(cleanHistoryQuery)
      .filter(isHistoryQuery)
      .slice(0, SEARCH_HISTORY_LIMIT)
    if (clean.length === 0) store.removeItem(SEARCH_HISTORY_KEY)
    else store.setItem(SEARCH_HISTORY_KEY, JSON.stringify(clean))
  } catch {
    /* private mode or blocked storage */
  }
}

/** History is on by default; only an explicit opt-out turns it off. */
export function isHistoryEnabled(): boolean {
  const store = storage()
  if (!store) return true
  try {
    return store.getItem(SEARCH_HISTORY_OFF_KEY) !== '1'
  } catch {
    return true
  }
}

/**
 * Turn history on or off. Switching off also deletes the stored list and
 * returns the empty list so the caller can update its state in one step.
 */
export function setHistoryEnabled(enabled: boolean): string[] {
  const store = storage()
  try {
    if (enabled) store?.removeItem(SEARCH_HISTORY_OFF_KEY)
    else {
      store?.setItem(SEARCH_HISTORY_OFF_KEY, '1')
      store?.removeItem(SEARCH_HISTORY_KEY)
    }
  } catch {
    /* private mode or blocked storage */
  }
  return enabled ? readHistory() : []
}

/** Record a search when history is on; returns the current list. */
export function recordSearch(raw: string): string[] {
  const current = readHistory()
  if (!isHistoryEnabled()) return []
  const next = addHistoryEntry(current, raw)
  const unchanged =
    next.length === current.length && next.every((item, i) => item === current[i])
  if (!unchanged) writeHistory(next)
  return next
}

export function clearSearchHistory(): void {
  const store = storage()
  if (!store) return
  try {
    store.removeItem(SEARCH_HISTORY_KEY)
  } catch {
    /* private mode or blocked storage */
  }
}
