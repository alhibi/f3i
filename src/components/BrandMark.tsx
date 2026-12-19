import { K3_MARK } from '../features/brand/mark.generated'

type Props = {
  size?: number
  className?: string
  /**
   * Accessible name. Leave it out when the mark sits beside the K3 wordmark:
   * the mark is decorative there and the heading already says K3.
   */
  title?: string
}

/**
 * The K3 mark — „Der Dreiklang“ (the triad).
 *
 * One circle, three voices, one tone: three identical tapered strokes (each a
 * quotation mark and a fading wave at once) chase one another head-to-tail in
 * ink, vermilion and gold — the three bands of the flag — around a copper
 * diamond, the Tone. The three gaps sit 120° apart, so the skeleton of the
 * mark is an equilateral triangle (Dreieck → Drei). Paths come from the single
 * geometry source (scripts/lib/k3-mark.mjs) through mark.generated.ts, the
 * same source that builds the icons and the 3D voices on the start-up screen.
 */
export function BrandMark({ size = 32, className, title }: Props) {
  return (
    <svg
      className={className ? `k3-mark ${className}` : 'k3-mark'}
      viewBox={K3_MARK.viewBox}
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {K3_MARK.order.map((lobe) => (
        <path
          key={lobe.key}
          className={`k3-mark__voice k3-mark__voice--${lobe.tone}`}
          d={K3_MARK.lobes[lobe.key]}
        />
      ))}
      <path className="k3-mark__ton" d={K3_MARK.ton.path} />
    </svg>
  )
}
