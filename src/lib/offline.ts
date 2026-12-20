import { useEffect, useSyncExternalStore } from 'react'

/**
 * Offline readiness is separate from installability: a browser can offer the
 * install prompt before the service worker finished caching the reference.
 * `ready` means the precache completed, so the app opens without a network.
 */
export type OfflineStatus = 'unsupported' | 'preparing' | 'ready' | 'failed'

export type OfflineState = {
  status: OfflineStatus
  cached: number
}

const PROD = Boolean(import.meta.env.PROD)
const serverState: OfflineState = { status: 'unsupported', cached: 0 }

let state: OfflineState = serverState
let readySignalled = false
let failedSignalled = false
let started = false
const listeners = new Set<() => void>()

function emit(next: OfflineState) {
  if (next.status === state.status && next.cached === state.cached) return
  state = next
  listeners.forEach((listener) => listener())
}

async function countCachedPrecache(): Promise<number> {
  if (typeof caches === 'undefined') return 0
  try {
    const names = await caches.keys()
    let total = 0
    for (const name of names) {
      if (!name.includes('precache')) continue
      const cache = await caches.open(name)
      total += (await cache.keys()).length
    }
    return total
  } catch {
    return 0
  }
}

async function refresh() {
  if (!PROD || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    emit({ status: 'unsupported', cached: 0 })
    return
  }
  const cached = await countCachedPrecache()
  if (readySignalled) {
    emit({ status: 'ready', cached })
    return
  }
  if (failedSignalled) {
    emit({ status: 'failed', cached })
    return
  }
  let registration: ServiceWorkerRegistration | undefined
  try {
    registration = await navigator.serviceWorker.getRegistration()
  } catch {
    registration = undefined
  }
  if (registration?.active || navigator.serviceWorker.controller) {
    emit({ status: 'ready', cached })
    return
  }
  const worker =
    registration?.installing ?? registration?.waiting ?? registration?.active
  if (worker?.state === 'redundant') {
    emit({ status: 'failed', cached })
    return
  }
  emit({ status: 'preparing', cached })
}

function watchWorker(worker: ServiceWorker | null | undefined) {
  worker?.addEventListener('statechange', () => {
    if (worker.state === 'redundant') {
      navigator.serviceWorker
        .getRegistration()
        .then((registration) => {
          if (!registration?.active) emit({ status: 'failed', cached: state.cached })
          else void refresh()
        })
        .catch(() => emit({ status: 'failed', cached: state.cached }))
      return
    }
    void refresh()
  })
}

function trackRegistration(registration: ServiceWorkerRegistration) {
  for (const worker of [
    registration.installing,
    registration.waiting,
    registration.active,
  ]) {
    watchWorker(worker)
  }
  registration.addEventListener('updatefound', () => {
    watchWorker(registration.installing)
  })
}

/** Called from the PWA registration callback once the precache is complete. */
export function markOfflineReady() {
  readySignalled = true
  failedSignalled = false
  if (started) emit({ status: 'ready', cached: state.cached })
}

export function markOfflineRegistrationError() {
  failedSignalled = true
  if (started && !readySignalled) emit({ status: 'failed', cached: state.cached })
}

function start() {
  if (started) return
  if (!PROD || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return
  }
  started = true
  emit({
    status: readySignalled ? 'ready' : failedSignalled ? 'failed' : 'preparing',
    cached: state.cached,
  })
  navigator.serviceWorker.addEventListener('controllerchange', () => void refresh())
  navigator.serviceWorker.ready
    .then((registration) => {
      trackRegistration(registration)
      void refresh()
    })
    .catch(() => {
      if (!readySignalled) emit({ status: 'failed', cached: 0 })
    })
  navigator.serviceWorker
    .getRegistration()
    .then((registration) => {
      if (registration) trackRegistration(registration)
      void refresh()
    })
    .catch(() => undefined)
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

/**
 * Tries to register or update the service worker again. No reload: a
 * successful install updates the indicator in place.
 */
export async function retryOffline(): Promise<void> {
  if (!PROD || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return
  }
  failedSignalled = false
  emit({ status: 'preparing', cached: state.cached })
  try {
    const existing = await navigator.serviceWorker.getRegistration()
    if (existing) {
      trackRegistration(existing)
      await existing.update()
    } else {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
      })
      trackRegistration(registration)
    }
  } catch {
    failedSignalled = true
    emit({ status: 'failed', cached: state.cached })
    return
  }
  window.setTimeout(() => void refresh(), 600)
}

export function useOfflineReadiness(): OfflineState {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  useEffect(() => {
    start()
    void refresh()
  }, [])
  return snapshot
}
