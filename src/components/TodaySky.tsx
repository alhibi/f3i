import { useEffect, useState, type CSSProperties } from 'react'
import {
  berlinOffsetNote,
  daylightProgress,
  formatHourMinute,
  parseClockTime,
  useBerlinClock,
} from '../lib/greeting'
import { num } from '../lib/text'
import {
  fetchWeather,
  loadWeatherSnapshot,
  weatherAgeLabel,
  weatherCondition,
  WEATHER_SOURCE_URL,
  type GermanCity,
  type WeatherSnapshot,
} from '../lib/weather'
import { BrandMark } from './BrandMark'
import { WeatherGlyph } from './WeatherGlyph'
import { ChevronDownIcon, LocationIcon, RefreshIcon } from './Icons'

/** Saffron embers drifting up from the horizon — the Glutlaut's warm air. */
const EMBERS = [
  { x: 88, bottom: 16, size: 2.4, delay: 0, duration: 9, drift: 10 },
  { x: 74, bottom: 24, size: 1.8, delay: 1.6, duration: 11, drift: -8 },
  { x: 62, bottom: 12, size: 2.8, delay: 3.1, duration: 8.4, drift: 12 },
  { x: 48, bottom: 20, size: 1.6, delay: 4.4, duration: 12.5, drift: -10 },
  { x: 34, bottom: 10, size: 2.2, delay: 2.2, duration: 10, drift: 9 },
  { x: 22, bottom: 22, size: 2.6, delay: 5.8, duration: 9.6, drift: -12 },
  { x: 12, bottom: 14, size: 1.7, delay: 0.8, duration: 11.6, drift: 8 },
  { x: 92, bottom: 8, size: 1.5, delay: 6.6, duration: 12, drift: -6 },
] as const

/** Star field of the night plate, in the 360 × 340 scene space. */
const STARS: ReadonlyArray<readonly [number, number, number]> = [
  [28, 46, 1.3],
  [62, 96, 1],
  [100, 50, 1.4],
  [132, 74, 1],
  [168, 32, 1.2],
  [204, 96, 1.1],
  [236, 46, 1.4],
  [262, 130, 1],
  [298, 62, 1.2],
  [334, 30, 1],
  [340, 108, 1.3],
  [18, 132, 0.9],
  [118, 140, 0.9],
  [180, 152, 0.8],
  [286, 176, 0.9],
  [70, 180, 0.8],
  [346, 162, 0.9],
  [150, 110, 0.8],
  [40, 86, 0.7],
  [228, 116, 0.8],
]

function emberStyle(
  x: number,
  bottom: number,
  size: number,
  delay: number,
  duration: number,
  drift: number,
): CSSProperties {
  return {
    '--ember-x': `${x}%`,
    '--ember-b': `${bottom}%`,
    '--ember-s': `${size}px`,
    '--ember-delay': `${delay}s`,
    '--ember-dur': `${duration}s`,
    '--ember-drift': `${drift}px`,
  } as CSSProperties
}

/**
 * The engraved sky behind the reading: astrolabe rings, drifting cloud wisps,
 * a star field with two sparks, birds, and a small German town (church spire,
 * gabled houses, firs and lit windows) on rolling hills. Pure decoration; the
 * phase and condition data attributes on the plate switch its colours.
 */
function SkyScene() {
  return (
    <div className="today-sky__scene" aria-hidden="true">
      <svg
        className="today-sky__lines"
        viewBox="0 0 360 340"
        preserveAspectRatio="xMidYMin slice"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <circle cx="364" cy="-4" r="58" />
          <circle cx="364" cy="-4" r="84" strokeDasharray="2 6" />
          <circle cx="364" cy="-4" r="110" />
          <circle cx="364" cy="-4" r="136" strokeDasharray="2 6" />
          <circle cx="364" cy="-4" r="162" />
          <circle cx="364" cy="-4" r="188" strokeDasharray="1 7" />
          <circle cx="364" cy="-4" r="214" />
        </g>
      </svg>

      <svg
        className="today-sky__stars"
        viewBox="0 0 360 340"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <g className="sky-stars">
          {STARS.map(([x, y, r], index) => (
            <circle
              key={index}
              className="sky-star"
              cx={x}
              cy={y}
              r={r}
              style={{ animationDelay: `${(index % 6) * 0.65}s` }}
            />
          ))}
          <path
            className="sky-star sky-star--spark"
            d="M100 42c.6 4.2 2.4 6 6.6 6.6-4.2.6-6 2.4-6.6 6.6-.6-4.2-2.4-6-6.6-6.6 4.2-.6 6-2.4 6.6-6.6Z"
            style={{ animationDelay: '1.2s' }}
          />
          <path
            className="sky-star sky-star--spark"
            d="M334 22c.5 3.4 1.9 4.8 5.3 5.3-3.4.5-4.8 1.9-5.3 5.3-.5-3.4-1.9-4.8-5.3-5.3 3.4-.5 4.8-1.9 5.3-5.3Z"
            style={{ animationDelay: '2.4s' }}
          />
        </g>
        <g className="sky-birds">
          <path d="M128 86c3.2-3.4 6.4-3.4 9.6 0 3.2-3.4 6.4-3.4 9.6 0" />
          <path d="M158 74c2.4-2.6 4.8-2.6 7.2 0 2.4-2.6 4.8-2.6 7.2 0" />
        </g>
      </svg>

      <span className="today-sky__cloud today-sky__cloud--a" />
      <span className="today-sky__cloud today-sky__cloud--b" />
      <span className="today-sky__cloud today-sky__cloud--c" />

      <svg
        className="today-sky__hills"
        viewBox="0 0 360 96"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        <path
          className="sky-hill sky-hill--far"
          d="M0 64C22 54 46 50 68 55c24 5 40 9 62 5 24-4 42-16 66-16 26 0 44 14 70 14s50-12 72-12c10 0 18 4 22 7v43H0Z"
        />
        <path
          className="sky-hill sky-hill--near"
          d="M0 86c40-6 80-2 120 0 40 2 80-4 120-2 42 2 82-4 118 0v12H0Z"
        />
        <path
          className="sky-town"
          d="M206 86V60l13-16 13 16v26Zm15-34V41h3v6Zm5 4v-9h3v5Zm12 30V50l10-24 10 24v36Zm25 0V62l13-13 13 13v24Zm19-28V49h3v5Zm13 28V66l9-9 9 9v20Zm-124 0 8-24h-4l8-20 8 20h-4l8 24Zm150 0 7-22h-4l7-18 7 18h-4l7 22Z"
        />
        <path className="sky-finial" d="M248 12l2.2 6-2.2 6-2.2-6Z" />
        <g className="sky-windows">
          <rect x="211" y="65" width="3" height="4" rx=".6" />
          <rect x="222" y="65" width="3" height="4" rx=".6" />
          <rect x="211" y="74" width="3" height="4" rx=".6" />
          <rect x="222" y="74" width="3" height="4" rx=".6" />
          <rect x="246" y="55" width="4" height="8" rx="1.6" />
          <rect x="246.6" y="69" width="2.8" height="4" rx=".6" />
          <rect x="270" y="68" width="3" height="4" rx=".6" />
          <rect x="280" y="68" width="3" height="4" rx=".6" />
          <rect x="302" y="70" width="2.6" height="3.6" rx=".6" />
          <rect x="307.4" y="70" width="2.6" height="3.6" rx=".6" />
        </g>
      </svg>

      <span className="today-sky__embers">
        {EMBERS.map((ember, index) => (
          <i
            key={index}
            className="today-sky__ember"
            style={emberStyle(
              ember.x,
              ember.bottom,
              ember.size,
              ember.delay,
              ember.duration,
              ember.drift,
            )}
          />
        ))}
      </span>
    </div>
  )
}

function temperatureParts(value: number): { sign: string; figure: string } {
  const rounded = Math.round(value)
  return {
    sign: rounded < 0 ? '−' : '',
    figure: String(Math.abs(rounded)),
  }
}

function formatDeg(value: number): string {
  const rounded = Math.round(value)
  return rounded < 0 ? `−${Math.abs(rounded)}°` : `${rounded}°`
}

/** "٧ س ٤٠ د" — the length of the Berlin day between sunrise and sunset. */
function dayLengthLabel(sunrise: string, sunset: string): string | null {
  const rise = parseClockTime(sunrise)
  const set = parseClockTime(sunset)
  if (rise === null || set === null || set <= rise) return null
  const total = set - rise
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  if (minutes === 0) return `${num(hours)} س`
  return `${num(hours)} س ${num(minutes)} د`
}

function DaylightArc({
  sunrise,
  sunset,
  minutesOfDay,
}: {
  sunrise: string
  sunset: string
  minutesOfDay: number
}) {
  const { t, daylight } = daylightProgress(minutesOfDay, sunrise, sunset)
  // Quadratic Bézier from the sunrise end (right, RTL) to the sunset end (left).
  const x = (1 - t) ** 2 * 110 + 2 * (1 - t) * t * 60 + t * t * 10
  const y = (1 - t) ** 2 * 36 + 2 * (1 - t) * t * -6 + t * t * 36
  const length = dayLengthLabel(sunrise, sunset)

  return (
    <div className="today-daylight">
      <span className="today-daylight__edge">
        <i>الشروق</i>
        <b dir="ltr">{sunrise}</b>
      </span>
      <div className="today-daylight__center">
        <svg
          className="today-daylight__arc"
          viewBox="0 0 120 42"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path className="today-daylight__track" d="M110 36 Q60 -6 10 36" />
          {daylight ? (
            <>
              <path
                className="today-daylight__progress"
                d="M110 36 Q60 -6 10 36"
                pathLength={1}
                strokeDasharray={`${Math.max(t, 0.001)} 1`}
              />
              <circle className="today-daylight__dot" cx={x} cy={y} r="3.4" />
            </>
          ) : (
            <circle
              className="today-daylight__dot is-rest"
              cx={x}
              cy={y}
              r="2.4"
            />
          )}
        </svg>
        {length && (
          <span className="today-daylight__len">النهار {length}</span>
        )}
      </div>
      <span className="today-daylight__edge today-daylight__edge--set">
        <i>الغروب</i>
        <b dir="ltr">{sunset}</b>
      </span>
    </div>
  )
}

type Props = {
  city: GermanCity
  onOpenCities: () => void
}

/**
 * The window onto Germany: live Berlin time, the chosen city's weather from
 * Open-Meteo, the daylight arc and the greeting clock. It is one engraved K3
 * almanac plate — deep ink and oxblood, foil hairline, paper grain, a small
 * German town on the horizon and a sky that follows the German day phase and
 * the weather condition — and it stays useful offline with the last reading.
 */
export function TodaySky({ city, onOpenCities }: Props) {
  const clock = useBerlinClock()
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(() =>
    loadWeatherSnapshot(city.id),
  )
  const [failed, setFailed] = useState(false)
  const [failedAge, setFailedAge] = useState<string | null>(null)
  const [loading, setLoading] = useState(
    () => loadWeatherSnapshot(city.id) === null,
  )
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    let controller = new AbortController()

    const load = () => {
      controller.abort()
      const own = new AbortController()
      controller = own
      fetchWeather(city, own.signal)
        .then((next) => {
          if (!active || own.signal.aborted) return
          setSnapshot(next)
          setFailed(false)
          setFailedAge(null)
          setLoading(false)
        })
        .catch(() => {
          if (!active || own.signal.aborted) return
          const saved = loadWeatherSnapshot(city.id)
          setFailedAge(
            saved ? weatherAgeLabel(saved.fetchedAt, Date.now()) : null,
          )
          setFailed(true)
          setLoading(false)
        })
    }

    const cached = loadWeatherSnapshot(city.id)
    const fresh = cached !== null && Date.now() - cached.fetchedAt < 10 * 60 * 1000
    if (!fresh) load()

    const interval = window.setInterval(load, 15 * 60 * 1000)
    const onOnline = () => load()
    window.addEventListener('online', onOnline)
    return () => {
      active = false
      controller.abort()
      window.clearInterval(interval)
      window.removeEventListener('online', onOnline)
    }
  }, [city, attempt])

  function retry() {
    setFailed(false)
    setLoading(snapshot === null)
    setAttempt((value) => value + 1)
  }

  const condition = snapshot ? weatherCondition(snapshot.code) : null
  const icon =
    condition?.icon ?? (clock.band.id === 'night' ? 'clear' : 'partly')
  const isDay = snapshot ? snapshot.isDay : clock.band.id !== 'night'
  const stale = failed && snapshot !== null
  const offsetNote = berlinOffsetNote()
  const temp = snapshot ? temperatureParts(snapshot.temp) : null

  return (
    <section
      className="today-sky"
      data-sky={clock.band.id}
      data-cond={icon}
      aria-label="الطقس والوقت في ألمانيا"
    >
      <SkyScene />
      <span className="today-sky__band" aria-hidden="true" />
      <span className="today-sky__grain" aria-hidden="true" />
      <span className="today-sky__frame" aria-hidden="true" />

      <div className="today-sky__head">
        <button
          type="button"
          className="today-city"
          onClick={onOpenCities}
          aria-haspopup="dialog"
          aria-label={`المدينة: ${city.ar}. بدّل المدينة الألمانية`}
        >
          <LocationIcon size={14} />
          <span className="today-city__ar">{city.ar}</span>
          <span className="today-city__de" lang="de" dir="ltr">
            {city.de}
          </span>
          <ChevronDownIcon size={13} className="today-city__chevron" />
        </button>
        <span className="today-sky__stamp">
          <BrandMark className="today-sky__seal" />
          <span className="today-sky__stamp-text">
            <b dir="ltr">K3</b>
            <i lang="de" dir="ltr">
              Der Glutlaut
            </i>
          </span>
        </span>
      </div>

      <div className="today-sky__main">
        <div className="today-sky__weather">
          <span className="today-sky__medallion">
            <WeatherGlyph
              icon={icon}
              isDay={isDay}
              size={74}
              className="today-sky__glyph"
            />
          </span>
          <div className="today-sky__reading">
            <p className="today-temp" dir="ltr" aria-live="polite">
              {temp ? (
                <>
                  {temp.sign}
                  {temp.figure}
                  <span className="today-temp__deg">°</span>
                </>
              ) : loading ? (
                '…'
              ) : (
                '—'
              )}
            </p>
            {snapshot && condition ? (
              <>
                <p className="today-cond">{condition.ar}</p>
                <p className="today-cond__de" lang="de" dir="ltr">
                  {condition.de}
                </p>
              </>
            ) : (
              <p className="today-cond">
                {loading ? 'نقرأ السماء…' : 'الطقس غير متاح'}
              </p>
            )}
          </div>
        </div>

        <div className="today-sky__time">
          <p className="today-sky__place">
            ألمانيا
            <bdi className="today-sky__zone" dir="ltr">
              {clock.zone}
            </bdi>
          </p>
          <p
            className="today-clock"
            dir="ltr"
            aria-label={`الساعة الآن في ألمانيا ${clock.hh}:${clock.mm}:${clock.ss}`}
          >
            <span>
              {clock.hh}:{clock.mm}
            </span>
            <span className="today-clock__sec" aria-hidden="true">
              {clock.ss}
            </span>
          </p>
          <p className="today-date">{clock.dateAr}</p>
          <p className="today-date-de" lang="de" dir="ltr">
            {clock.dateDe}
          </p>
          {offsetNote && <p className="today-offset">{offsetNote}</p>}
        </div>
      </div>

      {snapshot && condition ? (
        <>
          <div className="today-sky__stats">
            <span className="today-stat">
              <i>العظمى</i>
              <b dir="ltr">{formatDeg(snapshot.max)}</b>
            </span>
            <span className="today-stat">
              <i>الصغرى</i>
              <b dir="ltr">{formatDeg(snapshot.min)}</b>
            </span>
            <span className="today-stat">
              <i>الإحساس</i>
              <b dir="ltr">{formatDeg(snapshot.feels)}</b>
            </span>
            <span className="today-stat">
              <i>الريح</i>
              <b dir="ltr">
                {Math.round(snapshot.wind)} <small>كم/س</small>
              </b>
            </span>
            <span className="today-stat">
              <i>الرطوبة</i>
              <b dir="ltr">{Math.round(snapshot.humidity)}٪</b>
            </span>
          </div>
          <DaylightArc
            sunrise={snapshot.sunrise}
            sunset={snapshot.sunset}
            minutesOfDay={clock.minutesOfDay}
          />
          {stale && (
            <div className="today-sky__notice" role="status">
              <span>
                بلا اتصال
                {failedAge ? ` · آخر قراءة ${failedAge}` : ''}
              </span>
              <button type="button" onClick={retry}>
                <RefreshIcon size={13} />
                تحديث
              </button>
            </div>
          )}
        </>
      ) : loading ? (
        <p className="today-sky__status" role="status">
          نجلب طقس {city.ar} من Open-Meteo…
        </p>
      ) : (
        <div className="today-sky__notice today-sky__notice--error" role="alert">
          <span>تعذّر جلب الطقس. الساعة والتحية تعملان دون إنترنت.</span>
          <button type="button" onClick={retry}>
            <RefreshIcon size={13} />
            حاول مجددًا
          </button>
        </div>
      )}

      <div className="today-sky__foot">
        <span className="today-next">
          التحية التالية{' '}
          <bdi lang="de" dir="ltr">
            {clock.nextBand.greeting}
          </bdi>{' '}
          · <span dir="ltr">{formatHourMinute(clock.nextAtHour)}</span>
        </span>
        <span className="today-source">
          الطقس من{' '}
          <a href={WEATHER_SOURCE_URL} target="_blank" rel="noreferrer">
            Open-Meteo
          </a>
        </span>
      </div>
    </section>
  )
}
