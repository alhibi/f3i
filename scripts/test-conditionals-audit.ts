import assert from 'node:assert/strict'
import { VERBS } from '../src/data/verbs'
import { conjugate } from '../src/lib/grammar'
import { matchingExample } from '../src/lib/exampleFrames'
import { arabicForm } from '../src/lib/arabic'
import { reflexiveForm, withoutReflexiveForm } from '../src/lib/reflexive'
import type { Verb } from '../src/lib/types'

/**
 * Reference audit for the generated Konjunktiv II examples.
 *
 * Grammar references used for the expectations, consulted 2026-12-07:
 * - IDS Grammis on Konjunktiv II and its syncretism with the preterite, and on
 *   the würde alternative:
 *   https://grammis.ids-mannheim.de/terminologie/401
 * - Duden on when the würde form replaces an ambiguous Konjunktiv II:
 *   https://www.duden.de/sprachwissen/sprachratgeber/Konjunktiv-2-oder-w%C3%BCrde-Form
 * - Duden on the tense/paradigm of individual verbs:
 *   https://www.duden.de/konjugation/sagen
 *   https://www.duden.de/konjugation/geben
 *   https://www.duden.de/konjugation/bewerben
 *   https://www.duden.de/konjugation/muessen
 *   https://www.duden.de/konjugation/koennen
 *   https://www.duden.de/konjugation/anmelden
 *   https://www.duden.de/konjugation/aufstehen
 * - Ersatzinfinitiv and the final verb cluster with modals:
 *   https://grammis.ids-mannheim.de/systematische-grammatik/1615
 *
 * The Arabic sentences are authored expectations for the meaning of the
 * German sentence (a protasis + unreal apodosis), not quotations.
 */

const verb = (inf: string): Verb => {
  const found = VERBS.find((item) => item.inf === inf)
  assert.ok(found, `missing verb ${inf}`)
  return found
}

const K2 = ['k2.praeteritum', 'k2.plusquamperfekt', 'k2.futur1', 'k2.futur2'] as const

function example(inf: string, tenseId: string, person: number) {
  const entry = verb(inf)
  const tense = conjugate(entry)
    .moods.flatMap((mood) => mood.tenses)
    .find((item) => item.id === tenseId)
  assert.ok(tense, `${inf}: missing ${tenseId}`)
  const displayed = reflexiveForm(entry, tense.forms[person], person)
  return {
    form: displayed,
    result: matchingExample(entry, tenseId, person, withoutReflexiveForm(entry, displayed, person)),
  }
}

const PRESENT_PROTASIS = 'Wenn es möglich wäre'
const PAST_PROTASIS = 'Wenn es möglich gewesen wäre'
const AR_PROTASIS = 'لو كان ذلك ممكنًا،'

/* ── 1. Weak verb: the one-word K II equals the preterite ─────────────── */

assert.deepEqual(example('sagen', 'k2.praeteritum', 0).result, {
  de: 'Wenn es möglich wäre, sagte ich die Wahrheit.',
  ar: 'لو كان ذلك ممكنًا، لكنتُ أقول الحقيقة.',
})
// Inversion after the fronted protasis: finite verb, then subject.
assert.deepEqual(
  [0, 1, 2, 3, 4, 5].map((person) => example('sagen', 'k2.praeteritum', person).result?.de),
  [
    'Wenn es möglich wäre, sagte ich die Wahrheit.',
    'Wenn es möglich wäre, sagtest du die Wahrheit.',
    'Wenn es möglich wäre, sagte er die Wahrheit.',
    'Wenn es möglich wäre, sagten wir die Wahrheit.',
    'Wenn es möglich wäre, sagtet ihr die Wahrheit.',
    'Wenn es möglich wäre, sagten sie die Wahrheit.',
  ],
)
// The Arabic apodosis agrees with each row, and every row is unreal.
assert.deepEqual(
  [0, 1, 2, 3, 4, 5].map((person) => example('sagen', 'k2.praeteritum', person).result?.ar),
  [
    'لو كان ذلك ممكنًا، لكنتُ أقول الحقيقة.',
    'لو كان ذلك ممكنًا، لكنتَ تقول الحقيقة.',
    'لو كان ذلك ممكنًا، لكان يقول الحقيقة.',
    'لو كان ذلك ممكنًا، لكنا نقول الحقيقة.',
    'لو كان ذلك ممكنًا، لكنتم تقولون الحقيقة.',
    'لو كان ذلك ممكنًا، لكانوا يقولون الحقيقة.',
  ],
)

/* ── 2. Strong verb and the two unreal past tenses ────────────────────── */

assert.equal(
  example('geben', 'k2.praeteritum', 0).result?.de,
  'Wenn es möglich wäre, gäbe ich dem Kind den Schlüssel.',
)
assert.equal(
  example('geben', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, hätte ich dem Kind den Schlüssel gegeben.',
)
assert.equal(
  example('geben', 'k2.plusquamperfekt', 0).result?.ar,
  'لو كان ذلك ممكنًا، لكنتُ قد أعطيتُ الطفل المفتاح.',
)
assert.equal(
  example('geben', 'k2.futur2', 2).result?.de,
  'Wenn es möglich gewesen wäre, würde er dem Kind den Schlüssel gegeben haben.',
)
// Unreal past uses the past protasis, unreal non-past the present one.
for (const tenseId of K2) {
  const { result } = example('geben', tenseId, 0)
  assert.ok(result)
  const expected = tenseId.startsWith('k2.plusquam') || tenseId === 'k2.futur2' ? PAST_PROTASIS : PRESENT_PROTASIS
  assert.ok(result.de.startsWith(`${expected}, `), `${tenseId}: ${result.de}`)
  assert.ok(result.ar.startsWith(`${AR_PROTASIS} `), `${tenseId}: ${result.ar}`)
}

/* ── 3. Reflexive verbs: pronoun after the inverted subject ───────────── */

assert.equal(
  example('bewerben', 'k2.praeteritum', 0).result?.de,
  'Wenn es möglich wäre, bewürbe ich mich um die Stelle.',
)
assert.equal(
  example('bewerben', 'k2.praeteritum', 2).result?.de,
  'Wenn es möglich wäre, bewürbe er sich um die Stelle.',
)
assert.equal(
  example('bewerben', 'k2.futur1', 5).result?.de,
  'Wenn es möglich wäre, würden sie sich um die Stelle bewerben.',
)
assert.equal(
  example('bewerben', 'k2.plusquamperfekt', 3).result?.de,
  'Wenn es möglich gewesen wäre, hätten wir uns um die Stelle beworben.',
)
// Exactly one reflexive pronoun, never doubled.
for (const tenseId of K2) {
  for (const person of [0, 1, 2, 3, 4, 5]) {
    const { result } = example('bewerben', tenseId, person)
    assert.ok(result, `${tenseId} ${person}`)
    assert.equal(result.de.split(/\W+/).filter((word) => /^(mich|dich|sich|uns|euch)$/.test(word)).length, 1, result.de)
    assert.doesNotMatch(result.de, /(mich|dich|sich|uns|euch) (mich|dich|sich|uns|euch)/)
  }
}

/* ── 4. Modals: Ersatzinfinitiv and the final cluster ─────────────────── */

assert.equal(
  example('müssen', 'k2.praeteritum', 0).result?.de,
  'Wenn es möglich wäre, müsste ich früher aufstehen.',
)
assert.equal(
  example('müssen', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, hätte ich früher aufstehen müssen.',
)
// Futur II puts haben before the Ersatzinfinitiv cluster, not after the modal.
assert.equal(
  example('müssen', 'k2.futur2', 0).result?.de,
  'Wenn es möglich gewesen wäre, würde ich früher haben aufstehen müssen.',
)
// A future adverb ("morgen früh") would contradict the unreal past, so the
// frame uses "früher" in every tense.
for (const tenseId of K2) {
  assert.doesNotMatch(example('müssen', tenseId, 0).result!.de, /morgen/)
}
assert.equal(
  example('können', 'k2.plusquamperfekt', 2).result?.de,
  'Wenn es möglich gewesen wäre, hätte er gut Deutsch sprechen können.',
)
assert.doesNotMatch(example('müssen', 'k2.futur2', 0).result!.de, /müssen haben/)
assert.equal(
  example('müssen', 'k2.plusquamperfekt', 0).result?.ar,
  'لو كان ذلك ممكنًا، لكنتُ قد اضطررت إلى الاستيقاظ مبكرًا.',
)

/* ── 5. Separable prefixes and closing position ───────────────────────── */

assert.equal(
  example('anmelden', 'k2.praeteritum', 0).result?.de,
  'Wenn es möglich wäre, meldete ich mich beim Bürgeramt an.',
)
assert.equal(
  example('anmelden', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, hätte ich mich beim Bürgeramt angemeldet.',
)
assert.equal(
  example('aufstehen', 'k2.praeteritum', 0).result?.de,
  // Duden lists both stände and stünde as Konjunktiv II of stehen; the
  // generator derives stände from the preterite stem stand.
  'Wenn es möglich wäre, stände ich um sechs Uhr auf.',
)
assert.equal(
  example('aufstehen', 'k2.plusquamperfekt', 2).result?.de,
  'Wenn es möglich gewesen wäre, wäre er um sechs Uhr aufgestanden.',
)
for (const inf of ['anmelden', 'aufstehen', 'anziehen', 'abholen', 'zunehmen', 'abnehmen']) {
  const entry = verb(inf)
  assert.ok(entry.prefix, `${inf} should be separable`)
  for (const tenseId of K2) {
    const { result } = example(inf, tenseId, 0)
    assert.ok(result, `${inf} ${tenseId}`)
    if (!/^(ind|k2)\.(praeteritum|plusquamperfekt)$/.test(tenseId)) continue
    if (tenseId === 'k2.praeteritum') assert.ok(result.de.endsWith(` ${entry.prefix}.`), result.de)
  }
}

/* ── 6. sein / haben / werden ─────────────────────────────────────────── */

assert.equal(example('sein', 'k2.praeteritum', 0).result?.de, 'Wenn es möglich wäre, wäre ich müde.')
assert.equal(
  example('sein', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, wäre ich müde gewesen.',
)
assert.equal(example('haben', 'k2.praeteritum', 0).result?.de, 'Wenn es möglich wäre, hätte ich einen Termin.')
// mögen is a modal whose K II is möchte, so its Arabic apodosis must carry the
// lam of the unreal consequence; the earlier table returned «يودّ» alone.
assert.equal(example('mögen', 'k2.praeteritum', 0).result?.de, 'Wenn es möglich wäre, möchte ich diese Stadt.')
assert.equal(example('mögen', 'k2.praeteritum', 0).result?.ar, 'لو كان ذلك ممكنًا، لوددتُ هذه المدينة.')
// The frame's object is definite in German (die Unterlagen), so the Arabic
// example must be definite too.
assert.equal(example('einreichen', 'k2.praeteritum', 0).result?.de, 'Wenn es möglich wäre, reichte ich die Unterlagen ein.')
assert.equal(example('einreichen', 'k2.praeteritum', 0).result?.ar, 'لو كان ذلك ممكنًا، لكنتُ أقدّم المستندات.')
assert.equal(example('glauben', 'k2.praeteritum', 0).result?.de, 'Wenn es möglich wäre, glaubte ich das.')
assert.equal(example('glauben', 'k2.praeteritum', 0).result?.ar, 'لو كان ذلك ممكنًا، لكنتُ أصدّق ذلك.')
assert.equal(example('spazieren', 'k2.praeteritum', 0).result?.ar, 'لو كان ذلك ممكنًا، لكنتُ أتمشّى في المنتزه.')
assert.equal(example('bewerben', 'k2.praeteritum', 0).result?.ar, 'لو كان ذلك ممكنًا، لكنتُ أتقدّم للوظيفة.')
// "werden" is its own würde: a bare predicate after it would be incomplete, so
// the curated example is kept instead of a generated one.
for (const tenseId of K2) assert.equal(example('werden', tenseId, 0).result, null, tenseId)

/* ── 7. Example-specific word order and meaning fixes ─────────────────── */

// "hin" is a separable prefix, so "hin gefallen" is not a possible word order.
assert.equal(
  example('fallen', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, wäre ich vom Fahrrad gefallen.',
)
// laufen + a destination takes sein, which the verb entry declares.
assert.equal(
  example('laufen', 'k2.plusquamperfekt', 0).result?.de,
  'Wenn es möglich gewesen wäre, wäre ich zum Supermarkt gelaufen.',
)
assert.equal(
  example('scheinen', 'k2.praeteritum', 0).result?.de,
  'Wenn es möglich wäre, schiene ich müde.',
)
assert.equal(
  example('schließen', 'k2.praeteritum', 2).result?.de,
  'Wenn es möglich wäre, schlösse er das Geschäft.',
)
// führen = to run/manage (a business), not to drive.
assert.equal(arabicForm(verb('führen'), 'ind.praesens', 0), 'أُدير')
assert.equal(arabicForm(verb('führen'), 'ind.praeteritum', 0), 'أدرتُ')

/* ── 8. No unreal example may read as a real past statement ───────────── */

const indicative = (inf: string, person: number) => {
  const entry = verb(inf)
  const tense = conjugate(entry)
    .moods.flatMap((mood) => mood.tenses)
    .find((item) => item.id === 'ind.praeteritum')
  assert.ok(tense)
  const displayed = reflexiveForm(entry, tense.forms[person], person)
  return matchingExample(entry, 'ind.praeteritum', person, withoutReflexiveForm(entry, displayed, person))
}

let audited = 0
for (const entry of VERBS) {
  for (const tenseId of K2) {
    for (const person of [0, 1, 2, 3, 4, 5]) {
      const { result } = example(entry.inf, tenseId, person)
      if (!result) continue // documented fallback, covered below
      audited += 1
      // One protasis, one clause, no leftover placeholder or double space.
      assert.ok(result.de.startsWith(`${PRESENT_PROTASIS}, `) || result.de.startsWith(`${PAST_PROTASIS}, `), result.de)
      assert.equal(result.de.split('Wenn es').length, 2, result.de)
      assert.doesNotMatch(result.de, /\s{2,}/, result.de)
      assert.doesNotMatch(result.de, /undefined|\[object/, result.de)
      assert.ok(result.de.endsWith('.'), result.de)
      assert.ok(result.ar.startsWith(`${AR_PROTASIS} `), result.ar)
      // The apodosis must be marked with the lam, not a bare indicative clause.
      assert.match(result.ar, /^لو كان ذلك ممكنًا، ل/, result.ar)
      assert.doesNotMatch(result.ar, /\s{2,}|undefined/, result.ar)
      assert.ok(result.ar.endsWith('.'), result.ar)
      // The generated clause is a hypothetical, never identical to the real past.
      const real = indicative(entry.inf, person)
      if (real) assert.notEqual(result.de, real.de, `${entry.inf} ${tenseId} ${person}`)
    }
  }
}

/* ── 9. Documented gaps instead of silent omissions ───────────────────── */

// These entries have no person-as-subject template. "ich entstehe ein
// Problem", "ich betreffe die Kosten", "ich gelte für alle" and "ich
// erfordere mehr Zeit" are not idiomatic German, and werden is its own würde.
// The UI falls back to the curated verb.ex sentence and labels it as the
// verb's own example, not as an example of the selected form.
const NO_TEMPLATE = new Set([
  'entstehen',
  'betreffen',
  'vergehen',
  'ergeben',
  'werden',
  'gelten',
  'bedeuten',
  'erfordern',
])
for (const inf of NO_TEMPLATE) {
  for (const tenseId of K2) assert.equal(example(inf, tenseId, 0).result, null, `${inf} ${tenseId}`)
}
const withTemplate = VERBS.filter((entry) => !NO_TEMPLATE.has(entry.inf))
for (const entry of withTemplate) {
  for (const tenseId of K2) {
    assert.ok(example(entry.inf, tenseId, 0).result, `${entry.inf} ${tenseId} has no example`)
  }
}

console.log(
  `Konjunktiv II audit: ${audited} generated examples across ${withTemplate.length} verbs × 4 unreal tenses × 6 persons; ` +
    `${NO_TEMPLATE.size} documented fallbacks.`,
)
