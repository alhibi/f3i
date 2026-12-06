import { PREPOSITIONS } from '../src/data/prepositions'
import {
  PREP_CASE,
  PREP_CASE_ORDER,
  PREP_DOMAIN,
  PREP_GROUP_META,
  exampleCount,
} from '../src/lib/prepositions'
import type { Preposition } from '../src/lib/prepTypes'

const issues: string[] = []
const fail = (message: string) => issues.push(message)

const ids = new Set<string>()
const lemmas = new Set<string>()
const examples = new Map<string, string>()
const contractionShorts = new Set<string>()

const groupCounts: Record<string, number> = {}
const levelCounts: Record<string, number> = {}
const domainCounts: Record<string, number> = {}

const GROUPS = new Set(PREP_CASE_ORDER)
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2'])
const KINDS = new Set(['فعل', 'اسم', 'صفة', 'تركيب'])
const DOMAINS = new Set(Object.keys(PREP_DOMAIN))

function formsFor(prep: Preposition): string[] {
  return [prep.lemma, ...(prep.contractions ?? []).map((item) => item.short)]
}

function includesForm(text: string, forms: string[]): boolean {
  const lower = text.toLowerCase()
  return forms.some((form) => {
    const escaped = form.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(^|[^a-zäöüß])${escaped}([^a-zäöüß]|$)`, 'i').test(lower)
  })
}

function checkExample(text: string, where: string, forms: string[]) {
  if (!text.trim()) fail(`${where}: مثال فارغ`)
  if (/[.]{2,}/.test(text)) fail(`${where}: نقاط مكررة`)
  if (/\s{2,}/.test(text)) fail(`${where}: مسافة مكررة`)
  if (!includesForm(text, forms)) {
    fail(`${where}: المثال لا يحتوي الحرف أو اختصاره — ${text}`)
  }
}

for (const prep of PREPOSITIONS) {
  const tag = `${prep.id} (${prep.lemma})`

  if (!prep.id.trim()) fail(`${tag}: id فارغ`)
  if (ids.has(prep.id)) fail(`${tag}: id مكرر`)
  ids.add(prep.id)

  if (lemmas.has(prep.lemma)) fail(`${tag}: lemma مكرر`)
  lemmas.add(prep.lemma)

  if (!GROUPS.has(prep.group)) fail(`${tag}: مجموعة غير معروفة`)
  if (!LEVELS.has(prep.level)) fail(`${tag}: مستوى غير معروف`)
  if (!prep.gloss.trim()) fail(`${tag}: gloss فارغ`)
  if (!prep.caseNote.trim()) fail(`${tag}: caseNote فارغ`)
  if (prep.group === 'wechsel') {
    if (
      !prep.caseNote.includes('Dativ') ||
      !prep.caseNote.includes('Akkusativ')
    ) {
      fail(`${tag}: caseNote لا يذكر Dativ وAkkusativ`)
    }
  } else if (!prep.caseNote.includes(PREP_CASE[prep.group].de)) {
    fail(`${tag}: caseNote لا يذكر ${PREP_CASE[prep.group].de}`)
  }

  groupCounts[prep.group] = (groupCounts[prep.group] ?? 0) + 1
  levelCounts[prep.level] = (levelCounts[prep.level] ?? 0) + 1

  if (prep.group === 'wechsel') {
    if (!prep.wechsel) {
      fail(`${tag}: حرف متغير بلا wo/wohin`)
    } else {
      const forms = formsFor(prep)
      checkExample(prep.wechsel.wo.de, `${tag} wo`, forms)
      checkExample(prep.wechsel.wohin.de, `${tag} wohin`, forms)
      if (!prep.wechsel.wo.ar.trim() || !prep.wechsel.wohin.ar.trim()) {
        fail(`${tag}: ترجمة wo/wohin فارغة`)
      }
      if (prep.wechsel.wo.de === prep.wechsel.wohin.de) {
        fail(`${tag}: wo وwohin متطابقان`)
      }
    }
  } else if (prep.wechsel) {
    fail(`${tag}: wechsel موجود خارج مجموعة Wechsel`)
  }

  if (prep.senses.length === 0) fail(`${tag}: لا معاني`)
  const forms = formsFor(prep)

  prep.senses.forEach((sense, index) => {
    const where = `${tag} sense ${index + 1}`
    if (!DOMAINS.has(sense.domain)) fail(`${where}: domain غير معروف`)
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

    domainCounts[sense.domain] = (domainCounts[sense.domain] ?? 0) + 1
  })

  if (prep.government.length < 2) fail(`${tag}: أقل من تركيبين`)
  prep.government.forEach((item, index) => {
    const where = `${tag} government ${index + 1}`
    if (!KINDS.has(item.kind)) fail(`${where}: kind غير معروف`)
    if (!item.pattern.trim()) fail(`${where}: pattern فارغ`)
    if (!item.ar.trim()) fail(`${where}: ar فارغ`)
    if (!item.pattern.includes(prep.lemma) && !item.pattern.includes('+')) {
      fail(`${where}: pattern لا يذكر الحرف`)
    }
  })

  if (prep.contrasts.length < 1) fail(`${tag}: لا فروق`)
  prep.contrasts.forEach((item, index) => {
    if (!item.other.trim()) fail(`${tag} contrast ${index + 1}: other فارغ`)
    if (item.diff.trim().length < 20) {
      fail(`${tag} contrast ${index + 1}: الشرح قصير`)
    }
  })

  if (prep.mistakes.length < 1) fail(`${tag}: لا أخطاء`)
  prep.mistakes.forEach((item, index) => {
    const where = `${tag} mistake ${index + 1}`
    if (!item.wrong.trim()) fail(`${where}: wrong فارغ`)
    if (!item.right.trim()) fail(`${where}: right فارغ`)
    if (item.wrong === item.right) fail(`${where}: wrong = right`)
    if (!item.why.trim()) fail(`${where}: why فارغ`)
  })

  for (const item of prep.contractions ?? []) {
    if (!item.short.trim()) fail(`${tag}: اختصار فارغ`)
    if (!item.full.startsWith(`${prep.lemma} + `)) {
      fail(`${tag}: الاختصار ${item.short} لا يبدأ بـ${prep.lemma} +`)
    }
    if (contractionShorts.has(item.short)) {
      fail(`${tag}: الاختصار ${item.short} مكرر`)
    }
    contractionShorts.add(item.short)
  }
}

if (PREPOSITIONS.length !== 42) {
  fail(`العدد ${PREPOSITIONS.length}، والمتوقع 42`)
}

const EXPECTED_GROUP_COUNTS = { wechsel: 9, akk: 8, dat: 14, gen: 11 }
const REQUIRED_IDS = ['dank', 'laut', 'gemaess', 'zufolge', 'anstatt', 'wider']

for (const id of REQUIRED_IDS) {
  if (!ids.has(id)) fail(`الحرف المطلوب ${id} مفقود`)
}

for (const group of PREP_CASE_ORDER) {
  if (!groupCounts[group]) fail(`المجموعة ${group} فارغة`)
  if (groupCounts[group] !== EXPECTED_GROUP_COUNTS[group]) {
    fail(
      `المجموعة ${group}: ${groupCounts[group]} حرفًا، والمتوقع ${EXPECTED_GROUP_COUNTS[group]}`,
    )
  }
  if (!PREP_GROUP_META[group].title) fail(`المجموعة ${group}: عنوان فارغ`)
}

console.log('prepositions:', PREPOSITIONS.length)
console.log('groups:', groupCounts)
console.log('levels:', levelCounts)
console.log('domains:', domainCounts)
console.log(
  'senses:',
  PREPOSITIONS.reduce((total, prep) => total + prep.senses.length, 0),
)
console.log(
  'examples:',
  PREPOSITIONS.reduce((total, prep) => total + exampleCount(prep), 0),
)
console.log(
  'government:',
  PREPOSITIONS.reduce((total, prep) => total + prep.government.length, 0),
)
console.log('contractions:', contractionShorts.size)

for (const group of PREP_CASE_ORDER) {
  console.log(`\n── ${PREP_CASE[group].de}`)
  for (const prep of PREPOSITIONS.filter((item) => item.group === group)) {
    console.log(
      `${prep.lemma.padEnd(12)} ${prep.level} | senses ${prep.senses.length} | examples ${exampleCount(
        prep,
      )} | rektion ${prep.government.length}`,
    )
  }
}

if (issues.length > 0) {
  console.error(`\n${issues.length} issues:`)
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log('\nAll prepositions passed structural checks.')
