import { useEffect, useState } from 'react'
import { num } from './text'

/**
 * Germany's clock and its greetings.
 *
 * Every value here is read through `Intl` with the `Europe/Berlin` time zone,
 * so the clock, the date and the greeting follow German time (CET/CEST) on any
 * device, whatever its own zone is. The greeting boundaries are exact wall
 * clock minutes: 05:00 morning, 11:00 day, 18:00 evening, 22:00 night.
 */

export const BERLIN_TIME_ZONE = 'Europe/Berlin'

export type DayPhase = 'morning' | 'day' | 'evening' | 'night'

export type GreetingBand = {
  id: DayPhase
  /** First hour of the band (24h Berlin time). */
  fromHour: number
  /** The standard German greeting for this band. */
  greeting: string
  /** Its short Arabic meaning. */
  gloss: string
}

/** Ordered by the German day: morning → day → evening → night. */
export const GREETING_BANDS: readonly GreetingBand[] = [
  { id: 'morning', fromHour: 5, greeting: 'Guten Morgen', gloss: 'صباح الخير' },
  { id: 'day', fromHour: 11, greeting: 'Guten Tag', gloss: 'طاب يومك' },
  { id: 'evening', fromHour: 18, greeting: 'Guten Abend', gloss: 'مساء الخير' },
  { id: 'night', fromHour: 22, greeting: 'Gute Nacht', gloss: 'ليلة هادئة' },
]

export function greetingBandForHour(hour: number): GreetingBand {
  const safe = ((Math.trunc(hour) % 24) + 24) % 24
  if (safe >= 22 || safe < 5) return GREETING_BANDS[3]
  if (safe >= 18) return GREETING_BANDS[2]
  if (safe >= 11) return GREETING_BANDS[1]
  return GREETING_BANDS[0]
}

/** The band that follows the current one, and the exact hour it starts. */
export function nextGreetingBand(band: GreetingBand): GreetingBand {
  const index = GREETING_BANDS.findIndex((item) => item.id === band.id)
  return GREETING_BANDS[(index + 1) % GREETING_BANDS.length]
}

export type BerlinClock = {
  hour: number
  minute: number
  second: number
  hh: string
  mm: string
  ss: string
  /** Minutes since midnight in Berlin. */
  minutesOfDay: number
  /** Arabic long date with Arabic-Indic digits, e.g. الأربعاء، ٢٣ ديسمبر ٢٠٢٦. */
  dateAr: string
  /** German long date, e.g. Mittwoch, 23. Dezember. */
  dateDe: string
  /** MEZ (winter) or MESZ (summer). */
  zone: string
  band: GreetingBand
  nextBand: GreetingBand
  /** Berlin hour at which the next greeting starts. */
  nextAtHour: number
}

const PARTS = new Intl.DateTimeFormat('en-GB', {
  timeZone: BERLIN_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

const ZONE = new Intl.DateTimeFormat('de-DE', {
  timeZone: BERLIN_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'short',
})

const WEEKDAY_AR = new Intl.DateTimeFormat('ar', {
  timeZone: BERLIN_TIME_ZONE,
  weekday: 'long',
})

const MONTH_AR = new Intl.DateTimeFormat('ar', {
  timeZone: BERLIN_TIME_ZONE,
  month: 'long',
})

const DATE_DE = new Intl.DateTimeFormat('de-DE', {
  timeZone: BERLIN_TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

function part(
  parts: Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes,
): string {
  return parts.find((item) => item.type === type)?.value ?? ''
}

function toInt(value: string, fallback = 0): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function readBerlinClock(now: Date = new Date()): BerlinClock {
  const parts = PARTS.formatToParts(now)
  const hour = toInt(part(parts, 'hour'))
  const minute = toInt(part(parts, 'minute'))
  const second = toInt(part(parts, 'second'))
  const day = toInt(part(parts, 'day'), 1)
  const year = toInt(part(parts, 'year'), 1970)
  const band = greetingBandForHour(hour)
  const nextBand = nextGreetingBand(band)
  const zone = part(ZONE.formatToParts(now), 'timeZoneName') || 'MEZ'

  return {
    hour,
    minute,
    second,
    hh: String(hour).padStart(2, '0'),
    mm: String(minute).padStart(2, '0'),
    ss: String(second).padStart(2, '0'),
    minutesOfDay: hour * 60 + minute,
    dateAr: `${WEEKDAY_AR.format(now)}، ${num(day)} ${MONTH_AR.format(now)} ${num(year)}`,
    dateDe: DATE_DE.format(now),
    zone,
    band,
    nextBand,
    nextAtHour: nextBand.fromHour,
  }
}

/**
 * A clock that ticks on the second boundary, not on an arbitrary interval, so
 * the time display and the greeting hand-over land on the exact second the
 * German wall clock changes.
 */
export function useBerlinClock(): BerlinClock {
  const [clock, setClock] = useState<BerlinClock>(() => readBerlinClock())

  useEffect(() => {
    let cancelled = false
    let timer = 0

    const schedule = () => {
      const now = Date.now()
      const delay = 1000 - (now % 1000) + 12
      timer = window.setTimeout(() => {
        if (cancelled) return
        setClock(readBerlinClock())
        schedule()
      }, delay)
    }

    const refresh = () => {
      if (!document.hidden) setClock(readBerlinClock())
    }

    schedule()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  return clock
}

const OFFSET_FORMATTERS = new Map<string, Intl.DateTimeFormat>()

function offsetFormatter(timeZone: string): Intl.DateTimeFormat {
  let formatter = OFFSET_FORMATTERS.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
    OFFSET_FORMATTERS.set(timeZone, formatter)
  }
  return formatter
}

function wallClockAsUtcMs(date: Date, timeZone: string): number {
  const parts = offsetFormatter(timeZone).formatToParts(date)
  return Date.UTC(
    toInt(part(parts, 'year'), 1970),
    toInt(part(parts, 'month'), 1) - 1,
    toInt(part(parts, 'day'), 1),
    toInt(part(parts, 'hour')),
    toInt(part(parts, 'minute')),
    toInt(part(parts, 'second')),
  )
}

/** Offset of a time zone from UTC at a given instant, in minutes. */
export function timezoneOffsetMinutes(date: Date, timeZone: string): number {
  const utc = Math.floor(date.getTime() / 1000) * 1000
  return Math.round((wallClockAsUtcMs(date, timeZone) - utc) / 60000)
}

function hoursPhrase(hours: number, withPrefix: boolean): string {
  if (hours === 1) return withPrefix ? 'بساعة' : 'ساعة'
  if (hours === 2) return withPrefix ? 'بساعتين' : 'ساعتين'
  const unit = hours >= 3 && hours <= 10 ? 'ساعات' : 'ساعة'
  return `${withPrefix ? 'بـ ' : ''}${num(hours)} ${unit}`
}

function minutesPhrase(minutes: number, withPrefix: boolean): string {
  if (minutes === 1) return withPrefix ? 'بدقيقة' : 'دقيقة'
  if (minutes === 2) return withPrefix ? 'بدقيقتين' : 'دقيقتين'
  const unit = minutes >= 3 && minutes <= 10 ? 'دقائق' : 'دقيقة'
  return `${withPrefix ? 'بـ ' : ''}${num(minutes)} ${unit}`
}

/** "ساعة و٣٠ دقيقة" or "بساعتين" — Arabic number agreement for durations. */
export function formatDurationAr(totalMinutes: number, withPrefix = false): string {
  const safe = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(safe / 60)
  const minutes = safe % 60
  if (hours > 0 && minutes > 0) {
    return `${hoursPhrase(hours, withPrefix)} و${minutesPhrase(minutes, false)}`
  }
  if (hours > 0) return hoursPhrase(hours, withPrefix)
  return minutesPhrase(minutes, withPrefix)
}

/**
 * How Berlin time compares with the device's own zone, e.g.
 * "ألمانيا متقدّمة عن ساعتك بساعتين". Returns null when both are identical
 * only if `nullWhenSame` is true.
 */
export function berlinOffsetNote(
  now: Date = new Date(),
  nullWhenSame = false,
): string | null {
  const berlin = timezoneOffsetMinutes(now, BERLIN_TIME_ZONE)
  const local = -now.getTimezoneOffset()
  const diff = berlin - local
  if (diff === 0) {
    return nullWhenSame ? null : 'توقيتك مطابق لتوقيت ألمانيا'
  }
  const amount = formatDurationAr(Math.abs(diff), true)
  return diff > 0
    ? `ألمانيا متقدّمة عن ساعتك ${amount}`
    : `ألمانيا متأخّرة عن ساعتك ${amount}`
}

/** "08:15" → 495. Never throws on malformed input. */
export function parseClockTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim())
  if (!match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null
  return hour * 60 + minute
}

export type DaylightProgress = {
  /** 0 at sunrise, 1 at sunset. */
  t: number
  /** True while the Berlin wall clock is between sunrise and sunset. */
  daylight: boolean
}

export function daylightProgress(
  minutesOfDay: number,
  sunrise: string,
  sunset: string,
): DaylightProgress {
  const rise = parseClockTime(sunrise)
  const set = parseClockTime(sunset)
  if (rise === null || set === null || set <= rise) {
    return { t: 0, daylight: false }
  }
  const raw = (minutesOfDay - rise) / (set - rise)
  return {
    t: Math.min(1, Math.max(0, raw)),
    daylight: raw >= 0 && raw <= 1,
  }
}

export function formatHourMinute(hour: number): string {
  return `${String(hour).padStart(2, '0')}:00`
}
