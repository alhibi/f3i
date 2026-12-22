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
  | 'gefallen'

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
  // liegen = be lying, not the motion of lying down; «أرقد» fits the entry's
  // bed example, while the location sense remains in the entry's note.
  liegen: { past: 'رقد', pres: 'يرقد', kind: 'sound', imp: ['ارقد', 'ارقدي', 'ارقدوا'] },
  heißen: { past: 'سُمّي', pres: 'يُسمّى', kind: 'defective', weak: 'ي', imp: ['سُمَّ', 'سُمّي', 'سُمّوا'] },
  denken: { past: 'فكّر', pres: 'يفكّر', kind: 'sound', imp: ['فكّر', 'فكّري', 'فكّروا'] },
  nehmen: { past: 'أخذ', pres: 'يأخذ', kind: 'hamza', imp: ['خذ', 'خذي', 'خذوا'] },
  tun: { past: 'فعل', pres: 'يفعل', kind: 'sound', imp: ['افعل', 'افعلي', 'افعلوا'] },
  dürfen: { past: 'سمح', pres: 'يُسمح', kind: 'sound', special: 'dürfen', imp: ['يُسمح', 'يُسمح', 'يُسمح'] },
  // The entry's example is glauben + Dativ (believe someone); «أصدّق» matches
  // it and also reads correctly in the generated «das glauben» example.
  glauben: { past: 'صدّق', pres: 'يصدّق', kind: 'sound', imp: ['صدّق', 'صدّقي', 'صدّقوا'] },
  halten: { past: 'مسك', pres: 'يمسك', kind: 'sound', imp: ['امسك', 'امسكي', 'امسكوا'] },
  nennen: { past: 'سمّى', pres: 'يسمّي', kind: 'defective', weak: 'ى', imp: ['سمِّ', 'سمّي', 'سمّوا'] },
  mögen: { past: 'أحبّ', pres: 'يحبّ', kind: 'sound', special: 'mögen', imp: ['أحبب', 'أحبّي', 'أحبّوا'] },
  zeigen: { past: 'أظهر', pres: 'يُظهر', kind: 'sound', imp: ['أظهر', 'أظهري', 'أظهروا'] },
  führen: { past: 'أدار', pres: 'يُدير', kind: 'hollow', imp: ['أدر', 'أديري', 'أديروا'] },
  sprechen: { past: 'تحدّث', pres: 'يتحدّث', kind: 'sound', imp: ['تحدّث', 'تحدّثي', 'تحدّثوا'] },
  bringen: { past: 'جلب', pres: 'يجلب', kind: 'sound', imp: ['اجلب', 'اجلبي', 'اجلبوا'] },
  leben: { past: 'عاش', pres: 'يعيش', kind: 'hollow', imp: ['عش', 'عيشي', 'عيشوا'] },
  fahren: { past: 'سافر', pres: 'يسافر', kind: 'sound', imp: ['سافر', 'سافري', 'سافروا'] },
  // The verb entry and its example cover meinen = mean (das meinen), not only
  // «يعتقد»; the old spec made «meinte ich das» read as «اعتقدتُ ذلك».
  meinen: { past: 'عنى', pres: 'يعني', kind: 'defective', weak: 'ى', imp: ['اعنِ', 'اعني', 'اعنوا'] },
  fragen: { past: 'سأل', pres: 'يسأل', kind: 'hamza', imp: ['اسأل', 'اسألي', 'اسألوا'] },
  kennen: { past: 'عرف', pres: 'يعرف', kind: 'sound', imp: ['اعرف', 'اعرفي', 'اعرفوا'] },
  // A person is «considered» (gelten als), not literally «سارٍ» in the table;
  // the rule sense remains in the entry's example.
  gelten: { past: 'اعتُبر', pres: 'يُعتبر', kind: 'sound', imp: ['كن ساريًا', 'كوني سارية', 'كونوا ساريين'] },
  stellen: { past: 'وضع', pres: 'يضع', kind: 'sound', imp: ['ضع', 'ضعي', 'ضعوا'] },
  spielen: { past: 'لعب', pres: 'يلعب', kind: 'sound', imp: ['العب', 'العبي', 'العبوا'] },
  arbeiten: { past: 'عمل', pres: 'يعمل', kind: 'sound', imp: ['اعمل', 'اعملي', 'اعملوا'] },
  brauchen: { past: 'احتاج', pres: 'يحتاج', kind: 'hollow', tail: ' إلى', imp: ['احتج', 'احتاجي', 'احتاجوا'] },
  folgen: { past: 'تبع', pres: 'يتبع', kind: 'sound', imp: ['اتبع', 'اتبعي', 'اتبعوا'] },
  lernen: { past: 'تعلّم', pres: 'يتعلّم', kind: 'sound', imp: ['تعلّم', 'تعلّمي', 'تعلّموا'] },
  bestehen: { past: 'نجح', pres: 'ينجح', kind: 'sound', tail: ' في', imp: ['انجح', 'انجحي', 'انجحوا'] },
  verstehen: { past: 'فهم', pres: 'يفهم', kind: 'sound', imp: ['افهم', 'افهمي', 'افهموا'] },
  // The entry's meaning is sich setzen (to sit down); using the transitive
  // «يُجلس» without an object left «يُجلس على الكرسي» incomplete.
  setzen: { past: 'جلس', pres: 'يجلس', kind: 'sound', imp: ['اجلس', 'اجلسي', 'اجلسوا'] },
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
  // 1st-person «أسقط» is also the causative "I drop"; «أقع» is unambiguous.
  fallen: { past: 'وقع', pres: 'يقع', kind: 'sound', imp: ['قع', 'قعي', 'قعوا'] },
  gehören: { past: 'انتمى', pres: 'ينتمي', kind: 'defective', weak: 'ى', imp: ['انتمِ', 'انتمي', 'انتموا'] },
  entstehen: { past: 'نشأ', pres: 'ينشأ', kind: 'hamza', imp: ['انشأ', 'انشئي', 'انشؤوا'] },
  erhalten: { past: 'تلقّى', pres: 'يتلقّى', kind: 'defective', weak: 'ى', imp: ['تلقَّ', 'تلقّي', 'تلقّوا'] },
  treffen: { past: 'التقى', pres: 'يلتقي', kind: 'defective', weak: 'ى', imp: ['التقِ', 'التقي', 'التقوا'] },
  suchen: { past: 'بحث', pres: 'يبحث', kind: 'sound', tail: ' عن', imp: ['ابحث', 'ابحثي', 'ابحثوا'] },
  legen: { past: 'وضع', pres: 'يضع', kind: 'sound', imp: ['ضع', 'ضعي', 'ضعوا'] },
  vorstellen: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  handeln: { past: 'تصرّف', pres: 'يتصرّف', kind: 'sound', imp: ['تصرّف', 'تصرّفي', 'تصرّفوا'] },
  erreichen: { past: 'وصل', pres: 'يصل', kind: 'sound', tail: ' إلى', imp: ['صل', 'صلي', 'صلوا'] },
  // The entry's example is clothing (einen Mantel tragen), so the generated
  // translation must say «أرتدي»; «أحمل» is retained in the entry's gloss.
  tragen: { past: 'ارتدى', pres: 'يرتدي', kind: 'defective', weak: 'ى', imp: ['ارتدِ', 'ارتَدي', 'ارتدوا'] },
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
  betreffen: { past: 'خصّ', pres: 'يخصّ', kind: 'fixed', fixedPast: ['خصصتُ', 'خصصتَ', 'خصصتِ', 'خصّ', 'خصّت', 'خصصنا', 'خصصتم', 'خصّوا'], imp: ['خُصّ', 'خُصّي', 'خُصّوا'] },
  warten: { past: 'انتظر', pres: 'ينتظر', kind: 'sound', imp: ['انتظر', 'انتظري', 'انتظروا'] },
  vergehen: { past: 'مضى', pres: 'يمضي', kind: 'defective', weak: 'ى', imp: ['امضِ', 'امضي', 'امضوا'] },
  helfen: { past: 'ساعد', pres: 'يساعد', kind: 'sound', imp: ['ساعد', 'ساعدي', 'ساعدوا'] },
  gewinnen: { past: 'فاز', pres: 'يفوز', kind: 'hollow', tail: ' في', imp: ['فز', 'فوزي', 'فوزوا'] },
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
  // The example frame is "die Unterlagen" (definite), so the generated Arabic
  // must not leave the object indefinite.
  einreichen: { past: 'قدّم', pres: 'يقدّم', kind: 'sound', tail: ' المستندات', imp: ['قدّم', 'قدّمي', 'قدّموا'] },
  verlängern: { past: 'مدّد', pres: 'يمدّد', kind: 'sound', imp: ['مدّد', 'مدّدي', 'مدّدوا'] },
  bestätigen: { past: 'أكّد', pres: 'يؤكّد', kind: 'sound', imp: ['أكّد', 'أكّدي', 'أكّدوا'] },
  empfehlen: { past: 'أوصى', pres: 'يوصي', kind: 'defective', weak: 'ى', imp: ['أوصِ', 'أوصي', 'أوصوا'] },
  entscheiden: { past: 'قرّر', pres: 'يقرّر', kind: 'sound', imp: ['قرّر', 'قرّري', 'قرّروا'] },
  umziehen: { past: 'انتقل', pres: 'ينتقل', kind: 'sound', imp: ['انتقل', 'انتقلي', 'انتقلوا'] },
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
  // aufstehen is getting up, not merely waking (aufwachen); the entry's Arabic
  // gloss was already «ينهض من السرير».
  aufstehen: { past: 'نهض', pres: 'ينهض', kind: 'sound', imp: ['انهض', 'انهضي', 'انهضوا'] },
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
  einsteigen: { past: 'ركب', pres: 'يركب', kind: 'sound', imp: ['اركب', 'اركبي', 'اركبوا'] },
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
  lieben: { past: 'أحبّ', pres: 'يحبّ', kind: 'fixed', fixedPast: ['أحببتُ', 'أحببتَ', 'أحببتِ', 'أحبّ', 'أحبّت', 'أحببنا', 'أحببتم', 'أحبّوا'], imp: ['أحبب', 'أحبّي', 'أحبّوا'] },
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
  zunehmen: { past: 'زاد', pres: 'يزداد', kind: 'hollow', tail: ' وزنًا', imp: ['زِد', 'زيدي', 'زيدوا'] },
  abnehmen: { past: 'نقص', pres: 'ينقص', kind: 'sound', tail: ' وزنًا', imp: ['انقص', 'انقصي', 'انقصوا'] },
  zahlen: { past: 'دفع', pres: 'يدفع', kind: 'sound', imp: ['ادفع', 'ادفعي', 'ادفعوا'] },
  aufhören: { past: 'توقّف', pres: 'يتوقّف', kind: 'sound', imp: ['توقّف', 'توقّفي', 'توقّفوا'] },
  dauern: { past: 'استمر', pres: 'يستمر', kind: 'sound', imp: ['استمر', 'استمري', 'استمروا'] },
  kosten: { past: 'كلّف', pres: 'يكلّف', kind: 'sound', imp: ['كلّف', 'كلّفي', 'كلّفوا'] },
  passieren: { past: 'حدث', pres: 'يحدث', kind: 'sound', imp: ['احدث', 'احدثي', 'احدثوا'] },
  weinen: { past: 'بكى', pres: 'يبكي', kind: 'defective', weak: 'ى', imp: ['ابكِ', 'ابكي', 'ابكوا'] },
  backen: { past: 'خبز', pres: 'يخبز', kind: 'sound', imp: ['اخبز', 'اخبزي', 'اخبزوا'] },
  mitnehmen: { past: 'أخذ', pres: 'يأخذ', kind: 'hamza', imp: ['خذ', 'خذي', 'خذوا'] },
  mitbringen: { past: 'أحضر', pres: 'يُحضر', kind: 'sound', imp: ['أحضر', 'أحضري', 'أحضروا'] },
  stattfinden: { past: 'انعقد', pres: 'ينعقد', kind: 'sound', imp: ['انعقد', 'انعقدي', 'انعقدوا'] },
  teilnehmen: { past: 'شارك', pres: 'يشارك', kind: 'sound', tail: ' في', imp: ['شارك', 'شاركي', 'شاركوا'] },
  // gefallen reverses the Arabic roles: the subject is what pleases and the
  // experiencer is a dative object (Ich gefalle dir = أنا أُعجبك). The old
  // «أُعجب بـ» row read as «I am pleased with», the opposite direction.
  gefallen: { past: 'أعجب', pres: 'يُعجب', kind: 'sound', special: 'gefallen', imp: ['أعجِب (شخصًا)', 'أعجِبي (شخصًا)', 'أعجِبوا (شخصًا)'] },
  verbieten: { past: 'منع', pres: 'يمنع', kind: 'sound', imp: ['امنع', 'امنعي', 'امنعوا'] },
  sterben: {
    past: 'مات',
    pres: 'يموت',
    kind: 'fixed',
    fixedPast: ['مُتُّ', 'مُتَّ', 'مُتِّ', 'مات', 'ماتت', 'مُتْنَا', 'مُتُّمْ', 'ماتوا'],
    imp: ['مُت', 'موتي', 'موتوا'],
  },
  funktionieren: { past: 'عمل', pres: 'يعمل', kind: 'sound', imp: ['اعمل', 'اعملي', 'اعملوا'] },
  klappen: { past: 'نجح', pres: 'ينجح', kind: 'sound', imp: ['انجح', 'انجحي', 'انجحوا'] },
  stimmen: { past: 'صحّ', pres: 'يصحّ', kind: 'fixed', fixedPast: ['صححتُ', 'صححتَ', 'صححتِ', 'صحّ', 'صحّت', 'صححنا', 'صححتم', 'صحّوا'], imp: ['صحّ', 'صحّي', 'صحّوا'] },
  wechseln: { past: 'غيّر', pres: 'يغيّر', kind: 'sound', imp: ['غيّر', 'غيّري', 'غيّروا'] },
  absagen: { past: 'ألغى', pres: 'يلغي', kind: 'defective', weak: 'ى', imp: ['ألغِ', 'ألغي', 'ألغوا'] },
  zusagen: { past: 'وافق', pres: 'يوافق', kind: 'sound', imp: ['وافق', 'وافقي', 'وافقوا'] },
  erledigen: { past: 'أنجز', pres: 'يُنجز', kind: 'sound', imp: ['أنجز', 'أنجزي', 'أنجزوا'] },
  vorbereiten: { past: 'حضّر', pres: 'يحضّر', kind: 'sound', imp: ['حضّر', 'حضّري', 'حضّروا'] },
  nachdenken: { past: 'فكّر', pres: 'يفكّر', kind: 'sound', tail: ' في', imp: ['فكّر', 'فكّري', 'فكّروا'] },
  aufpassen: { past: 'انتبه', pres: 'ينتبه', kind: 'sound', tail: ' إلى', imp: ['انتبه', 'انتبهي', 'انتبهوا'] },
  mitmachen: { past: 'شارك', pres: 'يشارك', kind: 'sound', tail: ' في', imp: ['شارك', 'شاركي', 'شاركوا'] },
  wegwerfen: { past: 'رمى', pres: 'يرمي', kind: 'defective', weak: 'ى', imp: ['ارمِ', 'ارمي', 'ارموا'] },
  aufräumen: { past: 'رتّب', pres: 'يرتّب', kind: 'sound', imp: ['رتّب', 'رتّبي', 'رتّبوا'] },
  überweisen: { past: 'حوّل', pres: 'يحوّل', kind: 'sound', imp: ['حوّل', 'حوّلي', 'حوّلوا'] },
  abmelden: { past: 'ألغى', pres: 'يلغي', kind: 'defective', weak: 'ى', tail: ' التسجيل', imp: ['ألغِ', 'ألغي', 'ألغوا'] },
  zurückrufen: { past: 'أعاد', pres: 'يُعيد', kind: 'hollow', tail: ' الاتصال', imp: ['أعِد', 'أعيدي', 'أعيدوا'] },
  voraussetzen: { past: 'افترض', pres: 'يفترض', kind: 'sound', imp: ['افترض', 'افترضي', 'افترضوا'] },
  gewährleisten: { past: 'ضمن', pres: 'يضمن', kind: 'sound', imp: ['اضمن', 'اضمني', 'اضمنوا'] },
  sicherstellen: { past: 'كفل', pres: 'يكفل', kind: 'sound', imp: ['اكفل', 'اكفلي', 'اكفلوا'] },
  verwirklichen: { past: 'حقّق', pres: 'يحقّق', kind: 'sound', imp: ['حقّق', 'حقّقي', 'حقّقوا'] },
  widersprechen: { past: 'عارض', pres: 'يعارض', kind: 'sound', imp: ['عارض', 'عارضي', 'عارضوا'] },
  zurückgreifen: { past: 'لجأ', pres: 'يلجأ', kind: 'hamza', tail: ' إلى', imp: ['الجأ', 'الجئي', 'الجؤوا'] },
  auseinandersetzen: { past: 'ناقش', pres: 'يناقش', kind: 'sound', imp: ['ناقش', 'ناقشي', 'ناقشوا'] },
  hinweisen: { past: 'أشار', pres: 'يشير', kind: 'hollow', tail: ' إلى', imp: ['أشِر', 'أشيري', 'أشيروا'] },
  beitragen: { past: 'ساهم', pres: 'يساهم', kind: 'sound', tail: ' في', imp: ['ساهم', 'ساهمي', 'ساهموا'] },
  auswirken: { past: 'انعكس', pres: 'ينعكس', kind: 'sound', tail: ' على', imp: ['انعكس', 'انعكسي', 'انعكسوا'] },
  veranlassen: { past: 'دفع', pres: 'يدفع', kind: 'sound', tail: ' إلى', imp: ['ادفع', 'ادفعي', 'ادفعوا'] },
  bewältigen: { past: 'تغلب', pres: 'يتغلب', kind: 'sound', tail: ' على', imp: ['تغلب', 'تغلبي', 'تغلبوا'] },
  beinhalten: { past: 'تضمّن', pres: 'يتضمّن', kind: 'sound', imp: ['تضمَّن', 'تضمّني', 'تضمّنوا'] },
  erzielen: { past: 'حقّق', pres: 'يحقّق', kind: 'sound', imp: ['حقّق', 'حقّقي', 'حقّقوا'] },
  übernehmen: { past: 'تولّى', pres: 'يتولّى', kind: 'defective', weak: 'ى', imp: ['تولَّ', 'تولّي', 'تولّوا'] },
  überzeugen: { past: 'أقنع', pres: 'يُقنع', kind: 'sound', imp: ['أقنِع', 'أقنِعي', 'أقنِعوا'] },
  begründen: { past: 'برّر', pres: 'يبرّر', kind: 'sound', imp: ['برّر', 'برّري', 'برّروا'] },
  hervorheben: { past: 'أبرز', pres: 'يُبرز', kind: 'sound', imp: ['أبرِز', 'أبرِزي', 'أبرِزوا'] },
  einschätzen: { past: 'قدّر', pres: 'يقدّر', kind: 'sound', imp: ['قدّر', 'قدّري', 'قدّروا'] },
  verweisen: { past: 'أشار', pres: 'يشير', kind: 'hollow', tail: ' إلى', imp: ['أشِر', 'أشيري', 'أشيروا'] },
  ausüben: { past: 'مارس', pres: 'يمارس', kind: 'sound', imp: ['مارس', 'مارسي', 'مارسوا'] },
  ermitteln: { past: 'حدّد', pres: 'يحدّد', kind: 'sound', imp: ['حدّد', 'حدّدي', 'حدّدوا'] },
  hervorrufen: { past: 'أحدث', pres: 'يُحدث', kind: 'sound', imp: ['أحدِث', 'أحدِثي', 'أحدِثوا'] },
  beanstanden: { past: 'اعترض', pres: 'يعترض', kind: 'sound', tail: ' على', imp: ['اعترض', 'اعترضي', 'اعترضوا'] },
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
    '1p': base.endsWith('ن') ? `${base.slice(0, -1)}نّا` : `${base}نا`,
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
  'يجب عليك / يجب عليكِ',
  'يجب عليه / يجب عليها',
  'يجب علينا',
  'يجب عليكم',
  'يجب عليهم / يجب عليك',
]
const MUST_PAST = [
  'كان عليّ',
  'كان عليك / كان عليكِ',
  'كان عليه / كان عليها',
  'كان علينا',
  'كان عليكم',
  'كان عليهم / كان عليك',
]
const MUST_FUTURE = ['سأضطر', 'ستضطر / ستضطرين', 'سيضطر / ستضطر', 'سنضطر', 'ستضطرون', 'سيضطرون / ستضطر']
const MUST_PERFECT = ['اضطررت', 'اضطررتَ / اضطررتِ', 'اضطرّ / اضطرّت', 'اضطررنا', 'اضطررتم', 'اضطروا / اضطررت']
const DURFEN_PRESENT = [
  'يُسمح لي',
  'يُسمح لك / يُسمح لكِ',
  'يُسمح له / يُسمح لها',
  'يُسمح لنا',
  'يُسمح لكم',
  'يُسمح لهم / يُسمح لك',
]
const DURFEN_PAST = [
  'كان مسموحًا لي',
  'كان مسموحًا لك / كان مسموحًا لكِ',
  'كان مسموحًا له / كان مسموحًا لها',
  'كان مسموحًا لنا',
  'كان مسموحًا لكم',
  'كان مسموحًا لهم / كان مسموحًا لك',
]
const DURFEN_PERFECT = [
  'سُمح لي',
  'سُمح لك / سُمح لكِ',
  'سُمح له / سُمح لها',
  'سُمح لنا',
  'سُمح لكم',
  'سُمح لهم / سُمح لك',
]
const SOLLEN_PRESENT = [
  'ينبغي عليّ',
  'ينبغي عليك / ينبغي عليكِ',
  'ينبغي عليه / ينبغي عليها',
  'ينبغي علينا',
  'ينبغي عليكم',
  'ينبغي عليهم / ينبغي عليك',
]
const SOLLEN_PAST = [
  'كان ينبغي عليّ',
  'كان ينبغي عليك / كان ينبغي عليكِ',
  'كان ينبغي عليه / كان ينبغي عليها',
  'كان ينبغي علينا',
  'كان ينبغي عليكم',
  'كان ينبغي عليهم / كان ينبغي عليك',
]
// gefallen + Dativ: the person in the nominative is the one who pleases, so
// every row carries a generic dative object «(شخصًا)» and the diacritics that
// keep Form IV «أُعْجِبُ» (I please) apart from Form I «أَعْجَبُ» (I wonder).
const GEFALLEN_PRESENT = [
  'أُعْجِبُ (شخصًا)',
  'تُعْجِبُ / تُعْجِبِينَ (شخصًا)',
  'يُعْجِبُ / تُعْجِبُ (شخصًا)',
  'نُعْجِبُ (شخصًا)',
  'تُعْجِبُونَ (شخصًا)',
  'يُعْجِبُونَ / تُعْجِبُ (شخصًا)',
]
const GEFALLEN_PAST = [
  'أَعْجَبْتُ (شخصًا)',
  'أَعْجَبْتَ / أَعْجَبْتِ (شخصًا)',
  'أَعْجَبَ / أَعْجَبَتْ (شخصًا)',
  'أَعْجَبْنَا (شخصًا)',
  'أَعْجَبْتُمْ (شخصًا)',
  'أَعْجَبُوا / أَعْجَبْتَ (شخصًا)',
]
const GEFALLEN_PLUSQUAM = [
  'كنتُ قد أَعْجَبْتُ (شخصًا)',
  'كنتَ قد أَعْجَبْتَ / كنتِ قد أَعْجَبْتِ (شخصًا)',
  'كان قد أَعْجَبَ / كانت قد أَعْجَبَتْ (شخصًا)',
  'كنا قد أَعْجَبْنَا (شخصًا)',
  'كنتم قد أَعْجَبْتُمْ (شخصًا)',
  'كانوا قد أَعْجَبُوا / كنتَ قد أَعْجَبْتَ (شخصًا)',
]
const GEFALLEN_FUTURE2 = [
  'سأكون قد أَعْجَبْتُ (شخصًا)',
  'ستكون قد أَعْجَبْتَ / ستكونين قد أَعْجَبْتِ (شخصًا)',
  'سيكون قد أَعْجَبَ / ستكون قد أَعْجَبَتْ (شخصًا)',
  'سنكون قد أَعْجَبْنَا (شخصًا)',
  'ستكونون قد أَعْجَبْتُمْ (شخصًا)',
  'سيكونون قد أَعْجَبُوا / ستكون قد أَعْجَبْتَ (شخصًا)',
]
const GEFALLEN_K2 = [
  'لكنتُ أُعْجِبُ (شخصًا)',
  'لكنتَ تُعْجِبُ / لكنتِ تُعْجِبِينَ (شخصًا)',
  'لكان يُعْجِبُ / لكانت تُعْجِبُ (شخصًا)',
  'لكنا نُعْجِبُ (شخصًا)',
  'لكنتم تُعْجِبُونَ (شخصًا)',
  'لكانوا يُعْجِبُونَ / لكنتَ تُعْجِبُ (شخصًا)',
]
const SPECIALS: Record<SpecialKey, (p: number) => SpecialForms> = {
  gefallen: (p) => ({
    present: GEFALLEN_PRESENT[p],
    past: GEFALLEN_PAST[p],
    perfect: GEFALLEN_PAST[p],
    plusquam: GEFALLEN_PLUSQUAM[p],
    future1: futureOf(GEFALLEN_PRESENT[p]),
    future2: GEFALLEN_FUTURE2[p],
    k2: GEFALLEN_K2[p],
    k2Perfect: GEFALLEN_PLUSQUAM[p],
  }),
  sein: (p) => ({
    present: ['أكون', 'تكون / تكونين', 'يكون / تكون', 'نكون', 'تكونون', 'يكونون / تكون'][p],
    past: KAN_PAST[p],
    perfect: KAN_PAST[p],
    plusquam: ['كنتُ قد كنتُ', 'كنتَ قد كنت / كنتِ قد كنتِ', 'كان قد كان / كانت قد كانت', 'كنا قد كنا', 'كنتم قد كنتم', 'كانوا قد كانوا / كنتَ قد كنت'][p],
    future1: KAN_FUTURE[p],
    future2: ['سأكون قد كنتُ', 'ستكون قد كنت / ستكونين قد كنتِ', 'سيكون قد كان / ستكون قد كانت', 'سنكون قد كنا', 'ستكونون قد كنتم', 'سيكونون قد كانوا / ستكون قد كنت'][p],
    k2: LA_KAN[p],
    k2Perfect: ['لكنتُ قد كنتُ', 'لكنتَ قد كنت / لكنتِ قد كنتِ', 'لكان قد كان / لكانت قد كانت', 'لكنا قد كنا', 'لكنتم قد كنتم', 'لكانوا قد كانوا / لكنتَ قد كنت'][p],
  }),
  haben: (p) => ({
    present: POSSESSIVE[p],
    past: POSSESSIVE_PAST[p],
    perfect: POSSESSIVE_PAST[p],
    plusquam: ['كان قد كان لديّ', 'كان قد كان لديك / كان قد كان لديكِ', 'كان قد كان لديه / كان قد كان لديها', 'كان قد كان لدينا', 'كان قد كان لديكم', 'كان قد كان لديهم / كان قد كان لديك'][p],
    future1: ['سيكون لديّ', 'سيكون لديك / سيكون لديكِ', 'سيكون لديه / سيكون لديها', 'سيكون لدينا', 'سيكون لديكم', 'سيكون لديهم / سيكون لديك'][p],
    future2: ['سيكون قد كان لديّ', 'سيكون قد كان لديك / سيكون قد كان لديكِ', 'سيكون قد كان لديه / سيكون قد كان لديها', 'سيكون قد كان لدينا', 'سيكون قد كان لديكم', 'سيكون قد كان لديهم / سيكون قد كان لديك'][p],
    k2: ['لكان لديّ', 'لكان لديك / لكان لديكِ', 'لكان لديه / لكان لديها', 'لكان لدينا', 'لكان لديكم', 'لكان لديهم / لكان لديك'][p],
    k2Perfect: ['لكان قد كان لديّ', 'لكان قد كان لديك / لكان قد كان لديكِ', 'لكان قد كان لديه / لكان قد كان لديها', 'لكان قد كان لدينا', 'لكان قد كان لديكم', 'لكان قد كان لديهم / لكان قد كان لديك'][p],
  }),
  müssen: (p) => ({
    present: MUST_PRESENT[p],
    past: MUST_PAST[p],
    perfect: MUST_PERFECT[p],
    plusquam: ['كنتُ قد اضطررت', 'كنتَ قد اضطررت / كنتِ قد اضطررتِ', 'كان قد اضطرّ / كانت قد اضطرّت', 'كنا قد اضطررنا', 'كنتم قد اضطررتم', 'كانوا قد اضطروا / كنتَ قد اضطررت'][p],
    future1: MUST_FUTURE[p],
    future2: ['سأكون قد اضطررت', 'ستكون قد اضطررت / ستكونين قد اضطررتِ', 'سيكون قد اضطرّ / ستكون قد اضطرّت', 'سنكون قد اضطررنا', 'ستكونون قد اضطررتم', 'سيكونون قد اضطروا / ستكون قد اضطررت'][p],
    k2: MUST_PAST[p],
    k2Perfect: ['كنتُ قد اضطررت', 'كنتَ قد اضطررت / كنتِ قد اضطررتِ', 'كان قد اضطرّ / كانت قد اضطرّت', 'كنا قد اضطررنا', 'كنتم قد اضطررتم', 'كانوا قد اضطروا / كنتَ قد اضطررت'][p],
  }),
  dürfen: (p) => ({
    present: DURFEN_PRESENT[p],
    past: DURFEN_PAST[p],
    perfect: DURFEN_PERFECT[p],
    plusquam: ['كنتُ قد سُمح لي', 'كنتَ قد سُمح لك / كنتِ قد سُمح لكِ', 'كان قد سُمح له / كانت قد سُمح لها', 'كنا قد سُمح لنا', 'كنتم قد سُمح لكم', 'كانوا قد سُمح لهم / كنتَ قد سُمح لك'][p],
    future1: ['سيُسمح لي', 'سيُسمح لك / سيُسمح لكِ', 'سيُسمح له / سيُسمح لها', 'سيُسمح لنا', 'سيُسمح لكم', 'سيُسمح لهم / سيُسمح لك'][p],
    future2: ['سيكون قد سُمح لي', 'سيكون قد سُمح لك / سيكون قد سُمح لكِ', 'سيكون قد سُمح له / سيكون قد سُمح لها', 'سيكون قد سُمح لنا', 'سيكون قد سُمح لكم', 'سيكون قد سُمح لهم / سيكون قد سُمح لك'][p],
    k2: DURFEN_PAST[p],
    k2Perfect: DURFEN_PAST[p],
  }),
  sollen: (p) => ({
    present: SOLLEN_PRESENT[p],
    past: SOLLEN_PAST[p],
    perfect: SOLLEN_PAST[p],
    plusquam: SOLLEN_PAST[p],
    future1: ['سيكون عليّ', 'سيكون عليك / سيكون عليكِ', 'سيكون عليه / سيكون عليها', 'سيكون علينا', 'سيكون عليكم', 'سيكون عليهم / سيكون عليك'][p],
    future2: ['سيكون قد كان عليّ', 'سيكون قد كان عليك / سيكون قد كان عليكِ', 'سيكون قد كان عليه / سيكون قد كان عليها', 'سيكون قد كان علينا', 'سيكون قد كان عليكم', 'سيكون قد كان عليهم / سيكون قد كان عليك'][p],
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
      k2: ['لكنتُ أستطيع', 'لكنتَ تستطيع / لكنتِ تستطيعين', 'لكان يستطيع / لكانت تستطيع', 'لكنا نستطيع', 'لكنتم تستطيعون', 'لكانوا يستطيعون / لكنتَ تستطيع'][p],
      k2Perfect: ['كنتُ قد استطعتُ', 'كنتَ قد استطعت / كنتِ قد استطعتِ', 'كان قد استطاع / كانت قد استطاعت', 'كنا قد استطعنا', 'كنتم قد استطعتم', 'كانوا قد استطاعوا / كنتَ قد استطعت'][p],
    }
  },
  wollen: (p) => ({
    present: ['أريد', 'تريد / تريدين', 'يريد / تريد', 'نريد', 'تريدون', 'يريدون / تريد'][p],
    past: ['أردتُ', 'أردتَ / أردتِ', 'أراد / أرادت', 'أردنا', 'أردتم', 'أرادوا / أردتَ'][p],
    perfect: ['لقد أردتُ', 'لقد أردتَ / أردتِ', 'لقد أراد / أرادت', 'لقد أردنا', 'لقد أردتم', 'لقد أرادوا / أردتَ'][p],
    plusquam: ['كنتُ قد أردتُ', 'كنتَ قد أردت / كنتِ قد أردتِ', 'كان قد أراد / كانت قد أرادت', 'كنا قد أردنا', 'كنتم قد أردتم', 'كانوا قد أرادوا / كنتَ قد أردت'][p],
    future1: ['سأريد', 'ستريد / ستريدين', 'سيريد / ستريد', 'سنريد', 'ستريدون', 'سيريدون / ستريد'][p],
    future2: ['سأكون قد أردتُ', 'ستكون قد أردت / ستكونين قد أردتِ', 'سيكون قد أراد / ستكون قد أرادت', 'سنكون قد أردنا', 'ستكونون قد أردتم', 'سيكونون قد أرادوا / ستكون قد أردت'][p],
    k2: ['لكنتُ أريد', 'لكنتَ تريد / لكنتِ تريدين', 'لكان يريد / لكانت تريد', 'لكنا نريد', 'لكنتم تريدون', 'لكانوا يريدون / لكنتَ تريد'][p],
    k2Perfect: ['كنتُ قد أردتُ', 'كنتَ قد أردت / كنتِ قد أردتِ', 'كان قد أراد / كانت قد أرادت', 'كنا قد أردنا', 'كنتم قد أردتم', 'كانوا قد أرادوا / كنتَ قد أردت'][p],
  }),
  mögen: (p) => ({
    present: ['أحبّ', 'تحبّ / تحبّين', 'يحبّ / تحبّ', 'نحبّ', 'تحبّون', 'يحبّون / تحبّ'][p],
    past: ['أحببتُ', 'أحببتَ / أحببتِ', 'أحبّ / أحبّت', 'أحببنا', 'أحببتم', 'أحبّوا / أحببتَ'][p],
    perfect: ['لقد أحببتُ', 'لقد أحببتَ / أحببتِ', 'لقد أحبّ / أحبّت', 'لقد أحببنا', 'لقد أحببتم', 'لقد أحبّوا / أحببتَ'][p],
    plusquam: ['كنتُ قد أحببتُ', 'كنتَ قد أحببت / كنتِ قد أحببتِ', 'كان قد أحبّ / كانت قد أحبّت', 'كنا قد أحببنا', 'كنتم قد أحببتم', 'كانوا قد أحبّوا / كنتَ قد أحببت'][p],
    future1: ['سأحبّ', 'ستحبّ / ستحبّين', 'سيحبّ / ستحبّ', 'سنحبّ', 'ستحبّون', 'سيحبّون / ستحبّ'][p],
    future2: ['سأكون قد أحببتُ', 'ستكون قد أحببت / ستكونين قد أحببتِ', 'سيكون قد أحبّ / ستكون قد أحبّت', 'سنكون قد أحببنا', 'ستكونون قد أحببتم', 'سيكونون قد أحبّوا / ستكون قد أحببت'][p],
    // K II appears in an unreal apodosis; without the lam this row rendered
    // «لو كان ذلك ممكنًا، يودّ هذه المدينة» instead of a conditional clause.
    k2: ['لوددتُ', 'لوددتَ / لوددتِ', 'لودّ / لودّت', 'لوددنا', 'لوددتم', 'لودّوا / لوددتَ'][p],
    k2Perfect: ['كنتُ قد أحببتُ', 'كنتَ قد أحببت / كنتِ قد أحببتِ', 'كان قد أحبّ / كانت قد أحبّت', 'كنا قد أحببنا', 'كنتم قد أحببتم', 'كانوا قد أحبّوا / كنتَ قد أحببت'][p],
  }),
  wissen: (p) => ({
    present: ['أعرف', 'تعرف / تعرفين', 'يعرف / تعرف', 'نعرف', 'تعرفون', 'يعرفون / تعرف'][p],
    past: ['عرفتُ', 'عرفتَ / عرفتِ', 'عرف / عرفت', 'عرفنا', 'عرفتم', 'عرفوا / عرفتَ'][p],
    perfect: ['لقد عرفتُ', 'لقد عرفتَ / عرفتِ', 'لقد عرف / عرفت', 'لقد عرفنا', 'لقد عرفتم', 'لقد عرفوا / عرفتَ'][p],
    plusquam: ['كنتُ قد عرفتُ', 'كنتَ قد عرفت / كنتِ قد عرفتِ', 'كان قد عرف / كانت قد عرفت', 'كنا قد عرفنا', 'كنتم قد عرفتم', 'كانوا قد عرفوا / كنتَ قد عرفت'][p],
    future1: ['سأعرف', 'ستعرف / ستعرفين', 'سيعرف / ستعرف', 'سنعرف', 'ستعرفون', 'سيعرفون / ستعرف'][p],
    future2: ['سأكون قد عرفتُ', 'ستكون قد عرفت / ستكونين قد عرفتِ', 'سيكون قد عرف / ستكون قد عرفت', 'سنكون قد عرفنا', 'ستكونون قد عرفتم', 'سيكونون قد عرفوا / ستكون قد عرفت'][p],
    k2: ['لكنتُ أعرف', 'لكنتَ تعرف / لكنتِ تعرفين', 'لكان يعرف / لكانت تعرف', 'لكنا نعرف', 'لكنتم تعرفون', 'لكانوا يعرفون / لكنتَ تعرف'][p],
    k2Perfect: ['كنتُ قد عرفتُ', 'كنتَ قد عرفت / كنتِ قد عرفتِ', 'كان قد عرف / كانت قد عرفت', 'كنا قد عرفنا', 'كنتم قد عرفتم', 'كانوا قد عرفوا / كنتَ قد عرفت'][p],
  }),
}

/* ── The tense map ────────────────────────────────────────────────────── */

// Conditional clauses use the لام of the unreal consequence, rather than
// presenting an ordinary past fact. Leave alternatives such as «أودّ» alone.
function conditionalize(value: string): string {
  return value.split(' / ').map((part) => /^(كان|كنت|كنا|كنتم)/.test(part) ? `ل${part}` : part).join(' / ')
}

function specialTense(spec: ArSpec, tenseId: string, p: number): string {
  const s = SPECIALS[spec.special!](p)
  switch (tenseId) {
    case 'ind.praesens':
    case 'k1.praesens':
      return s.present
    case 'ind.perfekt':
    case 'k1.perfekt':
      return s.perfect.split(' / ').map((part) => part.startsWith('لقد ') ? part : `لقد ${part}`).join(' / ')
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
      return conditionalize(s.k2)
    case 'k2.plusquamperfekt':
    case 'k2.futur2':
      return conditionalize(s.k2Perfect)
    default:
      return s.present
  }
}

function normalTense(verb: Verb, spec: ArSpec, tenseId: string, p: number): string {
  const forms = formsFor(verb)
  const shape = SHAPES[p]
  const kanPast = KAN_PAST[p].split(' / ')
  const kanFuture = KAN_FUTURE[p].split(' / ')
  const laKan = LA_KAN[p].split(' / ')

  // Compose each gender/register variant before joining them. Combining two
  // slash-separated lists produces incomplete and mismatched clauses.
  const phrases = shape.keys.map((key, index) => {
    const past = withTail(forms.past[key], spec)
    const present = withTail(forms.pres[key], spec)
    switch (tenseId) {
      case 'ind.praeteritum':
        return past
      case 'ind.perfekt':
      case 'k1.perfekt':
        return `لقد ${past}`
      case 'ind.plusquamperfekt':
        return `${kanPast[index]} قد ${past}`
      case 'ind.futur1':
      case 'k1.futur1':
        return futureOf(present)
      case 'ind.futur2':
      case 'k1.futur2':
        return `${kanFuture[index]} قد ${past}`
      case 'k2.praeteritum':
      case 'k2.futur1':
        return `${laKan[index]} ${forms.pres[key]}${spec.tail ?? ''}`
      case 'k2.plusquamperfekt':
      case 'k2.futur2':
        return `${laKan[index]} قد ${past}`
      default:
        return present
    }
  })
  return [...new Set(phrases)].join(' / ')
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
  // The imperative card has no object to complete a prepositional tail
  // ("انجح في!", "صل إلى!"). Keep the bare imperative; the full tail belongs
  // to the conjugated examples, where the complement is present.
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
    if (tenseId.endsWith('futur2') && (words.at(-1) === 'haben' || words.at(-1) === 'sein')) {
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
