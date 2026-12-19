import { K3_COMPACT } from '../features/brand/mark.compact.generated'

type Props = {
  size?: number
  className?: string
  /**
   * Accessible name. Leave it out when the emblem sits beside a K3 wordmark:
   * the emblem is decorative there and the heading already names the brand.
   */
  title?: string
}

/**
 * The K3 emblem — the compact arm of „Der Glutlaut“ (the ember-sound).
 *
 * A cream letterpress K and a flame-orange 3 interlock inside an oxblood seal
 * tile, with a small saffron crest peeking over the 3. Paths come from the
 * single geometry source (scripts/lib/k3-mark.mjs) through
 * mark.compact.generated.ts — the same source that draws the full signature, the brand vectors
 * and every app icon. Retint a context with --mark-plate / --mark-k /
 * --mark-three / --mark-crest / --mark-frame.
 */
export function BrandMark({ size = 32, className, title }: Props) {
  return (
    <svg
      className={className ? `k3-mark ${className}` : 'k3-mark'}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect
        className="k3-mark__plate"
        x={K3_COMPACT.plate.x}
        y={K3_COMPACT.plate.y}
        width={K3_COMPACT.plate.width}
        height={K3_COMPACT.plate.height}
        rx={K3_COMPACT.plate.rx}
      />
      <rect
        className="k3-mark__frame"
        x={K3_COMPACT.frame.x}
        y={K3_COMPACT.frame.y}
        width={K3_COMPACT.frame.width}
        height={K3_COMPACT.frame.height}
        rx={K3_COMPACT.frame.rx}
      />
      <path className="k3-mark__crest" d={K3_COMPACT.crest} />
      <g transform={K3_COMPACT.threeTransform}>
        <path className="k3-mark__three" d={K3_COMPACT.three} />
      </g>
      <g transform={K3_COMPACT.kTransform}>
        <path className="k3-mark__k" d={K3_COMPACT.k.stem} />
        <path className="k3-mark__k" d={K3_COMPACT.k.arm} />
        <path className="k3-mark__k" d={K3_COMPACT.k.leg} />
      </g>
    </svg>
  )
}
