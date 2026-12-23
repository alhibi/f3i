import gsap from 'gsap'
import { K3_FULL } from '../brand/mark.full.generated'
import {
  BEAT_MS,
  INTRO_SESSION_KEY,
  SETTLE_MS,
  SKIP_CATCHUP_MS,
  TRANSITION_MS,
  scenePhaseAt,
  type ScenePhase,
} from './StartupTimeline'

const VB = { width: 1000, height: 640, sunX: 678, sunY: 318 }
const SEAL_SIZE = 120
const SEAL_RADIUS_PCT = '23.333%'

/** Camera start: tight on the ember seed, tilted, before the dolly-back. */
const CAM = { x: -262, y: 4, scale: 1.48, rotation: -3.2 }

const clamp01 = (value: number) => Math.max(0, Math.min(1, value))
const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3)

/** Small deterministic PRNG — the canvas layer must be identical on every seek. */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type SpriteName = 'sun' | 'flame' | 'saffron'

type EmberSpec = {
  birth: number
  life: number
  ox: number
  oy: number
  vx: number
  vy: number
  size: number
  core: number
  color: 'flame' | 'saffron'
  phase: number
  curl: number
}

type SpineSparkSpec = {
  birth: number
  life: number
  vx: number
  vy: number
  size: number
  color: 'flame' | 'saffron'
  phase: number
}

type DustSpec = {
  fx: number
  fy: number
  r: number
  a: number
  vx: number
  vy: number
  phase: number
  tone: 'ink' | 'warm' | 'light'
}

/**
 * Flames are alive for the whole timeline and for as long as the lockup rests
 * on screen (waiting hold included). Each tongue is a closed-form function of
 * time — never a timer — so scrubbing to any millisecond reproduces the pose.
 */
const FLAME_LIFE = [
  { key: 'flameBack', ox: 840, oy: 264, growAt: 1110, growDur: 520, start: 0.5, rot: 4.2, sy: 0.075, skew: 2.4, w1: 0.0102, w2: 0.0171, ph: 0.4 },
  { key: 'flameBackCurl', ox: 812, oy: 192, growAt: 1150, growDur: 480, start: 0.32, rot: 7.5, sy: 0.09, skew: 3.2, w1: 0.0125, w2: 0.021, ph: 2.1 },
  { key: 'flameTall', ox: 856, oy: 262, growAt: 1100, growDur: 540, start: 0.46, rot: 4.6, sy: 0.085, skew: -2, w1: 0.0094, w2: 0.0158, ph: 1.2 },
  { key: 'flameFront', ox: 860, oy: 276, growAt: 1136, growDur: 520, start: 0.44, rot: 4.8, sy: 0.08, skew: 2.8, w1: 0.0112, w2: 0.0192, ph: 3.4 },
  { key: 'flameFrontCurl', ox: 890, oy: 156, growAt: 1190, growDur: 470, start: 0.34, rot: 8.6, sy: 0.1, skew: 3.6, w1: 0.0134, w2: 0.0224, ph: 4.6 },
] as const

const FLAME_ORIGINS: ReadonlyArray<readonly [number, number]> = [
  [852, 252],
  [840, 206],
  [888, 186],
  [906, 152],
  [812, 156],
  [864, 118],
]

export type SignatureStats = {
  timeMs: number
  phase: ScenePhase | 'transition' | 'revealed' | 'waiting'
  fps: number
  frameMs: number
  paused: boolean
  ready: boolean
  waiting: boolean
  leaving: boolean
  transitionMs: number
  viewport: string
  dpr: number
}

export type SignatureSnapshot = {
  timeMs: number
  phase: ScenePhase
  ready: boolean
  settled: boolean
  waiting: boolean
  leaving: boolean
  completed: boolean
  transitionProgress: number
  transitionMs: number
  reduced: boolean
  debug: boolean
  sessionKey: string
  beats: typeof BEAT_MS
  counts: { embers: number; rings: number }
}

export type SignatureSceneOptions = {
  /** The portal root `.intro`. */
  host: HTMLElement
  /** Full-viewport SVG that holds the signature. */
  svg: SVGSVGElement
  /** Full-viewport paper layer (masked with a circular hole on exit). */
  curtain: HTMLElement
  /** Transparent canvas above the SVG: bloom, embers, dust, handoff light. */
  canvas?: HTMLCanvasElement | null
  appFrame: HTMLElement | null
  debug: boolean
  /** Static composed card under prefers-reduced-motion (no scene motion). */
  reduced?: boolean
  initialTimeMs?: number
  onComplete: () => void
  onSettled?: () => void
  onWaitingChange?: (waiting: boolean) => void
  /** Keeps the handoff class in React's className so re-renders cannot drop it. */
  onTransitionChange?: (transitioning: boolean) => void
  onStats?: (stats: SignatureStats) => void
  onFatal?: (reason: string) => void
}

type RectX = { left: number; top: number; width: number }

type HoleGeometry = {
  cx: number
  cy: number
  coverPx: number
  pxPerUnit: number
}

/**
 * The complete K3 entrance scene — layered SVG + deterministic canvas FX,
 * driven by one seekable GSAP timeline and one RAF clock.
 *
 * The scene never touches React state per frame. Ink blooms through feathered
 * luminance masks while a calligraphic nib writes ahead of it; a single camera
 * dollies back from the ember seed to the full lockup; flames and embers are
 * closed-form functions of time (so they stay alive through the waiting hold
 * and reproduce exactly when scrubbed). On exit the sun opens the live page,
 * the canvas draws an ember rim and a spark burst, and the condensed emblem
 * flies to its real masthead slot.
 */
export class SignatureScene {
  private readonly o: SignatureSceneOptions
  private readonly timeline: gsap.core.Timeline
  private exitTimeline: gsap.core.Timeline | null = null
  private waitTween: gsap.core.Tween | null = null

  private elapsed = 0
  private ambientMs = 0
  private ready = false
  private paused = false
  private skipping = false
  private leaving = false
  private completed = false
  private destroyed = false
  private settledReached = false
  private waiting = false
  private transitionMs = 0
  private transitionProgress = 0
  private exitHole: HoleGeometry | null = null
  private lastPhase = ''

  private raf = 0
  private lastTs = 0
  private avgDt = 0
  private lastStatsAt = 0

  // Canvas FX
  private readonly fx: HTMLCanvasElement | null
  private readonly fxContext: CanvasRenderingContext2D | null = null
  private readonly sprites: Partial<Record<SpriteName, HTMLCanvasElement>> = {}
  private fxW = 0
  private fxH = 0
  private fxDpr = 0
  private readonly flameSpecs: EmberSpec[] = []
  private readonly spineSpecs: SpineSparkSpec[] = []
  private readonly dustSpecs: DustSpec[] = []
  private beastLen = -1

  private readonly el: {
    cameraMove: SVGGElement
    camera: SVGGElement
    sun: SVGElement
    sunRings: SVGElement
    sunTicks: SVGElement
    sunWave: SVGCircleElement
    seed: SVGElement
    seedRing: SVGElement
    seedPulse: SVGCircleElement
    marks: SVGElement
    ruleTop: SVGPathElement
    ruleBottom: SVGPathElement
    diamondTop: SVGPathElement
    diamondBottom: SVGPathElement
    crosshair: SVGElement
    crossH: SVGPathElement
    crossV: SVGPathElement
    three: SVGElement
    threeSheen: SVGRectElement
    threeNib: SVGElement
    threeNibPath: SVGPathElement
    threeNibHalo: SVGPathElement
    threeFill: SVGElement
    head: SVGElement
    headFill: SVGElement
    eye: SVGElement
    whiskers: SVGElement
    kStemFill: SVGElement
    kArmFill: SVGElement
    kLegFill: SVGElement
    kFork: SVGPathElement
    kSheenWrap: SVGElement
    kSheen: SVGRectElement
    kGrainLines: SVGPathElement[]
    kNibs: SVGElement
    kNibPaths: SVGPathElement[]
    kNibHalos: SVGPathElement[]
    flames: SVGElement
    flameBack: SVGElement
    flameBackCurl: SVGElement
    flameTall: SVGElement
    flameFront: SVGElement
    flameFrontCurl: SVGElement
    embers: SVGElement[]
    beast: SVGElement
    beastMask: SVGPathElement
    beastPawBack: SVGElement
    beastPawFront: SVGElement
    wait: SVGElement
    waitSpark: SVGRectElement
    revealHole: SVGCircleElement
    rim: SVGElement
    rimMain: SVGCircleElement
    rimInner: SVGCircleElement
    typeTop: HTMLElement
    typeItems: HTMLElement[]
    typeNo: HTMLElement
    tagline: HTMLElement
    taglineLine: HTMLElement
    seal: HTMLElement
  }

  constructor(options: SignatureSceneOptions) {
    this.o = options
    this.fx = options.canvas ?? null
    this.el = {
      cameraMove: this.q<SVGGElement>('camera-move'),
      camera: this.q<SVGGElement>('camera'),
      sun: this.q('sun'),
      sunRings: this.q('sun-rings'),
      sunTicks: this.q('sun-ticks'),
      sunWave: this.q('sun-wave'),
      seed: this.q('seed'),
      seedRing: this.q('seed-ring'),
      seedPulse: this.q('seed-pulse'),
      marks: this.q('marks'),
      ruleTop: this.q('rule-top'),
      ruleBottom: this.q('rule-bottom'),
      diamondTop: this.q('diamond-top'),
      diamondBottom: this.q('diamond-bottom'),
      crosshair: this.q('crosshair'),
      crossH: this.q('cross-h'),
      crossV: this.q('cross-v'),
      three: this.q('three'),
      threeSheen: this.q('three-sheen'),
      threeNib: this.q('three-nib'),
      threeNibPath: this.q('three-nib-path'),
      threeNibHalo: this.q('three-nib-halo'),
      threeFill: this.id<SVGElement>('k3-mask-three'),
      head: this.q('head'),
      headFill: this.id<SVGElement>('k3-mask-head'),
      eye: this.q('eye'),
      whiskers: this.q('whiskers'),
      kStemFill: this.id<SVGElement>('k3-mask-stem'),
      kArmFill: this.id<SVGElement>('k3-mask-arm'),
      kLegFill: this.id<SVGElement>('k3-mask-leg'),
      kFork: this.q('k-fork'),
      kSheenWrap: this.q('k-sheen-wrap'),
      kSheen: this.q('k-sheen'),
      kGrainLines: Array.from(options.host.querySelectorAll<SVGPathElement>('[data-fx="k-grain-line"]')),
      kNibs: this.q('k-nibs'),
      kNibPaths: Array.from(options.host.querySelectorAll<SVGPathElement>('[data-fx="k-nib"]')),
      kNibHalos: Array.from(options.host.querySelectorAll<SVGPathElement>('[data-fx="k-nib-halo"]')),
      flames: this.q('flames'),
      flameBack: this.q('flame-back'),
      flameBackCurl: this.q('flame-back-curl'),
      flameTall: this.q('flame-tall'),
      flameFront: this.q('flame-front'),
      flameFrontCurl: this.q('flame-front-curl'),
      embers: Array.from(options.host.querySelectorAll<SVGElement>('[data-fx="ember"]')),
      beast: this.q('beast'),
      beastMask: this.q('beast-mask'),
      beastPawBack: this.q('beast-paw-back'),
      beastPawFront: this.q('beast-paw-front'),
      wait: this.q('wait'),
      waitSpark: this.q('wait-spark'),
      revealHole: this.q('reveal-hole'),
      rim: this.q('rim'),
      rimMain: this.q('rim-main'),
      rimInner: this.q('rim-inner'),
      typeTop: this.h('type-top'),
      typeItems: Array.from(options.host.querySelectorAll<HTMLElement>('[data-fx="type-item"]')),
      typeNo: this.h('type-no'),
      tagline: this.h('tagline'),
      taglineLine: this.h('tagline-line'),
      seal: this.h('seal'),
    }

    if (this.fx) {
      this.fxContext = this.fx.getContext('2d')
      this.sprites.sun = this.makeGlow([
        [0, 'rgba(255, 196, 138, 0.85)'],
        [0.32, 'rgba(239, 112, 60, 0.36)'],
        [0.68, 'rgba(239, 95, 38, 0.1)'],
        [1, 'rgba(239, 95, 38, 0)'],
      ])
      this.sprites.flame = this.makeGlow([
        [0, 'rgba(255, 238, 200, 0.95)'],
        [0.2, 'rgba(255, 162, 82, 0.8)'],
        [0.5, 'rgba(239, 95, 38, 0.3)'],
        [1, 'rgba(239, 95, 38, 0)'],
      ])
      this.sprites.saffron = this.makeGlow([
        [0, 'rgba(255, 247, 218, 1)'],
        [0.24, 'rgba(255, 206, 116, 0.85)'],
        [0.55, 'rgba(240, 174, 69, 0.28)'],
        [1, 'rgba(240, 174, 69, 0)'],
      ])
      this.buildFxSpecs()
      this.resizeFx()
      window.addEventListener('resize', this.handleResize)
    }

    this.timeline = this.buildTimeline()
    this.resetForStart()
    this.applyFlames(0)

    if (options.initialTimeMs && options.initialTimeMs > 0) {
      this.seek(options.initialTimeMs)
    }
    if (options.debug) this.paused = true
  }

  // ── DOM helpers ──────────────────────────────────────────────────────────
  private q<T extends Element>(name: string): T {
    const node = this.o.host.querySelector<T>(`[data-fx="${name}"]`)
    if (!node) throw new Error(`SignatureScene: missing [data-fx="${name}"]`)
    return node
  }

  private h(name: string): HTMLElement {
    return this.q<HTMLElement>(name)
  }

  private id<T extends Element>(id: string): T {
    const node = this.o.host.querySelector<T>(`#${id}`)
    if (!node) throw new Error(`SignatureScene: missing #${id}`)
    return node
  }

  // ── Initial state + scene timeline ───────────────────────────────────────
  private setMask(el: SVGElement, axis: 'x' | 'y', value: number) {
    el.setAttribute(
      'gradientTransform',
      axis === 'x' ? `translate(${value.toFixed(2)} 0)` : `translate(0 ${value.toFixed(2)})`,
    )
  }

  private resetForStart() {
    const e = this.el
    const sunOrigin = `${VB.sunX} ${VB.sunY}`
    gsap.set(e.cameraMove, { x: CAM.x, y: CAM.y })
    gsap.set(e.camera, { svgOrigin: '500 320', scale: CAM.scale, rotation: CAM.rotation })

    gsap.set(e.seed, { svgOrigin: sunOrigin, scale: 0.55, opacity: 0.85, y: 0 })
    gsap.set(e.seedRing, { svgOrigin: `${VB.sunX} 308`, rotation: -44, scale: 0.72, opacity: 0.4 })
    gsap.set(e.seedPulse, { svgOrigin: `${VB.sunX} 310`, scale: 0.45, opacity: 0 })

    gsap.set(e.sun, { svgOrigin: sunOrigin, scale: 0.05, rotation: -22, opacity: 0 })
    gsap.set(e.sunRings, { svgOrigin: sunOrigin, rotation: 20 })
    gsap.set(e.sunTicks, { svgOrigin: sunOrigin, rotation: -9, opacity: 0 })
    gsap.set(e.sunWave, { attr: { r: 252 }, opacity: 0 })

    gsap.set(e.marks, { opacity: 0 })
    gsap.set(e.ruleTop, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.ruleBottom, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.diamondTop, { svgOrigin: '54 94', scale: 0, rotation: -60 })
    gsap.set(e.diamondBottom, { svgOrigin: '946 558', scale: 0, rotation: -60 })
    gsap.set(e.crosshair, { svgOrigin: '76 566', rotation: -70 })
    gsap.set(e.crossH, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.crossV, { attr: { 'stroke-dashoffset': 1 } })

    gsap.set(e.three, { svgOrigin: '690 318', scale: 0.985, y: -8 })
    gsap.set(e.threeSheen, { x: -520 })
    gsap.set(e.threeNib, { opacity: 0 })
    gsap.set([e.threeNibPath, e.threeNibHalo], { attr: { 'stroke-dashoffset': 1 } })
    this.setMask(e.threeFill, 'y', -520)

    gsap.set(e.head, { svgOrigin: '232 396', x: -18, rotation: -4 })
    this.setMask(e.headFill, 'x', 260)
    gsap.set(e.eye, { svgOrigin: '108 370', scale: 0, scaleY: 1 })
    gsap.set(e.whiskers, { svgOrigin: '72 384', rotation: 0 })

    this.setMask(e.kStemFill, 'y', 420)
    this.setMask(e.kArmFill, 'x', -280)
    this.setMask(e.kLegFill, 'x', -250)
    gsap.set(e.kFork, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.kGrainLines, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.kSheenWrap, { opacity: 0 })
    gsap.set(e.kSheen, { x: -420 })
    gsap.set(e.kNibs, { opacity: 0 })
    gsap.set([...e.kNibPaths, ...e.kNibHalos], { attr: { 'stroke-dashoffset': 1 } })

    gsap.set(e.flames, { svgOrigin: '854 266', scale: 0.55, rotation: -6, opacity: 0 })
    e.embers.forEach((ember) => {
      ember.setAttribute('opacity', '0')
    })

    gsap.set(e.beast, { x: 0, y: 0 })
    gsap.set(e.beastMask, { attr: { 'stroke-dashoffset': 1000 } })
    gsap.set(e.beastPawBack, { svgOrigin: '790 318', x: 0, y: 0, rotation: 0 })
    gsap.set(e.beastPawFront, { svgOrigin: '678 336', x: 0, y: 0, rotation: 0 })

    gsap.set(e.wait, { opacity: 0 })
    gsap.set(e.waitSpark, { x: 0 })
    gsap.set(e.revealHole, { attr: { r: 0 } })
    gsap.set(e.rim, { opacity: 0 })
    gsap.set([e.rimMain, e.rimInner], { attr: { r: 0 } })

    gsap.set(e.typeTop, { opacity: 0, y: 0 })
    gsap.set(e.typeItems, { yPercent: 112 })
    gsap.set(e.typeNo, { rotation: -9, scale: 0.84 })
    gsap.set(e.tagline, { opacity: 0, y: 10 })
    gsap.set(e.taglineLine, { scaleX: 0, transformOrigin: '50% 50%' })
    gsap.set(e.seal, { opacity: 0, display: 'none' })
  }

  /**
   * Animate a luminance mask by sliding its gradient (in user units). Using a
   * proxy keeps the write deterministic and exact for every scrubbed frame.
   */
  private addMaskSweep(
    tl: gsap.core.Timeline,
    el: SVGElement,
    axis: 'x' | 'y',
    from: number,
    to: number,
    at: number,
    duration: number,
    ease: string,
  ) {
    const state = { v: from }
    tl.to(
      state,
      {
        v: to,
        duration,
        ease,
        onUpdate: () => this.setMask(el, axis, state.v),
      },
      at,
    )
  }

  private buildTimeline(): gsap.core.Timeline {
    const e = this.el
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })

    // ── Camera · a single continuous dolly-back from the seed ─────────────
    tl.to(e.cameraMove, { x: -50, y: 0.5, duration: 0.62, ease: 'power2.out' }, 0)
    tl.to(e.camera, { scale: 1.07, rotation: -0.72, duration: 0.62, ease: 'power2.out' }, 0)
    tl.to(e.cameraMove, { x: -4, y: 0, duration: 0.88, ease: 'sine.inOut' }, 0.62)
    tl.to(e.camera, { scale: 1.006, rotation: 0.06, duration: 0.88, ease: 'sine.inOut' }, 0.62)
    tl.to(e.cameraMove, { x: 0, y: 0, duration: 0.9, ease: 'sine.inOut' }, 1.5)
    tl.to(e.camera, { scale: 1, rotation: 0, duration: 0.9, ease: 'sine.inOut' }, 1.5)

    // ── Seed · 0–460 ms ────────────────────────────────────────────────────
    tl.to(e.seed, { scale: 1.14, opacity: 1, duration: 0.26, ease: 'back.out(2.1)' }, 0)
    tl.to(e.seed, { scale: 1, duration: 0.16, ease: 'sine.inOut' }, 0.24)
    tl.fromTo(
      e.seedRing,
      { rotation: -44, scale: 0.72, opacity: 0.4 },
      { rotation: 26, scale: 1, opacity: 1, duration: 0.44, ease: 'power2.out' },
      0,
    )
    tl.fromTo(
      e.seedPulse,
      { scale: 0.45, opacity: 0 },
      { scale: 1.25, opacity: 0.55, duration: 0.2, ease: 'power2.out' },
      0.08,
    )
    tl.to(e.seedPulse, { scale: 3.4, opacity: 0, duration: 0.38, ease: 'power2.out' }, 0.28)
    tl.to(e.seed, { opacity: 0, scale: 0.62, y: 7, duration: 0.18, ease: 'power1.in' }, 0.28)
    tl.to(e.seedRing, { opacity: 0, duration: 0.16, ease: 'power1.in' }, 0.3)

    // ── Sun · 120–1140 ms ──────────────────────────────────────────────────
    tl.to(e.sun, { opacity: 1, duration: 0.13, ease: 'power1.out' }, BEAT_MS.sun / 1000)
    tl.to(
      e.sun,
      { scale: 1.045, rotation: 0, duration: 0.8, ease: 'expo.out' },
      BEAT_MS.sun / 1000,
    )
    tl.to(e.sun, { scale: 1, duration: 0.24, ease: 'sine.inOut' }, 0.9)
    tl.to(e.sunRings, { rotation: 0, duration: 0.96, ease: 'power2.out' }, 0.12)
    tl.to(e.sunRings, { rotation: 4.5, duration: 1.44, ease: 'sine.inOut' }, 1.12)
    tl.fromTo(
      e.sunTicks,
      { rotation: -9, opacity: 0 },
      { rotation: 7, opacity: 0.22, duration: 1.1, ease: 'power2.out' },
      0.18,
    )
    tl.to(e.sunWave, { attr: { r: 256 }, opacity: 0.55, duration: 0.04, ease: 'power1.out' }, 0.14)
    tl.to(e.sunWave, { attr: { r: 336 }, opacity: 0, duration: 0.62, ease: 'power2.out' }, 0.18)

    // ── Flame 3 · 360–1340 ms: nib first, ink blooms, light sweeps ─────────
    tl.to(
      e.three,
      { y: 0, scale: 1.012, duration: 0.52, ease: 'power2.out' },
      BEAT_MS.three / 1000 + 0.04,
    )
    tl.to(e.three, { scale: 1, duration: 0.2, ease: 'sine.inOut' }, 0.92)
    tl.fromTo(e.threeNib, { opacity: 0 }, { opacity: 0.92, duration: 0.06, ease: 'power1.out' }, 0.38)
    tl.to(
      e.threeNibPath,
      { attr: { 'stroke-dashoffset': 0 }, duration: 0.46, ease: 'power1.inOut' },
      0.4,
    )
    tl.to(
      e.threeNibHalo,
      { attr: { 'stroke-dashoffset': 0 }, duration: 0.5, ease: 'power1.inOut' },
      0.4,
    )
    tl.to(e.threeNib, { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.9)
    this.addMaskSweep(tl, e.threeFill, 'y', -520, 150, 0.47, 0.56, 'power1.inOut')
    tl.to(e.threeSheen, { x: 560, duration: 0.42, ease: 'power1.inOut' }, 0.92)

    // ── Letter K · 780–1640 ms: three calligraphic nibs + feathered ink ────
    tl.to(e.kNibs, { opacity: 1, duration: 0.06, ease: 'power1.out' }, 0.77)
    const nibTiming: ReadonlyArray<readonly [number, number, string]> = [
      [0.78, 0.3, 'power2.out'],
      [0.93, 0.26, 'power2.out'],
      [1.01, 0.26, 'power2.out'],
    ]
    nibTiming.forEach(([at, duration, ease], index) => {
      const nib = e.kNibPaths[index]
      const halo = e.kNibHalos[index]
      if (nib) tl.to(nib, { attr: { 'stroke-dashoffset': 0 }, duration, ease }, at)
      if (halo) tl.to(halo, { attr: { 'stroke-dashoffset': 0 }, duration: duration + 0.04, ease }, at)
    })
    this.addMaskSweep(tl, e.kStemFill, 'y', 420, -140, 0.81, 0.36, 'power1.inOut')
    this.addMaskSweep(tl, e.kArmFill, 'x', -280, 100, 0.96, 0.32, 'power1.inOut')
    this.addMaskSweep(tl, e.kLegFill, 'x', -250, 90, 1.05, 0.32, 'power1.inOut')
    tl.to(e.kNibs, { opacity: 0, duration: 0.28, ease: 'power1.in' }, 1.24)
    tl.to(e.kSheenWrap, { opacity: 1, duration: 0.18, ease: 'power1.out' }, 1.24)
    tl.to(e.kSheen, { x: 420, duration: 0.36, ease: 'power1.inOut' }, 1.36)
    tl.to(e.kFork, { attr: { 'stroke-dashoffset': 0 }, duration: 0.26, ease: 'power2.out' }, 1.23)
    tl.to(
      e.kGrainLines,
      { attr: { 'stroke-dashoffset': 0 }, duration: 0.26, stagger: 0.08, ease: 'power2.out' },
      1.18,
    )

    // ── Glutläufer head · 960–1840 ms: steps out from behind the stem ──────
    this.addMaskSweep(tl, e.headFill, 'x', 260, -110, 0.96, 0.34, 'power1.inOut')
    tl.to(e.head, { x: 0, rotation: 0, duration: 0.44, ease: 'expo.out' }, 0.96)
    tl.fromTo(e.eye, { scale: 0 }, { scale: 1.22, duration: 0.16, ease: 'back.out(2.4)' }, 1.17)
    tl.to(e.eye, { scale: 1, duration: 0.12, ease: 'power2.out' }, 1.32)
    tl.to(e.whiskers, { rotation: -4, duration: 0.1, ease: 'sine.out' }, 1.42)
    tl.to(e.whiskers, { rotation: 3, duration: 0.14, ease: 'sine.inOut' }, 1.52)
    tl.to(e.whiskers, { rotation: 0, duration: 0.18, ease: 'sine.inOut' }, 1.66)

    // ── Glutläufer body · 1260–2460 ms: inked by a running ember ───────────
    tl.fromTo(
      e.beastMask,
      { attr: { 'stroke-dashoffset': 1000 } },
      { attr: { 'stroke-dashoffset': 0 }, duration: 0.58, ease: 'power1.inOut' },
      1.26,
    )
    tl.to(e.beast, { x: 5, duration: 0.27, ease: 'sine.out' }, 1.55)
    tl.to(e.beast, { x: -2, duration: 0.22, ease: 'sine.inOut' }, 1.82)
    tl.to(e.beast, { x: 1.2, duration: 0.2, ease: 'sine.inOut' }, 2.04)
    tl.to(e.beast, { x: 0, duration: 0.22, ease: 'sine.inOut' }, 2.24)
    tl.to(e.beast, { y: -3, duration: 0.12, ease: 'sine.out' }, 1.56)
    tl.to(e.beast, { y: 0, duration: 0.13, ease: 'sine.inOut' }, 1.68)
    tl.to(e.beast, { y: -2.2, duration: 0.11, ease: 'sine.out' }, 1.81)
    tl.to(e.beast, { y: 0, duration: 0.14, ease: 'sine.inOut' }, 1.92)
    tl.to(e.beast, { y: -0.8, duration: 0.1, ease: 'sine.out' }, 2.06)
    tl.to(e.beast, { y: 0, duration: 0.16, ease: 'sine.inOut' }, 2.16)
    tl.to(e.beastPawFront, { y: 2.8, rotation: 2.4, duration: 0.12, ease: 'sine.out' }, 1.58)
    tl.to(e.beastPawFront, { y: 0, rotation: 0, duration: 0.15, ease: 'sine.inOut' }, 1.72)
    tl.to(e.beastPawFront, { y: 2.2, rotation: 1.8, duration: 0.12, ease: 'sine.out' }, 1.86)
    tl.to(e.beastPawFront, { y: 0, rotation: 0, duration: 0.18, ease: 'sine.inOut' }, 2.0)
    tl.to(e.beastPawBack, { y: 2.6, rotation: 2.2, duration: 0.12, ease: 'sine.out' }, 1.64)
    tl.to(e.beastPawBack, { y: 0, rotation: 0, duration: 0.15, ease: 'sine.inOut' }, 1.78)
    tl.to(e.beastPawBack, { y: 2.0, rotation: 1.6, duration: 0.12, ease: 'sine.out' }, 1.92)
    tl.to(e.beastPawBack, { y: 0, rotation: 0, duration: 0.18, ease: 'sine.inOut' }, 2.06)
    tl.to(e.eye, { scaleY: 0.12, duration: 0.055, ease: 'power1.in' }, 2.08)
    tl.to(e.eye, { scaleY: 1, duration: 0.1, ease: 'power1.out' }, 2.14)

    // ── Flames · grow-in handled here; flicker handled procedurally ────────
    tl.to(e.flames, { opacity: 1, duration: 0.16, ease: 'power1.out' }, 1.08)
    tl.fromTo(
      e.flames,
      { scale: 0.55, rotation: -6 },
      { scale: 1.04, rotation: 0, duration: 0.56, ease: 'power3.out' },
      1.08,
    )
    tl.to(e.flames, { scale: 1, duration: 0.22, ease: 'sine.inOut' }, 1.64)

    // ── Print marks + type · 1840–2520 ms ──────────────────────────────────
    tl.to(e.marks, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 1.84)
    tl.to(e.ruleTop, { attr: { 'stroke-dashoffset': 0 }, duration: 0.36, ease: 'power2.out' }, 1.86)
    tl.to(e.ruleBottom, { attr: { 'stroke-dashoffset': 0 }, duration: 0.36, ease: 'power2.out' }, 1.92)
    tl.fromTo(
      e.diamondTop,
      { scale: 0, rotation: -60 },
      { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(2.1)' },
      1.98,
    )
    tl.fromTo(
      e.diamondBottom,
      { scale: 0, rotation: -60 },
      { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(2.1)' },
      2.04,
    )
    tl.to(e.crosshair, { rotation: 0, duration: 0.46, ease: 'power3.out' }, 2.0)
    tl.to(e.crossH, { attr: { 'stroke-dashoffset': 0 }, duration: 0.3, ease: 'power2.out' }, 2.04)
    tl.to(e.crossV, { attr: { 'stroke-dashoffset': 0 }, duration: 0.3, ease: 'power2.out' }, 2.04)

    tl.set(e.typeTop, { opacity: 1 }, 1.9)
    tl.to(e.typeItems, { yPercent: 0, duration: 0.44, stagger: 0.05, ease: 'expo.out' }, 1.9)
    tl.fromTo(
      e.typeNo,
      { rotation: -9, scale: 0.84 },
      { rotation: 0, scale: 1, duration: 0.52, ease: 'back.out(1.5)' },
      1.98,
    )
    tl.to(e.taglineLine, { scaleX: 1, duration: 0.46, ease: 'power3.inOut' }, 2.0)
    tl.to(e.tagline, { opacity: 1, y: 0, duration: 0.4, ease: 'expo.out' }, 2.08)

    // Exact timeline length: the last masked line lands on 2540 ms and the
    // spacer closes the timeline at exactly 2560 ms (progress 1 at settle).
    tl.to({}, { duration: 0.02 }, 2.54)
    return tl
  }

  // ── Procedural flame + ember life ────────────────────────────────────────
  private applyFlames(t: number) {
    const e = this.el
    const tau = t >= SETTLE_MS ? SETTLE_MS + this.ambientMs : t
    const settleCalm =
      tau > SETTLE_MS ? 1 - 0.32 * clamp01((tau - SETTLE_MS) / 2200) : 1
    const nodes: Record<string, SVGElement> = {
      flameBack: e.flameBack,
      flameBackCurl: e.flameBackCurl,
      flameTall: e.flameTall,
      flameFront: e.flameFront,
      flameFrontCurl: e.flameFrontCurl,
    }

    for (const f of FLAME_LIFE) {
      const p = clamp01((tau - f.growAt) / f.growDur)
      const grow = 1 - Math.pow(1 - p, 3)
      const env = grow * settleCalm
      const a = tau * f.w1 + f.ph
      const b = tau * f.w2 * 1.618 + f.ph * 1.7
      const rot = env * f.rot * (0.62 * Math.sin(a) + 0.38 * Math.sin(b + 0.6))
      const skew = env * f.skew * (0.55 * Math.sin(b + 1.1) + 0.45 * Math.sin(tau * f.w1 * 1.9 + f.ph))
      const syMix = f.start + (1 - f.start) * grow
      const sy =
        syMix *
        (1 + env * f.sy * (0.6 * Math.sin(a + 0.9) + 0.4 * Math.sin(tau * f.w2 * 2.3 + f.ph * 0.5)))
      nodes[f.key]?.setAttribute(
        'transform',
        `translate(${f.ox} ${f.oy}) rotate(${rot.toFixed(3)}) skewX(${skew.toFixed(3)}) scale(1 ${sy.toFixed(4)}) translate(${-f.ox} ${-f.oy})`,
      )
    }

    // SVG embers pop in on the flame's own release, then hover in place.
    const emberData = K3_FULL.flames.embers
    e.embers.forEach((ember, index) => {
      const data = emberData[index]
      if (!data) return
      const birth = 1520 + index * 62 + ((index * 37) % 23)
      const age = tau - birth
      if (age <= 0) {
        ember.setAttribute('opacity', '0')
        return
      }
      const p = clamp01(age / 320)
      const back = 1 + 2.70158 * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2)
      const s = Math.max(0.05, 0.25 + 0.75 * back)
      const op = clamp01(age / 140)
      const ramp = clamp01(age / 600)
      const rise = -4.5 * easeOutCubic(clamp01(age / 760))
      const bob = Math.sin(age * 0.0042 + index * 1.7) * 1.5 * ramp
      const sway = Math.sin(age * 0.0026 + index * 2.3) * 1.2 * ramp
      const spin = Math.sin(age * 0.003 + index) * 9 * ramp
      ember.setAttribute('opacity', op.toFixed(3))
      ember.setAttribute(
        'transform',
        `translate(${(data.x + sway).toFixed(2)} ${(data.y + rise + bob).toFixed(2)}) rotate(${spin.toFixed(2)}) scale(${s.toFixed(3)}) translate(${-data.x} ${-data.y})`,
      )
    })
  }

  // ── Playback control ─────────────────────────────────────────────────────
  start() {
    if (this.raf || this.destroyed) return
    this.lastTs = 0
    this.lastStatsAt = 0
    this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (ts: number) => {
    if (this.destroyed) return
    const dt = this.lastTs ? Math.min(50, Math.max(0, ts - this.lastTs)) : 16.7
    this.lastTs = ts
    this.avgDt = this.avgDt ? this.avgDt * 0.9 + dt * 0.1 : dt

    if (!this.paused && !this.leaving) {
      const wasSettled = this.elapsed >= SETTLE_MS
      if (this.skipping) {
        const remaining = SETTLE_MS - this.elapsed
        const step = Math.max(dt * 6, (remaining / SKIP_CATCHUP_MS) * dt)
        this.elapsed = Math.min(SETTLE_MS, this.elapsed + step)
      } else {
        this.elapsed = Math.min(SETTLE_MS, this.elapsed + dt)
      }
      if (wasSettled) this.ambientMs += dt
      this.applyScene(this.elapsed)
      if (this.elapsed >= SETTLE_MS) this.onSceneSettled()
    } else if (this.leaving) {
      this.transitionMs += dt
      this.drawExitFx()
    }

    if (ts - this.lastStatsAt > 180) {
      this.lastStatsAt = ts
      this.emitStats()
    }
    this.raf = requestAnimationFrame(this.frame)
  }

  private applyScene(ms: number) {
    const t = Math.max(0, Math.min(SETTLE_MS, ms))
    this.timeline.time(t / 1000)
    this.applyFlames(t)
    this.drawFx(t)
    const phase = scenePhaseAt(t)
    // DOM writes stay on phase changes, not on every animation frame.
    if (phase !== this.lastPhase) {
      this.lastPhase = phase
      this.o.host.dataset.phase = phase
    }
  }

  private onSceneSettled() {
    if (this.settledReached) {
      if (!this.o.debug && !this.leaving && this.ready) this.beginExit()
      return
    }
    this.settledReached = true
    this.skipping = false
    this.o.onSettled?.()

    if (this.o.debug) {
      // In the inspector the settled frame holds still for reading; the
      // "reveal" control runs the handoff on demand.
      this.paused = true
      this.emitStats()
      return
    }
    if (!this.leaving) {
      if (this.ready) this.beginExit()
      else this.setWaiting(true)
    }
  }

  setReady(value: boolean) {
    if (value === this.ready) return
    this.ready = value
    if (value) this.setWaiting(false)
    if (value && this.settledReached && !this.leaving && !this.o.debug) this.beginExit()
    this.emitStats()
  }

  requestSkip() {
    if (this.leaving || this.completed || this.o.debug) return
    if (this.elapsed >= SETTLE_MS) {
      // Already settled (perhaps waiting for the page): skip still opens the
      // app now — the circle reveals whatever the app has, including its own
      // loading state, instead of leaving a dead control on screen.
      this.beginExit()
      return
    }
    this.skipping = true
    this.paused = false
    this.setWaiting(false)
  }

  seek(ms: number) {
    if (this.leaving || this.destroyed) return
    const clamped = Math.max(0, Math.min(SETTLE_MS, ms))
    this.stopWait()
    this.setWaiting(false)
    this.paused = true
    this.skipping = false
    this.elapsed = clamped
    this.ambientMs = 0
    this.settledReached = clamped >= SETTLE_MS
    this.applyScene(clamped)
    this.emitStats()
  }

  play() {
    if (this.leaving || this.completed || this.destroyed) return
    if (this.elapsed >= SETTLE_MS) return
    this.paused = false
  }

  pause() {
    if (this.leaving) return
    this.paused = true
    this.emitStats()
  }

  /** Debug inspector: run the handoff from the settled frame. */
  reveal() {
    if (this.leaving || this.completed || this.destroyed) return
    if (!this.settledReached) {
      this.elapsed = SETTLE_MS
      this.ambientMs = 0
      this.applyScene(SETTLE_MS)
      this.settledReached = true
    }
    this.paused = false
    this.skipping = false
    this.beginExit(true)
  }

  // ── Waiting thread ───────────────────────────────────────────────────────
  private setWaiting(value: boolean) {
    if (value === this.waiting) {
      return
    }
    this.waiting = value
    this.o.host.classList.toggle('is-waiting', value)
    this.o.onWaitingChange?.(value)
    if (value) {
      gsap.to(this.el.wait, { opacity: 1, duration: 0.32, ease: 'power1.out' })
      this.waitTween?.kill()
      gsap.set(this.el.waitSpark, { x: 0 })
      this.waitTween = gsap.fromTo(
        this.el.waitSpark,
        { x: 0, opacity: 1 },
        { x: 212, duration: 1.25, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.18 },
      )
    } else {
      gsap.to(this.el.wait, { opacity: 0, duration: 0.2, ease: 'power1.out' })
      this.stopWait()
    }
  }

  private stopWait() {
    if (this.waitTween) {
      this.waitTween.kill()
      this.waitTween = null
    }
  }

  // ── Handoff: sun → circle opening + seal flight ──────────────────────────
  private holeGeometry(): HoleGeometry {
    const svg = this.o.svg
    const vw = Math.max(window.innerWidth, 1)
    const vh = Math.max(window.innerHeight, 1)
    const ctm = svg.getScreenCTM()
    if (ctm) {
      const pt = svg.createSVGPoint()
      pt.x = VB.sunX
      pt.y = VB.sunY
      const c = pt.matrixTransform(ctm)
      pt.x = VB.sunX + 1
      const unit = pt.matrixTransform(ctm)
      const pxPerUnit = Math.max(Math.hypot(unit.x - c.x, unit.y - c.y), 0.05)
      const coverPx =
        Math.hypot(Math.max(c.x, vw - c.x), Math.max(c.y, vh - c.y)) + 16
      return { cx: c.x, cy: c.y, coverPx, pxPerUnit }
    }
    const pxPerUnit = Math.min(vw / VB.width, vh / VB.height)
    const cx = vw / 2 + (VB.sunX - VB.width / 2) * pxPerUnit
    const cy = vh / 2 + (VB.sunY - VB.height / 2) * pxPerUnit
    const coverPx = Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy)) + 16
    return { cx, cy, coverPx, pxPerUnit }
  }

  private measureSealTarget(): RectX {
    const mark = document.querySelector<SVGElement>('.screen--today .brand-mark')
    if (mark) {
      const r = mark.getBoundingClientRect()
      if (r.width > 8 && r.height > 8) {
        return { left: r.left, top: r.top, width: r.width }
      }
    }
    const viewport = this.o.appFrame?.getBoundingClientRect()
    const width = 36
    return {
      left: viewport ? viewport.right - 20 - width : window.innerWidth - 54,
      top: viewport ? viewport.top + 16 : 20,
      width,
    }
  }

  private beginExit(fromDebug = false) {
    if (this.leaving || this.destroyed) return
    const e = this.el

    // The handoff is measured at the settled composition: park the camera on
    // its rest matrix so the sun, the reveal circle and the seal share a centre.
    gsap.set(e.cameraMove, { x: 0, y: 0 })
    gsap.set(e.camera, { scale: 1, rotation: 0 })

    const hole = this.holeGeometry()
    const target = this.measureSealTarget()
    const sunRadiusPx = Math.max(20, K3_FULL.sun.r * hole.pxPerUnit)
    const startSize = sunRadiusPx * 2
    const startScale = startSize / SEAL_SIZE
    const endScale = Math.max(0.16, target.width / SEAL_SIZE)
    const startLeft = hole.cx - startSize / 2
    const startTop = hole.cy - startSize / 2

    this.exitHole = hole
    this.leaving = true
    this.waiting = false
    this.o.host.classList.remove('is-waiting')
    this.o.host.classList.add('is-transitioning')
    this.o.onTransitionChange?.(true)
    this.o.onWaitingChange?.(false)
    this.stopWait()
    gsap.to(e.wait, { opacity: 0, duration: 0.12, overwrite: true })
    this.transitionMs = 0
    this.transitionProgress = 0

    // First frame of the handoff: the live app is still covered by the curtain;
    // reveal classes start its staged entrance underneath the opening circle.
    document.documentElement.classList.add('intro-revealing')
    e.seal.style.display = 'block'

    const curtain = this.o.curtain
    curtain.style.setProperty('--reveal-x', `${hole.cx}px`)
    curtain.style.setProperty('--reveal-y', `${hole.cy}px`)
    curtain.style.setProperty('--reveal-r', '0px')

    const state = { p: 0 }
    const applyHole = () => {
      const rpx = hole.coverPx * state.p
      curtain.style.setProperty('--reveal-r', `${rpx}px`)
      const rUser = rpx / hole.pxPerUnit
      gsap.set(e.revealHole, { attr: { r: rUser } })
      gsap.set(e.rimMain, { attr: { r: rUser } })
      gsap.set(e.rimInner, { attr: { r: Math.max(0, rUser - 16) } })
      this.transitionProgress = state.p
    }
    applyHole()

    gsap.set(e.seal, {
      x: startLeft,
      y: startTop,
      scale: startScale,
      opacity: 0,
      borderRadius: '50%',
      transformOrigin: '0 0',
    })

    const exit = gsap.timeline({
      paused: false,
      defaults: { ease: 'none' },
      onComplete: () => {
        if (this.destroyed) return
        this.completed = true
        this.leaving = false
        this.emitStats()
        this.o.onComplete()
      },
    })
    this.exitTimeline = exit

    exit.to(state, { p: 1, duration: 0.62, ease: 'power2.inOut', onUpdate: applyHole }, 0.02)
    exit.to(e.rim, { opacity: 0.95, duration: 0.12, ease: 'power1.out' }, 0.02)
    exit.to(e.rim, { opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.4)

    exit.to(e.typeTop, { opacity: 0, y: -8, duration: 0.15, ease: 'power1.out' }, 0)
    exit.to(e.tagline, { opacity: 0, y: 6, duration: 0.14, ease: 'power1.out' }, 0)
    exit.to(e.taglineLine, { scaleX: 0, duration: 0.16, ease: 'power1.in' }, 0)
    exit.to(e.marks, { opacity: 0, duration: 0.14, ease: 'power1.out' }, 0)

    exit.to(e.seal, { opacity: 1, duration: 0.08, ease: 'power1.out' }, 0)
    exit.to(
      e.seal,
      {
        x: target.left,
        y: target.top,
        scale: endScale,
        borderRadius: SEAL_RADIUS_PCT,
        duration: 0.56,
        ease: 'power3.inOut',
      },
      0.02,
    )
    exit.to(e.seal, { opacity: 0, duration: 0.085, ease: 'power1.in' }, 0.595)
    exit.to({}, { duration: 0.02 }, 0.68)

    if (!fromDebug) {
      // The scene is already at rest when a user skips from the waiting hold;
      // nothing else to schedule.
      this.o.host.dataset.phase = 'transition'
    }
    this.drawExitFx()
  }

  /** Geometry used by tests / inspector snapshots. */
  getHoleGeometry() {
    return this.holeGeometry()
  }

  // ── Canvas: bloom, embers, dust and handoff light ────────────────────────
  private makeGlow(stops: ReadonlyArray<readonly [number, string]>): HTMLCanvasElement {
    const size = 96
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
      stops.forEach(([at, color]) => grad.addColorStop(at, color))
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, size, size)
    }
    return canvas
  }

  private buildFxSpecs() {
    const emberRand = mulberry32(0x6b33)
    for (let i = 0; i < 12; i += 1) {
      const origin = FLAME_ORIGINS[Math.floor(emberRand() * FLAME_ORIGINS.length)] ?? FLAME_ORIGINS[0]
      this.flameSpecs.push({
        birth: 1150 + i * 118 + (emberRand() - 0.5) * 70,
        life: 620 + emberRand() * 680,
        ox: origin[0] + (emberRand() - 0.5) * 30,
        oy: origin[1] + (emberRand() - 0.5) * 30,
        vx: 18 + (emberRand() - 0.5) * 130,
        vy: -(105 + emberRand() * 170),
        size: 13 + emberRand() * 21,
        core: 0.9 + emberRand() * 1.1,
        color: emberRand() < 0.52 ? 'flame' : 'saffron',
        phase: emberRand() * Math.PI * 2,
        curl: 10 + emberRand() * 20,
      })
    }

    const spineRand = mulberry32(0x51a1)
    for (let i = 0; i < 7; i += 1) {
      this.spineSpecs.push({
        birth: 1300 + i * 78 + (spineRand() - 0.5) * 40,
        life: 520 + spineRand() * 520,
        vx: -(20 + spineRand() * 90),
        vy: -(80 + spineRand() * 170),
        size: 9 + spineRand() * 14,
        color: spineRand() < 0.55 ? 'flame' : 'saffron',
        phase: spineRand() * Math.PI * 2,
      })
    }

    const dustRand = mulberry32(0xd057)
    for (let i = 0; i < 24; i += 1) {
      const roll = dustRand()
      this.dustSpecs.push({
        fx: dustRand(),
        fy: dustRand(),
        r: 0.6 + dustRand() * 1.3,
        a: 0.1 + dustRand() * 0.16,
        vx: (dustRand() - 0.5) * 0.000028,
        vy: -(0.000006 + dustRand() * 0.000014),
        phase: dustRand() * Math.PI * 2,
        tone: roll < 0.48 ? 'ink' : roll < 0.8 ? 'warm' : 'light',
      })
    }
  }

  private handleResize = () => {
    this.resizeFx()
    if (this.paused && !this.destroyed) this.applyScene(this.elapsed)
  }

  private resizeFx() {
    const canvas = this.fx
    if (!canvas) return
    const w = Math.max(1, window.innerWidth)
    const h = Math.max(1, window.innerHeight)
    // Glow sprites are soft; 1.5× keeps them smooth without a DPR-2 full-screen
    // additive fill on phones.
    const dpr = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1))
    if (this.fxW !== w || this.fxH !== h || this.fxDpr !== dpr) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      this.fxW = w
      this.fxH = h
      this.fxDpr = dpr
    }
  }

  private glow(
    ctx: CanvasRenderingContext2D,
    spriteName: SpriteName,
    x: number,
    y: number,
    diameter: number,
    alpha: number,
  ) {
    const sprite = this.sprites[spriteName]
    if (!sprite || alpha <= 0.003 || diameter <= 0.4) return
    ctx.globalAlpha = Math.min(1, alpha)
    ctx.drawImage(sprite, x - diameter / 2, y - diameter / 2, diameter, diameter)
  }

  private beastLength(): number {
    if (this.beastLen >= 0) return this.beastLen
    try {
      this.beastLen = this.el.beastMask.getTotalLength()
    } catch {
      this.beastLen = 0
    }
    return this.beastLen
  }

  private beastProgressAt(ms: number): number {
    const p = clamp01((ms - 1260) / 580)
    return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
  }

  private ambientSpec(k: number): EmberSpec {
    const rnd = mulberry32(0x7700 + k * 7919)
    const origin = FLAME_ORIGINS[Math.floor(rnd() * FLAME_ORIGINS.length)] ?? FLAME_ORIGINS[0]
    return {
      birth: SETTLE_MS + k * 250 + (rnd() - 0.5) * 90,
      life: 1600 + rnd() * 1300,
      ox: origin[0] + (rnd() - 0.5) * 26,
      oy: origin[1] + (rnd() - 0.5) * 26,
      vx: 6 + (rnd() - 0.5) * 46,
      vy: -(18 + rnd() * 32),
      size: 10 + rnd() * 16,
      core: 0.8 + rnd() * 0.8,
      color: rnd() < 0.58 ? 'saffron' : 'flame',
      phase: rnd() * Math.PI * 2,
      curl: 7 + rnd() * 12,
    }
  }

  private drawFx(t: number) {
    const ctx = this.fxContext
    const canvas = this.fx
    if (!ctx || !canvas) return

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(this.fxDpr, 0, 0, this.fxDpr, 0, 0)

    const m = this.el.camera.getScreenCTM()
    if (!m) return
    const pxPerUnit = Math.hypot(m.a, m.b) || 1
    const mapX = (x: number, y: number) => m.a * x + m.c * y + m.e
    const mapY = (x: number, y: number) => m.b * x + m.d * y + m.f
    const sizeScale = Math.max(0.72, Math.min(1.9, pxPerUnit / 0.36))
    const tau = t >= SETTLE_MS ? SETTLE_MS + this.ambientMs : t
    const w = this.fxW
    const h = this.fxH
    const dustFade = 0.35 + 0.65 * clamp01(t / 420)

    // ── Paper dust (source-over, quiet) ────────────────────────────────────
    const wrap = (v: number) => {
      const range = 1.12
      return ((((v + 0.06) % range) + range) % range) - 0.06
    }
    ctx.globalCompositeOperation = 'source-over'
    for (const d of this.dustSpecs) {
      const x = wrap(d.fx + tau * d.vx + Math.sin(tau * 0.0008 + d.phase) * 0.012) * w
      const y = wrap(d.fy + tau * d.vy + Math.cos(tau * 0.0006 + d.phase) * 0.009) * h
      const twinkle = 0.55 + 0.45 * Math.sin(tau * 0.0011 + d.phase * 2)
      const alpha = d.a * twinkle * dustFade
      if (alpha <= 0.004) continue
      ctx.globalAlpha = 1
      ctx.fillStyle =
        d.tone === 'ink'
          ? `rgba(70, 50, 32, ${alpha.toFixed(3)})`
          : d.tone === 'warm'
            ? `rgba(138, 100, 60, ${alpha.toFixed(3)})`
            : `rgba(255, 250, 238, ${(alpha * 0.9).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, d.r, 0, Math.PI * 2)
      ctx.fill()
    }

    // ── Additive light + embers ────────────────────────────────────────────
    ctx.globalCompositeOperation = 'lighter'

    // Seed glow (0–420 ms)
    if (t < 440) {
      const k = 1 - t / 440
      const sx = mapX(VB.sunX, VB.sunY - 12)
      const sy = mapY(VB.sunX, VB.sunY - 12)
      const flicker = 0.85 + 0.15 * Math.sin(t * 0.03)
      this.glow(ctx, 'flame', sx, sy, 176 * pxPerUnit * (0.82 + 0.22 * Math.sin(t * 0.02)), 0.55 * k * flicker)
      this.glow(ctx, 'saffron', sx, sy, 64 * pxPerUnit, 0.5 * k * flicker)
    }

    // Sun halo
    const sunIn = easeOutCubic(clamp01((t - 100) / 780))
    if (sunIn > 0.001) {
      const sx = mapX(VB.sunX, VB.sunY)
      const sy = mapY(VB.sunX, VB.sunY)
      const R = K3_FULL.sun.r * pxPerUnit
      const pulse = 0.9 + 0.07 * Math.sin(t * 0.0021) + 0.03 * Math.sin(t * 0.0053)
      const breath =
        t >= SETTLE_MS ? 0.94 + 0.06 * Math.sin(this.ambientMs * 0.0014) : 1
      this.glow(ctx, 'sun', sx, sy, R * 4.9 * (0.86 + 0.14 * sunIn), 0.36 * sunIn * pulse * breath)
      this.glow(ctx, 'sun', sx, sy, R * 2.45, 0.2 * sunIn * breath)
    }

    // Flame bloom
    const flameIn = easeOutCubic(clamp01((tau - 1060) / 560))
    if (flameIn > 0.001) {
      const fx = mapX(870, 190)
      const fy = mapY(870, 190)
      const flicker =
        0.82 + 0.12 * Math.sin(tau * 0.0127) + 0.06 * Math.sin(tau * 0.0293 + 1.3)
      const R = 230 * pxPerUnit
      this.glow(ctx, 'flame', fx, fy, R * 2.15 * (0.85 + 0.15 * flameIn), 0.27 * flameIn * flicker)
      const bx = mapX(854, 258)
      const by = mapY(854, 258)
      this.glow(ctx, 'saffron', bx, by, 132 * pxPerUnit, 0.24 * flameIn * flicker)
    }

    // Glutläufer runner: a hot ember at the leading edge of the body mask
    const length = this.beastLength()
    if (t >= 1255 && t <= 1900 && length > 0) {
      const off = Number(this.el.beastMask.getAttribute('stroke-dashoffset') ?? '1000')
      const progress = 1 - off / 1000
      if (progress > 0.004 && progress < 0.992) {
        try {
          const pt = this.el.beastMask.getPointAtLength(length * progress)
          const tipX = mapX(pt.x, pt.y)
          const tipY = mapY(pt.x, pt.y)
          const edge = Math.min(1, progress * 14) * Math.min(1, (1 - progress) * 16)
          const flick = 0.84 + 0.16 * Math.sin(t * 0.043)
          this.glow(ctx, 'flame', tipX, tipY, 74 * sizeScale, 0.8 * edge * flick)
          this.glow(ctx, 'saffron', tipX, tipY, 30 * sizeScale, 0.72 * edge)
        } catch {
          /* geometry unsupported: skip the runner glow */
        }
      }
    }

    // Flame-emitted sparks (active scene, then a calm ambient stream while resting)
    const drawEmber = (spec: EmberSpec, age: number) => {
      if (age <= 0 || age >= spec.life) return
      const e = age / spec.life
      const ox = mapX(spec.ox, spec.oy)
      const oy = mapY(spec.ox, spec.oy)
      const sec = age / 1000
      const x =
        ox +
        spec.vx * sec * sizeScale +
        spec.curl * sizeScale * Math.sin(age * 0.006 + spec.phase) * e
      const y =
        oy + spec.vy * sec * sizeScale - 16 * e * e * sizeScale +
        spec.curl * 0.4 * sizeScale * Math.cos(age * 0.0045 + spec.phase) * e
      const alpha = Math.min(1, e / 0.1) * Math.pow(1 - e, 1.3)
      const d = spec.size * sizeScale * (0.75 + 0.35 * (1 - e))
      this.glow(ctx, spec.color, x, y, d, alpha * 0.9)
      this.glow(ctx, 'saffron', x, y, spec.core * 3.4 * sizeScale, alpha * 0.85)
    }

    for (const spec of this.flameSpecs) drawEmber(spec, tau - spec.birth)

    if (tau > SETTLE_MS) {
      const latest = Math.floor((tau - SETTLE_MS) / 250)
      for (let k = Math.max(0, latest - 5); k <= latest + 1; k += 1) {
        const spec = this.ambientSpec(k)
        drawEmber(spec, tau - spec.birth)
      }
    }

    // Sparks shed by the runner along its spine
    if (length > 0) {
      for (const spec of this.spineSpecs) {
        const age = t - spec.birth
        if (age <= 0 || age >= spec.life) continue
        try {
          const pt = this.el.beastMask.getPointAtLength(length * this.beastProgressAt(spec.birth))
          const ox = mapX(pt.x, pt.y)
          const oy = mapY(pt.x, pt.y)
          const e = age / spec.life
          const sec = age / 1000
          const x = ox + spec.vx * sec * sizeScale + 8 * Math.sin(age * 0.009 + spec.phase) * e
          const y = oy + spec.vy * sec * sizeScale - 12 * e * e * sizeScale
          const alpha = Math.min(1, e / 0.12) * Math.pow(1 - e, 1.25)
          this.glow(ctx, spec.color, x, y, spec.size * sizeScale, alpha * 0.85)
          this.glow(ctx, 'saffron', x, y, 3.2 * sizeScale, alpha * 0.8)
        } catch {
          /* geometry unsupported: skip the sparks */
        }
      }
    }

    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
  }

  /** Handoff light: an ember rim on the opening circle and a spark burst. */
  private drawExitFx() {
    const ctx = this.fxContext
    const canvas = this.fx
    const hole = this.exitHole
    if (!ctx || !canvas || !hole) return

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(this.fxDpr, 0, 0, this.fxDpr, 0, 0)
    ctx.globalCompositeOperation = 'lighter'

    const t = this.transitionMs
    const p = clamp01(this.transitionProgress)

    if (p > 0.001 && p < 0.999) {
      const R = Math.max(0.1, hole.coverPx * p)
      const ringAlpha = Math.pow(Math.sin(Math.min(1, p) * Math.PI), 0.7)
      const strokes: ReadonlyArray<readonly [number, number, string]> = [
        [16, 0.1, '255, 150, 86'],
        [6, 0.24, '255, 160, 92'],
        [2, 0.62, '255, 190, 128'],
      ]
      for (const [width, alpha, rgb] of strokes) {
        ctx.beginPath()
        ctx.arc(hole.cx, hole.cy, R, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * ringAlpha).toFixed(3)})`
        ctx.lineWidth = width
        ctx.stroke()
      }
      ctx.beginPath()
      ctx.arc(hole.cx, hole.cy, Math.max(0.1, R - 7), 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255, 236, 200, ${(0.35 * ringAlpha).toFixed(3)})`
      ctx.lineWidth = 1.2
      ctx.stroke()
    }

    const burstFade = Math.max(0, 1 - t / 620)
    if (burstFade > 0) {
      const compact = Math.min(1, window.innerWidth / 500)
      const sunRadiusPx = K3_FULL.sun.r * hole.pxPerUnit
      for (let i = 0; i < 22; i += 1) {
        const rnd = mulberry32(0xb00 + i * 131)
        const angle = rnd() * Math.PI * 2
        const speed = (150 + rnd() * 480) * (0.6 + 0.4 * compact)
        const ease = 1 - Math.pow(1 - clamp01(t / 700), 2.2)
        const dist = sunRadiusPx * 0.75 + speed * ease
        const x = hole.cx + Math.cos(angle) * dist
        const y = hole.cy + Math.sin(angle) * dist * 0.92 - 26 * ease
        const alpha = Math.pow(burstFade, 1.6) * (0.4 + 0.45 * rnd())
        const size = (8 + rnd() * 16) * (0.8 + 0.4 * compact)
        this.glow(ctx, rnd() < 0.55 ? 'saffron' : 'flame', x, y, size, alpha)
        if (rnd() < 0.6) this.glow(ctx, 'saffron', x, y, size * 0.28, alpha * 0.9)
      }
      this.glow(
        ctx,
        'saffron',
        hole.cx,
        hole.cy,
        Math.min(this.fxW, this.fxH) * 0.95,
        0.28 * Math.max(0, 1 - t / 360),
      )
    }

    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
  }

  // ── Inspector + stats ────────────────────────────────────────────────────
  private emitStats() {
    this.o.onStats?.(this.stats())
  }

  stats(): SignatureStats {
    const frameMs = this.avgDt || 0
    let phase: SignatureStats['phase'] = scenePhaseAt(Math.min(this.elapsed, SETTLE_MS))
    if (this.completed) phase = 'revealed'
    else if (this.leaving) phase = 'transition'
    else if (this.waiting) phase = 'waiting'
    return {
      timeMs: Math.min(this.elapsed, SETTLE_MS),
      phase,
      fps: frameMs > 0 ? Math.round(1000 / frameMs) : 0,
      frameMs,
      paused: this.paused,
      ready: this.ready,
      waiting: this.waiting,
      leaving: this.leaving,
      transitionMs: Math.min(TRANSITION_MS, this.transitionMs),
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      dpr: Number(window.devicePixelRatio.toFixed(2)),
    }
  }

  snapshot(): SignatureSnapshot {
    return {
      timeMs: Math.min(this.elapsed, SETTLE_MS),
      phase: scenePhaseAt(Math.min(this.elapsed, SETTLE_MS)),
      ready: this.ready,
      settled: this.settledReached,
      waiting: this.waiting,
      leaving: this.leaving,
      completed: this.completed,
      transitionProgress: this.transitionProgress,
      transitionMs: this.transitionMs,
      reduced: Boolean(this.o.reduced),
      debug: this.o.debug,
      sessionKey: INTRO_SESSION_KEY,
      beats: BEAT_MS,
      counts: {
        embers: this.el.embers.length,
        rings: K3_FULL.sun.rings.length,
      },
    }
  }

  dispose() {
    if (this.destroyed) return
    this.destroyed = true
    cancelAnimationFrame(this.raf)
    this.raf = 0
    this.stopWait()
    this.timeline.kill()
    this.exitTimeline?.kill()
    this.exitTimeline = null
    gsap.killTweensOf(this.el.seal)
    gsap.killTweensOf(this.el.wait)
    window.removeEventListener('resize', this.handleResize)
    if (this.fxContext && this.fx) {
      this.fxContext.setTransform(1, 0, 0, 1, 0, 0)
      this.fxContext.clearRect(0, 0, this.fx.width, this.fx.height)
    }
    this.o.host.classList.remove('is-transitioning', 'is-waiting')
    this.o.curtain.style.removeProperty('--reveal-x')
    this.o.curtain.style.removeProperty('--reveal-y')
    this.o.curtain.style.removeProperty('--reveal-r')
  }
}
