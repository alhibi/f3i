import type { ArticleTable } from '../lib/articleTypes'
import type { Gender } from '../lib/adjectiveTypes'

export type DeclensionStrength = 'strong' | 'weak' | 'mixed'

export const DECLENSION_STRENGTH: Record<
  DeclensionStrength,
  { title: string; de: string; when: string; rule: string }
> = {
  strong: {
    title: 'التصريف القوي: بعد صفر أداة',
    de: 'Starke Adjektivdeklination',
    when: 'بلا أداة قبل الصفة',
    rule: 'الصفة وحدها تحمل علامة الجنس والعدد والحالة. يحدث بعد الجمع غير المحدد والمواد: guter Wein، gute Milch، gutes Bier.',
  },
  weak: {
    title: 'التصريف الضعيف: بعد der-word',
    de: 'Schwache Adjektivdeklination',
    when: 'بعد der/die/das وdieser وjeder',
    rule: 'الأداة تحمل العلامة كاملة، فتكفي الصفة نهايتان: -e و-en. لهذا نقول der gute Wein، لا der guter Wein.',
  },
  mixed: {
    title: 'التصريف المختلط: بعد ein-word',
    de: 'Gemischtdeklination',
    when: 'بعد ein/kein/mein',
    rule: 'حيث تكون الأداة ناقصة تأخذ الصفة النهاية القوية، وفي بقية الخانات تأخذ -en الضعيفة.',
  },
}

/** The four columns every adjective table uses. */
export const DECLENSION_COLUMNS = ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع']

export const DECLENSION_ROWS = ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv']

/** The canon endings, exactly as the article guide teaches them. */
export const ENDINGS: Record<DeclensionStrength, string[][]> = {
  strong: [
    ['er', 'e', 'es', 'e'],
    ['en', 'e', 'es', 'e'],
    ['em', 'er', 'em', 'en'],
    ['en', 'er', 'en', 'er'],
  ],
  weak: [
    ['e', 'e', 'e', 'en'],
    ['en', 'e', 'e', 'en'],
    ['en', 'en', 'en', 'en'],
    ['en', 'en', 'en', 'en'],
  ],
  mixed: [
    ['er', 'e', 'es', 'en'],
    ['en', 'e', 'es', 'en'],
    ['en', 'en', 'en', 'en'],
    ['en', 'en', 'en', 'en'],
  ],
}

/** The stem the endings attach to: teuer → teur, hoch → hoh, müde → müde. */
export function adjectiveStem(id: string, stem?: string): string {
  return stem ?? id
}

/**
 * Adjectives that already end in -e take -r and -s instead of -er and -es:
 * müde → müder, müdes. All other endings attach unchanged.
 */
export function inflectAdjective(stem: string, ending: string): string {
  if (!stem.endsWith('e')) return `${stem}${ending}`
  if (ending === 'er') return `${stem}r`
  if (ending === 'es') return `${stem}s`
  return `${stem}${ending}`
}

function articleFor(
  strength: DeclensionStrength,
  gender: Gender,
  kasus: number,
): string {
  const definite: Record<Gender, string[]> = {
    m: ['der', 'den', 'dem', 'des'],
    f: ['die', 'die', 'der', 'der'],
    n: ['das', 'das', 'dem', 'des'],
    pl: ['die', 'die', 'den', 'der'],
  }
  const indefinite: Record<Gender, string[]> = {
    m: ['ein', 'einen', 'einem', 'eines'],
    f: ['eine', 'eine', 'einer', 'einer'],
    n: ['ein', 'ein', 'einem', 'eines'],
    pl: ['keine', 'keine', 'keinen', 'keiner'],
  }
  if (strength === 'strong') return ''
  if (strength === 'weak') return definite[gender][kasus]
  return indefinite[gender][kasus]
}

/**
 * A finished table for one adjective: full forms, not abstract endings.
 * It is generated from the same three ending sets the article guide shows,
 * so the two screens can never drift apart.
 */
export function declensionTable(
  adjective: { id: string; stem?: string; ar: string },
  strength: DeclensionStrength,
): ArticleTable {
  const stem = adjectiveStem(adjective.id, adjective.stem)
  const genders: Gender[] = ['m', 'f', 'n', 'pl']
  const meta = DECLENSION_STRENGTH[strength]

  const rows = ENDINGS[strength].map((cells, kasus) => ({
    label: DECLENSION_ROWS[kasus],
    key: kasus === 0,
    cells: genders.map((gender, index) => {
      const form = inflectAdjective(stem, cells[index])
      const article = articleFor(strength, gender, kasus)
      return article ? `${article} ${form}` : form
    }),
  }))

  return {
    id: `adj-${strength}`,
    title: meta.title,
    de: meta.de,
    columns: DECLENSION_COLUMNS,
    note: meta.rule,
    rows,
  }
}

/** One table per strength, for the adjective page. */
export function adjectiveDeclensionTables(adjective: {
  id: string
  stem?: string
  ar: string
}): ArticleTable[] {
  return [
    declensionTable(adjective, 'strong'),
    declensionTable(adjective, 'weak'),
    declensionTable(adjective, 'mixed'),
  ]
}

/** The one-signal rule, with the current adjective as the example. */
export const SIGNAL_TABLE: ArticleTable = {
  id: 'adj-signal',
  title: 'قاعدة الإشارة الواحدة',
  de: 'Das starke Signal erscheint einmal',
  columns: ['التركيب', 'أين العلامة؟', 'لماذا؟'],
  note:
    'في كل عبارة اسمية تظهر علامة الجنس والعدد القوية مرة واحدة: إما على الأداة، وإما على الصفة. إذا حملتها الأداة، اكتفت الصفة بـ-e/-en. وإذا لم تحملها الأداة، حملتها الصفة.',
  rows: [
    {
      label: 'der gute Wein',
      cells: ['على الأداة: der', 'الصفة أخذت -e الضعيفة.'],
      key: true,
    },
    {
      label: 'ein guter Wein',
      cells: ['على الصفة: -er', 'ein بلا نهاية، فحملت الصفة العلامة.'],
    },
    {
      label: 'guter Wein',
      cells: ['على الصفة: -er', 'لا أداة أصلًا.'],
    },
    {
      label: 'das gute Bier',
      cells: ['على الأداة: das', 'الصفة -e.'],
    },
    {
      label: 'ein gutes Bier',
      cells: ['على الصفة: -es', 'ein محايد بلا نهاية.'],
    },
    {
      label: 'die guten Weine',
      cells: ['على الأداة: die', 'الصفة -en في الجمع.'],
    },
  ],
}
