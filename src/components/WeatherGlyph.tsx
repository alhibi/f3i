import type { WeatherIcon } from '../lib/weather'

type Props = {
  icon: WeatherIcon
  isDay: boolean
  size?: number
  className?: string
}

/**
 * Hand-built SVG weather glyphs for the Germany sky plate. Each condition is a
 * small layered scene (sun or moon, cloud, rain, snow, fog, lightning) with
 * quiet CSS motion that the app-wide reduced-motion rule switches off.
 */
export function WeatherGlyph({ icon, isDay, size = 68, className }: Props) {
  return (
    <svg
      className={className ? `weather-glyph ${className}` : 'weather-glyph'}
      width={size}
      height={size}
      viewBox="0 0 92 92"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="wg-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f8c56e" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#f8c56e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wg-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f3e3c4" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#f3e3c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wg-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf8ed" />
          <stop offset="100%" stopColor="#d8d2c6" />
        </linearGradient>
        <linearGradient id="wg-cloud-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7dfd0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#bdb5a6" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {(icon === 'clear' || icon === 'partly') && (
        <g>
          {isDay ? (
            <>
              <circle cx="48" cy="42" r="32" fill="url(#wg-glow)" />
              <g className="wg-sun">
                <circle cx="48" cy="42" r="13" fill="#f8c56e" />
                <circle cx="48" cy="42" r="17.5" stroke="#f8c56e" strokeOpacity="0.35" strokeWidth="1.4" />
                {Array.from({ length: 10 }, (_, index) => {
                  const angle = (index * Math.PI * 2) / 10
                  const inner = 22
                  const outer = 30
                  return (
                    <line
                      key={index}
                      x1={48 + Math.cos(angle) * inner}
                      y1={42 + Math.sin(angle) * inner}
                      x2={48 + Math.cos(angle) * outer}
                      y2={42 + Math.sin(angle) * outer}
                      stroke="#f8c56e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  )
                })}
              </g>
            </>
          ) : (
            <>
              <circle cx="48" cy="42" r="32" fill="url(#wg-moon-glow)" />
              <g className="wg-moon">
                <path
                  d="M59 22a24 24 0 1 0 12 40 21 21 0 0 1-12-40Z"
                  fill="#f3e4c6"
                />
              </g>
              <g fill="#f3e4c6">
                <circle className="wg-twinkle wg-twinkle--a" cx="22" cy="26" r="1.6" />
                <circle className="wg-twinkle wg-twinkle--b" cx="72" cy="64" r="1.3" />
                <circle className="wg-twinkle wg-twinkle--c" cx="28" cy="66" r="1.1" />
              </g>
            </>
          )}
        </g>
      )}

      {icon === 'partly' && (
        <g className="wg-cloud wg-cloud--low">
          <path
            d="M22 72h41a11 11 0 0 0 1.5-21.9A16.5 16.5 0 0 0 34 44a12.5 12.5 0 0 0-12 28Z"
            fill="url(#wg-cloud)"
          />
        </g>
      )}

      {(icon === 'cloudy' || icon === 'fog' || icon === 'rain' || icon === 'drizzle' || icon === 'snow' || icon === 'thunder') && (
        <>
          <g className="wg-cloud wg-cloud--back" opacity="0.85">
            <path
              d="M20 50h36a10 10 0 0 0 1.4-19.9A15 15 0 0 0 30 25a11.4 11.4 0 0 0-10 25Z"
              fill="url(#wg-cloud-back)"
            />
          </g>
          <g className="wg-cloud">
            <path
              d={
                icon === 'thunder'
                  ? 'M22 60h42a11.5 11.5 0 0 0 1.6-22.9A17 17 0 0 0 34.4 32 13 13 0 0 0 22 60Z'
                  : 'M24 58h42a11.5 11.5 0 0 0 1.6-22.9A17 17 0 0 0 36.4 30 13 13 0 0 0 24 58Z'
              }
              fill={icon === 'thunder' ? '#a9a39a' : 'url(#wg-cloud)'}
            />
          </g>
        </>
      )}

      {icon === 'fog' && (
        <g stroke="#f4ead8" strokeWidth="2.6" strokeLinecap="round" opacity="0.82">
          <line className="wg-fog wg-fog--a" x1="20" y1="67" x2="66" y2="67" />
          <line className="wg-fog wg-fog--b" x1="28" y1="75" x2="72" y2="75" />
          <line className="wg-fog wg-fog--c" x1="16" y1="83" x2="54" y2="83" />
        </g>
      )}

      {icon === 'drizzle' && (
        <g stroke="#bcd9ec" strokeWidth="2.4" strokeLinecap="round">
          <line className="wg-drop wg-drop--a" x1="32" y1="66" x2="30" y2="72" />
          <line className="wg-drop wg-drop--b" x1="44" y1="66" x2="42" y2="73" />
          <line className="wg-drop wg-drop--c" x1="56" y1="66" x2="54" y2="72" />
          <line className="wg-drop wg-drop--d" x1="66" y1="66" x2="64" y2="72" />
        </g>
      )}

      {icon === 'rain' && (
        <g stroke="#a9d2ef" strokeWidth="2.6" strokeLinecap="round">
          <line className="wg-drop wg-drop--a" x1="32" y1="65" x2="27" y2="78" />
          <line className="wg-drop wg-drop--b" x1="46" y1="65" x2="41" y2="78" />
          <line className="wg-drop wg-drop--c" x1="60" y1="65" x2="55" y2="78" />
        </g>
      )}

      {icon === 'snow' && (
        <g fill="#f7f3ea">
          <circle className="wg-flake wg-flake--a" cx="31" cy="70" r="2.7" />
          <circle className="wg-flake wg-flake--b" cx="46" cy="76" r="2.4" />
          <circle className="wg-flake wg-flake--c" cx="61" cy="69" r="2.8" />
          <circle className="wg-flake wg-flake--d" cx="70" cy="79" r="1.8" />
        </g>
      )}

      {icon === 'thunder' && (
        <path
          className="wg-bolt"
          d="M49 59 39 76h8l-4.5 12L58 68h-8.5l5-9Z"
          fill="#f8c56e"
        />
      )}
    </svg>
  )
}
