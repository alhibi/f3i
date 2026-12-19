import { NOUNS, noun } from '../data/adjectiveNouns'
import type {
  AdjExample,
  AdjTheme,
  Adjective,
  AdjectiveDetail,
  BankNoun,
  DegreeBlock,
  GenderBlock,
} from './adjectiveTypes'

export const THEME_LABEL: Record<AdjTheme, string> = {
  core: 'أساسية',
  dimension: 'أبعاد',
  speed: 'سرعة',
  evaluation: 'تقييم',
  weather: 'طقس',
  money: 'مال',
  age: 'عمر',
  taste: 'مذاق',
  emotion: 'مشاعر',
  health: 'صحة',
  strength: 'قوة',
  sound: 'صوت',
  light: 'ضوء',
  clean: 'نظافة',
  quantity: 'كمية',
  weight: 'وزن',
  character: 'طبع',
  safety: 'سلامة',
  time: 'وقت',
  comfort: 'راحة',
  fame: 'شهرة',
}

export const THEME_ORDER: AdjTheme[] = Object.keys(THEME_LABEL) as AdjTheme[]

const ARTICLE: Record<BankNoun['gender'], string> = {
  m: 'Der',
  f: 'Die',
  n: 'Das',
}

const DEMONSTRATIVE: Record<BankNoun['arGender'], string> = {
  m: 'هذا',
  f: 'هذه',
}

const PRONOUN: Record<BankNoun['arGender'], string> = {
  m: 'هو',
  f: 'هي',
}

/** “بيت” → “البيت”; leaves an existing article untouched. */
export function arDefinite(word: string): string {
  return word.startsWith('ال') ? word : `ال${word}`
}

function definiteNoun(item: BankNoun): string {
  return item.defAr ?? arDefinite(item.ar)
}

function singularAgree(adj: Adjective, noun: BankNoun, nounKey?: string): string {
  if (nounKey && adj.arNoun?.[nounKey]) return adj.arNoun[nounKey]
  const agree = noun.human && !noun.child && adj.arHuman ? adj.arHuman : adj.arAgree
  return noun.arGender === 'f' ? agree.f : agree.m
}

/**
 * Arabic marks plurality differently for humans and things: people take a
 * plural adjective, everything else takes the feminine singular.
 */
function pluralAgree(adj: Adjective, noun: BankNoun, nounKey?: string): string {
  if (nounKey && adj.arNounPlural?.[nounKey]) return adj.arNounPlural[nounKey]
  // Children stay in the general agreement even in the plural; otherwise
  // jung would turn «أطفال» into «شباب» if a child noun reached a plural frame.
  const agree = noun.human && !noun.child && adj.arHuman ? adj.arHuman : adj.arAgree
  return noun.human ? agree.p : adj.arAgree.f
}

function positiveStem(adj: Adjective): string {
  return adj.stem ?? adj.id
}

function adjectiveEndings(adj: Adjective) {
  const stem = positiveStem(adj)
  // Adjectives already ending in -e (müde, leise) take -r / -s, not -er / -es.
  const soft = stem.endsWith('e')
  return {
    m: soft ? `${stem}r` : `${stem}er`,
    f: soft ? stem : `${stem}e`,
    n: soft ? `${stem}s` : `${stem}es`,
    pl: soft ? stem : `${stem}e`,
  }
}

function example(key: string, de: string, ar: string): AdjExample {
  return { key, de, ar }
}

function masculineExample(adj: Adjective, nounKey: string, key: string): AdjExample {
  const item = noun(nounKey)
  return example(
    key,
    `Ein ${adjectiveEndings(adj).m} ${item.de}.`,
    `${item.ar} ${singularAgree(adj, item, nounKey)}.`,
  )
}

function feminineExample(adj: Adjective, nounKey: string, key: string): AdjExample {
  const item = noun(nounKey)
  return example(
    key,
    `Eine ${adjectiveEndings(adj).f} ${item.de}.`,
    `${item.ar} ${singularAgree(adj, item, nounKey)}.`,
  )
}

function neuterExample(adj: Adjective, nounKey: string, key: string): AdjExample {
  const item = noun(nounKey)
  return example(
    key,
    `Ein ${adjectiveEndings(adj).n} ${item.de}.`,
    `${item.ar} ${singularAgree(adj, item, nounKey)}.`,
  )
}

function pluralExample(adj: Adjective, nounKey: string, key: string): AdjExample {
  const item = noun(nounKey)
  const form = adjectiveEndings(adj).pl
  return example(
    key,
    `${form.charAt(0).toUpperCase()}${form.slice(1)} ${item.plural}.`,
    `${item.arPlural} ${pluralAgree(adj, item, nounKey)}.`,
  )
}

function superlativeAttributive(adj: Adjective): string {
  return `${adj.sup.slice(0, -2)}e`
}

function buildDegrees(adj: Adjective): DegreeBlock[] {
  const m1 = noun(adj.nouns.m[0])
  const f1 = noun(adj.nouns.f[0])
  const n1 = noun(adj.nouns.n[0])
  // The hero already shows n1, so POSITIVE borrows the second neuter noun
  // instead of repeating the hero sentence word for word.
  const n2 = noun(adj.nouns.n[1])

  const positive: AdjExample[] = [
    example(
      'positive-0',
      `${ARTICLE[m1.gender]} ${m1.de} ist ${adj.id}.`,
      `${definiteNoun(m1)} ${singularAgree(adj, m1, adj.nouns.m[0])}.`,
    ),
    example(
      'positive-1',
      `${ARTICLE[f1.gender]} ${f1.de} ist ${adj.id}.`,
      `${definiteNoun(f1)} ${singularAgree(adj, f1, adj.nouns.f[0])}.`,
    ),
    example(
      'positive-2',
      `${ARTICLE[n2.gender]} ${n2.de} ist ${adj.id}.`,
      `${definiteNoun(n2)} ${singularAgree(adj, n2, adj.nouns.n[1])}.`,
    ),
  ]

  // Adjectives standard German does not normally compare keep only the
  // positive examples; their page explains the point in the note.
  if (adj.nonGradable) {
    return [
      { id: 'positive', label: 'Positiv', ar: 'الأساس', form: adj.id, examples: positive },
    ]
  }

  const comparative: AdjExample[] = adj.pairs.map((pair, index) =>
    example(
      `comparative-${index}`,
      `${pair.a} ${pair.copula ?? 'ist'} ${adj.comp} als ${pair.b}.`,
      pair.ar,
    ),
  )
  comparative.push(
    adj.change
      ? example('comparative-2', adj.change.de, adj.change.ar)
      : example(
          'comparative-2',
          `${ARTICLE[n1.gender]} ${n1.de} ist ${adj.comp} geworden.`,
          `${n1.arGender === 'f' ? 'أصبحت' : 'أصبح'} ${definiteNoun(n1)} ${adj.compAr}.`,
        ),
  )

  const isPhrase = adj.compAr.includes(' ')
  const supAr = arDefinite(adj.compAr)
  const generatedSuperlative: AdjExample[] = [
    example(
      'superlative-0',
      `Das ist das ${superlativeAttributive(adj)} ${n1.de}.`,
      isPhrase
        ? `${DEMONSTRATIVE[n1.arGender]} ${definiteNoun(n1)} ${PRONOUN[n1.arGender]} ${supAr}.`
        : `${DEMONSTRATIVE[n1.arGender]} ${adj.compAr} ${n1.ar}.`,
    ),
    example(
      'superlative-1',
      `Der ${m1.de} ist am ${adj.sup}.`,
      `${definiteNoun(m1)} ${PRONOUN[m1.arGender]} ${supAr}.`,
    ),
    example(
      'superlative-2',
      `Die ${f1.de} ist am ${adj.sup}.`,
      `${definiteNoun(f1)} ${PRONOUN[f1.arGender]} ${supAr}.`,
    ),
  ]

  return [
    { id: 'positive', label: 'Positiv', ar: 'الأساس', form: adj.id, examples: positive },
    {
      id: 'comparative',
      label: 'Komparativ',
      ar: 'المقارنة',
      form: adj.comp,
      examples: comparative,
    },
    {
      id: 'superlative',
      label: 'Superlativ',
      ar: 'التفضيل',
      form: `am ${adj.sup}`,
      examples: adj.superlativeOverride ?? generatedSuperlative,
    },
  ]
}

function buildGenders(adj: Adjective): GenderBlock[] {
  const endings = adjectiveEndings(adj)
  const m = adj.nouns.m.map((key, index) => masculineExample(adj, key, `m-${index}`))
  const f = adj.nouns.f.map((key, index) => feminineExample(adj, key, `f-${index}`))
  const n = adj.nouns.n.map((key, index) => neuterExample(adj, key, `n-${index}`))
  const pl = (['m', 'f', 'n'] as const).map((gender, index) =>
    pluralExample(adj, adj.nouns[gender][0], `pl-${index}`),
  )

  return [
    { id: 'm', label: 'Maskulin', ar: 'المذكر', form: endings.m, examples: m },
    { id: 'f', label: 'Feminin', ar: 'المؤنث', form: endings.f, examples: f },
    { id: 'n', label: 'Neutrum', ar: 'المحايد', form: endings.n, examples: n },
    { id: 'pl', label: 'Plural', ar: 'الجمع', form: endings.pl, examples: pl },
  ]
}

export function adjectiveDetail(adj: Adjective): AdjectiveDetail {
  const n1 = noun(adj.nouns.n[0])
  const endings = adjectiveEndings(adj)

  return {
    hero: example(
      'hero',
      `${ARTICLE[n1.gender]} ${n1.de} ist ${adj.id}.`,
      `${definiteNoun(n1)} ${singularAgree(adj, n1, adj.nouns.n[0])}.`,
    ),
    forms: {
      positive: adj.id,
      comparative: adj.comp,
      superlative: `am ${adj.sup}`,
      m: endings.m,
      f: endings.f,
      n: endings.n,
      pl: endings.pl,
    },
    degrees: buildDegrees(adj),
    genders: buildGenders(adj),
  }
}

/** Every sentence shown on the page: the hero card plus the seven blocks. */
export function exampleCount(detail: AdjectiveDetail): number {
  const blocks = [...detail.degrees, ...detail.genders].reduce(
    (total, block) => total + block.examples.length,
    0,
  )
  return blocks + (detail.hero.de ? 1 : 0)
}

/** Number of inflection blocks: 3 degrees + 4 gender/number forms. */
export function formCount(detail: AdjectiveDetail): number {
  return detail.degrees.length + detail.genders.length
}

/** Every noun key used by an adjective, for validation. */
export function nounKeys(adj: Adjective): string[] {
  return [...adj.nouns.m, ...adj.nouns.f, ...adj.nouns.n]
}

export function knownNoun(key: string): boolean {
  return Boolean(NOUNS[key])
}
