import { useCallback, useEffect, useState } from 'react'

const SAVED_KEY = 'jubba:saved:v1'

function readList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    return []
  }
}

function writeList(key: string, list: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    /* storage may be unavailable in private mode */
  }
}

export function loadSaved(): string[] {
  return readList(SAVED_KEY)
}

export function useSaved() {
  const [saved, setSaved] = useState<string[]>(loadSaved)

  useEffect(() => {
    writeList(SAVED_KEY, saved)
  }, [saved])

  const toggleSaved = useCallback((inf: string) => {
    setSaved((prev) =>
      prev.includes(inf) ? prev.filter((x) => x !== inf) : [inf, ...prev],
    )
  }, [])

  return { saved, toggleSaved }
}
