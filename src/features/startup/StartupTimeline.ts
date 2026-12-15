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

  revealF: number
  reveal3: number
  revealI: number

  igniteF: number
  ignite3: number
  igniteI: number

  flightF: number
  flight3: number
  flightI: number

  morphF: number
  morph3: number
  morphI: number

  convergeF: number
  converge3: number
  convergeI: number

  dimF: number
  dim3: number
  dimI: number

  /** 0 = warm paper stage, 1 = the dark collision stage. */
  stage: number

  /** Draw-on progress of the hairline rule under the wordmark. */
  rule: number

  tension: number
  core: number
  flash: number
  shockAge: number
  sparkLife: number
  portal: number
  rim: number
  cameraKick: number
}

/**
 * Canonical beat boundaries, in milliseconds. The timeline, the scene and the
 * debug inspector all read these values, so no second timeline can drift.
 */
export const BEAT_MS = {
  ignite: 1150,
  flight: 1800,
  gather: 3150,
  impact: 3520,
  aperture: 3820,
  end: 4800,
} as const

export const INTRO_DURATION_MS = BEAT_MS.end

export const INTRO_BEATS = [
  { id: 'emerge', label: 'Emergence', time: 0 },
  { id: 'ignite', label: 'Ignition', time: BEAT_MS.ignite },
  { id: 'flight', label: 'Flight', time: BEAT_MS.flight },
  { id: 'morph', label: 'Transformation', time: BEAT_MS.gather },
  { id: 'impact', label: 'Collision', time: BEAT_MS.impact },
  { id: 'portal', label: 'Aperture', time: BEAT_MS.aperture },
  { id: 'end', label: 'Application', time: BEAT_MS.end },
] as const

/** The exact moments required for visual inspection. */
export const INSPECTION_POINTS = [
  0, 250, 550, 1000, 1140, 1450, 1790, 2400, 3140, 3300, 3540, 3760, 4200, 4800,
] as const

export function createIntroState(): IntroState {
  return {
    // The first painted frame matches the paper prelude, so the canvas can take
    // over without a brightness jump.
    ambient: 0.985,
    exposure: 1.0,
    bloom: 0.42,
    trail: 0,

    revealF: 0,
    reveal3: 0,
    revealI: 0,

    igniteF: 0,
    ignite3: 0,
    igniteI: 0,

    flightF: 0,
    flight3: 0,
    flightI: 0,

    morphF: 0,
    morph3: 0,
    morphI: 0,

    convergeF: 0,
    converge3: 0,
    convergeI: 0,

    dimF: 1,
    dim3: 1,
    dimI: 1,

    stage: 0,
    rule: 0,

    tension: 0,
    core: 0,
    flash: 0,
    shockAge: 1,
    sparkLife: 0,
    portal: 0,
    rim: 0,
    cameraKick: 0,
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

  // ── 0 – 1150 ms · the letters fall onto a sheet of paper ─────────────────
  const emergence = gsap.timeline()
  emergence.to(state, { ambient: 1.0, duration: 0.6, ease: 'sine.out' }, 0)
  emergence.to(state, { bloom: 0.4, duration: 0.6, ease: 'sine.out' }, 0)
  emergence.to(state, { revealF: 1, duration: 0.56, ease: 'power2.out' }, 0)
  emergence.to(state, { reveal3: 1, duration: 0.56, ease: 'power2.out' }, 0.11)
  emergence.to(state, { revealI: 1, duration: 0.56, ease: 'power2.out' }, 0.23)
  // The baseline rule draws itself under the settled wordmark.
  emergence.to(state, { rule: 1, duration: 0.48, ease: 'power2.out' }, 0.58)

  // ── 1150 – 1800 ms · ignition: a coordinated hop in place ────────────────
  const ignition = gsap.timeline()
  ignition.to(state, { igniteF: 1, duration: 0.36, ease: 'sine.inOut' }, 0)
  ignition.to(state, { ignite3: 1, duration: 0.34, ease: 'sine.inOut' }, 0.035)
  ignition.to(state, { igniteI: 1, duration: 0.32, ease: 'sine.inOut' }, 0.07)
  ignition.to(state, { bloom: 0.34, duration: 0.28, ease: 'sine.inOut' }, 0)
  ignition.to(state, { bloom: 0.42, duration: 0.24, ease: 'sine.inOut' }, 0.36)
  ignition.to(state, { ambient: 1.015, duration: 0.26, ease: 'sine.inOut' }, 0)
  ignition.to(state, { ambient: 1.0, duration: 0.26, ease: 'sine.inOut' }, 0.36)

  // ── 1800 – 3150 ms · hopscotch: all three land together at 3150 ──────────
  const flight = gsap.timeline()
  flight.to(state, { flightF: 1, duration: 1.35, ease: 'none' }, 0)
  flight.to(state, { flight3: 1, duration: 1.3, ease: 'none' }, 0.05)
  flight.to(state, { flightI: 1, duration: 1.25, ease: 'none' }, 0.1)
  flight.to(state, { trail: 0.18, duration: 0.35, ease: 'sine.out' }, 0)
  flight.to(state, { ambient: 1.0, duration: 0.3, ease: 'sine.out' }, 0)

  // ── 3150 – 3520 ms · the wordmark gathers and becomes energy ─────────────
  const transformation = gsap.timeline()
  transformation.to(state, { tension: 1, duration: 0.17, ease: 'power2.in' }, 0.03)
  // power2.in keeps the three letters apart for longer, then lets them gather
  // speed into the centre. Every letter arrives at the same instant.
  transformation.to(state, { convergeF: 1, duration: 0.32, ease: 'power2.in' }, 0.05)
  transformation.to(state, { converge3: 1, duration: 0.32, ease: 'power2.in' }, 0.05)
  transformation.to(state, { convergeI: 1, duration: 0.32, ease: 'power2.in' }, 0.05)
  // The paper is switched off while the letters leave it: a short dim, not a
  // slow dissolve through brown.
  transformation.to(state, { stage: 1, duration: 0.14, ease: 'power2.inOut' }, 0.115)
  transformation.to(state, { rule: 0, duration: 0.13, ease: 'power2.in' }, 0.02)
  transformation.to(state, { trail: 0.56, duration: 0.14, ease: 'sine.in' }, 0.03)
  transformation.to(state, { trail: 0.22, duration: 0.1, ease: 'power2.in' }, 0.26)
  transformation.to(state, { bloom: 0.6, duration: 0.22, ease: 'sine.in' }, 0.02)
  transformation.to(state, { bloom: 0.82, duration: 0.12, ease: 'power2.in' }, 0.25)
  transformation.to(state, { exposure: 1.02, duration: 0.2, ease: 'sine.in' }, 0.05)
  transformation.to(state, { ambient: 1.22, duration: 0.16, ease: 'sine.in' }, 0.18)
  // Only the last ~90 ms turn the letters into light. The three finish
  // together, with dim closing just before the morph ends, so the impact
  // instant never inherits a lone dark shard.
  transformation.to(state, { morphF: 1, duration: 0.09, ease: 'power2.in' }, 0.28)
  transformation.to(state, { morph3: 1, duration: 0.088, ease: 'power2.in' }, 0.282)
  transformation.to(state, { morphI: 1, duration: 0.086, ease: 'power2.in' }, 0.284)
  transformation.to(state, { dimF: 0, duration: 0.07, ease: 'power2.in' }, 0.295)
  transformation.to(state, { dim3: 0, duration: 0.0685, ease: 'power2.in' }, 0.2965)
  transformation.to(state, { dimI: 0, duration: 0.067, ease: 'power2.in' }, 0.298)

  // ── 3520 – 3820 ms · collision ───────────────────────────────────────────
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

  impact.fromTo(state, { cameraKick: 0 }, { cameraKick: 1, duration: 0.05, ease: 'expo.out' }, 0)
  impact.to(state, { cameraKick: 0, duration: 0.28, ease: 'power2.out' }, 0.05)

  impact.to(state, { exposure: 1.08, duration: 0.05, ease: 'expo.out' }, 0)
  impact.to(state, { exposure: 1.04, duration: 0.35, ease: 'power2.out' }, 0.05)
  impact.to(state, { ambient: 1.34, duration: 0.06, ease: 'expo.out' }, 0)
  impact.to(state, { ambient: 0.94, duration: 0.46, ease: 'power2.out' }, 0.06)
  impact.to(state, { bloom: 1.05, duration: 0.07, ease: 'expo.out' }, 0)
  impact.to(state, { bloom: 0.9, duration: 0.34, ease: 'power2.out' }, 0.07)
  impact.to(state, { trail: 0, duration: 0.26, ease: 'power2.out' }, 0)

  // ── 3820 – 4800 ms · the application is born through the aperture ────────
  const aperture = gsap.timeline()
  aperture.to(state, { portal: 1, duration: 0.78, ease: 'power1.inOut' }, 0.06)
  aperture.fromTo(state, { rim: 0 }, { rim: 1, duration: 0.14, ease: 'power2.out' }, 0.02)
  aperture.to(state, { rim: 0, duration: 0.4, ease: 'power2.in' }, 0.56)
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
