import type { Ref } from 'react'
import { K3_FULL } from '../brand/mark.full.generated'

type Props = {
  svgRef?: Ref<SVGSVGElement>
}

/**
 * The static markup of the K3 entrance signature, inked from K3_FULL.
 *
 * Every piece the scene animates carries a `data-fx` hook. The initial
 * attributes put the art in its 0 ms state (only the seed is visible), so the
 * very first paint before GSAP takes over is already the first frame of the
 * scene — no flash of the finished logo.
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
        <clipPath id="intro-disc-clip">
          <path d={sun.path} />
        </clipPath>
        <clipPath id="intro-three-clip">
          <path d={three.body} />
        </clipPath>
        <clipPath id="intro-head-clip">
          <rect data-fx="head-wipe" x="0" y="270" width="0" height="230" />
        </clipPath>
        <clipPath id="intro-kstem-clip">
          <rect data-fx="k-stem-wipe" x="88" y="504" width="236" height="0" />
        </clipPath>
        <clipPath id="intro-karm-clip">
          <rect data-fx="k-arm-wipe" x="232" y="102" width="0" height="412" />
        </clipPath>
        <clipPath id="intro-kleg-clip">
          <rect data-fx="k-leg-wipe" x="220" y="292" width="0" height="228" />
        </clipPath>
        <mask id="intro-three-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="640">
          <rect data-fx="three-wipe" x="456" y="64" width="480" height="0" fill="#fff" />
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
        <mask id="intro-reveal-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="640">
          <rect x="0" y="0" width="1000" height="640" fill="#fff" />
          <circle data-fx="reveal-hole" cx={sun.cx} cy={sun.cy} r="0" fill="#000" />
        </mask>
      </defs>

      <g className="intro-art" mask="url(#intro-reveal-mask)">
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

        {/* The oxblood sun */}
        <g data-fx="sun" style={{ opacity: 0 }}>
          <path
            d={sun.outer}
            fill="none"
            stroke={P.ink}
            strokeWidth="2.2"
            opacity="0.38"
            strokeDasharray="3 9"
          />
          <path d={sun.path} fill={P.oxblood} />
          <g clipPath="url(#intro-disc-clip)">
            <path d={sun.sweep} fill={P.oxbloodDeep} opacity="0.55" />
            <g data-fx="sun-rings" fill="none" stroke={P.oxbloodDeep} strokeWidth="5" opacity="0.6">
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
            <g fill="none" stroke={P.cream} strokeWidth="2.5" opacity="0.22">
              {sun.ticks.map((tick, index) => (
                <line key={index} x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2} />
              ))}
            </g>
          </g>
        </g>

        {/* The seed: an ember drop, a diamond core and a broken ink ring */}
        <g data-fx="seed">
          <g data-fx="seed-ring" fill="none" stroke={P.ink} strokeWidth="3" strokeLinecap="round">
            <circle cx={sun.cx} cy={sun.cy} r="38" strokeDasharray="62 180" />
            <path d="M 678 272 C 690 258 708 254 722 260 C 708 266 698 276 692 288" opacity="0.7" />
          </g>
          <path
            d="M 678 286 C 694 304 698 322 688 336 C 683 343 673 343 668 336 C 658 322 662 304 678 286 Z"
            fill={P.flame}
          />
          <path
            d="M 678 304 C 686 314 688 324 683 331 C 680 335 676 335 673 331 C 668 324 670 314 678 304 Z"
            fill={P.saffron}
          />
          <path d="M 678 344 l 10 12 l -10 12 l -10 -12 Z" fill={P.ink} />
        </g>

        {/* Breath, head and neck — inked behind the K stem */}
        <g clipPath="url(#intro-head-clip)">
          <g data-fx="head">
            <path d={head.breath} fill={P.flame} />
            <path d={head.breathCore} fill={P.saffron} />
            <path d={head.skull} fill={P.ink} />
            <path d={head.mouth} fill="none" stroke={P.cream} strokeWidth="3" strokeLinecap="round" />
            <path d={head.fang} fill={P.cream} />
            <g data-fx="eye">
              <path d={head.eye} fill={P.saffron} />
              <circle cx={head.pupil.cx} cy={head.pupil.cy} r={head.pupil.r} fill={P.ink} />
            </g>
            <g fill="none" stroke={P.flame} strokeWidth="3" strokeLinecap="round">
              {head.cheek.map((d) => (
                <path key={d} d={d} />
              ))}
              {head.ears.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <path d={head.earInner} fill={P.saffron} />
            <g fill="none" stroke={P.ink} strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
              {head.whiskers.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </g>

        {/* The flame 3, wiped in from top to bottom */}
        <g mask="url(#intro-three-mask)">
          <g data-fx="three">
            <path d={three.body} fill={P.cream} />
            <g
              clipPath="url(#intro-three-clip)"
              fill="none"
              stroke={P.oxbloodDeep}
              strokeWidth="3"
              opacity="0.16"
            >
              {three.engravings.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </g>

        {/* The letterpress K: stem rises, then the two blades cut outwards */}
        <g data-fx="k">
          <g clipPath="url(#intro-kstem-clip)">
            <path d={k.stem} fill={P.ink} />
          </g>
          <g clipPath="url(#intro-karm-clip)">
            <path d={k.arm} fill={P.ink} />
          </g>
          <g clipPath="url(#intro-kleg-clip)">
            <path d={k.leg} fill={P.ink} />
          </g>
          <g clipPath="url(#intro-karm-clip)">
            <path
              data-fx="k-fork"
              d={k.forkCut}
              fill="none"
              stroke={P.oxblood}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0"
            />
          </g>
          <g
            data-fx="k-grain"
            fill="none"
            stroke={P.cream}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0"
          >
            {k.grainLines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>

        {/* Three flame tails (Klang · Kontext · Kultur) */}
        <g data-fx="flames" style={{ opacity: 0 }}>
          <g data-fx="flame-back">
            <path d={flames.back} fill={P.flame} />
            <path d={flames.innerLeft} fill={P.saffron} />
          </g>
          <g data-fx="flame-back-curl">
            <path d={flames.backCurl} fill={P.saffron} />
          </g>
          <g data-fx="flame-tall">
            <path d={flames.tall} fill={P.saffron} />
            <path d={flames.innerTall} fill={P.oxblood} />
            <path d={flames.innerTip} fill={P.oxblood} />
          </g>
          <g data-fx="flame-front">
            <path d={flames.front} fill={P.flame} />
            <path d={flames.innerRight} fill={P.saffron} />
          </g>
          <g data-fx="flame-front-curl">
            <path d={flames.frontCurl} fill={P.saffron} />
          </g>
          {flames.embers.map((ember, index) => (
            <g
              key={ember.x}
              data-fx="ember"
              data-ember-index={index}
              style={{ opacity: 0, transformOrigin: `${ember.x}px ${ember.y}px` }}
            >
              <path
                d={ember.path}
                fill={ember.tone === 'saffron' ? P.saffron : P.flame}
                transform={`rotate(${ember.rotate} ${ember.x} ${ember.y})`}
              />
            </g>
          ))}
        </g>

        {/* The Glutläufer: revealed along its own spine, through the 3 */}
        <g mask="url(#intro-beast-mask)">
          <g data-fx="beast">
            {beast.paws.map((d) => (
              <path key={d} d={d} fill={P.ink} />
            ))}
            <path d={beast.body} fill={P.ink} />
            <g fill="none" stroke={P.saffron} strokeWidth="3.5" strokeLinecap="round">
              {beast.claws.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <path d={beast.spine} fill="none" stroke={P.flame} strokeWidth="6.5" strokeLinecap="round" />
            <g fill="none" stroke={P.saffron} strokeWidth="4.5" strokeLinecap="round">
              {beast.markings.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g fill="none" stroke={P.cream} strokeWidth="2.4" strokeLinecap="round" opacity="0.32">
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
