import type {
  CaseName,
  Countability,
  Declension,
  Noun,
  NounCaseRow,
  NounDomain,
  PluralPattern,
  Register,
} from './nounTypes'

export const DOMAINS: NounDomain[] = ['everyday', 'work', 'social', 'culture']

export const DOMAIN: Record<
  NounDomain,
  { ar: string; short: string; de: string }
> = {
  everyday: { ar: 'الحياة اليومية', short: 'الحياة', de: 'Alltag' },
  work: { ar: 'العمل والمهنة', short: 'العمل', de: 'Beruf' },
  social: { ar: 'المجتمع والعلاقات', short: 'المجتمع', de: 'Gesellschaft' },
  culture: { ar: 'الثقافة والمعرفة', short: 'الثقافة', de: 'Kultur' },
}

export const COUNTABILITY: Record<
  Countability,
  { ar: string; short: string; note: string }
> = {
  count: {
    ar: 'اسم معدود',
    short: 'معدود',
    note: 'يُعدّ ويُجمع: واحد، اثنان، وكثير. الأداة والصيغة تكشفان العدد.',
  },
  mass: {
    ar: 'اسم غير معدود',
    short: 'غير معدود',
    note: 'لا يُجمع في الاستخدام اليومي، ويُقاس بكميات لا بأعداد.',
  },
  both: {
    ar: 'معدود وغير معدود',
    short: 'الاثنان',
    note: 'غير معدود بمعنى المادة، ومعدود عند تعداد الأنواع أو القطع.',
  },
}

export const DECLENSION: Record<Declension, string> = {
  strong: 'قياسي',
  weak: 'اسم ضعيف',
  mixed: 'اسم مختلط',
}

export const REGISTER: Record<Register, string> = {
  neutral: 'محايد',
  formal: 'رسمي',
  colloquial: 'يومي',
  figurative: 'مجازي',
}

export const CASE_ORDER: CaseName[] = ['nom', 'akk', 'dat', 'gen']

export const CASE: Record<
  CaseName,
  { label: string; ar: string; usage: string }
> = {
  nom: {
    label: 'Nominativ',
    ar: 'المرفوع',
    usage: 'الفاعل، أو خبر كان: من يقوم بالفعل أو من يُوصف.',
  },
  akk: {
    label: 'Akkusativ',
    ar: 'المنصوب',
    usage:
      'المفعول المباشر، وبعد أحرف مثل durch وfür وohne وgegen وum.',
  },
  dat: {
    label: 'Dativ',
    ar: 'المجرور',
    usage:
      'المفعول غير المباشر، وبعد أحرف مثل mit وnach وbei وseit وvon وzu.',
  },
  gen: {
    label: 'Genitiv',
    ar: 'المضاف إليه',
    usage:
      'الملكية والإضافة، وبعد أحرف مثل wegen وtrotz وwährend وstatt.',
  },
}

const SINGULAR_ARTICLE: Record<
  Noun['gender'],
  Record<CaseName, string>
> = {
  m: { nom: 'der', akk: 'den', dat: 'dem', gen: 'des' },
  f: { nom: 'die', akk: 'die', dat: 'der', gen: 'der' },
  n: { nom: 'das', akk: 'das', dat: 'dem', gen: 'des' },
}

/** Dative plural takes -n unless the plural already ends in -n or -s. */
export function dativePlural(plural: string): string {
  return /(n|s)$/.test(plural) ? plural : `${plural}n`
}

/**
 * The full case table for one noun. Weak and mixed nouns supply their oblique
 * singular stems; everything else follows the article and the plural rule.
 */
export function nounCases(noun: Noun): NounCaseRow[] {
  const singularArticle = SINGULAR_ARTICLE[noun.gender]
  const accusative = noun.accusativeSingular ?? noun.lemma
  const dative = noun.dativeSingular ?? noun.lemma
  const plural = noun.plural

  return CASE_ORDER.map((kasus) => {
    const singular = noun.pluralOnly
      ? null
      : `${singularArticle[kasus]} ${
          kasus === 'gen'
            ? noun.genitive
            : kasus === 'akk'
              ? accusative
              : kasus === 'dat'
                ? dative
                : noun.lemma
        }`

    const pluralForm = plural
      ? kasus === 'dat'
        ? `den ${dativePlural(plural)}`
        : kasus === 'gen'
          ? `der ${plural}`
          : `die ${plural}`
      : null

    return {
      kasus,
      label: CASE[kasus].label,
      ar: CASE[kasus].ar,
      singular,
      plural: pluralForm,
    }
  })
}

/** The nominative plural phrase, for the principal-parts card. */
export function pluralPhrase(noun: Noun): string {
  return noun.plural ? `die ${noun.plural}` : '—'
}

/** The genitive singular phrase, for the principal-parts card. */
export function genitivePhrase(noun: Noun): string {
  if (noun.pluralOnly) return '—'
  return `${
    noun.gender === 'f' ? 'der' : noun.gender === 'm' ? 'des' : 'des'
  } ${noun.genitive}`
}

export function examplesFor(noun: Noun, kasus: CaseName) {
  return noun.examples.filter((example) => example.kasus === kasus)
}

/** A short rule sentence, adapted to how this noun actually inflects. */
export function declensionNote(noun: Noun): string {
  if (noun.declensionNote) return noun.declensionNote
  if (noun.declension === 'weak') {
    return 'اسم ضعيف: يأخذ ‑en في النصب والجر والمضاف إليه، والجمع ‑en أيضًا.'
  }
  if (noun.declension === 'mixed') {
    return 'اسم مختلط: يأخذ ‑ns في المضاف إليه المفرد و‑n في النصب والجر.'
  }
  if (noun.gender === 'f') {
    return 'المؤنث لا يتغير في المفرد: die Sprache، der Sprache. الجمع المجرور يأخذ ‑n.'
  }
  return 'قياسي: ‑s أو ‑es في المضاف إليه المفرد، و‑n في الجمع المجرور إذا لم ينتهِ الجمع بـ n أو s.'
}

export const PLURAL_PATTERN: Record<
  PluralPattern,
  { ar: string; short: string; de: string }
> = {
  none: { ar: 'بلا جمع', short: 'بلا جمع', de: 'kein Plural' },
  same: { ar: 'بلا تغيير', short: 'بلا تغيير', de: 'Plural = Singular' },
  e: { ar: '‑e', short: '‑e', de: 'Endung -e' },
  'umlaut-e': { ar: 'Umlaut + ‑e', short: 'Umlaut‑e', de: 'Umlaut + -e' },
  er: { ar: '‑er', short: '‑er', de: 'Endung -er' },
  'umlaut-er': { ar: 'Umlaut + ‑er', short: 'Umlaut‑er', de: 'Umlaut + -er' },
  n: { ar: '‑n', short: '‑n', de: 'Endung -n' },
  en: { ar: '‑en', short: '‑en', de: 'Endung -en' },
  s: { ar: '‑s', short: '‑s', de: 'Endung -s' },
  umlaut: { ar: 'Umlaut فقط', short: 'Umlaut', de: 'nur Umlaut' },
  irregular: { ar: 'شاذ', short: 'شاذ', de: 'unregelmäßig' },
}

const UMLAUT_OF: Record<string, string> = { a: 'ä', o: 'ö', u: 'ü' }
const PLAIN_OF: Record<string, string> = { ä: 'a', ö: 'o', ü: 'u' }

const plainUmlaut = (value: string) =>
  value.replace(/[äöü]/g, (letter) => PLAIN_OF[letter] ?? letter)

/**
 * Which plural family a noun belongs to. The label must describe the actual
 * change from singular to plural, not merely how the plural ends: Mutter →
 * Mütter changes the vowel only, and Schule → Schulen adds -n, not -en.
 * So we compare the two words position by position first, then look at the
 * suffix that remains after removing the umlaut.
 */
export function pluralPattern(noun: Noun): PluralPattern {
  const plural = noun.plural
  if (!plural) return 'none'
  if (plural === noun.lemma) return 'same'

  const base = noun.lemma.toLowerCase()
  const form = plural.toLowerCase()
  const shared = Math.min(base.length, form.length)
  let umlautChanged = false
  let otherChange = false
  for (let index = 0; index < shared; index += 1) {
    if (base[index] === form[index]) continue
    if (UMLAUT_OF[base[index]] === form[index]) umlautChanged = true
    else otherChange = true
  }

  // Umlaut alone (Mutter → Mütter, Vater → Väter, Apfel → Äpfel).
  if (base.length === form.length && umlautChanged && !otherChange) return 'umlaut'

  const plainBase = plainUmlaut(base)
  const plainForm = plainUmlaut(form)
  if (plainForm.startsWith(plainBase)) {
    const suffix = plainForm.slice(plainBase.length)
    if (suffix === '') return umlautChanged ? 'umlaut' : 'irregular'
    if (suffix === 'n') return umlautChanged ? 'irregular' : 'n'
    if (suffix === 'en') return umlautChanged ? 'irregular' : 'en'
    if (suffix === 'e') return umlautChanged ? 'umlaut-e' : 'e'
    if (suffix === 'er') return umlautChanged ? 'umlaut-er' : 'er'
    if (suffix === 's') return umlautChanged ? 'irregular' : 's'
    return 'irregular'
  }

  // A stem change before the ending (Museum → Museen) is not a clean suffix.
  return 'irregular'
}

export function countNote(noun: Noun): string {
  return noun.countNote ?? COUNTABILITY[noun.countability].note
}
