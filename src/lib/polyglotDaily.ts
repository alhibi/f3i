import type { PolyglotEntry } from './polyglotTypes'

/** Local calendar day as YYYY-MM-DD; the learner's own midnight starts the day. */
export function localDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** The day key before `key`, for the streak hand-over. */
export function previousDateKey(key: string): string {
  const [year, month, day] = key.split('-').map(Number)
  const date = new Date(year, (month || 1) - 1, day || 1)
  date.setDate(date.getDate() - 1)
  return localDateKey(date)
}

const WEEKDAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
]

const MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

export function dailyDateParts(date: Date): {
  day: number
  weekday: string
  month: string
} {
  return {
    day: date.getDate(),
    weekday: WEEKDAYS[date.getDay()],
    month: MONTHS[date.getMonth()],
  }
}

/** Small FNV-1a hash so the same local day always picks the same phrase. */
function dayHash(key: string): number {
  let hash = 2166136261
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

/** One phrase per local calendar day, spread across the whole shelf. */
export function dailyEntry(
  entries: readonly PolyglotEntry[],
  dayKey: string,
): PolyglotEntry | null {
  if (entries.length === 0) return null
  return entries[dayHash(dayKey) % entries.length] ?? null
}
