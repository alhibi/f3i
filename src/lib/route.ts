import { useSyncExternalStore } from 'react'

export type Route =
  | { name: 'today' }
  | { name: 'polyglot' }
  | { name: 'verbs' }
  | { name: 'saved' }
  | { name: 'sources' }
  | { name: 'adjectives' }
  | { name: 'adjective'; adj: string }
  | { name: 'nouns' }
  | { name: 'noun'; noun: string }
  | { name: 'pronouns' }
  | { name: 'pronoun'; pronoun: string }
  | { name: 'pronounsGuide' }
  | { name: 'articles' }
  | { name: 'article'; article: string }
  | { name: 'articlesGuide' }
  | { name: 'prepositions' }
  | { name: 'preposition'; prep: string }
  | { name: 'adverbs' }
  | { name: 'adverb'; adv: string }
  | { name: 'conjunctions' }
  | { name: 'conjunction'; konj: string }
  | { name: 'prepositionsGuide' }
  | { name: 'adverbsGuide' }
  | { name: 'conjunctionsGuide' }
  | { name: 'encyclopedia' }
  | { name: 'encyclopediaEntry'; entry: string }
  | { name: 'encyclopediaScenario'; scene: string }
  | { name: 'encyclopediaGuide' }
  | { name: 'world' }
  | { name: 'verb'; inf: string }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#/, '')
  if (clean === '' || clean === '/' || clean === '/today') return { name: 'today' }
  if (clean === '/polyglot') return { name: 'polyglot' }
  if (clean === '/verbs' || clean === '/home') return { name: 'verbs' }
  if (clean === '/verb/') return { name: 'verbs' }
  if (clean.startsWith('/verb/')) {
    try {
      return { name: 'verb', inf: decodeURIComponent(clean.slice('/verb/'.length)) }
    } catch {
      return { name: 'verbs' }
    }
  }
  if (clean === '/adjective/') return { name: 'adjectives' }
  if (clean.startsWith('/adjective/')) {
    try {
      return { name: 'adjective', adj: decodeURIComponent(clean.slice('/adjective/'.length)) }
    } catch {
      return { name: 'adjectives' }
    }
  }
  if (clean === '/adjectives') return { name: 'adjectives' }
  if (clean === '/nouns') return { name: 'nouns' }
  if (clean === '/noun/') return { name: 'nouns' }
  if (clean.startsWith('/noun/')) {
    try {
      return {
        name: 'noun',
        noun: decodeURIComponent(clean.slice('/noun/'.length)),
      }
    } catch {
      return { name: 'nouns' }
    }
  }
  if (clean === '/pronouns') return { name: 'pronouns' }
  if (clean === '/pronouns/guide') return { name: 'pronounsGuide' }
  if (clean === '/articles') return { name: 'articles' }
  if (clean === '/articles/guide') return { name: 'articlesGuide' }
  // The old bridge URL stays valid and now opens the full section.
  if (clean === '/pronouns/articles') return { name: 'articles' }
  if (clean === '/article/') return { name: 'articles' }
  if (clean.startsWith('/article/')) {
    try {
      return {
        name: 'article',
        article: decodeURIComponent(clean.slice('/article/'.length)),
      }
    } catch {
      return { name: 'articles' }
    }
  }
  if (clean === '/pronoun/') return { name: 'pronouns' }
  if (clean.startsWith('/pronoun/')) {
    try {
      return {
        name: 'pronoun',
        pronoun: decodeURIComponent(clean.slice('/pronoun/'.length)),
      }
    } catch {
      return { name: 'pronouns' }
    }
  }
  if (clean === '/prepositions') return { name: 'prepositions' }
  if (clean === '/prepositions/guide') return { name: 'prepositionsGuide' }
  if (clean === '/preposition/') return { name: 'prepositions' }
  if (clean.startsWith('/preposition/')) {
    try {
      return {
        name: 'preposition',
        prep: decodeURIComponent(clean.slice('/preposition/'.length)),
      }
    } catch {
      return { name: 'prepositions' }
    }
  }
  if (clean === '/adverbs') return { name: 'adverbs' }
  if (clean === '/adverbs/guide') return { name: 'adverbsGuide' }
  if (clean === '/adverb/') return { name: 'adverbs' }
  if (clean.startsWith('/adverb/')) {
    try {
      return {
        name: 'adverb',
        adv: decodeURIComponent(clean.slice('/adverb/'.length)),
      }
    } catch {
      return { name: 'adverbs' }
    }
  }
  if (clean === '/conjunctions') return { name: 'conjunctions' }
  if (clean === '/conjunctions/guide') return { name: 'conjunctionsGuide' }
  if (clean === '/conjunction/') return { name: 'conjunctions' }
  if (clean.startsWith('/conjunction/')) {
    try {
      return {
        name: 'conjunction',
        konj: decodeURIComponent(clean.slice('/conjunction/'.length)),
      }
    } catch {
      return { name: 'conjunctions' }
    }
  }
  if (clean === '/encyclopedia') return { name: 'encyclopedia' }
  if (clean === '/encyclopedia/') return { name: 'encyclopedia' }
  if (clean === '/encyclopedia/guide') return { name: 'encyclopediaGuide' }
  if (clean.startsWith('/encyclopedia/scene/')) {
    try {
      return {
        name: 'encyclopediaScenario',
        scene: decodeURIComponent(clean.slice('/encyclopedia/scene/'.length)),
      }
    } catch {
      return { name: 'encyclopedia' }
    }
  }
  if (clean.startsWith('/encyclopedia/')) {
    try {
      return {
        name: 'encyclopediaEntry',
        entry: decodeURIComponent(clean.slice('/encyclopedia/'.length)),
      }
    } catch {
      return { name: 'encyclopedia' }
    }
  }
  if (clean === '/world' || clean === '/world/') return { name: 'world' }
  if (clean === '/saved') return { name: 'saved' }
  if (clean === '/sources') return { name: 'sources' }
  return { name: 'today' }
}

type RouterState = {
  f3iDepth?: number
  focusKey?: string
}

export type VerbFocus = { tenseId: string; person: number; form: string }

/**
 * A search hit such as gingst → gehen (du · Präteritum) asks the verb page to
 * open that exact row. The request lives in memory for one navigation only.
 */
let pendingVerbFocus: { inf: string; focus: VerbFocus } | null = null

export function setVerbFocus(inf: string, focus: VerbFocus): void {
  pendingVerbFocus = { inf, focus }
}

export function takeVerbFocus(inf: string): VerbFocus | null {
  if (!pendingVerbFocus || pendingVerbFocus.inf !== inf) return null
  const focus = pendingVerbFocus.focus
  pendingVerbFocus = null
  return focus
}

/** Reads the request without consuming it, so an effect re-run cannot lose it. */
export function peekVerbFocus(inf: string): VerbFocus | null {
  if (!pendingVerbFocus || pendingVerbFocus.inf !== inf) return null
  return pendingVerbFocus.focus
}

export function clearVerbFocus(inf: string): void {
  if (pendingVerbFocus?.inf === inf) pendingVerbFocus = null
}

const listeners = new Set<() => void>()

let current: Route = parseHash(
  typeof window === 'undefined' ? '' : window.location.hash,
)
/** In-app entries above the document the app was opened on. */
let depth = 0
/** Hash assignments we made that have not produced their hashchange yet. */
let pendingPushes = 0

function notify(): void {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function readState(): RouterState {
  if (typeof window === 'undefined') return {}
  const state: unknown = window.history.state
  return state && typeof state === 'object' ? (state as RouterState) : {}
}

function syncRoute(): void {
  if (typeof window === 'undefined') return
  current = parseHash(window.location.hash)
  notify()
}

/**
 * The card that opened a detail, addressed by the route it led to. Returning
 * from that route can therefore put focus back where the user left it, without
 * depending on which of popstate/hashchange the browser fires first.
 */
export function focusKeyForRoute(route: Route): string | null {
  switch (route.name) {
    case 'verb':
      return `verb:${route.inf}`
    case 'adjective':
      return `adjective:${route.adj}`
    case 'noun':
      return `noun:${route.noun}`
    case 'preposition':
      return `preposition:${route.prep}`
    case 'pronoun':
      return `pronoun:${route.pronoun}`
    case 'article':
      return `article:${route.article}`
    case 'adverb':
      return `adverb:${route.adv}`
    case 'conjunction':
      return `conjunction:${route.konj}`
    case 'encyclopediaEntry':
      return `entry:${route.entry}`
    case 'encyclopediaScenario':
      return `scenario:${route.scene}`
    default:
      return null
  }
}

if (typeof window !== 'undefined') {
  // A reload preserves history.state, but the document is a fresh entry point.
  // Restarting the depth at zero is what keeps Back from leaving K3 by accident
  // when the app was opened from a deep link.
  try {
    window.history.replaceState(
      { ...readState(), f3iDepth: 0, focusKey: undefined },
      '',
    )
  } catch {
    /* history can be restricted; the fallback path still works */
  }

  window.addEventListener('popstate', () => {
    const state = readState()
    // A traversal wins over a push still waiting for its hashchange.
    pendingPushes = 0
    depth = typeof state.f3iDepth === 'number' ? state.f3iDepth : 0
    syncRoute()
  })

  // One native hashchange per navigation keeps external integrations working;
  // the nested app navigations assign location.hash instead of pushing state.
  window.addEventListener('hashchange', () => {
    if (pendingPushes > 0) {
      pendingPushes -= 1
      depth += 1
      try {
        window.history.replaceState({ f3iDepth: depth }, '')
      } catch {
        /* depth stays in memory for this document */
      }
    }
    syncRoute()
  })

}

export function useRoute(): Route {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => current,
  )
}

export function go(path: string) {
  if (typeof window === 'undefined') return
  const next = `#${path}`
  if (window.location.hash === next) return
  try {
    // Annotate the entry we are leaving with its depth so Back can tell an
    // in-app step from leaving the document.
    window.history.replaceState({ ...readState(), f3iDepth: depth }, '')
  } catch {
    /* the hash still changes; only the depth annotation is lost */
  }
  pendingPushes += 1
  window.location.hash = path
}

/** Replace the current entry, leaving no history behind (used for fallbacks). */
export function replace(path: string) {
  if (typeof window === 'undefined') return
  const next = `#${path}`
  try {
    window.history.replaceState({ f3iDepth: depth }, '', next)
  } catch {
    window.location.hash = path
    return
  }
  syncRoute()
}

/**
 * Browser-style Back with an in-app guard: it only calls history.back() when
 * there is an earlier entry inside K3. A deep link opened from a chat or a
 * search result therefore returns to its section instead of leaving the app.
 */
export function goBack(fallback: string) {
  if (typeof window === 'undefined') return
  if (depth > 0) {
    window.history.back()
    return
  }
  replace(fallback)
}

