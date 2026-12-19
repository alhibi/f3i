import type {
  EncyclopediaDomain,
  EncyclopediaLevel,
  EncyclopediaRegister,
  EncyclopediaType,
} from './encyclopediaTypes'
import { num } from './text'

export const ENCYCLOPEDIA_TYPE_ORDER: EncyclopediaType[] = [
  'redemittel',
  'fixed',
  'idiom',
  'collocation',
  'slang',
  'synonym',
  'antonym',
  'word',
  'term',
  'acronym',
  'abbreviation',
  'contrast',
  'error',
]

export const TYPE_META: Record<
  EncyclopediaType,
  {
    title: string
    short: string
    de: string
    definition: string
    boundary: string
  }
> = {
  redemittel: {
    title: 'صيغ التواصل الجاهزة',
    short: 'تواصل',
    de: 'Redemittel',
    definition:
      'عبارات وظيفية يستعملها المتحدث لبناء الكلام: إبداء رأي، اعتراض، طلب توضيح، اعتذار، إنهاء حديث.',
    boundary:
      'ليست أمثالًا ولا تعابير اصطلاحية؛ قيمتها في وظيفتها الحوارية ودرجة رسميتها.',
  },
  fixed: {
    title: 'العبارات الثابتة',
    short: 'ثابتة',
    de: 'Feste Wendungen',
    definition:
      'صيغ قصيرة متكررة يتفق عليها الاستعمال، مثل التحيات والتهنئات والتعازي وردود المجاملة.',
    boundary:
      'قد تكون شفافة المعنى، لكنها ثابتة الصياغة؛ لا تُحلّل كلمة بكلمة.',
  },
  idiom: {
    title: 'التعابير الاصطلاحية',
    short: 'اصطلاحية',
    de: 'Redewendungen',
    definition:
      'تعبير لا يساوي معناه مجموع معاني كلماته؛ الصورة الحرفية لا تُترجم إلى المعنى المقصود.',
    boundary:
      'إذا كان المعنى واضحًا من الكلمات، فهو تلازم أو عبارة ثابتة، وليس تعبيرًا اصطلاحيًا.',
  },
  collocation: {
    title: 'التراكيب اللفظية المتلازمة',
    short: 'تلازم',
    de: 'Kollokationen',
    definition:
      'كلمات تظهر معًا على نحو معتاد: eine Entscheidung treffen، einen Termin vereinbaren، Sport treiben.',
    boundary:
      'المعنى مركّب وشفاف غالبًا، لكن اختيار الفعل أو الصفة هو ما يجعله ألمانيًا طبيعيًا.',
  },
  word: {
    title: 'المفردات والكلمات المركّبة',
    short: 'مفردة',
    de: 'Wortschatz',
    definition:
      'كلمة مفيدة في الحياة اليومية، مع الجنس والجمع والاستعمال، والكلمات المركّبة التي لا يُفهم معناها من حروفها وحدها.',
    boundary:
      'المفردة تُحفظ مع مقالتها وجمعها وسياقها؛ الترجمة وحدها لا تكفي.',
  },
  term: {
    title: 'المصطلحات المتخصصة',
    short: 'مصطلح',
    de: 'Fachbegriffe',
    definition:
      'مصطلح في العمل أو الجامعة أو الخدمات أو التقنية، يحتاج دقة ومقابلًا عربيًا واضحًا.',
    boundary:
      'لا يُستعمل في كل سياق؛ مجاله ودرجة رسميته جزء من معناه.',
  },
  abbreviation: {
    title: 'الاختصارات',
    short: 'اختصار',
    de: 'Abkürzungen',
    definition:
      'اختصار متكرر في المراسلات واللوحات والخدمات والتطبيقات، مع صيغته الكاملة ونطقه واستعماله.',
    boundary:
      'بعض الاختصارات لا تُقرأ حرفًا حرفًا، وبعضها لا يصلح في الكلام الرسمي الكامل.',
  },
  acronym: {
    title: 'الاختصارات الحرفية',
    short: 'أكرونيم',
    de: 'Akronyme',
    definition:
      'اختصار يُبنى من الحروف الأولى لعبارة كاملة، ويُقرأ حرفًا حرفًا أو كلمة واحدة: ARD، BAföG، LOL، TÜV.',
    boundary:
      'يختلف عن الاختصار الكتابي مثل usw. وعن الرمز مثل €؛ النطق والصيغة الكاملة جزء من معناه، لا مجرد تهجئة أقصر.',
  },
  slang: {
    title: 'لغة الشارع والعامية',
    short: 'عامي',
    de: 'Slang',
    definition:
      'كلمات وعبارات من الكلام غير الرسمي، لها نبرة وانتماء اجتماعي: كلام الشباب، الشارع، الإنترنت، والتعبيرات الفظة أو الجارحة.',
    boundary:
      'ليست خطأً ولا فصحى رديئة؛ صلاحيتها تعتمد على من أمامك ومكان الكلام. قد تكون ودّية بين الأصدقاء وفظة جدًا مع الغرباء.',
  },
  synonym: {
    title: 'المرادفات وفروقها',
    short: 'مرادف',
    de: 'Synonyme',
    definition:
      'كلمات تتقارب في المعنى وتختلف في الشدة أو الرسمية أو التركيب أو الموقف الذي تُستعمل فيه.',
    boundary:
      'لا يوجد مرادف تام في الاستعمال: الفرق قد يكون في المجال، أو النبرة، أو حرف الجر الذي تتطلبه الكلمة.',
  },
  antonym: {
    title: 'الأضداد',
    short: 'ضد',
    de: 'Antonyme',
    definition:
      'زوج من الكلمات يمثل طرفي معنى واحد، مثل heiß/kalt، أو يعكس اتجاه فعل، مثل kommen/gehen.',
    boundary:
      'ليس كل نفي ضدًا: «nicht gut» ليست ضد «gut» بالضرورة، و«teuer» قد يكون ضدها «günstig» لا «billig» في كل سياق.',
  },
  contrast: {
    title: 'الفروق الدقيقة',
    short: 'فرق',
    de: 'Nuancen',
    definition:
      'زوج أو مجموعة كلمات تبدو مترادفة، لكن الاستعمال أو النبرة أو القوة تفرّق بينها.',
    boundary:
      'الفرق قد يكون في الرسمية أو الشدة أو النتيجة، لا في المعنى المعجمي وحده.',
  },
  error: {
    title: 'أخطاء شائعة',
    short: 'خطأ',
    de: 'Typische Fehler',
    definition:
      'صياغة تبدو صحيحة للمتعلم لكنها غير طبيعية أو غير صحيحة في الألمانية الحية.',
    boundary:
      'الهدف توضيحي: نعرض الخطأ ثم الصواب وسبب الخطأ، لا نقدّم الخطأ على أنه استعمال صحيح.',
  },
}

export const DOMAIN_ORDER: EncyclopediaDomain[] = [
  'everyday',
  'social',
  'greetings',
  'agreement',
  'opinion',
  'questions',
  'apology',
  'reactions',
  'feelings',
  'conflict',
  'work',
  'study',
  'shopping',
  'services',
  'authorities',
  'housing',
  'home',
  'food',
  'transport',
  'travel',
  'city',
  'money',
  'phone',
  'internet',
  'media',
  'leisure',
  'culture',
  'nature',
  'weather',
  'time',
  'clothing',
  'health',
  'language',
]

export const DOMAIN_META: Record<
  EncyclopediaDomain,
  { title: string; short: string; de: string }
> = {
  everyday: { title: 'الحياة اليومية', short: 'اليومي', de: 'Alltag' },
  social: { title: 'العلاقات الاجتماعية', short: 'اجتماعي', de: 'Soziales' },
  greetings: { title: 'التحية والمجاملة', short: 'تحية', de: 'Begrüßung' },
  agreement: { title: 'الاتفاق والرفض', short: 'اتفاق', de: 'Zustimmung' },
  opinion: { title: 'إبداء الرأي', short: 'رأي', de: 'Meinung' },
  questions: { title: 'الاستفسار', short: 'استفسار', de: 'Nachfragen' },
  apology: { title: 'الاعتذار', short: 'اعتذار', de: 'Entschuldigung' },
  reactions: { title: 'ردود الفعل', short: 'تفاعل', de: 'Reaktionen' },
  feelings: { title: 'المشاعر', short: 'مشاعر', de: 'Gefühle' },
  conflict: { title: 'الخلافات', short: 'خلاف', de: 'Konflikte' },
  work: { title: 'العمل والمهنة', short: 'عمل', de: 'Arbeit' },
  study: { title: 'الدراسة والجامعة', short: 'دراسة', de: 'Studium' },
  shopping: { title: 'التسوق', short: 'تسوق', de: 'Einkaufen' },
  services: { title: 'الخدمات', short: 'خدمات', de: 'Dienstleistungen' },
  authorities: { title: 'الدوائر الرسمية', short: 'رسمي', de: 'Behörden' },
  housing: { title: 'السكن والعقود', short: 'سكن', de: 'Wohnen' },
  home: { title: 'المنزل', short: 'منزل', de: 'Zuhause' },
  food: { title: 'الطعام والشراب', short: 'طعام', de: 'Essen' },
  transport: { title: 'المواصلات', short: 'مواصلات', de: 'Verkehr' },
  travel: { title: 'السفر', short: 'سفر', de: 'Reisen' },
  city: { title: 'المدينة', short: 'مدينة', de: 'Stadt' },
  money: { title: 'المال والبنوك', short: 'مال', de: 'Geld' },
  phone: { title: 'الهاتف', short: 'هاتف', de: 'Telefon' },
  internet: { title: 'الإنترنت والتطبيقات', short: 'إنترنت', de: 'Internet' },
  media: { title: 'الإعلام والأخبار', short: 'إعلام', de: 'Medien' },
  leisure: { title: 'الهوايات والترفيه', short: 'ترفيه', de: 'Freizeit' },
  culture: { title: 'الثقافة والمجتمع', short: 'ثقافة', de: 'Kultur' },
  nature: { title: 'الطبيعة والحيوانات', short: 'طبيعة', de: 'Natur' },
  weather: { title: 'الطقس', short: 'طقس', de: 'Wetter' },
  time: { title: 'الوقت والمواعيد', short: 'وقت', de: 'Zeit' },
  clothing: { title: 'الملابس والمظهر', short: 'ملابس', de: 'Kleidung' },
  health: { title: 'الصحة والتواصل مع الخدمات', short: 'صحة', de: 'Gesundheit' },
  language: { title: 'اللغة والتعلّم', short: 'لغة', de: 'Sprache' },
}

export const REGISTER_META: Record<
  EncyclopediaRegister,
  { title: string; short: string; de: string }
> = {
  neutral: { title: 'محايدة', short: 'محايد', de: 'neutral' },
  formal: { title: 'رسمية', short: 'رسمي', de: 'formell' },
  polite: { title: 'مهذّبة', short: 'مهذّب', de: 'höflich' },
  informal: { title: 'غير رسمية', short: 'غير رسمي', de: 'informell' },
  colloquial: { title: 'عامية', short: 'عامي', de: 'umgangssprachlich' },
  youth: { title: 'لغة الشباب', short: 'شبابي', de: 'Jugendsprache' },
  regional: { title: 'إقليمية', short: 'إقليمي', de: 'regional' },
  technical: { title: 'تخصصية', short: 'تخصصي', de: 'fachlich' },
}

export const LEVEL_ORDER: EncyclopediaLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1']

export function entryTypeLabel(type: EncyclopediaType): string {
  return TYPE_META[type].short
}

export function entryTypeTitle(type: EncyclopediaType): string {
  return TYPE_META[type].title
}

export function domainLabel(domain: EncyclopediaDomain): string {
  return DOMAIN_META[domain].short
}

export function registerLabel(register: EncyclopediaRegister): string {
  return REGISTER_META[register].short
}

type CountForms = {
  one: string
  two: string
  few: string
  acc: string
  gen: string
}

/** Arabic counted noun: dual, plural (3–10), singular accusative (11–99), singular genitive (100+). */
function countForm(count: number, forms: CountForms): string {
  if (count === 1) return forms.one
  if (count === 2) return forms.two
  const lastTwo = count % 100
  if (lastTwo >= 3 && lastTwo <= 10) return `${num(count)} ${forms.few}`
  if (lastTwo >= 11 && lastTwo <= 99) return `${num(count)} ${forms.acc}`
  return `${num(count)} ${forms.gen}`
}

export function exampleCountLabel(count: number): string {
  if (count === 0) return 'لا أمثلة'
  return countForm(count, {
    one: 'مثال واحد',
    two: 'مثالان',
    few: 'أمثلة',
    acc: 'مثالًا',
    gen: 'مثال',
  })
}

export function lineCountLabel(count: number): string {
  if (count === 0) return 'لا أسطر'
  return countForm(count, {
    one: 'سطر واحد',
    two: 'سطران',
    few: 'أسطر',
    acc: 'سطرًا',
    gen: 'سطر',
  })
}

export function dialogueLinesLabel(count: number): string {
  if (count === 0) return 'لا أسطر حوار'
  return countForm(count, {
    one: 'سطر واحد من الحوار',
    two: 'سطران من الحوار',
    few: 'أسطر حوار',
    acc: 'سطرًا من الحوار',
    gen: 'سطر من الحوار',
  })
}

export function entryCountLabel(count: number): string {
  if (count === 0) return 'لا مداخل'
  return countForm(count, {
    one: 'مدخل واحد',
    two: 'مدخلان',
    few: 'مداخل',
    acc: 'مدخلًا',
    gen: 'مدخل',
  })
}

export function entryMatchLabel(count: number, query: string): string {
  if (count === 0) return `لا مداخل تطابق «${query}»`
  if (count === 1) return `مدخل واحد يطابق «${query}»`
  if (count === 2) return `مدخلان يطابقان «${query}»`
  const lastTwo = count % 100
  if (lastTwo >= 3 && lastTwo <= 10) return `${num(count)} مداخل تطابق «${query}»`
  if (lastTwo >= 11 && lastTwo <= 99) return `${num(count)} مدخلًا يطابق «${query}»`
  return `${num(count)} مدخل يطابق «${query}»`
}

export function scenarioCountLabel(count: number): string {
  if (count === 0) return 'لا مواقف'
  return countForm(count, {
    one: 'موقف واحد',
    two: 'موقفان',
    few: 'مواقف',
    acc: 'موقفًا',
    gen: 'موقف',
  })
}

export function scenarioMatchLabel(count: number, query: string): string {
  if (count === 0) return `لا مواقف تطابق «${query}»`
  if (count === 1) return `موقف واحد يطابق «${query}»`
  if (count === 2) return `موقفان يطابقان «${query}»`
  const lastTwo = count % 100
  if (lastTwo >= 3 && lastTwo <= 10) return `${num(count)} مواقف تطابق «${query}»`
  if (lastTwo >= 11 && lastTwo <= 99) return `${num(count)} موقفًا يطابق «${query}»`
  return `${num(count)} موقف يطابق «${query}»`
}

export function moreEntriesLabel(count: number): string {
  if (count === 1) return 'مدخلًا واحدًا آخر'
  if (count === 2) return 'مدخلين آخرين'
  const lastTwo = count % 100
  if (lastTwo >= 3 && lastTwo <= 10) return `${num(count)} مداخل أخرى`
  if (lastTwo >= 11 && lastTwo <= 99) return `${num(count)} مدخلًا آخر`
  return `${num(count)} مدخل آخر`
}
