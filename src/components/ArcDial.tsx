import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import {
  ARC_DIAL_CONFIG as C,
  clamp,
  directionSign,
  inertiaStep,
  isPointVisible,
  itemVisual,
  rubberBand,
  sampleVelocity,
  selectedItem,
  separatorVisual,
  snapTarget,
  springStep,
  type DirectionSign,
  type MotionSample,
} from '../lib/arcDialPhysics'
import { go } from '../lib/route'
import { num } from '../lib/text'
import {
  AdjectivesTabIcon,
  AdverbsTabIcon,
  ArticlesTabIcon,
  ConjunctionsTabIcon,
  EncyclopediaTabIcon,
  NounsTabIcon,
  PolyglotTabIcon,
  PrepositionsTabIcon,
  PronounsTabIcon,
  SavedTabIcon,
  TodayTabIcon,
  VerbsTabIcon,
  WorldTabIcon,
} from './TabIcons'
import { HAPTICS_KEY } from '../lib/speech'

export type TabId =
  | 'today'
  | 'polyglot'
  | 'verbs'
  | 'adjectives'
  | 'nouns'
  | 'articles'
  | 'pronouns'
  | 'prepositions'
  | 'conjunctions'
  | 'adverbs'
  | 'encyclopedia'
  | 'world'
  | 'saved'

type ArcDialProps = {
  current: TabId
  savedCount: number
}

type ArcItem = {
  id: TabId
  label: string
  path: string
  Icon: ComponentType<{ size?: number }>
}

const ITEMS: ArcItem[] = [
  { id: 'verbs', label: 'الأفعال', path: '/verbs', Icon: VerbsTabIcon },
  { id: 'adjectives', label: 'الصفات', path: '/adjectives', Icon: AdjectivesTabIcon },
  { id: 'nouns', label: 'الأسماء', path: '/nouns', Icon: NounsTabIcon },
  { id: 'articles', label: 'الأدوات', path: '/articles', Icon: ArticlesTabIcon },
  { id: 'pronouns', label: 'الضمائر', path: '/pronouns', Icon: PronounsTabIcon },
  { id: 'polyglot', label: 'خمس لغات', path: '/polyglot', Icon: PolyglotTabIcon },
  { id: 'today', label: 'اليوم', path: '/', Icon: TodayTabIcon },
  {
    id: 'prepositions',
    label: 'حروف الجر',
    path: '/prepositions',
    Icon: PrepositionsTabIcon,
  },
  {
    id: 'conjunctions',
    label: 'أدوات الربط',
    path: '/conjunctions',
    Icon: ConjunctionsTabIcon,
  },
  { id: 'adverbs', label: 'الظروف', path: '/adverbs', Icon: AdverbsTabIcon },
  {
    id: 'encyclopedia',
    label: 'الموسوعة',
    path: '/encyclopedia',
    Icon: EncyclopediaTabIcon,
  },
  { id: 'world', label: 'العالم', path: '/world', Icon: WorldTabIcon },
  { id: 'saved', label: 'محفوظات', path: '/saved', Icon: SavedTabIcon },
]

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const ITEM_COUNT = ITEMS.length
const MAX_INDEX = ITEM_COUNT - 1

type MotionMode = 'idle' | 'drag' | 'inertia' | 'spring'

type PointerSession = {
  pointerId: number
  startX: number
  startY: number
  startPosition: number
  inheritedVelocity: number
  targetIndex: number | null
  dragging: boolean
  axisLocked: boolean
  samples: MotionSample[]
  longPressTimer: number | null
  longPressFired: boolean
  multiTouch: boolean
}

function itemIndexForTab(tab: TabId): number {
  const index = ITEMS.findIndex((item) => item.id === tab)
  // If a persisted or future route has no matching item, keep the active
  // icon on a valid item instead of rendering an empty, broken dial.
  return index >= 0 ? index : 0
}

function readHapticsPreference(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem(HAPTICS_KEY) !== 'off'
  } catch {
    return true
  }
}

function writeHapticsPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(HAPTICS_KEY, enabled ? 'on' : 'off')
  } catch {
    // Preference persistence is a bonus; the in-memory toggle still works.
  }
}

function hapticsSupported(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
}

function vibrate(ms: number): void {
  if (!hapticsSupported()) return
  try {
    navigator.vibrate(ms)
  } catch {
    // Haptics are never a requirement.
  }
}

function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.matches('input, textarea, select') || target.isContentEditable)
  )
}

export function ArcDial({ current, savedCount }: ArcDialProps) {
  const initialIndex = itemIndexForTab(current)
  const [selectedIndex, setSelectedIndex] = useState(initialIndex)
  const [liveMessage, setLiveMessage] = useState(ITEMS[initialIndex].label)
  const [hapticsEnabled, setHapticsEnabled] = useState(readHapticsPreference)
  const [indexOpen, setIndexOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches,
  )

  const navRef = useRef<HTMLElement>(null)
  const indexRef = useRef<HTMLDivElement>(null)
  const indexToggleRef = useRef<HTMLButtonElement>(null)

  // The section index is a real modal panel: focus moves into it on open,
  // Escape or a press outside closes it, and Escape hands focus back.
  useEffect(() => {
    if (!indexOpen) return
    indexRef.current
      ?.querySelector<HTMLButtonElement>('.arc-dial__index-item')
      ?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setIndexOpen(false)
      indexToggleRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (
        indexRef.current?.contains(target) ||
        indexToggleRef.current?.contains(target)
      ) {
        return
      }
      setIndexOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [indexOpen])
  const trackRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const separatorRefs = useRef<Array<HTMLSpanElement | null>>([])

  const positionRef = useRef(initialIndex)
  const velocityRef = useRef(0)
  const modeRef = useRef<MotionMode>('idle')
  const targetRef = useRef(initialIndex)
  const navIntentRef = useRef(false)
  const selectedRef = useRef(initialIndex)
  const currentIndexRef = useRef(initialIndex)
  const directionRef = useRef<DirectionSign>(1)
  const viewportWidthRef = useRef(0)
  const reducedMotionRef = useRef(reducedMotion)
  const hapticsRef = useRef(hapticsEnabled)
  const lastHapticIndexRef = useRef(initialIndex)
  const hapticPrimedRef = useRef(false)
  const rafRef = useRef(0)
  const lastFrameTimeRef = useRef(0)
  const pointerRef = useRef<PointerSession | null>(null)
  const focusedIndexRef = useRef<number | null>(null)
  const pointerResetTimerRef = useRef(0)

  // `current` is the route's section. The dial can temporarily show another
  // item during a drag; it only commits to the route after the motion settles.
  function cancelFrame(): void {
    if (rafRef.current !== 0) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    lastFrameTimeRef.current = 0
  }

  function ensureFrame(resetClock = false): void {
    if (rafRef.current !== 0) return
    if (resetClock) lastFrameTimeRef.current = 0
    rafRef.current = requestAnimationFrame(frame)
  }

  function setMoving(moving: boolean): void {
    navRef.current?.classList.toggle('is-moving', moving)
  }

  function updateSelected(next: number): void {
    if (next === selectedRef.current) return
    selectedRef.current = next
    setSelectedIndex(next)
    setLiveMessage(ITEMS[next].label)
  }

  function updateVisuals(rawPosition: number): void {
    const displayPosition = rubberBand(rawPosition, 0, MAX_INDEX, C.rubberBandFactor)
    const nearest = selectedItem(displayPosition, ITEM_COUNT)
    const direction = directionRef.current
    const width = viewportWidthRef.current || 430

    for (let index = 0; index < ITEM_COUNT; index += 1) {
      const visual = itemVisual(index, displayPosition, C, direction)
      const element = itemRefs.current[index]
      if (element) {
        element.style.transform = `translate3d(${visual.x.toFixed(2)}px, ${visual.y.toFixed(2)}px, 0) rotate(${visual.rotation.toFixed(2)}deg) scale(${visual.scale.toFixed(4)})`
        element.style.opacity = visual.opacity.toFixed(3)
        // Never hide the element that currently owns keyboard focus: a
        // visibility:hidden focused element would silently drop focus.
        const visible =
          isPointVisible(visual.x, width) || index === focusedIndexRef.current
        const visibility = visible ? 'visible' : 'hidden'
        if (element.style.visibility !== visibility) element.style.visibility = visibility
      }

    }

    for (let boundary = 0; boundary < ITEM_COUNT - 1; boundary += 1) {
      const visual = separatorVisual(boundary, displayPosition, C, direction)
      const element = separatorRefs.current[boundary]
      if (!element) continue
      element.style.transform = `translate3d(${visual.x.toFixed(2)}px, ${visual.y.toFixed(2)}px, 0) rotate(${visual.rotation.toFixed(2)}deg)`
      element.style.opacity = visual.opacity.toFixed(3)
      const visible = isPointVisible(visual.x, width)
      const visibility = visible ? 'visible' : 'hidden'
      if (element.style.visibility !== visibility) element.style.visibility = visibility
    }

    if (hapticPrimedRef.current && nearest !== lastHapticIndexRef.current) {
      lastHapticIndexRef.current = nearest
      if (hapticsRef.current) vibrate(C.hapticMs)
    }
    updateSelected(nearest)
  }

  function settleAt(target: number, navigate: boolean): void {
    const safeTarget = clamp(Math.round(target), 0, MAX_INDEX)
    cancelFrame()
    modeRef.current = 'idle'
    velocityRef.current = 0
    positionRef.current = safeTarget
    targetRef.current = safeTarget
    updateVisuals(safeTarget)
    updateSelected(safeTarget)
    setMoving(false)
    if (hapticPrimedRef.current && hapticsRef.current) vibrate(6)
    lastHapticIndexRef.current = safeTarget
    navIntentRef.current = false

    if (navigate && currentIndexRef.current !== safeTarget) {
      go(ITEMS[safeTarget].path)
    }
  }

  function startSpring(target: number, navigate: boolean, initialVelocity = 0): void {
    const safeTarget = clamp(Math.round(target), 0, MAX_INDEX)
    targetRef.current = safeTarget
    navIntentRef.current = navigate
    hapticPrimedRef.current = true

    if (reducedMotionRef.current) {
      settleAt(safeTarget, navigate)
      return
    }

    cancelFrame()
    velocityRef.current = initialVelocity
    if (
      Math.abs(positionRef.current - safeTarget) < 0.001 &&
      Math.abs(initialVelocity) < 0.04
    ) {
      settleAt(safeTarget, navigate)
      return
    }
    modeRef.current = 'spring'
    setMoving(true)
    updateVisuals(positionRef.current)
    ensureFrame(true)
  }

  function frame(timestamp: number): void {
    rafRef.current = 0
    if (document.hidden) {
      lastFrameTimeRef.current = 0
      return
    }

    const previousTime = lastFrameTimeRef.current
    const dt =
      previousTime === 0
        ? 1 / 60
        : Math.min((timestamp - previousTime) / 1000, C.maxFrameDelta)
    lastFrameTimeRef.current = timestamp

    if (modeRef.current === 'inertia') {
      const next = inertiaStep(
        positionRef.current,
        velocityRef.current,
        C,
        dt,
      )
      positionRef.current = next.position
      velocityRef.current = next.velocity

      if (
        next.position < 0 ||
        next.position > MAX_INDEX ||
        next.resting
      ) {
        const target = snapTarget(
          clamp(next.position, 0, MAX_INDEX),
          ITEM_COUNT,
          0,
          C.snapThreshold,
        )
        startSpring(target, navIntentRef.current, 0)
        return
      }

      updateVisuals(next.position)
      ensureFrame()
      return
    }

    if (modeRef.current === 'spring') {
      const next = springStep(
        {
          position: positionRef.current,
          velocity: velocityRef.current,
          settled: false,
        },
        targetRef.current,
        C,
        dt,
      )
      positionRef.current = next.position
      velocityRef.current = next.velocity

      if (next.settled) {
        settleAt(targetRef.current, navIntentRef.current)
        return
      }

      updateVisuals(next.position)
      ensureFrame()
      return
    }

    if (modeRef.current === 'idle') setMoving(false)
  }

  function clearLongPress(session: PointerSession): void {
    if (session.longPressTimer !== null) {
      window.clearTimeout(session.longPressTimer)
      session.longPressTimer = null
    }
  }

  function releasePointer(session: PointerSession): void {
    const track = trackRef.current
    if (!track) return
    try {
      if (track.hasPointerCapture(session.pointerId)) {
        track.releasePointerCapture(session.pointerId)
      }
    } catch {
      // Capture may already have been released by the browser.
    }
  }

  function cancelPointerSession(): void {
    const session = pointerRef.current
    if (!session) return
    clearLongPress(session)
    releasePointer(session)
    pointerRef.current = null
    if (modeRef.current === 'drag') {
      modeRef.current = 'idle'
      velocityRef.current = 0
      setMoving(false)
    }
  }

  function toggleHaptics(): void {
    if (!hapticsSupported()) {
      setLiveMessage('الاهتزاز غير مدعوم على هذا الجهاز.')
      return
    }
    const next = !hapticsRef.current
    hapticsRef.current = next
    setHapticsEnabled(next)
    writeHapticsPreference(next)
    if (next) vibrate(9)
    setLiveMessage(next ? 'الاهتزاز مفعّل.' : 'الاهتزاز معطّل.')
  }

  function targetIndexFromEvent(event: ReactPointerEvent<HTMLDivElement>): number | null {
    const element =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-arc-index]')
        : null
    if (!element) return null
    const index = Number(element.dataset.arcIndex)
    return Number.isInteger(index) && index >= 0 && index < ITEM_COUNT
      ? index
      : null
  }

  function applyDragPosition(session: PointerSession, clientX: number): number {
    const rawDelta = clientX - session.startX
    // Removing the slop means the content does not jump by 6px when the
    // horizontal intent is confirmed. The sign flip is the only RTL branch.
    const effectiveDelta =
      rawDelta - Math.sign(rawDelta || 1) * Math.min(C.dragSlopPx, Math.abs(rawDelta))
    return session.startPosition - directionRef.current * (effectiveDelta / C.spacing)
  }

  function recordSample(session: PointerSession, position: number, now: number): void {
    session.samples.push({ position, time: now })
    while (session.samples.length > 2 && now - session.samples[0].time > 220) {
      session.samples.shift()
    }
  }

  function finishPointer(session: PointerSession): void {
    clearLongPress(session)
    const wasDragging = session.dragging
    const longPressFired = session.longPressFired
    const targetIndex = session.targetIndex
    const axisLocked = session.axisLocked
    const multiTouch = session.multiTouch

    pointerRef.current = null
    releasePointer(session)

    if (wasDragging) {
      const now = performance.now()
      const velocity = sampleVelocity(session.samples, now, C)
      velocityRef.current = velocity
      const raw = positionRef.current
      const outside = raw < 0 || raw > MAX_INDEX
      const target = snapTarget(clamp(raw, 0, MAX_INDEX), ITEM_COUNT, 0, C.snapThreshold)

      if (reducedMotionRef.current || outside) {
        startSpring(target, true, 0)
        return
      }

      if (Math.abs(velocity) >= C.minFlingVelocity) {
        modeRef.current = 'inertia'
        navIntentRef.current = true
        hapticPrimedRef.current = true
        setMoving(true)
        ensureFrame(true)
        return
      }

      startSpring(target, true, velocity)
      return
    }

    if (axisLocked || longPressFired || multiTouch) {
      if (axisLocked) {
        // A vertical gesture belongs to the page, not the dial.
        return
      }
      return
    }

    if (targetIndex !== null) {
      if (
        targetIndex === selectedRef.current &&
        Math.abs(positionRef.current - targetIndex) < 0.02 &&
        modeRef.current === 'idle'
      ) {
        // Tapping the already-active item is intentionally a no-op.
        return
      }
      startSpring(targetIndex, true, 0)
      return
    }

    // A tap on the arc but not on an item simply returns the dial to rest.
    startSpring(selectedRef.current, false, 0)
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (pointerRef.current) {
      pointerRef.current.multiTouch = true
      clearLongPress(pointerRef.current)
      return
    }

    const now = performance.now()
    const inheritedVelocity = velocityRef.current
    cancelFrame()
    modeRef.current = 'idle'
    velocityRef.current = 0
    setMoving(false)

    const session: PointerSession = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPosition: positionRef.current,
      inheritedVelocity,
      targetIndex: targetIndexFromEvent(event),
      dragging: false,
      axisLocked: false,
      samples: [{ position: positionRef.current, time: now }],
      longPressTimer: null,
      longPressFired: false,
      multiTouch: false,
    }
    pointerRef.current = session

    try {
      trackRef.current?.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture is an enhancement; bubbling still works.
    }

    if (
      session.targetIndex === selectedRef.current &&
      Math.abs(positionRef.current - session.targetIndex) < 0.02
    ) {
      session.longPressTimer = window.setTimeout(() => {
        const active = pointerRef.current
        if (!active || active !== session || active.dragging) return
        active.longPressFired = true
        active.longPressTimer = null
        toggleHaptics()
      }, C.longPressMs)
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>): void {
    const session = pointerRef.current
    if (!session || session.pointerId !== event.pointerId) return

    const dx = event.clientX - session.startX
    const dy = event.clientY - session.startY

    if (!session.dragging) {
      if (!session.axisLocked) {
        const distance = Math.hypot(dx, dy)
        if (distance < C.dragSlopPx) return

        if (Math.abs(dx) > Math.abs(dy) * 1.2) {
          session.dragging = true
          clearLongPress(session)
          modeRef.current = 'drag'
          hapticPrimedRef.current = true
          setMoving(true)
          const now = performance.now()
          if (Math.abs(session.inheritedVelocity) > 0.2) {
            // Seed the velocity window with the motion we caught, so a fling
            // can be caught and released without losing its momentum.
            session.samples = [
              {
                position:
                  session.startPosition - session.inheritedVelocity * 0.06,
                time: now - 60,
              },
              { position: session.startPosition, time: now },
            ]
          }
        } else if (Math.abs(dy) > Math.abs(dx) * 1.2) {
          session.axisLocked = true
          clearLongPress(session)
          // Keep the capture for one more moment: touch-action: pan-y hands
          // the gesture to the browser, which scrolls the page and cancels the
          // pointer. Releasing capture ourselves here would swallow that pan.
        }
      }
    }

    if (session.axisLocked) return
    if (!session.dragging) return

    const raw = applyDragPosition(session, event.clientX)
    positionRef.current = raw
    recordSample(session, raw, performance.now())
    updateVisuals(raw)

    if (event.cancelable) event.preventDefault()
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>): void {
    const session = pointerRef.current
    if (!session || session.pointerId !== event.pointerId) return

    if (session.dragging) {
      const raw = applyDragPosition(session, event.clientX)
      positionRef.current = raw
      recordSample(session, raw, performance.now())
      updateVisuals(raw)
    }
    finishPointer(session)
  }

  function handlePointerCancel(event: ReactPointerEvent<HTMLDivElement>): void {
    const session = pointerRef.current
    if (!session || session.pointerId !== event.pointerId) return
    const wasDragging = session.dragging
    clearLongPress(session)
    pointerRef.current = null
    releasePointer(session)
    modeRef.current = 'idle'
    velocityRef.current = 0
    setMoving(false)
    if (wasDragging) {
      // A browser-cancelled gesture is not a navigation. Return the dial to
      // the route it was showing instead of leaving a visual/route mismatch.
      startSpring(currentIndexRef.current, false, 0)
    }
  }

  function handleLostPointerCapture(event: ReactPointerEvent<HTMLDivElement>): void {
    const session = pointerRef.current
    if (!session || session.pointerId !== event.pointerId) return
    // Releasing capture ourselves happens after `pointerRef` is cleared; this
    // branch only covers an unexpected browser capture loss.
    const wasDragging = session.dragging
    pointerRef.current = null
    clearLongPress(session)
    modeRef.current = 'idle'
    velocityRef.current = 0
    setMoving(false)
    if (wasDragging) {
      startSpring(currentIndexRef.current, false, 0)
    }
  }

  function activateIndex(index: number): void {
    const next = clamp(index, 0, MAX_INDEX)
    if (
      next === selectedRef.current &&
      Math.abs(positionRef.current - next) < 0.02 &&
      modeRef.current === 'idle'
    ) {
      return
    }
    startSpring(next, true, 0)
  }

  function focusItem(index: number): void {
    const button = itemRefs.current[index]
    if (!button) return
    focusedIndexRef.current = index
    button.style.visibility = 'visible'
    button.focus({ preventScroll: true })
  }

  function moveToIndex(next: number): void {
    const target = clamp(next, 0, MAX_INDEX)
    if (
      target === selectedRef.current &&
      Math.abs(positionRef.current - target) < 0.001 &&
      modeRef.current === 'idle'
    ) {
      focusItem(target)
      return
    }
    // A keyboard move must also cancel an in-flight spring or inertia. In
    // particular, returning to the already-selected index cannot be a no-op
    // while the dial is moving toward a different target.
    focusItem(target)
    startSpring(target, true, 0)
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLElement>): void {
    if (event.metaKey || event.ctrlKey || event.altKey) return

    if (event.key === 'h' || event.key === 'H') {
      event.preventDefault()
      toggleHaptics()
      return
    }

    const direction = directionRef.current
    let next: number | null = null
    if (event.key === 'ArrowRight') next = selectedRef.current + direction
    else if (event.key === 'ArrowLeft') next = selectedRef.current - direction
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = MAX_INDEX

    if (next === null) return
    event.preventDefault()
    moveToIndex(next)
  }

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    viewportWidthRef.current = nav.clientWidth
    directionRef.current = directionSign(
      window.getComputedStyle(nav).direction,
    )
    updateVisuals(positionRef.current)
    // The initial styles are set before paint so the arc never flashes a
    // stack of icons in the centre.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY)
    const onChange = () => setReducedMotion(query.matches)
    onChange()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Event handlers and animation frames read the latest preference from refs;
  // the refs are synced after commit, never during render.
  useEffect(() => {
    hapticsRef.current = hapticsEnabled
  }, [hapticsEnabled])

  useEffect(() => {
    reducedMotionRef.current = reducedMotion
    if (!reducedMotion) return
    cancelFrame()
    const target = snapTarget(
      clamp(positionRef.current, 0, MAX_INDEX),
      ITEM_COUNT,
      0,
      C.snapThreshold,
    )
    settleAt(target, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  useEffect(() => {
    const next = itemIndexForTab(current)
    const focusWasInside = Boolean(
      navRef.current?.contains(document.activeElement),
    )
    currentIndexRef.current = next

    if (pointerRef.current) cancelPointerSession()
    if (focusWasInside) focusItem(next)

    if (
      modeRef.current === 'idle' &&
      Math.abs(positionRef.current - next) < 0.001
    ) {
      updateVisuals(positionRef.current)
      updateSelected(next)
      return
    }

    startSpring(next, false, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const measure = () => {
      viewportWidthRef.current = nav.clientWidth
      directionRef.current = directionSign(
        window.getComputedStyle(nav).direction,
      )
      if (pointerRef.current || modeRef.current === 'drag') {
        cancelPointerSession()
        startSpring(currentIndexRef.current, false, 0)
      } else if (
        modeRef.current === 'idle' &&
        Math.abs(positionRef.current - currentIndexRef.current) > 0.001
      ) {
        // A resize/orientation change must never leave the active icon showing
        // a different section from the route. A gesture that the browser has
        // already cancelled is restored to the route here.
        startSpring(currentIndexRef.current, false, 0)
      }
      updateVisuals(positionRef.current)
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(nav)
    window.addEventListener('orientationchange', measure)

    const dirObserver = new MutationObserver(measure)
    dirObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir'],
    })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('orientationchange', measure)
      dirObserver.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelFrame()
      } else if (modeRef.current === 'inertia' || modeRef.current === 'spring') {
        ensureFrame(true)
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const viewport = window.visualViewport

    const isKeyboardOpen = () => {
      if (isEditableTarget(document.activeElement)) return true
      if (!viewport) return false
      return window.innerHeight - viewport.height > 140
    }

    const updateKeyboardState = () => {
      nav.classList.toggle('is-keyboard-open', isKeyboardOpen())
    }

    const onFocusIn = () => {
      if (isEditableTarget(document.activeElement)) updateKeyboardState()
    }
    const onFocusOut = () => {
      if (pointerResetTimerRef.current !== 0) {
        window.clearTimeout(pointerResetTimerRef.current)
      }
      pointerResetTimerRef.current = window.setTimeout(updateKeyboardState, 80)
    }

    updateKeyboardState()
    viewport?.addEventListener('resize', updateKeyboardState, { passive: true })
    window.addEventListener('resize', updateKeyboardState, { passive: true })
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)

    return () => {
      viewport?.removeEventListener('resize', updateKeyboardState)
      window.removeEventListener('resize', updateKeyboardState)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
      if (pointerResetTimerRef.current !== 0) {
        window.clearTimeout(pointerResetTimerRef.current)
        pointerResetTimerRef.current = 0
      }
    }
  }, [])

  useEffect(() => {
    const nav = navRef.current
    return () => {
      cancelFrame()
      cancelPointerSession()
      nav?.classList.remove('is-moving')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const activeItem = ITEMS[selectedIndex]

  const hint =
    'قرص الأقسام. استخدم الأسهم يمينًا ويسارًا، وHome وEnd، وEnter للفتح. ' +
    'اضغط H أو اضغط مطولًا على الأيقونة النشطة لتبديل الاهتزاز.'

  return (
    <nav
      ref={navRef}
      className={`arc-dial${reducedMotion ? ' is-reduced-motion' : ''}`}
      aria-label="التنقل الرئيسي"
      data-haptics={hapticsEnabled ? 'on' : 'off'}
      style={
        {
          '--dial-arc-size': `${C.outerRadius * 2}px`,
          '--dial-arc-offset': `${-C.outerRadius}px`,
          '--dial-icon-drop': `${C.outerRadius - C.iconRadius}px`,
          '--dial-separator-drop': `${C.outerRadius - C.separatorRadius}px`,
        } as CSSProperties
      }
    >
      <button
        ref={indexToggleRef}
        type="button"
        className="arc-dial__all-toggle"
        aria-expanded={indexOpen}
        aria-controls={indexOpen ? 'arc-dial-index' : undefined}
        onClick={() => {
          vibrate(5)
          setIndexOpen((open) => !open)
        }}
      >
        {indexOpen ? 'إغلاق الفهرس' : 'جميع الأقسام'}
      </button>
      {indexOpen && (
        <div
          ref={indexRef}
          className="arc-dial__index"
          id="arc-dial-index"
          role="dialog"
          aria-modal="true"
          aria-label="فهرس جميع الأقسام"
        >
          <div className="arc-dial__index-head">
            <strong>جميع الأقسام</strong>
            <button
              type="button"
              className="arc-dial__index-close"
              onClick={() => {
                setIndexOpen(false)
                requestAnimationFrame(() => indexToggleRef.current?.focus())
              }}
            >
              إغلاق
            </button>
          </div>
          <div className="arc-dial__index-list">
            {ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`arc-dial__index-item${
                  item.id === current ? ' is-current' : ''
                }`}
                aria-current={item.id === current ? 'page' : undefined}
                onClick={() => {
                  vibrate(6)
                  setIndexOpen(false)
                  go(item.path)
                }}
              >
                <span>{item.label}</span>
                {item.id === 'saved' && savedCount > 0 && (
                  <span className="arc-dial__index-count">
                    {num(savedCount)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      <div
        className="arc-dial__tablist"
        role="tablist"
        aria-label="أقسام التنقل"
        aria-orientation="horizontal"
        aria-describedby="arc-dial-hint"
        aria-keyshortcuts="H"
        onKeyDown={handleKeyDown}
      >
        <div className="arc-dial__arc" aria-hidden="true">
          <div className="arc-dial__plate" />
        </div>

        <div
          ref={trackRef}
          className="arc-dial__track"
          role="presentation"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onLostPointerCapture={handleLostPointerCapture}
          onContextMenu={(event) => event.preventDefault()}
        >
        <div className="arc-dial__separators" aria-hidden="true">
          {Array.from({ length: ITEM_COUNT - 1 }, (_, boundary) => (
            <span
              key={boundary}
              className="arc-dial__separator"
              ref={(node) => {
                separatorRefs.current[boundary] = node
              }}
            />
          ))}
        </div>

        <div className="arc-dial__items" role="presentation">
          {ITEMS.map(({ id, label, Icon }, index) => {
            const spokenLabel =
              id === 'saved' && savedCount > 0
                ? `${label} (${num(savedCount)})`
                : label
            return (
              <button
                key={id}
                type="button"
                className="arc-dial__item"
                data-arc-index={index}
                role="tab"
                aria-label={spokenLabel}
                aria-selected={selectedIndex === index}
                aria-current={current === id ? 'page' : undefined}
                tabIndex={selectedIndex === index ? 0 : -1}
                ref={(node) => {
                  itemRefs.current[index] = node
                }}
                onFocus={() => {
                  focusedIndexRef.current = index
                }}
                onBlur={() => {
                  if (focusedIndexRef.current === index) {
                    focusedIndexRef.current = null
                  }
                }}
                onClick={(event) => {
                  if (event.detail !== 0) return
                  activateIndex(index)
                }}
              >
                <Icon size={21} />
                {id === 'saved' && savedCount > 0 && (
                  <span className="arc-dial__count" aria-hidden="true">
                    {num(savedCount)}
                  </span>
                )}
              </button>
            )
          })}
        </div>

          <div className="arc-dial__labels" aria-hidden="true">
            <span key={selectedIndex} className="arc-dial__label">
              {activeItem.label}
            </span>
          </div>
        </div>
      </div>

      <p id="arc-dial-hint" className="arc-dial__sr-only">
        {hint}
      </p>
      <p className="arc-dial__sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </p>
    </nav>
  )
}
