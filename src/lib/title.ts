import { useEffect } from 'react'
import type { Route } from './route'

const BASE_TITLE = 'K3 — مرجع الألمانية اليومية'

/**
 * Fixed titles for section screens. Detail routes return null because each
 * lazy detail module sets its own title from the resolved item.
 */
const SECTION_TITLES: Partial<Record<Route['name'], string>> = {
  today: BASE_TITLE,
  polyglot: 'خمس لغات — K3',
  verbs: 'الأفعال — K3',
  saved: 'محفوظاتي — K3',
  sources: 'المصادر والمنهج — K3',
  adjectives: 'الصفات — K3',
  nouns: 'الأسماء — K3',
  pronouns: 'الضمائر — K3',
  pronounsGuide: 'دليل الضمائر — K3',
  articles: 'الأدوات والمحددات — K3',
  articlesGuide: 'دليل الأدوات — K3',
  prepositions: 'حروف الجر — K3',
  prepositionsGuide: 'دليل حروف الجر — K3',
  adverbs: 'الظروف — K3',
  adverbsGuide: 'دليل الظروف — K3',
  conjunctions: 'أدوات الربط — K3',
  conjunctionsGuide: 'دليل الربط — K3',
  encyclopedia: 'الموسوعة — K3',
  encyclopediaGuide: 'دليل الأنواع — K3',
  world: 'العالم — K3',
}

export function sectionTitle(route: Route): string | null {
  return SECTION_TITLES[route.name] ?? null
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
