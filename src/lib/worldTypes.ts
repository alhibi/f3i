/** The World tab: the atlas of countries, the herbarium of plants, and the bestiary of animals. */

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

export type PlantGroupId =
  | 'flowers'
  | 'trees'
  | 'shrubs'
  | 'herbs'
  | 'houseplants'
  | 'forestWater'

export type WorldPlant = {
  /** The German name without its article, e.g. Rose, Apfelbaum. */
  de: string
  /** The Arabic plant name, e.g. وردة. */
  ar: string
  /** How the German name sounds, written in vocalised Arabic letters. */
  say: string
  /** Every German plant name takes der, die or das. */
  article: CountryArticle
  /** The bare plural, e.g. Rosen; omitted where it is not used. */
  plural?: string
  /** The botanical family in Arabic, e.g. الفصيلة الوردية. */
  family: string
  /** The botanical family as Germans name it, e.g. Rosengewächse. */
  familyDe: string
  /** The growth type or use in Arabic, e.g. شجرة نفضية. */
  kind: string
  /** A short Arabic note for doubles, warnings or alternative names. */
  note?: string
  group: PlantGroupId
}

export type AnimalGroupId =
  | 'petsFarm'
  | 'wildMammals'
  | 'birds'
  | 'reptilesAmphibians'
  | 'fishWater'
  | 'insects'

export type WorldAnimal = {
  /** The German name without its article, e.g. Hund, Pferd. */
  de: string
  /** The Arabic animal name, e.g. كلب. */
  ar: string
  /** How the German name sounds, written in vocalised Arabic letters. */
  say: string
  /** Every German animal name takes der, die or das. */
  article: CountryArticle
  /** The bare plural, e.g. Hunde; omitted where singular and plural match. */
  plural?: string
  /** The animal group in Arabic, e.g. المجموعة الكلبية. */
  family: string
  /** The animal group as Germans name it, e.g. Hunde. */
  familyDe: string
  /** The kind or role in Arabic, e.g. ثديي أليف، طائر جارح. */
  kind: string
  /** A short Arabic note for gender forms, young, warnings or alternatives. */
  note?: string
  group: AnimalGroupId
}

export type TopicSectionId =
  | 'geography'
  | 'weather'
  | 'minerals'
  | 'fungiMicrobes'
  | 'space'
  | 'body'
  | 'food'
  | 'home'
  | 'clothing'
  | 'professions'
  | 'transport'
  | 'musicArts'
  | 'scienceTech'
  | 'sports'
  | 'architecture'
  | 'emotions'
  | 'timeMeasure'

export type WorldSectionId = 'countries' | 'plants' | 'animals' | TopicSectionId

export type WorldSection = {
  id: WorldSectionId
  /** Short chapter name shown on the rack. */
  name: string
  /** One-line hint of what the chapter holds. */
  preview: string
  status: 'open' | 'upcoming'
}

/** One noun in the exploratory encyclopedia: section → category → type → entry. */
export type WorldTopicEntry = {
  /** The German common word without its article, e.g. Berg, Sonne. */
  de: string
  /** The precise Arabic meaning, e.g. جبل. */
  ar: string
  /** The German pronunciation in vocalised Arabic letters, e.g. بِيرْغ. */
  say: string
  /** Every topic entry is a German noun and takes der, die or das. */
  article: CountryArticle
  /** The inflected form after the article when it differs, e.g. Schwarze Loch. */
  articleForm?: string
  /** The bare German plural when it differs from the singular. */
  plural?: string
  /** The kind, role or domain in Arabic, e.g. مرتفع صخري. */
  kind: string
  /** The scientific or Latin term where it differs from the common word. */
  scientific?: string
  /** A short Arabic note for usage, gender or meaning distinctions. */
  note?: string
}

export type WorldTopicType = {
  id: string
  /** Arabic name of the type, e.g. المرتفعات والمنخفضات. */
  name: string
  /** German name of the type, e.g. Höhenformen. */
  german: string
  /** One-line Arabic introduction to the type. */
  intro: string
  entries: WorldTopicEntry[]
}

export type WorldTopicCategory = {
  id: string
  /** Arabic name of the category, e.g. أشكال اليابسة. */
  name: string
  /** German name of the category, e.g. Landformen. */
  german: string
  /** One-line Arabic introduction to the category. */
  blurb: string
  types: WorldTopicType[]
}

export type WorldTopicData = {
  id: TopicSectionId
  /** Arabic section title, e.g. الجغرافيا والتضاريس. */
  name: string
  /** German section title, e.g. Geografie & Landschaft. */
  german: string
  /** Short Arabic hint shown on the section rack. */
  preview: string
  /** One-line Arabic introduction shown on the section cover. */
  lede: string
  categories: WorldTopicCategory[]
}

export type TopicPatternId = TopicSectionId

export type TopicTheme = {
  /** Decorative accent and highlight colour. */
  accent: string
  /** Dark cover gradient start. */
  deep: string
  /** Darker cover gradient end and strong paper text. */
  ink: string
  /** Light text on the dark cover. */
  cream: string
  /** Tinted paper wash for cards and chips. */
  soft: string
  pattern: TopicPatternId
}

/** A resolved topic section with its visual theme and counts. */
export type WorldTopic = WorldTopicData & {
  order: number
  theme: TopicTheme
  entryCount: number
  categoryCount: number
  typeCount: number
}

/** One entry with the path that leads to it. */
export type TopicTermRef = {
  entry: WorldTopicEntry
  section: WorldTopic
  category: WorldTopicCategory
  type: WorldTopicType
}
