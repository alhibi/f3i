import type { Ref } from 'react'
import { K3_FULL } from '../brand/mark.full.generated'

type Props = {
  svgRef?: Ref<SVGSVGElement>
}

/**
 * Calligraphic "nib" strokes that write the K just ahead of its ink fill.
 * The coordinates follow the letter's own spine / blades from K3_FULL.
 */
const K_NIBS = [
  { id: 'stem', d: 'M 200 482 C 198 420 194 330 198 228 C 200 190 204 158 212 136' },
  { id: 'arm', d: 'M 272 350 C 330 314 384 250 418 182 C 428 162 446 146 470 140' },
  { id: 'leg', d: 'M 262 338 C 318 366 368 414 400 462 C 410 478 422 490 438 496' },
] as const

/**
 * The K3 entrance signature, inked from K3_FULL.
 *
 * Every piece the scene animates carries a `data-fx` hook. The static markup
 * is already the 0 ms frame (camera tight on the ember seed, ink hidden behind
 * its feathered masks) so the first paint never flashes the finished logo.
 *
 * Rendering layers, back to front:
 *   paper curtain (CSS) → this SVG (material gradients, feathered ink masks,
 *   camera group) → the ember/dust canvas in StartupExperience.
 */
export function SignatureArt({ svgRef }: Props) {
  const F = K3_FULL
  const P = F.palette
  const { sun, marks, head, k, three, flames, beast } = F

  return (
    <svg
      ref={svgRef}
      className="intro-svg"
      viewBox="-40 -52 1080 744"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* ── Sun: a lit oxblood disc, not a flat fill ─────────────────── */}
        <radialGradient id="k3-sun-fill" cx="34%" cy="27%" r="82%">
          <stop offset="0" stopColor="#BC4030" />
          <stop offset="0.28" stopColor="#9F2C20" />
          <stop offset="0.6" stopColor="#8B2219" />
          <stop offset="0.85" stopColor="#741A12" />
          <stop offset="1" stopColor="#5B130D" />
        </radialGradient>
        <radialGradient id="k3-sun-shade" cx="72%" cy="80%" r="74%">
          <stop offset="0.34" stopColor="#3A0906" stopOpacity="0" />
          <stop offset="1" stopColor="#3A0906" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id="k3-sun-light" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFD9A8" stopOpacity="0.36" />
          <stop offset="0.5" stopColor="#FFB27A" stopOpacity="0.1" />
          <stop offset="1" stopColor="#FFB27A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="k3-sun-rim" x1="0.08" y1="0" x2="0.86" y2="1">
          <stop offset="0" stopColor="#FFD8AD" stopOpacity="0.6" />
          <stop offset="0.42" stopColor="#FFD8AD" stopOpacity="0.08" />
          <stop offset="1" stopColor="#240504" stopOpacity="0.4" />
        </linearGradient>

        {/* ── Ink + cream materials ─────────────────────────────────────── */}
        <linearGradient id="k3-ink-fill" x1="0.08" y1="0" x2="0.88" y2="1">
          <stop offset="0" stopColor="#33241B" />
          <stop offset="0.36" stopColor="#1C1511" />
          <stop offset="0.72" stopColor="#120D0A" />
          <stop offset="1" stopColor="#0A0705" />
        </linearGradient>
        <linearGradient id="k3-beast-fill" x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0" stopColor="#2C1F17" />
          <stop offset="0.45" stopColor="#18120E" />
          <stop offset="1" stopColor="#0A0706" />
        </linearGradient>
        <linearGradient id="k3-cream-fill" x1="0.1" y1="0" x2="0.84" y2="1">
          <stop offset="0" stopColor="#FFFCF4" />
          <stop offset="0.34" stopColor="#FBF1DD" />
          <stop offset="0.68" stopColor="#F3E3C9" />
          <stop offset="0.88" stopColor="#E6CFAD" />
          <stop offset="1" stopColor="#D7B890" />
        </linearGradient>
        <linearGradient id="k3-three-shade" x1="0.15" y1="0" x2="0.8" y2="1">
          <stop offset="0.42" stopColor="#8A5A2E" stopOpacity="0" />
          <stop offset="1" stopColor="#7C4A22" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="k3-sheen-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFBEF" stopOpacity="0" />
          <stop offset="0.38" stopColor="#FFFBEF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFBEF" stopOpacity="0.9" />
          <stop offset="0.62" stopColor="#FFFBEF" stopOpacity="0" />
          <stop offset="1" stopColor="#FFFBEF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="k3-nib-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0AE45" />
          <stop offset="0.6" stopColor="#F28B36" />
          <stop offset="1" stopColor="#EF5F26" />
        </linearGradient>

        {/* ── Fire + creature accents ───────────────────────────────────── */}
        <linearGradient id="k3-flame-outer" x1="0.2" y1="1" x2="0.7" y2="0">
          <stop offset="0" stopColor="#B03615" />
          <stop offset="0.28" stopColor="#E35420" />
          <stop offset="0.62" stopColor="#F47B2D" />
          <stop offset="1" stopColor="#F9B850" />
        </linearGradient>
        <linearGradient id="k3-flame-tall" x1="0.3" y1="1" x2="0.65" y2="0">
          <stop offset="0" stopColor="#D65D1E" />
          <stop offset="0.35" stopColor="#F09A3C" />
          <stop offset="0.72" stopColor="#F3B655" />
          <stop offset="1" stopColor="#FFDB8E" />
        </linearGradient>
        <linearGradient id="k3-flame-hot" x1="0.3" y1="1" x2="0.6" y2="0">
          <stop offset="0" stopColor="#FFE3A8" />
          <stop offset="0.45" stopColor="#F6BE60" />
          <stop offset="1" stopColor="#F09A3C" />
        </linearGradient>
        <linearGradient id="k3-flame-core" x1="0.4" y1="1" x2="0.6" y2="0">
          <stop offset="0" stopColor="#7C1B11" />
          <stop offset="1" stopColor="#C53719" />
        </linearGradient>
        <linearGradient id="k3-spine-fill" gradientUnits="userSpaceOnUse" x1="290" y1="360" x2="872" y2="268">
          <stop offset="0" stopColor="#EF5F26" />
          <stop offset="0.52" stopColor="#F58A36" />
          <stop offset="1" stopColor="#FFD98A" />
        </linearGradient>
        <linearGradient id="k3-marking-fill" gradientUnits="userSpaceOnUse" x1="430" y1="340" x2="750" y2="300">
          <stop offset="0" stopColor="#E89A3A" />
          <stop offset="0.5" stopColor="#F0AE45" />
          <stop offset="1" stopColor="#FFD57E" />
        </linearGradient>
        <radialGradient id="k3-ember-fill" cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#FFF0C2" />
          <stop offset="0.4" stopColor="#F0AE45" />
          <stop offset="1" stopColor="#EF5F26" />
        </radialGradient>
        <radialGradient id="k3-ember-flame" cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#FFE6B0" />
          <stop offset="0.42" stopColor="#F58A36" />
          <stop offset="1" stopColor="#D8481C" />
        </radialGradient>
        <radialGradient id="k3-eye-fill" cx="42%" cy="44%" r="66%">
          <stop offset="0" stopColor="#FFE9AE" />
          <stop offset="0.55" stopColor="#F0AE45" />
          <stop offset="1" stopColor="#CE7A22" />
        </radialGradient>
        <radialGradient id="k3-eye-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F7B24C" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#EF5F26" stopOpacity="0.2" />
          <stop offset="1" stopColor="#EF5F26" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="k3-breath-fill" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#F0AE45" stopOpacity="0.25" />
          <stop offset="0.5" stopColor="#EF5F26" />
          <stop offset="1" stopColor="#FFD27A" />
        </linearGradient>
        <linearGradient id="k3-breath-core" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#FFE3A8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#F0AE45" />
        </linearGradient>

        {/* ── Organic reveal gradients (luminance masks) ────────────────── */}
        <linearGradient
          id="k3-mask-three"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="60"
          x2="0"
          y2="580"
          gradientTransform="translate(0 -520)"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient
          id="k3-mask-stem"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="520"
          x2="0"
          y2="110"
          gradientTransform="translate(0 420)"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient
          id="k3-mask-arm"
          gradientUnits="userSpaceOnUse"
          x1="246"
          y1="0"
          x2="500"
          y2="0"
          gradientTransform="translate(-280 0)"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient
          id="k3-mask-leg"
          gradientUnits="userSpaceOnUse"
          x1="230"
          y1="0"
          x2="450"
          y2="0"
          gradientTransform="translate(-250 0)"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient
          id="k3-mask-head"
          gradientUnits="userSpaceOnUse"
          x1="260"
          y1="0"
          x2="30"
          y2="0"
          gradientTransform="translate(260 0)"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>

        {/* ── Clip paths + masks ────────────────────────────────────────── */}
        <clipPath id="intro-disc-clip">
          <path d={sun.path} />
        </clipPath>
        <clipPath id="intro-three-clip">
          <path d={three.body} />
        </clipPath>
        <clipPath id="intro-k-clip">
          <path d={k.stem} />
          <path d={k.arm} />
          <path d={k.leg} />
        </clipPath>
        <mask id="intro-three-mask" maskUnits="userSpaceOnUse" x="420" y="50" width="520" height="540">
          <rect x="420" y="50" width="520" height="540" fill="url(#k3-mask-three)" />
        </mask>
        <mask id="intro-kstem-mask" maskUnits="userSpaceOnUse" x="88" y="96" width="232" height="420">
          <rect x="88" y="96" width="232" height="420" fill="url(#k3-mask-stem)" />
        </mask>
        <mask id="intro-karm-mask" maskUnits="userSpaceOnUse" x="236" y="104" width="280" height="420">
          <rect x="236" y="104" width="280" height="420" fill="url(#k3-mask-arm)" />
        </mask>
        <mask id="intro-kleg-mask" maskUnits="userSpaceOnUse" x="220" y="286" width="250" height="230">
          <rect x="220" y="286" width="250" height="230" fill="url(#k3-mask-leg)" />
        </mask>
        <mask id="intro-head-mask" maskUnits="userSpaceOnUse" x="0" y="270" width="270" height="230">
          <rect x="0" y="270" width="270" height="230" fill="url(#k3-mask-head)" />
        </mask>
        <mask id="intro-beast-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="640">
          <path
            data-fx="beast-mask"
            d={beast.maskPath}
            pathLength={1000}
            fill="none"
            stroke="#fff"
            strokeWidth={beast.maskStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
        </mask>
        {/* The reveal mask covers the camera's opening envelope so the zoomed
            dolly-back frames are never cropped; outside it the art is blank. */}
        <mask id="intro-reveal-mask" maskUnits="userSpaceOnUse" x="-380" y="-150" width="1400" height="920">
          <rect x="-380" y="-150" width="1400" height="920" fill="#fff" />
          <circle data-fx="reveal-hole" cx={sun.cx} cy={sun.cy} r="0" fill="#000" />
        </mask>
      </defs>

            <g className="intro-art" mask="url(#intro-reveal-mask)">
        {/* Camera rig: outer pan (x/y), inner zoom + roll around the artboard
            centre via svgOrigin so every path stays in art coordinates. */}
        <g data-fx="camera-move" transform="translate(-262 4)">
          <g
            data-fx="camera"
            transform="matrix(1.4777 -0.0826 0.0826 1.4777 -265.3 -111.6)"
          >
          {/* Registration rules and print marks */}
          <g data-fx="marks" style={{ opacity: 0 }}>
            <g fill="none" stroke={P.ink} strokeWidth="2" opacity="0.55">
              <path data-fx="rule-top" d={marks.ruleTop} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              <path data-fx="rule-bottom" d={marks.ruleBottom} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
            </g>
            <g fill={P.ink} opacity="0.7">
              <path data-fx="diamond-top" d={marks.diamondTop} />
              <path data-fx="diamond-bottom" d={marks.diamondBottom} fill={P.flame} />
            </g>
            <g data-fx="crosshair" fill="none" stroke={P.ink} strokeWidth="2.5" opacity="0.65">
              <circle cx={marks.crosshair.cx} cy={marks.crosshair.cy} r={marks.crosshair.r} />
              <path data-fx="cross-h" d={marks.crosshair.h} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              <path data-fx="cross-v" d={marks.crosshair.v} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
            </g>
          </g>

          {/* The oxblood sun: lit disc, shaded sweep, engraved rings, flame corona */}
          <g data-fx="sun" style={{ opacity: 0 }}>
            <ellipse
              cx={sun.cx + 16}
              cy={sun.cy + 26}
              rx={sun.r + 4}
              ry={sun.r - 2}
              fill="#3B0C08"
              opacity="0.1"
            />
            <ellipse
              cx={sun.cx + 8}
              cy={sun.cy + 14}
              rx={sun.r}
              ry={sun.r - 4}
              fill="#3B0C08"
              opacity="0.12"
            />
            <path
              data-fx="sun-outer"
              d={sun.outer}
              fill="none"
              stroke={P.ink}
              strokeWidth="2.2"
              opacity="0.38"
              strokeDasharray="3 9"
            />
            <circle
              data-fx="sun-wave"
              cx={sun.cx}
              cy={sun.cy}
              r={sun.r + 8}
              fill="none"
              stroke={P.flame}
              strokeWidth="3"
              opacity="0"
              vectorEffect="non-scaling-stroke"
            />
            <path d={sun.path} fill="url(#k3-sun-fill)" />
            <g clipPath="url(#intro-disc-clip)">
              <path d={sun.sweep} fill={P.oxbloodDeep} opacity="0.36" />
              <rect x="430" y="70" width="510" height="510" fill="url(#k3-sun-shade)" />
              <circle cx={sun.cx - 64} cy={sun.cy - 92} r="196" fill="url(#k3-sun-light)" />
              <g data-fx="sun-rings" fill="none" stroke={P.oxbloodDeep} strokeWidth="5" opacity="0.56">
                {sun.rings.map((ring) => (
                  <circle
                    key={ring.r}
                    cx={sun.cx}
                    cy={sun.cy}
                    r={ring.r}
                    strokeDasharray={ring.dash}
                    transform={`rotate(${ring.rotate} ${sun.cx} ${sun.cy})`}
                  />
                ))}
              </g>
              <g
                data-fx="sun-rings-light"
                fill="none"
                stroke={P.cream}
                strokeWidth="1.4"
                opacity="0.16"
                transform={`translate(1.5 -1.5)`}
              >
                {sun.rings.map((ring) => (
                  <circle
                    key={ring.r}
                    cx={sun.cx}
                    cy={sun.cy}
                    r={ring.r}
                    strokeDasharray={ring.dash}
                    transform={`rotate(${ring.rotate} ${sun.cx} ${sun.cy})`}
                  />
                ))}
              </g>
              <g data-fx="sun-ticks" fill="none" stroke={P.cream} strokeWidth="2.5" opacity="0.22">
                {sun.ticks.map((tick, index) => (
                  <line key={index} x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2} />
                ))}
              </g>
              <path
                d={sun.path}
                fill="none"
                stroke="url(#k3-sun-rim)"
                strokeWidth="7"
                opacity="0.85"
                transform={`translate(${sun.cx} ${sun.cy}) scale(0.985) translate(${-sun.cx} ${-sun.cy})`}
              />
            </g>
          </g>

          {/* The seed: an ember drop, a diamond core and a broken ink ring */}
          <circle
            data-fx="seed-pulse"
            cx={sun.cx}
            cy={sun.cy - 8}
            r="42"
            fill="none"
            stroke={P.flame}
            strokeWidth="2"
            opacity="0"
            vectorEffect="non-scaling-stroke"
          />
          <g data-fx="seed">
            <g data-fx="seed-ring" fill="none" stroke={P.ink} strokeWidth="3" strokeLinecap="round">
              <circle cx={sun.cx} cy={sun.cy - 10} r="38" strokeDasharray="62 180" />
              <path d="M 678 272 C 690 258 708 254 722 260 C 708 266 698 276 692 288" opacity="0.7" />
            </g>
            <path
              d="M 678 286 C 694 304 698 322 688 336 C 683 343 673 343 668 336 C 658 322 662 304 678 286 Z"
              fill="url(#k3-ember-flame)"
            />
            <path
              d="M 678 304 C 686 314 688 324 683 331 C 680 335 676 335 673 331 C 668 324 670 314 678 304 Z"
              fill="#FFD98A"
            />
            <path d="M 678 344 l 10 12 l -10 12 l -10 -12 Z" fill={P.ink} />
          </g>

          {/* Breath, head and neck — inked behind the K stem */}
          <g mask="url(#intro-head-mask)">
            <g data-fx="head">
              <path d={head.breath} fill="url(#k3-breath-fill)" />
              <path d={head.breathCore} fill="url(#k3-breath-core)" />
              <path d={head.skull} fill="url(#k3-beast-fill)" />
              <path d={head.skull} fill="none" stroke="#F6E3C6" strokeWidth="1.6" opacity="0.1" />
              <path d={head.mouth} fill="none" stroke={P.cream} strokeWidth="3" strokeLinecap="round" />
              <path d={head.fang} fill={P.cream} />
              <g data-fx="eye">
                <circle cx="108" cy="370" r="24" fill="url(#k3-eye-halo)" />
                <path d={head.eye} fill="url(#k3-eye-fill)" />
                <circle cx={head.pupil.cx} cy={head.pupil.cy} r={head.pupil.r} fill={P.ink} />
                <circle cx={head.pupil.cx - 0.9} cy={head.pupil.cy - 1} r="0.9" fill="#FFF4D6" opacity="0.9" />
              </g>
              <g fill="none" stroke="url(#k3-flame-outer)" strokeWidth="3" strokeLinecap="round">
                {head.cheek.map((d) => (
                  <path key={d} d={d} />
                ))}
                {head.ears.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <path d={head.earInner} fill={P.saffron} />
              <g data-fx="whiskers" fill="none" stroke={P.ink} strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
                {head.whiskers.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </g>
          </g>

          {/* The flame-hook 3: nib draws it, ink blooms in, light sweeps across */}
          <g mask="url(#intro-three-mask)">
            <g data-fx="three">
              <path d={three.body} fill="url(#k3-cream-fill)" />
              <g clipPath="url(#intro-three-clip)">
                <rect x="440" y="70" width="500" height="520" fill="url(#k3-three-shade)" />
                <g fill="none" stroke={P.oxbloodDeep} strokeWidth="3" opacity="0.2">
                  {three.engravings.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
                <g transform="rotate(24 690 318)">
                  <rect
                    data-fx="three-sheen"
                    x="560"
                    y="20"
                    width="170"
                    height="600"
                    fill="url(#k3-sheen-band)"
                    opacity="0.62"
                  />
                </g>
              </g>
            </g>
          </g>
          <g data-fx="three-nib" opacity="0">
            <path
              data-fx="three-nib-halo"
              d={three.body}
              pathLength={1}
              fill="none"
              stroke={P.flame}
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.14"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            <path
              data-fx="three-nib-path"
              d={three.body}
              pathLength={1}
              fill="none"
              stroke={P.oxblood}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </g>

          {/* The letterpress K: feathered ink floods behind calligraphic nibs */}
          <g data-fx="k">
            <g mask="url(#intro-kstem-mask)">
              <path d={k.stem} fill="url(#k3-ink-fill)" />
            </g>
            <g mask="url(#intro-karm-mask)">
              <path d={k.arm} fill="url(#k3-ink-fill)" />
            </g>
            <g mask="url(#intro-kleg-mask)">
              <path d={k.leg} fill="url(#k3-ink-fill)" />
            </g>
            <g data-fx="k-sheen-wrap" clipPath="url(#intro-k-clip)" opacity="0">
              <path
                d="M 136 156 C 131 240 131 356 137 456"
                fill="none"
                stroke="#F6E3C6"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.12"
              />
              <path
                d="M 262 338 C 324 302 380 240 418 164"
                fill="none"
                stroke="#FFE9C8"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.1"
              />
              <g transform="rotate(24 330 300)">
                <rect
                  data-fx="k-sheen"
                  x="190"
                  y="20"
                  width="170"
                  height="600"
                  fill="url(#k3-sheen-band)"
                  opacity="0.28"
                />
              </g>
            </g>
            <path
              data-fx="k-fork"
              d={k.forkCut}
              pathLength={1}
              fill="none"
              stroke={P.oxblood}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            <g
              data-fx="k-grain"
              fill="none"
              stroke={P.cream}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.2"
            >
              {k.grainLines.map((d) => (
                <path
                  key={d}
                  data-fx="k-grain-line"
                  d={d}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
              ))}
            </g>
          </g>
          <g data-fx="k-nibs" opacity="0" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {K_NIBS.map((nib) => (
              <g key={nib.id}>
                <path
                  data-fx="k-nib-halo"
                  d={nib.d}
                  pathLength={1}
                  stroke={P.flame}
                  strokeWidth="11"
                  opacity="0.16"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
                <path
                  data-fx="k-nib"
                  d={nib.d}
                  pathLength={1}
                  stroke="url(#k3-nib-stroke)"
                  strokeWidth="2.6"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
              </g>
            ))}
          </g>

          {/* Three flame tails (Klang · Kontext · Kultur) */}
          <g data-fx="flames" style={{ opacity: 0 }}>
            <g data-fx="flame-back">
              <path d={flames.back} fill="url(#k3-flame-outer)" />
              <path d={flames.innerLeft} fill="url(#k3-flame-hot)" />
            </g>
            <g data-fx="flame-back-curl">
              <path d={flames.backCurl} fill="url(#k3-flame-tall)" />
            </g>
            <g data-fx="flame-tall">
              <path d={flames.tall} fill="url(#k3-flame-tall)" />
              <path d={flames.innerTall} fill="url(#k3-flame-core)" opacity="0.82" />
              <path d={flames.innerTip} fill="url(#k3-flame-core)" opacity="0.82" />
              <path
                d="M 862 248 C 858 200 868 156 886 116"
                fill="none"
                stroke="#FFF0C4"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.25"
              />
            </g>
            <g data-fx="flame-front">
              <path d={flames.front} fill="url(#k3-flame-outer)" />
              <path d={flames.innerRight} fill="url(#k3-flame-hot)" />
            </g>
            <g data-fx="flame-front-curl">
              <path d={flames.frontCurl} fill="url(#k3-flame-tall)" />
            </g>
            {flames.embers.map((ember, index) => (
              <g key={ember.x} data-fx="ember" data-ember-index={index} style={{ opacity: 0 }}>
                <path
                  d={ember.path}
                  fill={ember.tone === 'saffron' ? 'url(#k3-ember-fill)' : 'url(#k3-ember-flame)'}
                  transform={`rotate(${ember.rotate} ${ember.x} ${ember.y})`}
                />
              </g>
            ))}
          </g>

          {/* The Glutläufer: inked along its spine by a running ember */}
          <g mask="url(#intro-beast-mask)">
            <g data-fx="beast">
              <g data-fx="beast-paw-back">
                <path d={beast.paws[0]} fill="url(#k3-beast-fill)" />
              </g>
              <g data-fx="beast-paw-front">
                <path d={beast.paws[1]} fill="url(#k3-beast-fill)" />
              </g>
              <path d={beast.body} fill="url(#k3-beast-fill)" />
              <path
                d={beast.spine}
                fill="none"
                stroke="#FFD9A0"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.22"
                transform="translate(0 -5)"
              />
              <g fill="none" stroke={P.saffron} strokeWidth="3.5" strokeLinecap="round">
                {beast.claws.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <path
                d={beast.spine}
                fill="none"
                stroke="url(#k3-spine-fill)"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <g fill="none" stroke="url(#k3-marking-fill)" strokeWidth="4.5" strokeLinecap="round">
                {beast.markings.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <g fill="none" stroke={P.cream} strokeWidth="2.4" strokeLinecap="round" opacity="0.3">
                {beast.fur.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </g>
          </g>

          {/* Quiet progress thread while the home screen finishes loading */}
          <g data-fx="wait" style={{ opacity: 0 }}>
            <line x1="342" y1="598" x2="658" y2="598" stroke={P.ink} strokeWidth="2" opacity="0.18" />
            <path d="M 342 590 l 8 8 l -8 8 l -8 -8 Z" fill={P.ink} opacity="0.45" />
            <path d="M 658 590 l 8 8 l -8 8 l -8 -8 Z" fill={P.ink} opacity="0.45" />
            <rect data-fx="wait-spark" x="350" y="594" width="96" height="8" rx="4" fill={P.flame} />
          </g>
          </g>
        </g>
      </g>

      {/* Ember rim that carries the opening circle during the handoff */}
      <g data-fx="rim" style={{ opacity: 0 }} fill="none">
        <circle
          data-fx="rim-main"
          cx={sun.cx}
          cy={sun.cy}
          r="0"
          stroke={P.flame}
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          data-fx="rim-inner"
          cx={sun.cx}
          cy={sun.cy}
          r="0"
          stroke={P.cream}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}
