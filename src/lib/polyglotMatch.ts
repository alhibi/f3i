import type { PolyglotEntry, PolyglotLanguage } from './polyglotTypes'
import { shuffled, type RandomSource } from './polyglotQuiz'

/**
 * وصل الخيوط: a matching board. Each board lays a few Arabic phrases beside
 * the same number of translations pulled from rotating languages, so every
 * board speaks a different mix of the five.
 */
export const MATCH_PAIRS = 4
export const MATCH_BOARDS = 3
/** Longest translation a side card can carry before it stops fitting a column. */
export const MATCH_MAX_TEXT = 64

export type PolyglotMatchChoice = {
  entry: PolyglotEntry
  lang: PolyglotLanguage
  text: string
}

export type PolyglotMatchBoard = {
  /** The Arabic phrases on the right column, in fixed order. */
  prompts: PolyglotEntry[]
  /** The shuffled translations on the left column; the answer key is entry.id. */
  choices: PolyglotMatchChoice[]
}

/**
 * Builds the boards of one session: distinct phrases across the whole session,
 * a different language for each pair (walking through all five), unique short
 * translations inside each board and shuffled translations per board. When
 * the pool is thin or the text cap skips long lines, a board keeps the pairs
 * it could fill instead of failing.
 */
export function buildMatchSession(
  entries: readonly PolyglotEntry[],
  languages: readonly PolyglotLanguage[],
  pairCount: number = MATCH_PAIRS,
  boardCount: number = MATCH_BOARDS,
  rng: RandomSource = Math.random,
  maxText: number = MATCH_MAX_TEXT,
): PolyglotMatchBoard[] {
  if (entries.length === 0 || languages.length === 0) return []
  const safePairs = Math.max(1, Math.floor(pairCount))
  const safeBoards = Math.max(1, Math.floor(boardCount))
  const pool = shuffled(entries, rng)
  const langDeck = shuffled(languages, rng)
  const usedEntries = new Set<string>()
  const boards: PolyglotMatchBoard[] = []
  let entryCursor = 0
  let langCursor = 0

  for (let index = 0; index < safeBoards; index += 1) {
    const picks: PolyglotMatchChoice[] = []
    const usedTexts = new Set<string>()
    while (picks.length < safePairs && entryCursor < pool.length) {
      const entry = pool[entryCursor]
      entryCursor += 1
      if (!entry || usedEntries.has(entry.id)) continue
      let chosen: PolyglotMatchChoice | null = null
      for (let attempt = 0; attempt < langDeck.length; attempt += 1) {
        const lang = langDeck[(langCursor + attempt) % langDeck.length]
        const text = entry.tr[lang.id].text
        if (text.length > maxText || usedTexts.has(text)) continue
        chosen = { entry, lang, text }
        langCursor = (langCursor + attempt + 1) % langDeck.length
        break
      }
      if (!chosen) continue
      usedEntries.add(entry.id)
      usedTexts.add(chosen.text)
      picks.push(chosen)
    }
    // Keep whatever the pool can fill, even a one-pair board for tiny shelves.
    if (picks.length === 0) break
    boards.push({
      prompts: picks.map((pick) => pick.entry),
      choices: shuffled(picks, rng),
    })
  }
  return boards
}
