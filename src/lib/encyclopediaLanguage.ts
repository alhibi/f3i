import type { EncyclopediaEntry } from './encyclopediaTypes'
import { normalize } from './text'

/**
 * Grammatical words that cannot anchor a dialogue to its headword on their own.
 * The list is written in normalized form (ä→a, ß→ss), because normalize() runs
 * before the lookup.
 */
const STOPWORDS = new Set(
  [
    'der',
    'die',
    'das',
    'den',
    'dem',
    'des',
    'ein',
    'eine',
    'einen',
    'einem',
    'einer',
    'eines',
    'sich',
    'zu',
    'in',
    'im',
    'an',
    'am',
    'auf',
    'mit',
    'für',
    'von',
    'vom',
    'bei',
    'beim',
    'aus',
    'nach',
    'vor',
    'über',
    'unter',
    'um',
    'oder',
    'und',
    'nicht',
    'kein',
    'keine',
    'keinen',
    'keinem',
    'keiner',
    'es',
    'er',
    'sie',
    'ich',
    'du',
    'wir',
    'ihr',
    'man',
    'etwas',
    'jemandem',
    'jemanden',
    'jemand',
    'sein',
    'haben',
    'werden',
    'wie',
    'was',
    'wo',
    'wenn',
    'dass',
    'als',
    'auch',
    'noch',
    'nur',
    'mehr',
    'sehr',
    'doch',
    'mal',
    'denn',
    'aber',
    'sondern',
    'ob',
    'wer',
    'wen',
    'wem',
    'wessen',
    'dieser',
    'diese',
    'dieses',
    'diesen',
    'diesem',
    'alle',
    'alles',
    'viele',
    'viel',
    'gut',
    'guten',
    'bitte',
    'danke',
    'ja',
    'nein',
    'ab',
    'so',
    'da',
  ].map((word) => normalize(word)),
)

/**
 * Separable prefixes. For anmelden the dialogue may say "ich melde mich an",
 * so the verb stem after the prefix is checked as well.
 */
const SEPARABLE_PREFIXES = [
  'zurueck',
  'zusammen',
  'weiter',
  'gegenueber',
  'auseinander',
  'entlang',
  'vorbei',
  'voraus',
  'herein',
  'hinein',
  'hinaus',
  'herum',
  'umher',
  'an',
  'auf',
  'aus',
  'bei',
  'ein',
  'fest',
  'frei',
  'her',
  'hin',
  'los',
  'mit',
  'nach',
  'vor',
  'weg',
  'zu',
  'ab',
].map((prefix) => normalize(prefix))

/**
 * Irregular forms that share no usable stem with their citation form.
 * The values are normalized German words that may appear in a dialogue.
 */
const IRREGULAR_FORMS: Record<string, string[]> = {
  wissen: ['weiss', 'weisst', 'wusst', 'wusste', 'gewusst'],
  nehmen: ['nimmt', 'nahm', 'nahmen', 'genommen'],
  geben: ['gibt', 'gibst', 'gab', 'gaben', 'gegeben'],
  sehen: ['sieht', 'siehst', 'sah', 'sahen', 'gesehen'],
  sprechen: ['spricht', 'sprichst', 'sprach', 'sprachen', 'gesprochen'],
  fahren: ['fahrt', 'faehrt', 'fuhr', 'fuhren', 'gefahren'],
  essen: ['isst', 'esst', 'ass', 'assen', 'gegessen'],
  trinken: ['trinkt', 'trank', 'tranken', 'getrunken'],
  schlafen: ['schlaft', 'schlaeft', 'schlief', 'schliefen', 'geschlafen'],
  laufen: ['lauft', 'laeuft', 'lief', 'liefen', 'gelaufen'],
  lesen: ['liest', 'las', 'lasen', 'gelesen'],
  schreiben: ['schreibt', 'schrieb', 'schrieben', 'geschrieben'],
  finden: ['findet', 'fand', 'fanden', 'gefunden'],
  bleiben: ['bleibt', 'blieb', 'blieben', 'geblieben'],
  gehen: ['geht', 'ging', 'gingen', 'gegangen'],
  kommen: ['kommt', 'kam', 'kamen', 'gekommen'],
  kennen: ['kannte', 'kanntest', 'kannten', 'gekannt'],
  denken: ['dachte', 'dachtest', 'dachten', 'gedacht'],
  bringen: ['brachte', 'brachtest', 'brachten', 'gebracht'],
}

/**
 * Words that can carry an entry's identity in a dialogue. A two-letter noun
 * such as Ei or Öl is kept; grammar words are removed first.
 */
export function anchorTokens(headword: string): string[] {
  const cleaned = headword
    .replace(/\.\.\./g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
  const words = normalizedWords(cleaned).filter(
    (word) => word.length >= 2 && !STOPWORDS.has(word),
  )
  return Array.from(new Set(words))
}

function normalizedWords(input: string): string[] {
  return normalize(input)
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ')
    .split(' ')
    .filter(Boolean)
}

function formsFor(token: string): string[] {
  const forms = new Set([token])
  for (const irregular of IRREGULAR_FORMS[token] ?? []) forms.add(irregular)
  for (const prefix of SEPARABLE_PREFIXES) {
    if (token.startsWith(prefix) && token.length - prefix.length >= 4) {
      forms.add(token.slice(prefix.length))
    }
  }
  return Array.from(forms)
}

function isVerbLike(token: string): boolean {
  return token.length >= 5 && /(?:en|eln|ern)$/.test(token)
}

/**
 * German verbs inflect after the imperative stem (machen → macht, gemacht),
 * not after the first five letters. Nouns and adjectives use a five-letter
 * stem so that Schwein does not match schwimmen. Participles add ge-.
 */
function stemsFor(token: string): string[] {
  const stems = new Set<string>()
  if (isVerbLike(token)) {
    const base = token.replace(/(?:en|eln|ern)$/, '')
    if (base.length >= 3) {
      stems.add(base)
      stems.add(`ge${base}`)
    }
  }
  stems.add(token.slice(0, Math.min(token.length, 5)))
  if (token.length <= 3) stems.add(token)
  return Array.from(stems)
}

function matchesWord(lineWords: string[], token: string): boolean {
  const stems = stemsFor(token)
  return lineWords.some(
    (word) => word === token || stems.some((stem) => word.startsWith(stem)),
  )
}

function matchesToken(
  lineWords: string[],
  token: string,
  { allowInfix = false }: { allowInfix?: boolean } = {},
): boolean {
  if (matchesWord(lineWords, token)) return true
  const separable = formsFor(token).find((form) => form !== token)
  if (!separable) return false
  if (matchesWord(lineWords, separable)) return true
  if (!allowInfix) return false
  const stem = separable.slice(0, Math.min(separable.length, 5))
  return lineWords.some((word) => word.includes(stem))
}

/**
 * True when one dialogue line names the entry (or a recognisable inflection of
 * it). This is the guard against a natural-sounding exchange that could belong
 * to any entry in the same situation.
 */
export function lineUsesEntry(line: string, headword: string): boolean {
  const lineWords = normalizedWords(line)
  const tokens = anchorTokens(headword)
  if (tokens.length > 0) {
    return tokens.some((token) =>
      matchesToken(lineWords, token, {
        allowInfix: formsFor(token).length > 1,
      }),
    )
  }

  // Entries made only of grammar words (Bitte!, Alles gut?) fall back to the
  // complete phrase, then to their longest content word.
  const normalizedLine = normalize(line)
  const normalizedHeadword = normalize(headword)
  if (normalizedLine.includes(normalizedHeadword)) return true
  const words = normalizedWords(headword)
    .filter((word) => word.length >= 2)
    .sort((a, b) => b.length - a.length)
  return words.some((word) => matchesWord(lineWords, word))
}

export function dialogueUsesEntry(
  entry: Pick<EncyclopediaEntry, 'de' | 'dialogue'>,
): boolean {
  return entry.dialogue.some((line) => lineUsesEntry(line.de, entry.de))
}
