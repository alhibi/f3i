import { ADVERBS } from '../src/data/adverbs'
import {
  ADVERB_GROUP_META,
  ADVERB_GROUP_ORDER,
  ADVERB_WORD_CLASSES,
  exampleCount,
} from '../src/lib/adverbs'
import type { Adverb } from '../src/lib/adverbTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ids = new Set<string>()
const lemmas = new Set<string>()
const examples = new Map<string, string>()

const groupCounts: Record<string, number> = {}
const levelCounts: Record<string, number> = {}
const wordClassCounts: Record<string, number> = {}

const GROUPS = new Set(ADVERB_GROUP_ORDER)
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2'])
const WORD_CLASSES = new Set(ADVERB_WORD_CLASSES)

function formsFor(adverb: Adverb): string[] {
  const forms = [adverb.lemma]
  if (adverb.gradation) {
    forms.push(
      adverb.gradation.positive,
      adverb.gradation.comparative,
      adverb.gradation.superlative,
    )
  }
  if (adverb.lemma === 'gern') forms.push('gerne')
  return forms
}

function includesForm(text: string, forms: string[]): boolean {
  return forms.some((form) => {
    const escaped = form.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(
      `(^|[^a-zäöüß])${escaped}([^a-zäöüß]|$)`,
      'i',
    ).test(text.toLowerCase())
  })
}

function checkExample(text: string, where: string, forms: string[]) {
  if (!text.trim()) fail(`${where}: مثال فارغ`)
  if (/[.]{2,}/.test(text)) fail(`${where}: نقاط مكررة`)
  if (/\s{2,}/.test(text)) fail(`${where}: مسافة مكررة`)
  if (!includesForm(text, forms)) {
    fail(`${where}: المثال لا يحتوي الظرف أو صيغة مقارنته — ${text}`)
  }
}

for (const adverb of ADVERBS) {
  const tag = `${adverb.id} (${adverb.lemma})`

  if (!adverb.id.trim()) fail(`${tag}: id فارغ`)
  if (ids.has(adverb.id)) fail(`${tag}: id مكرر`)
  ids.add(adverb.id)

  if (!adverb.lemma.trim()) fail(`${tag}: lemma فارغ`)
  if (lemmas.has(adverb.lemma)) fail(`${tag}: lemma مكرر`)
  lemmas.add(adverb.lemma)

  if (!GROUPS.has(adverb.group)) fail(`${tag}: مجموعة غير معروفة`)
  if (!LEVELS.has(adverb.level)) fail(`${tag}: مستوى غير معروف`)
  if (!WORD_CLASSES.has(adverb.wordClass)) {
    fail(`${tag}: wordClass غير معروف`)
  }

  if (!adverb.gloss.trim()) fail(`${tag}: gloss فارغ`)
  for (const [field, value] of Object.entries({
    semantic: adverb.semantic,
    syntax: adverb.syntax,
    position: adverb.position,
    scope: adverb.scope,
  })) {
    if (!value.trim()) fail(`${tag}: ${field} فارغ`)
    else if (value.trim().length < 20) fail(`${tag}: ${field} قصير`)
  }

  groupCounts[adverb.group] = (groupCounts[adverb.group] ?? 0) + 1
  levelCounts[adverb.level] = (levelCounts[adverb.level] ?? 0) + 1
  wordClassCounts[adverb.wordClass] =
    (wordClassCounts[adverb.wordClass] ?? 0) + 1

  if (adverb.group === 'pronominal') {
    if (!adverb.pronominal) {
      fail(`${tag}: ضمير ظرفي بلا شرح شيء/شخص`)
    } else {
      for (const field of ['thing', 'person'] as const) {
        if (!adverb.pronominal[field].trim()) {
          fail(`${tag}: pronominal.${field} فارغ`)
        }
      }
      if (!adverb.pronominal.example.de.trim()) {
        fail(`${tag}: pronominal.example.de فارغ`)
      }
      if (!adverb.pronominal.example.ar.trim()) {
        fail(`${tag}: pronominal.example.ar فارغ`)
      }
      if (
        !includesForm(
          adverb.pronominal.example.de,
          formsFor(adverb),
        )
      ) {
        fail(`${tag}: مثال الضمير الظرفي لا يحتوي الصيغة`)
      }
    }
  } else if (adverb.pronominal) {
    fail(`${tag}: pronominal موجود خارج مجموعة الضمائر الظرفية`)
  }

  const needsCohesion = ['cause', 'connective', 'sentence'].includes(
    adverb.group,
  )
  if (needsCohesion) {
    if (!adverb.cohesion?.trim()) {
      fail(`${tag}: ظرف جملة أو ربط بلا شرح ترابط`)
    } else if (adverb.cohesion.trim().length < 30) {
      fail(`${tag}: شرح الترابط قصير`)
    }
  }

  if (adverb.gradation) {
    const { positive, comparative, superlative } = adverb.gradation
    if (!positive.trim() || !comparative.trim() || !superlative.trim()) {
      fail(`${tag}: درجة مقارنة فارغة`)
    }
    if (positive !== adverb.lemma) {
      fail(`${tag}: positive لا يطابق lemma`)
    }
    if (comparative === positive) fail(`${tag}: comparative = positive`)
    if (superlative === comparative) fail(`${tag}: superlative = comparative`)
  }

  if (adverb.senses.length < 2) fail(`${tag}: أقل من معنيين`)
  const forms = formsFor(adverb)
  adverb.senses.forEach((sense, index) => {
    const where = `${tag} sense ${index + 1}`
    if (!sense.ar.trim()) fail(`${where}: ar فارغ`)
    if (!sense.de.trim()) fail(`${where}: de فارغ`)
    checkExample(sense.example.de, `${where} example`, forms)
    if (!sense.example.ar.trim()) fail(`${where}: ترجمة المثال فارغة`)

    const seen = examples.get(sense.example.de)
    if (seen) fail(`${where}: مثال مكرر مع ${seen}`)
    examples.set(sense.example.de, tag)

    if (sense.compare) {
      if (!sense.compare.label.trim()) fail(`${where}: compare label فارغ`)
      if (!sense.compare.de.trim()) fail(`${where}: compare de فارغ`)
      if (!sense.compare.ar.trim()) fail(`${where}: compare ar فارغ`)
      if (sense.compare.de === sense.example.de) {
        fail(`${where}: compare يطابق المثال`)
      }
    }
  })

  if (adverb.structures.length < 3) fail(`${tag}: أقل من ثلاثة تراكيب`)
  adverb.structures.forEach((item, index) => {
    const where = `${tag} structure ${index + 1}`
    if (!item.pattern.trim()) fail(`${where}: pattern فارغ`)
    if (!item.ar.trim()) fail(`${where}: ar فارغ`)
  })

  if (adverb.contrasts.length < 2) fail(`${tag}: أقل من فرقين`)
  adverb.contrasts.forEach((item, index) => {
    if (!item.other.trim()) fail(`${tag} contrast ${index + 1}: other فارغ`)
    if (item.diff.trim().length < 20) {
      fail(`${tag} contrast ${index + 1}: الشرح قصير`)
    }
  })

  if (adverb.mistakes.length < 1) fail(`${tag}: لا أخطاء`)
  adverb.mistakes.forEach((item, index) => {
    const where = `${tag} mistake ${index + 1}`
    if (!item.wrong.trim()) fail(`${where}: wrong فارغ`)
    if (!item.right.trim()) fail(`${where}: right فارغ`)
    if (item.wrong === item.right) fail(`${where}: wrong = right`)
    if (item.why.trim().length < 20) fail(`${where}: why قصير`)
  })
}

const EXPECTED_TOTAL = 60
const EXPECTED_GROUP_COUNTS = {
  time: 13,
  place: 7,
  manner: 7,
  frequency: 5,
  degree: 9,
  cause: 3,
  connective: 4,
  sentence: 8,
  pronominal: 4,
}

if (ADVERBS.length !== EXPECTED_TOTAL) {
  fail(`العدد ${ADVERBS.length}، والمتوقع ${EXPECTED_TOTAL}`)
}

for (const group of ADVERB_GROUP_ORDER) {
  if (!groupCounts[group]) fail(`المجموعة ${group} فارغة`)
  if (groupCounts[group] !== EXPECTED_GROUP_COUNTS[group]) {
    fail(
      `المجموعة ${group}: ${groupCounts[group]}، والمتوقع ${EXPECTED_GROUP_COUNTS[group]}`,
    )
  }
  if (!ADVERB_GROUP_META[group].title) fail(`المجموعة ${group}: عنوان فارغ`)
}

const REQUIRED_IDS = [
  'gern',
  'bald',
  'schnell',
  'oft',
  'selten',
  'deshalb',
  'daher',
  'trotzdem',
  'ausserdem',
  'allerdings',
  'eigentlich',
  'angeblich',
  'damit',
  'darauf',
  'womit',
  'worueber',
]

for (const id of REQUIRED_IDS) {
  if (!ids.has(id)) fail(`الظرف المطلوب ${id} مفقود`)
}

const REQUIRED_GRADATIONS: Record<string, [string, string, string]> = {
  gern: ['gern', 'lieber', 'am liebsten'],
  oft: ['oft', 'öfter', 'am häufigsten'],
  bald: ['bald', 'eher', 'am ehesten'],
  selten: ['selten', 'seltener', 'am seltensten'],
  schnell: ['schnell', 'schneller', 'am schnellsten'],
}

for (const [id, forms] of Object.entries(REQUIRED_GRADATIONS)) {
  const adverb = ADVERBS.find((item) => item.id === id)
  if (!adverb) continue
  if (!adverb.gradation) {
    fail(`${id}: درجة المقارنة مفقودة`)
    continue
  }
  const actual = [
    adverb.gradation.positive,
    adverb.gradation.comparative,
    adverb.gradation.superlative,
  ]
  if (actual.join('|') !== forms.join('|')) {
    fail(`${id}: المقارنة ${actual.join(' – ')}، والمتوقعة ${forms.join(' – ')}`)
  }
}

const schnell = ADVERBS.find((item) => item.id === 'schnell')
if (schnell && schnell.wordClass !== 'adjective-adverb') {
  fail('schnell: يجب أن يكون صفة في وظيفة ظرفية')
}
if (!ADVERBS.some((item) => item.wordClass === 'adjective-adverb')) {
  fail('لا يوجد مثال على الصفة المستعملة ظرفًا')
}
if (!ADVERBS.some((item) => item.gradation)) {
  fail('لا توجد درجات مقارنة')
}
if (!ADVERBS.some((item) => item.group === 'sentence')) {
  fail('لا توجد ظروف جملة')
}
if (!ADVERBS.some((item) => item.group === 'pronominal')) {
  fail('لا توجد ضمائر ظرفية')
}

console.log('adverbs:', ADVERBS.length)
console.log('groups:', groupCounts)
console.log('levels:', levelCounts)
console.log('wordClasses:', wordClassCounts)
console.log(
  'senses:',
  ADVERBS.reduce((total, adverb) => total + adverb.senses.length, 0),
)
console.log(
  'examples:',
  ADVERBS.reduce((total, adverb) => total + exampleCount(adverb), 0),
)
console.log(
  'structures:',
  ADVERBS.reduce((total, adverb) => total + adverb.structures.length, 0),
)
console.log(
  'gradations:',
  ADVERBS.filter((adverb) => adverb.gradation).length,
)
console.log(
  'pronominal:',
  ADVERBS.filter((adverb) => adverb.pronominal).length,
)

for (const group of ADVERB_GROUP_ORDER) {
  console.log(`\n── ${ADVERB_GROUP_META[group].de}`)
  for (const adverb of ADVERBS.filter((item) => item.group === group)) {
    console.log(
      `${adverb.lemma.padEnd(15)} ${adverb.level} | senses ${adverb.senses.length} | examples ${exampleCount(
        adverb,
      )} | structures ${adverb.structures.length}${
        adverb.gradation ? ' | gradation' : ''
      }`,
    )
  }
}

if (issues.length > 0) {
  console.error(`\n${issues.length} issues:`)
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log('\nAll adverbs passed structural checks.')
