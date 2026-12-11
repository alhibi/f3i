import { CONJUNCTIONS } from '../src/data/conjunctions'
import {
  CONJUNCTION_KIND_META,
  CONJUNCTION_KIND_ORDER,
  CONJUNCTION_RELATION_META,
  CONJUNCTION_RELATIONS,
  exampleCount,
} from '../src/lib/conjunctions'
import type {
  Conjunction,
  ConjunctionKind,
  ConjunctionRelation,
} from '../src/lib/conjunctionTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ids = new Set<string>()
const lemmas = new Set<string>()
const examples = new Map<string, string>()

const kinds = new Set<ConjunctionKind>(CONJUNCTION_KIND_ORDER)
const relations = new Set<ConjunctionRelation>(CONJUNCTION_RELATIONS)
const levels = new Set(['A1', 'A2', 'B1', 'B2'])

const kindCounts: Record<string, number> = {}
const relationCounts: Record<string, number> = {}

function includesWord(text: string, word: string): boolean {
  const escaped = word
    .toLowerCase()
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(
    `(^|[^a-zäöüß])${escaped}([^a-zäöüß]|$)`,
    'i',
  ).test(text.toLowerCase())
}

function checkExample(
  text: string,
  where: string,
  conjunction: Conjunction,
) {
  if (!text.trim()) fail(`${where}: مثال فارغ`)
  if (/[.]{2,}/.test(text)) fail(`${where}: نقاط مكررة`)
  if (/\s{2,}/.test(text)) fail(`${where}: مسافة مكررة`)

  if (conjunction.parts) {
    for (const part of conjunction.parts) {
      if (!includesWord(text, part)) {
        fail(`${where}: المثال لا يحتوي نصف التركيب «${part}» — ${text}`)
      }
    }
  } else if (!includesWord(text, conjunction.lemma)) {
    fail(`${where}: المثال لا يحتوي الأداة — ${text}`)
  }
}

function registerExample(text: string, where: string) {
  if (!text.trim()) return
  const seen = examples.get(text)
  if (seen) fail(`${where}: مثال مكرر مع ${seen}`)
  examples.set(text, where)
}

for (const conjunction of CONJUNCTIONS) {
  const tag = `${conjunction.id} (${conjunction.lemma})`

  if (!conjunction.id.trim()) fail(`${tag}: id فارغ`)
  if (ids.has(conjunction.id)) fail(`${tag}: id مكرر`)
  ids.add(conjunction.id)

  if (!conjunction.lemma.trim()) fail(`${tag}: lemma فارغ`)
  if (lemmas.has(conjunction.lemma)) fail(`${tag}: lemma مكرر`)
  lemmas.add(conjunction.lemma)

  if (!kinds.has(conjunction.kind)) fail(`${tag}: نوع غير معروف`)
  if (!relations.has(conjunction.relation)) {
    fail(`${tag}: علاقة دلالية غير معروفة`)
  }
  if (!levels.has(conjunction.level)) fail(`${tag}: مستوى غير معروف`)

  if (!conjunction.gloss.trim()) fail(`${tag}: gloss فارغ`)

  for (const [field, value] of Object.entries({
    job: conjunction.job,
    logic: conjunction.logic,
    order: conjunction.order,
    punctuation: conjunction.punctuation,
  })) {
    if (!value.trim()) fail(`${tag}: ${field} فارغ`)
    else if (value.trim().length < 25) {
      fail(`${tag}: ${field} قصير جدًا`)
    }
  }

  if (conjunction.kind === 'subordinating') {
    if (!conjunction.order.includes('نهاية')) {
      fail(`${tag}: التابعة يجب أن تشرح أن الفعل في النهاية`)
    }
  } else if (!conjunction.order.includes('ثان')) {
    fail(`${tag}: يجب أن يذكر ترتيب الفعل الثاني`)
  }

  if (conjunction.kind === 'double') {
    if (!conjunction.parts || conjunction.parts.length !== 2) {
      fail(`${tag}: تركيب مزدوج بلا نصفين`)
    } else {
      const [first, second] = conjunction.parts
      if (!first.trim() || !second.trim()) {
        fail(`${tag}: نصف فارغ`)
      }
      if (!conjunction.lemma.includes(first)) {
        fail(`${tag}: lemma لا يحتوي النصف الأول`)
      }
      if (!conjunction.lemma.includes(second)) {
        fail(`${tag}: lemma لا يحتوي النصف الثاني`)
      }
      if (!conjunction.pattern?.trim()) {
        fail(`${tag}: تركيب مزدوج بلا pattern`)
      }
    }
  } else if (conjunction.parts) {
    fail(`${tag}: parts موجودة خارج التركيب المزدوج`)
  }

  kindCounts[conjunction.kind] =
    (kindCounts[conjunction.kind] ?? 0) + 1
  relationCounts[conjunction.relation] =
    (relationCounts[conjunction.relation] ?? 0) + 1

  if (conjunction.examples.length < 2) {
    fail(`${tag}: أقل من مثالين`)
  }

  conjunction.examples.forEach((example, index) => {
    const where = `${tag} example ${index + 1}`
    checkExample(example.de, where, conjunction)
    if (!example.ar.trim()) fail(`${where}: الترجمة العربية فارغة`)
    if (!example.order.trim()) fail(`${where}: ترتيب الفعل غير موضح`)
    registerExample(example.de, where)
  })

  if (conjunction.contrasts.length < 2) {
    fail(`${tag}: أقل من فرقين دقيقين`)
  }

  conjunction.contrasts.forEach((contrast, index) => {
    const where = `${tag} contrast ${index + 1}`
    if (!contrast.other.trim()) fail(`${where}: other فارغ`)
    if (contrast.diff.trim().length < 20) {
      fail(`${where}: الشرح قصير`)
    }
    if (contrast.example) {
      const example = contrast.example
      if (!example.de.trim()) fail(`${where}: مثال فارغ`)
      if (/[.]{2,}/.test(example.de)) {
        fail(`${where}: نقاط مكررة`)
      }
      if (/\s{2,}/.test(example.de)) {
        fail(`${where}: مسافة مكررة`)
      }
      if (!example.ar.trim()) {
        fail(`${where}: ترجمة المثال فارغة`)
      }
      if (!example.order.trim()) {
        fail(`${where}: ترتيب المثال غير موضح`)
      }
      registerExample(example.de, `${where} example`)
    }
  })

  if (conjunction.mistakes.length < 1) {
    fail(`${tag}: لا أخطاء شائعة`)
  }

  conjunction.mistakes.forEach((mistake, index) => {
    const where = `${tag} mistake ${index + 1}`
    if (!mistake.wrong.trim()) fail(`${where}: wrong فارغ`)
    if (!mistake.right.trim()) fail(`${where}: right فارغ`)
    if (mistake.wrong === mistake.right) fail(`${where}: wrong = right`)
    if (mistake.why.trim().length < 20) fail(`${where}: why قصير`)
  })
}

const EXPECTED_TOTAL = 54
const EXPECTED_KIND_COUNTS: Record<ConjunctionKind, number> = {
  coordinating: 7,
  subordinating: 29,
  double: 7,
  adverbial: 11,
}

if (CONJUNCTIONS.length !== EXPECTED_TOTAL) {
  fail(`العدد ${CONJUNCTIONS.length}، والمتوقع ${EXPECTED_TOTAL}`)
}

for (const kind of CONJUNCTION_KIND_ORDER) {
  if (!kindCounts[kind]) fail(`العائلة ${kind} فارغة`)
  if (kindCounts[kind] !== EXPECTED_KIND_COUNTS[kind]) {
    fail(
      `العائلة ${kind}: ${kindCounts[kind]}، والمتوقع ${EXPECTED_KIND_COUNTS[kind]}`,
    )
  }
  if (!CONJUNCTION_KIND_META[kind].title) {
    fail(`العائلة ${kind}: عنوان فارغ`)
  }
}

for (const relation of CONJUNCTION_RELATIONS) {
  if (!relationCounts[relation]) {
    fail(`العلاقة ${relation} غير ممثلة`)
  }
  if (!CONJUNCTION_RELATION_META[relation].ar) {
    fail(`العلاقة ${relation}: تسمية عربية فارغة`)
  }
}

const REQUIRED_IDS = [
  'und',
  'oder',
  'aber',
  'sondern',
  'denn',
  'doch',
  'weil',
  'da',
  'obwohl',
  'wenn',
  'als',
  'wann',
  'dass',
  'ob',
  'damit',
  'sodass',
  'waehrend',
  'bevor',
  'nachdem',
  'bis',
  'seitdem',
  'sobald',
  'solange',
  'falls',
  'indem',
  'ohne-dass',
  'anstatt-dass',
  'als-ob',
  'entweder-oder',
  'weder-noch',
  'sowohl-als-auch',
  'nicht-nur-sondern-auch',
  'je-desto',
  'zwar-aber',
  'einerseits-andererseits',
  'deshalb',
  'trotzdem',
  'dennoch',
  'ausserdem',
  'allerdings',
  'sonst',
  'also',
  'folglich',
  'stattdessen',
  'dann',
  'jedoch',
]

for (const id of REQUIRED_IDS) {
  if (!ids.has(id)) fail(`الأداة المطلوبة ${id} مفقودة`)
}

function requiresContrast(id: string, word: string) {
  const conjunction = CONJUNCTIONS.find((item) => item.id === id)
  if (!conjunction) return
  const found = conjunction.contrasts.some((item) =>
    item.other.toLowerCase().includes(word),
  )
  if (!found) fail(`${id}: لم يشرح الفرق مع ${word}`)
}

requiresContrast('weil', 'denn')
requiresContrast('denn', 'weil')
requiresContrast('obwohl', 'trotzdem')
requiresContrast('trotzdem', 'obwohl')
requiresContrast('als', 'wenn')
requiresContrast('als', 'wann')
requiresContrast('wenn', 'als')
requiresContrast('wenn', 'wann')
requiresContrast('wann', 'wenn')
requiresContrast('damit', 'um')

const kindById: Record<string, ConjunctionKind> = {
  denn: 'coordinating',
  weil: 'subordinating',
  obwohl: 'subordinating',
  trotzdem: 'adverbial',
  deshalb: 'adverbial',
  dennoch: 'adverbial',
  damit: 'subordinating',
  'entweder-oder': 'double',
  'weder-noch': 'double',
  'sowohl-als-auch': 'double',
  'nicht-nur-sondern-auch': 'double',
}

for (const [id, kind] of Object.entries(kindById)) {
  const conjunction = CONJUNCTIONS.find((item) => item.id === id)
  if (!conjunction) continue
  if (conjunction.kind !== kind) {
    fail(`${id}: النوع ${conjunction.kind}، والمتوقع ${kind}`)
  }
}

const pairIds = [
  'entweder-oder',
  'weder-noch',
  'sowohl-als-auch',
  'nicht-nur-sondern-auch',
]
for (const id of pairIds) {
  const conjunction = CONJUNCTIONS.find((item) => item.id === id)
  if (!conjunction) continue
  if (!conjunction.pattern) fail(`${id}: لا توجد صيغة تركيب`)
  if (!conjunction.parts) fail(`${id}: لا يوجد نصفان`)
}

console.log('conjunctions:', CONJUNCTIONS.length)
console.log('kinds:', kindCounts)
console.log('relations:', relationCounts)
console.log(
  'examples:',
  CONJUNCTIONS.reduce(
    (total, conjunction) => total + exampleCount(conjunction),
    0,
  ),
)
console.log(
  'contrasts:',
  CONJUNCTIONS.reduce(
    (total, conjunction) => total + conjunction.contrasts.length,
    0,
  ),
)

for (const kind of CONJUNCTION_KIND_ORDER) {
  console.log(`\n── ${CONJUNCTION_KIND_META[kind].de}`)
  for (const conjunction of CONJUNCTIONS.filter(
    (item) => item.kind === kind,
  )) {
    console.log(
      `${conjunction.lemma.padEnd(28)} ${conjunction.level} | ${conjunction.relation} | ${conjunction.examples.length} examples`,
    )
  }
}

if (issues.length > 0) {
  console.error(`\n${issues.length} issues:`)
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log('\nAll conjunctions passed structural checks.')
