/**
 * Old encyclopedia ids that were merged into a richer entry. A saved shelf or
 * a shared link may still carry the old id, so both the entry lookup and the
 * saved-shelf loader map it to the entry that replaced it. Keep this file
 * dependency-free: storage imports it on every page load.
 */
export const ENCYCLOPEDIA_ID_ALIASES: Record<string, string> = {
  // The Redemittel carries the conversation; the fixed copy repeats it.
  'fixed-kein-problem': 'red-react-01',
  'fixed-schon-gut': 'red-react-03',
  'fixed-nicht-so-schlimm': 'red-react-07',
  'fixed-schoenen-tag-noch': 'red-close-08',
  'fixed-das-war-nicht-so-gemeint': 'red-conflict-06',
  // One regional greeting, not two.
  'fixed-moin': 'word-moin',
  // The layered note is the fuller treatment.
  'fixed-passt-schon': 'layer-passt-schon',
  // The apology formula keeps its fixed entry; the bare noun is elsewhere.
  'word-entschuldigung': 'fixed-entschuldigung',
  'fixed-das-tut-mir-leid': 'fixed-es-tut-mir-leid',
  // The governed phrase is a collocation, not a bare verb.
  'word-beschweren': 'koll-sich-beschweren',
  // Abbreviations belong to the abbreviation shelf.
  'word-u-bahn': 'abbr-u-bahn',
  'abbr-gmbh': 'acr-gmbh',
  'abbr-hbf': 'acr-hbf',
  'abbr-kita': 'acr-kita',
  // The contrast entry compares three verbs; the synonym compares two.
  'syn-sehen-schauen': 'sehen-schauen-gucken',
  // The contrast entry explains the tone better than the slang row.
  'slang-mist': 'layer-mist',
  // The contrast entry owns Rat/Ratschlag; the bare word repeats it.
  'word-rat': 'layer-rat',
  // Slang owns Digga; the word entry repeats it.
  'word-digga': 'sl2-digga',
}

export const SUPERSEDED_ENCYCLOPEDIA_IDS: string[] = Object.keys(
  ENCYCLOPEDIA_ID_ALIASES,
)

export function canonicalEncyclopediaId(id: string): string {
  return ENCYCLOPEDIA_ID_ALIASES[id] ?? id
}
