import type {
  Conjunction,
  ConjunctionKind,
  ConjunctionRelation,
} from './conjunctionTypes'
import { num } from './text'

export const CONJUNCTION_KIND_ORDER: ConjunctionKind[] = [
  'coordinating',
  'subordinating',
  'double',
  'adverbial',
]

export const CONJUNCTION_KIND_META: Record<
  ConjunctionKind,
  {
    de: string
    ar: string
    title: string
    short: string
    sub: string
    rule: string
    order: string
  }
> = {
  coordinating: {
    de: 'Nebenordnende Konjunktionen',
    ar: 'أدوات الربط العاطفة',
    title: 'أدوات الربط العاطفة',
    short: 'عاطفة',
    sub: 'تربط وحدتين متكافئتين: كلمة بكلمة، أو جملة رئيسية بجملة رئيسية. لا تُخضع إحداهما للأخرى.',
    rule: 'Position 0 · الفعل ثانٍ · الفاصلة بحسب الأداة',
    order: 'الفعل ثانٍ',
  },
  subordinating: {
    de: 'Unterordnende Konjunktionen',
    ar: 'أدوات الربط التابعة',
    title: 'أدوات الربط التابعة',
    short: 'تابعة',
    sub: 'تفتح جملة تابعة لا تقف وحدها، وتُرسل الفعل المصرّف إلى نهاية الجملة.',
    rule: 'فعل في النهاية · جملة تابعة · فاصلة',
    order: 'الفعل في النهاية',
  },
  double: {
    de: 'Doppelkonjunktionen',
    ar: 'التراكيب المزدوجة',
    title: 'التراكيب المزدوجة',
    short: 'مزدوجة',
    sub: 'نصفان متلازمان يوزّعان العلاقة على وحدتين. بعضها عاطف، وبعضها يخلط الترتيب كما في je … desto.',
    rule: 'نصفان · الترتيب والفاصلة بحسب الزوج',
    order: 'نصفان متلازمان',
  },
  adverbial: {
    de: 'Konjunktionaladverbien',
    ar: 'ظروف الربط',
    title: 'ظروف الربط',
    short: 'ظرفية',
    sub: 'ليست أدوات ربط بالمعنى الضيق: تشغل Vorfeld فيأتي الفعل ثانيًا، أو تبقى في الوسط بعد الفعل.',
    rule: 'Vorfeld · الفعل ثانٍ · فاصلة',
    order: 'الفعل ثانٍ بعد الظرف',
  },
}

export const CONJUNCTION_RELATIONS: ConjunctionRelation[] = [
  'additive',
  'alternative',
  'adversative',
  'causal',
  'concessive',
  'temporal',
  'local',
  'conditional',
  'final',
  'consecutive',
  'modal',
  'complement',
  'comparative',
]

export const CONJUNCTION_RELATION_META: Record<
  ConjunctionRelation,
  { de: string; ar: string }
> = {
  additive: { de: 'Zusatz', ar: 'إضافة' },
  alternative: { de: 'Alternative', ar: 'تخيير' },
  adversative: { de: 'Gegensatz', ar: 'استدراك' },
  causal: { de: 'Grund', ar: 'سبب' },
  concessive: { de: 'Einräumung', ar: 'تنازل' },
  temporal: { de: 'Zeit', ar: 'زمن' },
  local: { de: 'Ort', ar: 'مكان' },
  conditional: { de: 'Bedingung', ar: 'شرط' },
  final: { de: 'Ziel', ar: 'غرض' },
  consecutive: { de: 'Folge', ar: 'نتيجة' },
  modal: { de: 'Art und Weise', ar: 'أسلوب' },
  complement: { de: 'Ergänzung', ar: 'متمم' },
  comparative: { de: 'Vergleich', ar: 'مقارنة' },
}

export function exampleCount(conjunction: Conjunction): number {
  return (
    conjunction.examples.length +
    conjunction.contrasts.filter((item) => item.example).length
  )
}

export function conjunctionCountLabel(count: number): string {
  if (count === 1) return 'أداة واحدة'
  if (count === 2) return 'أداتان'
  if (count <= 10) return `${num(count)} أدوات`
  return `${num(count)} أداة`
}

export function kindCountLabel(count: number): string {
  if (count === 1) return 'واحدة'
  if (count === 2) return 'اثنتان'
  if (count <= 10) return `${num(count)}`
  return `${num(count)}`
}

export function searchSummary(count: number, query: string): string {
  if (count === 1) return `أداة واحدة تطابق «${query}»`
  if (count === 2) return `أداتان تطابقان «${query}»`
  if (count <= 10) return `${num(count)} أدوات تطابق «${query}»`
  return `${num(count)} أداة تطابق «${query}»`
}

export function exampleCountLabel(count: number): string {
  if (count === 1) return 'مثال واحد'
  if (count === 2) return 'مثالان'
  if (count <= 10) return `${num(count)} أمثلة`
  return `${num(count)} مثالًا`
}

export function contrastCountLabel(count: number): string {
  if (count === 1) return 'فرق واحد'
  if (count === 2) return 'فرقان'
  if (count <= 10) return `${num(count)} فروق`
  return `${num(count)} فرقًا`
}

export function goldenRule(conjunction: Conjunction): string {
  switch (conjunction.kind) {
    case 'coordinating':
      return 'الأداة العاطفة مثل und أو aber تربط وحدات متكافئة ولا تشغل موقعًا في الجملة التالية؛ يبقى الفعل المصرّف ثانيًا في الجملة الرئيسية. حذف الأداة وحده لا يميزها عن ظرف الربط.'
    case 'subordinating':
      return 'تبدأ الأداة التابعة جملة يكون فعلها المصرّف غالبًا في النهاية. إذا تقدمت الجملة التابعة وشغلت الموضع الأول، يأتي فعل الرئيسية بعد الفاصلة؛ ولا تقبل كل الجمل التابعة التقديم.'
    case 'double':
      return 'الاختبار: هل يعمل النصفان معًا فقط؟ إن نعم، فأنت أمام تركيب مزدوج. لا تُسقط النصف الثاني، ولا تغيّر ترتيب كل شق بحسب الزوج.'
    case 'adverbial':
      return 'ظرف الربط مثل deshalb يمكن أن يشغل الموضع الأول أو يقع داخل الجملة. إذا تقدّم إلى الموضع الأول تبعه الفعل المصرّف؛ بخلاف weil وobwohl اللتين تبدآن جملة تابعة.'
  }
}
