import type { Verb } from './types'
import { arabicImperative, arabicTense } from './arabic'

export const PERSONS = [
  { de: 'ich', ar: 'أنا', role: 'المتكلّم المفرد', tts: 'ich' },
  { de: 'du', ar: 'أنت', role: 'المخاطب المفرد غير الرسمي', tts: 'du' },
  { de: 'er/sie/es', ar: 'هو/هي', role: 'الغائب المفرد', tts: 'er' },
  { de: 'wir', ar: 'نحن', role: 'المتكلّمون', tts: 'wir' },
  { de: 'ihr', ar: 'أنتم', role: 'المخاطبون غير الرسميين', tts: 'ihr' },
  { de: 'sie/Sie', ar: 'هم/حضرتك', role: 'الغائبون أو المخاطب الرسمي', tts: 'sie' },
] as const

export type Tense = {
  id: string
  name: string
  fullName: string
  ar: string
  note: string
  forms: string[]
  /** Arabic meaning of each of the six forms, in the same order. */
  translations: string[]
  alt?: string
}

export type Mood = {
  id: string
  name: string
  ar: string
  desc: string
  tenses: Tense[]
}

export type Imperative = {
  du: string
  ihr: string
  sie: string
}

export type Conjugation = {
  moods: Mood[]
  imperative: Imperative | null
  imperativeAr: Imperative | null
  praeteritum: string
  partizip: string
}

const UMLAUT: Record<string, string> = { a: 'ä', o: 'ö', u: 'ü' }

function stem(inf: string): string {
  if (inf.endsWith('eln') || inf.endsWith('ern')) return inf.slice(0, -1)
  if (inf.endsWith('en')) return inf.slice(0, -2)
  if (inf.endsWith('n')) return inf.slice(0, -1)
  return inf
}

function presStem(pres3: string): string {
  if (pres3.endsWith('et')) return pres3.slice(0, -2)
  if (pres3.endsWith('t')) return pres3.slice(0, -1)
  return pres3
}

const endsDT = (s: string) => /(d|t)$/.test(s)
const sibilant = (s: string) => /(s|ß|z|x|chs)$/.test(s)
// Epenthetic e is also needed before -st/-t after consonant + m/n,
// except for stems such as lern-, film-, ahn- and sonn-.
const needsE = (s: string) => endsDT(s) || /(?:[^aeiouäöüylrmnh]|ch)[mn]$/.test(s)

function baseInf(v: Verb): string {
  return v.prefix ? v.inf.slice(v.prefix.length) : v.inf
}

function addPrefix(forms: string[], prefix?: string): string[] {
  if (!prefix) return forms
  return forms.map((f) => `${f} ${prefix}`)
}

function present(v: Verb): string[] {
  const inf = baseInf(v)
  const s = stem(inf)
  if (v.pres) return addPrefix([...v.pres], v.prefix)

  if (v.kind === 'modal') {
    return addPrefix(
      [v.pres3, `${v.pres3}${sibilant(v.pres3) ? 't' : 'st'}`, v.pres3, inf, `${s}t`, inf],
      v.prefix,
    )
  }

  // hält / gilt carry the stem-final t themselves; there is no ending to strip.
  const ps = v.pres3.length === s.length ? v.pres3 : presStem(v.pres3)
  const duEnd = ps === s && needsE(ps)
    ? 'est'
    : sibilant(ps)
      ? 't'
      : 'st'

  return addPrefix(
    [
      `${s}e`,
      `${ps}${duEnd}`,
      v.pres3,
      inf,
      `${s}${needsE(s) ? 'et' : 't'}`,
      inf,
    ],
    v.prefix,
  )
}

function preterite(v: Verb): string[] {
  if (v.past) return addPrefix([...v.past], v.prefix)
  const b = v.past3

  if (v.kind === 'strong') {
    const du = `${b}${endsDT(b) || sibilant(b) ? 'est' : 'st'}`
    const ihr = `${b}${endsDT(b) ? 'et' : 't'}`
    return addPrefix([b, du, b, `${b}en`, ihr, `${b}en`], v.prefix)
  }

  return addPrefix([b, `${b}st`, b, `${b}n`, `${b}t`, `${b}n`], v.prefix)
}

function konjunktiv1(v: Verb): string[] {
  const inf = baseInf(v)
  const s = stem(inf)
  if (v.k1) return addPrefix([...v.k1], v.prefix)
  if (inf.endsWith('eln') || inf.endsWith('ern')) {
    return addPrefix([`${s}e`, `${s}st`, `${s}e`, inf, `${s}t`, inf], v.prefix)
  }
  return addPrefix(
    [`${s}e`, `${s}est`, `${s}e`, inf, `${s}et`, inf],
    v.prefix,
  )
}

function umlaut(word: string): string {
  // Strong stems carry their vowel change in the final vowel group. Do not
  // umlaut a vowel belonging to an inseparable prefix (unterschrieb, verlor).
  return word.replace(/[aeiouäöü]+(?=[^aeiouäöü]*$)/, (vowels) =>
    vowels.replace(/[aou]/, (c) => UMLAUT[c] ?? c),
  )
}

function deriveK2(base: string): string[] {
  return [base, `${base}st`, base, `${base}n`, `${base}t`, `${base}n`]
}

const WERDEN_PRESENT = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden']
const WERDEN_K1 = ['werde', 'werdest', 'werde', 'werden', 'werdet', 'werden']
const WERDEN_K2 = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden']

function auxPresent(v: Verb): string[] {
  return v.aux === 'sein'
    ? ['bin', 'bist', 'ist', 'sind', 'seid', 'sind']
    : ['habe', 'hast', 'hat', 'haben', 'habt', 'haben']
}

function auxPast(v: Verb): string[] {
  return v.aux === 'sein'
    ? ['war', 'warst', 'war', 'waren', 'wart', 'waren']
    : ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten']
}

function auxK1(v: Verb): string[] {
  return v.aux === 'sein'
    ? ['sei', 'seist', 'sei', 'seien', 'seiet', 'seien']
    : ['habe', 'habest', 'habe', 'haben', 'habet', 'haben']
}

function auxK2(v: Verb): string[] {
  return v.aux === 'sein'
    ? ['wäre', 'wärst', 'wäre', 'wären', 'wäret', 'wären']
    : ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten']
}

function combine(aux: string[], tail: string): string[] {
  return aux.map((a) => `${a} ${tail}`)
}

function buildK2(v: Verb): { forms: string[]; periphrastic: boolean } {
  if (v.k2) {
    return {
      forms: addPrefix(deriveK2(v.k2), v.prefix),
      periphrastic: false,
    }
  }
  if (v.kind === 'strong') {
    const base = `${umlaut(v.past3)}e`
    return {
      forms: addPrefix(deriveK2(base), v.prefix),
      periphrastic: false,
    }
  }
  if (v.kind === 'weak') {
    return { forms: preterite(v), periphrastic: false }
  }
  return {
    forms: combine(WERDEN_K2, v.inf),
    periphrastic: true,
  }
}

function buildImperative(v: Verb): Imperative | null {
  if (v.kind === 'modal') return null
  const inf = baseInf(v)
  const s = stem(inf)
  const ps = v.pres3.length === s.length ? v.pres3 : presStem(v.pres3)
  // e → i/ie in the stem also appears in the du imperative (sprich,
  // betriff); a → ä does not (fahr, halt). Explicit exceptions take priority.
  const stemVowel = s.match(/[aeiouäöü]+(?=[^aeiouäöü]*$)/)?.[0]
  const presentVowel = ps.match(/[aeiouäöü]+(?=[^aeiouäöü]*$)/)?.[0]
  const changedImperative = stemVowel === 'e' && (presentVowel === 'i' || presentVowel === 'ie') && !endsDT(ps)
    ? ps
    : null
  const duBase = v.impDu ?? changedImperative ?? (/(el|er)$/.test(s) || needsE(s) ? `${s}e` : s)
  const du = v.prefix ? `${duBase} ${v.prefix}` : duBase
  const sie =
    v.impSie ?? `${inf} Sie${v.prefix ? ` ${v.prefix}` : ''}`

  return {
    du,
    ihr: present(v)[4],
    sie,
  }
}

export function conjugate(v: Verb): Conjugation {
  const p = present(v)
  const pr = preterite(v)
  const k1 = konjunktiv1(v)
  const k2 = buildK2(v)

  const indikativ: Mood = {
    id: 'indikativ',
    name: 'Indikativ',
    ar: 'صيغة الواقع',
    desc: 'ما يحدث فعلًا: الحاضر، الماضي، والمستقبل.',
    tenses: [
      {
        id: 'ind.praesens',
        name: 'Präsens',
        fullName: 'Indikativ · Präsens',
        ar: 'المضارع',
        note: 'الحدث الآن، أو عادة متكرّرة. أكثر الأزمنة استخدامًا في المحادثة.',
        forms: p,
        translations: arabicTense(v, 'ind.praesens'),
      },
      {
        id: 'ind.perfekt',
        name: 'Perfekt',
        fullName: 'Indikativ · Perfekt',
        ar: 'الماضي التام',
        note: 'الماضي في الكلام اليومي. يُبنى بـ haben أو sein + Partizip II.',
        forms: combine(auxPresent(v), v.part2),
        translations: arabicTense(v, 'ind.perfekt'),
      },
      {
        id: 'ind.praeteritum',
        name: 'Präteritum',
        fullName: 'Indikativ · Präteritum',
        ar: 'الماضي البسيط',
        note: 'الماضي السردي، شائع في الكتب والأخبار. في الكلام يُفضّل Perfekt.',
        forms: pr,
        translations: arabicTense(v, 'ind.praeteritum'),
      },
      {
        id: 'ind.plusquamperfekt',
        name: 'Plusquamperfekt',
        fullName: 'Indikativ · Plusquamperfekt',
        ar: 'الماضي الأسبق',
        note: 'حدث سبق حدثًا ماضيًا آخر: «بعد أن فعلتُ… فعلتُ».',
        forms: combine(auxPast(v), v.part2),
        translations: arabicTense(v, 'ind.plusquamperfekt'),
      },
      {
        id: 'ind.futur1',
        name: 'Futur I',
        fullName: 'Indikativ · Futur I',
        ar: 'المستقبل I',
        note: 'المستقبل، أو توقّع بدرجة من عدم اليقين.',
        forms: combine(WERDEN_PRESENT, v.inf),
        translations: arabicTense(v, 'ind.futur1'),
      },
      {
        id: 'ind.futur2',
        name: 'Futur II',
        fullName: 'Indikativ · Futur II',
        ar: 'المستقبل II',
        note: 'حدث سيُكتمل بحلول وقت مستقبلي، أو استنتاج عن الماضي.',
        forms: combine(WERDEN_PRESENT, `${v.part2} ${v.aux}`),
        translations: arabicTense(v, 'ind.futur2'),
      },
    ],
  }

  const konjunktiv1Mood: Mood = {
    id: 'konjunktiv1',
    name: 'Konjunktiv I',
    ar: 'صيغة النقل',
    desc: 'لنقل كلام الآخرين كما قيل، دون تأكيد صحّته.',
    tenses: [
      {
        id: 'k1.praesens',
        name: 'Präsens',
        fullName: 'Konjunktiv I · Präsens',
        ar: 'المضارع المنقول',
        note: 'نقل كلام في الحاضر: يقول إنه يفعل…',
        forms: k1,
        translations: arabicTense(v, 'k1.praesens'),
      },
      {
        id: 'k1.perfekt',
        name: 'Perfekt',
        fullName: 'Konjunktiv I · Perfekt',
        ar: 'الماضي المنقول',
        note: 'نقل حدث ماضٍ: يقول إنه فعل…',
        forms: combine(auxK1(v), v.part2),
        translations: arabicTense(v, 'k1.perfekt'),
      },
      {
        id: 'k1.futur1',
        name: 'Futur I',
        fullName: 'Konjunktiv I · Futur I',
        ar: 'المستقبل المنقول I',
        note: 'نقل كلام عن المستقبل.',
        forms: combine(WERDEN_K1, v.inf),
        translations: arabicTense(v, 'k1.futur1'),
      },
      {
        id: 'k1.futur2',
        name: 'Futur II',
        fullName: 'Konjunktiv I · Futur II',
        ar: 'المستقبل المنقول II',
        note: 'نقل حدث سيُكتمل في المستقبل.',
        forms: combine(WERDEN_K1, `${v.part2} ${v.aux}`),
        translations: arabicTense(v, 'k1.futur2'),
      },
    ],
  }

  const k2Note = k2.periphrastic
    ? 'تُستعمل صيغة würde + المصدر بدل الصيغة الاصطناعية النادرة.'
    : v.kind === 'modal'
      ? 'للأفعال الناقصة صيغة K II خاصة تُستخدم للطلب المؤدّب والافتراض.'
      : v.kind === 'weak'
        ? v.k2
          ? 'صيغة K II خاصة بهذا الفعل؛ والبديل الشائع würde + المصدر.'
          : 'في الأفعال الضعيفة يطابق K II الماضي البسيط؛ ولفصل المعنى يُستعمل würde + المصدر.'
        : 'صيغة اصطناعية؛ في الكلام اليومي يُستعمل غالبًا würde + المصدر.'

  const konjunktiv2Mood: Mood = {
    id: 'konjunktiv2',
    name: 'Konjunktiv II',
    ar: 'صيغة الافتراض',
    desc: 'للتمنّي، والشرط غير الواقعي، والطلب المؤدّب.',
    tenses: [
      {
        id: 'k2.praeteritum',
        name: 'Präteritum',
        fullName: 'Konjunktiv II · Präteritum',
        ar: 'الماضي الافتراضي',
        note: k2Note,
        forms: k2.forms,
        translations: arabicTense(v, 'k2.praeteritum'),
        alt:
          v.kind === 'modal' || k2.periphrastic
            ? undefined
            : `würde ${v.inf}`,
      },
      {
        id: 'k2.plusquamperfekt',
        name: 'Plusquamperfekt',
        fullName: 'Konjunktiv II · Plusquamperfekt',
        ar: 'الماضي الأسبق الافتراضي',
        note: 'تمنٍّ أو شرط على الماضي: لو أنه فعل… (hätte/wäre + Partizip II).',
        forms: combine(auxK2(v), v.part2),
        translations: arabicTense(v, 'k2.plusquamperfekt'),
      },
      {
        id: 'k2.futur1',
        name: 'Futur I',
        fullName: 'Konjunktiv II · Futur I',
        ar: 'المستقبل الافتراضي I',
        note: 'الشرط في المستقبل: würde + المصدر.',
        forms: combine(WERDEN_K2, v.inf),
        translations: arabicTense(v, 'k2.futur1'),
      },
      {
        id: 'k2.futur2',
        name: 'Futur II',
        fullName: 'Konjunktiv II · Futur II',
        ar: 'المستقبل الافتراضي II',
        note: 'شرط مكتمل في المستقبل: würde + Partizip II + haben/sein.',
        forms: combine(WERDEN_K2, `${v.part2} ${v.aux}`),
        translations: arabicTense(v, 'k2.futur2'),
      },
    ],
  }

  return {
    moods: [indikativ, konjunktiv1Mood, konjunktiv2Mood],
    imperative: buildImperative(v),
    imperativeAr: arabicImperative(v),
    praeteritum: v.prefix ? `${v.past3} ${v.prefix}` : v.past3,
    partizip: v.part2,
  }
}

/**
 * The German forms of every tense without the Arabic translations. Search and
 * other indexes use this lighter view; `conjugate` stays the single source of
 * the tense metadata, and a test keeps the two form lists identical.
 */
export type ConjugationTense = {
  id: string
  name: string
  ar: string
  forms: string[]
  alt?: string
}

export function conjugationForms(v: Verb): {
  tenses: ConjugationTense[]
  imperative: Imperative | null
} {
  const p = present(v)
  const pr = preterite(v)
  const k1 = konjunktiv1(v)
  const k2 = buildK2(v)
  const k2Alt =
    v.kind === 'modal' || k2.periphrastic ? undefined : `würde ${v.inf}`

  return {
    tenses: [
      { id: 'ind.praesens', name: 'Präsens', ar: 'المضارع', forms: p },
      {
        id: 'ind.perfekt',
        name: 'Perfekt',
        ar: 'الماضي التام',
        forms: combine(auxPresent(v), v.part2),
      },
      {
        id: 'ind.praeteritum',
        name: 'Präteritum',
        ar: 'الماضي البسيط',
        forms: pr,
      },
      {
        id: 'ind.plusquamperfekt',
        name: 'Plusquamperfekt',
        ar: 'الماضي الأسبق',
        forms: combine(auxPast(v), v.part2),
      },
      {
        id: 'ind.futur1',
        name: 'Futur I',
        ar: 'المستقبل I',
        forms: combine(WERDEN_PRESENT, v.inf),
      },
      {
        id: 'ind.futur2',
        name: 'Futur II',
        ar: 'المستقبل II',
        forms: combine(WERDEN_PRESENT, `${v.part2} ${v.aux}`),
      },
      { id: 'k1.praesens', name: 'Präsens', ar: 'المضارع المنقول', forms: k1 },
      {
        id: 'k1.perfekt',
        name: 'Perfekt',
        ar: 'الماضي المنقول',
        forms: combine(auxK1(v), v.part2),
      },
      {
        id: 'k1.futur1',
        name: 'Futur I',
        ar: 'المستقبل المنقول I',
        forms: combine(WERDEN_K1, v.inf),
      },
      {
        id: 'k1.futur2',
        name: 'Futur II',
        ar: 'المستقبل المنقول II',
        forms: combine(WERDEN_K1, `${v.part2} ${v.aux}`),
      },
      {
        id: 'k2.praeteritum',
        name: 'Präteritum',
        ar: 'الماضي الافتراضي',
        forms: k2.forms,
        alt: k2Alt,
      },
      {
        id: 'k2.plusquamperfekt',
        name: 'Plusquamperfekt',
        ar: 'الماضي الأسبق الافتراضي',
        forms: combine(auxK2(v), v.part2),
      },
      {
        id: 'k2.futur1',
        name: 'Futur I',
        ar: 'المستقبل الافتراضي I',
        forms: combine(WERDEN_K2, v.inf),
      },
      {
        id: 'k2.futur2',
        name: 'Futur II',
        ar: 'المستقبل الافتراضي II',
        forms: combine(WERDEN_K2, `${v.part2} ${v.aux}`),
      },
    ],
    imperative: buildImperative(v),
  }
}

export function totalForms(v: Verb): number {
  return 14 * 6 + (buildImperative(v) ? 3 : 0)
}
