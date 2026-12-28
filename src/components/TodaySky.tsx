import { useEffect, useState } from 'react'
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
import { ChevronDownIcon, LocationIcon, RefreshIcon } from './Icons'
import { SkyScene } from './SkyScene'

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
              <circle className="today-daylight__dot" cx={x} cy={y} r="3.8" />
            </>
          ) : (
            <circle
              className="today-daylight__dot is-rest"
              cx={x}
              cy={y}
              r="2.8"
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
 * The window onto Germany: a printed letterpress sky card that carries the
 * chosen city's weather from Open-Meteo, the live Berlin clock, the daylight
 * arc and the next greeting. The sky window is painted from the German day
 * phase and the weather condition; the reading sits on warm paper below it,
 * like a postcard from the same print shop as the K3 masthead and the
 * personal card. It stays useful offline with the last reading.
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
      <div className="today-sky__plate">
        <SkyScene icon={icon} />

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
      </div>

      <div className="today-sky__body">
        <div className="today-sky__hero">
          <p
            className={temp ? 'today-temp' : 'today-temp today-temp--pending'}
            dir="ltr"
            aria-live="polite"
          >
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
          <div className="today-sky__summary">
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

        <div className="today-sky__meta">
          <div className="today-sky__dates">
            <p className="today-date">{clock.dateAr}</p>
            <p className="today-date-de" lang="de" dir="ltr">
              {clock.dateDe}
            </p>
          </div>
          <div className="today-sky__time">
            <p className="today-clock" dir="ltr">
              <span className="sr-only">
                الساعة الآن في ألمانيا{' '}
              </span>
              <span>
                {clock.hh}:{clock.mm}
              </span>
              <span className="today-clock__sec" aria-hidden="true">
                {clock.ss}
              </span>
            </p>
            <p className="today-sky__place">
              ألمانيا
              <bdi className="today-sky__zone" dir="ltr">
                {clock.zone}
              </bdi>
            </p>
          </div>
        </div>
        {offsetNote && <p className="today-offset">{offsetNote}</p>}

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
              <div className="today-sky__notice">
                <span role="status">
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
          <div className="today-sky__notice today-sky__notice--error">
            <span role="alert">
              تعذّر جلب الطقس. الساعة والتحية تعملان دون إنترنت.
            </span>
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
      </div>
    </section>
  )
}
