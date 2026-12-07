import { useSyncExternalStore } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type InstallState = {
  deferred: BeforeInstallPromptEvent | null
  installed: boolean
}

export type InstallResult = 'prompted' | 'dismissed' | 'help'

const DISPLAY_MODES = [
  'standalone',
  'fullscreen',
  'minimal-ui',
  'window-controls-overlay',
] as const

const serverState: InstallState = { deferred: null, installed: false }
const listeners = new Set<() => void>()
let state: InstallState = serverState
let initialized = false
let prompting = false

function displayModeMatches(mode: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(`(display-mode: ${mode})`).matches
}

export function standaloneNow(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & { standalone?: boolean }
  return DISPLAY_MODES.some(displayModeMatches) || nav.standalone === true
}

export function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
}

function emit(next: InstallState) {
  state = next
  listeners.forEach((listener) => listener())
}

function updateInstalled() {
  const installed = standaloneNow()
  if (installed !== state.installed) emit({ ...state, installed })
}

function initInstall() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  state = { deferred: null, installed: standaloneNow() }

  window.addEventListener('beforeinstallprompt', (event) => {
    // Keep Chrome's mini-infobar under the app's control. The event is kept
    // at module scope so navigating between tabs does not lose the prompt.
    event.preventDefault()
    emit({
      deferred: event as BeforeInstallPromptEvent,
      installed: state.installed,
    })
  })

  window.addEventListener('appinstalled', () => {
    emit({ deferred: null, installed: true })
  })

  for (const mode of DISPLAY_MODES) {
    if (typeof window.matchMedia !== 'function') break
    const media = window.matchMedia(`(display-mode: ${mode})`)
    media.addEventListener?.('change', updateInstalled)
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return state
}

function getServerSnapshot() {
  return serverState
}

initInstall()

export function useInstall() {
  const { deferred, installed } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  )
  const ios = isIOS()

  async function requestInstall(): Promise<InstallResult> {
    const promptEvent = state.deferred
    if (!promptEvent || prompting) return 'help'

    prompting = true
    try {
      await promptEvent.prompt()
      const choice = await promptEvent.userChoice
      if (choice.outcome === 'accepted') {
        emit({ deferred: null, installed: true })
        return 'prompted'
      }
      emit({ deferred: null, installed: state.installed })
      return 'dismissed'
    } catch {
      // A stale prompt can throw after the app is installed or the browser
      // withdraws the event. Fall back to the manual Chrome instructions.
      if (state.deferred === promptEvent) {
        emit({ deferred: null, installed: state.installed })
      }
      return 'help'
    } finally {
      prompting = false
    }
  }

  return { installed, ios, canPrompt: deferred !== null, requestInstall }
}
