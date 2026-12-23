/**
 * The K3 personal card: one local object, many materials.
 *
 * Everything lives in localStorage on this device. Nothing about the card is
 * ever sent anywhere; it is a private object the learner builds for herself.
 */

export const CARD_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
export type CardLevel = (typeof CARD_LEVELS)[number]

export const LEVEL_LABELS: Record<CardLevel, string> = {
  A1: 'مبتدئ',
  A2: 'أساسي',
  B1: 'متوسّط',
  B2: 'فوق المتوسّط',
  C1: 'متقدّم',
  C2: 'إتقان',
}

export const CARD_THEMES = [
  { id: 'glut', ar: 'عنّاب', de: 'Glut' },
  { id: 'noir', ar: 'ليل', de: 'Noir' },
  { id: 'nacht', ar: 'نيلي', de: 'Nacht' },
  { id: 'wald', ar: 'زمرد', de: 'Wald' },
  { id: 'ivoire', ar: 'عاج', de: 'Ivoire' },
  { id: 'safran', ar: 'زعفران', de: 'Safran' },
] as const
export type CardThemeId = (typeof CARD_THEMES)[number]['id']

export const CARD_METALS = [
  { id: 'gold', ar: 'ذهب', de: 'Gold' },
  { id: 'champagne', ar: 'شمبانيا', de: 'Champagner' },
  { id: 'silver', ar: 'فضة', de: 'Silber' },
  { id: 'copper', ar: 'نحاس', de: 'Kupfer' },
  { id: 'rose', ar: 'وردي', de: 'Rosé' },
  { id: 'platin', ar: 'بلاتين', de: 'Platin' },
] as const
export type CardMetalId = (typeof CARD_METALS)[number]['id']

export const CARD_FINISHES = [
  { id: 'gloss', ar: 'مصقول', de: 'Poli' },
  { id: 'matte', ar: 'مطفي', de: 'Mat' },
  { id: 'brushed', ar: 'معدني', de: 'Gebürstet' },
] as const
export type CardFinishId = (typeof CARD_FINISHES)[number]['id']

export const CARD_LAYOUTS = [
  { id: 'classic', ar: 'كلاسيك', de: 'Klassik' },
  { id: 'atelier', ar: 'أتيليه', de: 'Atelier' },
  { id: 'moderne', ar: 'حداثي', de: 'Modern' },
] as const
export type CardLayoutId = (typeof CARD_LAYOUTS)[number]['id']

export const CARD_TYPE_STYLES = [
  { id: 'signature', ar: 'توقيع', de: 'Signatur', hint: 'سيريف مجلّد' },
  { id: 'modern', ar: 'هادئ', de: 'Ruhig', hint: 'خفيف وواسع' },
  { id: 'bold', ar: 'مجلّد', de: 'Geprägt', hint: 'ثقيل وحاضر' },
] as const
export type CardTypeStyleId = (typeof CARD_TYPE_STYLES)[number]['id']

export const CARD_MOTIFS = [
  { id: 'sun', ar: 'الشمس', de: 'Sonne' },
  { id: 'flame', ar: 'اللهب', de: 'Flamme' },
  { id: 'star', ar: 'النجمة', de: 'Stern' },
  { id: 'moon', ar: 'الهلال', de: 'Mond' },
  { id: 'alps', ar: 'الجبل', de: 'Berge' },
  { id: 'wave', ar: 'الموج', de: 'Welle' },
] as const
export type CardMotifId = (typeof CARD_MOTIFS)[number]['id']

export const CARD_EDITIONS = [
  { id: 'prive', de: 'PRIVÉ', ar: 'خاصة', note: 'توقيع K3 الكلاسيكي.' },
  { id: 'signatur', de: 'SIGNATUR', ar: 'توقيع', note: 'لمن يترك أثرًا حيث يحلّ.' },
  { id: 'atelier', de: 'ATELIER', ar: 'أتيليه', note: 'لمن يصنع كل تفصيلة بيده.' },
] as const
export type CardEditionId = (typeof CARD_EDITIONS)[number]['id']

export const CARD_LIMITS = {
  name: 32,
  latinName: 32,
  role: 26,
  city: 18,
  favoriteWord: 22,
  motto: 44,
  backNote: 64,
} as const

export const FAVORITE_WORD_IDEAS = [
  'Fernweh',
  'Zeitgeist',
  'Gemütlichkeit',
  'Heimat',
  'Wanderlust',
  'Schmetterling',
] as const

export const ROLE_IDEAS = [
  'متعلّم ألمانية',
  'طبيب',
  'مهندس',
  'طالب',
  'مصمّم',
] as const

export type IdCardData = {
  name: string
  latinName: string
  role: string
  city: string
  level: CardLevel
  since: number
  favoriteWord: string
  motto: string
  theme: CardThemeId
  metal: CardMetalId
  finish: CardFinishId
  layout: CardLayoutId
  typeStyle: CardTypeStyleId
  motif: CardMotifId
  edition: CardEditionId
  showLevel: boolean
  showCity: boolean
  showFavoriteWord: boolean
  showMotto: boolean
  backNote: string
}

export type StoredCard = {
  data: IdCardData
  issuedAt: number | null
  serial: string
}

export function createDefaultCard(now: Date = new Date()): IdCardData {
  return {
    name: '',
    latinName: '',
    role: '',
    city: '',
    level: 'A1',
    since: now.getFullYear(),
    favoriteWord: '',
    motto: '',
    theme: 'glut',
    metal: 'gold',
    finish: 'gloss',
    layout: 'classic',
    typeStyle: 'signature',
    motif: 'sun',
    edition: 'prive',
    showLevel: true,
    showCity: true,
    showFavoriteWord: true,
    showMotto: true,
    backNote: '',
  }
}

/** The specimen card on the invitation: complete, but clearly a sample. */
export function createSpecimenCard(now: Date = new Date()): IdCardData {
  return {
    ...createDefaultCard(now),
    name: 'ليان',
    latinName: 'Layan',
    role: 'متعلّمة ألمانية',
    city: 'برلين',
    level: 'B1',
    favoriteWord: 'Fernweh',
    motto: 'كلمة كل يوم تقرّبني من ألمانيا',
    backNote: 'الجمال في التفاصيل، واللغة في التكرار.',
  }
}

function oneOf<T extends string>(
  value: unknown,
  options: readonly { id: T }[],
  fallback: T,
): T {
  return typeof value === 'string' && options.some((item) => item.id === value)
    ? (value as T)
    : fallback
}

function parseLevel(value: unknown, fallback: CardLevel): CardLevel {
  return typeof value === 'string' &&
    (CARD_LEVELS as readonly string[]).includes(value)
    ? (value as CardLevel)
    : fallback
}

/** Replace control characters with spaces without a control-character regex. */
function stripControls(value: string): string {
  let out = ''
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    out += code < 32 || code === 127 ? ' ' : value[index]
  }
  return out
}

/** Storage parsing trims and collapses whitespace. */
function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return stripControls(value).replace(/\s+/g, ' ').trim().slice(0, max)
}

/** Live editing keeps the user's spaces; only control characters and length are capped. */
export function capCardText(value: string, max: number): string {
  return stripControls(value).slice(0, max)
}

export function parseCardData(
  raw: unknown,
  now: Date = new Date(),
): IdCardData {
  const defaults = createDefaultCard(now)
  if (!raw || typeof raw !== 'object') return defaults
  const row = raw as Record<string, unknown>
  const currentYear = now.getFullYear()
  const sinceRaw =
    typeof row.since === 'number' && Number.isFinite(row.since)
      ? Math.round(row.since)
      : defaults.since
  const yearOptions = cardYearOptions(now)
  const since = yearOptions.includes(sinceRaw) ? sinceRaw : currentYear

  return {
    name: clean(row.name, CARD_LIMITS.name),
    latinName: clean(row.latinName, CARD_LIMITS.latinName),
    role: clean(row.role, CARD_LIMITS.role),
    city: clean(row.city, CARD_LIMITS.city),
    level: parseLevel(row.level, defaults.level),
    since,
    favoriteWord: clean(row.favoriteWord, CARD_LIMITS.favoriteWord),
    motto: clean(row.motto, CARD_LIMITS.motto),
    theme: oneOf(row.theme, CARD_THEMES, defaults.theme),
    metal: oneOf(row.metal, CARD_METALS, defaults.metal),
    finish: oneOf(row.finish, CARD_FINISHES, defaults.finish),
    layout: oneOf(row.layout, CARD_LAYOUTS, defaults.layout),
    typeStyle: oneOf(row.typeStyle, CARD_TYPE_STYLES, defaults.typeStyle),
    motif: oneOf(row.motif, CARD_MOTIFS, defaults.motif),
    edition: oneOf(row.edition, CARD_EDITIONS, defaults.edition),
    showLevel: row.showLevel !== false,
    showCity: row.showCity !== false,
    showFavoriteWord: row.showFavoriteWord !== false,
    showMotto: row.showMotto !== false,
    backNote: clean(row.backNote, CARD_LIMITS.backNote),
  }
}

export function cardYearOptions(now: Date = new Date()): number[] {
  const currentYear = now.getFullYear()
  const years: number[] = []
  for (let year = currentYear; year >= currentYear - 12; year -= 1) {
    years.push(year)
  }
  return years
}

export function generateSerial(cardName: string, now: Date = new Date()): string {
  const seed = `${cardName.trim().toLowerCase()}|${now.getTime()}`
  let hash = 0x811c9dc5
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  const first = 1000 + (hash % 9000)
  const second = 1000 + ((hash >>> 11) % 9000)
  const year = String(now.getFullYear()).slice(-2)
  return `${first} ${second} ${year}`
}

/** Scales the embossed name so long Arabic or Latin names still sit on one or two lines. */
export function cardNameScale(name: string): number {
  const length = Array.from(name.trim()).length
  if (length <= 9) return 1
  if (length <= 14) return 0.86
  if (length <= 20) return 0.74
  if (length <= 26) return 0.62
  return 0.52
}

export function hasDraftName(card: IdCardData): boolean {
  return card.name.trim().length > 0
}

// ── Storage ────────────────────────────────────────────────────────────────

const CARD_KEY = 'f3i:card:v1'
const SERIAL_PATTERN = /^\d{4} \d{4} \d{2}$/

export function parseStoredCard(
  raw: unknown,
  now: Date = new Date(),
): StoredCard | null {
  if (!raw || typeof raw !== 'object') return null
  const row = raw as Record<string, unknown>
  const data = parseCardData(row.data, now)
  const issuedAt =
    typeof row.issuedAt === 'number' &&
    Number.isFinite(row.issuedAt) &&
    row.issuedAt > 0
      ? row.issuedAt
      : null
  const rawSerial =
    typeof row.serial === 'string' && SERIAL_PATTERN.test(row.serial)
      ? row.serial
      : ''
  // An issued card without a name is invalid: keep the design as a draft
  // instead of ever rendering a nameless card as final.
  if (issuedAt === null || rawSerial === '' || !hasDraftName(data)) {
    return { data, issuedAt: null, serial: '' }
  }
  return { data, issuedAt, serial: rawSerial }
}

export function loadStoredCard(now: Date = new Date()): StoredCard | null {
  try {
    const raw = localStorage.getItem(CARD_KEY)
    if (!raw) return null
    return parseStoredCard(JSON.parse(raw) as unknown, now)
  } catch {
    return null
  }
}

export function saveStoredCard(card: StoredCard): void {
  try {
    localStorage.setItem(CARD_KEY, JSON.stringify(card))
  } catch {
    /* private mode: the card still lives in memory for this visit */
  }
}

export function clearStoredCard(): void {
  try {
    localStorage.removeItem(CARD_KEY)
  } catch {
    /* nothing to clear */
  }
}
