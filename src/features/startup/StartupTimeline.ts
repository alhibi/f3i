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
  softFocus: number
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

  tension: number
  core: number
  flash: number
  shockAge: number
  sparkLife: number
  portal: number
  rim: number
  cameraKick: number
}

export const INTRO_DURATION_MS = 5400

export const INTRO_BEATS = [
  { id: 'emerge', label: 'Emergence', time: 0 },
  { id: 'ignite', label: 'Ignition', time: 1500 },
  { id: 'flight', label: 'Flight', time: 2100 },
  { id: 'morph', label: 'Transformation', time: 3500 },
  { id: 'impact', label: 'Collision', time: 3900 },
  { id: 'portal', label: 'Aperture', time: 4200 },
  { id: 'end', label: 'Application', time: INTRO_DURATION_MS },
] as const

/** The exact moments required for visual inspection. */
export const INSPECTION_POINTS = [
  0, 500, 1000, 1490, 1600, 2200, 2800, 3400, 3700, 4000, 4200, 4700, 5200, 5400,
] as const

export function createIntroState(): IntroState {
  return {
    // The first painted frame is already paper, never a black canvas.
    ambient: 0.94,
    exposure: 1.0,
    bloom: 0.45,
    softFocus: 0,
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
  if (ms < 1500) return 'emergence'
  if (ms < 2100) return 'ignition'
  if (ms < 3500) return 'flight'
  if (ms < 3900) return 'transformation'
  if (ms < 4200) return 'collision'
  if (ms < INTRO_DURATION_MS) return 'aperture'
  return 'revealed'
}

export function createIntroTimeline(state: IntroState): gsap.core.Timeline {
  const master = gsap.timeline({ paused: true, defaults: { ease: 'none' } })

  // ── 0 – 1500 ms · the letters pop onto a sheet of paper ──────────────────
  const emergence = gsap.timeline()
  emergence.to(state, { ambient: 1.0, duration: 1.35, ease: 'sine.out' }, 0)
  emergence.to(state, { exposure: 1.0, duration: 1.4, ease: 'sine.out' }, 0)
  emergence.to(state, { bloom: 0.45, duration: 1.2, ease: 'sine.out' }, 0)

  emergence.to(state, { revealF: 1, duration: 0.7, ease: 'power2.out' }, 0.08)
  emergence.to(state, { reveal3: 1, duration: 0.7, ease: 'power2.out' }, 0.22)
  emergence.to(state, { revealI: 1, duration: 0.7, ease: 'power2.out' }, 0.36)

  // ── 1500 – 2100 ms · ignition: a happy bounce in place ───────────────────
  const ignition = gsap.timeline()
  ignition.to(state, { igniteF: 1, duration: 0.34, ease: 'power2.in' }, 0)
  ignition.to(state, { ignite3: 1, duration: 0.32, ease: 'power2.in' }, 0.05)
  ignition.to(state, { igniteI: 1, duration: 0.3, ease: 'power2.in' }, 0.1)
  ignition.to(state, { ambient: 1.12, duration: 0.4, ease: 'sine.inOut' }, 0)
  ignition.to(state, { exposure: 1.05, duration: 0.38, ease: 'sine.inOut' }, 0)
  ignition.to(state, { bloom: 0.38, duration: 0.42, ease: 'sine.inOut' }, 0)
  ignition.to(state, { ambient: 1.02, duration: 0.3, ease: 'sine.inOut' }, 0.45)

  // ── 2100 – 3500 ms · hopscotch ───────────────────────────────────────────
  const flight = gsap.timeline()
  flight.to(state, { flightF: 1, duration: 1.4, ease: 'none' }, 0)
  flight.to(state, { flight3: 1, duration: 1.32, ease: 'none' }, 0.08)
  flight.to(state, { flightI: 1, duration: 1.24, ease: 'none' }, 0.16)
  flight.to(state, { trail: 0.42, duration: 0.36, ease: 'power2.out' }, 0)
  flight.to(state, { bloom: 0.45, duration: 0.4, ease: 'sine.out' }, 0)
  flight.to(state, { exposure: 1.04, duration: 0.42, ease: 'sine.out' }, 0)
  flight.to(state, { ambient: 1.04, duration: 0.4, ease: 'sine.out' }, 0)

  // ── 3500 – 3900 ms · geometry becomes energy ─────────────────────────────
  const transformation = gsap.timeline()
  // The letters stay whole while they gather: a run-up, not a shatter. Only
  // the last 100 ms turn them into energy, immediately before the collision.
  transformation.to(state, { morph3: 1, duration: 0.1, ease: 'power2.in' }, 0.3)
  transformation.to(state, { morphF: 1, duration: 0.1, ease: 'power2.in' }, 0.31)
  transformation.to(state, { morphI: 1, duration: 0.09, ease: 'power2.in' }, 0.32)
  transformation.to(state, { convergeF: 1, duration: 0.32, ease: 'power2.in' }, 0.03)
  transformation.to(state, { converge3: 1, duration: 0.32, ease: 'power2.in' }, 0.03)
  transformation.to(state, { convergeI: 1, duration: 0.32, ease: 'power2.in' }, 0.03)
  transformation.to(state, { trail: 0.85, duration: 0.16, ease: 'sine.out' }, 0)
  transformation.to(state, { trail: 0, duration: 0.16, ease: 'power2.in' }, 0.32)
  transformation.to(state, { bloom: 0.6, duration: 0.26, ease: 'sine.in' }, 0)
  transformation.to(state, { bloom: 1.05, duration: 0.14, ease: 'power2.in' }, 0.3)
  // The paper world has done its job; it dims to ink while the letters gather,
  // so the collision lands in the dark world it was written for.
  transformation.to(state, { exposure: 0.98, duration: 0.14, ease: 'sine.in' }, 0)
  transformation.to(state, { ambient: 1.3, duration: 0.14, ease: 'sine.in' }, 0)
  // A quick dim, not a slow dissolve through brown: the paper world is switched
  // off and the stage lights come up in about a tenth of a second.
  transformation.to(state, { stage: 1, duration: 0.12, ease: 'power2.in' }, 0)
  transformation.to(state, { tension: 1, duration: 0.18, ease: 'power3.in' }, 0.15)
  transformation.to(state, { dimF: 0, duration: 0.07, ease: 'power2.in' }, 0.31)
  transformation.to(state, { dim3: 0, duration: 0.07, ease: 'power2.in' }, 0.32)
  transformation.to(state, { dimI: 0, duration: 0.07, ease: 'power2.in' }, 0.32)

  // ── 3900 – 4200 ms · collision ───────────────────────────────────────────
  const impact = gsap.timeline()
  impact.set(state, { stage: 1 }, 0)
  impact.fromTo(state, { core: 0 }, { core: 1, duration: 0.075, ease: 'expo.out' }, 0)
  impact.to(state, { core: 0.34, duration: 0.24, ease: 'power3.out' }, 0.075)
  impact.to(state, { core: 0.1, duration: 0.2, ease: 'power2.inOut' }, 0.32)
  impact.to(state, { core: 0, duration: 0.16, ease: 'power2.in' }, 0.56)

  impact.fromTo(state, { flash: 0 }, { flash: 1, duration: 0.05, ease: 'expo.out' }, 0)
  impact.to(state, { flash: 0, duration: 0.38, ease: 'power2.out' }, 0.05)

  impact.fromTo(
    state,
    { shockAge: 0 },
    { shockAge: 1, duration: 0.72, ease: 'none', immediateRender: false },
    0,
  )
  impact.to(state, { sparkLife: 1.16, duration: 0.9, ease: 'none' }, 0)

  impact.fromTo(state, { cameraKick: 0 }, { cameraKick: 1, duration: 0.055, ease: 'expo.out' }, 0)
  impact.to(state, { cameraKick: 0, duration: 0.32, ease: 'power2.out' }, 0.055)

  impact.to(state, { exposure: 1.26, duration: 0.06, ease: 'expo.out' }, 0)
  impact.to(state, { exposure: 1.08, duration: 0.4, ease: 'power2.out' }, 0.06)
  impact.to(state, { ambient: 1.62, duration: 0.07, ease: 'expo.out' }, 0)
  impact.to(state, { ambient: 0.95, duration: 0.55, ease: 'power2.out' }, 0.07)
  impact.to(state, { bloom: 1.7, duration: 0.08, ease: 'expo.out' }, 0)
  impact.to(state, { bloom: 1.18, duration: 0.45, ease: 'power2.out' }, 0.08)
  impact.to(state, { trail: 0, duration: 0.3, ease: 'power2.out' }, 0)

  // ── 4200 – 5400 ms · the application is born through the aperture ────────
  const aperture = gsap.timeline()
  aperture.to(state, { portal: 1, duration: 0.9, ease: 'power2.inOut' }, 0.08)
  aperture.fromTo(state, { rim: 0 }, { rim: 1, duration: 0.18, ease: 'power2.out' }, 0.06)
  aperture.to(state, { rim: 0, duration: 0.46, ease: 'power2.in' }, 0.72)
  aperture.to(state, { bloom: 0.55, duration: 0.5, ease: 'sine.out' }, 0.68)
  aperture.to(state, { exposure: 1.0, duration: 0.5, ease: 'sine.out' }, 0.8)
  aperture.to(state, { ambient: 0.7, duration: 0.55, ease: 'sine.out' }, 0.7)

  master.add(emergence, 0)
  master.add(ignition, 1.5)
  master.add(flight, 2.1)
  master.add(transformation, 3.5)
  master.add(impact, 3.9)
  master.add(aperture, 4.2)

  master.addLabel('emerge', 0)
  master.addLabel('ignite', 1.5)
  master.addLabel('flight', 2.1)
  master.addLabel('transform', 3.5)
  master.addLabel('impact', 3.9)
  master.addLabel('aperture', 4.2)
  master.addLabel('end', INTRO_DURATION_MS / 1000)

  master.time(0)
  return master
}
