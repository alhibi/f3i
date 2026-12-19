import { WORLD_COUNTRIES } from '../data/worldCountries'
import { WORLD_PLANTS } from '../data/worldPlants'
import { createSearchIndex, type SearchIndex } from './search'
import type {
  PlantGroupId,
  WorldContinentId,
  WorldCountry,
  WorldPlant,
  WorldSection,
} from './worldTypes'

/**
 * The World tab is a shelf of chapters with their own character: the atlas
 * of countries, the herbarium of plants, and the fauna bestiary still to
 * come. Countries and plants are open today.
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
    preview: 'زهور وأشجار وأعشاب',
    status: 'open',
  },
  {
    id: 'animals',
    name: 'الحيوانات',
    preview: 'حيوانات وطيور وفصائل',
    status: 'upcoming',
  },
]

/**
 * The pronunciation key shared by every chapter. Each symbol the Arabic
 * respelling borrows from German is named here with a real entry from the
 * atlas or the herbarium as its example.
 */
export const PRONUNCIATION_KEY_ITEMS: { mark: string; rule: string; ex: string }[] = [
  { mark: 'ش', rule: 'ch الخفيفة كما في ich، و sch', ex: 'أَيْشِه · شِينَا' },
  { mark: 'خ', rule: 'ch الغليظة كما في Buch', ex: 'بُوخِه · فَاخُولْدَر' },
  { mark: 'تْش', rule: 'tsch', ex: 'تْشِيلِه · دُويْتْشْلَانْد' },
  { mark: 'ج', rule: 'dsch الألمانية', ex: 'جِيبُوتِي' },
  { mark: 'تْس', rule: 'z و tz', ex: 'تْسُوبِرْن' },
  { mark: 'ف', rule: 'w و v', ex: 'شْفِيدِن · فِينِتْسُوِيلَا' },
  { mark: 'ب', rule: 'b أو p', ex: 'بُولِن · نِيبَال' },
  { mark: 'بْف', rule: 'pf', ex: 'بْفِينْغِسْتْرُوزِه · أَبْفِلْبَاوْم' },
  { mark: 'غ', rule: 'g الصلبة', ex: 'غْرِيشِنْلَانْد' },
  { mark: 'ي', rule: 'j', ex: 'يَابَان' },
  { mark: 'شْت', rule: 'st في أول الاسم', ex: 'شْتِيفْمُوتَرْشِين · شْتِشْبَالْمِه' },
  { mark: 'ـَايْ', rule: 'ei و ai', ex: 'فْرَنْكْرَايْش' },
  { mark: 'ـُويْ', rule: 'eu و äu', ex: 'نُويْزِيلَانْد' },
  { mark: 'ـَاوْ', rule: 'au', ex: 'بْلَاوْرِيغِن · هَايْدِكْرَاوْت' },
  { mark: 'ـُو', rule: 'u أو ü أو ö', ex: 'تُورْكَاي · أُوسْتِرَايْش' },
  { mark: 'ـَه', rule: 'آخر الاسم: e خفيفة كما في Ende', ex: 'مَالْتَه · دَالِيَه' },
]

// ── Atlas of countries ──────────────────────────────────────────────────────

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

// ── Herbarium of plants ─────────────────────────────────────────────────────

/** Herbarium sheet order: from the flower bed to the forest and the pond. */
export const WORLD_PLANT_GROUP_ORDER: PlantGroupId[] = [
  'flowers',
  'trees',
  'shrubs',
  'herbs',
  'houseplants',
  'forestWater',
]

export const WORLD_PLANT_GROUP_LABELS: Record<PlantGroupId, string> = {
  flowers: 'الزهور والورود',
  trees: 'الأشجار',
  shrubs: 'الشجيرات والمتسلقات',
  herbs: 'الأعشاب والتوابل',
  houseplants: 'نباتات الغرف',
  forestWater: 'نباتات الغابة والماء',
}

/** The German name of each sheet, shown beside its Arabic title. */
export const WORLD_PLANT_GROUP_GERMAN: Record<PlantGroupId, string> = {
  flowers: 'Blumen & Rosen',
  trees: 'Bäume',
  shrubs: 'Sträucher & Kletterpflanzen',
  herbs: 'Kräuter & Gewürze',
  houseplants: 'Zimmerpflanzen',
  forestWater: 'Wald- & Wasserpflanzen',
}

/** How many plants each sheet carries; the validator enforces it. */
export const WORLD_PLANT_GROUP_TARGETS: Record<PlantGroupId, number> = {
  flowers: 30,
  trees: 24,
  shrubs: 16,
  herbs: 24,
  houseplants: 16,
  forestWater: 14,
}

export const WORLD_PLANT_GROUPS = WORLD_PLANT_GROUP_ORDER.map((group) => ({
  group,
  label: WORLD_PLANT_GROUP_LABELS[group],
  german: WORLD_PLANT_GROUP_GERMAN[group],
  plants: WORLD_PLANTS.filter((plant) => plant.group === group),
}))

/** Distinct botanical families across the herbarium. */
export const PLANT_FAMILY_COUNT = new Set(
  WORLD_PLANTS.map((plant) => plant.family),
).size

/** The form written with its article, e.g. die Rose. */
export function plantWithArticle(plant: WorldPlant): string {
  return `${plant.article} ${plant.de}`
}

/** The text sent to the German voice, e.g. die Rose. */
export function spokenPlantName(plant: WorldPlant): string {
  return plantWithArticle(plant)
}

/**
 * One index per screen load: German and Arabic names outrank the respelling,
 * notes, family and kind, and a plain Arabic query without diacritics
 * reaches the vocalised pronunciation (روزه → رُوزِه).
 */
export function createPlantSearchIndex(
  plants: WorldPlant[] = WORLD_PLANTS,
): SearchIndex<WorldPlant> {
  return createSearchIndex(
    plants.map((plant) => ({
      value: plant,
      head: [plant.de, plantWithArticle(plant), plant.ar],
      body: [
        plant.say,
        plant.note ?? '',
        plant.family,
        plant.familyDe,
        plant.kind,
        plant.plural ?? '',
        WORLD_PLANT_GROUP_LABELS[plant.group],
      ],
    })),
  )
}
