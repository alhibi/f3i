import type {
  Adverb,
  AdverbGroup,
  AdverbWordClass,
} from './adverbTypes'
import { num } from './text'

export const ADVERB_GROUP_ORDER: AdverbGroup[] = [
  'time',
  'place',
  'manner',
  'frequency',
  'degree',
  'cause',
  'connective',
  'sentence',
  'pronominal',
]

export const ADVERB_GROUP_META: Record<
  AdverbGroup,
  { de: string; title: string; short: string; sub: string }
> = {
  time: {
    de: 'Zeit',
    title: 'ظروف الزمان',
    short: 'زمان',
    sub: 'تحدد متى يقع الحدث ومدته وموضعه على خط الزمن. موقعها مرن، لكن ما تبرزه يتغير مع الموقع.',
  },
  place: {
    de: 'Ort',
    title: 'ظروف المكان',
    short: 'مكان',
    sub: 'تحدد موقعًا أو اتجاهًا أو امتدادًا. لا تخلط بينها وبين حروف المكان التي تحكم حالة الاسم.',
  },
  manner: {
    de: 'Art und Weise',
    title: 'ظروف الطريقة',
    short: 'طريقة',
    sub: 'تجيب عن «كيف؟» أو «بأي وسيلة؟»، وتشمل gern، وschnell التي أصلها صفة تعمل ظرفًا بلا تصريف.',
  },
  frequency: {
    de: 'Häufigkeit',
    title: 'ظروف التكرار',
    short: 'تكرار',
    sub: 'تجيب عن «كم مرة؟». بعضها مطلق لا يُقارن (immer, nie)، وبعضها قابل للدرجات (oft, selten).',
  },
  degree: {
    de: 'Grad',
    title: 'ظروف الدرجة',
    short: 'درجة',
    sub: 'تحدد شدة صفة أو ظرف أو فعل. ليست كلها قابلة للمقارنة، وبعضها يحمل نفيًا في داخله مثل kaum.',
  },
  cause: {
    de: 'Grund und Folge',
    title: 'السبب والنتيجة',
    short: 'سبب',
    sub: 'تربط سببًا مذكورًا بنتيجته: deshalb, daher, folglich. هي ظروف ربط، لا أدوات ربط تابعة.',
  },
  connective: {
    de: 'Textverknüpfung',
    title: 'ترابط الجمل',
    short: 'ترابط',
    sub: 'تضيف نتيجة أو تنازلًا أو إضافة أو تقييدًا، وتوجّه علاقة الجملة بما قبلها لا داخلها.',
  },
  sentence: {
    de: 'Satzadverbien',
    title: 'ظروف الجملة',
    short: 'موقف',
    sub: 'تعبّر عن موقف المتكلم من المعلومة: احتمال، أسف، ادعاء، أو تحفّظ. نطاقها الجملة كلها.',
  },
  pronominal: {
    de: 'Pronominaladverbien',
    title: 'الضمائر الظرفية',
    short: 'ضمير ظرفي',
    sub: 'da(r)- وwo(r)- تشير إلى أشياء أو معانٍ أو جمل، لا إلى أشخاص. لكن هذا ميل قوي لا قاعدة مطلقة.',
  },
}

export function wordClassLabel(adverb: Adverb): string {
  if (adverb.group === 'pronominal') return 'ضمير ظرفي'
  if (adverb.group === 'sentence') return 'ظرف جملة'
  if (adverb.wordClass === 'adjective-adverb') return 'صفة في وظيفة ظرفية'
  return 'ظرف'
}

export function wordClassNote(adverb: Adverb): string {
  if (adverb.wordClass === 'adjective-adverb') {
    if (adverb.group === 'sentence') {
      return 'صفة تُستعمل ظرف جملة: تتصرف إذا وصفت اسمًا، وتؤطر المعلومة كلها بلا تصريف.'
    }
    return 'أصلها صفة: تتصرف إذا وصفت اسمًا، وتبقى بلا تصريف إذا عدّلت فعلًا أو صفة.'
  }
  if (adverb.group === 'pronominal') {
    return 'ليست ظرف مكان حرفيًا؛ إنها ضمير يحمل حرف جر ويشير إلى شيء أو معنى.'
  }
  if (adverb.group === 'sentence') {
    return 'لا تعدّل الفعل وحده؛ إنها تؤطر المعلومة كلها بموقف المتكلم منها.'
  }
  return 'ظرف أصلي: لا يتصرف ولا يصلح للوصف الاسمي المباشر.'
}

export function exampleCount(adverb: Adverb): number {
  return adverb.senses.reduce(
    (total, sense) => total + 1 + (sense.compare ? 1 : 0),
    0,
  )
}

export function adverbCountLabel(count: number): string {
  if (count === 1) return 'ظرف واحد'
  if (count === 2) return 'ظرفان'
  if (count <= 10) return `${num(count)} ظروف`
  return `${num(count)} ظرفًا`
}

export function searchSummary(count: number, query: string): string {
  if (count === 1) return `ظرف واحد يطابق «${query}»`
  if (count === 2) return `ظرفان يطابقان «${query}»`
  if (count <= 10) return `${num(count)} ظروف تطابق «${query}»`
  return `${num(count)} ظرفًا يطابق «${query}»`
}

export function senseCountLabel(count: number): string {
  if (count === 1) return 'معنى واحد'
  if (count === 2) return 'معنيان'
  if (count <= 10) return `${num(count)} معانٍ`
  return `${num(count)} معنى`
}

export function exampleCountLabel(count: number): string {
  if (count === 1) return 'مثال واحد'
  if (count === 2) return 'مثالان'
  if (count <= 10) return `${num(count)} أمثلة`
  return `${num(count)} مثالًا`
}

export function structureCountLabel(count: number): string {
  if (count === 1) return 'تركيب واحد'
  if (count === 2) return 'تركيبان'
  if (count <= 10) return `${num(count)} تراكيب`
  return `${num(count)} تركيبًا`
}

export function groupCountLabel(count: number): string {
  if (count === 1) return 'ظرف واحد'
  if (count === 2) return 'ظرفان'
  if (count <= 10) return `${num(count)} ظروف`
  return `${num(count)} ظرفًا`
}

export function tileHint(adverb: Adverb): string | null {
  if (adverb.gradation) return adverb.gradation.superlative
  if (adverb.group === 'pronominal') return 'شيء لا شخص'
  if (adverb.group === 'sentence') return 'موقف من المعلومة'
  if (adverb.wordClass === 'adjective-adverb') return 'صفة تعمل ظرفًا'
  if (adverb.group === 'connective' || adverb.group === 'cause') {
    return 'يربط بما قبلها'
  }
  return null
}

export const ADVERB_WORD_CLASSES: AdverbWordClass[] = [
  'adverb',
  'adjective-adverb',
]
