/**
 * Permanent regression tests for the audit fixes. Each test asserts behaviour
 * a learner sees: displayed forms are searchable, filters keep one count, the
 * plural badge describes the real change, and cross-section search reaches
 * names that live outside the verbs tab.
 */
import { NOUNS } from '../src/data/nouns'
import { VERBS } from '../src/data/verbs'
import {
  getEncyclopediaEntry,
} from '../src/data/encyclopedia'
import { ENCYCLOPEDIA_ID_ALIASES } from '../src/data/encyclopediaAliases'
import { conjugationForms, conjugate } from '../src/lib/grammar'
import { pluralPattern } from '../src/lib/nouns'
import {
  reflexiveAlternative,
  reflexiveForm,
  reflexiveImperative,
  verbLemma,
} from '../src/lib/reflexive'
import {
  lookupVerbForms,
  primaryFormMatch,
  suggestVerbInfinitives,
} from '../src/lib/verbForms'
import { VERB_SEARCH } from '../src/lib/verbSearch'
import { searchGlobalSections } from '../src/lib/globalSearch'
import type { PluralPattern } from '../src/lib/nounTypes'

let problems = 0
const check = (condition: boolean, message: string) => {
  if (!condition) {
    problems += 1
    console.error('✗', message)
  }
}

// ── 1. Light form generator matches the conjugation generator ──────────────
for (const verb of VERBS) {
  const full = conjugate(verb)
  const light = conjugationForms(verb)
  const tenses = full.moods.flatMap((mood) => mood.tenses)
  check(
    tenses.length === light.tenses.length,
    `${verb.inf}: light generator has ${light.tenses.length} tenses, expected ${tenses.length}`,
  )
  for (const tense of tenses) {
    const other = light.tenses.find((item) => item.id === tense.id)
    check(Boolean(other), `${verb.inf}: ${tense.id} is missing from the light generator`)
    if (!other) continue
    check(
      JSON.stringify(other.forms) === JSON.stringify(tense.forms),
      `${verb.inf}: forms differ for ${tense.id}`,
    )
    check(
      other.alt === tense.alt,
      `${verb.inf}: alternative differs for ${tense.id}`,
    )
  }
  check(
    JSON.stringify(light.imperative) === JSON.stringify(full.imperative),
    `${verb.inf}: imperative differs`,
  )
}

// ── 2. Every displayed form is reachable by exact search ───────────────────
let formCases = 0
let missing = 0
for (const verb of VERBS) {
  const { tenses, imperative } = conjugationForms(verb)
  const probe = (form: string) => {
    formCases += 1
    const hits = lookupVerbForms(form)
    if (!hits.some((hit) => hit.verb.inf === verb.inf && hit.form === form)) {
      missing += 1
      if (missing <= 10) console.error('✗ missing form', verb.inf, form)
    }
  }
  for (const tense of tenses) {
    tense.forms.forEach((raw, person) => {
      probe(reflexiveForm(verb, raw, person))
      if (tense.alt) {
        probe(reflexiveAlternative(verb, tense.alt, person))
      }
    })
  }
  if (imperative) {
    for (const key of ['du', 'ihr', 'sie'] as const) {
      probe(reflexiveImperative(verb, imperative[key], key))
    }
  }
}
check(missing === 0, `${missing} of ${formCases} displayed forms were not found`)
check(formCases > 20000, `only ${formCases} form cases were checked`)
console.log(`Morphological access: ${formCases} displayed forms, ${missing} missing`)

// ── 3. Named form queries from the audit ───────────────────────────────────
const firstHit = (query: string) => {
  const hits = lookupVerbForms(query)
  const best = primaryFormMatch(hits)
  return { hits, best }
}
const named: [string, string, string, number | null][] = [
  ['gingst', 'gehen', 'ind.praeteritum', 1],
  ['gingen', 'gehen', 'ind.praeteritum', 3],
  ['bist', 'sein', 'ind.praesens', 1],
  ['warst', 'sein', 'ind.praeteritum', 1],
  ['fährst', 'fahren', 'ind.praesens', 1],
  ['hattest', 'haben', 'ind.praeteritum', 1],
  ['freust dich', 'freuen', 'ind.praesens', 1],
  ['habe mich beworben', 'bewerben', 'ind.perfekt', 0],
  ['stehst auf', 'aufstehen', 'ind.praesens', 1],
  ['setz dich', 'setzen', 'imperative', null],
]
for (const [query, inf, tenseId, person] of named) {
  const { hits, best } = firstHit(query)
  check(best?.verb.inf === inf, `${query}: first verb is ${best?.verb.inf ?? 'nothing'}, expected ${inf}`)
  check(
    Boolean(hits.find((hit) => hit.verb.inf === inf && hit.tenseId === tenseId)),
    `${query}: no match in ${tenseId}`,
  )
  if (person !== null) {
    check(
      best?.person === person,
      `${query}: person is ${best?.person ?? 'none'}, expected ${person}`,
    )
  }
}
check(firstHit('du gingst').best?.verb.inf === 'gehen', 'a leading subject pronoun hid the form')
check(firstHit('gingst.').best?.verb.inf === 'gehen', 'a trailing period hid the form')
check(
  lookupVerbForms('ging').filter((hit) => hit.verb.inf === 'gehen').length >= 2,
  'shared form ging must keep both ich and er/sie/es',
)
const fuhren = firstHit('fuhren')
check(fuhren.best?.verb.inf === 'fahren', `fuhren: first verb is ${fuhren.best?.verb.inf ?? 'nothing'}, expected fahren`)
check(
  fuhren.hits.some((hit) => hit.verb.inf === 'führen'),
  'fuhren should also keep führen as a second source',
)
check(firstHit('führen').best?.verb.inf === 'führen', 'führen with umlaut must rank führen first')
check(firstHit('fuehren').best?.verb.inf === 'führen', 'fuehren transliteration must reach führen')
check(firstHit('würde gehen').best?.verb.inf === 'gehen', 'würde alternative must reach gehen')

// ── 4. Fuzzy suggestion before the static examples ─────────────────────────
check(suggestVerbInfinitives('gehn').some((verb) => verb.inf === 'gehen'), 'gehn did not suggest gehen')
check(suggestVerbInfinitives('zzzz').length === 0, 'zzzz should not invent a suggestion')

// ── 5. Plural badge describes the real change ──────────────────────────────
const pluralFixtures: [string, string, PluralPattern][] = [
  ['Küche', 'Küchen', 'n'],
  ['Straße', 'Straßen', 'n'],
  ['Schule', 'Schulen', 'n'],
  ['Familie', 'Familien', 'n'],
  ['Mutter', 'Mütter', 'umlaut'],
  ['Vater', 'Väter', 'umlaut'],
  ['Woche', 'Wochen', 'n'],
  ['Stunde', 'Stunden', 'n'],
  ['Tasche', 'Taschen', 'n'],
  ['Kollege', 'Kollegen', 'n'],
  ['Aufgabe', 'Aufgaben', 'n'],
  ['Hilfe', 'Hilfen', 'n'],
  ['Menge', 'Mengen', 'n'],
  ['Sprache', 'Sprachen', 'n'],
  ['Geschichte', 'Geschichten', 'n'],
  ['Interesse', 'Interessen', 'n'],
  ['Name', 'Namen', 'n'],
  ['Apotheke', 'Apotheken', 'n'],
  ['Fahrkarte', 'Fahrkarten', 'n'],
  ['Auge', 'Augen', 'n'],
  ['Reise', 'Reisen', 'n'],
  // Controls that were already right and must stay right.
  ['Haus', 'Häuser', 'umlaut-er'],
  ['Tür', 'Türen', 'en'],
  ['Kühlschrank', 'Kühlschränke', 'umlaut-e'],
  ['Museum', 'Museen', 'irregular'],
]
for (const [lemma, plural, pattern] of pluralFixtures) {
  const noun = NOUNS.find((item) => item.lemma === lemma)
  check(Boolean(noun), `fixture noun ${lemma} is missing from the data`)
  if (!noun) continue
  check(noun.plural === plural, `${lemma}: data plural is ${noun.plural}, expected ${plural}`)
  check(
    pluralPattern(noun) === pattern,
    `${lemma} → ${plural}: badge is ${pluralPattern(noun)}, expected ${pattern}`,
  )
}

// ── 6. Second examples and every example sentence are searchable ───────────
const sein = VERBS.find((verb) => verb.inf === 'sein')
check(Boolean(sein?.ex2?.length), 'sein has no second example to search')
if (sein?.ex2?.[0]) {
  check(
    VERB_SEARCH.search(sein.ex2[0]).some((verb) => verb.inf === 'sein'),
    `the second sein example is not searchable: ${sein.ex2[0]}`,
  )
}
let exampleCases = 0
let missingExamples = 0
for (const verb of VERBS) {
  for (const sentence of [...verb.ex, ...(verb.ex2 ?? [])]) {
    exampleCases += 1
    if (!VERB_SEARCH.search(sentence).some((hit) => hit.inf === verb.inf)) {
      missingExamples += 1
      if (missingExamples <= 8) {
        console.error('✗ example not searchable:', verb.inf, sentence)
      }
    }
  }
}
check(
  missingExamples === 0,
  `${missingExamples} of ${exampleCases} verb examples did not find their own verb`,
)
console.log(`Verb examples: ${exampleCases} sentences, ${missingExamples} missing`)

// ── 7. Global search reaches other sections from the home query ────────────
const haus = await searchGlobalSections('Haus')
check(haus[0]?.id === 'nouns', 'Haus should lead with the nouns group')
check(haus[0]?.hits[0]?.title === 'das Haus', 'das Haus should be the first Haus hit')
check(
  haus.every((group) => group.hits.length <= 5 && group.total >= group.hits.length),
  'global groups must report totals that cover their hits',
)
const kasse = await searchGlobalSections('Krankenkasse')
check(
  kasse.some(
    (group) =>
      group.id === 'encyclopedia' &&
      group.hits.some((hit) => hit.title.toLowerCase().includes('krankenkasse')),
  ),
  'Krankenkasse was not found in the encyclopedia from global search',
)
const termin = await searchGlobalSections('الموعد')
check(
  termin.some(
    (group) => group.id === 'nouns' && group.hits[0]?.path === '/noun/termin',
  ),
  'الموعد did not reach the noun der Termin',
)
check((await searchGlobalSections('H')).length === 0, 'one-letter queries must wait for a second letter')
check(haus.every((group) => group.hits.every((hit) => hit.path.startsWith('/'))), 'every global hit needs a route')

// ── 8. Old encyclopedia ids and old links resolve to their replacement ─────
for (const [oldId, targetId] of Object.entries(ENCYCLOPEDIA_ID_ALIASES)) {
  const entry = getEncyclopediaEntry(oldId)
  check(
    entry?.id === targetId,
    `alias ${oldId} resolved to ${entry?.id ?? 'nothing'}, expected ${targetId}`,
  )
  check(Boolean(getEncyclopediaEntry(targetId)), `alias target ${targetId} is missing`)
}

if (problems > 0) {
  console.error(`\n${problems} audit regression problem(s)`)
  process.exit(1)
}
console.log('Audit fixes: forms, suggestions, plurals, examples, global search, aliases — passed')
