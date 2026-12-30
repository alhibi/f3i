import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import type {
  PolyglotCategoryId,
  PolyglotEntry,
} from './polyglotTypes'

export type PolyglotFilter = 'all' | PolyglotCategoryId

export const POLYGLOT_LANGUAGE_COUNT = POLYGLOT_LANGUAGES.length
export const POLYGLOT_CATEGORY_COUNT = POLYGLOT_CATEGORIES.length
export const POLYGLOT_ENTRY_COUNT = POLYGLOT_ENTRIES.length

/** Entries for one field, or the whole shelf when the filter is «الكل». */
export function polyglotEntriesFor(filter: PolyglotFilter): readonly PolyglotEntry[] {
  return filter === 'all'
    ? POLYGLOT_ENTRIES
    : POLYGLOT_ENTRIES.filter((entry) => entry.category === filter)
}

/** How many cards a field chip shows. */
export function polyglotCountFor(category: PolyglotCategoryId): number {
  return POLYGLOT_ENTRIES.reduce(
    (total, entry) => (entry.category === category ? total + 1 : total),
    0,
  )
}

/**
 * The counting noun after a field's card count: Arabic takes the plural for
 * 3–10 and the singular accusative for 11–99.
 */
export function polyglotCountWord(count: number): 'عبارات' | 'عبارة' {
  return count >= 3 && count <= 10 ? 'عبارات' : 'عبارة'
}
