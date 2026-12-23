/**
 * Weather for Germany — direct browser fetch to Open-Meteo.
 *
 * Open-Meteo needs no key, no account and no backend. Only the coordinates of
 * the chosen public city leave the device; the reading is cached locally so
 * the sky still has an answer when the phone is offline.
 */

import { num } from './text'

export type WeatherIcon =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder'

export type GermanCity = {
  id: string
  /** Arabic name as Arab learners write it. */
  ar: string
  de: string
  lat: number
  lon: number
  /** Regional greeting when the city has a distinctive one. */
  greeting: string | null
  greetingAr: string | null
}

export const GERMAN_CITIES: readonly GermanCity[] = [
  { id: 'berlin', ar: 'برلين', de: 'Berlin', lat: 52.52, lon: 13.405, greeting: null, greetingAr: null },
  { id: 'hamburg', ar: 'هامبورغ', de: 'Hamburg', lat: 53.5511, lon: 9.9937, greeting: 'Moin', greetingAr: 'تحية الشمال' },
  { id: 'munich', ar: 'ميونخ', de: 'München', lat: 48.1351, lon: 11.582, greeting: 'Servus', greetingAr: 'تحية الجنوب' },
  { id: 'cologne', ar: 'كولونيا', de: 'Köln', lat: 50.9375, lon: 6.9603, greeting: 'Tach', greetingAr: 'تحية الغرب' },
  { id: 'frankfurt', ar: 'فرانكفورت', de: 'Frankfurt', lat: 50.1109, lon: 8.6821, greeting: 'Gude', greetingAr: 'تحية هسن' },
  { id: 'stuttgart', ar: 'شتوتغارت', de: 'Stuttgart', lat: 48.7758, lon: 9.1829, greeting: 'Grüß Gott', greetingAr: 'تحية الجنوب' },
  { id: 'leipzig', ar: 'لايبزيغ', de: 'Leipzig', lat: 51.3397, lon: 12.3731, greeting: null, greetingAr: null },
  { id: 'dresden', ar: 'دريسدن', de: 'Dresden', lat: 51.0504, lon: 13.7373, greeting: null, greetingAr: null },
]

export const DEFAULT_CITY_ID = 'berlin'
export const WEATHER_SOURCE_URL = 'https://open-meteo.com/'

export function getCity(id: string): GermanCity {
  return GERMAN_CITIES.find((city) => city.id === id) ?? GERMAN_CITIES[0]
}

export type WeatherCondition = {
  icon: WeatherIcon
  ar: string
  de: string
}

/**
 * WMO weather interpretation codes as returned by Open-Meteo, grouped into
 * the eight conditions the sky glyphs and the Arabic copy need.
 */
export function weatherCondition(code: number): WeatherCondition {
  if (code === 0) return { icon: 'clear', ar: 'سماء صافية', de: 'Klar' }
  if (code === 1) return { icon: 'clear', ar: 'صافية غالبًا', de: 'Überwiegend klar' }
  if (code === 2) return { icon: 'partly', ar: 'غائمة جزئيًا', de: 'Teilweise bewölkt' }
  if (code === 3) return { icon: 'cloudy', ar: 'غائمة', de: 'Bedeckt' }
  if (code === 45 || code === 48) return { icon: 'fog', ar: 'ضباب', de: 'Nebel' }
  if (code >= 51 && code <= 55) {
    return { icon: 'drizzle', ar: 'رذاذ خفيف', de: 'Nieselregen' }
  }
  if (code === 56 || code === 57) {
    return { icon: 'drizzle', ar: 'رذاذ متجمّد', de: 'Gefrierender Niesel' }
  }
  if (code === 61) return { icon: 'rain', ar: 'مطر خفيف', de: 'Leichter Regen' }
  if (code === 63) return { icon: 'rain', ar: 'مطر', de: 'Regen' }
  if (code === 65) return { icon: 'rain', ar: 'مطر غزير', de: 'Starker Regen' }
  if (code === 66 || code === 67) {
    return { icon: 'rain', ar: 'مطر متجمّد', de: 'Gefrierender Regen' }
  }
  if (code === 71) return { icon: 'snow', ar: 'ثلج خفيف', de: 'Leichter Schneefall' }
  if (code === 73) return { icon: 'snow', ar: 'ثلج', de: 'Schneefall' }
  if (code === 75) return { icon: 'snow', ar: 'ثلج كثيف', de: 'Starker Schneefall' }
  if (code === 77) return { icon: 'snow', ar: 'حبيبات ثلجية', de: 'Schneegriesel' }
  if (code === 80) return { icon: 'rain', ar: 'زخات مطر خفيفة', de: 'Leichte Schauer' }
  if (code === 81) return { icon: 'rain', ar: 'زخات مطر', de: 'Regenschauer' }
  if (code === 82) return { icon: 'rain', ar: 'زخات غزيرة', de: 'Starke Schauer' }
  if (code === 85 || code === 86) {
    return { icon: 'snow', ar: 'زخات ثلج', de: 'Schneeschauer' }
  }
  if (code === 95) return { icon: 'thunder', ar: 'عاصفة رعدية', de: 'Gewitter' }
  if (code === 96 || code === 99) {
    return { icon: 'thunder', ar: 'عاصفة رعدية مع برد', de: 'Gewitter mit Hagel' }
  }
  return { icon: 'cloudy', ar: 'غائمة', de: 'Bedeckt' }
}

export type WeatherSnapshot = {
  cityId: string
  fetchedAt: number
  temp: number
  feels: number
  isDay: boolean
  code: number
  wind: number
  humidity: number
  max: number
  min: number
  /** Berlin wall clock "HH:MM". */
  sunrise: string
  sunset: string
}

const API_URL = 'https://api.open-meteo.com/v1/forecast'
const CITY_KEY = 'f3i:weather:city'
const CACHE_PREFIX = 'f3i:weather:snapshot:'

function finite(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function clockTime(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback
  const match = /T(\d{2}:\d{2})/.exec(value)
  return match ? match[1] : fallback
}

export async function fetchWeather(
  city: GermanCity,
  signal?: AbortSignal,
): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    latitude: String(city.lat),
    longitude: String(city.lon),
    current:
      'temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,relative_humidity_2m',
    daily: 'temperature_2m_max,temperature_2m_min,sunrise,sunset',
    timezone: 'Europe/Berlin',
    forecast_days: '1',
  })

  const response = await fetch(`${API_URL}?${params.toString()}`, {
    signal,
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`weather request failed: ${response.status}`)

  const payload = (await response.json()) as {
    current?: Record<string, unknown>
    daily?: Record<string, unknown>
  }
  const current = payload.current ?? {}
  const daily = payload.daily ?? {}
  const temps = Array.isArray(daily.temperature_2m_max)
    ? daily.temperature_2m_max
    : []
  const mins = Array.isArray(daily.temperature_2m_min)
    ? daily.temperature_2m_min
    : []
  const sunrises = Array.isArray(daily.sunrise) ? daily.sunrise : []
  const sunsets = Array.isArray(daily.sunset) ? daily.sunset : []

  const temp = finite(current.temperature_2m)
  if (temp === null) throw new Error('weather response has no temperature')

  const snapshot: WeatherSnapshot = {
    cityId: city.id,
    fetchedAt: Date.now(),
    temp,
    feels: finite(current.apparent_temperature) ?? temp,
    isDay: current.is_day === 1 || current.is_day === true,
    code: finite(current.weather_code) ?? 2,
    wind: finite(current.wind_speed_10m) ?? 0,
    humidity: finite(current.relative_humidity_2m) ?? 0,
    max: finite(temps[0]) ?? temp,
    min: finite(mins[0]) ?? temp,
    sunrise: clockTime(sunrises[0], '07:00'),
    sunset: clockTime(sunsets[0], '17:00'),
  }

  saveWeatherSnapshot(snapshot)
  return snapshot
}

export function parseWeatherSnapshot(
  raw: unknown,
  cityId: string,
): WeatherSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  const row = raw as Record<string, unknown>
  if (row.cityId !== cityId) return null
  const fetchedAt = finite(row.fetchedAt)
  const temp = finite(row.temp)
  if (fetchedAt === null || temp === null) return null
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/
  return {
    cityId,
    fetchedAt,
    temp,
    feels: finite(row.feels) ?? temp,
    isDay: row.isDay === true,
    code: finite(row.code) ?? 2,
    wind: finite(row.wind) ?? 0,
    humidity: finite(row.humidity) ?? 0,
    max: finite(row.max) ?? temp,
    min: finite(row.min) ?? temp,
    sunrise:
      typeof row.sunrise === 'string' && timePattern.test(row.sunrise)
        ? row.sunrise
        : '07:00',
    sunset:
      typeof row.sunset === 'string' && timePattern.test(row.sunset)
        ? row.sunset
        : '17:00',
  }
}

export function loadWeatherCity(): string {
  try {
    const stored = localStorage.getItem(CITY_KEY)
    if (stored && GERMAN_CITIES.some((city) => city.id === stored)) return stored
  } catch {
    /* storage is optional */
  }
  return DEFAULT_CITY_ID
}

export function saveWeatherCity(id: string): void {
  if (!GERMAN_CITIES.some((city) => city.id === id)) return
  try {
    localStorage.setItem(CITY_KEY, id)
  } catch {
    /* the choice still lasts for this visit */
  }
}

export function loadWeatherSnapshot(cityId: string): WeatherSnapshot | null {
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${cityId}`)
    if (!raw) return null
    return parseWeatherSnapshot(JSON.parse(raw) as unknown, cityId)
  } catch {
    return null
  }
}

export function saveWeatherSnapshot(snapshot: WeatherSnapshot): void {
  try {
    localStorage.setItem(
      `${CACHE_PREFIX}${snapshot.cityId}`,
      JSON.stringify(snapshot),
    )
  } catch {
    /* the live reading still shows; caching is a bonus */
  }
}

export function weatherAgeLabel(fetchedAt: number, now: number): string {
  const minutes = Math.max(0, Math.round((now - fetchedAt) / 60000))
  if (minutes < 1) return 'الآن'
  if (minutes < 60) return `قبل ${num(minutes)} دقيقة`
  const hours = Math.floor(minutes / 60)
  if (hours === 1) return 'قبل ساعة'
  if (hours === 2) return 'قبل ساعتين'
  const unit = hours >= 3 && hours <= 10 ? 'ساعات' : 'ساعة'
  return `قبل ${num(hours)} ${unit}`
}
