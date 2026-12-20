import { go, setVerbFocus, type VerbFocus } from './route'
import { haptic } from './speech'

function open(path: string) {
  haptic(6)
  go(path)
}

export function openVerb(inf: string, focus?: VerbFocus) {
  if (focus) setVerbFocus(inf, focus)
  open(`/verb/${encodeURIComponent(inf)}`)
}

export function openAdjective(id: string) {
  open(`/adjective/${encodeURIComponent(id)}`)
}

export function openNoun(id: string) {
  open(`/noun/${encodeURIComponent(id)}`)
}

export function openPronoun(kind: string) {
  open(`/pronoun/${encodeURIComponent(kind)}`)
}

export function openArticle(id: string) {
  open(`/article/${encodeURIComponent(id)}`)
}

export function openPreposition(id: string) {
  open(`/preposition/${encodeURIComponent(id)}`)
}

export function openAdverb(id: string) {
  open(`/adverb/${encodeURIComponent(id)}`)
}

export function openConjunction(id: string) {
  open(`/conjunction/${encodeURIComponent(id)}`)
}

export function openEncyclopediaEntry(id: string) {
  open(`/encyclopedia/${encodeURIComponent(id)}`)
}

export function openEncyclopediaScenario(id: string) {
  open(`/encyclopedia/scene/${encodeURIComponent(id)}`)
}
