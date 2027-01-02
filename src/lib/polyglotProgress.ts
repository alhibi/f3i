import { useCallback, useState } from 'react'
import { previousDateKey } from './polyglotDaily'

/**
 * Local-only progress for the five-language studio. It lives in this browser's
 * localStorage under one key: no account, no server, no analytics.
 */
export const POLYGLOT_PROGRESS_KEY = 'f3i:polyglot:progress:v1'
export const QUIZ_LENGTH = 10
export const QUIZ_XP_CORRECT = 10
export const QUIZ_XP_FINISH = 20
export const QUIZ_XP_PERFECT = 30
export const FLASHCARD_XP = 5
export const MATCH_XP_PAIR = 4
export const MATCH_XP_BOARD = 10
export const MATCH_XP_PERFECT = 15

export type PolyglotProgress = {
  /** Experience points from quiz rounds, match boards and mastered flashcards. */
  xp: number
  /** Consecutive local days with a quiz round, a match board or a flashcard mark. */
  streak: number
  /** Local day key (YYYY-MM-DD) of the last recorded activity. */
  lastDay: string | null
  /** Entry ids the learner marked as known in the flashcard deck. */
  known: string[]
  /** Finished quiz rounds. */
  rounds: number
  /** Best quiz score kept as a fraction so any round length compares fairly. */
  best: number
  bestTotal: number
}

export function emptyPolyglotProgress(): PolyglotProgress {
  return {
    xp: 0,
    streak: 0,
    lastDay: null,
    known: [],
    rounds: 0,
    best: 0,
    bestTotal: 0,
  }
}

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/

function wholeNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : 0
}

/** Forgiving reader: bad or partial saved data falls back to a clean sheet. */
export function parsePolyglotProgress(raw: string | null): PolyglotProgress {
  const fallback = emptyPolyglotProgress()
  if (!raw) return fallback
  try {
    const data: unknown = JSON.parse(raw)
    if (!data || typeof data !== 'object') return fallback
    const value = data as Record<string, unknown>
    const best = wholeNumber(value.best)
    const bestTotal = Math.max(best, wholeNumber(value.bestTotal))
    const known = Array.isArray(value.known)
      ? Array.from(
          new Set(
            value.known.filter(
              (id): id is string => typeof id === 'string' && id.length > 0,
            ),
          ),
        )
      : []
    return {
      xp: wholeNumber(value.xp),
      streak: wholeNumber(value.streak),
      lastDay:
        typeof value.lastDay === 'string' && DAY_KEY.test(value.lastDay)
          ? value.lastDay
          : null,
      known,
      rounds: wholeNumber(value.rounds),
      best,
      bestTotal,
    }
  } catch {
    return fallback
  }
}

/** Same day keeps the streak; the next day adds one; a gap starts again at 1. */
export function touchStreak(
  progress: PolyglotProgress,
  today: string,
): PolyglotProgress {
  if (progress.lastDay === today) return progress
  const streak =
    progress.lastDay !== null && previousDateKey(today) === progress.lastDay
      ? progress.streak + 1
      : 1
  return { ...progress, streak, lastDay: today }
}

export type QuizOutcome = {
  progress: PolyglotProgress
  xpEarned: number
  bonus: number
  isBest: boolean
}

/**
 * Scores one finished round: 10 XP per correct answer, 20 for finishing,
 * 30 more for a perfect round. The best score is stored as a fraction.
 */
export function applyQuizRound(
  progress: PolyglotProgress,
  correct: number,
  total: number,
  today: string,
): QuizOutcome {
  const safeTotal = wholeNumber(total)
  const safeCorrect = Math.min(safeTotal, wholeNumber(correct))
  const bonus =
    safeTotal === 0
      ? 0
      : QUIZ_XP_FINISH + (safeCorrect === safeTotal ? QUIZ_XP_PERFECT : 0)
  const xpEarned = safeCorrect * QUIZ_XP_CORRECT + bonus
  const previousRatio =
    progress.bestTotal > 0 ? progress.best / progress.bestTotal : -1
  // A blank sheet has no record to beat, and a zero score never becomes one.
  const isBest =
    safeTotal > 0 && safeCorrect > 0 && safeCorrect / safeTotal > previousRatio
  const withDay = touchStreak(progress, today)
  return {
    progress: {
      ...withDay,
      xp: progress.xp + xpEarned,
      rounds: progress.rounds + 1,
      best: isBest ? safeCorrect : progress.best,
      bestTotal: isBest ? safeTotal : progress.bestTotal,
    },
    xpEarned,
    bonus,
    isBest,
  }
}

export type FlashcardOutcome = {
  progress: PolyglotProgress
  xpEarned: number
  isNew: boolean
}

/** Marking a card known pays 5 XP once; both answers keep the day streak. */
export function applyFlashcard(
  progress: PolyglotProgress,
  entryId: string,
  known: boolean,
  today: string,
): FlashcardOutcome {
  const alreadyKnown = progress.known.includes(entryId)
  const isNew = known && !alreadyKnown
  const withDay = touchStreak(progress, today)
  return {
    progress: {
      ...withDay,
      known: isNew ? [...withDay.known, entryId] : withDay.known,
      xp: progress.xp + (isNew ? FLASHCARD_XP : 0),
    },
    xpEarned: isNew ? FLASHCARD_XP : 0,
    isNew,
  }
}

export type MatchOutcome = {
  progress: PolyglotProgress
  xpEarned: number
  /** Board-finish bonus plus the clean-board bonus, when clean. */
  bonus: number
  isClean: boolean
}

/**
 * Scores one finished match board: 4 XP per matched pair, 10 for finishing
 * the board, and 15 more when no wrong pair was tried. It keeps the day
 * streak and leaves the quiz best score alone.
 */
export function applyMatchBoard(
  progress: PolyglotProgress,
  pairs: number,
  clean: boolean,
  today: string,
): MatchOutcome {
  const safePairs = wholeNumber(pairs)
  const isClean = clean && safePairs > 0
  const bonus = safePairs === 0 ? 0 : MATCH_XP_BOARD + (isClean ? MATCH_XP_PERFECT : 0)
  const xpEarned = safePairs * MATCH_XP_PAIR + bonus
  const withDay = touchStreak(progress, today)
  return {
    progress: { ...withDay, xp: progress.xp + xpEarned },
    xpEarned,
    bonus,
    isClean,
  }
}

export const POLYGLOT_RANKS = [
  { at: 0, title: 'أول خيط' },
  { at: 80, title: 'جامع الكلمات' },
  { at: 200, title: 'نسّاج اللغات' },
  { at: 400, title: 'سفير الخمس' },
  { at: 700, title: 'نجم الورشة' },
  { at: 1100, title: 'أسطورة الخمس' },
] as const

export type PolyglotRank = {
  level: number
  title: string
  floor: number
  nextAt: number | null
  nextTitle: string | null
  /** 0–100 fill of the bar toward the next rank. */
  pct: number
}

export function polyglotRank(xp: number): PolyglotRank {
  const safeXp = wholeNumber(xp)
  let index = 0
  for (let step = 0; step < POLYGLOT_RANKS.length; step += 1) {
    if (safeXp >= POLYGLOT_RANKS[step].at) index = step
  }
  const current = POLYGLOT_RANKS[index]
  const next = POLYGLOT_RANKS[index + 1] ?? null
  const pct = next
    ? Math.min(
        100,
        Math.round(((safeXp - current.at) / (next.at - current.at)) * 100),
      )
    : 100
  return {
    level: index + 1,
    title: current.title,
    floor: current.at,
    nextAt: next?.at ?? null,
    nextTitle: next?.title ?? null,
    pct,
  }
}

export function usePolyglotProgress(): {
  progress: PolyglotProgress
  commit: (next: PolyglotProgress) => void
} {
  const [progress, setProgress] = useState<PolyglotProgress>(() => {
    try {
      return parsePolyglotProgress(
        window.localStorage.getItem(POLYGLOT_PROGRESS_KEY),
      )
    } catch {
      return emptyPolyglotProgress()
    }
  })

  const commit = useCallback((next: PolyglotProgress) => {
    setProgress(next)
    try {
      window.localStorage.setItem(POLYGLOT_PROGRESS_KEY, JSON.stringify(next))
    } catch {
      /* private mode: progress still holds for this visit */
    }
  }, [])

  return { progress, commit }
}
