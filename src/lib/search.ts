import { normalize, normalizeTranslit } from './text'

const GERMAN_ARTICLES = new Set([
  'der',
  'die',
  'das',
  'den',
  'dem',
  'des',
  'ein',
  'eine',
  'einen',
  'einem',
  'einer',
  'eines',
])

const ARABIC_ARTICLE = 'ال'
const ARABIC_PREFIXES = ['بال', 'وال', 'فال', 'كال']

type Lane = {
  text: string
  compact: string
}

type QueryLane = {
  phrase: string
  compact: string
  /** Every token with its accepted spellings; each group must match once. */
  tokens: string[][]
}

export type SearchQuery = {
  raw: string
  empty: boolean
  base: QueryLane
  translit: QueryLane
}

type Field = {
  base: Lane
  translit: Lane
}

type Indexed<T> = {
  value: T
  head: Field[]
  body: Field[]
  headLength: number
  order: number
}

export type SearchSource<T> = {
  value: T
  /** Exact names: headword, article forms, principal parts, gloss. */
  head: string[]
  /** Everything else the item should be found by. */
  body?: string[]
}

export type SearchIndex<T> = {
  search(query: string): T[]
  /** True when one text matches the query, for highlighting form chips. */
  matches(text: string, query: string): boolean
}

function compact(value: string): string {
  return value.replace(/[^\p{L}\p{N}]+/gu, '')
}

function baseLane(value: string): Lane {
  const text = normalize(value)
  return { text, compact: compact(text) }
}

function translitLane(value: string): Lane {
  const text = normalizeTranslit(value)
  return { text, compact: compact(text) }
}

function makeField(value: string): Field {
  return { base: baseLane(value), translit: translitLane(value) }
}

/**
 * Arabic attaches the article and common prepositions to the word:
 * الموعد، بالموعد، للموعد. Each spelling is allowed, never required, so a
 * bare query and an article-bearing query reach the same entry.
 */
function tokenVariants(token: string): string[] {
  const variants: string[] = [token]
  const add = (value: string) => {
    if (value.length >= 2 && !variants.includes(value)) variants.push(value)
  }

  if (token.startsWith(ARABIC_ARTICLE) && token.length >= 5) {
    add(token.slice(ARABIC_ARTICLE.length))
  }
  for (const prefix of ARABIC_PREFIXES) {
    if (token.startsWith(prefix) && token.length >= prefix.length + 3) {
      add(token.slice(prefix.length))
    }
  }
  if (token.startsWith('لل') && token.length >= 5) {
    add(ARABIC_ARTICLE + token.slice(2))
  }
  // A prefix such as بال can hide the article: بالموعد → الموعد → موعد.
  for (let index = 0; index < variants.length; index += 1) {
    const variant = variants[index]
    if (variant.startsWith(ARABIC_ARTICLE) && variant.length >= 5) {
      add(variant.slice(ARABIC_ARTICLE.length))
    }
  }
  return variants
}

function planLane(phrase: string): QueryLane {
  const words = phrase ? phrase.split(' ') : []
  let required = words
  if (words.length > 1) {
    // "der Termin" should not fail when the entry stores only "Termin".
    const content = words.filter((word) => !GERMAN_ARTICLES.has(word))
    if (content.length > 0) required = content
  }
  return {
    phrase,
    compact: compact(phrase),
    tokens: required
      .filter((word) => word.length > 0)
      .map(tokenVariants),
  }
}

export function planQuery(raw: string): SearchQuery {
  const base = planLane(normalize(raw))
  const translit = planLane(normalizeTranslit(raw))
  return {
    raw,
    empty: base.phrase.length === 0 && translit.phrase.length === 0,
    base,
    translit,
  }
}

function isWordCode(code: number): boolean {
  return (
    (code >= 48 && code <= 57) ||
    (code >= 97 && code <= 122) ||
    (code >= 0x00c0 && code <= 0x024f) ||
    (code >= 0x0600 && code <= 0x06ff)
  )
}

/** The first index where the needle begins a word, or -1. */
function wordPosition(text: string, needle: string): number {
  let index = text.indexOf(needle)
  while (index >= 0) {
    if (index === 0 || !isWordCode(text.charCodeAt(index - 1))) return index
    index = text.indexOf(needle, index + 1)
  }
  return -1
}

function laneScore(field: Lane, query: QueryLane): number {
  let score = 0
  if (query.phrase.length > 0) {
    if (field.text === query.phrase) score = 1400
    else if (wordPosition(field.text, query.phrase) >= 0) score = 1000
    else if (field.text.includes(query.phrase)) score = 800
    else if (
      query.compact.length >= 3 &&
      field.compact.includes(query.compact)
    ) {
      score = 700
    }
  }

  if (query.tokens.length === 0) return score

  for (const variants of query.tokens) {
    let best = -1
    for (const variant of variants) {
      const at = wordPosition(field.text, variant)
      let value = -1
      if (at === 0 && field.text.length === variant.length) {
        // The field *is* an accepted spelling of the word. This must beat a
        // longer phrase that merely starts with the query (الموعد يناسبني),
        // otherwise a sentence outranks the word that translates the query.
        value = 1200
      } else if (at === 0) {
        value = 95
      } else if (at > 0) {
        value = 75
      } else if (field.text.includes(variant)) {
        value = 35
      } else if (
        variant.length >= 3 &&
        field.compact.includes(variant)
      ) {
        value = 20
      }
      if (value > best) best = value
    }
    // Every meaningful token must appear: "Termin Arzt" is an AND, not an OR.
    if (best < 0) return -1
    score += best
  }
  return score
}

function fieldScore(field: Field, query: SearchQuery): number {
  return Math.max(
    laneScore(field.base, query.base),
    laneScore(field.translit, query.translit),
  )
}

function textScore(text: string, query: SearchQuery): number {
  return fieldScore(makeField(text), query)
}

/**
 * Build the index once at module load. Head fields outrank body fields, so an
 * exact headword wins over an example that happens to contain the word.
 */
export function createSearchIndex<T>(sources: SearchSource<T>[]): SearchIndex<T> {
  const entries: Indexed<T>[] = sources.map((source, order) => {
    const headValues = (
      source.head.length > 0 ? source.head : (source.body ?? [])
    ).filter((value) => value.trim().length > 0)
    const bodyValues = (source.body ?? []).filter(
      (value) => value.trim().length > 0,
    )
    const headLength = headValues.reduce(
      (min, value) => Math.min(min, normalize(value).length),
      Number.POSITIVE_INFINITY,
    )
    return {
      value: source.value,
      head: headValues.map(makeField),
      body: bodyValues.map(makeField),
      headLength: Number.isFinite(headLength) ? headLength : 0,
      order,
    }
  })

  function search(raw: string): T[] {
    const query = planQuery(raw)
    if (query.empty) return entries.map((entry) => entry.value)

    const hits: { entry: Indexed<T>; score: number }[] = []
    for (const entry of entries) {
      let head = -1
      for (const field of entry.head) {
        const score = fieldScore(field, query)
        if (score > head) head = score
      }
      let body = -1
      for (const field of entry.body) {
        const score = fieldScore(field, query)
        if (score > body) body = score
      }
      if (body >= 0) body *= 0.35
      const score = Math.max(head, body)
      if (score >= 0) hits.push({ entry, score })
    }

    hits.sort(
      (left, right) =>
        right.score - left.score ||
        left.entry.headLength - right.entry.headLength ||
        left.entry.order - right.entry.order,
    )
    return hits.map((hit) => hit.entry.value)
  }

  function matches(text: string, raw: string): boolean {
    const query = planQuery(raw)
    if (query.empty) return true
    return textScore(text, query) >= 0
  }

  return { search, matches }
}

/** Standalone predicate for the few screens that show matched form chips. */
export function textMatches(text: string, raw: string): boolean {
  const query = planQuery(raw)
  if (query.empty) return true
  return textScore(text, query) >= 0
}
