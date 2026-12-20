import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BrandMark } from './BrandMark'
import { SignatureArt } from '../features/startup/SignatureArt'
import {
  SignatureScene,
  type SignatureSnapshot,
  type SignatureStats,
} from '../features/startup/SignatureScene'
import {
  INTRO_BEATS,
  INSPECTION_POINTS,
  INTRO_DURATION_MS,
  INTRO_SESSION_KEY,
  READY_TIMEOUT_MS,
  REDUCED_HOLD_MS,
  SETTLE_MS,
  SKIP_DELAY_MS,
  TRANSITION_MS,
} from '../features/startup/StartupTimeline'

const SESSION_KEY = INTRO_SESSION_KEY
/** Persistent opt-out: "لا تعرض مجددًا" survives new sessions. */
const INTRO_OFF_KEY = 'f3i:intro:v2:off'
const PAPER = '#F3EDE2'
const SKIP_LABEL = 'تخطي المقدمة'

type StartupExperienceProps = {
  appFrameRef: React.RefObject<HTMLElement | null>
}

type DebugApi = {
  duration: number
  totalDuration: number
  seek: (ms: number) => void
  scrub: (ms: number) => void
  play: () => void
  pause: () => void
  reveal: () => void
  setReady: (ready: boolean) => void
  stats: () => SignatureStats | null
  snapshot: () => SignatureSnapshot | null
}

declare global {
  interface Window {
    __f3iIntro?: DebugApi
  }
}

let completedThisPage = false

function setThemeColor(value: string) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', value))
}

function shouldPlay() {
  if (typeof window === 'undefined') return false
  // The inline bootstrap in index.html owns the decision (classes and this
  // flag); React only re-derives it when the flag is absent.
  const bootDecision = document.documentElement.dataset.intro
  if (bootDecision === 'play') return true
  if (bootDecision === 'skip') return false
  const params = new URLSearchParams(window.location.search)
  if (params.get('introDebug') === '1') return true
  if (params.get('intro') === '0') return false
  if (params.get('intro') === '1') return true
  try {
    if (sessionStorage.getItem(SESSION_KEY) === '1') return false
    if (localStorage.getItem(INTRO_OFF_KEY) === '1') return false
  } catch {
    /* storage can be unavailable */
  }
  const hash = window.location.hash.replace(/^#/, '')
  return hash === '' || hash === '/'
}

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function readInitialTimeMs(debug: boolean) {
  if (!debug) return 0
  const params = new URLSearchParams(window.location.search)
  const requested = Number(params.get('t') ?? 0)
  if (!Number.isFinite(requested)) return 0
  return Math.min(Math.max(requested, 0), SETTLE_MS)
}

function formatTime(ms: number) {
  return (ms / 1000).toFixed(2)
}

/**
 * Resolve when the real home screen is mounted and its display fonts are
 * loaded. The entrance never waits on a fixed timer to open the app: it waits
 * for the page itself. The timeout is only a safety net so a broken lazy chunk
 * can never trap the user behind the intro.
 */
function waitForHomeReady(timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    let settled = false
    let observer: MutationObserver | null = null
    let timer = 0
    const finish = () => {
      if (settled) return
      settled = true
      observer?.disconnect()
      window.clearTimeout(timer)
      resolve()
    }
    const check = () => {
      const home = document.querySelector('.screen--home .masthead')
      const pyramid = document.querySelector('.screen--home .pyramid')
      if (home && pyramid) finish()
    }
    const root = document.getElementById('root')
    if (root) {
      observer = new MutationObserver(check)
      observer.observe(root, { childList: true, subtree: true })
    }
    timer = window.setTimeout(finish, timeoutMs)
    check()
  })
}

function loadDisplayFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return Promise.resolve()
  }
  // Only the faces the scene and home masthead actually draw with. Their
  // failure is tolerated: the entrance is gated on the real page, not fonts.
  const jobs = [
    document.fonts.load('400 34px "Thmanyah Sans"'),
    document.fonts.load('700 44px "Thmanyah Serif Display"', 'K3'),
    document.fonts.load('400 13px "Thmanyah Sans"', 'K3'),
  ].map((job) => job.catch(() => []))
  return Promise.all(jobs)
    .then(() => document.fonts.ready)
    .then(() => undefined)
    .catch(() => undefined)
}

function twoFrames(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  })
}

export function StartupExperience({ appFrameRef }: StartupExperienceProps) {
  const [active] = useState(shouldPlay)
  const [visible, setVisible] = useState(active)
  const [leaving, setLeaving] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)
  const [reduced] = useState(prefersReducedMotion)
  const [debug] = useState(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('introDebug') === '1'
  })
  const [showHud] = useState(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('hud') !== '0'
  })
  const [stats, setStats] = useState<SignatureStats | null>(null)
  const [skipReady, setSkipReady] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [ready, setReady] = useState(false)
  const [reducedHoldPassed, setReducedHoldPassed] = useState(false)

  const hostRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const fxRef = useRef<HTMLCanvasElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<SignatureScene | null>(null)
  const readyRef = useRef(false)
  const mountedAtRef = useRef(0)
  const finishRef = useRef<() => void>(() => {})
  const fatalRef = useRef<(reason: string) => void>(() => {})

  const finish = useCallback(() => {
    if (completedThisPage) {
      setVisible(false)
      return
    }
    completedThisPage = true
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* private mode */
    }
    const focusWasInIntro =
      document.activeElement instanceof Element &&
      Boolean(document.activeElement.closest('.intro'))
    const root = document.documentElement
    root.classList.remove('intro-pending', 'intro-active', 'intro-revealing')
    root.classList.add('intro-seen')
    root.dataset.intro = 'skip'
    root.style.removeProperty('--intro-reveal-x')
    document.getElementById('root')?.removeAttribute('inert')
    setThemeColor(PAPER)

    const scene = sceneRef.current
    sceneRef.current = null
    scene?.dispose()
    setWaiting(false)
    setTransitioning(false)
    setVisible(false)
    setLeaving(false)

    // If the user activated skip (or anything in the overlay), hand keyboard
    // focus to the real screen instead of dropping it on <body>.
    if (focusWasInIntro) {
      requestAnimationFrame(() => {
        const screen = document.querySelector<HTMLElement>('.app-frame main')
        if (!screen) return
        const target =
          screen.querySelector<HTMLElement>('.section-title, h1') ?? screen
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      })
    }
  }, [])

  const handleFatal = useCallback(
    (reason: string) => {
      console.error('[K3] entrance failed:', reason)
      ;(window as Window & { __f3iIntroFailure?: string }).__f3iIntroFailure = reason
      setFailure(reason)
      if (debug) {
        setLeaving(false)
        return
      }
      setLeaving(true)
      window.setTimeout(() => finishRef.current(), 220)
    },
    [debug],
  )

  useEffect(() => {
    finishRef.current = finish
  }, [finish])

  useEffect(() => {
    fatalRef.current = handleFatal
  }, [handleFatal])

  useEffect(() => {
    if (!active || debug) return
    const timer = window.setTimeout(() => setSkipReady(true), SKIP_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [active, debug])

  // ── Real application readiness ────────────────────────────────────────────
  useEffect(() => {
    if (!active) return
    let cancelled = false
    const safety = window.setTimeout(() => {
      if (cancelled) return
      readyRef.current = true
      setReady(true)
    }, READY_TIMEOUT_MS + 1400)

    void Promise.all([loadDisplayFonts(), waitForHomeReady(READY_TIMEOUT_MS)])
      .then(() => twoFrames())
      .then(() => {
        if (cancelled) return
        window.clearTimeout(safety)
        readyRef.current = true
        setReady(true)
      })
      .catch(() => {
        if (cancelled) return
        window.clearTimeout(safety)
        readyRef.current = true
        setReady(true)
      })

    return () => {
      cancelled = true
      window.clearTimeout(safety)
    }
  }, [active])

  // ── Scene lifecycle ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!active) return
    mountedAtRef.current = performance.now()

    const root = document.documentElement
    root.classList.add('intro-pending', 'intro-active')
    root.classList.remove('intro-seen')
    document.getElementById('root')?.setAttribute('inert', '')
    setThemeColor(PAPER)

    const host = hostRef.current
    const svg = svgRef.current
    const canvas = fxRef.current
    const curtain = curtainRef.current
    if (!host || !svg || !curtain) return

    let scene: SignatureScene
    try {
      scene = new SignatureScene({
        host,
        svg,
        canvas,
        curtain,
        appFrame: appFrameRef.current,
        debug,
        reduced,
        initialTimeMs: readInitialTimeMs(debug),
        onComplete: () => finishRef.current(),
        onSettled: () => {},
        onWaitingChange: (next) => setWaiting(next),
        onTransitionChange: (next) => setTransitioning(next),
        onStats: debug ? (next) => setStats(next) : undefined,
        onFatal: (reason) => fatalRef.current(reason),
      })
    } catch (error) {
      fatalRef.current(
        error instanceof Error ? `${error.message}\n${error.stack ?? ''}` : String(error),
      )
      return
    }

    sceneRef.current = scene

    if (reduced) {
      // Static, fully composed signature: no motion, no idle flame, no RAF.
      // React finishes this path once the page is ready and the hold has passed.
      scene.seek(SETTLE_MS)
    } else {
      scene.start()
      if (debug) scene.setReady(true)
      else if (readyRef.current) scene.setReady(true)
    }

    return () => {
      if (sceneRef.current === scene) sceneRef.current = null
      scene.dispose()
    }
  }, [active, debug, reduced, appFrameRef])

  // Bridge the readiness probe to the running scene.
  useEffect(() => {
    if (ready && !reduced) sceneRef.current?.setReady(true)
  }, [ready, reduced])

  // Reduced motion: hold the composed lockup for a short, calm beat, then hand
  // over as soon as the home screen is genuinely ready. If the page is still
  // loading after the hold, the static wait note appears and skip becomes an
  // immediate escape hatch.
  useEffect(() => {
    if (!active || !reduced) return
    const elapsed = performance.now() - (mountedAtRef.current || performance.now())
    const hold = Math.max(0, REDUCED_HOLD_MS - elapsed)
    const timer = window.setTimeout(() => setReducedHoldPassed(true), hold)
    return () => window.clearTimeout(timer)
  }, [active, reduced])

  useEffect(() => {
    if (active && reduced && ready && reducedHoldPassed) finishRef.current()
  }, [active, reduced, ready, reducedHoldPassed])

  // ── Debug inspector API ───────────────────────────────────────────────────
  useEffect(() => {
    if (!debug || !active) return
    const api: DebugApi = {
      duration: SETTLE_MS,
      totalDuration: INTRO_DURATION_MS,
      seek: (ms) => sceneRef.current?.seek(ms),
      scrub: (ms) => sceneRef.current?.seek(ms),
      play: () => sceneRef.current?.play(),
      pause: () => sceneRef.current?.pause(),
      reveal: () => sceneRef.current?.reveal(),
      setReady: (value) => sceneRef.current?.setReady(value),
      stats: () => sceneRef.current?.stats() ?? null,
      snapshot: () => sceneRef.current?.snapshot() ?? null,
    }
    window.__f3iIntro = api
    return () => {
      delete window.__f3iIntro
    }
  }, [debug, active])

  const handleSkip = () => {
    if (leaving) return
    if (reduced) {
      // No handoff animation under reduced motion: dismiss the card directly.
      finishRef.current()
      return
    }
    sceneRef.current?.requestSkip()
  }

  const handleNeverShow = () => {
    try {
      localStorage.setItem(INTRO_OFF_KEY, '1')
    } catch {
      // Private mode: the session opt-out below still applies.
    }
    handleSkip()
  }

  const scrub = (value: number) => {
    sceneRef.current?.seek(value)
  }

  const togglePlay = () => {
    const scene = sceneRef.current
    if (!scene) return
    const current = scene.stats()
    if (current.paused) scene.play()
    else scene.pause()
  }

  const failurePanel = failure ? (
    <div className="intro-failure" dir="rtl" role="alert">
      <strong>المقدمة غير متاحة</strong>
      <p dir="ltr">{failure}</p>
      <button type="button" onClick={() => finishRef.current()}>
        افتح التطبيق
      </button>
    </div>
  ) : null

  if (!active || !visible) return null

  const showWaiting = waiting || (reduced && reducedHoldPassed && !ready)

  const overlay = (
    <div
      className={`intro${reduced ? ' intro--reduced' : ''}${leaving ? ' is-leaving' : ''}${showWaiting ? ' is-waiting' : ''}${transitioning ? ' is-transitioning' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="مقدمة K3"
      ref={hostRef}
    >
      <div className="intro__curtain" ref={curtainRef} aria-hidden="true" />

      <div className="intro__stage">
        <header
          className="intro__top"
          data-fx="type-top"
          dir="ltr"
          aria-hidden="true"
          style={{ opacity: 0 }}
        >
          <div className="intro__brandline">
            <span className="intro__mask">
              <span className="intro__kicker" data-fx="type-item">
                K3 / DER GLUTLAUT
              </span>
            </span>
            <span className="intro__mask">
              <span className="intro__sub" data-fx="type-item">
                KLANG · KONTEXT · KULTUR
              </span>
            </span>
          </div>
          <div className="intro__issue">
            <span className="intro__mask">
              <span className="intro__issue-label" data-fx="type-item">
                SIGNATUR
              </span>
            </span>
            <span className="intro__mask intro__mask--number">
              <b className="intro__issue-no" data-fx="type-no">
                <span className="intro__no-inner" data-fx="type-item">
                  03
                </span>
              </b>
            </span>
            <span className="intro__mask">
              <span className="intro__issue-year" data-fx="type-item">
                MMXXVI
              </span>
            </span>
          </div>
        </header>

        <div className="intro__canvas">
          <SignatureArt svgRef={svgRef} />
        </div>

        <canvas className="intro__fx" ref={fxRef} aria-hidden="true" />

        <div className="intro__caption">
          <span className="intro__rule" data-fx="tagline-line" aria-hidden="true" />
          <p className="intro__tagline" data-fx="tagline">
            مرجع الألمانية اليومية
          </p>
          {showWaiting && (
            <p className="intro__wait-note" data-fx="wait-note" role="status">
              نُرتّب الصفحة
            </p>
          )}
        </div>
      </div>

      <div className="intro-seal" data-fx="seal" aria-hidden="true">
        <BrandMark size={120} />
      </div>

      {!debug && (
        <>
          <button
            type="button"
            className={`intro-skip${skipReady ? ' is-ready' : ''}`}
            tabIndex={skipReady ? 0 : -1}
            aria-hidden={!skipReady}
            onClick={handleSkip}
          >
            <span>{SKIP_LABEL}</span>
            <span className="intro-skip__arrow" aria-hidden="true" dir="ltr">
              →
            </span>
          </button>
          <button
            type="button"
            className={`intro-never${skipReady ? ' is-ready' : ''}`}
            tabIndex={skipReady ? 0 : -1}
            aria-hidden={!skipReady}
            onClick={handleNeverShow}
          >
            لا تعرض مجددًا
          </button>
        </>
      )}

      {failurePanel}

      {debug && showHud && (
        <aside className="intro-debug" dir="ltr" aria-label="Entrance timeline inspector">
          <header className="intro-debug__head">
            <strong>K3 · entrance inspector</strong>
            <span>DEV</span>
          </header>

          <div className="intro-debug__time">
            <span>t</span>
            <b>{stats ? formatTime(stats.timeMs) : '0.00'}</b>
            <span>/ {formatTime(SETTLE_MS)} s</span>
            <em>{stats?.phase ?? 'seed'}</em>
          </div>

          <div className="intro-debug__row">
            <button type="button" onClick={togglePlay}>
              {stats?.paused ? '▶ play' : '❚❚ pause'}
            </button>
            <button
              type="button"
              onClick={() => scrub(Math.max(0, (stats?.timeMs ?? 0) - 100))}
            >
              −100
            </button>
            <button
              type="button"
              onClick={() => scrub(Math.min(SETTLE_MS, (stats?.timeMs ?? 0) + 100))}
            >
              +100
            </button>
            <button type="button" onClick={() => sceneRef.current?.seek(0)}>
              ↺
            </button>
            <button type="button" onClick={() => sceneRef.current?.seek(SETTLE_MS)}>
              end
            </button>
            <button type="button" onClick={() => sceneRef.current?.reveal()}>
              reveal →
            </button>
          </div>

          <input
            className="intro-debug__scrub"
            type="range"
            min={0}
            max={SETTLE_MS}
            step={10}
            value={stats?.timeMs ?? 0}
            onPointerDown={() => sceneRef.current?.pause()}
            onChange={(event) => scrub(Number(event.target.value))}
            aria-label="Timeline position in milliseconds"
          />

          <div className="intro-debug__points">
            {INSPECTION_POINTS.map((point) => (
              <button
                key={point}
                type="button"
                data-intro-seek={point}
                className={stats?.timeMs === point ? 'is-active' : undefined}
                onClick={() => sceneRef.current?.seek(point)}
              >
                {point}
              </button>
            ))}
          </div>

          <dl className="intro-debug__stats">
            <div>
              <dt>fps</dt>
              <dd>{stats?.fps || '–'}</dd>
            </div>
            <div>
              <dt>frame</dt>
              <dd>{stats ? `${stats.frameMs.toFixed(1)} ms` : '–'}</dd>
            </div>
            <div>
              <dt>phase</dt>
              <dd>{stats?.phase ?? '–'}</dd>
            </div>
            <div>
              <dt>ready</dt>
              <dd>{stats?.ready ? 'yes' : 'no'}</dd>
            </div>
            <div>
              <dt>waiting</dt>
              <dd>{stats?.waiting ? 'yes' : 'no'}</dd>
            </div>
            <div>
              <dt>transition</dt>
              <dd>{stats ? `${stats.transitionMs.toFixed(0)} / ${TRANSITION_MS} ms` : '–'}</dd>
            </div>
            <div>
              <dt>viewport</dt>
              <dd>{stats?.viewport ?? '–'}</dd>
            </div>
            <div>
              <dt>dpr</dt>
              <dd>{stats?.dpr ?? '–'}</dd>
            </div>
          </dl>

          <ol className="intro-debug__beats">
            {INTRO_BEATS.map((beat) => (
              <li
                key={beat.id}
                className={stats && stats.timeMs >= beat.time ? 'is-passed' : undefined}
              >
                <button type="button" onClick={() => sceneRef.current?.seek(beat.time)}>
                  <span>{beat.time} ms</span>
                  {beat.label}
                </button>
              </li>
            ))}
          </ol>

          {failure && <p className="intro-debug__error">{failure}</p>}
          <p className="intro-debug__hint">
            window.__f3iIntro.seek(ms) · play() · pause() · reveal() · snapshot()
          </p>
        </aside>
      )}
    </div>
  )

  return createPortal(overlay, document.body)
}
