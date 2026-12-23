import { VERBS } from '../data/verbs'
import { conjugationForms, PERSONS } from './grammar'
import {
  reflexiveAlternative,
  reflexiveForm,
  reflexiveImperative,
  verbLemma,
} from './reflexive'
import { normalize, normalizeTranslit } from './text'
import type { Verb } from './types'

/**
 * The reverse conjugation index: every form the app displays points back to
 * its verb, tense and person. It is built from the same generators that draw
 * the conjugation cards, so a form cannot exist on screen and be missing here.
 */
export type VerbFormMatch = {
  verb: Verb
  /** The displayed German form, exactly as the card shows it. */
  form: string
  tenseId: string
  tenseName: string
  tenseAr: string
  /** 0–5 for a personal row; null for the imperative. */
  person: number | null
  /** ich, du, er/sie/es … or du/ihr/Sie for the imperative. */
  personDe: string | null
  /** The periphrastic würde alternative displayed under K II. */
  alternative?: boolean
  /** Imperative key when person is null. */
  imperative?: 'du' | 'ihr' | 'sie'
}

const SUBJECT_PREFIX = /^(ich|du|er|sie|es|wir|ihr)\s+/
const IMPERATIVE_LABEL: Record<'du' | 'ihr' | 'sie', string> = {
  du: 'du',
  ihr: 'ihr',
  sie: 'Sie',
}
const VERB_ORDER = new Map(VERBS.map((verb, index) => [verb.inf, index]))

type FormIndex = {
  /** base folded key → matches */
  base: Map<string, VerbFormMatch[]>
}

let cachedIndex: FormIndex | null = null

function add(
  bucket: Map<string, VerbFormMatch[]>,
  key: string,
  match: VerbFormMatch,
) {
  if (!key) return
  const existing = bucket.get(key)
  if (!existing) {
    bucket.set(key, [match])
    return
  }
  if (
    existing.some(
      (item) =>
        item.verb.inf === match.verb.inf &&
        item.form === match.form &&
        item.tenseId === match.tenseId &&
        item.person === match.person &&
        item.imperative === match.imperative &&
        Boolean(item.alternative) === Boolean(match.alternative),
    )
  ) {
    return
  }
  existing.push(match)
}

function buildIndex(): FormIndex {
  const base = new Map<string, VerbFormMatch[]>()
  const addForm = (match: VerbFormMatch) => {
    const keys = new Set([
      normalize(match.form),
      normalizeTranslit(match.form),
    ])
    for (const key of keys) add(base, key, match)
  }

  for (const verb of VERBS) {
    const { tenses, imperative } = conjugationForms(verb)
    for (const tense of tenses) {
      tense.forms.forEach((raw, person) => {
        addForm({
          verb,
          form: reflexiveForm(verb, raw, person),
          tenseId: tense.id,
          tenseName: tense.name,
          tenseAr: tense.ar,
          person,
          personDe: PERSONS[person].de,
        })
        if (tense.alt) {
          addForm({
            verb,
            form: reflexiveAlternative(verb, tense.alt, person),
            tenseId: tense.id,
            tenseName: tense.name,
            tenseAr: tense.ar,
            person,
            personDe: PERSONS[person].de,
            alternative: true,
          })
        }
      })
    }
    if (imperative) {
      for (const key of ['du', 'ihr', 'sie'] as const) {
        addForm({
          verb,
          form: reflexiveImperative(verb, imperative[key], key),
          tenseId: 'imperative',
          tenseName: 'Imperativ',
          tenseAr: 'صيغة الأمر',
          person: null,
          personDe: IMPERATIVE_LABEL[key],
          imperative: key,
        })
      }
    }
  }

  return { base }
}

function getIndex(): FormIndex {
  if (!cachedIndex) cachedIndex = buildIndex()
  return cachedIndex
}

function lookupKeys(raw: string): string[] {
  const trimmed = raw.trim().replace(/[.!?؟]+$/u, '')
  const withoutSubject = trimmed.replace(SUBJECT_PREFIX, '')
  const keys = new Set<string>()
  for (const value of [trimmed, withoutSubject]) {
    if (!value) continue
    keys.add(normalize(value))
    keys.add(normalizeTranslit(value))
  }
  return [...keys].filter(Boolean)
}

function rawCandidates(raw: string): string[] {
  const trimmed = raw.trim().replace(/[.!?؟]+$/u, '').toLowerCase()
  return [trimmed, trimmed.replace(SUBJECT_PREFIX, '')]
}

function sortMatches(
  matches: VerbFormMatch[],
  raw: string,
): VerbFormMatch[] {
  const wanted = rawCandidates(raw)
  const exact = (match: VerbFormMatch) =>
    wanted.includes(match.form.toLowerCase()) ? 0 : 1
  return matches.sort((left, right) => {
    // An umlaut-free query such as „fuhren“ must put fahren (fuhren) before
    // führen (führen), even though both fold to the same base key.
    const spelling = exact(left) - exact(right)
    if (spelling !== 0) return spelling
    const order =
      (VERB_ORDER.get(left.verb.inf) ?? 0) - (VERB_ORDER.get(right.verb.inf) ?? 0)
    if (order !== 0) return order
    if (Boolean(left.alternative) !== Boolean(right.alternative)) {
      return left.alternative ? 1 : -1
    }
    return (left.person ?? 0) - (right.person ?? 0)
  })
}

/** All form rows that match the query exactly, verb by verb in shelf order. */
export function lookupVerbForms(raw: string): VerbFormMatch[] {
  if (!raw.trim()) return []
  const { base } = getIndex()
  const seen = new Set<string>()
  const hits: VerbFormMatch[] = []
  for (const key of lookupKeys(raw)) {
    const bucket = base.get(key)
    if (!bucket) continue
    for (const match of bucket) {
      const id = `${match.verb.inf}|${match.form}|${match.tenseId}|${match.person}|${match.imperative ?? ''}|${match.alternative ? 'alt' : ''}`
      if (seen.has(id)) continue
      seen.add(id)
      hits.push(match)
    }
  }
  return sortMatches(hits, raw)
}

/** A short explanation of why a result appeared: «du · الماضي البسيط (Präteritum)». */
export function describeFormMatch(match: VerbFormMatch): string {
  const who = match.personDe ?? ''
  const tense = `${match.tenseAr} (${match.tenseName})`
  return who ? `${who} · ${tense}` : tense
}

/** A single-line summary of the distinct persons for one tense/form. */
export function summarizeFormMatches(matches: VerbFormMatch[]): string {
  if (matches.length === 0) return ''
  const first = matches.find((item) => !item.alternative) ?? matches[0]
  const persons: string[] = []
  for (const match of matches) {
    if (
      match.tenseId !== first.tenseId ||
      Boolean(match.alternative) !== Boolean(first.alternative)
    ) {
      continue
    }
    if (match.personDe && !persons.includes(match.personDe)) {
      persons.push(match.personDe)
    }
  }
  const who = first.imperative ? (first.personDe ?? '') : persons.join(' / ')
  const tense = `${first.tenseAr} (${first.tenseName})`
  const prefix = first.alternative ? 'بديل: ' : ''
  return `${prefix}${who} · ${tense}`
}

/** First (non-alternative when possible) row to open in the verb page. */
export function primaryFormMatch(matches: VerbFormMatch[]): VerbFormMatch | undefined {
  return matches.find((item) => !item.alternative) ?? matches[0]
}

/** Levenshtein distance, capped for short word suggestions. */
function editDistance(left: string, right: string): number {
  const a = [...left]
  const b = [...right]
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i]
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost,
      )
    }
    previous = current
  }
  return previous[b.length]
}

/**
 * Closest infinitives for a misspelling such as «gehn» → gehen. A prefix or
 * contained fragment ranks before an edit-distance neighbour; nothing is
 * invented when no verb is close.
 */
export function suggestVerbInfinitives(raw: string, limit = 4): Verb[] {
  const query = normalize(raw.trim().replace(SUBJECT_PREFIX, ''))
  if (query.length < 2) return []
  const ranked: { verb: Verb; score: number; order: number }[] = []
  VERBS.forEach((verb, order) => {
    const names = [...new Set([normalize(verb.inf), normalize(verbLemma(verb))])]
    let best = Number.POSITIVE_INFINITY
    for (const name of names) {
      if (name === query) {
        best = Math.min(best, 0)
      } else if (name.startsWith(query)) {
        best = Math.min(best, 0.5 + (name.length - query.length) * 0.01)
      } else if (query.length >= 3 && name.includes(query)) {
        best = Math.min(best, 2 + (name.length - query.length) * 0.01)
      } else {
        const distance = editDistance(query, name)
        const allowed = query.length <= 4 ? 1 : query.length <= 6 ? 2 : 3
        if (distance <= allowed) best = Math.min(best, 1 + distance)
      }
    }
    if (Number.isFinite(best)) ranked.push({ verb, score: best, order })
  })
  ranked.sort((left, right) => left.score - right.score || left.order - right.order)
  return ranked.slice(0, limit).map((item) => item.verb)
}
