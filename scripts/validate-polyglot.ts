/**
 * خمس لغات — data gate.
 *
 * Every card must carry one Modern Standard Arabic phrase and a complete,
 * non-empty translation plus an always-shown Arabic-script pronunciation in
 * all five languages, in the fixed order German, English, French, Russian,
 * Spanish. The gate also checks the scripts (no Latin inside Russian, no
 * Arabic inside a translation), the Spanish opening marks (¿ ¡), the French
 * space before ? and !, and the twenty-four daily fields.
 *
 * Cards carry nothing under the Arabic plaque: no kind chip and no note.
 */
import {
  POLYGLOT_CATEGORIES,
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../src/data/polyglot'
import {
  POLYGLOT_CATEGORY_COUNT,
  POLYGLOT_ENTRY_COUNT,
  POLYGLOT_LANGUAGE_COUNT,
  polyglotCountFor,
  polyglotEntriesFor,
} from '../src/lib/polyglot'
import {
  POLYGLOT_CATEGORY_IDS,
  POLYGLOT_LANG_IDS,
  type PolyglotLangId,
} from '../src/lib/polyglotTypes'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const ARABIC = /[\u0600-\u06FF]/
const CYRILLIC = /[\u0400-\u04FF]/
const LATIN = /[A-Za-z\u00C0-\u024F]/
// Persian/Urdu letters do not belong in the Arabic-script respelling.
const EXTENDED = /[پچژگڤ]/
const LANGUAGE_IDS: readonly PolyglotLangId[] = POLYGLOT_LANG_IDS
const CATEGORY_IDS = POLYGLOT_CATEGORY_IDS

function clean(value: string): boolean {
  return value.length > 0 && value === value.trim() && !/\s{2,}/.test(value)
}

// ── Languages ───────────────────────────────────────────────────────────────
if (POLYGLOT_LANGUAGES.length !== 5) {
  fail(`languages: ${POLYGLOT_LANGUAGES.length}, expected 5`)
}
const languageIds = POLYGLOT_LANGUAGES.map((language) => language.id)
if (languageIds.join(',') !== LANGUAGE_IDS.join(',')) {
  fail(`language order: ${languageIds.join(', ')}, expected ${LANGUAGE_IDS.join(', ')}`)
}
for (const language of POLYGLOT_LANGUAGES) {
  if (!clean(language.name) || !clean(language.arName)) {
    fail(`language ${language.id}: empty or untrimmed name`)
  }
  if (!language.speechLang.startsWith(`${language.htmlLang}-`)) {
    fail(`language ${language.id}: speech tag «${language.speechLang}» does not match «${language.htmlLang}»`)
  }
  if (language.id === 'ru' && !CYRILLIC.test(language.name)) {
    fail('Russian language name must be written in Cyrillic')
  }
  if (!language.arName.startsWith('ال')) {
    fail(`language ${language.id}: Arabic name «${language.arName}» should carry the article`)
  }
}

// ── Categories ──────────────────────────────────────────────────────────────
if (POLYGLOT_CATEGORIES.length !== CATEGORY_IDS.length) {
  fail(`categories: ${POLYGLOT_CATEGORIES.length}, expected ${CATEGORY_IDS.length}`)
}
const categoryIds = POLYGLOT_CATEGORIES.map((category) => category.id)
if (categoryIds.join(',') !== CATEGORY_IDS.join(',')) {
  fail(`category order: ${categoryIds.join(', ')}, expected ${CATEGORY_IDS.join(', ')}`)
}
const numerals = new Set<string>()
for (const category of POLYGLOT_CATEGORIES) {
  if (!clean(category.name) || !clean(category.tagline)) {
    fail(`category ${category.id}: empty or untrimmed copy`)
  }
  if (!ARABIC.test(category.name) || !ARABIC.test(category.tagline)) {
    fail(`category ${category.id}: copy must be Arabic`)
  }
  if (!ARABIC.test(category.numeral)) {
    fail(`category ${category.id}: numeral «${category.numeral}» must use Arabic-Indic digits`)
  }
  if (numerals.has(category.numeral)) {
    fail(`category ${category.id}: duplicate numeral ${category.numeral}`)
  }
  numerals.add(category.numeral)
  if (polyglotCountFor(category.id) < 5) {
    fail(`category ${category.id}: fewer than 5 phrases`)
  }
}

// ── Entries ─────────────────────────────────────────────────────────────────
if (POLYGLOT_ENTRIES.length < 20) {
  fail(`entries: ${POLYGLOT_ENTRIES.length}, expected at least 20`)
}
const seenIds = new Set<string>()
const seenArabic = new Set<string>()
for (const entry of POLYGLOT_ENTRIES) {
  const where = `entry ${entry.id || '(no id)'}`
  if (!/^[a-z0-9-]+$/.test(entry.id)) {
    fail(`${where}: id must be lowercase kebab-case`)
  }
  if (seenIds.has(entry.id)) fail(`${where}: duplicate id`)
  seenIds.add(entry.id)

  if (!CATEGORY_IDS.includes(entry.category)) {
    fail(`${where}: unknown category «${entry.category}»`)
  }

  if (!clean(entry.ar)) {
    fail(`${where}: Arabic phrase is empty or untrimmed`)
  }
  if (!ARABIC.test(entry.ar)) {
    fail(`${where}: Arabic phrase has no Arabic letters`)
  }
  if (LATIN.test(entry.ar) || CYRILLIC.test(entry.ar)) {
    fail(`${where}: Arabic hub must stay Arabic — «${entry.ar}»`)
  }
  const seenKey = `${entry.category}:${entry.ar}`
  if (seenArabic.has(seenKey)) fail(`${where}: duplicate Arabic phrase in its field`)
  seenArabic.add(seenKey)

  if ('tip' in entry || 'kind' in entry) {
    fail(`${where}: cards carry nothing under the Arabic plaque — no tip and no kind`)
  }

  const keys = Object.keys(entry.tr)
  if (keys.length !== 5 || LANGUAGE_IDS.some((id) => !(id in entry.tr))) {
    fail(`${where}: translations must cover exactly de, en, fr, ru, es`)
  }
  // Symmetric closing punctuation: if the Arabic closes a phrase or sentence,
  // all five translations close too; a bare word or term stays bare in all five.
  const STOP = /[.!?]$/
  const arabicClosed = STOP.test(entry.ar) || entry.ar.endsWith('؟')
  const arabicQuestion = /[?؟]$/.test(entry.ar)
  for (const language of POLYGLOT_LANGUAGES) {
    const translation = entry.tr[language.id]
    if (!translation) continue
    const spot = `${where} [${language.id}]`
    if (!clean(translation.text)) fail(`${spot}: text is empty or untrimmed`)
    if (!clean(translation.say)) fail(`${spot}: pronunciation is empty or untrimmed`)

    if (arabicClosed ? !STOP.test(translation.text) : STOP.test(translation.text)) {
      fail(
        arabicClosed
          ? `${spot}: translation should close with punctuation like the Arabic — «${translation.text}»`
          : `${spot}: bare term should not add closing punctuation — «${translation.text}»`,
      )
    }
    if (translation.text.endsWith('?') !== arabicQuestion) {
      fail(
        arabicQuestion
          ? `${spot}: Arabic question needs a question mark — «${translation.text}»`
          : `${spot}: statement must not close with a question mark — «${translation.text}»`,
      )
    }

    if (language.id === 'ru') {
      if (!CYRILLIC.test(translation.text)) fail(`${spot}: Russian text has no Cyrillic`)
      if (LATIN.test(translation.text)) fail(`${spot}: Russian text contains Latin letters — «${translation.text}»`)
    } else {
      if (!LATIN.test(translation.text)) fail(`${spot}: text has no Latin letters`)
      if (CYRILLIC.test(translation.text)) fail(`${spot}: text contains Cyrillic — «${translation.text}»`)
    }
    if (ARABIC.test(translation.text)) {
      fail(`${spot}: translation must not contain Arabic letters — «${translation.text}»`)
    }

    if (!ARABIC.test(translation.say)) fail(`${spot}: pronunciation must use Arabic letters`)
    if (LATIN.test(translation.say) || CYRILLIC.test(translation.say)) {
      fail(`${spot}: pronunciation must not contain Latin or Cyrillic — «${translation.say}»`)
    }
    if (EXTENDED.test(translation.say)) {
      fail(`${spot}: pronunciation uses a non-standard letter — «${translation.say}»`)
    }

    if (language.id === 'es') {
      if (translation.text.includes('?') && !translation.text.includes('¿')) {
        fail(`${spot}: Spanish question needs «¿» — «${translation.text}»`)
      }
      if (translation.text.includes('!') && !translation.text.includes('¡')) {
        fail(`${spot}: Spanish exclamation needs «¡» — «${translation.text}»`)
      }
    }
    if (language.id === 'fr') {
      if (translation.text.includes('?') && !translation.text.includes(' ?')) {
        fail(`${spot}: French question needs a space before «?» — «${translation.text}»`)
      }
      if (translation.text.includes('!') && !translation.text.includes(' !')) {
        fail(`${spot}: French exclamation needs a space before «!» — «${translation.text}»`)
      }
    }
  }
}

// ── Summary counts and helpers ──────────────────────────────────────────────
if (POLYGLOT_LANGUAGE_COUNT !== POLYGLOT_LANGUAGES.length) {
  fail('POLYGLOT_LANGUAGE_COUNT drifted from the language list')
}
if (POLYGLOT_CATEGORY_COUNT !== POLYGLOT_CATEGORIES.length) {
  fail('POLYGLOT_CATEGORY_COUNT drifted from the category list')
}
if (POLYGLOT_ENTRY_COUNT !== POLYGLOT_ENTRIES.length) {
  fail('POLYGLOT_ENTRY_COUNT drifted from the entry list')
}
const counted = POLYGLOT_CATEGORIES.reduce(
  (total, category) => total + polyglotCountFor(category.id),
  0,
)
if (counted !== POLYGLOT_ENTRIES.length) {
  fail('category counts do not add up to the shelf')
}
if (polyglotEntriesFor('all').length !== POLYGLOT_ENTRIES.length) {
  fail('the «all» filter must return every entry')
}
for (const category of POLYGLOT_CATEGORIES) {
  const own = polyglotEntriesFor(category.id)
  if (own.some((entry) => entry.category !== category.id)) {
    fail(`filter «${category.id}» leaked an entry from another field`)
  }
}

if (problems > 0) {
  console.error(`\n${problems} polyglot problem(s)`)
  process.exit(1)
}
console.log(
  `polyglot: ${POLYGLOT_ENTRY_COUNT} phrases × ${POLYGLOT_LANGUAGE_COUNT} languages ` +
    `in ${POLYGLOT_CATEGORY_COUNT} fields ` +
    `(${POLYGLOT_CATEGORIES.map((category) => `${category.name} ${polyglotCountFor(category.id)}`).join(' · ')}) · ` +
    `${POLYGLOT_ENTRY_COUNT * POLYGLOT_LANGUAGE_COUNT} translations and ${POLYGLOT_ENTRY_COUNT * POLYGLOT_LANGUAGE_COUNT} always-shown Arabic-script pronunciations`,
)
