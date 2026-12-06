import type { Verb } from './types'

/**
 * Arabic meaning layer for every German form.
 *
 * The German tense map is a grammatical grid; Arabic does not divide time in
 * the same way. Each German tense is therefore rendered with the natural
 * Arabic construction that carries its meaning, not with a word-for-word
 * gloss. Person and gender are part of the Arabic verb itself, so the forms
 * below are built from the Arabic past/present stems rather than pasted after
 * the pronoun.
 */

type ArKind = 'sound' | 'hollow' | 'defective' | 'hamza' | 'fixed'

export type ArSpec = {
  /** 3rd person masculine past, e.g. قال. */
  past: string
  /** 3rd person masculine present, e.g. يقول. The prefix is removed to build the stem. */
  pres: string
  kind?: ArKind
  /** Final weak letter for defective verbs. */
  weak?: 'ى' | 'ا' | 'ي'
  /** Fixed past forms: [1s, 2sm, 2sf, 3sm, 3sf, 1p, 2p, 3p]. */
  fixedPast?: [string, string, string, string, string, string, string, string]
  /** Words that follow the verb, e.g. " طلبًا" or " إلى". */
  tail?: string
  /** Special semantic pattern (modals, possession, “to concern”, etc.). */
  special?: SpecialKey
  /** Imperative: 2sm, 2sf, 2p. */
  imp?: [string, string, string]
}

type SpecialKey =
  | 'sein'
  | 'haben'
  | 'müssen'
  | 'dürfen'
  | 'sollen'
  | 'können'
  | 'wollen'
  | 'mögen'
  | 'wissen'
  | 'betreffen'

/**
 * Every verb has an Arabic meaning spec. The keys are the German infinitives.
 * The present base is the 3rd masculine present; for Form IV verbs the damma
 * is kept (يُظهر) because it changes the meaning, while the final short vowels
 * of the person endings are the only other diacritics shown.
 */
export const ARABIC: Record<string, ArSpec> = {
  sein: { past: 'كان', pres: 'يكون', kind: 'hollow', special: 'sein', imp: ['كن', 'كوني', 'كونوا'] },
  haben: { past: 'ملك', pres: 'يملك', kind: 'sound', special: 'haben', imp: ['امتلك', 'امتلكي', 'امتلكوا'] },
  werden: { past: 'أصبح', pres: 'يُصبح', kind: 'sound', imp: ['أصبح', 'أصبحي', 'أصبحوا'] },
  können: { past: 'استطاع', pres: 'يستطيع', kind: 'hollow', special: 'können', imp: ['استطع', 'استطيعي', 'استطيعوا'] },
  müssen: { past: 'وجب', pres: 'يجب', kind: 'sound', special: 'müssen', imp: ['يجب', 'يجب', 'يجب'] },
  sagen: { past: 'قال', pres: 'يقول', kind: 'hollow', imp: ['قل', 'قولي', 'قولوا'] },
  machen: { past: 'فعل', pres: 'يفعل', kind: 'sound', imp: ['افعل', 'افعلي', 'افعلوا'] },
  geben: { past: 'أعطى', pres: 'يعطي', kind: 'defective', weak: 'ى', imp: ['أعطِ', 'أعطي', 'أعطوا'] },
  kommen: {
    past: 'جاء',
    pres: 'يأتي',
    kind: 'fixed',
    fixedPast: ['جئتُ', 'جئتَ', 'جئتِ', 'جاء', 'جاءت', 'جئنا', 'جئتم', 'جاءوا'],
    imp: ['تعال', 'تعالي', 'تعالوا'],
  },
  sollen: { past: 'انبغى', pres: 'ينبغي', kind: 'defective', weak: 'ى', special: 'sollen', imp: ['ينبغي', 'ينبغي', 'ينبغي'] },
  wollen: { past: 'أراد', pres: 'يريد', kind: 'hollow', special: 'wollen', imp: ['أرد', 'أريدي', 'أريدوا'] },
  gehen: { past: 'ذهب', pres: 'يذهب', kind: 'sound', imp: ['اذهب', 'اذهبي', 'اذهبوا'] },
  wissen: { past: 'عرف', pres: 'يعرف', kind: 'sound', special: 'wissen', imp: ['اعرف', 'اعرفي', 'اعرفوا'] },
  sehen: { past: 'رأى', pres: 'يرى', kind: 'defective', weak: 'ى', imp: ['انظر', 'انظري', 'انظروا'] },
  lassen: { past: 'ترك', pres: 'يترك', kind: 'sound', imp: ['اترك', 'اتركي', 'اتركوا'] },
  stehen: { past: 'وقف', pres: 'يقف', kind: 'sound', imp: ['قف', 'قفي', 'قفوا'] },
  finden: { past: 'وجد', pres: 'يجد', kind: 'sound', imp: ['جد', 'جدي', 'جدوا'] },
  bleiben: { past: 'بقي', pres: 'يبقى', kind: 'defective', weak: 'ي', imp: ['ابقَ', 'ابقي', 'ابقوا'] },
  liegen: { past: 'وقع', pres: 'يقع', kind: 'sound', imp: ['قع', 'قعي', 'قعوا'] },
  heißen: { past: 'سُمّي', pres: 'يُسمّى', kind: 'defective', weak: 'ي', imp: ['سُمَّ', 'سُمّي', 'سُمّوا'] },
  denken: { past: 'فكّر', pres: 'يفكّر', kind: 'sound', imp: ['فكّر', 'فكّري', 'فكّروا'] },
  nehmen: { past: 'أخذ', pres: 'يأخذ', kind: 'hamza', imp: ['خذ', 'خذي', 'خذوا'] },
  tun: { past: 'فعل', pres: 'يفعل', kind: 'sound', imp: ['افعل', 'افعلي', 'افعلوا'] },
  dürfen: { past: 'سمح', pres: 'يُسمح', kind: 'sound', special: 'dürfen', imp: ['يُسمح', 'يُسمح', 'يُسمح'] },
  glauben: { past: 'اعتقد', pres: 'يعتقد', kind: 'sound', imp: ['اعتقد', 'اعتقدي', 'اعتقدوا'] },
  halten: { past: 'مسك', pres: 'يمسك', kind: 'sound', imp: ['امسك', 'امسكي', 'امسكوا'] },
  nennen: { past: 'سمّى', pres: 'يسمّي', kind: 'defective', weak: 'ى', imp: ['سمِّ', 'سمّي', 'سمّوا'] },
  mögen: { past: 'أحبّ', pres: 'يحبّ', kind: 'sound', special: 'mögen', imp: ['أحبب', 'أحبّي', 'أحبّوا'] },
  zeigen: { past: 'أظهر', pres: 'يُظهر', kind: 'sound', imp: ['أظهر', 'أظهري', 'أظهروا'] },
  führen: { past: 'قاد', pres: 'يقود', kind: 'hollow', imp: ['قد', 'قودي', 'قودوا'] },
  sprechen: { past: 'تحدّث', pres: 'يتحدّث', kind: 'sound', imp: ['تحدّث', 'تحدّثي', 'تحدّثوا'] },
  bringen: { past: 'جلب', pres: 'يجلب', kind: 'sound', imp: ['اجلب', 'اجلبي', 'اجلبوا'] },
  leben: { past: 'عاش', pres: 'يعيش', kind: 'hollow', imp: ['عش', 'عيشي', 'عيشوا'] },
  fahren: { past: 'سافر', pres: 'يسافر', kind: 'sound', imp: ['سافر', 'سافري', 'سافروا'] },
  meinen: { past: 'اعتقد', pres: 'يعتقد', kind: 'sound', imp: ['اعتقد', 'اعتقدي', 'اعتقدوا'] },
  fragen: { past: 'سأل', pres: 'يسأل', kind: 'hamza', imp: ['اسأل', 'اسألي', 'اسألوا'] },
  kennen: { past: 'عرف', pres: 'يعرف', kind: 'sound', imp: ['اعرف', 'اعرفي', 'اعرفوا'] },
  gelten: { past: 'سرى', pres: 'يسري', kind: 'defective', weak: 'ى', imp: ['اسرِ', 'اسري', 'اسروا'] },
  stellen: { past: 'وضع', pres: 'يضع', kind: 'sound', imp: ['ضع', 'ضعي', 'ضعوا'] },
  spielen: { past: 'لعب', pres: 'يلعب', kind: 'sound', imp: ['العب', 'العب', 'العبوا'] },
  arbeiten: { past: 'عمل', pres: 'يعمل', kind: 'sound', imp: ['اعمل', 'اعملي', 'اعملوا'] },
  brauchen: { past: 'احتاج', pres: 'يحتاج', kind: 'hollow', imp: ['احتج', 'احتجّي', 'احتجّوا'] },
  folgen: { past: 'تبع', pres: 'يتبع', kind: 'sound', imp: ['اتبع', 'اتبعي', 'اتبعوا'] },
  lernen: { past: 'تعلّم', pres: 'يتعلّم', kind: 'sound', imp: ['تعلّم', 'تعلّمي', 'تعلّموا'] },
  bestehen: { past: 'نجح', pres: 'ينجح', kind: 'sound', imp: ['انجح', 'انجحي', 'انجحوا'] },
  verstehen: { past: 'فهم', pres: 'يفهم', kind: 'sound', imp: ['افهم', 'افهمي', 'افهموا'] },
  setzen: { past: 'أجلس', pres: 'يُجلس', kind: 'sound', imp: ['أجلس', 'أجلسي', 'أجلسوا'] },
  bekommen: { past: 'حصل', pres: 'يحصل', kind: 'sound', tail: ' على', imp: ['احصل', 'احصلي', 'احصلوا'] },
  beginnen: { past: 'بدأ', pres: 'يبدأ', kind: 'hamza', imp: ['ابدأ', 'ابدئي', 'ابدؤوا'] },
  erzählen: { past: 'حكى', pres: 'يحكي', kind: 'defective', weak: 'ى', imp: ['احكِ', 'احكي', 'احكوا'] },
  versuchen: { past: 'حاول', pres: 'يحاول', kind: 'sound', imp: ['حاول', 'حاولي', 'حاولوا'] },
  schreiben: { past: 'كتب', pres: 'يكتب', kind: 'sound', imp: ['اكتب', 'اكتبي', 'اكتبوا'] },
  laufen: { past: 'جرى', pres: 'يجري', kind: 'defective', weak: 'ى', imp: ['اجرِ', 'اجري', 'اجروا'] },
  erklären: { past: 'شرح', pres: 'يشرح', kind: 'sound', imp: ['اشرح', 'اشرحي', 'اشرحوا'] },
  entsprechen: { past: 'طابق', pres: 'يطابق', kind: 'sound', imp: ['طابق', 'طابقي', 'طابقوا'] },
  sitzen: { past: 'جلس', pres: 'يجلس', kind: 'sound', imp: ['اجلس', 'اجلسي', 'اجلسوا'] },
  ziehen: { past: 'سحب', pres: 'يسحب', kind: 'sound', imp: ['اسحب', 'اسحبي', 'اسحبوا'] },
  scheinen: { past: 'بدا', pres: 'يبدو', kind: 'defective', weak: 'ا', imp: ['ابدُ', 'ابدي', 'ابدوا'] },
  fallen: { past: 'سقط', pres: 'يسقط', kind: 'sound', imp: ['اسقط', 'اسقطي', 'اسقطوا'] },
  gehören: { past: 'انتمى', pres: 'ينتمي', kind: 'defective', weak: 'ى', imp: ['انتمِ', 'انتمي', 'انتموا'] },
  entstehen: { past: 'نشأ', pres: 'ينشأ', kind: 'hamza', imp: ['انشأ', 'انشئي', 'انشؤوا'] },
  erhalten: { past: 'تلقّى', pres: 'يتلقّى', kind: 'defective', weak: 'ى', imp: ['تلقَّ', 'تلقّي', 'تلقّوا'] },
  treffen: { past: 'التقى', pres: 'يلتقي', kind: 'defective', weak: 'ى', imp: ['التقِ', 'التقي', 'التقوا'] },
  suchen: { past: 'بحث', pres: 'يبحث', kind: 'sound', tail: ' عن', imp: ['ابحث', 'ابحثي', 'ابحثوا'] },
  legen: { past: 'وضع', pres: 'يضع', kind: 'sound', imp: ['ضع', 'ضعي', 'ضعوا'] },
  vorstellen: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  handeln: { past: 'تصرّف', pres: 'يتصرّف', kind: 'sound', imp: ['تصرّف', 'تصرّفي', 'تصرّفوا'] },
  erreichen: { past: 'وصل', pres: 'يصل', kind: 'sound', tail: ' إلى', imp: ['صل', 'صلي', 'صلوا'] },
  tragen: { past: 'حمل', pres: 'يحمل', kind: 'sound', imp: ['احمل', 'احملي', 'احملوا'] },
  schaffen: { past: 'أنجز', pres: 'يُنجز', kind: 'sound', imp: ['أنجز', 'أنجزي', 'أنجزوا'] },
  lesen: { past: 'قرأ', pres: 'يقرأ', kind: 'hamza', imp: ['اقرأ', 'اقرئي', 'اقرؤوا'] },
  verlieren: { past: 'فقد', pres: 'يفقد', kind: 'sound', imp: ['افقد', 'افقدي', 'افقدوا'] },
  darstellen: { past: 'مثّل', pres: 'يمثّل', kind: 'sound', imp: ['مثّل', 'مثّلي', 'مثّلوا'] },
  erkennen: { past: 'تعرّف', pres: 'يتعرّف', kind: 'sound', tail: ' على', imp: ['تعرّف', 'تعرّفي', 'تعرّفوا'] },
  entwickeln: { past: 'طوّر', pres: 'يطوّر', kind: 'sound', imp: ['طوّر', 'طوّري', 'طوّروا'] },
  reden: { past: 'تحدّث', pres: 'يتحدّث', kind: 'sound', imp: ['تحدّث', 'تحدّثي', 'تحدّثوا'] },
  aussehen: { past: 'بدا', pres: 'يبدو', kind: 'defective', weak: 'ا', imp: ['ابدُ', 'ابدي', 'ابدوا'] },
  erscheinen: { past: 'ظهر', pres: 'يظهر', kind: 'sound', imp: ['اظهر', 'اظهري', 'اظهروا'] },
  bilden: { past: 'شكّل', pres: 'يشكّل', kind: 'sound', imp: ['شكّل', 'شكّلي', 'شكّلوا'] },
  anfangen: { past: 'بدأ', pres: 'يبدأ', kind: 'hamza', imp: ['ابدأ', 'ابدئي', 'ابدؤوا'] },
  erwarten: { past: 'توقّع', pres: 'يتوقّع', kind: 'sound', imp: ['توقّع', 'توقّعي', 'توقّعوا'] },
  wohnen: { past: 'سكن', pres: 'يسكن', kind: 'sound', imp: ['اسكن', 'اسكني', 'اسكنوا'] },
  betreffen: { past: 'خصّ', pres: 'يخصّ', kind: 'sound', special: 'betreffen', imp: ['تعلّق', 'تعلّقي', 'تعلّقوا'] },
  warten: { past: 'انتظر', pres: 'ينتظر', kind: 'sound', imp: ['انتظر', 'انتظري', 'انتظروا'] },
  vergehen: { past: 'مضى', pres: 'يمضي', kind: 'defective', weak: 'ى', imp: ['امضِ', 'امضي', 'امضوا'] },
  helfen: { past: 'ساعد', pres: 'يساعد', kind: 'sound', imp: ['ساعد', 'ساعدي', 'ساعدوا'] },
  gewinnen: { past: 'فاز', pres: 'يفوز', kind: 'hollow', imp: ['فز', 'فوزي', 'فوزوا'] },
  schließen: { past: 'أغلق', pres: 'يُغلق', kind: 'sound', imp: ['أغلق', 'أغلقي', 'أغلقوا'] },
  fühlen: { past: 'شعر', pres: 'يشعر', kind: 'sound', imp: ['اشعر', 'اشعري', 'اشعروا'] },
  bieten: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  interessieren: {
    past: 'اهتمّ',
    pres: 'يهتمّ',
    kind: 'fixed',
    fixedPast: ['اهتممتُ', 'اهتممتَ', 'اهتممتِ', 'اهتمّ', 'اهتمّت', 'اهتممنا', 'اهتممتم', 'اهتمّوا'],
    imp: ['اهتم', 'اهتمّي', 'اهتمّوا'],
  },
  erinnern: { past: 'تذكّر', pres: 'يتذكّر', kind: 'sound', imp: ['تذكّر', 'تذكّري', 'تذكّروا'] },
  ergeben: { past: 'أسفر', pres: 'يُسفر', kind: 'sound', tail: ' عن', imp: ['أسفر', 'أسفري', 'أسفروا'] },
  anbieten: { past: 'عرض', pres: 'يعرض', kind: 'sound', imp: ['اعرض', 'اعرضي', 'اعرضوا'] },
  studieren: { past: 'درس', pres: 'يدرس', kind: 'sound', imp: ['ادرس', 'ادرسي', 'ادرسوا'] },
  verbinden: { past: 'ربط', pres: 'يربط', kind: 'sound', imp: ['اربط', 'اربطي', 'اربطوا'] },
  ansehen: { past: 'نظر', pres: 'ينظر', kind: 'sound', tail: ' إلى', imp: ['انظر', 'انظري', 'انظروا'] },
  fehlen: { past: 'غاب', pres: 'يغيب', kind: 'hollow', imp: ['غب', 'غيبي', 'غيبوا'] },
  bedeuten: { past: 'عنى', pres: 'يعني', kind: 'defective', weak: 'ى', imp: ['اعنِ', 'اعني', 'اعنوا'] },
  vergleichen: { past: 'قارن', pres: 'يقارن', kind: 'sound', imp: ['قارن', 'قارني', 'قارنوا'] },
  beantragen: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', tail: ' طلبًا', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  anmelden: { past: 'سجّل', pres: 'يسجّل', kind: 'sound', imp: ['سجّل', 'سجّلي', 'سجّلوا'] },
  kündigen: { past: 'فسخ', pres: 'يفسخ', kind: 'sound', imp: ['افسخ', 'افسخي', 'افسخوا'] },
  vereinbaren: { past: 'حدّد', pres: 'يحدّد', kind: 'sound', tail: ' موعدًا', imp: ['حدّد', 'حدّدي', 'حدّدوا'] },
  unterschreiben: { past: 'وقّع', pres: 'يوقّع', kind: 'sound', imp: ['وقّع', 'وقّعي', 'وقّعوا'] },
  ausfüllen: { past: 'ملأ', pres: 'يملأ', kind: 'hamza', imp: ['املأ', 'املئي', 'املؤوا'] },
  einreichen: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', tail: ' مستندات', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  verlängern: { past: 'مدّد', pres: 'يمدّد', kind: 'sound', imp: ['مدّد', 'مدّدي', 'مدّدوا'] },
  bestätigen: { past: 'أكّد', pres: 'يؤكّد', kind: 'sound', imp: ['أكّد', 'أكّدي', 'أكّدوا'] },
  empfehlen: { past: 'أوصى', pres: 'يوصي', kind: 'defective', weak: 'ى', imp: ['أوصِ', 'أوصي', 'أوصوا'] },
  entscheiden: { past: 'قرّر', pres: 'يقرّر', kind: 'sound', imp: ['قرّر', 'قرّري', 'قرّروا'] },
  umziehen: { past: 'انتقل', pres: 'ينتقل', kind: 'sound', tail: ' للسكن', imp: ['انتقل', 'انتقلي', 'انتقلوا'] },
  vergessen: { past: 'نسي', pres: 'ينسى', kind: 'defective', weak: 'ي', imp: ['انسَ', 'انسي', 'انسوا'] },
  wiederholen: { past: 'كرّر', pres: 'يكرّر', kind: 'sound', imp: ['كرّر', 'كرّري', 'كرّروا'] },
  übersetzen: { past: 'ترجم', pres: 'يترجم', kind: 'sound', imp: ['ترجم', 'ترجمي', 'ترجموا'] },
  kaufen: { past: 'اشترى', pres: 'يشتري', kind: 'defective', weak: 'ى', imp: ['اشترِ', 'اشتري', 'اشتروا'] },
  verkaufen: { past: 'باع', pres: 'يبيع', kind: 'hollow', imp: ['بع', 'بيعي', 'بيعوا'] },
  bezahlen: { past: 'دفع', pres: 'يدفع', kind: 'sound', imp: ['ادفع', 'ادفعي', 'ادفعوا'] },
  frühstücken: { past: 'تناول', pres: 'يتناول', kind: 'sound', tail: ' الفطور', imp: ['تناول', 'تناولي', 'تناولوا'] },
  essen: { past: 'أكل', pres: 'يأكل', kind: 'sound', imp: ['كُل', 'كلي', 'كلوا'] },
  trinken: { past: 'شرب', pres: 'يشرب', kind: 'sound', imp: ['اشرب', 'اشربي', 'اشربوا'] },
  kochen: { past: 'طبخ', pres: 'يطبخ', kind: 'sound', imp: ['اطبخ', 'اطبخي', 'اطبخوا'] },
  schwimmen: { past: 'سبح', pres: 'يسبح', kind: 'sound', imp: ['اسبح', 'اسبحي', 'اسبحوا'] },
  singen: { past: 'غنّى', pres: 'يغنّي', kind: 'defective', weak: 'ى', imp: ['غنِّ', 'غنّي', 'غنّوا'] },
  tanzen: { past: 'رقص', pres: 'يرقص', kind: 'sound', imp: ['ارقص', 'ارقصي', 'ارقصوا'] },
  lachen: { past: 'ضحك', pres: 'يضحك', kind: 'sound', imp: ['اضحك', 'اضحكي', 'اضحكوا'] },
  schlafen: { past: 'نام', pres: 'ينام', kind: 'hollow', imp: ['نم', 'نامي', 'ناموا'] },
  aufstehen: { past: 'استيقظ', pres: 'يستيقظ', kind: 'sound', imp: ['استيقظ', 'استيقظي', 'استيقظوا'] },
  einschlafen: { past: 'غفا', pres: 'يغفو', kind: 'defective', weak: 'ا', imp: ['اغفُ', 'اغفي', 'اغفوا'] },
  anziehen: { past: 'ارتدى', pres: 'يرتدي', kind: 'defective', weak: 'ى', imp: ['ارتدِ', 'ارتدي', 'ارتدوا'] },
  ausziehen: { past: 'خلع', pres: 'يخلع', kind: 'sound', imp: ['اخلع', 'اخلعي', 'اخلعوا'] },
  putzen: { past: 'نظّف', pres: 'ينظّف', kind: 'sound', imp: ['نظّف', 'نظّفي', 'نظّفوا'] },
  waschen: { past: 'غسل', pres: 'يغسل', kind: 'sound', imp: ['اغسل', 'اغسلي', 'اغسلوا'] },
  reparieren: { past: 'أصلح', pres: 'يُصلح', kind: 'sound', imp: ['أصلح', 'أصلحي', 'أصلحوا'] },
  bauen: { past: 'بنى', pres: 'يبني', kind: 'defective', weak: 'ى', imp: ['ابنِ', 'ابني', 'ابنوا'] },
  schneiden: { past: 'قطع', pres: 'يقطع', kind: 'sound', imp: ['اقطع', 'اقطعي', 'اقطعوا'] },
  öffnen: { past: 'فتح', pres: 'يفتح', kind: 'sound', imp: ['افتح', 'افتحي', 'افتحوا'] },
  schicken: { past: 'أرسل', pres: 'يُرسل', kind: 'sound', imp: ['أرسل', 'أرسلي', 'أرسلوا'] },
  holen: { past: 'أحضر', pres: 'يُحضر', kind: 'sound', imp: ['أحضر', 'أحضري', 'أحضروا'] },
  abholen: { past: 'استلم', pres: 'يستلم', kind: 'sound', imp: ['استلم', 'استلمي', 'استلموا'] },
  besuchen: { past: 'زار', pres: 'يزور', kind: 'hollow', imp: ['زر', 'زوري', 'زوروا'] },
  einladen: { past: 'دعا', pres: 'يدعو', kind: 'defective', weak: 'ا', imp: ['ادعُ', 'ادعي', 'ادعوا'] },
  zumachen: { past: 'أغلق', pres: 'يُغلق', kind: 'sound', imp: ['أغلق', 'أغلقي', 'أغلقوا'] },
  einkaufen: { past: 'تسوّق', pres: 'يتسوّق', kind: 'sound', imp: ['تسوّق', 'تسوّقي', 'تسوّقوا'] },
  bestellen: { past: 'طلب', pres: 'يطلب', kind: 'sound', imp: ['اطلب', 'اطلبي', 'اطلبوا'] },
  liefern: { past: 'وصّل', pres: 'يوصّل', kind: 'sound', imp: ['وصّل', 'وصّلي', 'وصّلوا'] },
  probieren: { past: 'جرّب', pres: 'يجرّب', kind: 'sound', imp: ['جرّب', 'جرّبي', 'جرّبوا'] },
  reservieren: { past: 'حجز', pres: 'يحجز', kind: 'sound', imp: ['احجز', 'احجزي', 'احجزوا'] },
  fliegen: { past: 'طار', pres: 'يطير', kind: 'hollow', imp: ['طر', 'طيري', 'طيروا'] },
  reisen: { past: 'سافر', pres: 'يسافر', kind: 'sound', imp: ['سافر', 'سافري', 'سافروا'] },
  spazieren: { past: 'تمشّى', pres: 'يتمشّى', kind: 'defective', weak: 'ى', imp: ['تمشَّ', 'تمشّي', 'تمشّوا'] },
  rennen: { past: 'ركض', pres: 'يركض', kind: 'sound', imp: ['اركض', 'اركضي', 'اركضوا'] },
  einsteigen: { past: 'صعد', pres: 'يصعد', kind: 'sound', imp: ['اصعد', 'اصعدي', 'اصعدوا'] },
  aussteigen: { past: 'نزل', pres: 'ينزل', kind: 'sound', imp: ['انزل', 'انزلي', 'انزلوا'] },
  umsteigen: { past: 'غيّر', pres: 'يغيّر', kind: 'sound', imp: ['غيّر', 'غيّري', 'غيّروا'] },
  ankommen: { past: 'وصل', pres: 'يصل', kind: 'sound', imp: ['صل', 'صلي', 'صلوا'] },
  abfahren: { past: 'غادر', pres: 'يغادر', kind: 'sound', imp: ['غادر', 'غادري', 'غادروا'] },
  zurückkommen: { past: 'عاد', pres: 'يعود', kind: 'hollow', imp: ['عد', 'عودي', 'عودوا'] },
  parken: { past: 'أوقف', pres: 'يُوقف', kind: 'sound', imp: ['أوقف', 'أوقفي', 'أوقفوا'] },
  verdienen: { past: 'كسب', pres: 'يكسب', kind: 'sound', imp: ['اكسب', 'اكسبي', 'اكسبوا'] },
  sparen: { past: 'وفّر', pres: 'يوفّر', kind: 'sound', imp: ['وفّر', 'وفّري', 'وفّروا'] },
  ausgeben: { past: 'أنفق', pres: 'يُنفق', kind: 'sound', imp: ['أنفق', 'أنفقي', 'أنفقوا'] },
  bewerben: { past: 'تقدّم', pres: 'يتقدّم', kind: 'sound', imp: ['تقدّم', 'تقدّمي', 'تقدّموا'] },
  einstellen: { past: 'وظّف', pres: 'يوظّف', kind: 'sound', imp: ['وظّف', 'وظّفي', 'وظّفوا'] },
  entlassen: { past: 'فصل', pres: 'يفصل', kind: 'sound', imp: ['افصل', 'افصلي', 'افصلوا'] },
  leiten: { past: 'أدار', pres: 'يُدير', kind: 'hollow', imp: ['أدر', 'أديري', 'أديروا'] },
  organisieren: { past: 'نظّم', pres: 'ينظّم', kind: 'sound', imp: ['نظّم', 'نظّمي', 'نظّموا'] },
  planen: { past: 'خطّط', pres: 'يخطّط', kind: 'sound', imp: ['خطّط', 'خطّطي', 'خطّطوا'] },
  buchen: { past: 'حجز', pres: 'يحجز', kind: 'sound', imp: ['احجز', 'احجزي', 'احجزوا'] },
  antworten: { past: 'أجاب', pres: 'يُجيب', kind: 'hollow', imp: ['أجب', 'أجيبي', 'أجيبوا'] },
  rufen: { past: 'نادى', pres: 'ينادي', kind: 'defective', weak: 'ى', imp: ['نادِ', 'نادي', 'نادوا'] },
  anrufen: { past: 'اتصل', pres: 'يتصل', kind: 'sound', imp: ['اتصل', 'اتصلي', 'اتصلوا'] },
  hören: { past: 'سمع', pres: 'يسمع', kind: 'sound', imp: ['اسمع', 'اسمعي', 'اسمعوا'] },
  zuhören: { past: 'أنصت', pres: 'يُنصت', kind: 'sound', tail: ' إلى', imp: ['أنصت', 'أنصتي', 'أنصتوا'] },
  hoffen: { past: 'أمل', pres: 'يأمل', kind: 'sound', imp: ['أمل', 'أملي', 'أملوا'] },
  wünschen: { past: 'تمنّى', pres: 'يتمنّى', kind: 'defective', weak: 'ى', imp: ['تمنَّ', 'تمنّي', 'تمنّوا'] },
  entschuldigen: { past: 'اعتذر', pres: 'يعتذر', kind: 'sound', imp: ['اعتذر', 'اعتذري', 'اعتذروا'] },
  begrüßen: { past: 'رحّب', pres: 'يرحّب', kind: 'sound', imp: ['رحّب', 'رحّبي', 'رحّبوا'] },
  danken: { past: 'شكر', pres: 'يشكر', kind: 'sound', imp: ['اشكر', 'اشكري', 'اشكروا'] },
  versprechen: { past: 'وعد', pres: 'يعد', kind: 'sound', imp: ['عِد', 'عدي', 'عدوا'] },
  erlauben: { past: 'سمح', pres: 'يسمح', kind: 'sound', imp: ['اسمح', 'اسمحي', 'اسمحوا'] },
  informieren: { past: 'استعلم', pres: 'يستعلم', kind: 'sound', imp: ['استعلم', 'استعلمي', 'استعلموا'] },
  freuen: { past: 'فرح', pres: 'يفرح', kind: 'sound', imp: ['افرح', 'افرحي', 'افرحوا'] },
  ärgern: { past: 'غضب', pres: 'يغضب', kind: 'sound', imp: ['اغضب', 'اغضبي', 'اغضبوا'] },
  sorgen: { past: 'اعتنى', pres: 'يعتني', kind: 'defective', weak: 'ى', imp: ['اعتنِ', 'اعتني', 'اعتنوا'] },
  kümmern: {
    past: 'اهتمّ',
    pres: 'يهتمّ',
    kind: 'fixed',
    fixedPast: ['اهتممتُ', 'اهتممتَ', 'اهتممتِ', 'اهتمّ', 'اهتمّت', 'اهتممنا', 'اهتممتم', 'اهتمّوا'],
    imp: ['اهتم', 'اهتمّي', 'اهتمّوا'],
  },
  beeilen: { past: 'أسرع', pres: 'يُسرع', kind: 'sound', imp: ['أسرع', 'أسرعي', 'أسرعوا'] },
  erholen: { past: 'استراح', pres: 'يستريح', kind: 'hollow', imp: ['استرح', 'استريحي', 'استريحوا'] },
  leiden: { past: 'عانى', pres: 'يعاني', kind: 'defective', weak: 'ى', imp: ['عانِ', 'عاني', 'عانوا'] },
  atmen: { past: 'تنفّس', pres: 'يتنفّس', kind: 'sound', imp: ['تنفّس', 'تنفّسي', 'تنفّسوا'] },
  lieben: { past: 'أحبّ', pres: 'يحبّ', kind: 'sound', imp: ['أحبب', 'أحبّي', 'أحبّوا'] },
  heiraten: { past: 'تزوّج', pres: 'يتزوّج', kind: 'sound', imp: ['تزوّج', 'تزوّجي', 'تزوّجوا'] },
  kennenlernen: { past: 'تعرّف', pres: 'يتعرّف', kind: 'sound', tail: ' على', imp: ['تعرّف', 'تعرّفي', 'تعرّفوا'] },
  vertrauen: { past: 'وثق', pres: 'يثق', kind: 'sound', imp: ['ثِق', 'ثقي', 'ثقوا'] },
  speichern: { past: 'حفظ', pres: 'يحفظ', kind: 'sound', imp: ['احفظ', 'احفظي', 'احفظوا'] },
  löschen: { past: 'حذف', pres: 'يحذف', kind: 'sound', imp: ['احذف', 'احذفي', 'احذفوا'] },
  tippen: { past: 'أدخل', pres: 'يُدخل', kind: 'sound', imp: ['أدخل', 'أدخلي', 'أدخلوا'] },
  drücken: { past: 'ضغط', pres: 'يضغط', kind: 'sound', imp: ['اضغط', 'اضغطي', 'اضغطوا'] },
  klicken: { past: 'نقر', pres: 'ينقر', kind: 'sound', imp: ['انقر', 'انقري', 'انقروا'] },
  herunterladen: { past: 'حمّل', pres: 'يُحمّل', kind: 'sound', imp: ['حمّل', 'حمّلي', 'حمّلوا'] },
  verhandeln: { past: 'تفاوض', pres: 'يتفاوض', kind: 'sound', imp: ['تفاوض', 'تفاوضي', 'تفاوضوا'] },
  verzichten: { past: 'استغنى', pres: 'يستغني', kind: 'defective', weak: 'ى', imp: ['استغنِ', 'استغني', 'استغنوا'] },
  vermeiden: { past: 'تجنّب', pres: 'يتجنّب', kind: 'sound', imp: ['تجنّب', 'تجنّبي', 'تجنّبوا'] },
  verursachen: { past: 'سبّب', pres: 'يسبّب', kind: 'sound', imp: ['سبّب', 'سبّبي', 'سبّبوا'] },
  ermöglichen: { past: 'أتاح', pres: 'يُتيح', kind: 'hollow', imp: ['أتح', 'أتيحي', 'أتيحوا'] },
  erfordern: { past: 'تطلّب', pres: 'يتطلّب', kind: 'sound', imp: ['تطلّب', 'تطلّبي', 'تطلّبوا'] },
  berücksichtigen: { past: 'راعى', pres: 'يراعي', kind: 'defective', weak: 'ى', imp: ['راعِ', 'راعي', 'راعوا'] },
  beeinflussen: { past: 'أثّر', pres: 'يؤثّر', kind: 'sound', tail: ' على', imp: ['أثّر', 'أثّري', 'أثّروا'] },
  zunehmen: { past: 'زاد', pres: 'يزداد', kind: 'hollow', tail: ' في الوزن', imp: ['زِد', 'زيدي', 'زيدوا'] },
  abnehmen: { past: 'نقص', pres: 'ينقص', kind: 'sound', tail: ' من الوزن', imp: ['انقص', 'انقصي', 'انقصوا'] },
}

/* ── Person shapes ─────────────────────────────────────────────────────── */

/** The 6 UI persons, with the gender/register variants Arabic needs. */
type PersonShapes = {
  /** Variants of the Arabic verb for this UI row. */
  keys: string[]
  /** Arabic subject, used only by the special formulas. */
  ar: string[]
}

const SHAPES: PersonShapes[] = [
  { keys: ['1s'], ar: ['أنا'] },
  { keys: ['2sm', '2sf'], ar: ['أنت', 'أنتِ'] },
  { keys: ['3sm', '3sf'], ar: ['هو', 'هي'] },
  { keys: ['1p'], ar: ['نحن'] },
  { keys: ['2p'], ar: ['أنتم'] },
  { keys: ['3p', '2sm'], ar: ['هم', 'حضرتك'] },
]

type ArForms = {
  past: Record<string, string>
  pres: Record<string, string>
}

const stripPresPrefix = (pres: string) => pres.slice(1)

function pastForms(spec: ArSpec): ArForms['past'] {
  if (spec.fixedPast) {
    const [s1, s2m, s2f, s3m, s3f, p1, p2, p3] = spec.fixedPast
    return { '1s': s1, '2sm': s2m, '2sf': s2f, '3sm': s3m, '3sf': s3f, '1p': p1, '2p': p2, '3p': p3 }
  }
  const base = spec.past
  const kind = spec.kind ?? 'sound'

  if (kind === 'hollow') {
    const index = base.lastIndexOf('ا')
    const stem = index >= 0 ? base.slice(0, index) + base.slice(index + 1) : base
    return {
      '1s': `${stem}تُ`,
      '2sm': `${stem}تَ`,
      '2sf': `${stem}تِ`,
      '3sm': base,
      '3sf': `${base}ت`,
      '1p': `${stem}نا`,
      '2p': `${stem}تم`,
      '3p': `${base}وا`,
    }
  }

  if (kind === 'defective') {
    if (spec.weak === 'ا') {
      const stem = base.slice(0, -1)
      return {
        '1s': `${stem}وتُ`,
        '2sm': `${stem}وتَ`,
        '2sf': `${stem}وتِ`,
        '3sm': base,
        '3sf': `${stem}ت`,
        '1p': `${stem}ونا`,
        '2p': `${stem}وتم`,
        '3p': `${stem}وا`,
      }
    }
    if (spec.weak === 'ي') {
      return {
        '1s': `${base}تُ`,
        '2sm': `${base}تَ`,
        '2sf': `${base}تِ`,
        '3sm': base,
        '3sf': `${base}ت`,
        '1p': `${base}نا`,
        '2p': `${base}تم`,
        '3p': `${base.slice(0, -1)}وا`,
      }
    }
    const stem = base.slice(0, -1)
    return {
      '1s': `${stem}يتُ`,
      '2sm': `${stem}يتَ`,
      '2sf': `${stem}يتِ`,
      '3sm': base,
      '3sf': `${stem}ت`,
      '1p': `${stem}ينا`,
      '2p': `${stem}يتم`,
      '3p': `${stem}وا`,
    }
  }

  return {
    '1s': `${base}تُ`,
    '2sm': `${base}تَ`,
    '2sf': `${base}تِ`,
    '3sm': base,
    '3sf': `${base}ت`,
    '1p': `${base}نا`,
    '2p': `${base}تم`,
    '3p': `${base}وا`,
  }
}

function presentForms(spec: ArSpec): ArForms['pres'] {
  const base = stripPresPrefix(spec.pres)
  const last = base.at(-1)
  const weak = last === 'ي' || last === 'ى'
  const waw = last === 'و'
  const finalHamza = last === 'أ'
  const secondStem = finalHamza
    ? `${base.slice(0, -1)}ئ`
    : weak || waw
      ? base.slice(0, -1)
      : base
  const pluralStem = finalHamza
    ? `${base.slice(0, -1)}ؤ`
    : weak
      ? base.slice(0, -1)
      : base
  const secondF = `${secondStem}ين`
  const plural2 = waw ? `${base}ن` : `${pluralStem}ون`
  const plural3 = plural2
  const first = base.startsWith('أ') ? `آ${base.slice(1)}` : `أ${base}`

  return {
    '1s': first,
    '2sm': `ت${base}`,
    '2sf': `ت${secondF}`,
    '3sm': spec.pres,
    '3sf': `ت${base}`,
    '1p': `ن${base}`,
    '2p': `ت${plural2}`,
    '3p': `ي${plural3}`,
  }
}

const cache = new Map<string, ArForms>()

function formsFor(verb: Verb): ArForms {
  const hit = cache.get(verb.inf)
  if (hit) return hit
  const spec = ARABIC[verb.inf]
  if (!spec) throw new Error(`missing Arabic spec: ${verb.inf}`)
  const forms = { past: pastForms(spec), pres: presentForms(spec) }
  cache.set(verb.inf, forms)
  return forms
}

function withTail(value: string, spec: ArSpec): string {
  return spec.tail ? `${value}${spec.tail}` : value
}

function variants(forms: Record<string, string>, keys: string[], spec: ArSpec): string {
  return [...new Set(keys.map((key) => withTail(forms[key], spec)))].join(' / ')
}

/* ── The “to be / to have / modal” layer ──────────────────────────────── */

type SpecialForms = {
  present: string
  past: string
  perfect: string
  plusquam: string
  future1: string
  future2: string
  k2: string
  k2Perfect: string
}

const POSSESSIVE = ['لديّ', 'لديك / لديكِ', 'لديه / لديها', 'لدينا', 'لديكم', 'لديهم / لديك']
const POSSESSIVE_PAST = [
  'كان لديّ',
  'كان لديك / كان لديكِ',
  'كان لديه / كان لديها',
  'كان لدينا',
  'كان لديكم',
  'كان لديهم / كان لديك',
]
const KAN_PAST = ['كنتُ', 'كنتَ / كنتِ', 'كان / كانت', 'كنا', 'كنتم', 'كانوا / كنتَ']
const LA_KAN = ['لكنتُ', 'لكنتَ / لكنتِ', 'لكان / لكانت', 'لكنا', 'لكنتم', 'لكانوا / لكنتَ']

/** Prefix every gender/register variant with the future سـ. */
const futureOf = (present: string) =>
  present
    .split(' / ')
    .map((part) => `س${part}`)
    .join(' / ')
const KAN_FUTURE = ['سأكون', 'ستكون / ستكونين', 'سيكون / ستكون', 'سنكون', 'ستكونون', 'سيكونون / ستكون']
const MUST_PRESENT = [
  'يجب عليّ',
  'يجب عليك / عليكِ',
  'يجب عليه / يجب عليها',
  'يجب علينا',
  'يجب عليكم',
  'يجب عليهم / يجب عليك',
]
const MUST_PAST = [
  'كان عليّ',
  'كان عليك / عليكِ',
  'كان عليه / كان عليها',
  'كان علينا',
  'كان عليكم',
  'كان عليهم / كان عليك',
]
const MUST_FUTURE = ['سأضطر', 'ستضطر / ستضطرين', 'سيضطر / ستضطر', 'سنضطر', 'ستضطرون', 'سيضطرون / ستضطر']
const MUST_PERFECT = ['اضطررت', 'اضطررتَ / اضطررتِ', 'اضطرّ / اضطرّت', 'اضطررنا', 'اضطررتم', 'اضطروا / اضطررت']
const DURFEN_PRESENT = [
  'يُسمح لي',
  'يُسمح لك / لكِ',
  'يُسمح له / يُسمح لها',
  'يُسمح لنا',
  'يُسمح لكم',
  'يُسمح لهم / يُسمح لك',
]
const DURFEN_PAST = [
  'كان مسموحًا لي',
  'كان مسموحًا لك / لكِ',
  'كان مسموحًا له / كان مسموحًا لها',
  'كان مسموحًا لنا',
  'كان مسموحًا لكم',
  'كان مسموحًا لهم / كان مسموحًا لك',
]
const DURFEN_PERFECT = [
  'سُمح لي',
  'سُمح لك / لكِ',
  'سُمح له / سُمح لها',
  'سُمح لنا',
  'سُمح لكم',
  'سُمح لهم / سُمح لك',
]
const SOLLEN_PRESENT = [
  'ينبغي عليّ',
  'ينبغي عليك / عليكِ',
  'ينبغي عليه / ينبغي عليها',
  'ينبغي علينا',
  'ينبغي عليكم',
  'ينبغي عليهم / ينبغي عليك',
]
const SOLLEN_PAST = [
  'كان ينبغي عليّ',
  'كان ينبغي عليك / عليكِ',
  'كان ينبغي عليه / كان ينبغي عليها',
  'كان ينبغي علينا',
  'كان ينبغي عليكم',
  'كان ينبغي عليهم / كان ينبغي عليك',
]
const BETREFFEN_PRESENT = [
  'يتعلق بي',
  'يتعلق بك / بكِ',
  'يتعلق به / يتعلق بها',
  'يتعلق بنا',
  'يتعلق بكم',
  'يتعلق بهم / يتعلق بك',
]
const BETREFFEN_PAST = [
  'تعلّق بي',
  'تعلّق بك / بكِ',
  'تعلّق به / تعلّق بها',
  'تعلّق بنا',
  'تعلّق بكم',
  'تعلّق بهم / تعلّق بك',
]

const SPECIALS: Record<SpecialKey, (p: number) => SpecialForms> = {
  sein: (p) => ({
    present: ['أكون', 'تكون / تكونين', 'يكون / تكون', 'نكون', 'تكونون', 'يكونون / تكون'][p],
    past: KAN_PAST[p],
    perfect: KAN_PAST[p],
    plusquam: ['كنتُ قد كنتُ', 'كنتَ قد كنت / كنتِ قد كنتِ', 'كان قد كان / كانت قد كانت', 'كنا قد كنا', 'كنتم قد كنتم', 'كانوا قد كانوا / كنتَ قد كنت'][p],
    future1: KAN_FUTURE[p],
    future2: ['سأكون قد كنتُ', 'ستكون قد كنت / ستكونين قد كنتِ', 'سيكون قد كان / ستكون قد كانت', 'سنكون قد كنا', 'ستكونون قد كنتم', 'سيكونون قد كانوا / ستكون قد كنت'][p],
    k2: KAN_PAST[p],
    k2Perfect: ['كنتُ', 'كنتَ / كنتِ', 'كان / كانت', 'كنا', 'كنتم', 'كانوا / كنتَ'][p],
  }),
  haben: (p) => ({
    present: POSSESSIVE[p],
    past: POSSESSIVE_PAST[p],
    perfect: POSSESSIVE_PAST[p],
    plusquam: ['كنتُ قد ملكتُ', 'كنتَ قد ملكت / كنتِ قد ملكتِ', 'كان قد ملك / كانت قد ملكت', 'كنا قد ملكنا', 'كنتم قد ملكتم', 'كانوا قد ملكوا / كنتَ قد ملكت'][p],
    future1: ['سيكون لديّ', 'سيكون لديك / سيكون لديكِ', 'سيكون لديه / سيكون لديها', 'سيكون لدينا', 'سيكون لديكم', 'سيكون لديهم / سيكون لديك'][p],
    future2: ['سأكون قد ملكتُ', 'ستكون قد ملكت / ستكونين قد ملكتِ', 'سيكون قد ملك / ستكون قد ملكت', 'سنكون قد ملكنا', 'ستكونون قد ملكتم', 'سيكونون قد ملكوا / ستكون قد ملكت'][p],
    k2: POSSESSIVE_PAST[p],
    k2Perfect: POSSESSIVE_PAST[p],
  }),
  müssen: (p) => ({
    present: MUST_PRESENT[p],
    past: MUST_PAST[p],
    perfect: MUST_PERFECT[p],
    plusquam: ['كنتُ قد اضطررت', 'كنتَ قد اضطررت / كنتِ قد اضطررتِ', 'كان قد اضطرّ / كانت قد اضطرّت', 'كنا قد اضطررنا', 'كنتم قد اضطررتم', 'كانوا قد اضطروا / كنتَ قد اضطررت'][p],
    future1: MUST_FUTURE[p],
    future2: ['سأكون قد اضطررت', 'ستكون قد اضطررت / ستكونين قد اضطررتِ', 'سيكون قد اضطرّ / ستكون قد اضطرّت', 'سنكون قد اضطررنا', 'ستكونون قد اضطررتم', 'سيكونون قد اضطروا / ستكون قد اضطررت'][p],
    k2: MUST_PAST[p],
    k2Perfect: ['كنتُ قد اضطررت', 'كنتَ قد اضطررت', 'كان قد اضطرّ / كانت قد اضطرّت', 'كنا قد اضطررنا', 'كنتم قد اضطررتم', 'كانوا قد اضطروا / كنتَ قد اضطررت'][p],
  }),
  dürfen: (p) => ({
    present: DURFEN_PRESENT[p],
    past: DURFEN_PAST[p],
    perfect: DURFEN_PERFECT[p],
    plusquam: ['كنتُ قد سُمح لي', 'كنتَ قد سُمح لك / كنتِ قد سُمح لكِ', 'كان قد سُمح له / كانت قد سُمح لها', 'كنا قد سُمح لنا', 'كنتم قد سُمح لكم', 'كانوا قد سُمح لهم / كنتَ قد سُمح لك'][p],
    future1: ['سيُسمح لي', 'سيُسمح لك / لكِ', 'سيُسمح له / سيُسمح لها', 'سيُسمح لنا', 'سيُسمح لكم', 'سيُسمح لهم / سيُسمح لك'][p],
    future2: ['سيكون قد سُمح لي', 'سيكون قد سُمح لك / لكِ', 'سيكون قد سُمح له / سيكون قد سُمح لها', 'سيكون قد سُمح لنا', 'سيكون قد سُمح لكم', 'سيكون قد سُمح لهم / سيكون قد سُمح لك'][p],
    k2: DURFEN_PAST[p],
    k2Perfect: DURFEN_PAST[p],
  }),
  sollen: (p) => ({
    present: SOLLEN_PRESENT[p],
    past: SOLLEN_PAST[p],
    perfect: SOLLEN_PAST[p],
    plusquam: SOLLEN_PAST[p],
    future1: ['سيكون عليّ', 'سيكون عليك / عليكِ', 'سيكون عليه / سيكون عليها', 'سيكون علينا', 'سيكون عليكم', 'سيكون عليهم / سيكون عليك'][p],
    future2: ['سيكون قد كان عليّ', 'سيكون قد كان عليك / عليكِ', 'سيكون قد كان عليه / سيكون قد كان عليها', 'سيكون قد كان علينا', 'سيكون قد كان عليكم', 'سيكون قد كان عليهم / سيكون قد كان عليك'][p],
    k2: SOLLEN_PAST[p],
    k2Perfect: SOLLEN_PAST[p],
  }),
  können: (p) => {
    return {
      present: ['أستطيع', 'تستطيع / تستطيعين', 'يستطيع / تستطيع', 'نستطيع', 'تستطيعون', 'يستطيعون / تستطيع'][p],
      past: ['استطعتُ', 'استطعتَ / استطعتِ', 'استطاع / استطاعت', 'استطعنا', 'استطعتم', 'استطاعوا / استطعتَ'][p],
      perfect: ['لقد استطعتُ', 'لقد استطعتَ / استطعتِ', 'لقد استطاع / استطاعت', 'لقد استطعنا', 'لقد استطعتم', 'لقد استطاعوا / استطعتَ'][p],
      plusquam: ['كنتُ قد استطعتُ', 'كنتَ قد استطعت / كنتِ قد استطعتِ', 'كان قد استطاع / كانت قد استطاعت', 'كنا قد استطعنا', 'كنتم قد استطعتم', 'كانوا قد استطاعوا / كنتَ قد استطعت'][p],
      future1: ['سأستطيع', 'ستستطيع / ستستطيعين', 'سيستطيع / ستستطيع', 'سنستطيع', 'ستستطيعون', 'سيستطيعون / ستستطيع'][p],
      future2: ['سأكون قد استطعتُ', 'ستكون قد استطعت / ستكونين قد استطعتِ', 'سيكون قد استطاع / ستكون قد استطاعت', 'سنكون قد استطعنا', 'ستكونون قد استطعتم', 'سيكونون قد استطاعوا / ستكون قد استطعت'][p],
      k2: ['كنتُ أستطيع', 'كنتَ تستطيع / كنتِ تستطيعين', 'كان يستطيع / كانت تستطيع', 'كنا نستطيع', 'كنتم تستطيعون', 'كانوا يستطيعون / كنتَ تستطيع'][p],
      k2Perfect: ['كنتُ قد استطعتُ', 'كنتَ قد استطعت', 'كان قد استطاع / كانت قد استطاعت', 'كنا قد استطعنا', 'كنتم قد استطعتم', 'كانوا قد استطاعوا / كنتَ قد استطعت'][p],
    }
  },
  wollen: (p) => ({
    present: ['أريد', 'تريد / تريدين', 'يريد / تريد', 'نريد', 'تريدون', 'يريدون / تريد'][p],
    past: ['أردتُ', 'أردتَ / أردتِ', 'أراد / أرادت', 'أردنا', 'أردتم', 'أرادوا / أردتَ'][p],
    perfect: ['لقد أردتُ', 'لقد أردتَ / أردتِ', 'لقد أراد / أرادت', 'لقد أردنا', 'لقد أردتم', 'لقد أرادوا / أردتَ'][p],
    plusquam: ['كنتُ قد أردتُ', 'كنتَ قد أردت / كنتِ قد أردتِ', 'كان قد أراد / كانت قد أرادت', 'كنا قد أردنا', 'كنتم قد أردتم', 'كانوا قد أرادوا / كنتَ قد أردت'][p],
    future1: ['سأريد', 'ستريد / ستريدين', 'سيريد / ستريد', 'سنريد', 'ستريدون', 'سيريدون / ستريد'][p],
    future2: ['سأكون قد أردتُ', 'ستكون قد أردت / ستكونين قد أردتِ', 'سيكون قد أراد / ستكون قد أرادت', 'سنكون قد أردنا', 'ستكونون قد أردتم', 'سيكونون قد أرادوا / ستكون قد أردت'][p],
    k2: ['كنتُ أريد', 'كنتَ تريد / كنتِ تريدين', 'كان يريد / كانت تريد', 'كنا نريد', 'كنتم تريدون', 'كانوا يريدون / كنتَ تريد'][p],
    k2Perfect: ['كنتُ قد أردتُ', 'كنتَ قد أردت', 'كان قد أراد / كانت قد أرادت', 'كنا قد أردنا', 'كنتم قد أردتم', 'كانوا قد أرادوا / كنتَ قد أردت'][p],
  }),
  mögen: (p) => ({
    present: ['أحبّ', 'تحبّ / تحبّين', 'يحبّ / تحبّ', 'نحبّ', 'تحبّون', 'يحبّون / تحبّ'][p],
    past: ['أحببتُ', 'أحببتَ / أحببتِ', 'أحبّ / أحبّت', 'أحببنا', 'أحببتم', 'أحبّوا / أحببتَ'][p],
    perfect: ['لقد أحببتُ', 'لقد أحببتَ / أحببتِ', 'لقد أحبّ / أحبّت', 'لقد أحببنا', 'لقد أحببتم', 'لقد أحبّوا / أحببتَ'][p],
    plusquam: ['كنتُ قد أحببتُ', 'كنتَ قد أحببت / كنتِ قد أحببتِ', 'كان قد أحبّ / كانت قد أحبّت', 'كنا قد أحببنا', 'كنتم قد أحببتم', 'كانوا قد أحبّوا / كنتَ قد أحببت'][p],
    future1: ['سأحبّ', 'ستحبّ / ستحبّين', 'سيحبّ / ستحبّ', 'سنحبّ', 'ستحبّون', 'سيحبّون / ستحبّ'][p],
    future2: ['سأكون قد أحببتُ', 'ستكون قد أحببت / ستكونين قد أحببتِ', 'سيكون قد أحبّ / ستكون قد أحبّت', 'سنكون قد أحببنا', 'ستكونون قد أحببتم', 'سيكونون قد أحبّوا / ستكون قد أحببت'][p],
    k2: ['أودّ', 'تودّ / تودّين', 'يودّ / تودّ', 'نودّ', 'تودّون', 'يودّون / تودّ'][p],
    k2Perfect: ['كنتُ قد أحببتُ', 'كنتَ قد أحببت', 'كان قد أحبّ / كانت قد أحبّت', 'كنا قد أحببنا', 'كنتم قد أحببتم', 'كانوا قد أحبّوا / كنتَ قد أحببت'][p],
  }),
  wissen: (p) => ({
    present: ['أعرف', 'تعرف / تعرفين', 'يعرف / تعرف', 'نعرف', 'تعرفون', 'يعرفون / تعرف'][p],
    past: ['عرفتُ', 'عرفتَ / عرفتِ', 'عرف / عرفت', 'عرفنا', 'عرفتم', 'عرفوا / عرفتَ'][p],
    perfect: ['لقد عرفتُ', 'لقد عرفتَ / عرفتِ', 'لقد عرف / عرفت', 'لقد عرفنا', 'لقد عرفتم', 'لقد عرفوا / عرفتَ'][p],
    plusquam: ['كنتُ قد عرفتُ', 'كنتَ قد عرفت / كنتِ قد عرفتِ', 'كان قد عرف / كانت قد عرفت', 'كنا قد عرفنا', 'كنتم قد عرفتم', 'كانوا قد عرفوا / كنتَ قد عرفت'][p],
    future1: ['سأعرف', 'ستعرف / ستعرفين', 'سيعرف / ستعرف', 'سنعرف', 'ستعرفون', 'سيعرفون / ستعرف'][p],
    future2: ['سأكون قد عرفتُ', 'ستكون قد عرفت / ستكونين قد عرفتِ', 'سيكون قد عرف / ستكون قد عرفت', 'سنكون قد عرفنا', 'ستكونون قد عرفتم', 'سيكونون قد عرفوا / ستكون قد عرفت'][p],
    k2: ['كنتُ أعرف', 'كنتَ تعرف / كنتِ تعرفين', 'كان يعرف / كانت تعرف', 'كنا نعرف', 'كنتم تعرفون', 'كانوا يعرفون / كنتَ تعرف'][p],
    k2Perfect: ['كنتُ قد عرفتُ', 'كنتَ قد عرفت', 'كان قد عرف / كانت قد عرفت', 'كنا قد عرفنا', 'كنتم قد عرفتم', 'كانوا قد عرفوا / كنتَ قد عرفت'][p],
  }),
  betreffen: (p) => ({
    present: BETREFFEN_PRESENT[p],
    past: BETREFFEN_PAST[p],
    perfect: `لقد ${BETREFFEN_PAST[p]}`,
    plusquam: ['كان قد تعلّق بي', 'كان قد تعلّق بك / بكِ', 'كان قد تعلّق به / كانت قد تعلّقت بها', 'كان قد تعلّق بنا', 'كان قد تعلّق بكم', 'كان قد تعلّق بهم / كان قد تعلّق بك'][p],
    future1: ['سيتعلق بي', 'سيتعلق بك / بكِ', 'سيتعلق به / ستتعلق بها', 'سيتعلق بنا', 'سيتعلق بكم', 'سيتعلق بهم / سيتعلق بك'][p],
    future2: ['سيكون قد تعلّق بي', 'سيكون قد تعلّق بك / بكِ', 'سيكون قد تعلّق به / ستكون قد تعلّقت بها', 'سيكون قد تعلّق بنا', 'سيكون قد تعلّق بكم', 'سيكون قد تعلّق بهم / سيكون قد تعلّق بك'][p],
    k2: ['سيتعلق بي', 'سيتعلق بك / بكِ', 'سيتعلق به / ستتعلق بها', 'سيتعلق بنا', 'سيتعلق بكم', 'سيتعلق بهم / سيتعلق بك'][p],
    k2Perfect: ['لكان قد تعلّق بي', 'لكان قد تعلّق بك / بكِ', 'لكان قد تعلّق به / لكانت قد تعلّقت بها', 'لكان قد تعلّق بنا', 'لكان قد تعلّق بكم', 'لكان قد تعلّق بهم / لكان قد تعلّق بك'][p],
  }),
}

/* ── The tense map ────────────────────────────────────────────────────── */

function specialTense(spec: ArSpec, tenseId: string, p: number): string {
  const s = SPECIALS[spec.special!](p)
  switch (tenseId) {
    case 'ind.praesens':
    case 'k1.praesens':
      return s.present
    case 'ind.perfekt':
    case 'k1.perfekt':
      return s.perfect.startsWith('لقد') ? s.perfect : `لقد ${s.perfect}`
    case 'ind.praeteritum':
      return s.past
    case 'ind.plusquamperfekt':
      return s.plusquam
    case 'ind.futur1':
    case 'k1.futur1':
      return s.future1
    case 'ind.futur2':
    case 'k1.futur2':
      return s.future2
    case 'k2.praeteritum':
    case 'k2.futur1':
      return s.k2
    case 'k2.plusquamperfekt':
    case 'k2.futur2':
      return s.k2Perfect
    default:
      return s.present
  }
}

function normalTense(verb: Verb, spec: ArSpec, tenseId: string, p: number): string {
  const forms = formsFor(verb)
  const shape = SHAPES[p]
  const past = variants(forms.past, shape.keys, spec)
  const present = variants(forms.pres, shape.keys, spec)
  const kanPast = KAN_PAST[p]
  const kanFuture = KAN_FUTURE[p]

  switch (tenseId) {
    case 'ind.praesens':
    case 'k1.praesens':
      return present
    case 'ind.praeteritum':
      return past
    case 'ind.perfekt':
    case 'k1.perfekt':
      return `لقد ${past}`
    case 'ind.plusquamperfekt':
      return `${kanPast} قد ${past}`
    case 'ind.futur1':
    case 'k1.futur1':
      return futureOf(present)
    case 'ind.futur2':
    case 'k1.futur2':
      return `${kanFuture} قد ${past}`
    case 'k2.praeteritum':
    case 'k2.futur1':
      return `${kanPast} ${futureOf(present)}`
    case 'k2.plusquamperfekt':
    case 'k2.futur2':
      return `${LA_KAN[p]} قد ${past}`
    default:
      return present
  }
}

/** Arabic translation for one conjugation row. */
export function arabicForm(verb: Verb, tenseId: string, person: number): string {
  const spec = ARABIC[verb.inf]
  if (!spec) return verb.ar
  return spec.special
    ? specialTense(spec, tenseId, person)
    : normalTense(verb, spec, tenseId, person)
}

/** Arabic translation for all six persons of a tense. */
export function arabicTense(verb: Verb, tenseId: string): string[] {
  return Array.from({ length: 6 }, (_, person) => arabicForm(verb, tenseId, person))
}

/** Arabic translation for the three imperatives. */
export function arabicImperative(verb: Verb): { du: string; ihr: string; sie: string } | null {
  const spec = ARABIC[verb.inf]
  if (!spec || !spec.imp) return null
  const [m, f, p] = spec.imp
  return {
    du: m === f ? `${m}!` : `${m}! / ${f}!`,
    ihr: `${p}!`,
    sie: `${m}، من فضلك`,
  }
}

/* ── German colour split ──────────────────────────────────────────────── */

export type GermanPiece = {
  text: string
  tone: 'aux' | 'main' | 'prefix' | 'pron'
}

const AUX = new Set([
  'habe', 'hast', 'hat', 'haben', 'habt',
  'hatte', 'hattest', 'hatten', 'hattet',
  'bin', 'bist', 'ist', 'sind', 'seid',
  'war', 'warst', 'waren', 'wart',
  'werde', 'wirst', 'wird', 'werden', 'werdet',
  'sei', 'seist', 'seien', 'seiet',
  'hätte', 'hättest', 'hätten', 'hättet',
  'wäre', 'wärst', 'wären', 'wäret',
  'würde', 'würdest', 'würden', 'würdet',
])

const COMPOUND = new Set([
  'ind.perfekt', 'ind.plusquamperfekt', 'ind.futur1', 'ind.futur2',
  'k1.perfekt', 'k1.futur1', 'k1.futur2',
  'k2.plusquamperfekt', 'k2.futur1', 'k2.futur2',
])

const SIMPLE_WITH_PREFIX = new Set([
  'ind.praesens', 'ind.praeteritum', 'k1.praesens', 'k2.praeteritum', 'imperative',
])

/**
 * Split a German form into coloured pieces. Finite helpers and separable
 * prefixes are gold; the lexical verb is red; “Sie” is a pronoun.
 */
export function germanPieces(form: string, tenseId: string, prefix?: string): GermanPiece[] {
  const words = form.split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  const tones: GermanPiece['tone'][] = words.map(() => 'main')

  if (words.length > 1 && COMPOUND.has(tenseId) && AUX.has(words[0])) {
    tones[0] = 'aux'
    if (/futur2$/.test(tenseId) && (words.at(-1) === 'haben' || words.at(-1) === 'sein')) {
      tones[tones.length - 1] = 'aux'
    }
  }

  if (words[0] === 'würde' && /^k2\.(praeteritum|futur1|futur2)$/.test(tenseId) && words.length > 1) {
    tones[0] = 'aux'
    if (tenseId === 'k2.futur2' && (words.at(-1) === 'haben' || words.at(-1) === 'sein')) {
      tones[tones.length - 1] = 'aux'
    }
  }

  if (prefix && SIMPLE_WITH_PREFIX.has(tenseId) && words.at(-1) === prefix) {
    tones[tones.length - 1] = 'prefix'
  }

  if (tenseId === 'imperative') {
    words.forEach((word, index) => {
      if (word === 'Sie') tones[index] = 'pron'
    })
  }

  return words.map((text, index) => ({ text, tone: tones[index] }))
}
