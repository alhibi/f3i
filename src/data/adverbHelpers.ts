import type {
  AdverbCompare,
  AdverbContrast,
  AdverbGradation,
  AdverbMistake,
  AdverbPronominal,
  AdverbSense,
  AdverbStructure,
} from '../lib/adverbTypes'

/** One contextual use: Arabic meaning, German paraphrase, and an example. */
export const s = (
  ar: string,
  de: string,
  exDe: string,
  exAr: string,
  compare?: AdverbCompare,
): AdverbSense => ({
  ar,
  de,
  example: { de: exDe, ar: exAr },
  ...(compare ? { compare } : {}),
})

export const t = (pattern: string, ar: string): AdverbStructure => ({
  pattern,
  ar,
})

export const c = (other: string, diff: string): AdverbContrast => ({
  other,
  diff,
})

export const m = (wrong: string, right: string, why: string): AdverbMistake => ({
  wrong,
  right,
  why,
})

export const grade = (
  positive: string,
  comparative: string,
  superlative: string,
  note?: string,
): AdverbGradation => ({
  positive,
  comparative,
  superlative,
  ...(note ? { note } : {}),
})

export const pro = (
  thing: string,
  person: string,
  exDe: string,
  exAr: string,
  note?: string,
): AdverbPronominal => ({
  thing,
  person,
  example: { de: exDe, ar: exAr },
  ...(note ? { note } : {}),
})
