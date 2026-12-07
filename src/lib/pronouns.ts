import type { PronounCategory, PronounKind } from './pronounTypes'
import { num } from './text'

export const PRONOUN_KIND_ORDER: PronounKind[] = [
  'personal',
  'possessive',
  'reflexive',
  'demonstrative',
  'relative',
  'interrogative',
  'indefinite',
  'reciprocal',
  'impersonal',
]

export function exampleCount(category: PronounCategory): number {
  return (
    category.examples.length +
    category.contrasts.filter((contrast) => contrast.example).length
  )
}

export function exampleCountLabel(count: number): string {
  if (count === 1) return 'مثال واحد'
  if (count === 2) return 'مثالان'
  if (count <= 10) return `${num(count)} أمثلة`
  return `${num(count)} مثالًا`
}

export function categoryCountLabel(count: number): string {
  if (count === 1) return 'عائلة واحدة'
  if (count === 2) return 'عائلتان'
  if (count <= 10) return `${num(count)} عائلات`
  return `${num(count)} عائلة`
}

export function tableCountLabel(count: number): string {
  if (count === 1) return 'جدول واحد'
  if (count === 2) return 'جدولان'
  if (count <= 10) return `${num(count)} جداول`
  return `${num(count)} جدولًا`
}

export function searchSummary(count: number, query: string): string {
  if (count === 1) return `عائلة واحدة تطابق «${query}»`
  if (count === 2) return `عائلتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} عائلات تطابق «${query}»`
  return `${num(count)} عائلة تطابق «${query}»`
}

export function categoryExampleTotal(categories: PronounCategory[]): number {
  return categories.reduce((total, category) => total + exampleCount(category), 0)
}

export function categoryTableTotal(categories: PronounCategory[]): number {
  return categories.reduce((total, category) => total + category.tables.length, 0)
}

export function formTokens(category: PronounCategory): string[] {
  const tokens = new Set<string>()
  for (const form of category.forms) tokens.add(form)
  for (const table of category.tables) {
    for (const row of table.rows) {
      for (const cell of row.cells) {
        if (cell && cell !== '—') tokens.add(cell)
      }
    }
  }
  return [...tokens]
}
