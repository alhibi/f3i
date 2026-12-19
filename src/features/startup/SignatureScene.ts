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
  appFrame: HTMLElement | null
  debug: boolean
  /** Static composed card under prefers-reduced-motion (no scene motion). */
  reduced?: boolean
  initialTimeMs?: number
  onComplete: () => void
  onSettled?: () => void
  onWaitingChange?: (waiting: boolean) => void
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
 * The complete K3 entrance scene — pure SVG + GSAP, one RAF clock.
 *
 * The scene never touches React state per frame. It paints the signature from
 * the single seekable timeline, holds an elegant progress thread if the home
 * screen is still loading after the lockup has settled, and then runs the
 * handoff: the oxblood sun opens the live page, and the same sun condenses into
 * the compact emblem that flies to its final place in the masthead.
 */
export class SignatureScene {
  private readonly o: SignatureSceneOptions
  private readonly timeline: gsap.core.Timeline
  private exitTimeline: gsap.core.Timeline | null = null
  private idleTween: gsap.core.Tween | null = null
  private waitTween: gsap.core.Tween | null = null

  private elapsed = 0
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
  private lastPhase = ''

  private raf = 0
  private lastTs = 0
  private avgDt = 0
  private lastStatsAt = 0

  private readonly el: {
    sun: SVGElement
    sunRings: SVGElement
    seed: SVGElement
    seedRing: SVGElement
    marks: SVGElement
    ruleTop: SVGPathElement
    ruleBottom: SVGPathElement
    diamondTop: SVGPathElement
    diamondBottom: SVGPathElement
    crosshair: SVGElement
    crossH: SVGPathElement
    crossV: SVGPathElement
    three: SVGElement
    threeWipe: SVGRectElement
    head: SVGElement
    headWipe: SVGRectElement
    eye: SVGElement
    kStemWipe: SVGRectElement
    kArmWipe: SVGRectElement
    kLegWipe: SVGRectElement
    kFork: SVGPathElement
    kGrain: SVGElement
    flames: SVGElement
    flameBack: SVGElement
    flameBackCurl: SVGElement
    flameTall: SVGElement
    flameFront: SVGElement
    flameFrontCurl: SVGElement
    embers: SVGElement[]
    beast: SVGElement
    beastMask: SVGPathElement
    wait: SVGElement
    waitSpark: SVGRectElement
    revealHole: SVGCircleElement
    rim: SVGElement
    rimMain: SVGCircleElement
    rimInner: SVGCircleElement
    typeTop: HTMLElement
    tagline: HTMLElement
    taglineLine: HTMLElement
    seal: HTMLElement
  }

  constructor(options: SignatureSceneOptions) {
    this.o = options
    this.el = {
      sun: this.q('sun'),
      sunRings: this.q('sun-rings'),
      seed: this.q('seed'),
      seedRing: this.q('seed-ring'),
      marks: this.q('marks'),
      ruleTop: this.q('rule-top'),
      ruleBottom: this.q('rule-bottom'),
      diamondTop: this.q('diamond-top'),
      diamondBottom: this.q('diamond-bottom'),
      crosshair: this.q('crosshair'),
      crossH: this.q('cross-h'),
      crossV: this.q('cross-v'),
      three: this.q('three'),
      threeWipe: this.q('three-wipe'),
      head: this.q('head'),
      headWipe: this.q('head-wipe'),
      eye: this.q('eye'),
      kStemWipe: this.q('k-stem-wipe'),
      kArmWipe: this.q('k-arm-wipe'),
      kLegWipe: this.q('k-leg-wipe'),
      kFork: this.q('k-fork'),
      kGrain: this.q('k-grain'),
      flames: this.q('flames'),
      flameBack: this.q('flame-back'),
      flameBackCurl: this.q('flame-back-curl'),
      flameTall: this.q('flame-tall'),
      flameFront: this.q('flame-front'),
      flameFrontCurl: this.q('flame-front-curl'),
      embers: Array.from(options.host.querySelectorAll<SVGElement>('[data-fx="ember"]')),
      beast: this.q('beast'),
      beastMask: this.q('beast-mask'),
      wait: this.q('wait'),
      waitSpark: this.q('wait-spark'),
      revealHole: this.q('reveal-hole'),
      rim: this.q('rim'),
      rimMain: this.q('rim-main'),
      rimInner: this.q('rim-inner'),
      typeTop: this.h('type-top'),
      tagline: this.h('tagline'),
      taglineLine: this.h('tagline-line'),
      seal: this.h('seal'),
    }

    this.timeline = this.buildTimeline()
    this.resetForStart()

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

  // ── Initial state + scene timeline ───────────────────────────────────────
  private resetForStart() {
    const e = this.el
    const origin = `${VB.sunX} ${VB.sunY}`
    gsap.set(e.sun, { svgOrigin: origin, scale: 0.04, rotation: -24, opacity: 0 })
    gsap.set(e.sunRings, { svgOrigin: origin, rotation: 18 })
    gsap.set(e.seed, { svgOrigin: origin, scale: 1, opacity: 1 })
    gsap.set(e.seedRing, { svgOrigin: origin, rotation: -30, opacity: 1 })
    gsap.set(e.marks, { opacity: 0 })
    gsap.set(e.ruleTop, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.ruleBottom, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.diamondTop, { svgOrigin: '54 94', scale: 0 })
    gsap.set(e.diamondBottom, { svgOrigin: '946 558', scale: 0 })
    gsap.set(e.crosshair, { svgOrigin: '76 566', rotation: -70 })
    gsap.set(e.crossH, { attr: { 'stroke-dashoffset': 1 } })
    gsap.set(e.crossV, { attr: { 'stroke-dashoffset': 1 } })

    gsap.set(e.three, { svgOrigin: '690 318', scale: 0.975, y: -10 })
    gsap.set(e.threeWipe, { attr: { y: 64, height: 0 } })

    gsap.set(e.headWipe, { attr: { width: 0 } })
    gsap.set(e.head, { x: -12 })
    gsap.set(e.eye, { svgOrigin: '108 370', scale: 0, scaleY: 1 })

    gsap.set(e.kStemWipe, { attr: { y: 504, height: 0 } })
    gsap.set(e.kArmWipe, { attr: { width: 0 } })
    gsap.set(e.kLegWipe, { attr: { width: 0 } })
    gsap.set(e.kFork, { opacity: 0 })
    gsap.set(e.kGrain, { opacity: 0 })

    gsap.set(e.flames, { svgOrigin: '852 270', scale: 0.06, rotation: -8, opacity: 0 })
    gsap.set([e.flameBack, e.flameTall, e.flameFront, e.flameFrontCurl, e.flameBackCurl], {
      svgOrigin: '852 270',
      scaleY: 0.42,
      rotation: 0,
    })
    const emberData = K3_FULL.flames.embers
    e.embers.forEach((ember, index) => {
      const data = emberData[index]
      gsap.set(ember, {
        svgOrigin: `${data.x} ${data.y}`,
        scale: 0,
        opacity: 0,
        x: 0,
        y: 0,
      })
    })
    gsap.set(e.beast, { x: 0 })
    gsap.set(e.beastMask, { attr: { 'stroke-dashoffset': 1000 } })

    gsap.set(e.wait, { opacity: 0 })
    gsap.set(e.waitSpark, { x: 0 })
    gsap.set(e.revealHole, { attr: { r: 0 } })
    gsap.set(e.rim, { opacity: 0 })
    gsap.set([e.rimMain, e.rimInner], { attr: { r: 0 } })

    gsap.set(e.typeTop, { opacity: 0, y: -6 })
    gsap.set(e.tagline, { opacity: 0, y: 10 })
    gsap.set(e.taglineLine, { scaleX: 0, transformOrigin: '50% 50%' })
    gsap.set(e.seal, { opacity: 0, display: 'none' })
  }

  private buildTimeline(): gsap.core.Timeline {
    const e = this.el
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })

    // ── Seed · 0–360 ms ────────────────────────────────────────────────────
    tl.fromTo(
      e.seed,
      { scale: 0.45, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.26, ease: 'back.out(1.7)' },
      0,
    )
    tl.to(e.seedRing, { rotation: 42, duration: 0.46, ease: 'power2.out' }, 0)
    tl.to(e.seed, { scale: 1.16, duration: 0.2, ease: 'sine.inOut' }, 0.2)
    tl.to(e.seed, { opacity: 0, scale: 0.72, duration: 0.16, ease: 'power1.in' }, 0.24)

    // ── Sun · 120–780 ms ───────────────────────────────────────────────────
    tl.to(e.sun, { opacity: 1, duration: 0.12, ease: 'power1.out' }, BEAT_MS.sun / 1000)
    tl.to(
      e.sun,
      { scale: 1.035, rotation: 0, duration: 0.6, ease: 'power3.out' },
      BEAT_MS.sun / 1000,
    )
    tl.to(e.sun, { scale: 1, duration: 0.22, ease: 'power2.inOut' }, 0.72)
    tl.to(e.sunRings, { rotation: 0, duration: 0.86, ease: 'power2.out' }, BEAT_MS.sun / 1000)

    // ── Flame 3 · 360–1040 ms ──────────────────────────────────────────────
    tl.to(
      e.threeWipe,
      { attr: { height: 500 }, duration: 0.58, ease: 'power2.inOut' },
      BEAT_MS.three / 1000 + 0.02,
    )
    tl.to(
      e.three,
      { y: 0, scale: 1.02, duration: 0.48, ease: 'power2.out' },
      BEAT_MS.three / 1000 + 0.02,
    )
    tl.to(e.three, { scale: 1, duration: 0.18, ease: 'power2.inOut' }, 0.86)

    // ── Letter K · 780–1320 ms ─────────────────────────────────────────────
    tl.to(
      e.kStemWipe,
      { attr: { y: 104, height: 400 }, duration: 0.36, ease: 'power3.out' },
      BEAT_MS.k / 1000,
    )
    tl.to(e.kArmWipe, { attr: { width: 286 }, duration: 0.3, ease: 'power3.out' }, 0.96)
    tl.to(e.kLegWipe, { attr: { width: 256 }, duration: 0.28, ease: 'power3.out' }, 1.04)
    tl.to(e.kGrain, { opacity: 0.18, duration: 0.24, ease: 'power1.out' }, 1.2)
    tl.to(e.kFork, { opacity: 0.85, duration: 0.2, ease: 'power1.out' }, 1.24)

    // ── Glutläufer + head · 980–1840 ms ────────────────────────────────────
    tl.to(e.headWipe, { attr: { width: 252 }, duration: 0.32, ease: 'power2.out' }, 0.96)
    tl.to(e.head, { x: 0, duration: 0.36, ease: 'power3.out' }, 0.96)
    tl.fromTo(
      e.eye,
      { scale: 0 },
      { scale: 1.18, duration: 0.16, ease: 'back.out(2.2)' },
      1.2,
    )
    tl.to(e.eye, { scale: 1, duration: 0.12, ease: 'power2.out' }, 1.35)
    tl.fromTo(
      e.beastMask,
      { attr: { 'stroke-dashoffset': 1000 } },
      { attr: { 'stroke-dashoffset': 0 }, duration: 0.56, ease: 'power1.inOut' },
      1.28,
    )

    // ── Three flame tails · 1080–1840 ms ───────────────────────────────────
    tl.to(e.flames, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 1.08)
    tl.to(
      e.flames,
      { scale: 1.045, rotation: 0, duration: 0.52, ease: 'power3.out' },
      1.08,
    )
    tl.to(e.flames, { scale: 1, duration: 0.2, ease: 'power2.inOut' }, 1.6)
    tl.to(
      [e.flameBack, e.flameTall, e.flameFront, e.flameFrontCurl, e.flameBackCurl],
      { scaleY: 1, duration: 0.46, ease: 'power2.out', stagger: 0.055 },
      1.12,
    )
    e.embers.forEach((ember, index) => {
      const at = 1.58 + index * 0.05
      tl.fromTo(
        ember,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(2.2)' },
        at,
      )
      // A small lift on top of the scale pop keeps the embers alight.
      tl.to(ember, { y: -4, duration: 0.4, ease: 'sine.out' }, at + 0.18)
    })

    // ── Flame life: staggered waves that settle before the signature holds ─
    tl.to(e.flameBack, { rotation: -3.6, scaleY: 1.04, duration: 0.22, ease: 'sine.inOut' }, 1.78)
    tl.to(e.flameBack, { rotation: 2.8, scaleY: 0.97, duration: 0.22, ease: 'sine.inOut' }, 2.0)
    tl.to(e.flameBack, { rotation: -1.1, scaleY: 1.015, duration: 0.18, ease: 'sine.inOut' }, 2.22)
    tl.to(e.flameBack, { rotation: 0, scaleY: 1, duration: 0.16, ease: 'sine.inOut' }, 2.4)

    tl.to(e.flameTall, { rotation: 4.2, scaleY: 1.07, duration: 0.24, ease: 'sine.inOut' }, 1.84)
    tl.to(e.flameTall, { rotation: -2.8, scaleY: 0.965, duration: 0.22, ease: 'sine.inOut' }, 2.08)
    tl.to(e.flameTall, { rotation: 1.3, scaleY: 1.02, duration: 0.16, ease: 'sine.inOut' }, 2.3)
    tl.to(e.flameTall, { rotation: 0, scaleY: 1, duration: 0.1, ease: 'sine.inOut' }, 2.46)

    tl.to(e.flameFront, { rotation: -3.8, scaleY: 1.05, duration: 0.22, ease: 'sine.inOut' }, 1.9)
    tl.to(e.flameFront, { rotation: 2.6, scaleY: 0.97, duration: 0.22, ease: 'sine.inOut' }, 2.12)
    tl.to(e.flameFront, { rotation: -1, scaleY: 1.01, duration: 0.14, ease: 'sine.inOut' }, 2.34)
    tl.to(e.flameFront, { rotation: 0, scaleY: 1, duration: 0.08, ease: 'sine.inOut' }, 2.48)

    tl.to(e.flameFrontCurl, { rotation: 7, duration: 0.24, ease: 'sine.inOut' }, 1.86)
    tl.to(e.flameFrontCurl, { rotation: -5, duration: 0.24, ease: 'sine.inOut' }, 2.1)
    tl.to(e.flameFrontCurl, { rotation: 2, duration: 0.16, ease: 'sine.inOut' }, 2.34)
    tl.to(e.flameFrontCurl, { rotation: 0, duration: 0.08, ease: 'sine.inOut' }, 2.48)

    tl.to(e.flameBackCurl, { rotation: -7, duration: 0.24, ease: 'sine.inOut' }, 1.8)
    tl.to(e.flameBackCurl, { rotation: 5.5, duration: 0.24, ease: 'sine.inOut' }, 2.04)
    tl.to(e.flameBackCurl, { rotation: -2, duration: 0.16, ease: 'sine.inOut' }, 2.28)
    tl.to(e.flameBackCurl, { rotation: 0, duration: 0.14, ease: 'sine.inOut' }, 2.42)

    tl.to(e.flames, { scale: 1.025, duration: 0.24, ease: 'sine.inOut' }, 1.78)
    tl.to(e.flames, { scale: 0.992, duration: 0.24, ease: 'sine.inOut' }, 2.02)
    tl.to(e.flames, { scale: 1.008, duration: 0.14, ease: 'sine.inOut' }, 2.26)
    tl.to(e.flames, { scale: 1, duration: 0.16, ease: 'sine.inOut' }, 2.4)

    // The marten surges a few pixels along its own path, then rests.
    tl.to(e.beast, { x: 4.5, duration: 0.24, ease: 'sine.out' }, 1.66)
    tl.to(e.beast, { x: 0, duration: 0.24, ease: 'sine.inOut' }, 1.9)
    tl.to(e.beast, { x: -1.6, duration: 0.18, ease: 'sine.inOut' }, 2.06)
    tl.to(e.beast, { x: 0, duration: 0.22, ease: 'sine.inOut' }, 2.24)
    // One quick, quiet blink.
    tl.to(e.eye, { scaleY: 0.14, duration: 0.06, ease: 'power1.in' }, 2.08)
    tl.to(e.eye, { scaleY: 1, duration: 0.09, ease: 'power1.out' }, 2.15)

    // ── Print marks + type · 1840–2440 ms ──────────────────────────────────
    tl.to(e.marks, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 1.84)
    tl.to(e.ruleTop, { attr: { 'stroke-dashoffset': 0 }, duration: 0.36, ease: 'power2.out' }, 1.86)
    tl.to(e.ruleBottom, { attr: { 'stroke-dashoffset': 0 }, duration: 0.36, ease: 'power2.out' }, 1.92)
    tl.fromTo(
      e.diamondTop,
      { scale: 0 },
      { scale: 1, duration: 0.26, ease: 'back.out(2.4)' },
      1.98,
    )
    tl.fromTo(
      e.diamondBottom,
      { scale: 0 },
      { scale: 1, duration: 0.26, ease: 'back.out(2.4)' },
      2.02,
    )
    tl.to(e.crosshair, { rotation: 0, duration: 0.42, ease: 'power3.out' }, 2.0)
    tl.to(e.crossH, { attr: { 'stroke-dashoffset': 0 }, duration: 0.3, ease: 'power2.out' }, 2.04)
    tl.to(e.crossV, { attr: { 'stroke-dashoffset': 0 }, duration: 0.3, ease: 'power2.out' }, 2.04)

    tl.to(e.typeTop, { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' }, 1.96)
    tl.to(e.taglineLine, { scaleX: 1, duration: 0.42, ease: 'power3.inOut' }, 2.0)
    tl.to(e.tagline, { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }, 2.08)

    // Exact timeline length: the last wave lands on 2560 ms.
    tl.to({}, { duration: 0.02 }, 2.54)
    return tl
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
      if (this.skipping) {
        const remaining = SETTLE_MS - this.elapsed
        const step = Math.max(dt * 6, (remaining / SKIP_CATCHUP_MS) * dt)
        this.elapsed = Math.min(SETTLE_MS, this.elapsed + step)
      } else {
        this.elapsed = Math.min(SETTLE_MS, this.elapsed + dt)
      }
      this.applyScene(this.elapsed)
      if (this.elapsed >= SETTLE_MS) this.onSceneSettled()
    } else if (this.leaving) {
      this.transitionMs += dt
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
    this.startIdle()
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

  setInitialTime(ms: number) {
    this.seek(ms)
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
    this.stopIdle()
    this.stopWait()
    this.setWaiting(false)
    this.paused = true
    this.skipping = false
    this.elapsed = clamped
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
      this.applyScene(SETTLE_MS)
      this.settledReached = true
    }
    this.paused = false
    this.skipping = false
    this.startIdle()
    this.beginExit(true)
  }

  // ── Idle life + waiting thread ───────────────────────────────────────────
  private startIdle(rotation = 1.9, scaleY = 1.03, duration = 1.8) {
    if (this.idleTween || this.destroyed) return
    // One quiet living element in the resting lockup: the tall middle tongue.
    this.idleTween = gsap.to(this.el.flameTall, {
      rotation,
      scaleY,
      svgOrigin: '870 262',
      duration,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  }

  private stopIdle() {
    if (this.idleTween) {
      this.idleTween.kill()
      this.idleTween = null
    }
    gsap.killTweensOf(this.el.flameTall)
    gsap.set(this.el.flameTall, { rotation: 0, scaleY: 1, svgOrigin: '852 270' })
  }

  private setWaiting(value: boolean) {
    if (value === this.waiting) {
      return
    }
    this.waiting = value
    this.o.host.classList.toggle('is-waiting', value)
    this.o.onWaitingChange?.(value)
    if (value) {
      this.stopIdle()
      gsap.to(this.el.wait, { opacity: 1, duration: 0.32, ease: 'power1.out' })
      this.waitTween?.kill()
      gsap.set(this.el.waitSpark, { x: 0 })
      this.waitTween = gsap.fromTo(
        this.el.waitSpark,
        { x: 0, opacity: 1 },
        { x: 212, duration: 1.25, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.18 },
      )
      // The thread lives under the mask; start a very faint breath in the
      // emblem's flame so the waiting state never looks frozen.
      this.startIdle(1.4, 1.02, 1.5)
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
    const mark = document.querySelector<SVGElement>('.screen--home .brand-mark')
    if (mark) {
      const r = mark.getBoundingClientRect()
      if (r.width > 8 && r.height > 8) {
        return { left: r.left, top: r.top, width: r.width }
      }
    }
    const viewport = this.o.appFrame?.getBoundingClientRect()
    const width = 34
    return {
      left: viewport ? viewport.right - 20 - width : window.innerWidth - 54,
      top: viewport ? viewport.top + 16 : 20,
      width,
    }
  }

  private beginExit(fromDebug = false) {
    if (this.leaving || this.destroyed) return
    const e = this.el
    const hole = this.holeGeometry()
    const target = this.measureSealTarget()
    const sunRadiusPx = Math.max(20, K3_FULL.sun.r * hole.pxPerUnit)
    const startSize = sunRadiusPx * 2
    const startScale = startSize / SEAL_SIZE
    const endScale = Math.max(0.16, target.width / SEAL_SIZE)
    const startLeft = hole.cx - startSize / 2
    const startTop = hole.cy - startSize / 2

    this.leaving = true
    this.waiting = false
    this.o.host.classList.remove('is-waiting')
    this.o.host.classList.add('is-transitioning')
    this.o.onWaitingChange?.(false)
    this.stopWait()
    this.stopIdle()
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
  }

  /** Geometry used by tests / inspector snapshots. */
  getHoleGeometry() {
    return this.holeGeometry()
  }

  // ── Inspector + stats ────────────────────────────────────────────────────
  private emitStats() {
    this.o.onStats?.(this.stats())
  }

  stats(): SignatureStats {
    const frameMs = this.avgDt || 0
    let phase: SignatureStats['phase'] = scenePhaseAt(
      Math.min(this.elapsed, SETTLE_MS),
    )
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
    this.stopIdle()
    this.stopWait()
    this.timeline.kill()
    this.exitTimeline?.kill()
    this.exitTimeline = null
    gsap.killTweensOf(this.el.seal)
    gsap.killTweensOf(this.el.wait)
    this.o.host.classList.remove('is-transitioning', 'is-waiting')
    this.o.curtain.style.removeProperty('--reveal-x')
    this.o.curtain.style.removeProperty('--reveal-y')
    this.o.curtain.style.removeProperty('--reveal-r')
  }
}
