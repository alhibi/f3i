import { memo, type CSSProperties } from 'react'
import type { WeatherIcon } from '../lib/weather'

/** Saffron embers drifting up from the town's roofs — the Glutlaut's warm air. */
const EMBERS = [
  { x: 67, bottom: 24, size: 2.4, delay: 0, duration: 9.2, drift: 7 },
  { x: 71, bottom: 28, size: 1.7, delay: 2.3, duration: 11.4, drift: -6 },
  { x: 75, bottom: 23, size: 2.2, delay: 4.4, duration: 9.8, drift: 8 },
  { x: 79, bottom: 27, size: 1.6, delay: 6.2, duration: 12.2, drift: -7 },
  { x: 83, bottom: 22, size: 1.9, delay: 1.2, duration: 10.6, drift: 6 },
  { x: 63, bottom: 21, size: 1.4, delay: 7.6, duration: 11.8, drift: -5 },
] as const

/** Star field of the night sky, in the 360 × 190 panel space. */
const STARS: ReadonlyArray<readonly [number, number, number]> = [
  [22, 66, 1],
  [40, 30, 0.85],
  [52, 100, 0.9],
  [62, 44, 0.8],
  [92, 16, 0.8],
  [122, 24, 1.15],
  [130, 74, 0.9],
  [138, 46, 1],
  [134, 114, 0.8],
  [150, 14, 1.05],
  [160, 64, 0.85],
  [172, 100, 0.8],
  [186, 34, 1],
  [198, 112, 0.75],
  [206, 58, 0.8],
  [212, 12, 0.9],
  [224, 70, 1],
  [238, 104, 0.8],
  [250, 26, 1.1],
  [268, 56, 0.8],
  [284, 12, 0.9],
  [292, 64, 0.8],
  [298, 86, 1],
  [314, 40, 0.85],
  [330, 66, 1],
  [344, 20, 0.9],
  [352, 100, 0.8],
  [336, 92, 0.75],
  [116, 104, 0.7],
  [180, 78, 0.75],
  [256, 86, 0.8],
  [308, 16, 0.85],
  [18, 18, 0.8],
  [76, 14, 0.8],
  [146, 36, 0.8],
  [276, 100, 0.7],
]

/** Rain streaks: spread across the panel, each with its own slow or quick fall. */
const RAIN = Array.from({ length: 18 }, (_, index) => ({
  x: 3 + ((index * 41) % 94),
  delay: ((index * 13) % 10) / 10,
  dur: 0.86 + ((index * 7) % 5) * 0.08,
  len: 7 + ((index * 3) % 5) * 1.3,
}))

/** Snowflakes: slower, wider, drifting left and right as they fall. */
const SNOW = Array.from({ length: 22 }, (_, index) => ({
  x: 2 + ((index * 37) % 96),
  delay: ((index * 19) % 12) * 0.9,
  dur: 7.5 + ((index * 5) % 5) * 0.9,
  size: 2 + ((index * 3) % 4) * 0.7,
  drift: (index % 2 === 0 ? 1 : -1) * (8 + ((index * 7) % 14)),
}))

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
 * The weather window: a printed letterpress sky over a small German town.
 * The day phase and the Open-Meteo condition switch its palette and its
 * weather — a low sun at dawn and dusk, a crescent moon and stars at night,
 * cut-paper clouds, rain, snow, fog, a sheet of lightning, and embers rising
 * from the roofs. The town, the land and the window's contents are physical
 * left-to-right artwork, so they use physical `left`, never the RTL flow.
 *
 * Memoised: the card's clock ticks every second, but the artwork only
 * changes when the weather condition changes.
 */
export const SkyScene = memo(function SkyScene({
  icon,
}: {
  icon: WeatherIcon
}) {
  const rainy = icon === 'rain' || icon === 'thunder'
  const drizzly = icon === 'drizzle'
  const snowy = icon === 'snow'
  const foggy = icon === 'fog'
  const stormy = icon === 'thunder'

  return (
    <div className="today-sky__scene" aria-hidden="true">
      <span className="today-sky__glow" />
      <span className="today-sky__orb" />

      <svg
        className="today-sky__sky"
        viewBox="0 0 360 190"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <defs>
          <linearGradient id="k3-sky-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="sky-cloud-hi" />
            <stop offset="1" className="sky-cloud-lo" />
          </linearGradient>
        </defs>

        <g className="sky-stars">
          {STARS.map(([x, y, r], index) => (
            <circle
              key={index}
              className="sky-star"
              cx={x}
              cy={y}
              r={r}
              style={{ animationDelay: `${(index % 7) * 0.7}s` }}
            />
          ))}
          <path
            className="sky-star sky-star--spark"
            d="M112 23.4c.6 4.2 2.4 6 6.6 6.6-4.2.6-6 2.4-6.6 6.6-.6-4.2-2.4-6-6.6-6.6 4.2-.6 6-2.4 6.6-6.6Z"
            style={{ animationDelay: '1.2s' }}
          />
          <path
            className="sky-star sky-star--spark"
            d="M238 78.7c.5 3.4 1.9 4.8 5.3 5.3-3.4.5-4.8 1.9-5.3 5.3-.5-3.4-1.9-4.8-5.3-5.3 3.4-.5 4.8-1.9 5.3-5.3Z"
            style={{ animationDelay: '2.6s' }}
          />
        </g>

        <g className="sky-birds">
          <path d="M160 62c3.2-3.4 6.4-3.4 9.6 0 3.2-3.4 6.4-3.4 9.6 0" />
          <path d="M186 50c2.4-2.6 4.8-2.6 7.2 0 2.4-2.6 4.8-2.6 7.2 0" />
          <path d="M142 72c2-2.1 4-2.1 6 0 2-2.1 4-2.1 6 0" />
        </g>

        <g>
          <path
            className="sky-cloud sky-cloud--c"
            d="M234 123 C230 117 238 111 248 112 C256 105 274 104 284 110 C296 105 314 109 320 116 C328 117 332 120 330 124 Z"
            fill="url(#k3-sky-cloud)"
          />
          <path
            className="sky-cloud sky-cloud--b"
            d="M136 66 C128 66 124 60 126 54 C128 49 133 46 139 47 C142 39 151 35 159 39 C166 33 178 35 182 43 C190 42 198 47 198 55 C202 56 204 59 203 62 C202 64 200 66 197 66 Z"
            fill="url(#k3-sky-cloud)"
          />
          <path
            className="sky-cloud sky-cloud--a"
            d="M22 128 C12 128 6 120 8 111 C10 103 17 98 26 99 C30 88 42 81 55 85 C63 72 82 69 94 80 C107 74 123 80 128 92 C140 90 152 97 152 108 C153 116 148 124 138 128 Z"
            fill="url(#k3-sky-cloud)"
          />
        </g>
      </svg>

      <svg
        className="today-sky__land"
        viewBox="0 0 360 100"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        {/* Far ridge with a distant hamlet on its left shoulder. */}
        <path
          className="sky-ridge sky-ridge--far"
          d="M0 62 C26 52 52 46 80 50 C106 54 126 60 152 54 C180 47 198 38 224 44 C246 49 264 58 290 48 C312 40 336 38 360 48 V100 H0 Z"
        />
        <path
          className="sky-hamlet"
          d="M102 58 v-5 l4-3.4 4 3.4 v5 Z M111 59 v-4 l3.4-2.8 3.4 2.8 v4 Z M119 59 v-5 l3-2.6 3 2.6 v5 Z"
        />
        <path
          className="sky-rim"
          d="M0 62 C26 52 52 46 80 50 C106 54 126 60 152 54 C180 47 198 38 224 44 C246 49 264 58 290 48 C312 40 336 38 360 48"
        />

        {/* Mid ridge; the town sits on its right plateau. */}
        <path
          className="sky-ridge sky-ridge--mid"
          d="M0 74 C34 66 68 68 102 72 C138 76 168 66 198 60 C226 54 252 56 282 56 C312 56 338 60 360 56 V100 H0 Z"
        />
        <path
          className="sky-rim"
          d="M0 74 C34 66 68 68 102 72 C138 76 168 66 198 60 C226 54 252 56 282 56 C312 56 338 60 360 56"
        />

        <g className="sky-town">
          <path d="M226 24 L230.5 32 L228.5 32 L233.5 41 L231 41 L237 51 L234 51 L240 61 L212 61 L218 51 L215 51 L221 41 L218.5 41 L223.5 32 L221.5 32 Z" />
          <path d="M241 59 V40 L251 27 L261 40 V59 Z" />
          <path d="M244 36 V29 H247 V38 Z" />
          <path d="M265 59 V24 H277 V59 Z" />
          <path d="M271 2 L279 25 H263 Z" />
          <path d="M271 0 L272.2 4 L271 8 L269.8 4 Z" />
          <path d="M278 59 V42 L289 30 L300 42 V59 Z" />
          <path d="M293.5 36 V27 H296.8 V39 Z" />
          <path d="M302 59 V46 L310.5 36 L319 46 V59 Z" />
          <path d="M321 59 V52 L328 44 L335 52 V59 Z" />
          <path d="M341 26 L345 33 L343.3 33 L347.5 41 L345.4 41 L350 50 L347.6 50 L352.5 61 L329.5 61 L334.4 50 L332 50 L336.6 41 L334.5 41 L338.7 33 L337 33 Z" />
        </g>

        <g className="sky-windows">
          <rect x="249.6" y="34" width="2.6" height="3.4" rx=".6" />
          <rect x="244.5" y="44" width="3" height="4.2" rx=".6" />
          <rect x="254.5" y="44" width="3" height="4.2" rx=".6" />
          <rect x="244.5" y="51.4" width="3" height="4.2" rx=".6" />
          <rect x="254.5" y="51.4" width="3" height="4.2" rx=".6" />
          <rect x="269" y="31" width="4" height="8" rx="2" />
          <rect x="269" y="44" width="4" height="7" rx="2" />
          <rect x="286.8" y="38" width="4" height="4" rx="2" />
          <rect x="282" y="47" width="3.2" height="4.4" rx=".6" />
          <rect x="293" y="47" width="3.2" height="4.4" rx=".6" />
          <rect x="306" y="50" width="3" height="4" rx=".6" />
          <rect x="313" y="50" width="3" height="4" rx=".6" />
          <rect x="325" y="53.4" width="2.6" height="3.4" rx=".6" />
        </g>

        {/* Near ridge, firs and the foreground that folds the scene together. */}
        <path
          className="sky-ridge sky-ridge--near"
          d="M0 90 C44 82 92 86 138 90 C186 94 232 84 280 86 C314 88 340 90 360 86 V100 H0 Z"
        />
        <g className="sky-firs">
          <path d="M31 92 L35 83 L33.6 83 L37.2 75 L35.4 75 L39.4 67 L43.4 75 L41.6 75 L45.2 83 L43.8 83 L47.6 92 Z" />
          <path d="M52 94 L55.4 86 L54.2 86 L57.2 79 L55.8 79 L59 72 L62.2 79 L60.8 79 L63.8 86 L62.6 86 L66 94 Z" />
          <path d="M300 93 L304 84 L302.4 84 L306.4 75 L304.6 75 L308.8 66 L313 75 L311.2 75 L315.2 84 L313.6 84 L317.6 93 Z" />
        </g>
      </svg>

      {rainy && (
        <span className="today-sky__rain">
          {RAIN.map((drop, index) => (
            <i
              key={index}
              className="sky-drop"
              style={
                {
                  '--drop-x': `${drop.x}%`,
                  '--drop-d': `${drop.delay}s`,
                  '--drop-t': `${drop.dur}s`,
                  '--drop-h': `${drop.len}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}
      {drizzly && (
        <span className="today-sky__rain today-sky__rain--light">
          {RAIN.slice(0, 10).map((drop, index) => (
            <i
              key={index}
              className="sky-drop"
              style={
                {
                  '--drop-x': `${drop.x}%`,
                  '--drop-d': `${drop.delay + index * 0.13}s`,
                  '--drop-t': `${drop.dur + 0.5}s`,
                  '--drop-h': `${Math.max(4, drop.len - 3)}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}
      {snowy && (
        <span className="today-sky__snow">
          {SNOW.map((flake, index) => (
            <i
              key={index}
              className="sky-flake"
              style={
                {
                  '--flake-x': `${flake.x}%`,
                  '--flake-d': `${flake.delay}s`,
                  '--flake-t': `${flake.dur}s`,
                  '--flake-s': `${flake.size}px`,
                  '--flake-drift': `${flake.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}
      {foggy && (
        <span className="today-sky__fog">
          <i />
          <i />
          <i />
        </span>
      )}
      {stormy && <span className="today-sky__flash" />}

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

      <span className="today-sky__grain" />
    </div>
  )
})
