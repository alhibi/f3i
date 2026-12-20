import type { SavedItem, SavedKind } from './storage'

/**
 * Resolving a saved row needs a data dictionary. Each dictionary is imported
 * on demand for the kinds that are actually on the shelf, so opening an empty
 * or one-kind shelf never downloads the whole encyclopedia.
 */
export type SavedRow = {
  item: SavedItem
  title: string
  gloss: string
  meta: string
  path: string
  ltr: boolean
}

type RowContent = Omit<SavedRow, 'item'>
type Resolver = (id: string) => RowContent | null

async function loadResolver(kind: SavedKind): Promise<Resolver> {
  switch (kind) {
    case 'verb': {
      const { getVerb } = await import('../data/verbs')
      return (id) => {
        const verb = getVerb(id)
        if (!verb) return null
        return {
          title: verb.inf,
          gloss: verb.ar,
          meta: verb.level,
          path: `/verb/${encodeURIComponent(verb.inf)}`,
          ltr: true,
        }
      }
    }
    case 'noun': {
      const { getNoun } = await import('../data/nouns')
      return (id) => {
        const noun = getNoun(id)
        if (!noun) return null
        return {
          title: `${noun.article} ${noun.lemma}`,
          gloss: noun.ar,
          meta: noun.level,
          path: `/noun/${encodeURIComponent(noun.id)}`,
          ltr: true,
        }
      }
    }
    case 'adjective': {
      const { getAdjective } = await import('../data/adjectives')
      return (id) => {
        const adjective = getAdjective(id)
        if (!adjective) return null
        return {
          title: adjective.id,
          gloss: adjective.ar,
          meta: adjective.level,
          path: `/adjective/${encodeURIComponent(adjective.id)}`,
          ltr: true,
        }
      }
    }
    case 'article': {
      const { getArticleCategory } = await import('../data/articles')
      return (id) => {
        const article = getArticleCategory(id)
        if (!article) return null
        return {
          title: article.de,
          gloss: article.ar,
          meta: article.level,
          path: `/article/${encodeURIComponent(article.id)}`,
          ltr: true,
        }
      }
    }
    case 'pronoun': {
      const { getPronounCategory } = await import('../data/pronouns')
      return (id) => {
        const pronoun = getPronounCategory(id)
        if (!pronoun) return null
        return {
          title: pronoun.de,
          gloss: pronoun.ar,
          meta: pronoun.level,
          path: `/pronoun/${encodeURIComponent(pronoun.id)}`,
          ltr: true,
        }
      }
    }
    case 'preposition': {
      const { getPreposition } = await import('../data/prepositions')
      return (id) => {
        const prep = getPreposition(id)
        if (!prep) return null
        return {
          title: prep.lemma,
          gloss: prep.gloss,
          meta: prep.level,
          path: `/preposition/${encodeURIComponent(prep.id)}`,
          ltr: true,
        }
      }
    }
    case 'adverb': {
      const { getAdverb } = await import('../data/adverbs')
      return (id) => {
        const adverb = getAdverb(id)
        if (!adverb) return null
        return {
          title: adverb.lemma,
          gloss: adverb.gloss,
          meta: adverb.level,
          path: `/adverb/${encodeURIComponent(adverb.id)}`,
          ltr: true,
        }
      }
    }
    case 'conjunction': {
      const { getConjunction } = await import('../data/conjunctions')
      return (id) => {
        const conjunction = getConjunction(id)
        if (!conjunction) return null
        return {
          title: conjunction.lemma,
          gloss: conjunction.gloss,
          meta: conjunction.level,
          path: `/conjunction/${encodeURIComponent(conjunction.id)}`,
          ltr: true,
        }
      }
    }
    case 'encyclopedia': {
      const { getEncyclopediaEntry } = await import('../data/encyclopedia')
      return (id) => {
        const entry = getEncyclopediaEntry(id)
        if (!entry) return null
        return {
          title: entry.de,
          gloss: entry.ar,
          meta: entry.level,
          path: `/encyclopedia/${encodeURIComponent(entry.id)}`,
          ltr: true,
        }
      }
    }
    case 'scenario': {
      const { getEncyclopediaScenario } = await import('../data/encyclopedia')
      return (id) => {
        const scenario = getEncyclopediaScenario(id)
        if (!scenario) return null
        return {
          title: scenario.titleDe,
          gloss: scenario.title,
          meta: scenario.level,
          path: `/encyclopedia/scene/${encodeURIComponent(scenario.id)}`,
          ltr: true,
        }
      }
    }
  }
}

export type SavedResolution = {
  rows: SavedRow[]
  unresolved: SavedItem[]
}

/**
 * Resolved content is immutable for the life of the page, so it is cached by
 * kind:id. Removing or undoing an item then re-renders from the cache without
 * flashing a loading placeholder, unmounting the list or losing focus.
 */
const CONTENT_CACHE = new Map<string, RowContent | null>()

function cacheKey(item: SavedItem): string {
  return `${item.kind}:${item.id}`
}

function collectResolution(items: SavedItem[]): SavedResolution {
  const rows: SavedRow[] = []
  const unresolved: SavedItem[] = []
  for (const item of items) {
    const content = CONTENT_CACHE.get(cacheKey(item)) ?? null
    if (content) rows.push({ item, ...content })
    else unresolved.push(item)
  }
  return { rows, unresolved }
}

/**
 * Synchronous resolution when every item is already cached. Returns null
 * while any item still needs its dictionary loaded.
 */
export function resolveSavedRowsCached(
  items: SavedItem[],
): SavedResolution | null {
  for (const item of items) {
    if (!CONTENT_CACHE.has(cacheKey(item))) return null
  }
  return collectResolution(items)
}

/**
 * Resolves items in shelf order. An item whose dictionary has no matching id
 * comes back in `unresolved` instead of disappearing silently. Only kinds
 * with an uncached item are imported.
 */
export async function resolveSavedRows(
  items: SavedItem[],
): Promise<SavedResolution> {
  const missingKinds = new Set<SavedKind>()
  for (const item of items) {
    if (!CONTENT_CACHE.has(cacheKey(item))) missingKinds.add(item.kind)
  }
  if (missingKinds.size > 0) {
    const entries = await Promise.all(
      [...missingKinds].map(async (kind) => [kind, await loadResolver(kind)] as const),
    )
    const resolvers = new Map<SavedKind, Resolver>(entries)
    for (const item of items) {
      const key = cacheKey(item)
      if (CONTENT_CACHE.has(key)) continue
      const content = resolvers.get(item.kind)?.(item.id) ?? null
      CONTENT_CACHE.set(key, content)
    }
  }
  return collectResolution(items)
}
