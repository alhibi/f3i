import gsap from 'gsap'

/**
 * A single, seekable GSAP master timeline. The scene renders it manually from
 * its own RAF loop (`timeline.time(...)`) so there is exactly one frame clock in
 * the whole intro: no competing GSAP ticker, no independent particle loop.
 *
 * Every value the visuals read lives in this plain state object. Nothing is
 * animated through React, and nothing depends on the previous frame, which is
 * what makes the development seek mode exact.
 */
export type IntroState = {
  ambient: number
  exposure: number
  bloom: number
  trail: number

  revealKlang: number
  revealKontext: number
  revealKultur: number

  igniteKlang: number
  igniteKontext: number
  igniteKultur: number

  flightKlang: number
  flightKontext: number
  flightKultur: number

  morphKlang: number
  morphKontext: number
  morphKultur: number

  convergeKlang: number
  convergeKontext: number
  convergeKultur: number

  dimKlang: number
  dimKontext: number
  dimKultur: number

  /** The Tone: the copper diamond that wakes with the rule and turns to light with the voices. */
  tonReveal: number
  tonMorph: number
  tonDim: number

  /** 0 = warm paper stage, 1 = the dark collision stage. */
  stage: number

  /** Draw-on progress of the hairline rule under the mark. */
  rule: number

  tension: number
  core: number
  flash: number
  shockAge: number
  sparkLife: number
  portal: number
  rim: number
}

/**
 * Canonical beat boundaries, in milliseconds. The timeline, the scene and the
 * debug inspector all read these values, so no second timeline can drift.
 */
export const BEAT_MS = {
  ignite: 900,
  flight: 1500,
  gather: 3360,
  impact: 3600,
  aperture: 3860,
  end: 4800,
} as const

export const INTRO_DURATION_MS = BEAT_MS.end

/** Delay of the portal tween inside the aperture beat; the rim leads it. */
export const PORTAL_DELAY_MS = 60

export const INTRO_BEATS = [
  { id: 'emerge', label: 'Emergence', time: 0 },
  { id: 'ignite', label: 'Leaps', time: BEAT_MS.ignite },
  { id: 'flight', label: 'Bird play', time: BEAT_MS.flight },
  { id: 'morph', label: 'Merge', time: BEAT_MS.gather },
  { id: 'impact', label: 'Collision', time: BEAT_MS.impact },
  { id: 'portal', label: 'Aperture', time: BEAT_MS.aperture },
  { id: 'end', label: 'Application', time: BEAT_MS.end },
] as const

/** The exact moments required for visual inspection. */
export const INSPECTION_POINTS = [
  0, 600, 900, 1150, 1480, 1800, 2400, 3000, 3340, 3440, 3560, 3600, 4300, 4800,
] as const

export function createIntroState(): IntroState {
  return {
    // The first painted frame matches the paper prelude, so the canvas can take
    // over without a brightness jump.
    ambient: 0.985,
    exposure: 1.0,
    bloom: 0.42,
    trail: 0,

    revealKlang: 0,
    revealKontext: 0,
    revealKultur: 0,

    igniteKlang: 0,
    igniteKontext: 0,
    igniteKultur: 0,

    flightKlang: 0,
    flightKontext: 0,
    flightKultur: 0,

    morphKlang: 0,
    morphKontext: 0,
    morphKultur: 0,

    convergeKlang: 0,
    convergeKontext: 0,
    convergeKultur: 0,

    dimKlang: 1,
    dimKontext: 1,
    dimKultur: 1,

    tonReveal: 0,
    tonMorph: 0,
    tonDim: 1,

    stage: 0,
    rule: 0,

    tension: 0,
    core: 0,
    flash: 0,
    shockAge: 1,
    sparkLife: 0,
    portal: 0,
    rim: 0,
  }
}

export function phaseAt(ms: number): string {
  if (ms < BEAT_MS.ignite) return 'emergence'
  if (ms < BEAT_MS.flight) return 'ignition'
  if (ms < BEAT_MS.gather) return 'flight'
  if (ms < BEAT_MS.impact) return 'transformation'
  if (ms < BEAT_MS.aperture) return 'collision'
  if (ms < INTRO_DURATION_MS) return 'aperture'
  return 'revealed'
}

export function createIntroTimeline(state: IntroState): gsap.core.Timeline {
  const master = gsap.timeline({ paused: true, defaults: { ease: 'none' } })

  // ── 0 – 900 ms · the three voices settle onto paper around the Tone ───────
  const emergence = gsap.timeline()
  emergence.to(state, { ambient: 1.0, duration: 0.5, ease: 'sine.out' }, 0)
  emergence.to(state, { bloom: 0.4, duration: 0.5, ease: 'sine.out' }, 0)
  emergence.to(state, { revealKlang: 1, duration: 0.44, ease: 'power2.out' }, 0)
  emergence.to(state, { revealKontext: 1, duration: 0.44, ease: 'power2.out' }, 0.09)
  emergence.to(state, { revealKultur: 1, duration: 0.44, ease: 'power2.out' }, 0.19)
  // The Tone wakes at the mark centre as the hairline rule starts to draw.
  emergence.to(state, { tonReveal: 1, duration: 0.44, ease: 'power2.out' }, 0.38)
  // The hairline rule draws itself under the settled mark.
  emergence.to(state, { rule: 1, duration: 0.33, ease: 'power2.out' }, 0.5)

  // ── 900 – 1500 ms · two buoyant leaps per voice ──────────────────────────
  // The state values ramp the warm rim glow; the leaps
  // themselves are analytic and live in choreography.ts.
  const ignition = gsap.timeline()
  ignition.to(state, { igniteKlang: 1, duration: 0.58, ease: 'sine.inOut' }, 0)
  ignition.to(state, { igniteKontext: 1, duration: 0.555, ease: 'sine.inOut' }, 0.04)
  ignition.to(state, { igniteKultur: 1, duration: 0.52, ease: 'sine.inOut' }, 0.08)
  ignition.to(state, { bloom: 0.34, duration: 0.28, ease: 'sine.inOut' }, 0)
  ignition.to(state, { bloom: 0.42, duration: 0.22, ease: 'sine.inOut' }, 0.36)
  ignition.to(state, { ambient: 1.012, duration: 0.26, ease: 'sine.inOut' }, 0)
  ignition.to(state, { ambient: 1.0, duration: 0.24, ease: 'sine.inOut' }, 0.36)

  // ── 1500 – 3360 ms · take-off into the shared bird-play loop ─────────────
  const flight = gsap.timeline()
  flight.to(state, { flightKlang: 1, duration: 1.86, ease: 'none' }, 0)
  flight.to(state, { flightKontext: 1, duration: 1.86, ease: 'none' }, 0)
  flight.to(state, { flightKultur: 1, duration: 1.86, ease: 'none' }, 0)
  // The rule leaves with the voices; the paper stays clean for the flight.
  flight.to(state, { rule: 0, duration: 0.26, ease: 'power2.inOut' }, 0)
  flight.to(state, { trail: 0.16, duration: 0.45, ease: 'sine.out' }, 0.15)
  flight.to(state, { ambient: 1.0, duration: 0.3, ease: 'sine.out' }, 0)

  // ── 3360 – 3600 ms · the birds dive in and become light ──────────────────
  const transformation = gsap.timeline()
  transformation.to(state, { tension: 1, duration: 0.13, ease: 'power2.in' }, 0.01)
  // power2.in holds the trio apart, then lets all three accelerate into the
  // centre together with zero initial speed, matching the hovering flight end.
  transformation.to(state, { convergeKlang: 1, duration: 0.22, ease: 'power2.in' }, 0.02)
  transformation.to(state, { convergeKontext: 1, duration: 0.22, ease: 'power2.in' }, 0.02)
  transformation.to(state, { convergeKultur: 1, duration: 0.22, ease: 'power2.in' }, 0.02)
  // A crisp crossfade to the dark stage while the voices are already moving.
  transformation.to(state, { stage: 1, duration: 0.105, ease: 'power2.inOut' }, 0.055)
  transformation.to(state, { trail: 0.54, duration: 0.105, ease: 'sine.in' }, 0.02)
  transformation.to(state, { trail: 0.22, duration: 0.085, ease: 'power2.in' }, 0.155)
  transformation.to(state, { bloom: 0.6, duration: 0.155, ease: 'sine.in' }, 0)
  transformation.to(state, { bloom: 0.82, duration: 0.085, ease: 'power2.in' }, 0.155)
  transformation.to(state, { exposure: 1.02, duration: 0.16, ease: 'sine.in' }, 0.03)
  transformation.to(state, { ambient: 1.22, duration: 0.12, ease: 'sine.in' }, 0.12)
  // Only the last ~80 ms turn the voices into light. Morph and dim finish
  // together at the impact instant, so no dark shard survives the collision.
  transformation.to(state, { morphKlang: 1, duration: 0.08, ease: 'power2.in' }, 0.16)
  transformation.to(state, { morphKontext: 1, duration: 0.079, ease: 'power2.in' }, 0.161)
  transformation.to(state, { morphKultur: 1, duration: 0.078, ease: 'power2.in' }, 0.162)
  transformation.to(state, { dimKlang: 0, duration: 0.07, ease: 'power2.in' }, 0.17)
  transformation.to(state, { dimKontext: 0, duration: 0.069, ease: 'power2.in' }, 0.171)
  transformation.to(state, { dimKultur: 0, duration: 0.068, ease: 'power2.in' }, 0.172)
  transformation.to(state, { tonMorph: 1, duration: 0.08, ease: 'power2.in' }, 0.16)
  transformation.to(state, { tonDim: 0, duration: 0.07, ease: 'power2.in' }, 0.17)

  // ── 3600 – 3860 ms · collision ───────────────────────────────────────────
  const impact = gsap.timeline()
  impact.set(state, { stage: 1 }, 0)
  impact.fromTo(state, { core: 0 }, { core: 1, duration: 0.07, ease: 'expo.out' }, 0)
  impact.to(state, { core: 0.3, duration: 0.2, ease: 'power3.out' }, 0.07)
  impact.to(state, { core: 0.1, duration: 0.22, ease: 'power2.inOut' }, 0.27)
  impact.to(state, { core: 0, duration: 0.18, ease: 'power2.in' }, 0.49)

  impact.fromTo(state, { flash: 0 }, { flash: 0.85, duration: 0.045, ease: 'expo.out' }, 0)
  impact.to(state, { flash: 0, duration: 0.3, ease: 'power2.out' }, 0.045)

  impact.fromTo(
    state,
    { shockAge: 0 },
    { shockAge: 1, duration: 0.62, ease: 'none', immediateRender: false },
    0,
  )
  impact.to(state, { sparkLife: 1.14, duration: 0.85, ease: 'none' }, 0)

  impact.to(state, { exposure: 1.08, duration: 0.05, ease: 'expo.out' }, 0)
  impact.to(state, { exposure: 1.04, duration: 0.35, ease: 'power2.out' }, 0.05)
  impact.to(state, { ambient: 1.34, duration: 0.06, ease: 'expo.out' }, 0)
  impact.to(state, { ambient: 0.94, duration: 0.46, ease: 'power2.out' }, 0.06)
  impact.to(state, { bloom: 1.05, duration: 0.07, ease: 'expo.out' }, 0)
  impact.to(state, { bloom: 0.9, duration: 0.34, ease: 'power2.out' }, 0.07)
  impact.to(state, { trail: 0, duration: 0.26, ease: 'power2.out' }, 0)

  // ── 3860 – 4800 ms · the application is born through the aperture ────────
  const aperture = gsap.timeline()
  aperture.to(state, { portal: 1, duration: 0.78, ease: 'power1.inOut' }, PORTAL_DELAY_MS / 1000)
  aperture.fromTo(state, { rim: 0 }, { rim: 1, duration: 0.14, ease: 'power2.out' }, 0.02)
  aperture.to(state, { rim: 0, duration: 0.44, ease: 'power2.in' }, 0.48)
  aperture.to(state, { bloom: 0.56, duration: 0.36, ease: 'sine.out' }, 0.42)
  aperture.to(state, { exposure: 1.0, duration: 0.36, ease: 'sine.out' }, 0.46)
  aperture.to(state, { ambient: 0.72, duration: 0.4, ease: 'sine.out' }, 0.36)

  master.add(emergence, 0)
  master.add(ignition, BEAT_MS.ignite / 1000)
  master.add(flight, BEAT_MS.flight / 1000)
  master.add(transformation, BEAT_MS.gather / 1000)
  master.add(impact, BEAT_MS.impact / 1000)
  master.add(aperture, BEAT_MS.aperture / 1000)

  master.addLabel('emerge', 0)
  master.addLabel('ignite', BEAT_MS.ignite / 1000)
  master.addLabel('flight', BEAT_MS.flight / 1000)
  master.addLabel('transform', BEAT_MS.gather / 1000)
  master.addLabel('impact', BEAT_MS.impact / 1000)
  master.addLabel('aperture', BEAT_MS.aperture / 1000)
  master.addLabel('end', BEAT_MS.end / 1000)

  master.time(0)
  return master
}
