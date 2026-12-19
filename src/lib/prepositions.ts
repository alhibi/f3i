import type {
  Preposition,
  PrepCaseKey,
  PrepContraction,
  PrepDomain,
} from './prepTypes'
import { num } from './text'

export const PREP_CASE: Record<
  PrepCaseKey,
  { de: string; short: string; ar: string; hint: string }
> = {
  wechsel: {
    de: 'Wechselpräposition',
    short: 'Wechsel',
    ar: 'حالة متغيرة',
    hint: 'Dativ للموقع، Akkusativ للاتجاه',
  },
  akk: {
    de: 'Akkusativ',
    short: 'Akkusativ',
    ar: 'النصب',
    hint: 'الأصل النصب: الهدف أو الاتجاه أو الامتداد أو المعارضة',
  },
  dat: {
    de: 'Dativ',
    short: 'Dativ',
    ar: 'الجر',
    hint: 'الأصل الداتيف: الموقع أو المصدر أو الوسيلة أو مصدر القول',
  },
  gen: {
    de: 'Genitiv',
    short: 'Genitiv',
    ar: 'الإضافة',
    hint: 'الأصل الإضافة: السبب أو النطاق أو الاستثناء أو البدل',
  },
}

export const PREP_CASE_ORDER: PrepCaseKey[] = [
  'wechsel',
  'akk',
  'dat',
  'gen',
]

export const PREP_DOMAIN: Record<PrepDomain, { de: string; ar: string }> = {
  local: { de: 'lokal', ar: 'مكان' },
  temporal: { de: 'temporal', ar: 'زمان' },
  causal: { de: 'kausal', ar: 'سبب' },
  modal: { de: 'modal', ar: 'وسيلة وأسلوب' },
  final: { de: 'final', ar: 'غرض' },
  concessive: { de: 'konzessiv', ar: 'تنازل' },
  other: { de: 'relational', ar: 'علاقة' },
}

export const PREP_GROUP_META: Record<
  PrepCaseKey,
  { de: string; title: string; sub: string }
> = {
  wechsel: {
    de: 'Wechselpräpositionen',
    title: 'الحروف المتغيرة',
    sub: 'تسعة حروف تتغير حالتها بحسب السؤال: Dativ للموقع، وAkkusativ للاتجاه. الفعل والسياق يحددان، لا الحرف وحده.',
  },
  akk: {
    de: 'Akkusativ',
    title: 'حروف النصب',
    sub: 'الأصل النصب، وغالبًا علاقة مباشرة بالهدف أو الاتجاه أو ما لا يمكن تجاوزه، أو المعارضة؛ وبعض الحروف لها استعمالات شاذة.',
  },
  dat: {
    de: 'Dativ',
    title: 'حروف الداتيف',
    sub: 'الأصل الداتيف، ويغطي الموقع والمصدر والوسيلة والزمن المفتوح، ومصادر القول والمطابقة؛ وبعضها يقبل Genitiv.',
  },
  gen: {
    de: 'Genitiv',
    title: 'حروف الجر بالإضافة',
    sub: 'الأصل الإضافة، وأكثرها كتابي أو رسمي: سبب، نطاق، استثناء، موقف أو بدل؛ وبعضها يقبل الداتيف.',
  },
}

export function caseLine(prep: Preposition): string {
  if (prep.group === 'wechsel') {
    return 'Dativ للموقع · Akkusativ للاتجاه'
  }
  return `يحكم ${PREP_CASE[prep.group].de}`
}

export function exampleCount(prep: Preposition): number {
  return prep.senses.reduce(
    (total, sense) => total + 1 + (sense.compare ? 1 : 0),
    0,
  )
}

const CONTRACTION_ORDER = [
  'im',
  'am',
  'zum',
  'zur',
  'ins',
  'ans',
  'beim',
  'vom',
  'aufs',
  'durchs',
  'fürs',
  'ums',
]

export type ContractionItem = PrepContraction & { prepId: string }

export function contractionList(preps: Preposition[]): ContractionItem[] {
  const all = preps.flatMap((prep) =>
    (prep.contractions ?? []).map((item) => ({ ...item, prepId: prep.id })),
  )
  return all.sort((a, b) => {
    const ai = CONTRACTION_ORDER.indexOf(a.short)
    const bi = CONTRACTION_ORDER.indexOf(b.short)
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })
}

export function prepCount(count: number): string {
  if (count === 1) return 'حرف واحد'
  if (count === 2) return 'حرفان'
  if (count <= 10) return `${num(count)} حروف جر`
  return `${num(count)} حرف جر`
}

export function searchSummary(count: number, query: string): string {
  if (count === 1) return `حرف واحد يطابق «${query}»`
  if (count === 2) return `حرفان يطابقان «${query}»`
  if (count <= 10) return `${num(count)} حروف جر تطابق «${query}»`
  return `${num(count)} حرف جر يطابق «${query}»`
}

export function senseCountLabel(count: number): string {
  if (count === 1) return 'معنى واحد'
  if (count === 2) return 'معنيان'
  if (count <= 10) return `${num(count)} معانٍ`
  return `${num(count)} معنى`
}

export function exampleCountLabel(count: number): string {
  if (count === 1) return 'مثال واحد'
  if (count === 2) return 'مثالان'
  if (count <= 10) return `${num(count)} أمثلة`
  return `${num(count)} مثالًا`
}

export function governmentCountLabel(count: number): string {
  if (count === 1) return 'تركيب واحد'
  if (count === 2) return 'تركيبان'
  if (count <= 10) return `${num(count)} تراكيب`
  return `${num(count)} تركيبًا`
}
