import assert from 'node:assert/strict'
import { VERBS } from '../src/data/verbs'
import { arabicForm, arabicImperative, arabicTense } from '../src/lib/arabic'
import { matchingExample } from '../src/lib/exampleFrames'
import { conjugate } from '../src/lib/grammar'
import type { Verb } from '../src/lib/types'

// The expected strings below are manually authored, not derived from the
// generator. They are regression fixtures, not direct quotations: these broad
// grammatical references do not independently attest every translation or
// sentence. In particular, Arabic tense rendering can vary with context.
// Arabic auxiliary agreement: https://arabikey.com/kana-and-its-sisters/
// Arabic geminate past: http://arabic.desert-sky.net/g_conj.html
// German Ersatzinfinitiv: https://grammis.ids-mannheim.de/systematische-grammatik/1615
// Futur II with an infinitive: https://deutschegrammatik20.de/2015/01/21/futur-2-im-indikativ-aktiv-mit-modalverb/
const verb = (inf: string): Verb => {
  const found = VERBS.find((v) => v.inf === inf)
  assert.ok(found, `missing verb: ${inf}`)
  return found
}

type Reference = [string, string, number, string]
const reference: Reference[] = [
  ['sagen', 'ind.praesens', 0, 'أقول'],
  ['sagen', 'ind.praeteritum', 0, 'قلتُ'],
  ['sagen', 'ind.praeteritum', 1, 'قلتَ / قلتِ'],
  ['sagen', 'ind.praeteritum', 2, 'قال / قالت'],
  ['sagen', 'ind.praeteritum', 3, 'قلنا'],
  ['sagen', 'ind.praeteritum', 4, 'قلتم'],
  ['sagen', 'ind.praeteritum', 5, 'قالوا / قلتَ'],
  ['sagen', 'ind.perfekt', 2, 'لقد قال / لقد قالت'],
  ['sagen', 'k1.perfekt', 2, 'لقد قال / لقد قالت'],
  ['sagen', 'ind.plusquamperfekt', 1, 'كنتَ قد قلتَ / كنتِ قد قلتِ'],
  ['sagen', 'ind.plusquamperfekt', 2, 'كان قد قال / كانت قد قالت'],
  ['sagen', 'ind.plusquamperfekt', 5, 'كانوا قد قالوا / كنتَ قد قلتَ'],
  ['sagen', 'ind.futur1', 2, 'سيقول / ستقول'],
  ['sagen', 'k1.futur1', 2, 'سيقول / ستقول'],
  ['sagen', 'ind.futur2', 2, 'سيكون قد قال / ستكون قد قالت'],
  ['sagen', 'k1.futur2', 2, 'سيكون قد قال / ستكون قد قالت'],
  ['sagen', 'k2.praeteritum', 2, 'لكان يقول / لكانت تقول'],
  ['sagen', 'k2.futur1', 2, 'لكان يقول / لكانت تقول'],
  ['sagen', 'k2.plusquamperfekt', 2, 'لكان قد قال / لكانت قد قالت'],
  ['sagen', 'k2.futur2', 2, 'لكان قد قال / لكانت قد قالت'],
  ['suchen', 'ind.plusquamperfekt', 2, 'كان قد بحث عن / كانت قد بحثت عن'],
  ['suchen', 'k2.praeteritum', 1, 'لكنتَ تبحث عن / لكنتِ تبحثين عن'],
  ['geben', 'ind.praeteritum', 0, 'أعطيتُ'],
  ['geben', 'ind.praesens', 4, 'تعطون'],
  ['sehen', 'ind.praeteritum', 2, 'رأى / رأت'],
  ['sehen', 'ind.praesens', 1, 'ترى / ترين'],
  ['bleiben', 'ind.praeteritum', 0, 'بقيتُ'],
  ['einschlafen', 'ind.praeteritum', 0, 'غفوتُ'],
  ['einladen', 'ind.praesens', 1, 'تدعو / تدعين'],
  ['lesen', 'ind.praesens', 1, 'تقرأ / تقرئين'],
  ['lesen', 'ind.praesens', 4, 'تقرؤون'],
  ['kommen', 'ind.praeteritum', 0, 'جئتُ'],
  ['lieben', 'ind.praeteritum', 0, 'أحببتُ'],
  ['lieben', 'ind.praeteritum', 3, 'أحببنا'],
  ['lieben', 'ind.praeteritum', 5, 'أحبّوا / أحببتَ'],
  ['betreffen', 'ind.praeteritum', 0, 'خصصتُ'],
  ['betreffen', 'ind.praesens', 2, 'يخصّ / تخصّ'],
  ['liegen', 'ind.praesens', 0, 'أرقد'],
  ['liegen', 'ind.praeteritum', 0, 'رقدتُ'],
  ['gelten', 'ind.praesens', 0, 'أُعتبر'],
  ['gelten', 'ind.praeteritum', 0, 'اعتُبرتُ'],
  ['glauben', 'ind.praesens', 0, 'أصدّق'],
  ['glauben', 'ind.praeteritum', 0, 'صدّقتُ'],
  ['gewinnen', 'ind.praesens', 0, 'أفوز في'],
  ['interessieren', 'ind.praeteritum', 0, 'اهتممتُ'],
  ['werden', 'ind.praesens', 0, 'أُصبح'],
  ['sein', 'k2.plusquamperfekt', 2, 'لكان قد كان / لكانت قد كانت'],
  ['haben', 'k2.praeteritum', 2, 'لكان لديه / لكان لديها'],
  ['müssen', 'ind.praesens', 1, 'يجب عليك / يجب عليكِ'],
  ['dürfen', 'ind.perfekt', 1, 'لقد سُمح لك / لقد سُمح لكِ'],
  ['können', 'k2.praeteritum', 2, 'لكان يستطيع / لكانت تستطيع'],
  ['müssen', 'k2.plusquamperfekt', 2, 'لكان قد اضطرّ / لكانت قد اضطرّت'],
  // gefallen: the subject is what pleases, never the person who is pleased.
  ['gefallen', 'ind.praesens', 0, 'أُعْجِبُ (شخصًا)'],
  ['gefallen', 'ind.praesens', 1, 'تُعْجِبُ / تُعْجِبِينَ (شخصًا)'],
  ['gefallen', 'ind.praesens', 2, 'يُعْجِبُ / تُعْجِبُ (شخصًا)'],
  ['gefallen', 'ind.praeteritum', 2, 'أَعْجَبَ / أَعْجَبَتْ (شخصًا)'],
  ['gefallen', 'ind.perfekt', 0, 'لقد أَعْجَبْتُ (شخصًا)'],
  ['gefallen', 'k2.praeteritum', 0, 'لكنتُ أُعْجِبُ (شخصًا)'],
  // setzen is taught as sich setzen, so its rows use the first-person sitting.
  ['setzen', 'ind.praesens', 0, 'أجلس'],
  ['setzen', 'ind.perfekt', 0, 'لقد جلستُ'],
]
for (const [inf, tense, person, expected] of reference) {
  assert.equal(arabicForm(verb(inf), tense, person), expected, `${inf} ${tense} person ${person}`)
}
assert.deepEqual(arabicImperative(verb('spielen')), {
  du: 'العب! / العبي!', ihr: 'العبوا!', sie: 'العب، من فضلك',
})
assert.deepEqual(arabicImperative(verb('suchen')), {
  du: 'ابحث! / ابحثي!', ihr: 'ابحثوا!', sie: 'ابحث، من فضلك',
})
// A prepositional tail needs its object; the imperative card does not supply
// one, so it must not end in a dangling preposition.
assert.deepEqual(arabicImperative(verb('bestehen')), {
  du: 'انجح! / انجحي!', ihr: 'انجحوا!', sie: 'انجح، من فضلك',
})

type ExampleReference = [string, string, number, string, string, string]
const examples: ExampleReference[] = [
  ['sagen', 'k2.praeteritum', 2, 'sagte', 'Wenn es möglich wäre, sagte er die Wahrheit.', 'لو كان ذلك ممكنًا، لكان يقول الحقيقة.'],
  ['sagen', 'ind.plusquamperfekt', 1, 'hattest gesagt', 'Du hattest die Wahrheit gesagt.', 'كنتَ قد قلتَ الحقيقة.'],
  ['suchen', 'ind.plusquamperfekt', 2, 'hatte gesucht', 'Er hatte eine Wohnung gesucht.', 'كان قد بحث عن شقة.'],
  ['setzen', 'ind.praesens', 0, 'setze', 'Ich setze mich auf den Stuhl.', 'أجلس على الكرسي.'],
  ['setzen', 'ind.praesens', 2, 'setzt sich', 'Er setzt sich auf den Stuhl.', 'يجلس على الكرسي.'],
  ['gefallen', 'ind.praesens', 0, 'gefalle', 'Ich gefalle dir.', 'أنا أُعجبك.'],
  ['gefallen', 'ind.praesens', 1, 'gefällst', 'Du gefällst mir.', 'أنت تُعجبني.'],
  ['ansehen', 'ind.perfekt', 1, 'hast dir angesehen', 'Du hast dir das Formular angesehen.', 'لقد نظرتَ إلى الاستمارة.'],
  ['anmelden', 'ind.perfekt', 3, 'haben uns angemeldet', 'Wir haben uns beim Bürgeramt angemeldet.', 'لقد سجّلنا أنفسنا في مكتب المواطنين.'],
  ['bewerben', 'ind.perfekt', 0, 'habe mich beworben', 'Ich habe mich um die Stelle beworben.', 'لقد تقدّمتُ للوظيفة.'],
  ['interessieren', 'ind.futur1', 2, 'wird sich interessieren', 'Er wird sich für Kunst interessieren.', 'سيهتمّ بالفن.'],
  ['müssen', 'ind.futur1', 1, 'wirst müssen', 'Du wirst früher aufstehen müssen.', 'ستضطر إلى الاستيقاظ مبكرًا.'],
  ['müssen', 'k2.plusquamperfekt', 2, 'hätte gemusst', 'Wenn es möglich gewesen wäre, hätte er früher aufstehen müssen.', 'لو كان ذلك ممكنًا، لكان قد اضطرّ إلى الاستيقاظ مبكرًا.'],
  ['müssen', 'ind.futur2', 1, 'wirst gemusst haben', 'Du wirst früher haben aufstehen müssen.', 'ستكون قد اضطررت إلى الاستيقاظ مبكرًا.'],
  ['haben', 'k2.praeteritum', 2, 'hätte', 'Wenn es möglich wäre, hätte er einen Termin.', 'لو كان ذلك ممكنًا، لكان لديه موعد.'],
  ['brauchen', 'ind.praesens', 0, 'brauche', 'Ich brauche einen Termin.', 'أحتاج إلى موعد.'],
  ['kennenlernen', 'ind.praesens', 0, 'lerne kennen', 'Ich lerne neue Leute kennen.', 'أتعرّف على أشخاص جدد.'],
  ['gewinnen', 'ind.praesens', 0, 'gewinne', 'Ich gewinne den Wettbewerb.', 'أفوز في المسابقة.'],
  ['liegen', 'ind.praesens', 0, 'liege', 'Ich liege im Bett.', 'أرقد في السرير.'],
  // Sense-specific fixes: the generated clause must match the German frame,
  // not a different dictionary sense of the same verb.
  ['nennen', 'k2.praeteritum', 0, 'nennte', 'Wenn es möglich wäre, nennte ich das Kind Anna.', 'لو كان ذلك ممكنًا، لكنتُ أسمّي الطفل آنا.'],
  ['meinen', 'k2.praeteritum', 0, 'meinte', 'Wenn es möglich wäre, meinte ich das.', 'لو كان ذلك ممكنًا، لكنتُ أعني ذلك.'],
  ['tragen', 'k2.praeteritum', 0, 'trüge', 'Wenn es möglich wäre, trüge ich einen Mantel.', 'لو كان ذلك ممكنًا، لكنتُ أرتدي معطفًا.'],
  ['aufstehen', 'k2.praeteritum', 0, 'stände auf', 'Wenn es möglich wäre, stände ich um sechs Uhr auf.', 'لو كان ذلك ممكنًا، لكنتُ أنهض في السادسة.'],
  ['einsteigen', 'k2.praeteritum', 0, 'stiege ein', 'Wenn es möglich wäre, stiege ich in den Bus ein.', 'لو كان ذلك ممكنًا، لكنتُ أركب الباص.'],
  ['entsprechen', 'k2.praeteritum', 0, 'entspräche', 'Wenn es möglich wäre, entspräche ich den Anforderungen.', 'لو كان ذلك ممكنًا، لكنتُ أطابق المتطلبات.'],
  ['bekommen', 'k2.praeteritum', 0, 'bekäme', 'Wenn es möglich wäre, bekäme ich eine Einladung.', 'لو كان ذلك ممكنًا، لكنتُ أحصل على دعوة.'],
  ['zunehmen', 'k2.praeteritum', 0, 'nähme zu', 'Wenn es möglich wäre, nähme ich zu.', 'لو كان ذلك ممكنًا، لكنتُ أزداد وزنًا.'],
  ['abnehmen', 'k2.praeteritum', 0, 'nähme ab', 'Wenn es möglich wäre, nähme ich ab.', 'لو كان ذلك ممكنًا، لكنتُ أنقص وزنًا.'],
  ['fallen', 'k2.praeteritum', 0, 'fiele', 'Wenn es möglich wäre, fiele ich vom Fahrrad.', 'لو كان ذلك ممكنًا، لكنتُ أقع من الدراجة.'],
]
for (const [inf, tense, person, form, de, ar] of examples) {
  const entry = verb(inf)
  // The displayed form is sometimes already reflexive; both input paths must
  // remain valid. Also check the actual generator output: hand-entering a
  // correct form alone would mask integration regressions in conjugate().
  assert.deepEqual(matchingExample(entry, tense, person, form), { de, ar }, `${inf} ${tense} supplied form person ${person}`)
  const generated = conjugate(entry).moods.flatMap((mood) => mood.tenses).find((item) => item.id === tense)
  assert.ok(generated, `${inf} missing ${tense}`)
  assert.deepEqual(matchingExample(entry, tense, person, generated.forms[person]), { de, ar }, `${inf} ${tense} generated form person ${person}`)
}

// Structural coverage of all entries and all displayed tenses, distinct from
// the small linguistic reference set above (not proof of linguistic accuracy).
const tenses = ['ind.praesens', 'ind.perfekt', 'ind.praeteritum', 'ind.plusquamperfekt', 'ind.futur1', 'ind.futur2', 'k1.praesens', 'k1.perfekt', 'k1.futur1', 'k1.futur2', 'k2.praeteritum', 'k2.plusquamperfekt', 'k2.futur1', 'k2.futur2']
for (const entry of VERBS) for (const tense of tenses) {
  const rows = arabicTense(entry, tense)
  assert.equal(rows.length, 6, `${entry.inf} ${tense}`)
  for (const value of rows) assert.ok(value && !/undefined|null/.test(value), `${entry.inf} ${tense}: ${value}`)
}
console.log(`Arabic reference: ${reference.length} forms, ${examples.length} examples; structural coverage: ${VERBS.length} verbs × ${tenses.length} tenses × 6 persons.`)
