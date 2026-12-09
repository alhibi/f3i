const arabicNumbers = new Intl.NumberFormat('ar-EG')

export function num(n: number): string {
  return arabicNumbers.format(n)
}

const ARABIC_DIACRITICS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g
const ARABIC_DIGITS = /[\u0660-\u0669\u06f0-\u06f9]/g

/** ٠–٩ and ۰–۹ become 0–9 so a query typed with Arabic digits still matches. */
function foldDigits(input: string): string {
  return input.replace(ARABIC_DIGITS, (digit) => {
    const code = digit.charCodeAt(0)
    const zero = code >= 0x06f0 ? 0x06f0 : 0x0660
    return String(code - zero)
  })
}

/**
 * One fold for search and comparison: case, Arabic diacritics and tatweel,
 * alef variants, and the hamza seats. The seats are removed rather than
 * mapped to a carrier so the two accepted spellings of a word such as
 * مسؤول / مسئول land on the same key. German umlauts keep their base letter
 * here; normalizeTranslit() keeps the ae/oe/ue spelling as a second key.
 */
export function normalize(input: string): string {
  return foldDigits(input)
    .toLowerCase()
    // The seats must be folded before NFD: ؤ and ئ decompose into a carrier
    // letter plus a combining hamza, and the seat would be lost.
    .replace(/[ؤئ]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ک/g, 'ك')
    .replace(/ی/g, 'ي')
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
  return normalize(
    input.replace(
      /[äöüß]/gi,
      (letter) => TRANSLIT[letter.toLowerCase()] ?? letter,
    ),
  )
}
