import { WORLD_COUNTRIES } from '../data/worldCountries'
import { createSearchIndex, type SearchIndex } from './search'
import type {
  WorldContinentId,
  WorldCountry,
  WorldSection,
} from './worldTypes'

/**
 * The World tab is a shelf of chapters with their own character: the atlas
 * of countries first, then the herbarium of plants and the fauna bestiary.
 * Only the countries chapter is open today.
 */
export const WORLD_SECTIONS: WorldSection[] = [
  {
    id: 'countries',
    name: 'البلدان',
    preview: 'أسماؤها ونطقها',
    status: 'open',
  },
  {
    id: 'plants',
    name: 'النباتات',
    preview: 'زهور وأشجار وورود',
    status: 'upcoming',
  },
  {
    id: 'animals',
    name: 'الحيوانات',
    preview: 'حيوانات وطيور وفصائل',
    status: 'upcoming',
  },
]

/** Atlas plate order: the journey starts in Europe and ends in Oceania. */
export const WORLD_CONTINENT_ORDER: WorldContinentId[] = [
  'europe',
  'asia',
  'africa',
  'northAmerica',
  'southAmerica',
  'oceania',
]

export const WORLD_CONTINENT_LABELS: Record<WorldContinentId, string> = {
  europe: 'أوروبا',
  asia: 'آسيا',
  africa: 'أفريقيا',
  northAmerica: 'أمريكا الشمالية',
  southAmerica: 'أمريكا الجنوبية',
  oceania: 'أوقيانوسيا',
}

/** How many countries each continent carries; the validator enforces it. */
export const WORLD_CONTINENT_TARGETS: Record<WorldContinentId, number> = {
  europe: 45,
  asia: 48,
  africa: 54,
  northAmerica: 23,
  southAmerica: 12,
  oceania: 14,
}

export const WORLD_GROUPS = WORLD_CONTINENT_ORDER.map((continent) => ({
  continent,
  label: WORLD_CONTINENT_LABELS[continent],
  countries: WORLD_COUNTRIES.filter(
    (country) => country.continent === continent,
  ),
}))

/** Countries whose German name takes der, die or das. */
export const COUNTRIES_WITH_ARTICLE = WORLD_COUNTRIES.filter(
  (country) => country.article !== undefined,
).length

/** The dictionary form shown in a row, e.g. Schweiz or Vereinigte Staaten. */
export function countryHeadword(country: WorldCountry): string {
  return country.articleForm ?? country.de
}

/** The form written with its article, e.g. die Schweiz. */
export function countryWithArticle(country: WorldCountry): string {
  return country.article
    ? `${country.article} ${countryHeadword(country)}`
    : country.de
}

/**
 * The text sent to the German voice. Plural names are spoken with the
 * inflected adjective ending, exactly as they are written: die Vereinigten
 * Staaten, not die Vereinigte Staaten.
 */
export function spokenCountryName(country: WorldCountry): string {
  return countryWithArticle(country)
}

/**
 * One index per screen load: Arabic and German headwords, including common
 * Arabic aliases, outrank the Arabic respelling and notes, and a plain
 * Arabic query without diacritics reaches the vocalised pronunciation
 * (دويتشلاند → دُويْتْشْلَانْد).
 */
export function createCountrySearchIndex(
  countries: WorldCountry[] = WORLD_COUNTRIES,
): SearchIndex<WorldCountry> {
  return createSearchIndex(
    countries.map((country) => ({
      value: country,
      head: [
        country.de,
        countryWithArticle(country),
        countryHeadword(country),
        country.ar,
        ...(country.aliases ?? []),
      ],
      body: [
        country.say,
        country.note ?? '',
        WORLD_CONTINENT_LABELS[country.continent],
      ],
    })),
  )
}
