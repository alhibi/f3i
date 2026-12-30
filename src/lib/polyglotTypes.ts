/** Five-language weave: types shared by the data shelf and the screen. */

export type PolyglotLangId = 'de' | 'en' | 'fr' | 'ru' | 'es'

export type PolyglotCategoryId = 'greetings' | 'street' | 'home' | 'friends'

/** What kind of Arabic expression the card carries. */
export type PolyglotKind = 'كلمة' | 'عبارة' | 'جملة' | 'مصطلح'

export type PolyglotTranslation = {
  /** The natural equivalent in the target language. */
  text: string
  /** Its pronunciation respelled in Arabic letters for Arabic readers. */
  say: string
}

export type PolyglotEntry = {
  id: string
  category: PolyglotCategoryId
  kind: PolyglotKind
  /** The Modern Standard Arabic phrase, set on the right of the card. */
  ar: string
  /** One short Arabic usage note where the languages differ. */
  tip?: string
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
