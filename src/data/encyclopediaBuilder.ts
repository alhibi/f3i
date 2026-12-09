import type {
  EncyclopediaDomain,
  EncyclopediaDialogueLine,
  EncyclopediaEntry,
  EncyclopediaLevel,
  EncyclopediaRegister,
  EncyclopediaType,
} from '../lib/encyclopediaTypes'

/**
 * Compact row shape for the language-layer shelves (slang, synonyms,
 * antonyms, acronyms, everyday speech). The builder expands every row into a
 * full entry, so no shelf can omit examples, dialogue, a variant or the
 * fixed-usage note the validator requires.
 */
export type CompactRow = {
  id: string
  de: string
  ar: string
  literal?: string
  /** Communicative function. */
  fn: string
  s: string[]
  r: EncyclopediaRegister
  t: string
  l: EncyclopediaLevel
  d: EncyclopediaDomain[]
  g: string
  f: string
  v: string
  vn: string
  x: string
  xa: string
  x2?: string
  x2a?: string
  a: string
  aa: string
  b: string
  ba: string
  a2?: string
  a2a?: string
  b2?: string
  b2a?: string
  c?: string
  ca?: string
  d2?: string
  d2a?: string
  contrasts?: { other: string; diff: string }[]
  mistake?: { wrong: string; right: string; why: string }
  regional?: string
  time?: string
  note?: string
  tags: string[]
}

export function buildEntry(
  type: EncyclopediaType,
  row: CompactRow,
): EncyclopediaEntry {
  const dialogue: EncyclopediaDialogueLine[] = [
    { speaker: 'A', de: row.a, ar: row.aa },
    { speaker: 'B', de: row.b, ar: row.ba },
  ]
  if (row.a2 && row.a2a) {
    dialogue.push({ speaker: 'A', de: row.a2, ar: row.a2a })
  }
  if (row.b2 && row.b2a) {
    dialogue.push({ speaker: 'B', de: row.b2, ar: row.b2a })
  }
  if (row.c && row.ca) dialogue.push({ speaker: 'C', de: row.c, ar: row.ca })
  if (row.d2 && row.d2a) {
    dialogue.push({ speaker: 'D', de: row.d2, ar: row.d2a })
  }

  return {
    id: row.id,
    type,
    de: row.de,
    ar: row.ar,
    ...(row.literal ? { literal: row.literal } : {}),
    function: row.fn,
    situations: row.s,
    register: row.r,
    tone: row.t,
    level: row.l,
    domains: row.d,
    grammar: row.g,
    fixed: row.f,
    variants: [{ form: row.v, note: row.vn }],
    examples: [
      { de: row.x, ar: row.xa },
      ...(row.x2 && row.x2a ? [{ de: row.x2, ar: row.x2a }] : []),
    ],
    dialogue,
    ...(row.contrasts ? { contrasts: row.contrasts } : {}),
    ...(row.mistake ? { mistake: row.mistake } : {}),
    ...(row.regional ? { regional: row.regional } : {}),
    ...(row.time ? { time: row.time } : {}),
    ...(row.note ? { note: row.note } : {}),
    tags: row.tags,
  }
}

export const slangEntry = (row: CompactRow) => buildEntry('slang', row)
export const synonymEntry = (row: CompactRow) => buildEntry('synonym', row)
export const antonymEntry = (row: CompactRow) => buildEntry('antonym', row)
export const acronymEntry = (row: CompactRow) => buildEntry('acronym', row)
export const wordEntry = (row: CompactRow) => buildEntry('word', row)
export const contrastEntry = (row: CompactRow) => buildEntry('contrast', row)
export const fixedEntry = (row: CompactRow) => buildEntry('fixed', row)
export const idiomEntry = (row: CompactRow) => buildEntry('idiom', row)
export const redemittelEntry = (row: CompactRow) => buildEntry('redemittel', row)
