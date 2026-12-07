import { useEffect, useState } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'saved' }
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
  | { name: 'verb'; inf: string }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#/, '')
  if (clean.startsWith('/verb/')) {
    try {
      return { name: 'verb', inf: decodeURIComponent(clean.slice('/verb/'.length)) }
    } catch {
      return { name: 'home' }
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
  if (clean === '/saved') return { name: 'saved' }
  return { name: 'home' }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(typeof window === 'undefined' ? '' : window.location.hash),
  )

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function go(path: string) {
  const next = `#${path}`
  if (window.location.hash === next) return
  window.location.hash = path
}

export function goBack() {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    go('/')
  }
}
