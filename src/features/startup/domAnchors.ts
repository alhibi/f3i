import {
  BRAND_RADIUS_RANGE,
  uvFromViewport,
  type Point,
  type Viewport,
} from './handoff'

/**
 * Reading the real home screen for the handoff. The rules live in `handoff.ts`;
 * this module is the only place that touches the DOM to feed them.
 */

export type InkMeasure = { x: number; y: number; radius: number }

export type ScreenAnchorRead = {
  /** Centre of the home search field in composite UV, or null if unmeasurable. */
  search: Point | null
  /** Ink centre of the masthead period in composite UV, or null if unmeasurable. */
  brand: Point | null
  /** Ink radius of the masthead period, in screen-height units. */
  brandRadius: number
}

let inkMeasureContext: CanvasRenderingContext2D | null = null

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * Vertical translation of the home screen's own entrance animation
 * (`screen-in`: translateY(8px) → 0 over 0.44s). `getBoundingClientRect`
 * includes that transform, so a measurement taken while the screen is still
 * entering sits low by this amount. Everything inside `.screen` moves together,
 * so subtracting it gives the resting layout — even on a debug jump straight to
 * a late time, or when the home screen mounts late. Returns 0 at rest.
 */
export function screenSettleOffset(screen: Element | null | undefined): number {
  if (!screen || typeof getComputedStyle !== 'function') return 0
  try {
    const transform = getComputedStyle(screen).transform
    const match = transform ? /^matrix(3d)?\((.+)\)$/.exec(transform) : null
    if (!match) return 0
    const parts = match[2].split(',').map((part) => Number(part.trim()))
    const translateY = match[1] === '3d' ? parts[13] : parts[5]
    return Number.isFinite(translateY) ? translateY : 0
  } catch {
    return 0
  }
}

/**
 * Optical bounds of the masthead period. The period is a text glyph, so its
 * ink is measured with the same font through a 2D canvas; the baseline comes
 * from a zero-size inline-block probe, whose bottom edge sits on the baseline.
 * Returns null when the dot cannot be measured (hidden or not laid out yet).
 */
export function measureDotInk(dot: Element): InkMeasure | null {
  const rect = dot.getBoundingClientRect()
  if (!(rect.width > 0 && rect.height > 0)) return null

  const parent = dot.parentElement
  let baseline = rect.top + rect.height * 0.78
  if (parent) {
    const probe = document.createElement('span')
    probe.style.cssText =
      'display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline;'
    parent.insertBefore(probe, dot)
    const probeRect = probe.getBoundingClientRect()
    probe.remove()
    if (Number.isFinite(probeRect.top) && probeRect.top > 0) baseline = probeRect.top
  }

  try {
    const style = getComputedStyle(dot)
    if (!inkMeasureContext) {
      inkMeasureContext = document.createElement('canvas').getContext('2d')
    }
    const ctx = inkMeasureContext
    if (ctx) {
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      const metrics = ctx.measureText(dot.textContent || '.')
      const ascent = metrics.actualBoundingBoxAscent
      const descent = metrics.actualBoundingBoxDescent
      const left = metrics.actualBoundingBoxLeft
      const right = metrics.actualBoundingBoxRight
      if (
        Number.isFinite(ascent) &&
        Number.isFinite(descent) &&
        Number.isFinite(left) &&
        Number.isFinite(right) &&
        ascent + descent > 0.5 &&
        Math.abs(left) + Math.abs(right) > 0.5
      ) {
        const inkLeft = rect.left - left
        const inkRight = rect.left + right
        const inkTop = baseline - ascent
        const inkBottom = baseline + descent
        return {
          x: (inkLeft + inkRight) / 2,
          y: (inkTop + inkBottom) / 2,
          radius: Math.max(inkRight - inkLeft, inkBottom - inkTop) / 2,
        }
      }
    }
  } catch {
    /* canvas metrics unavailable: fall through to the geometric estimate */
  }

  return {
    x: rect.left + rect.width * 0.5,
    y: baseline - 2,
    radius: Math.max(2, rect.height * 0.085),
  }
}

/**
 * Read both anchors from the real home screen. Each anchor is null when its
 * element is missing, hidden or not laid out yet; the caller keeps the fixed
 * fallback for those.
 */
export function readScreenAnchors(root: ParentNode | null, viewport: Viewport): ScreenAnchorRead {
  const read: ScreenAnchorRead = { search: null, brand: null, brandRadius: 0 }
  if (!root || typeof document === 'undefined') return read
  const settleY = screenSettleOffset(root.querySelector<HTMLElement>('.screen'))
  const height = Math.max(viewport.height, 1)

  const searchRect = root.querySelector<HTMLElement>('.search-field')?.getBoundingClientRect()
  if (searchRect && searchRect.width > 1 && searchRect.height > 1) {
    read.search = uvFromViewport(
      searchRect.left + searchRect.width / 2,
      searchRect.top + searchRect.height / 2 - settleY,
      viewport,
    )
  }

  const dot = root.querySelector<HTMLElement>('.brand-dot')
  const ink = dot ? measureDotInk(dot) : null
  if (ink) {
    read.brand = uvFromViewport(ink.x, ink.y - settleY, viewport)
    read.brandRadius = clamp(ink.radius / height, BRAND_RADIUS_RANGE.min, BRAND_RADIUS_RANGE.max)
  }
  return read
}
