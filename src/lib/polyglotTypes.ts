/** Five-language weave: types shared by the data shelf and the screen. */

/** Fixed row order on every card: German, English, French, Russian, Spanish. */
export const POLYGLOT_LANG_IDS = ['de', 'en', 'fr', 'ru', 'es'] as const
export type PolyglotLangId = (typeof POLYGLOT_LANG_IDS)[number]

/** Fixed field order: four basics, nine everyday fields, five youth fields, then six wider fields. */
export const POLYGLOT_CATEGORY_IDS = [
  'greetings',
  'street',
  'home',
  'friends',
  'food',
  'shopping',
  'travel',
  'time',
  'work',
  'health',
  'phone',
  'weather',
  'leisure',
  'sports',
  'tech',
  'feelings',
  'money',
  'future',
  'music',
  'style',
  'creators',
  'science',
  'planet',
  'drive',
] as const
export type PolyglotCategoryId = (typeof POLYGLOT_CATEGORY_IDS)[number]

export type PolyglotTranslation = {
  /** The natural equivalent in the target language. */
  text: string
  /** Its pronunciation respelled in Arabic letters, always shown. */
  say: string
}

export type PolyglotEntry = {
  id: string
  category: PolyglotCategoryId
  /** The Modern Standard Arabic phrase, set alone on the card's dark plaque. */
  ar: string
  tr: Record<PolyglotLangId, PolyglotTranslation>
}

export type PolyglotLanguage = {
  id: PolyglotLangId
  /** Native name, set in its own script. */
  name: string
  /** Arabic name shown to screen readers and in the speak labels. */
  arName: string
  htmlLang: string
  speechLang: string
}

export type PolyglotCategory = {
  id: PolyglotCategoryId
  name: string
  tagline: string
  numeral: string
}
