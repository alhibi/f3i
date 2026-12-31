import type {
  PolyglotEntry,
  PolyglotLanguage,
} from './polyglotTypes'
import { QUIZ_LENGTH } from './polyglotProgress'

/** Three ways to ask the same shelf: Arabic → language, language → Arabic, pronunciation → language. */
export type PolyglotQuizKind = 'ar-to-lang' | 'lang-to-ar' | 'say-to-lang'

export type PolyglotQuizOption = {
  entryId: string
  text: string
}

export type PolyglotQuizQuestion = {
  kind: PolyglotQuizKind
  entry: PolyglotEntry
  lang: PolyglotLanguage
  /** What the question asks, in Arabic. */
  ask: string
  /** The prompt the learner reads. */
  prompt: string
  /** Pronunciation under a foreign-script prompt, when there is one. */
  promptSay: string | null
  options: PolyglotQuizOption[]
  answer: number
}

export type RandomSource = () => number

export const POLYGLOT_QUIZ_KINDS: readonly PolyglotQuizKind[] = [
  'ar-to-lang',
  'lang-to-ar',
  'say-to-lang',
]

/** Fisher–Yates shuffle that leaves the input untouched. */
export function shuffled<T>(
  items: readonly T[],
  rng: RandomSource = Math.random,
): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

export function quizAsk(kind: PolyglotQuizKind, lang: PolyglotLanguage): string {
  switch (kind) {
    case 'ar-to-lang':
      return `اختر الترجمة ${lang.arName} الصحيحة.`
    case 'lang-to-ar':
      return 'ما العبارة العربية المقابلة؟'
    case 'say-to-lang':
      return `أي ترجمة ${lang.arName.replace(/^ال/, '')} تُقرأ هكذا؟`
  }
}

function optionText(
  kind: PolyglotQuizKind,
  entry: PolyglotEntry,
  lang: PolyglotLanguage,
): string {
  return kind === 'lang-to-ar' ? entry.ar : entry.tr[lang.id].text
}

/**
 * Builds one round: distinct phrases, a balanced mix of the three question
 * kinds and the five languages, and four unique options per question.
 */
export function buildQuiz(
  entries: readonly PolyglotEntry[],
  languages: readonly PolyglotLanguage[],
  count: number = QUIZ_LENGTH,
  rng: RandomSource = Math.random,
): PolyglotQuizQuestion[] {
  if (entries.length === 0 || languages.length === 0 || count <= 0) return []
  const pool = shuffled(entries, rng)
  const picks = pool.slice(0, Math.min(Math.floor(count), pool.length))
  const kinds = shuffled(POLYGLOT_QUIZ_KINDS, rng)
  const langs = shuffled(languages, rng)
  return picks.map((entry, index) => {
    const kind = kinds[index % kinds.length]
    const lang = langs[index % langs.length]
    const translation = entry.tr[lang.id]
    const correctText = optionText(kind, entry, lang)
    const prompt =
      kind === 'lang-to-ar'
        ? translation.text
        : kind === 'say-to-lang'
          ? translation.say
          : entry.ar
    const promptSay = kind === 'lang-to-ar' ? translation.say : null

    const used = new Set([correctText])
    const distractors: PolyglotQuizOption[] = []
    for (const other of pool) {
      if (distractors.length >= 3) break
      if (other.id === entry.id) continue
      const text = optionText(kind, other, lang)
      if (used.has(text)) continue
      used.add(text)
      distractors.push({ entryId: other.id, text })
    }
    const options = shuffled(
      [{ entryId: entry.id, text: correctText }, ...distractors],
      rng,
    )
    const answer = options.findIndex((option) => option.entryId === entry.id)
    return {
      kind,
      entry,
      lang,
      ask: quizAsk(kind, lang),
      prompt,
      promptSay,
      options,
      answer,
    }
  })
}
