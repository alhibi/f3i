import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  StartupScene,
  isWebGL2Available,
  type StartupStats,
} from '../features/startup/StartupScene'
import {
  INTRO_BEATS,
  INTRO_DURATION_MS,
  INSPECTION_POINTS,
} from '../features/startup/StartupTimeline'

const SESSION_KEY = 'f3i:intro:v1'
const IVORY = '#F3EDE2'
const SKIP_LABEL = 'تخطي المقدمة'
const SKIP_DELAY_MS = 800

type StartupExperienceProps = {
  appFrameRef: React.RefObject<HTMLElement | null>
}

type DebugApi = {
  duration: number
  seek: (ms: number) => void
  scrub: (ms: number) => void
  play: () => void
  pause: () => void
  stats: () => StartupStats | null
  snapshot: () => ReturnType<StartupScene['debugSnapshot']> | null
  bloom: (scale: number) => void
  trail: (scale: number) => void
  debugMode: (mode: number) => void
}

declare global {
  interface Window {
    __f3iIntro?: DebugApi
  }
}

// A single live scene is kept outside React so StrictMode's mount → cleanup →
// mount cycle adopts the already-running cinematic instead of restarting it.
let liveScene: StartupScene | null = null
let liveHost: HTMLElement | null = null
let pendingDispose = 0
let completedThisPage = false

function scheduleDispose(scene: StartupScene) {
  window.clearTimeout(pendingDispose)
  pendingDispose = window.setTimeout(() => {
    if (liveScene === scene) {
      liveScene = null
      liveHost = null
    }
    scene.dispose()
  }, 140)
}

function adoptScene(host: HTMLElement) {
  if (!liveScene || liveHost !== host) return null
  window.clearTimeout(pendingDispose)
  return liveScene
}

function setThemeColor(value: string) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', value))
}

function shouldPlay() {
  if (typeof window === 'undefined') return false
  // The inline bootstrap in index.html owns the decision (theme, classes and
  // this flag); React only re-derives it when the flag is absent.
  const bootDecision = document.documentElement.dataset.intro
  if (bootDecision === 'play') return true
  if (bootDecision === 'skip') return false
  const params = new URLSearchParams(window.location.search)
  // Keep this order in sync with the inline bootstrap in index.html: the
  // inspector wins, then the explicit opt-out, then the replay flag.
  if (params.get('introDebug') === '1') return true
  if (params.get('intro') === '0') return false
  if (params.get('intro') === '1') return true
  try {
    if (sessionStorage.getItem(SESSION_KEY) === '1') return false
  } catch {
    /* session storage can be unavailable */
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

function formatTime(ms: number) {
  return (ms / 1000).toFixed(3)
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
  const [stats, setStats] = useState<StartupStats | null>(null)
  const [skipReady, setSkipReady] = useState(false)

  const hostRef = useRef<HTMLDivElement>(null)
  const latestStats = useRef<StartupStats | null>(null)
  const sceneRef = useRef<StartupScene | null>(null)
  const statsRef = useRef<(next: StartupStats) => void>(() => {})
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
    document.documentElement.classList.remove('intro-pending')
    document.documentElement.classList.remove('intro-active')
    document.documentElement.classList.add('intro-seen')
    document.getElementById('root')?.removeAttribute('inert')
    setThemeColor(IVORY)

    const scene = sceneRef.current
    sceneRef.current = null
    if (liveScene === scene) {
      liveScene = null
      liveHost = null
    }
    scene?.dispose()

    setVisible(false)
    setLeaving(false)
  }, [])

  const handleFatal = useCallback(
    (reason: string) => {
      console.error('[f3i] cinematic failed:', reason)
      ;(window as Window & { __f3iIntroFailure?: string }).__f3iIntroFailure = reason
      setFailure(reason)
      if (debug) {
        // The inspector keeps the stage dark and reports the failure instead
        // of silently removing the canvas while it is being diagnosed. The
        // scene reference stays so the reveal button can dispose it.
        setLeaving(false)
        return
      }
      setLeaving(true)
      window.setTimeout(() => finishRef.current(), 240)
    },
    [debug],
  )

  useEffect(() => {
    statsRef.current = (next) => {
      latestStats.current = next
      setStats(next)
    }
  }, [])

  useEffect(() => {
    if (!active || reduced) return
    const timer = window.setTimeout(() => setSkipReady(true), SKIP_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [active, reduced])

  useEffect(() => {
    finishRef.current = finish
  }, [finish])

  useEffect(() => {
    fatalRef.current = handleFatal
  }, [handleFatal])

  useEffect(() => {
    if (!active) return

    document.documentElement.classList.add('intro-pending')
    document.documentElement.classList.add('intro-active')
    document.getElementById('root')?.setAttribute('inert', '')
    setThemeColor(IVORY)

    if (reduced) {
      const revealTimer = window.setTimeout(() => setLeaving(true), 950)
      const finishTimer = window.setTimeout(() => finishRef.current(), 1450)
      return () => {
        window.clearTimeout(revealTimer)
        window.clearTimeout(finishTimer)
        document.documentElement.classList.remove('intro-active')
      }
    }

    const host = hostRef.current
    if (!host) return

    const adopted = adoptScene(host)
    if (adopted) {
      sceneRef.current = adopted
      return () => scheduleDispose(adopted)
    }

    let scene: StartupScene
    try {
      if (!isWebGL2Available()) throw new Error('WebGL2 is not available')
      scene = new StartupScene({
        host,
        appFrame: appFrameRef.current,
        debug,
        onComplete: () => finishRef.current(),
        onFatal: (reason) => fatalRef.current(reason),
        onStats: debug ? (next) => statsRef.current(next) : undefined,
      })
    } catch (error) {
      // The constructor may fail after creating its renderer but before the
      // scene exists to dispose it, so release the context and clear the stage.
      const stray = host.querySelector('canvas')
      stray?.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
      stray?.remove()
      host.classList.remove('is-revealing')
      fatalRef.current(
        error instanceof Error ? `${error.message}\n${error.stack ?? ''}` : String(error),
      )
      return
    }

    liveScene = scene
    liveHost = host
    sceneRef.current = scene
    scene.start()

    if (debug) {
      const params = new URLSearchParams(window.location.search)
      const requested = Number(params.get('t') ?? 0)
      const startAt = Number.isFinite(requested)
        ? Math.min(Math.max(requested, 0), INTRO_DURATION_MS)
        : 0
      scene.seek(startAt)
    }

    return () => scheduleDispose(scene)
  }, [active, reduced, debug, appFrameRef])

  useEffect(() => {
    if (!debug) return
    const api: DebugApi = {
      duration: INTRO_DURATION_MS,
      seek: (ms) => sceneRef.current?.seek(ms, true),
      scrub: (ms) => sceneRef.current?.seek(ms, false),
      play: () => sceneRef.current?.resume(),
      pause: () => sceneRef.current?.pause(),
      stats: () => latestStats.current,
      snapshot: () => sceneRef.current?.debugSnapshot() ?? null,
      bloom: (scale: number) => sceneRef.current?.setBloom(scale),
      trail: (scale: number) => sceneRef.current?.setTrail(scale),
      debugMode: (mode: number) => sceneRef.current?.setDebugMode(mode),
    }
    window.__f3iIntro = api
    return () => {
      delete window.__f3iIntro
    }
  }, [debug])

  const handleSkip = () => {
    if (leaving) return
    sceneRef.current?.pause()
    setLeaving(true)
    window.setTimeout(() => finishRef.current(), 340)
  }

  const scrub = (value: number) => {
    sceneRef.current?.seek(value, false)
  }

  const togglePlay = () => {
    const scene = sceneRef.current
    if (!scene) return
    if (scene.isPaused) scene.resume()
    else scene.pause()
  }

  const failurePanel = failure ? (
    <div className="intro-failure" dir="ltr" role="alert">
      <strong>Cinematic unavailable</strong>
      <p>{failure}</p>
      <button type="button" onClick={() => finishRef.current()}>
        reveal application
      </button>
    </div>
  ) : null

  const beats = INTRO_BEATS

  if (!active || !visible) return null

  const overlay = (
    <div
      className={`intro${reduced ? ' intro--reduced' : ''}${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="مقدمة f3i"
    >
      <div
        className={`intro-host${leaving ? ' is-leaving' : ''}`}
        ref={hostRef}
        aria-hidden="true"
      >
        {reduced && (
          <div className="intro-mark" dir="ltr">
            <span className="intro-mark__word">
              f3<span className="intro-mark__three">i</span>
              <i className="intro-mark__dot" aria-hidden="true" />
            </span>
            <span className="intro-mark__rule" aria-hidden="true" />
            <span className="intro-mark__tag" dir="rtl">
              مرجع الألمانية اليومية
            </span>
          </div>
        )}
      </div>

      {!reduced && (
        <p className="intro-tagline" aria-hidden="true">
          مرجع الألمانية اليومية
        </p>
      )}

      {!reduced && !debug && (
        <>
          <span className="intro-audio-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H2v6h4l5 4z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </svg>
            <span>اضغط للصوت</span>
          </span>
          <button
            type="button"
            className={`intro-skip${skipReady ? ' is-ready' : ''}`}
            tabIndex={skipReady ? 0 : -1}
            aria-hidden={!skipReady}
            onClick={handleSkip}
          >
            {SKIP_LABEL}
          </button>
        </>
      )}

      {failurePanel}

      {debug && showHud && (
        <aside className="intro-debug" dir="ltr" aria-label="Startup timeline inspector">
          <header className="intro-debug__head">
            <strong>f3i · intro inspector</strong>
            <span>{debug ? 'DEV' : ''}</span>
          </header>

          <div className="intro-debug__time">
            <span>t</span>
            <b>{stats ? formatTime(stats.timeMs) : '0.000'}</b>
            <span>/ {formatTime(INTRO_DURATION_MS)} s</span>
            <em>{stats?.phase ?? 'emergence'}</em>
          </div>

          <div className="intro-debug__row">
            <button type="button" onClick={togglePlay}>
              {stats?.paused ? '▶ play' : '❚❚ pause'}
            </button>
            <button type="button" onClick={() => scrub(Math.max(0, (stats?.timeMs ?? 0) - 100))}>
              −100
            </button>
            <button type="button" onClick={() => scrub(Math.min(INTRO_DURATION_MS, (stats?.timeMs ?? 0) + 100))}>
              +100
            </button>
            <button type="button" onClick={() => sceneRef.current?.seek(0)}>
              ↺
            </button>
            <button
              type="button"
              onClick={() => sceneRef.current?.seek(INTRO_DURATION_MS)}
            >
              end
            </button>
          </div>

          <input
            className="intro-debug__scrub"
            type="range"
            min={0}
            max={INTRO_DURATION_MS}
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
              <dd>{stats?.fps ?? '–'}</dd>
            </div>
            <div>
              <dt>frame</dt>
              <dd>{stats ? `${stats.frameMs.toFixed(1)} ms` : '–'}</dd>
            </div>
            <div>
              <dt>quality</dt>
              <dd>
                T{stats?.quality.tier ?? 0} · {stats ? stats.quality.scale.toFixed(2) : '1.00'}×
              </dd>
            </div>
            <div>
              <dt>dpr</dt>
              <dd>{stats?.quality.dpr ?? '–'}</dd>
            </div>
            <div>
              <dt>buffer</dt>
              <dd>{stats?.bufferSize ?? '–'}</dd>
            </div>
            <div>
              <dt>bloom</dt>
              <dd>{stats?.bloomSize ?? '–'}</dd>
            </div>
            <div>
              <dt>trail</dt>
              <dd>{stats?.trailSize ?? '–'}</dd>
            </div>
            <div>
              <dt>draws</dt>
              <dd>{stats?.drawCalls ?? '–'}</dd>
            </div>
            <div>
              <dt>tris</dt>
              <dd>{stats ? stats.triangles.toLocaleString('en-US') : '–'}</dd>
            </div>
            <div>
              <dt>{stats?.webgl ?? 'webgl'}</dt>
              <dd>{stats?.gpu ?? '–'}</dd>
            </div>
          </dl>

          <ol className="intro-debug__beats">
            {beats.map((beat) => (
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
            Playwright: window.__f3iIntro.seek(ms) · pause() · play() · stats()
          </p>
        </aside>
      )}
    </div>
  )

  return createPortal(overlay, document.body)
}
