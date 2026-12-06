import type {
  PrepCaseKey,
  PrepCompare,
  PrepContraction,
  PrepContrast,
  PrepDomain,
  PrepExample,
  PrepGovernment,
  PrepMistake,
  PrepSense,
} from '../lib/prepTypes'

/** Example pair: German sentence and contextual Arabic translation. */
export const e = (de: string, ar: string): PrepExample => ({ de, ar })

/** One contextual use: a domain, an Arabic explanation, and a German paraphrase. */
export const s = (
  domain: PrepDomain,
  ar: string,
  de: string,
  exDe: string,
  exAr: string,
  compare?: PrepCompare,
): PrepSense => ({
  domain,
  ar,
  de,
  example: e(exDe, exAr),
  ...(compare ? { compare } : {}),
})

export const g = (
  kind: PrepGovernment['kind'],
  pattern: string,
  ar: string,
): PrepGovernment => ({ kind, pattern, ar })

export const c = (other: string, diff: string): PrepContrast => ({
  other,
  diff,
})

export const m = (wrong: string, right: string, why: string): PrepMistake => ({
  wrong,
  right,
  why,
})

export const k = (
  short: string,
  full: string,
  note?: string,
): PrepContraction => ({
  short,
  full,
  ...(note ? { note } : {}),
})

export const GROUP_ORDER: PrepCaseKey[] = ['wechsel', 'akk', 'dat', 'gen']
