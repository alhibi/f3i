import assert from 'node:assert/strict'
import { ENCYCLOPEDIA_ENTRIES } from '../src/data/encyclopedia'
import {
  anchorTokens,
  dialogueUsesEntry,
  lineUsesEntry,
} from '../src/lib/encyclopediaLanguage'

assert.deepEqual(anchorTokens('die Nase voll haben'), ['nase', 'voll'])
assert(
  lineUsesEntry('Ich habe die Nase voll.', 'die Nase voll haben'),
  'an inflected idiom line should match',
)
assert(
  !lineUsesEntry('Ich bleibe heute zu Hause.', 'die Nase voll haben'),
  'a generic line must not match',
)
assert(
  lineUsesEntry('Ich melde mich morgen an.', 'sich anmelden'),
  'a separable verb should match its split form',
)
assert(
  lineUsesEntry('Ich habe mich gestern angemeldet.', 'sich anmelden'),
  'a separable participle should match',
)
assert(lineUsesEntry('Kennst du den Mann?', 'kennen'))
assert(lineUsesEntry('Ich habe gesucht.', 'suchen'))
assert(lineUsesEntry('Das Schwein grunzt.', 'das Schwein'))
assert(
  !lineUsesEntry('Wir schwimmen heute.', 'das Schwein'),
  'Schwein must not match schwimmen',
)
assert(lineUsesEntry('Bitte!', 'Bitte!'))
assert(lineUsesEntry('Alles gut?', 'Alles gut?'))

const goodDialogue = [
  { speaker: 'A', de: 'Ich kündige zum Monatsende.', ar: 'سأنهي العقد بنهاية الشهر.' },
  { speaker: 'B', de: 'Hast du schon mit deinem Chef gesprochen?', ar: 'هل تحدثت مع مديرك؟' },
]
const badDialogue = [
  { speaker: 'A', de: 'Ich bleibe heute zu Hause.', ar: 'سأبقى في المنزل اليوم.' },
  { speaker: 'B', de: 'Gute Idee.', ar: 'فكرة جيدة.' },
]
assert.equal(
  dialogueUsesEntry({ de: 'kündigen', dialogue: goodDialogue }),
  true,
)
assert.equal(
  dialogueUsesEntry({ de: 'kündigen', dialogue: badDialogue }),
  false,
)

const bad = ENCYCLOPEDIA_ENTRIES.filter((entry) => !dialogueUsesEntry(entry))
assert.deepEqual(
  bad.map((entry) => entry.id),
  [],
  'every encyclopedia dialogue must use its headword',
)

console.log('encyclopedia validation tests passed')
