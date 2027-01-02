/**
 * خمس لغات — the daily basics shelf.
 *
 * Every card starts from one Modern Standard Arabic phrase on the right and
 * fans out to the same idea in German, English, French, Russian and Spanish,
 * each with a pronunciation respelled in Arabic letters. The order of
 * POLYGLOT_LANGUAGES is the order the rows and threads are stacked on screen.
 * The four original fields live in polyglotBasics.ts, the nine everyday fields
 * live in polyglotEveryday.ts, the five youth fields (sport, tech, feelings,
 * money, the future) live in polyglotYouth.ts, and the six wider fields (music,
 * style, content creation, science, the planet, driving) live in polyglotMore.ts.
 */
import type {
  PolyglotCategory,
  PolyglotEntry,
  PolyglotLanguage,
} from '../lib/polyglotTypes'
import { POLYGLOT_BASIC_ENTRIES } from './polyglotBasics'
import { POLYGLOT_EVERYDAY_ENTRIES } from './polyglotEveryday'
import { POLYGLOT_YOUTH_ENTRIES } from './polyglotYouth'
import { POLYGLOT_MORE_ENTRIES } from './polyglotMore'

export const POLYGLOT_LANGUAGES: readonly PolyglotLanguage[] = [
  {
    id: 'de',
    name: 'Deutsch',
    arName: 'الألمانية',
    htmlLang: 'de',
    speechLang: 'de-DE',
  },
  {
    id: 'en',
    name: 'English',
    arName: 'الإنجليزية',
    htmlLang: 'en',
    speechLang: 'en-US',
  },
  {
    id: 'fr',
    name: 'Français',
    arName: 'الفرنسية',
    htmlLang: 'fr',
    speechLang: 'fr-FR',
  },
  {
    id: 'ru',
    name: 'Русский',
    arName: 'الروسية',
    htmlLang: 'ru',
    speechLang: 'ru-RU',
  },
  {
    id: 'es',
    name: 'Español',
    arName: 'الإسبانية',
    htmlLang: 'es',
    speechLang: 'es-ES',
  },
]

export const POLYGLOT_CATEGORIES: readonly PolyglotCategory[] = [
  {
    id: 'greetings',
    name: 'التحيات',
    tagline: 'أول كلمة تفتح بها يومك وبابًا إلى الناس.',
    numeral: '٠١',
  },
  {
    id: 'street',
    name: 'الشارع',
    tagline: 'في الطريق والمترو: كلمات تُخرجك من أي حيّ.',
    numeral: '٠٢',
  },
  {
    id: 'home',
    name: 'المنزل',
    tagline: 'من عتبة الباب إلى المطبخ: لغة البيت اليومية.',
    numeral: '٠٣',
  },
  {
    id: 'friends',
    name: 'الأصدقاء',
    tagline: 'لقاء وضحك وموعد: ما يقوله الأصدقاء فعلًا.',
    numeral: '٠٤',
  },
  {
    id: 'food',
    name: 'الطعام والمقهى',
    tagline: 'من فنجان القهوة إلى الحساب: لغة المائدة والجوع.',
    numeral: '٠٥',
  },
  {
    id: 'shopping',
    name: 'التسوق',
    tagline: 'قِس، اسأل عن السعر، وادفع بثقة.',
    numeral: '٠٦',
  },
  {
    id: 'travel',
    name: 'السفر والتنقل',
    tagline: 'قطار وتذكرة وفندق: من المحطة إلى مقعدك.',
    numeral: '٠٧',
  },
  {
    id: 'time',
    name: 'الوقت والمواعيد',
    tagline: 'ساعة وموعد ويوم: كيف تنظّم وقتك؟',
    numeral: '٠٨',
  },
  {
    id: 'work',
    name: 'العمل والدراسة',
    tagline: 'اجتماع ومحاضرة ومهمة: لغة اليوم الدراسي والمهني.',
    numeral: '٠٩',
  },
  {
    id: 'health',
    name: 'الصحة والطوارئ',
    tagline: 'دواء وطبيب ومساعدة: كلمات تحتاجها في وقت الضيق.',
    numeral: '١٠',
  },
  {
    id: 'phone',
    name: 'الهاتف والإنترنت',
    tagline: 'اتصال ورسالة وبطارية: يومك على الشاشة.',
    numeral: '١١',
  },
  {
    id: 'weather',
    name: 'الطقس',
    tagline: 'شمس ومطر وريح: حديث الصباح عن السماء.',
    numeral: '١٢',
  },
  {
    id: 'leisure',
    name: 'الترفيه',
    tagline: 'ملعب وفيلم وأغنية: وقت الفراغ ومزاج اليوم.',
    numeral: '١٣',
  },
  {
    id: 'sports',
    name: 'الرياضة والملعب',
    tagline: 'تمرين وهدف وتشجيع: لغة المباراة والملعب.',
    numeral: '١٤',
  },
  {
    id: 'tech',
    name: 'التقنية والألعاب',
    tagline: 'لعبة وتطبيق وكلمة مرور: لغة العالم الرقمي.',
    numeral: '١٥',
  },
  {
    id: 'feelings',
    name: 'المشاعر والمزاج',
    tagline: 'فرح وقلق وحماس: كلمات تقول ما تشعر به.',
    numeral: '١٦',
  },
  {
    id: 'money',
    name: 'المال والبنك',
    tagline: 'حساب وتقسيط وادخار: لغة المصروف والخطة.',
    numeral: '١٧',
  },
  {
    id: 'future',
    name: 'المستقبل والطموح',
    tagline: 'حلم وهدف وخطوة: كيف تتحدث عن غدك.',
    numeral: '١٨',
  },
  {
    id: 'music',
    name: 'الموسيقى والحفلات',
    tagline: 'أغنية وقائمة تشغيل وحفلة: صوت يومك.',
    numeral: '١٩',
  },
  {
    id: 'style',
    name: 'الموضة والستايل',
    tagline: 'إطلالة وتنسيق وذوق: جرّب لونك.',
    numeral: '٢٠',
  },
  {
    id: 'creators',
    name: 'صناعة المحتوى',
    tagline: 'صوّر وانشر وتابع: عالم الشاشة الصغير.',
    numeral: '٢١',
  },
  {
    id: 'science',
    name: 'العلوم والفضاء',
    tagline: 'نجوم وتجارب واكتشاف: فضول لا يتوقف.',
    numeral: '٢٢',
  },
  {
    id: 'planet',
    name: 'البيئة والكوكب',
    tagline: 'شجرة وتدوير وهواء أنقى: كوكب يستحق العناية.',
    numeral: '٢٣',
  },
  {
    id: 'drive',
    name: 'السيارات والقيادة',
    tagline: 'مفتاح وطريق ومشوار: أول رخصة وأطول رحلة.',
    numeral: '٢٤',
  },
]

export const POLYGLOT_ENTRIES: readonly PolyglotEntry[] = [
  ...POLYGLOT_BASIC_ENTRIES,
  ...POLYGLOT_EVERYDAY_ENTRIES,
  ...POLYGLOT_YOUTH_ENTRIES,
  ...POLYGLOT_MORE_ENTRIES,
]
