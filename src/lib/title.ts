import { useEffect } from 'react'
import type { Route } from './route'

const BASE_TITLE = 'f3i — مرجع الألمانية اليومية'

/**
 * Fixed titles for section screens. Detail routes return null because each
 * lazy detail module sets its own title from the resolved item.
 */
const SECTION_TITLES: Partial<Record<Route['name'], string>> = {
  home: BASE_TITLE,
  saved: 'محفوظاتي — f3i',
  sources: 'المصادر والمنهج — f3i',
  adjectives: 'الصفات — f3i',
  nouns: 'الأسماء — f3i',
  pronouns: 'الضمائر — f3i',
  pronounsGuide: 'دليل الضمائر — f3i',
  articles: 'الأدوات والمحددات — f3i',
  articlesGuide: 'دليل الأدوات — f3i',
  prepositions: 'حروف الجر — f3i',
  prepositionsGuide: 'دليل الحروف — f3i',
  adverbs: 'الظروف — f3i',
  adverbsGuide: 'دليل الظروف — f3i',
  conjunctions: 'أدوات الربط — f3i',
  conjunctionsGuide: 'دليل الربط — f3i',
  encyclopedia: 'الموسوعة — f3i',
  encyclopediaGuide: 'دليل الأنواع — f3i',
  world: 'العالم — f3i',
}

export function sectionTitle(route: Route): string | null {
  return SECTION_TITLES[route.name] ?? null
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
