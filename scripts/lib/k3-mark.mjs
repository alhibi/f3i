// K3 — „Der Glutlaut“ (the ember-sound).
//
// One artboard, one geometry source. A custom letterpress K and a two-bowl
// flame 3 interlock across the edge of an oxblood sun. Through the fork of the
// K runs the Glutläufer — a horned ember marten with three flame tails (Klang,
// Kontext, Kultur). Its ink body passes behind the K stem, in front of the 3's
// waist, and bursts into three tongues of fire over the sun's edge.
//
// Geometry lives here, in y-down SVG user units:
//   · full signature  — 1000 × 640, used by the entrance scene and brand files
//   · compact emblem  — 120 × 120, used beside the wordmark, app icons, favicon
//
// Consumers:
//   · scripts/make-glyphs.mjs → mark.compact.generated.ts + mark.full.generated.ts
//                             → public/brand/*.svg
//   · scripts/make-icons.mjs  → public/icons/*

export const PALETTE = {
  paper: '#F3EDE2',
  cream: '#FBF1DD',
  ink: '#15100C',
  oxblood: '#91231A',
  oxbloodDeep: '#6E1811',
  flame: '#EF5F26',
  saffron: '#F0AE45',
}

export const FULL_BOX = { width: 1000, height: 640 }

// ── 1. Letterforms ──────────────────────────────────────────────────────────
// A fat-face K with bracketed slab serifs and a chiselled fork; the 3 is drawn
// as two flame hooks, squeezed at the waist where the creature passes.
export const K = {
  stem:
    'M 104 110 H 288 V 136 C 262 140 250 152 250 184 V 430 C 250 460 262 472 292 476 V 502 H 104 V 476 C 134 472 148 460 148 430 V 184 C 148 152 134 140 104 136 Z',
  arm:
    'M 246 322 C 314 284 374 212 406 142 C 411 131 422 124 438 124 H 494 L 480 152 C 430 240 370 318 262 372 Z',
  leg:
    'M 256 316 C 326 348 386 410 420 478 C 424 487 430 492 442 494 L 446 502 H 352 C 334 446 306 396 238 352 Z',
  forkCut: 'M 300 350 C 330 333 358 312 384 286',
  grainLines: [
    'M 136 192 C 132 250 132 360 138 424',
    'M 278 450 C 286 462 296 470 308 476',
  ],
}

export const THREE = {
  body: 'M 506 148 C 566 106 664 92 746 114 C 824 134 874 190 858 258 C 848 304 806 336 750 346 C 818 354 870 390 882 446 C 896 514 826 548 718 546 C 626 544 546 514 482 462 L 514 404 C 574 442 648 460 706 452 C 752 446 780 422 774 392 C 768 362 718 348 656 348 L 646 286 C 710 288 770 274 784 244 C 798 214 768 186 712 178 C 646 168 578 182 524 214 Z',
  engravings: [
    'M 500 494 C 600 548 760 562 878 492',
    'M 512 476 C 612 526 760 540 870 476',
    'M 840 170 C 862 210 858 258 820 294',
  ],
}

// ── 2. Ribbon builder (creature body, paws, flame tongues) ──────────────────
const fmt = (n) => Number(n.toFixed(1))

function sampleRibbon(points, steps = 16) {
  const out = []
  const P = [points[0], ...points, points[points.length - 1]]
  for (let i = 1; i < P.length - 2; i += 1) {
    const p0 = P[i - 1]
    const p1 = P[i]
    const p2 = P[i + 1]
    const p3 = P[i + 2]
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps
      const t2 = t * t
      const t3 = t2 * t
      const f = (a, b, c, d) =>
        0.5 *
        (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([
        f(p0[0], p1[0], p2[0], p3[0]),
        f(p0[1], p1[1], p2[1], p3[1]),
        f(p0[2], p1[2], p2[2], p3[2]),
      ])
    }
  }
  out.push(points[points.length - 1])
  return out
}

/** Closed tapered outline along [x, y, fullWidth] points. */
function ribbon(points, { steps = 16 } = {}) {
  const samples = sampleRibbon(points, steps)
  const upper = []
  const lower = []
  for (let i = 0; i < samples.length; i += 1) {
    const prev = samples[Math.max(0, i - 1)]
    const next = samples[Math.min(samples.length - 1, i + 1)]
    let tx = next[0] - prev[0]
    let ty = next[1] - prev[1]
    const len = Math.hypot(tx, ty) || 1
    tx /= len
    ty /= len
    const nx = -ty
    const ny = tx
    const w = Math.max(samples[i][2], 0) / 2
    upper.push([samples[i][0] + nx * w, samples[i][1] + ny * w])
    lower.push([samples[i][0] - nx * w, samples[i][1] - ny * w])
  }
  const pts = [...upper, ...lower.reverse()]
  let d = `M ${fmt(pts[0][0])} ${fmt(pts[0][1])}`
  for (let i = 1; i < pts.length; i += 1) {
    d += ` L ${fmt(pts[i][0])} ${fmt(pts[i][1])}`
  }
  return `${d} Z`
}

/** Centre line of a ribbon (for the ink-on-paper reveal mask). */
function centerline(points, steps = 16) {
  const samples = sampleRibbon(points.map(([x, y]) => [x, y, 0]), steps)
  return `M ${samples.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(' L ')}`
}

// ── 3. The sun (hand-cut oxblood disc) ───────────────────────────────────────
export const SUN = { cx: 678, cy: 318, r: 236, rays: 36 }

function roughCirclePoints(cx, cy, r, wobble, seed, count) {
  const pts = []
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2
    const rr =
      r +
      Math.sin(a * 3 + seed) * wobble * 0.45 +
      Math.sin(a * 7 + seed * 2.3) * wobble * 0.35 +
      Math.sin(a * 13 + 1.3) * wobble * 0.2
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr])
  }
  return pts
}

function smoothClosed(pts) {
  const n = pts.length
  let d = `M ${fmt(pts[0][0])} ${fmt(pts[0][1])}`
  for (let i = 0; i < n; i += 1) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(p2[0])} ${fmt(p2[1])}`
  }
  return `${d} Z`
}

const SUN_PATH = smoothClosed(roughCirclePoints(SUN.cx, SUN.cy, SUN.r, 2.6, 9, 72))
const SUN_OUTER = smoothClosed(roughCirclePoints(SUN.cx, SUN.cy, SUN.r + 15, 2.0, 4, 72))
const SUN_SWEEP =
  'M 420 470 C 520 610 820 606 942 430 L 960 600 L 400 640 Z'

const SUN_RINGS = Array.from({ length: 10 }, (_, i) => ({
  r: 128 + i * 13,
  dash: `${40 + i * 17} ${30 + i * 4}`,
  rotate: i * 13,
}))

const SUN_TICKS = Array.from({ length: SUN.rays }, (_, i) => {
  const a = (i * (360 / SUN.rays) * Math.PI) / 180
  return {
    x1: fmt(SUN.cx + Math.cos(a) * 244),
    y1: fmt(SUN.cy + Math.sin(a) * 244),
    x2: fmt(SUN.cx + Math.cos(a) * 222),
    y2: fmt(SUN.cy + Math.sin(a) * 222),
  }
})

// ── 4. The Glutläufer (head, body, paws, tails) ─────────────────────────────
const HEAD = {
  breath:
    'M 62 413 C 46 414 30 408 18 396 C 34 400 46 396 56 398 C 46 386 38 374 34 360 C 48 372 66 386 74 400 C 68 404 64 408 62 413 Z',
  breathCore:
    'M 58 406 C 46 400 38 390 34 378 C 44 388 56 394 68 400 Z',
  skull:
    'M 34 393 C 41 381 58 372 82 366 C 90 354 101 346 114 340 L 82 304 C 106 312 124 326 136 344 L 168 286 L 176 338 C 196 350 208 370 206 394 L 238 414 L 212 470 L 156 462 C 122 460 92 452 70 436 L 44 426 L 62 412 L 36 405 Z',
  mouth: 'M 44 400 C 60 393 80 390 98 391',
  fang: 'M 72 413 L 78 426 L 88 419 Z',
  eye: 'M 96 366 C 103 361 114 364 118 372 C 111 378 100 378 96 371 Z',
  pupil: { cx: 108, cy: 370, r: 2.7 },
  cheek: [
    'M 142 340 C 136 354 134 368 138 380',
    'M 154 330 C 148 348 146 366 150 386',
  ],
  ears: ['M 92 310 C 102 318 110 326 116 334', 'M 170 298 C 170 312 170 322 172 332'],
  earInner: 'M 162 316 L 164 336 L 158 328 Z',
  whiskers: [
    'M 52 374 C 38 366 30 352 28 340',
    'M 58 368 C 48 354 44 340 46 328',
  ],
}

const BODY_POINTS = [
  [276, 354, 44],
  [326, 360, 56],
  [390, 350, 58],
  [458, 328, 54],
  [528, 312, 52],
  [602, 316, 50],
  [674, 322, 48],
  [742, 312, 44],
  [806, 294, 38],
  [862, 272, 28],
]

const PAW_FRONT =
  'M 684 330 C 694 350 702 368 704 382 C 706 394 700 408 688 414 L 674 420 L 682 398 L 664 408 L 672 384 C 670 366 664 344 654 328 Z'
const PAW_BACK =
  'M 782 308 C 796 324 806 340 808 354 C 810 366 804 380 792 386 L 778 392 L 786 370 L 768 380 L 776 356 C 774 340 766 322 756 310 Z'
const CLAWS = [
  'M 780 370 L 786 384',
  'M 792 374 L 796 388',
  'M 676 398 L 682 414',
  'M 688 396 L 694 410',
]
const CREATURE = {
  body: ribbon(BODY_POINTS),
  maskPath: centerline(BODY_POINTS),
  maskStrokeWidth: 140,
  paws: [PAW_BACK, PAW_FRONT],
  claws: CLAWS,
  spine:
    'M 298 358 C 356 352 406 330 468 314 C 528 298 594 302 660 312 C 728 322 792 296 854 272',
  markings: [
    'M 438 346 C 448 334 462 324 478 318',
    'M 508 326 C 520 314 534 308 548 306',
    'M 592 322 C 606 314 620 312 634 314',
    'M 696 326 C 712 322 728 316 742 308',
  ],
  fur: [
    'M 400 364 C 420 366 444 360 464 350',
    'M 552 338 C 574 342 598 340 620 334',
    'M 744 332 C 768 330 790 320 810 310',
  ],
}

const FLAME_POINTS = {
  back: [
    [846, 264, 26],
    [824, 224, 42],
    [806, 186, 34],
    [816, 146, 46],
    [792, 106, 28],
    [802, 72, 18],
    [778, 54, 2],
  ],
  tall: [
    [854, 260, 28],
    [874, 216, 46],
    [852, 176, 34],
    [864, 138, 50],
    [894, 104, 34],
    [880, 68, 22],
    [900, 22, 2],
  ],
  front: [
    [858, 274, 26],
    [894, 250, 42],
    [902, 212, 32],
    [934, 184, 44],
    [944, 148, 28],
    [972, 122, 20],
    [986, 76, 2],
  ],
  frontCurl: [
    [886, 152, 20],
    [914, 142, 30],
    [934, 112, 20],
    [960, 94, 2],
  ],
  backCurl: [
    [812, 192, 18],
    [786, 172, 26],
    [774, 140, 16],
    [748, 122, 2],
  ],
}

const EMBER_POINTS = [
  [938, 48, 7],
  [764, 78, 5],
  [956, 180, 5],
  [840, 18, 4],
  [710, 86, 4],
]

function emberPath(x, y, r) {
  return `M ${fmt(x)} ${fmt(y - r * 2.2)} C ${fmt(x + r * 1.3)} ${fmt(y - r * 0.4)} ${fmt(x + r)} ${fmt(y + r)} ${fmt(x)} ${fmt(y + r * 1.5)} C ${fmt(x - r)} ${fmt(y + r)} ${fmt(x - r * 1.3)} ${fmt(y - r * 0.4)} ${fmt(x)} ${fmt(y - r * 2.2)} Z`
}

const FLAMES = {
  back: ribbon(FLAME_POINTS.back),
  tall: ribbon(FLAME_POINTS.tall),
  front: ribbon(FLAME_POINTS.front),
  frontCurl: ribbon(FLAME_POINTS.frontCurl),
  backCurl: ribbon(FLAME_POINTS.backCurl),
  innerLeft:
    'M 842 258 C 828 216 810 180 814 146 C 826 184 840 224 854 258 Z',
  innerTall:
    'M 862 250 C 868 204 858 162 868 116 C 876 162 874 210 876 254 Z',
  innerRight:
    'M 874 258 C 904 234 918 202 940 176 C 936 212 914 248 882 270 Z',
  innerTip:
    'M 880 132 C 884 152 884 170 878 190 C 892 172 896 150 892 128 Z',
  embers: EMBER_POINTS.map(([x, y, r], index) => ({
    x,
    y,
    r,
    path: emberPath(x, y, r),
    rotate: x % 3 === 0 ? 18 : -14,
    tone: index % 2 === 0 ? 'saffron' : 'flame',
  })),
}

const MARKS = {
  ruleTop: 'M 54 94 H 352',
  ruleBottom: 'M 648 558 H 946',
  diamondTop: 'M 54 86 l 8 8 l -8 8 l -8 -8 Z',
  diamondBottom: 'M 946 550 l 8 8 l -8 8 l -8 -8 Z',
  crosshair: { cx: 76, cy: 566, r: 12, h: 'M 76 546 V 586', v: 'M 56 566 H 96' },
}

// ── 5. Compact emblem (120 × 120) ────────────────────────────────────────────
export const COMPACT = {
  viewBox: '0 0 120 120',
  size: 120,
  plate: { x: 0, y: 0, width: 120, height: 120, rx: 28 },
  frame: { x: 4.5, y: 4.5, width: 111, height: 111, rx: 24 },
  kTransform: 'translate(-4.2 16.2) scale(0.142)',
  threeTransform: 'translate(-2.4 18.5) scale(0.126)',
  crest:
    'M 91 25 C 95 20 99 18 105 17 C 101 23 99 27 98 33 C 102 29 106 28 111 28 C 106 35 102 39 97 43 Z',
  // Tight bounds of the K3 glyphs inside the 120-box (for icon fitting).
  glyphBounds: { minX: 8.6, minY: 16.5, maxX: 113.2, maxY: 89.1 },
}

// ── 6. Exported data ────────────────────────────────────────────────────────
export function fullData() {
  return {
    viewBox: `0 0 ${FULL_BOX.width} ${FULL_BOX.height}`,
    width: FULL_BOX.width,
    height: FULL_BOX.height,
    palette: PALETTE,
    sun: {
      ...SUN,
      path: SUN_PATH,
      outer: SUN_OUTER,
      sweep: SUN_SWEEP,
      rings: SUN_RINGS,
      ticks: SUN_TICKS,
    },
    marks: MARKS,
    head: HEAD,
    k: K,
    three: THREE,
    flames: FLAMES,
    beast: CREATURE,
  }
}

export function compactData() {
  return { ...COMPACT, k: K, three: THREE.body, palette: PALETTE }
}

export function markData() {
  return {
    palette: PALETTE,
    full: fullData(),
    compact: compactData(),
  }
}

// ── 7. Standalone SVG files (public/brand/*, public/icons/*) ────────────────
const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/** Inline K3 glyph group for the compact mark, in its 120-box. */
export function compactGlyphMarkup({ mono = false } = {}) {
  const P = PALETTE
  const k = mono ? P.ink : 'var(--k3-k, #FBF1DD)'
  const three = mono ? P.ink : 'var(--k3-3, #EF5F26)'
  const crest = mono ? P.ink : 'var(--k3-crest, #F0AE45)'
  return `<g transform="${COMPACT.threeTransform}"><path d="${THREE.body}" fill="${three}"/></g><g transform="${COMPACT.kTransform}"><path d="${K.stem}" fill="${k}"/><path d="${K.arm}" fill="${k}"/><path d="${K.leg}" fill="${k}"/></g>${mono ? '' : `<path d="${COMPACT.crest}" fill="${crest}"/>`}`
}

function compactSvg({ mono = false, plate = true, rounded = true } = {}) {
  const P = PALETTE
  const plateColor = mono ? 'none' : P.oxblood
  const line = mono ? P.ink : P.cream
  const plateRect = plate
    ? `<rect width="120" height="120" ${rounded ? 'rx="28"' : ''} fill="${plateColor}"/>${
        mono ? `<rect x="4" y="4" width="112" height="112" rx="${rounded ? 25 : 0}" fill="none" stroke="${P.ink}" stroke-width="6"/>` : `<rect x="4.5" y="4.5" width="111" height="111" rx="24" fill="none" stroke="${line}" stroke-width="1.4" opacity="0.35"/>`
      }`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="K3">${plateRect}${compactGlyphMarkup({ mono })}</svg>`
}

export function buildEmblemSvg(options = {}) {
  return compactSvg(options)
}

/** Full signature as a standalone vector. */
export function buildSignatureSvg({ mono = false } = {}) {
  const P = PALETTE
  const F = fullData()
  const ink = P.ink
  const c = mono
    ? {
        disc: 'none',
        discStroke: ink,
        discOpacity: 1,
        ring: ink,
        ringDeep: ink,
        ringOpacity: 0.4,
        ticks: ink,
        tickOpacity: 0.45,
        sweep: 'none',
        three: ink,
        engraving: ink,
        engravingOpacity: 0.25,
        k: ink,
        fork: ink,
        grain: P.paper,
        grainOpacity: 0.22,
        head: ink,
        detailCut: P.paper,
        eye: ink,
        eyePupil: P.paper,
        ear: ink,
        earInner: ink,
        whiskers: ink,
        flame: ink,
        flameAlt: ink,
        flameCut: 'none',
        ember: ink,
        body: ink,
        spine: 'none',
        marking: 'none',
        fur: 'none',
        claw: 'none',
        marks: ink,
        breath: ink,
        breathCore: 'none',
        fang: P.paper,
        mouth: P.paper,
      }
    : {
        disc: P.oxblood,
        discStroke: P.ink,
        discOpacity: 0.38,
        ring: P.oxbloodDeep,
        ringDeep: P.oxbloodDeep,
        ringOpacity: 0.6,
        ticks: P.cream,
        tickOpacity: 0.22,
        sweep: P.oxbloodDeep,
        three: P.cream,
        engraving: P.oxbloodDeep,
        engravingOpacity: 0.16,
        k: P.ink,
        fork: P.oxblood,
        grain: P.cream,
        grainOpacity: 0.18,
        head: P.ink,
        detailCut: P.cream,
        eye: P.saffron,
        eyePupil: P.ink,
        ear: P.flame,
        earInner: P.saffron,
        whiskers: P.ink,
        flame: P.flame,
        flameAlt: P.saffron,
        flameCut: P.oxblood,
        ember: P.saffron,
        body: P.ink,
        spine: P.flame,
        marking: P.saffron,
        fur: P.cream,
        claw: P.saffron,
        marks: P.ink,
        breath: P.flame,
        breathCore: P.saffron,
        fang: P.cream,
        mouth: P.cream,
      }

  const clipId = mono ? 'sig-disc-mono' : 'sig-disc'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${F.viewBox}" width="${F.width}" height="${F.height}" role="img" aria-label="K3 — Der Glutlaut">
  <defs>
    <clipPath id="${clipId}"><path d="${F.sun.path}"/></clipPath>
    <clipPath id="${clipId}-three"><path d="${F.three.body}"/></clipPath>
    ${mono ? `<mask id="sig-mono-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="640"><rect width="1000" height="640" fill="#fff"/><path d="${F.three.body}" fill="#000" stroke="#000" stroke-width="18" stroke-linejoin="round"/></mask>
    <mask id="sig-mono-bodycut" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="640"><rect width="1000" height="640" fill="#fff"/><path d="${F.beast.body}" fill="#000" stroke="#000" stroke-width="16" stroke-linejoin="round"/>${F.beast.paws.map((d) => `<path d="${d}" fill="#000" stroke="#000" stroke-width="12" stroke-linejoin="round"/>`).join('')}</mask>` : ''}
  </defs>
  <g fill="none" stroke="${c.marks}" stroke-width="2" opacity="0.55">
    <path d="${F.marks.ruleTop}"/><path d="${F.marks.ruleBottom}"/>
  </g>
  <g fill="${c.marks}" opacity="0.7">
    <path d="${F.marks.diamondTop}"/><path d="${F.marks.diamondBottom}" fill="${mono ? ink : P.flame}"/>
  </g>
  <g fill="none" stroke="${c.marks}" stroke-width="2.5" opacity="0.65">
    <circle cx="${F.marks.crosshair.cx}" cy="${F.marks.crosshair.cy}" r="${F.marks.crosshair.r}"/>
    <path d="${F.marks.crosshair.h}"/><path d="${F.marks.crosshair.v}"/>
  </g>

  <g>
    <path d="${F.sun.outer}" fill="none" stroke="${c.discStroke}" stroke-width="2.2" opacity="${c.discOpacity}" stroke-dasharray="3 9"/>
    <path d="${F.sun.path}" fill="${c.disc}" ${mono ? `stroke="${ink}" stroke-width="6"` : ''}/>
    <g clip-path="url(#${clipId})">
      ${mono ? '' : `<path d="${F.sun.sweep}" fill="${c.sweep}" opacity="0.55"/>`}
      <g fill="none" stroke="${c.ringDeep}" stroke-width="5" opacity="${c.ringOpacity}">
        ${F.sun.rings.map((ring) => `<circle cx="${F.sun.cx}" cy="${F.sun.cy}" r="${ring.r}" stroke-dasharray="${ring.dash}" transform="rotate(${ring.rotate} ${F.sun.cx} ${F.sun.cy})"/>`).join('')}
      </g>
      <g fill="none" stroke="${c.ticks}" stroke-width="2.5" opacity="${c.tickOpacity}">
        ${F.sun.ticks.map((tick) => `<line x1="${tick.x1}" y1="${tick.y1}" x2="${tick.x2}" y2="${tick.y2}"/>`).join('')}
      </g>
    </g>
  </g>

  <g>
    ${mono ? '' : `<path d="${F.head.breath}" fill="${c.breath}"/><path d="${F.head.breathCore}" fill="${c.breathCore}"/>`}
    <path d="${F.head.skull}" fill="${c.head}"/>
    <path d="${F.head.mouth}" fill="none" stroke="${c.mouth}" stroke-width="3" stroke-linecap="round"/>
    <path d="${F.head.fang}" fill="${c.fang}"/>
    <path d="${F.head.eye}" fill="${c.eye}"/>
    ${mono ? '' : `<circle cx="${F.head.pupil.cx}" cy="${F.head.pupil.cy}" r="${F.head.pupil.r}" fill="${c.eyePupil}"/>`}
    <g fill="none" stroke="${c.ear}" stroke-width="3" stroke-linecap="round">${F.head.cheek.map((d) => `<path d="${d}"/>`).join('')}${F.head.ears.map((d) => `<path d="${d}"/>`).join('')}</g>
    ${mono ? '' : `<path d="${F.head.earInner}" fill="${c.earInner}"/>`}
    ${mono ? '' : `<g fill="none" stroke="${c.whiskers}" stroke-width="2.2" stroke-linecap="round" opacity="0.75">${F.head.whiskers.map((d) => `<path d="${d}"/>`).join('')}</g>`}
  </g>

  ${mono ? `<g mask="url(#sig-mono-bodycut)"><path d="${F.three.body}" fill="${c.three}"/></g>` : `<path d="${F.three.body}" fill="${c.three}"/>
  <g clip-path="url(#${clipId}-three)" fill="none" stroke="${c.engraving}" stroke-width="3" opacity="${c.engravingOpacity}">
    ${F.three.engravings.map((d) => `<path d="${d}"/>`).join('')}
  </g>`}

  <g fill="${c.k}"${mono ? ' mask="url(#sig-mono-gap)"' : ''}>
    <path d="${F.k.stem}"/><path d="${F.k.arm}"/><path d="${F.k.leg}"/>
  </g>
  ${mono ? '' : `<path d="${F.k.forkCut}" fill="none" stroke="${c.fork}" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
  <g fill="none" stroke="${c.grain}" stroke-width="2.2" stroke-linecap="round" opacity="${c.grainOpacity}">${F.k.grainLines.map((d) => `<path d="${d}"/>`).join('')}</g>`}

  <g${mono ? ' mask="url(#sig-mono-gap)"' : ''}>
    <path d="${F.flames.back}" fill="${c.flame}"/>
    <path d="${F.flames.tall}" fill="${c.flameAlt}"/>
    <path d="${F.flames.front}" fill="${c.flame}"/>
    <path d="${F.flames.frontCurl}" fill="${c.flameAlt}"/>
    <path d="${F.flames.backCurl}" fill="${c.flameAlt}"/>
    ${mono ? '' : `<path d="${F.flames.innerLeft}" fill="${P.saffron}"/><path d="${F.flames.innerTall}" fill="${P.oxblood}"/><path d="${F.flames.innerRight}" fill="${P.saffron}"/><path d="${F.flames.innerTip}" fill="${P.oxblood}"/>`}
    ${F.flames.embers.map((e) => `<path d="${e.path}" fill="${mono ? ink : P[e.tone]}" transform="rotate(${e.rotate} ${e.x} ${e.y})"/>`).join('')}
  </g>

  <g>
    ${F.beast.paws.map((d) => `<path d="${d}" fill="${c.body}"/>`).join('')}
    <path d="${F.beast.body}" fill="${c.body}"/>
    ${mono ? '' : `<g fill="none" stroke="${c.claw}" stroke-width="3.5" stroke-linecap="round">${F.beast.claws.map((d) => `<path d="${d}"/>`).join('')}</g>`}
    ${mono ? '' : `<path d="${F.beast.spine}" fill="none" stroke="${c.spine}" stroke-width="6.5" stroke-linecap="round"/>`}
    ${mono ? '' : `<g fill="none" stroke="${c.marking}" stroke-width="4.5" stroke-linecap="round">${F.beast.markings.map((d) => `<path d="${d}"/>`).join('')}</g>`}
    ${mono ? '' : `<g fill="none" stroke="${c.fur}" stroke-width="2.4" stroke-linecap="round" opacity="0.32">${F.beast.fur.map((d) => `<path d="${d}"/>`).join('')}</g>`}
  </g>
</svg>`
}

/** App icon artwork in a 512-box. */
export function buildIconSvg({
  rounded = 0,
  contentScale = 0.84,
  halo = true,
  mono = false,
} = {}) {
  const P = PALETTE
  const b = COMPACT.glyphBounds
  const cx = (b.minX + b.maxX) / 2
  const cy = (b.minY + b.maxY) / 2
  // 512 / 120 ≈ 4.267; contentScale trims the artwork for maskable safe zones.
  const s = (512 / 120) * contentScale
  const tx = 256 - cx * s
  const ty = 256 - cy * s
  const inner = compactGlyphMarkup({ mono }).replaceAll('var(--k3-k, #FBF1DD)', P.cream).replaceAll('var(--k3-3, #EF5F26)', P.flame).replaceAll('var(--k3-crest, #F0AE45)', P.saffron)
  const frame = mono
    ? `<rect width="512" height="512" rx="${rounded}" fill="${P.paper}"/><rect x="34" y="34" width="444" height="444" rx="${Math.max(rounded - 24, 0)}" fill="none" stroke="${P.ink}" stroke-width="14"/>`
    : `<rect width="512" height="512" rx="${rounded}" fill="${P.oxblood}"/>
  ${halo ? `<g fill="none" stroke="${P.oxbloodDeep}" stroke-width="10" opacity="0.55">${[150, 190, 230, 270, 310].map((r, i) => `<circle cx="256" cy="262" r="${r}" stroke-dasharray="${90 + i * 34} ${46 + i * 8}" transform="rotate(${i * 19} 256 262)"/>`).join('')}</g>` : ''}`
  const glyphs = inner
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${frame}<g transform="translate(${fmt(tx)} ${fmt(ty)}) scale(${s.toFixed(4)})">${glyphs}</g></svg>`
}

export { esc }
