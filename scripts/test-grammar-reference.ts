import assert from 'node:assert/strict'
import { VERBS } from '../src/data/verbs'
import { conjugate } from '../src/lib/grammar'

// Reference forms are transcribed from the dictionary tables, not calculated by
// the grammar generator. When a dictionary lists variants, one valid form is
// selected. The forms intentionally exclude sentence-level objects.
// https://www.duden.de/konjugation/oeffnen
// https://www.duden.de/konjugation/muessen
// https://www.duden.de/konjugation/unterschreiben
// https://www.duden.de/konjugation/gelten
// https://www.duden.de/konjugation/handeln_handhaben
// https://en.pons.com/verb-tables/german/ankommen
// https://en.pons.com/verb-tables/german/essen
// https://en.pons.com/verb-tables/german/arbeiten
// https://en.pons.com/verb-tables/german/sehen
// https://en.pons.com/verb-tables/german/betreffen
// https://www.duden.de/konjugation/entsprechen
// https://www.duden.de/konjugation/liefern

const verb = (inf: string) => {
  const found = VERBS.find((v) => v.inf === inf)
  assert.ok(found, `missing ${inf}`)
  return found
}
const forms = (inf: string, tense: string, expected: string[]) => {
  const c = conjugate(verb(inf))
  const actual = c.moods.flatMap((m) => m.tenses).find((t) => t.id === tense)
  assert.ok(actual, `${inf}: missing ${tense}`)
  assert.deepEqual(actual.forms, expected, `${inf}: ${tense}`)
}

// All six persons and all 14 displayed tenses of a consonant-cluster stem.
const oeffnen: Record<string, string[]> = {
  'ind.praesens': ['öffne', 'öffnest', 'öffnet', 'öffnen', 'öffnet', 'öffnen'],
  'ind.perfekt': ['habe geöffnet', 'hast geöffnet', 'hat geöffnet', 'haben geöffnet', 'habt geöffnet', 'haben geöffnet'],
  'ind.praeteritum': ['öffnete', 'öffnetest', 'öffnete', 'öffneten', 'öffnetet', 'öffneten'],
  'ind.plusquamperfekt': ['hatte geöffnet', 'hattest geöffnet', 'hatte geöffnet', 'hatten geöffnet', 'hattet geöffnet', 'hatten geöffnet'],
  'ind.futur1': ['werde öffnen', 'wirst öffnen', 'wird öffnen', 'werden öffnen', 'werdet öffnen', 'werden öffnen'],
  'ind.futur2': ['werde geöffnet haben', 'wirst geöffnet haben', 'wird geöffnet haben', 'werden geöffnet haben', 'werdet geöffnet haben', 'werden geöffnet haben'],
  'k1.praesens': ['öffne', 'öffnest', 'öffne', 'öffnen', 'öffnet', 'öffnen'],
  'k1.perfekt': ['habe geöffnet', 'habest geöffnet', 'habe geöffnet', 'haben geöffnet', 'habet geöffnet', 'haben geöffnet'],
  'k1.futur1': ['werde öffnen', 'werdest öffnen', 'werde öffnen', 'werden öffnen', 'werdet öffnen', 'werden öffnen'],
  'k1.futur2': ['werde geöffnet haben', 'werdest geöffnet haben', 'werde geöffnet haben', 'werden geöffnet haben', 'werdet geöffnet haben', 'werden geöffnet haben'],
  'k2.praeteritum': ['öffnete', 'öffnetest', 'öffnete', 'öffneten', 'öffnetet', 'öffneten'],
  'k2.plusquamperfekt': ['hätte geöffnet', 'hättest geöffnet', 'hätte geöffnet', 'hätten geöffnet', 'hättet geöffnet', 'hätten geöffnet'],
  'k2.futur1': ['würde öffnen', 'würdest öffnen', 'würde öffnen', 'würden öffnen', 'würdet öffnen', 'würden öffnen'],
  'k2.futur2': ['würde geöffnet haben', 'würdest geöffnet haben', 'würde geöffnet haben', 'würden geöffnet haben', 'würdet geöffnet haben', 'würden geöffnet haben'],
}
for (const [tense, expected] of Object.entries(oeffnen)) forms('öffnen', tense, expected)
assert.deepEqual(conjugate(verb('öffnen')).imperative, { du: 'öffne', ihr: 'öffnet', sie: 'öffnen Sie' })

// Different phonological endings, stem changes, modal and irregular overrides.
const present: Record<string, string[]> = {
  'müssen': ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
  'können': ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
  'arbeiten': ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
  'atmen': ['atme', 'atmest', 'atmet', 'atmen', 'atmet', 'atmen'],
  'lernen': ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'],
  'essen': ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
  'halten': ['halte', 'hältst', 'hält', 'halten', 'haltet', 'halten'],
  'gelten': ['gelte', 'giltst', 'gilt', 'gelten', 'geltet', 'gelten'],
  'einladen': ['lade ein', 'lädst ein', 'lädt ein', 'laden ein', 'ladet ein', 'laden ein'],
  'sehen': ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
  'handeln': ['handele', 'handelst', 'handelt', 'handeln', 'handelt', 'handeln'],
  'sein': ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
}
for (const [inf, expected] of Object.entries(present)) forms(inf, 'ind.praesens', expected)
assert.equal(conjugate(verb('müssen')).imperative, null)
assert.deepEqual(conjugate(verb('betreffen')).imperative, { du: 'betriff', ihr: 'betrefft', sie: 'betreffen Sie' })
assert.deepEqual(conjugate(verb('entsprechen')).imperative, { du: 'entsprich', ihr: 'entsprecht', sie: 'entsprechen Sie' })
assert.deepEqual(conjugate(verb('ergeben')).imperative, { du: 'ergib', ihr: 'ergebt', sie: 'ergeben Sie' })
assert.deepEqual(conjugate(verb('halten')).imperative, { du: 'halte', ihr: 'haltet', sie: 'halten Sie' })
forms('handeln', 'k1.praesens', ['handele', 'handelst', 'handele', 'handeln', 'handelt', 'handeln'])
forms('liefern', 'k1.praesens', ['liefere', 'lieferst', 'liefere', 'liefern', 'liefert', 'liefern'])

// Inseparable prefixes do not become the target of umlaut; separable prefixes
// remain detached only in simple forms. Strong, weak, and mixed K II branches.
forms('unterschreiben', 'k2.praeteritum', ['unterschriebe', 'unterschriebest', 'unterschriebe', 'unterschrieben', 'unterschriebet', 'unterschrieben'])
forms('verlieren', 'k2.praeteritum', ['verlöre', 'verlörest', 'verlöre', 'verlören', 'verlöret', 'verlören'])
forms('geben', 'k2.praeteritum', ['gäbe', 'gäbest', 'gäbe', 'gäben', 'gäbet', 'gäben'])
forms('denken', 'k2.praeteritum', ['dächte', 'dächtest', 'dächte', 'dächten', 'dächtet', 'dächten'])
forms('sagen', 'k2.praeteritum', ['sagte', 'sagtest', 'sagte', 'sagten', 'sagtet', 'sagten'])
forms('rennen', 'k2.praeteritum', ['würde rennen', 'würdest rennen', 'würde rennen', 'würden rennen', 'würdet rennen', 'würden rennen'])
forms('ankommen', 'ind.praesens', ['komme an', 'kommst an', 'kommt an', 'kommen an', 'kommt an', 'kommen an'])
forms('ankommen', 'ind.praeteritum', ['kam an', 'kamst an', 'kam an', 'kamen an', 'kamt an', 'kamen an'])
forms('ankommen', 'ind.perfekt', ['bin angekommen', 'bist angekommen', 'ist angekommen', 'sind angekommen', 'seid angekommen', 'sind angekommen'])
forms('ankommen', 'ind.plusquamperfekt', ['war angekommen', 'warst angekommen', 'war angekommen', 'waren angekommen', 'wart angekommen', 'waren angekommen'])
forms('ankommen', 'k1.perfekt', ['sei angekommen', 'seist angekommen', 'sei angekommen', 'seien angekommen', 'seiet angekommen', 'seien angekommen'])
forms('ankommen', 'k2.plusquamperfekt', ['wäre angekommen', 'wärst angekommen', 'wäre angekommen', 'wären angekommen', 'wäret angekommen', 'wären angekommen'])
forms('ankommen', 'k2.praeteritum', ['käme an', 'kämest an', 'käme an', 'kämen an', 'kämet an', 'kämen an'])
assert.deepEqual(conjugate(verb('ankommen')).imperative, { du: 'komm an', ihr: 'kommt an', sie: 'kommen Sie an' })
console.log('German grammar reference cases passed.')
