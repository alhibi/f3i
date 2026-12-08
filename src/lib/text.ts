const arabicNumbers = new Intl.NumberFormat('ar-EG')

export function num(n: number): string {
  return arabicNumbers.format(n)
}

const ARABIC_DIACRITICS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(ARABIC_DIACRITICS, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const TRANSLIT: Record<string, string> = {
  ä: 'ae',
  ö: 'oe',
  ü: 'ue',
  ß: 'ss',
}

/**
 * Search folding that keeps the German umlaut spelling as a second key:
 * über → ueber, schön → schoen, Käse → Kaese. The base `normalize` folds the
 * same words to uber/schon/kase. Indexing both keys lets one query match either
 * convention without turning unrelated words into matches.
 */
export function normalizeTranslit(input: string): string {
  return input
    .toLowerCase()
    .replace(/[äöüß]/g, (letter) => TRANSLIT[letter] ?? letter)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(ARABIC_DIACRITICS, '')
    .replace(/\s+/g, ' ')
    .trim()
}
