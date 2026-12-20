import { TYPE_META } from './encyclopedia'
import { createSearchIndex, type SearchIndex } from './search'
import { normalize } from './text'
import type { WorldSearchHit } from './topicSearch'
import type { WorldFocus } from './worldFocus'

/**
 * One search across every tab except verbs. Verbs keep their own index and
 * morphological lookup in Home; those stay instant. No dictionary is imported
 * at startup: both the core tabs and the encyclopedia load on the first
 * cross-section query, so the home bundle carries no dictionary payload.
 */
export type GlobalSectionId =
  | 'nouns'
  | 'adjectives'
  | 'articles'
  | 'pronouns'
  | 'prepositions'
  | 'adverbs'
  | 'conjunctions'
  | 'encyclopedia'
  | 'scenarios'
  | 'world'

export type GlobalHit = {
  section: GlobalSectionId
  id: string
  title: string
  gloss: string
  meta?: string
  path: string
  /** German headwords are isolated left-to-right. */
  ltr?: boolean
  /** World hits carry the section and term to open after navigation. */
  focus?: WorldFocus
}

export type GlobalGroup = {
  id: GlobalSectionId
  label: string
  total: number
  hits: GlobalHit[]
}

const GROUP_LIMIT = 4
const ENCYCLOPEDIA_LIMIT = 5

type CoreEntry = {
  id: GlobalSectionId
  label: string
  index: SearchIndex<GlobalHit>
}

function hit(
  section: GlobalSectionId,
  id: string,
  title: string,
  gloss: string,
  path: string,
  meta?: string,
  ltr = true,
): GlobalHit {
  return { section, id, title, gloss, meta, path, ltr }
}

async function buildCoreIndexes(): Promise<CoreEntry[]> {
  const [
    { NOUNS },
    { ADJECTIVES },
    { ARTICLES },
    { PRONOUNS },
    { PREPOSITIONS },
    { ADVERBS },
    { CONJUNCTIONS },
  ] = await Promise.all([
    import('../data/nouns'),
    import('../data/adjectives'),
    import('../data/articles'),
    import('../data/pronouns'),
    import('../data/prepositions'),
    import('../data/adverbs'),
    import('../data/conjunctions'),
  ])

  const nounIndex = createSearchIndex<GlobalHit>(
    NOUNS.map((noun) => {
      const value = hit(
        'nouns',
        noun.id,
        `${noun.article} ${noun.lemma}`,
        noun.ar,
        `/noun/${encodeURIComponent(noun.id)}`,
        noun.level,
      )
      return {
        value,
        head: [
          noun.lemma,
          `${noun.article} ${noun.lemma}`,
          noun.plural ?? '',
          noun.ar,
        ],
        body: [
          noun.level,
          noun.domain,
          noun.genitive,
          noun.plural ?? '',
          noun.note ?? '',
          noun.special ?? '',
          noun.pluralNote ?? '',
          ...noun.senses.flatMap((sense) => [
            sense.ar,
            sense.de,
            sense.note ?? '',
            ...(sense.examples ?? []).flatMap((example) => [
              example.de,
              example.ar,
            ]),
          ]),
          ...noun.examples.flatMap((example) => [example.de, example.ar]),
          ...noun.collocations.flatMap((item) => [item.de, item.ar]),
          ...noun.derivations.flatMap((item) => [item.de, item.ar]),
        ],
      }
    }),
  )

  const adjectiveIndex = createSearchIndex<GlobalHit>(
    ADJECTIVES.map((adjective) => ({
      value: hit(
        'adjectives',
        adjective.id,
        adjective.id,
        adjective.ar,
        `/adjective/${encodeURIComponent(adjective.id)}`,
        adjective.level,
      ),
      head: [adjective.id, adjective.ar, adjective.comp, adjective.sup],
      body: [
        adjective.level,
        adjective.compAr,
        adjective.note ?? '',
        adjective.arAgree.m,
        adjective.arAgree.f,
        adjective.arAgree.p,
      ],
    })),
  )

  const articleIndex = createSearchIndex<GlobalHit>(
    ARTICLES.map((article) => ({
      value: hit(
        'articles',
        article.id,
        article.de,
        article.gloss,
        `/article/${encodeURIComponent(article.id)}`,
        article.level,
      ),
      head: [article.de, article.ar, article.short, ...article.forms],
      body: [
        article.level,
        article.gloss,
        article.job,
        article.core,
        ...article.examples.flatMap((example) => [example.de, example.ar]),
        ...article.tables.flatMap((table) =>
          table.rows.flatMap((row) => row.cells),
        ),
      ],
    })),
  )

  const pronounIndex = createSearchIndex<GlobalHit>(
    PRONOUNS.map((pronoun) => ({
      value: hit(
        'pronouns',
        pronoun.id,
        pronoun.de,
        pronoun.gloss,
        `/pronoun/${encodeURIComponent(pronoun.id)}`,
        pronoun.level,
      ),
      head: [pronoun.de, pronoun.ar, pronoun.short, ...pronoun.forms],
      body: [
        pronoun.level,
        pronoun.gloss,
        pronoun.job,
        pronoun.core,
        ...pronoun.examples.flatMap((example) => [example.de, example.ar]),
      ],
    })),
  )

  const prepositionIndex = createSearchIndex<GlobalHit>(
    PREPOSITIONS.map((preposition) => ({
      value: hit(
        'prepositions',
        preposition.id,
        preposition.lemma,
        preposition.gloss,
        `/preposition/${encodeURIComponent(preposition.id)}`,
        preposition.level,
      ),
      head: [preposition.lemma, preposition.gloss],
      body: [
        preposition.level,
        preposition.caseNote,
        preposition.note ?? '',
        ...preposition.senses.flatMap((sense) => [
          sense.ar,
          sense.de,
          sense.example.de,
          sense.example.ar,
        ]),
        ...preposition.government.map((item) => `${item.pattern} ${item.ar}`),
      ],
    })),
  )

  const adverbIndex = createSearchIndex<GlobalHit>(
    ADVERBS.map((adverb) => ({
      value: hit(
        'adverbs',
        adverb.id,
        adverb.lemma,
        adverb.gloss,
        `/adverb/${encodeURIComponent(adverb.id)}`,
        adverb.level,
      ),
      head: [adverb.lemma, adverb.gloss],
      body: [
        adverb.level,
        adverb.semantic,
        adverb.syntax,
        adverb.note ?? '',
        ...adverb.senses.flatMap((sense) => [
          sense.ar,
          sense.de,
          sense.example.de,
          sense.example.ar,
        ]),
        ...adverb.structures.map((item) => `${item.pattern} ${item.ar}`),
      ],
    })),
  )

  const conjunctionIndex = createSearchIndex<GlobalHit>(
    CONJUNCTIONS.map((conjunction) => ({
      value: hit(
        'conjunctions',
        conjunction.id,
        conjunction.lemma,
        conjunction.gloss,
        `/conjunction/${encodeURIComponent(conjunction.id)}`,
        conjunction.level,
      ),
      head: [conjunction.lemma, conjunction.gloss, conjunction.pattern ?? ''],
      body: [
        conjunction.level,
        conjunction.job,
        conjunction.logic,
        conjunction.order,
        conjunction.note ?? '',
        ...conjunction.examples.flatMap((example) => [example.de, example.ar]),
        ...conjunction.mistakes.flatMap((mistake) => [
          mistake.wrong,
          mistake.right,
          mistake.why,
        ]),
      ],
    })),
  )

  return [
    { id: 'nouns', label: 'الأسماء', index: nounIndex },
    { id: 'adjectives', label: 'الصفات', index: adjectiveIndex },
    { id: 'articles', label: 'الأدوات والمحددات', index: articleIndex },
    { id: 'pronouns', label: 'الضمائر', index: pronounIndex },
    { id: 'prepositions', label: 'حروف الجر', index: prepositionIndex },
    { id: 'adverbs', label: 'الظروف', index: adverbIndex },
    { id: 'conjunctions', label: 'أدوات الربط', index: conjunctionIndex },
  ]
}

let coreIndexes: Promise<CoreEntry[]> | null = null

function getCoreIndexes(): Promise<CoreEntry[]> {
  if (!coreIndexes) {
    coreIndexes = buildCoreIndexes().catch((error: unknown) => {
      // A failed chunk load can be retried on the next keystroke.
      coreIndexes = null
      throw error
    })
  }
  return coreIndexes
}

function toWorldHit(result: WorldSearchHit): GlobalHit {
  if (result.kind === 'topic') {
    const { entry, section } = result.ref
    return {
      ...hit(
        'world',
        `topic:${section.id}:${entry.de}`,
        `${entry.article} ${entry.articleForm ?? entry.de}`,
        entry.ar,
        '/world',
        section.name,
      ),
      focus: { section: section.id, query: entry.de },
    }
  }
  if (result.kind === 'country') {
    const country = result.country
    return {
      ...hit(
        'world',
        `country:${country.de}`,
        country.article
          ? `${country.article} ${country.articleForm ?? country.de}`
          : country.de,
        country.ar,
        '/world',
        'دولة',
      ),
      focus: { section: 'countries', query: country.de },
    }
  }
  if (result.kind === 'plant') {
    const plant = result.plant
    return {
      ...hit(
        'world',
        `plant:${plant.de}`,
        `${plant.article} ${plant.de}`,
        plant.ar,
        '/world',
        plant.kind,
      ),
      focus: { section: 'plants', query: plant.de },
    }
  }
  const animal = result.animal
  return {
    ...hit(
      'world',
      `animal:${animal.de}`,
      `${animal.article} ${animal.de}`,
      animal.ar,
      '/world',
      animal.kind,
    ),
    focus: { section: 'animals', query: animal.de },
  }
}

export type GlobalProgress = {
  groups: GlobalGroup[]
  heavyDone: boolean
}

export type GlobalSearchOptions = {
  /** When false, only the seven lightweight tabs run (no encyclopedia load). */
  includeHeavy?: boolean
}

/**
 * Ranked groups for every non-verb section, delivered in two stages. The
 * seven core tabs are small and resolve first; the callback receives them
 * immediately, then the encyclopedia, scenarios and world are appended when
 * their larger chunks arrive. The promise resolves with the final list.
 */
export async function searchGlobalSections(
  raw: string,
  onProgress?: (progress: GlobalProgress) => void,
  options?: GlobalSearchOptions,
): Promise<GlobalGroup[]> {
  const query = raw.trim()
  if (normalize(query).length < 2) return []

  const coreGroups: GlobalGroup[] = []

  try {
    const core = await getCoreIndexes()
    for (const entry of core) {
      const values = entry.index.search(query)
      if (values.length === 0) continue
      coreGroups.push({
        id: entry.id,
        label: entry.label,
        total: values.length,
        hits: values.slice(0, GROUP_LIMIT),
      })
    }
  } catch {
    // The heavy sections below still get their chance.
  }

  if (options?.includeHeavy === false) {
    onProgress?.({ groups: coreGroups.slice(), heavyDone: true })
    return coreGroups
  }

  // Show the lightweight results before the encyclopedia chunk is fetched.
  onProgress?.({ groups: coreGroups.slice(), heavyDone: false })

  const heavyGroups: GlobalGroup[] = []

  try {
    const [encyclopediaSearch, worldSearch] = await Promise.all([
      import('./encyclopediaSearch'),
      import('./topicSearch'),
    ])

    const entries = encyclopediaSearch.searchEntries(query)
    if (entries.length > 0) {
      heavyGroups.push({
        id: 'encyclopedia',
        label: 'الموسوعة',
        total: entries.length,
        hits: entries.slice(0, ENCYCLOPEDIA_LIMIT).map((entry) =>
          hit(
            'encyclopedia',
            entry.id,
            entry.de,
            entry.ar,
            `/encyclopedia/${encodeURIComponent(entry.id)}`,
            `${entry.level} · ${TYPE_META[entry.type].short}`,
          ),
        ),
      })
    }

    const scenarios = encyclopediaSearch.searchScenarios(query)
    if (scenarios.length > 0) {
      heavyGroups.push({
        id: 'scenarios',
        label: 'مواقف حياتية',
        total: scenarios.length,
        hits: scenarios.slice(0, GROUP_LIMIT).map((scenario) =>
          hit(
            'scenarios',
            scenario.id,
            scenario.titleDe,
            scenario.title,
            `/encyclopedia/scene/${encodeURIComponent(scenario.id)}`,
            `${scenario.level} · موقف`,
          ),
        ),
      })
    }

    const worldHits = worldSearch.ALL_WORLD_SEARCH.search(query)
    if (worldHits.length > 0) {
      heavyGroups.push({
        id: 'world',
        label: 'العالم',
        total: worldHits.length,
        hits: worldHits.slice(0, GROUP_LIMIT).map(toWorldHit),
      })
    }
  } catch {
    // Offline precache or a stale deployment can miss a late chunk; the
    // seven core tabs are already complete without it.
  }

  return [...coreGroups, ...heavyGroups]
}
