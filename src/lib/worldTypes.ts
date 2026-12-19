/** The World tab: countries today; plants and animals are its next chapters. */

export type WorldContinentId =
  | 'europe'
  | 'asia'
  | 'africa'
  | 'northAmerica'
  | 'southAmerica'
  | 'oceania'

export type CountryArticle = 'der' | 'die' | 'das'

export type WorldCountry = {
  /** The German name without its article, e.g. Schweiz, Vereinigte Staaten. */
  de: string
  /** The Arabic name as it is written in Arabic, e.g. سويسرا. */
  ar: string
  /** How the German name sounds, written in vocalised Arabic letters. */
  say: string
  /** Other common Arabic names that should find this country in search. */
  aliases?: string[]
  continent: WorldContinentId
  /** Only countries whose German name needs an article carry one. */
  article?: CountryArticle
  /** The inflected form that follows the article, e.g. Vereinigten Staaten. */
  articleForm?: string
  /** True for plural-only names such as die Niederlande and die USA. */
  plural?: true
  /** A short Arabic note for official or alternative names. */
  note?: string
}

export type WorldSectionId = 'countries' | 'plants' | 'animals'

export type WorldSection = {
  id: WorldSectionId
  /** Short chapter name shown on the rack. */
  name: string
  /** One-line hint of what the chapter holds. */
  preview: string
  status: 'open' | 'upcoming'
}
