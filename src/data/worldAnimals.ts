import type { WorldAnimal } from '../lib/worldTypes'

/**
 * The bestiary: 120 animals a learner meets in German homes, farms, forests,
 * skies, waters and gardens. Each entry carries the article it really takes
 * (der, die or das) plus its plural, the animal group it belongs to and the
 * kind that tells a pet from a bird of prey, a reptile from an insect.
 *
 * Animals are grouped into six plates and sorted by the German name inside
 * each plate (umlauts counted as a/o/u). `de` never carries its article.
 * `say` writes the German pronunciation in vocalised Arabic letters with
 * the same fixed system the pronunciation key explains; `plural` is left
 * out where singular and plural are the same word.
 */
export const WORLD_ANIMALS: WorldAnimal[] = [
  // ── حيوانات البيت والمزرعة ────────────────────────────────────────────────
  {
    de: 'Esel', ar: 'حمار', say: 'إِيزِل', article: 'der',
    family: 'المجموعة الخيلية', familyDe: 'Pferde', kind: 'ثديي أليف للعمل',
    note: 'يُستخدم في النقل والركوب؛ الأنثى Eselin، والصغير Fohlen.', group: 'petsFarm',
  },
  {
    de: 'Ferkel', ar: 'خنزير صغير', say: 'فِرْكِل', article: 'das',
    family: 'المجموعة الخنزيرية', familyDe: 'Schweine', kind: 'صغير الخنزير',
    note: 'صغير الخنزير؛ الأنثى Sau والذكر Eber.', group: 'petsFarm',
  },
  {
    de: 'Gans', ar: 'إوزة', say: 'غَانْس', article: 'die', plural: 'Gänse',
    family: 'المجموعة البطية', familyDe: 'Entenvögel', kind: 'طائر مزرعة',
    note: 'الذكر Gänserich أو Ganter.', group: 'petsFarm',
  },
  {
    de: 'Hahn', ar: 'ديك', say: 'هَان', article: 'der', plural: 'Hähne',
    family: 'المجموعة التدرجية', familyDe: 'Hühnervögel', kind: 'طائر مزرعة',
    note: 'ذكر الدجاج؛ يصيح في الصباح: krähen.', group: 'petsFarm',
  },
  {
    de: 'Henne', ar: 'دجاجة بيّاضة', say: 'هِنِه', article: 'die', plural: 'Hennen',
    family: 'المجموعة التدرجية', familyDe: 'Hühnervögel', kind: 'طائر مزرعة بيّاض',
    note: 'أنثى الدجاج البالغة؛ Huhn اسم النوع عامةً، وHenne الأنثى.', group: 'petsFarm',
  },
  {
    de: 'Huhn', ar: 'دجاجة', say: 'هُون', article: 'das', plural: 'Hühner',
    family: 'المجموعة التدرجية', familyDe: 'Hühnervögel', kind: 'طائر مزرعة',
    note: 'اسم النوع عامةً؛ الذكر Hahn والأنثى Henne.', group: 'petsFarm',
  },
  {
    de: 'Hund', ar: 'كلب', say: 'هُونْد', article: 'der', plural: 'Hunde',
    family: 'المجموعة الكلبية', familyDe: 'Hunde', kind: 'ثديي أليف وفيّ',
    note: 'الأنثى Hündin، والصغير Welpe؛ من أشهر كلمات الحياة اليومية.', group: 'petsFarm',
  },
  {
    de: 'Kalb', ar: 'عجل', say: 'كَالْب', article: 'das', plural: 'Kälber',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'صغير البقرة',
    note: 'صغير البقرة؛ الأنثى Kuh والذكر Stier.', group: 'petsFarm',
  },
  {
    de: 'Kaninchen', ar: 'أرنب', say: 'كَنِينْشِين', article: 'das',
    family: 'المجموعة الأرنبية', familyDe: 'Hasen', kind: 'ثديي أليف',
    note: 'الأرنب المستأنس؛ لا تخلطه مع Feldhase (الأرنب البري)؛ الجمع يبقى Kaninchen.', group: 'petsFarm',
  },
  {
    de: 'Kater', ar: 'قط ذكر', say: 'كَاتَر', article: 'der',
    family: 'المجموعة السنورية', familyDe: 'Katzen', kind: 'ثديي أليف',
    note: 'ذكر القطة؛ المؤنث Katze، والصغير Kätzchen.', group: 'petsFarm',
  },
  {
    de: 'Katze', ar: 'قطة', say: 'كَاتْسِه', article: 'die', plural: 'Katzen',
    family: 'المجموعة السنورية', familyDe: 'Katzen', kind: 'ثديي أليف',
    note: 'الذكر Kater، والصغير Kätzchen.', group: 'petsFarm',
  },
  {
    de: 'Kuh', ar: 'بقرة', say: 'كُو', article: 'die', plural: 'Kühe',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'ثديي مزرعة لبون',
    note: 'الأنثى البالغة من البقر؛ صغيرها Kalb.', group: 'petsFarm',
  },
  {
    de: 'Lamm', ar: 'حمل', say: 'لَام', article: 'das', plural: 'Lämmer',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'صغير الخروف',
    note: 'صغير الخروف؛ الأنثى Schaf والذكر Bock أو Widder.', group: 'petsFarm',
  },
  {
    de: 'Meerschweinchen', ar: 'خنزير غينيا', say: 'مِيرْشْفَايْنْشِين', article: 'das',
    family: 'المجموعة الكابيائية', familyDe: 'Meerschweinchen', kind: 'ثديي أليف',
    note: 'حيوان بيتي هادئ؛ المفرد والجمع Meerschweinchen.', group: 'petsFarm',
  },
  {
    de: 'Pferd', ar: 'حصان', say: 'بْفِيرْد', article: 'das', plural: 'Pferde',
    family: 'المجموعة الخيلية', familyDe: 'Pferde', kind: 'ثديي أليف للركوب',
    note: 'الذكر Hengst، والأنثى Stute، والصغير Fohlen.', group: 'petsFarm',
  },
  {
    de: 'Schaf', ar: 'خروف', say: 'شَاف', article: 'das', plural: 'Schafe',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'ثديي مزرعة صوفي',
    note: 'الذكر Bock أو Widder، والصغير Lamm.', group: 'petsFarm',
  },
  {
    de: 'Schwein', ar: 'خنزير', say: 'شْفَايْن', article: 'das', plural: 'Schweine',
    family: 'المجموعة الخنزيرية', familyDe: 'Schweine', kind: 'ثديي مزرعة',
    note: 'الذكر Eber والأنثى Sau والصغير Ferkel؛ وتُستعمل Schwein في الشتائم الخفيفة أيضًا.', group: 'petsFarm',
  },
  {
    de: 'Stier', ar: 'ثور', say: 'شْتِير', article: 'der', plural: 'Stiere',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'ثديي مزرعة',
    note: 'ذكر البقر؛ الأنثى Kuh والصغير Kalb.', group: 'petsFarm',
  },
  {
    de: 'Truthahn', ar: 'ديك رومي', say: 'تْرُوتْهَان', article: 'der', plural: 'Truthähne',
    family: 'المجموعة التدرجية', familyDe: 'Hühnervögel', kind: 'طائر مزرعة',
    note: 'الأنثى Pute؛ ويُسمى النوع عمومًا Pute أو Truthuhn.', group: 'petsFarm',
  },
  {
    de: 'Welpe', ar: 'جرو', say: 'فِلْبِه', article: 'der', plural: 'Welpen',
    family: 'المجموعة الكلبية', familyDe: 'Hunde', kind: 'صغير الكلب',
    note: 'صغير الكلب حتى بلوغه نحو سنة.', group: 'petsFarm',
  },
  {
    de: 'Ziege', ar: 'ماعز', say: 'تْسِيغِه', article: 'die', plural: 'Ziegen',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'ثديي مزرعة',
    note: 'الذكر Ziegenbock، والصغير Kitz.', group: 'petsFarm',
  },
  {
    de: 'Ziegenbock', ar: 'تيس', say: 'تْسِيغِنْبُوك', article: 'der', plural: 'Ziegenböcke',
    family: 'المجموعة البقرية', familyDe: 'Hornträger', kind: 'ثديي مزرعة',
    note: 'ذكر الماعز؛ والمؤنث Ziege.', group: 'petsFarm',
  },

  // ── الثدييات البرية ───────────────────────────────────────────────────────
  {
    de: 'Affe', ar: 'قرد', say: 'أَفِه', article: 'der', plural: 'Affen',
    family: 'المجموعة القردية', familyDe: 'Affen', kind: 'ثديي بري اجتماعي',
    note: 'اسم عام لكل القردة؛ والأنثى Affenweibchen، والصغير Affenjunge.', group: 'wildMammals',
  },
  {
    de: 'Bär', ar: 'دب', say: 'بِير', article: 'der', plural: 'Bären',
    family: 'المجموعة الدبية', familyDe: 'Bären', kind: 'ثديي بري مفترس',
    note: 'منه Braunbär (الدب البني) وEisbär (الدب القطبي).', group: 'wildMammals',
  },
  {
    de: 'Dachs', ar: 'غرير', say: 'دَاكْس', article: 'der', plural: 'Dachse',
    family: 'المجموعة العرسية', familyDe: 'Marder', kind: 'ثديي بري ليلي',
    note: 'يحفر جحرًا واسعًا يُسمى Dachsbau.', group: 'wildMammals',
  },
  {
    de: 'Eichhörnchen', ar: 'سنجاب', say: 'أَيْشْهُورْنْشِين', article: 'das',
    family: 'المجموعة السنجابية', familyDe: 'Eichhörnchen', kind: 'ثديي بري متسلق',
    note: 'يتغذى على الجوز والبندق؛ المفرد والجمع Eichhörnchen.', group: 'wildMammals',
  },
  {
    de: 'Elefant', ar: 'فيل', say: 'إِيلِفَانْت', article: 'der', plural: 'Elefanten',
    family: 'المجموعة الفيلية', familyDe: 'Elefanten', kind: 'ثديي بري ضخم',
    note: 'الأنثى Elefantin، والصغير Elefantenkalb.', group: 'wildMammals',
  },
  {
    de: 'Feldhase', ar: 'أرنب بري', say: 'فِلْتْهَازِه', article: 'der', plural: 'Feldhasen',
    family: 'المجموعة الأرنبية', familyDe: 'Hasen', kind: 'ثديي بري سريع',
    note: 'يختلف عن Kaninchen (الأرنب المستأنس).', group: 'wildMammals',
  },
  {
    de: 'Fledermaus', ar: 'خفاش', say: 'فْلِيدَرْمَاوْس', article: 'die', plural: 'Fledermäuse',
    family: 'المجموعة الخفاشية', familyDe: 'Fledermäuse', kind: 'ثديي بري يطير',
    note: 'يطير ليلًا ويهتدي بالصدى.', group: 'wildMammals',
  },
  {
    de: 'Fuchs', ar: 'ثعلب', say: 'فُوكْس', article: 'der', plural: 'Füchse',
    family: 'المجموعة الكلبية', familyDe: 'Hunde', kind: 'ثديي بري مفترس',
    note: 'منه Rotfuchs (الثعلب الأحمر)؛ والأنثى Füchsin.', group: 'wildMammals',
  },
  {
    de: 'Giraffe', ar: 'زرافة', say: 'غِيرَافِه', article: 'die', plural: 'Giraffen',
    family: 'المجموعة الزرافية', familyDe: 'Giraffen', kind: 'ثديي بري طويل',
    note: 'أطول حيوان بري.', group: 'wildMammals',
  },
  {
    de: 'Hirsch', ar: 'أيل', say: 'هِرْش', article: 'der', plural: 'Hirsche',
    family: 'المجموعة الأيلية', familyDe: 'Hirsche', kind: 'ثديي بري مجتر',
    note: 'الأنثى Hirschkuh، والصغير Kitz؛ ومنه Rothirsch.', group: 'wildMammals',
  },
  {
    de: 'Igel', ar: 'قنفذ', say: 'إِيغِل', article: 'der',
    family: 'المجموعة القنفذية', familyDe: 'Igel', kind: 'ثديي بري شوكي',
    note: 'يلتف عند الخطر؛ المفرد والجمع Igel.', group: 'wildMammals',
  },
  {
    de: 'Känguru', ar: 'كنغر', say: 'كِنْغُورُو', article: 'das', plural: 'Kängurus',
    family: 'المجموعة الكنغرية', familyDe: 'Kängurus', kind: 'ثديي بري قافز',
    note: 'يحمل صغيره في جراب.', group: 'wildMammals',
  },
  {
    de: 'Löwe', ar: 'أسد', say: 'لُوفِه', article: 'der', plural: 'Löwen',
    family: 'المجموعة السنورية', familyDe: 'Katzen', kind: 'ثديي بري مفترس',
    note: 'الأنثى Löwin، والصغير Löwenjunge؛ يُلقب بملك الحيوانات.', group: 'wildMammals',
  },
  {
    de: 'Luchs', ar: 'وشق', say: 'لُوكْس', article: 'der', plural: 'Luchse',
    family: 'المجموعة السنورية', familyDe: 'Katzen', kind: 'ثديي بري مفترس', group: 'wildMammals',
  },
  {
    de: 'Maulwurf', ar: 'خلد', say: 'مَاوْلْفُورْف', article: 'der', plural: 'Maulwürfe',
    family: 'المجموعة الطوبنية', familyDe: 'Maulwürfe', kind: 'ثديي بري حفّار', group: 'wildMammals',
  },
  {
    de: 'Maus', ar: 'فأر', say: 'مَاوْس', article: 'die', plural: 'Mäuse',
    family: 'المجموعة الفأرية', familyDe: 'Langschwanzmäuse', kind: 'ثديي بري صغير',
    note: 'الذكر Mäuserich، وصغيره Jungmaus (وMäuschen تصغير تحبّب).', group: 'wildMammals',
  },
  {
    de: 'Nashorn', ar: 'وحيد القرن', say: 'نَاسْهُورْن', article: 'das', plural: 'Nashörner',
    family: 'المجموعة الكركدنية', familyDe: 'Nashörner', kind: 'ثديي بري ضخم', group: 'wildMammals',
  },
  {
    de: 'Reh', ar: 'يحمور', say: 'رِيه', article: 'das', plural: 'Rehe',
    family: 'المجموعة الأيلية', familyDe: 'Hirsche', kind: 'ثديي بري مجتر',
    note: 'أصغر أنواع الأيل في أوروبا؛ الأنثى Ricke والصغير Kitz.', group: 'wildMammals',
  },
  {
    de: 'Rentier', ar: 'رنة', say: 'رِينْتِير', article: 'das', plural: 'Rentiere',
    family: 'المجموعة الأيلية', familyDe: 'Hirsche', kind: 'ثديي بري مجتر',
    note: 'ترتبط بعيد الميلاد.', group: 'wildMammals',
  },
  {
    de: 'Tiger', ar: 'نمر', say: 'تِيغَر', article: 'der',
    family: 'المجموعة السنورية', familyDe: 'Katzen', kind: 'ثديي بري مفترس',
    note: 'أكبر السنوريات؛ المفرد والجمع Tiger، والأنثى Tigerin.', group: 'wildMammals',
  },
  {
    de: 'Waschbär', ar: 'راكون', say: 'فَاشْبِير', article: 'der', plural: 'Waschbären',
    family: 'المجموعة الراكونية', familyDe: 'Kleinbären', kind: 'ثديي بري ليلي',
    note: 'يُرى في المدن الألمانية ليلًا بحثًا عن الطعام.', group: 'wildMammals',
  },
  {
    de: 'Wildschwein', ar: 'خنزير بري', say: 'فِلْتْشْفَايْن', article: 'das', plural: 'Wildschweine',
    family: 'المجموعة الخنزيرية', familyDe: 'Schweine', kind: 'ثديي بري',
    note: 'الذكر Keiler، والأنثى Bache، والصغير Frischling.', group: 'wildMammals',
  },
  {
    de: 'Wolf', ar: 'ذئب', say: 'فُولْف', article: 'der', plural: 'Wölfe',
    family: 'المجموعة الكلبية', familyDe: 'Hunde', kind: 'ثديي بري مفترس',
    note: 'الأنثى Wölfin، والصغير Wolfswelpe.', group: 'wildMammals',
  },
  {
    de: 'Zebra', ar: 'حمار وحشي', say: 'تْسِيبْرَا', article: 'das', plural: 'Zebras',
    family: 'المجموعة الخيلية', familyDe: 'Pferde', kind: 'ثديي بري سريع', group: 'wildMammals',
  },

  // ── الطيور ────────────────────────────────────────────────────────────────
  {
    de: 'Adler', ar: 'عقاب', say: 'أَدْلَر', article: 'der',
    family: 'المجموعة البازية', familyDe: 'Habichtartige', kind: 'طائر جارح نهاري',
    note: 'المفرد والجمع Adler؛ ومنه Steinadler (العقاب الذهبي).', group: 'birds',
  },
  {
    de: 'Amsel', ar: 'شحرور', say: 'أَمْزِل', article: 'die', plural: 'Amseln',
    family: 'المجموعة الشحرورية', familyDe: 'Drosseln', kind: 'طائر مغرد',
    note: 'الذكر أسود والأنثى بنية؛ يغرد في الحدائق والمدن.', group: 'birds',
  },
  {
    de: 'Elster', ar: 'عقعق', say: 'إِلْسْتَر', article: 'die', plural: 'Elstern',
    family: 'المجموعة الغرابية', familyDe: 'Rabenvögel', kind: 'طائر ذكي',
    note: 'يُعرف بلمعان ريشه الأسود والأبيض وحبه للأشياء اللامعة.', group: 'birds',
  },
  {
    de: 'Ente', ar: 'بطة', say: 'إِنْتِه', article: 'die', plural: 'Enten',
    family: 'المجموعة البطية', familyDe: 'Entenvögel', kind: 'طائر مائي',
    note: 'الذكر Erpel، والصغير Entenküken؛ تسبح في البرك والأنهار.', group: 'birds',
  },
  {
    de: 'Eule', ar: 'بومة', say: 'أُويْلِه', article: 'die', plural: 'Eulen',
    family: 'المجموعة البومية', familyDe: 'Eulen', kind: 'طائر جارح ليلي',
    note: 'تنشط ليلًا؛ ومنها Uhu (البومة القرناء).', group: 'birds',
  },
  {
    de: 'Falke', ar: 'صقر', say: 'فَالْكِه', article: 'der', plural: 'Falken',
    family: 'المجموعة الصقرية', familyDe: 'Falken', kind: 'طائر جارح نهاري',
    note: 'يُدرَّب في الصيد.', group: 'birds',
  },
  {
    de: 'Habicht', ar: 'باز', say: 'هَابِشْت', article: 'der', plural: 'Habichte',
    family: 'المجموعة البازية', familyDe: 'Habichtartige', kind: 'طائر جارح نهاري',
    note: 'يصطاد الطيور الصغيرة.', group: 'birds',
  },
  {
    de: 'Krähe', ar: 'غراب', say: 'كْرِيهِه', article: 'die', plural: 'Krähen',
    family: 'المجموعة الغرابية', familyDe: 'Rabenvögel', kind: 'طائر ذكي',
    note: 'منه Rabenkrähe وNebelkrähe.', group: 'birds',
  },
  {
    de: 'Kuckuck', ar: 'وقواق', say: 'كُوكُوك', article: 'der', plural: 'Kuckucke',
    family: 'المجموعة الوقواقية', familyDe: 'Kuckucke', kind: 'طائر مهاجر',
    note: 'يضع بيضه في أعشاش طيور أخرى؛ وصوته هو اسمه: kuckuck.', group: 'birds',
  },
  {
    de: 'Meise', ar: 'قرقف', say: 'مَايْزِه', article: 'die', plural: 'Meisen',
    family: 'المجموعة القرقفية', familyDe: 'Meisen', kind: 'طائر مغرد',
    note: 'منه Blaumeise وKohlmeise.', group: 'birds',
  },
  {
    de: 'Möwe', ar: 'نورس', say: 'مُوفِه', article: 'die', plural: 'Möwen',
    family: 'المجموعة النورسية', familyDe: 'Möwen', kind: 'طائر بحري',
    note: 'يتبع السفن في الموانئ.', group: 'birds',
  },
  {
    de: 'Nachtigall', ar: 'عندليب', say: 'نَاخْتِيغَال', article: 'die', plural: 'Nachtigallen',
    family: 'المجموعة الخاطفة للذباب', familyDe: 'Fliegenschnäpper', kind: 'طائر مغرد',
    note: 'معروف بغنائه في الليل.', group: 'birds',
  },
  {
    de: 'Papagei', ar: 'ببغاء', say: 'بَابَاغَايْ', article: 'der', plural: 'Papageien',
    family: 'المجموعة الببغاوية', familyDe: 'Papageien', kind: 'طائر زينة',
    note: 'يعيش طويلًا ويقلّد الكلام.', group: 'birds',
  },
  {
    de: 'Pfau', ar: 'طاووس', say: 'بْفَاو', article: 'der', plural: 'Pfauen',
    family: 'المجموعة التدرجية', familyDe: 'Hühnervögel', kind: 'طائر زينة',
    note: 'يفرد ذيله الأخضر والأزرق؛ الأنثى Pfauhenne.', group: 'birds',
  },
  {
    de: 'Pinguin', ar: 'بطريق', say: 'بِنْغُوِين', article: 'der', plural: 'Pinguine',
    family: 'المجموعة البطريقية', familyDe: 'Pinguine', kind: 'طائر بحري',
    note: 'لا يطير لكنه يسبح جيدًا.', group: 'birds',
  },
  {
    de: 'Reiher', ar: 'بلشون', say: 'رَايْهَر', article: 'der',
    family: 'المجموعة البلشونية', familyDe: 'Reiher', kind: 'طائر مائي',
    note: 'يقف طويلًا في الماء لصيد السمك؛ المفرد والجمع Reiher.', group: 'birds',
  },
  {
    de: 'Rotkehlchen', ar: 'أبو الحمراء', say: 'رُوتْكِيلْشِين', article: 'das',
    family: 'المجموعة الخاطفة للذباب', familyDe: 'Fliegenschnäpper', kind: 'طائر مغرد',
    note: 'صدره أحمر برتقالي؛ المفرد والجمع Rotkehlchen.', group: 'birds',
  },
  {
    de: 'Schwalbe', ar: 'سنونو', say: 'شْفَالْبِه', article: 'die', plural: 'Schwalben',
    family: 'المجموعة السنونوية', familyDe: 'Schwalben', kind: 'طائر مهاجر',
    note: 'يظهر في الربيع ويبني عشه تحت السقف.', group: 'birds',
  },
  {
    de: 'Schwan', ar: 'بجعة', say: 'شْفَان', article: 'der', plural: 'Schwäne',
    family: 'المجموعة البطية', familyDe: 'Entenvögel', kind: 'طائر مائي',
    note: 'ترتبط بحكايات الأطفال.', group: 'birds',
  },
  {
    de: 'Spatz', ar: 'عصفور دوري', say: 'شْبَاتْس', article: 'der', plural: 'Spatzen',
    family: 'المجموعة العصفورية', familyDe: 'Sperlinge', kind: 'طائر مغرد',
    note: 'عصفور المدن والقرى؛ يُسمى أيضًا Sperling.', group: 'birds',
  },
  {
    de: 'Specht', ar: 'نقّار الخشب', say: 'شْبِشْت', article: 'der', plural: 'Spechte',
    family: 'المجموعة النقارية', familyDe: 'Spechte', kind: 'طائر متسلق',
    note: 'ينقر جذوع الأشجار بحثًا عن الحشرات.', group: 'birds',
  },
  {
    de: 'Storch', ar: 'لقلق', say: 'شْتُورْش', article: 'der', plural: 'Störche',
    family: 'المجموعة اللقلقية', familyDe: 'Störche', kind: 'طائر مهاجر',
    note: 'رمز الولادة في الحكايات الألمانية؛ ومنه Weißstorch.', group: 'birds',
  },
  {
    de: 'Taube', ar: 'حمامة', say: 'تَاوْبِه', article: 'die', plural: 'Tauben',
    family: 'المجموعة الحمامية', familyDe: 'Tauben', kind: 'طائر مسالم',
    note: 'تشتهر بحمل الرسائل قديمًا.', group: 'birds',
  },
  {
    de: 'Vogel', ar: 'طائر', say: 'فُوغِل', article: 'der', plural: 'Vögel',
    family: 'المجموعة الطيرية', familyDe: 'Vögel', kind: 'طائر',
    note: 'اسم عام لكل الطيور؛ من أمثلتها في هذه الصفحة Adler وMeise.', group: 'birds',
  },

  // ── الزواحف والبرمائيات ───────────────────────────────────────────────────
  {
    de: 'Alligator', ar: 'قاطور', say: 'أَلِيغَاتُور', article: 'der', plural: 'Alligatoren',
    family: 'المجموعة القاطورية', familyDe: 'Alligatoren', kind: 'زاحف مائي مفترس',
    note: 'قريب من التمساح لكنه أصغر.', group: 'reptilesAmphibians',
  },
  {
    de: 'Axolotl', ar: 'أكسولوتل', say: 'أَكْسُولُوتْل', article: 'der',
    family: 'المجموعة السمندرية المائية', familyDe: 'Querzahnmolche', kind: 'برمائي مائي',
    note: 'يعيش في الماء ويستطيع تجديد أعضائه؛ يُسمى أيضًا عفريت الماء؛ المفرد والجمع Axolotl.', group: 'reptilesAmphibians',
  },
  {
    de: 'Chamäleon', ar: 'حرباء', say: 'كَامِيلِيُون', article: 'das', plural: 'Chamäleons',
    family: 'المجموعة الحرباوية', familyDe: 'Chamäleons', kind: 'زاحف متسلق',
    note: 'تغيّر لونها وتحرك عينيها كلًّا على حدة.', group: 'reptilesAmphibians',
  },
  {
    de: 'Echse', ar: 'سحلية', say: 'إِكْسِه', article: 'die', plural: 'Echsen',
    family: 'المجموعة السحلية', familyDe: 'Echsen', kind: 'زاحف حرشفي',
    note: 'اسم عام للسحالي؛ ومنها Eidechse.', group: 'reptilesAmphibians',
  },
  {
    de: 'Feuersalamander', ar: 'سمندل النار', say: 'فُويَرْزَالَامَانْدَر', article: 'der',
    family: 'المجموعة السمندرية', familyDe: 'Salamander', kind: 'برمائي سام',
    note: 'أسود ببقع صفراء؛ جلده سام؛ المفرد والجمع Feuersalamander.', group: 'reptilesAmphibians',
  },
  {
    de: 'Frosch', ar: 'ضفدع', say: 'فْرُوش', article: 'der', plural: 'Frösche',
    family: 'المجموعة الضفدعية', familyDe: 'Frösche', kind: 'برمائي قافز', group: 'reptilesAmphibians',
  },
  {
    de: 'Krokodil', ar: 'تمساح', say: 'كْرُوكُودِيل', article: 'das', plural: 'Krokodile',
    family: 'المجموعة التمساحية', familyDe: 'Krokodile', kind: 'زاحف مائي مفترس', group: 'reptilesAmphibians',
  },
  {
    de: 'Kröte', ar: 'علجوم', say: 'كْرُوتِه', article: 'die', plural: 'Kröten',
    family: 'المجموعة العلجومية', familyDe: 'Kröten', kind: 'برمائي يزحف',
    note: 'جلده خشن ويزحف أكثر مما يقفز؛ ومنه Erdkröte.', group: 'reptilesAmphibians',
  },
  {
    de: 'Laubfrosch', ar: 'ضفدع شجري', say: 'لَاوْبْفْرُوش', article: 'der', plural: 'Laubfrösche',
    family: 'المجموعة الضفدعية الشجرية', familyDe: 'Laubfrösche', kind: 'برمائي متسلق',
    note: 'يعيش على الأشجار وله وسادات لاصقة في أطرافه.', group: 'reptilesAmphibians',
  },
  {
    de: 'Molch', ar: 'سمندل مائي', say: 'مُولْخ', article: 'der', plural: 'Molche',
    family: 'المجموعة السمندرية', familyDe: 'Salamander', kind: 'برمائي ذو ذيل',
    note: 'يقضي حياته في الماء والبر؛ ومنه Bergmolch.', group: 'reptilesAmphibians',
  },
  {
    de: 'Ringelnatter', ar: 'ثعبان العشب', say: 'رِينْغِلْنَاتَر', article: 'die', plural: 'Ringelnattern',
    family: 'المجموعة الأحناش', familyDe: 'Nattern', kind: 'زاحف غير سام',
    note: 'ثعبان غير سام يسبح جيدًا؛ له حلقتان صفراوان خلف الرأس.', group: 'reptilesAmphibians',
  },
  {
    de: 'Schildkröte', ar: 'سلحفاة', say: 'شِلْتْكْرُوتِه', article: 'die', plural: 'Schildkröten',
    family: 'المجموعة السلحفائية', familyDe: 'Schildkröten', kind: 'زاحف بطيء',
    note: 'تعيش طويلًا؛ ومنها Meeresschildkröte.', group: 'reptilesAmphibians',
  },
  {
    de: 'Schlange', ar: 'ثعبان', say: 'شْلَانْغِه', article: 'die', plural: 'Schlangen',
    family: 'المجموعة الثعبانية', familyDe: 'Schlangen', kind: 'زاحف بلا أطراف',
    note: 'اسم عام لكل الثعابين؛ ومنها Viper.', group: 'reptilesAmphibians',
  },
  {
    de: 'Viper', ar: 'أفعى', say: 'فِيبَر', article: 'die', plural: 'Vipern',
    family: 'المجموعة الأفاعية', familyDe: 'Vipern', kind: 'زاحف سام',
    note: 'أفعى سامة؛ ومنها Kreuzotter (الأفعى الشائعة في ألمانيا).', group: 'reptilesAmphibians',
  },

  // ── الأسماك والكائنات المائية ─────────────────────────────────────────────
  {
    de: 'Aal', ar: 'أنقليس', say: 'آلْ', article: 'der', plural: 'Aale',
    family: 'المجموعة الأنقليسية', familyDe: 'Aale', kind: 'سمكة طويلة',
    note: 'سمك طويل يشبه الثعبان؛ ومنه Räucheraal (أنقليس مدخّن).', group: 'fishWater',
  },
  {
    de: 'Delfin', ar: 'دلفين', say: 'دِلْفِين', article: 'der', plural: 'Delfine',
    family: 'المجموعة الدلفينية', familyDe: 'Delfine', kind: 'ثديي مائي ذكي',
    note: 'يعيش في جماعات؛ وتُكتب أيضًا Delphin.', group: 'fishWater',
  },
  {
    de: 'Forelle', ar: 'تروتة', say: 'فُورِيلِه', article: 'die', plural: 'Forellen',
    family: 'المجموعة السلمونية', familyDe: 'Lachsfische', kind: 'سمكة نهرية',
    note: 'سمكة مياه عذبة باردة؛ ومنها Bachforelle.', group: 'fishWater',
  },
  {
    de: 'Goldfisch', ar: 'سمكة ذهبية', say: 'غُولْتْفِش', article: 'der', plural: 'Goldfische',
    family: 'المجموعة الشبوطية', familyDe: 'Karpfenfische', kind: 'سمكة زينة', group: 'fishWater',
  },
  {
    de: 'Hai', ar: 'قرش', say: 'هَايْ', article: 'der', plural: 'Haie',
    family: 'المجموعة القرشية', familyDe: 'Haie', kind: 'سمكة مفترسة',
    note: 'منه Weißer Hai (القرش الأبيض).', group: 'fishWater',
  },
  {
    de: 'Hecht', ar: 'بايك', say: 'هِشْت', article: 'der', plural: 'Hechte',
    family: 'المجموعة البايكية', familyDe: 'Hechte', kind: 'سمكة نهرية مفترسة',
    note: 'فمه طويل مميز.', group: 'fishWater',
  },
  {
    de: 'Hering', ar: 'رنجة', say: 'هِيرِينْغ', article: 'der', plural: 'Heringe',
    family: 'المجموعة الرنكية', familyDe: 'Heringe', kind: 'سمكة بحرية',
    note: 'تُؤكل مملحة ومدخّنة؛ ومنها Bismarckhering.', group: 'fishWater',
  },
  {
    de: 'Karpfen', ar: 'شبوط', say: 'كَارْبْفِن', article: 'der',
    family: 'المجموعة الشبوطية', familyDe: 'Karpfenfische', kind: 'سمكة مياه عذبة',
    note: 'من أشهر أسماك البرك؛ المفرد والجمع Karpfen.', group: 'fishWater',
  },
  {
    de: 'Krabbe', ar: 'سلطعون', say: 'كْرَابِه', article: 'die', plural: 'Krabben',
    family: 'المجموعة السلطعونية', familyDe: 'Krabben', kind: 'حيوان قشري بحري', group: 'fishWater',
  },
  {
    de: 'Lachs', ar: 'سلمون', say: 'لَاكْس', article: 'der', plural: 'Lachse',
    family: 'المجموعة السلمونية', familyDe: 'Lachsfische', kind: 'سمكة مهاجرة',
    note: 'يصعد الأنهار للتفريخ؛ ومنه Räucherlachs.', group: 'fishWater',
  },
  {
    de: 'Qualle', ar: 'قنديل البحر', say: 'كْفَالِه', article: 'die', plural: 'Quallen',
    family: 'المجموعة القنديلية', familyDe: 'Quallen', kind: 'كائن بحري لاسع',
    note: 'جسمه شفاف ولامس.', group: 'fishWater',
  },
  {
    de: 'Robbe', ar: 'فقمة', say: 'رُوبِه', article: 'die', plural: 'Robben',
    family: 'المجموعة الفقمية', familyDe: 'Robben', kind: 'ثديي مائي',
    note: 'تسبح برشاقة؛ ومنها Seehund (الفقمة الشائعة).', group: 'fishWater',
  },
  {
    de: 'Tintenfisch', ar: 'حبّار', say: 'تِينْتِنْفِش', article: 'der', plural: 'Tintenfische',
    family: 'المجموعة الرأسقدمية', familyDe: 'Kopffüßer', kind: 'كائن بحري ذو أذرع',
    note: 'يطلق حبرًا للدفاع عن نفسه؛ ومنه Oktopus.', group: 'fishWater',
  },
  {
    de: 'Wal', ar: 'حوت', say: 'فَال', article: 'der', plural: 'Wale',
    family: 'المجموعة الحوتية', familyDe: 'Wale', kind: 'ثديي بحري ضخم',
    note: 'أكبر حيوانات الأرض؛ ومنه Blauwal (الحوت الأزرق).', group: 'fishWater',
  },

  // ── الحشرات واللافقاريات ─────────────────────────────────────────────────
  {
    de: 'Ameise', ar: 'نملة', say: 'أَمَايْزِه', article: 'die', plural: 'Ameisen',
    family: 'المجموعة النملية', familyDe: 'Ameisen', kind: 'حشرة اجتماعية',
    note: 'تعيش في مستعمرات.', group: 'insects',
  },
  {
    de: 'Biene', ar: 'نحلة', say: 'بِينِه', article: 'die', plural: 'Bienen',
    family: 'المجموعة النحلية', familyDe: 'Bienen', kind: 'حشرة منتجة للعسل',
    note: 'تنتج العسل وتلقّح الأزهار؛ ومنها Honigbiene.', group: 'insects',
  },
  {
    de: 'Fliege', ar: 'ذبابة', say: 'فْلِيغِه', article: 'die', plural: 'Fliegen',
    family: 'المجموعة الذبابية', familyDe: 'Fliegen', kind: 'حشرة طائرة',
    note: 'حشرة سريعة؛ ومنها Stubenfliege (ذبابة المنزل).', group: 'insects',
  },
  {
    de: 'Floh', ar: 'برغوث', say: 'فْلُو', article: 'der', plural: 'Flöhe',
    family: 'المجموعة البرغوثية', familyDe: 'Flöhe', kind: 'حشرة طفيلية',
    note: 'يقفز بين الحيوانات؛ ومنه Flohmarkt (سوق المستعمل) حرفيًا «سوق البراغيث».', group: 'insects',
  },
  {
    de: 'Grille', ar: 'جدجد', say: 'غْرِيلِه', article: 'die', plural: 'Grillen',
    family: 'المجموعة الجدجدية', familyDe: 'Grillen', kind: 'حشرة مغردة',
    note: 'يغرد في الليل بصوت متكرر.', group: 'insects',
  },
  {
    de: 'Heuschrecke', ar: 'جرادة', say: 'هُويْشْرِكِه', article: 'die', plural: 'Heuschrecken',
    family: 'المجموعة الجرادية', familyDe: 'Heuschrecken', kind: 'حشرة قافزة',
    note: 'منها Wanderheuschrecke (الجراد المهاجر).', group: 'insects',
  },
  {
    de: 'Hummel', ar: 'طنانة', say: 'هُومِل', article: 'die', plural: 'Hummeln',
    family: 'المجموعة النحلية', familyDe: 'Bienen', kind: 'حشرة ملقحة',
    note: 'نحلة كبيرة مغطاة بالوبر تصدر طنينًا.', group: 'insects',
  },
  {
    de: 'Käfer', ar: 'خنفساء', say: 'كِيفَر', article: 'der',
    family: 'المجموعة الخنفسائية', familyDe: 'Käfer', kind: 'حشرة ذات غلاف صلب',
    note: 'المفرد والجمع Käfer.', group: 'insects',
  },
  {
    de: 'Kakerlake', ar: 'صرصور', say: 'كَاكَرْلَاكِه', article: 'die', plural: 'Kakerlaken',
    family: 'المجموعة الصرصورية', familyDe: 'Schaben', kind: 'حشرة منزلية',
    note: 'يُسمى أيضًا Küchenschabe.', group: 'insects',
  },
  {
    de: 'Laus', ar: 'قملة', say: 'لَاوْس', article: 'die', plural: 'Läuse',
    family: 'المجموعة القملية', familyDe: 'Läuse', kind: 'حشرة طفيلية',
    note: 'تعيش على الشعر والملابس.', group: 'insects',
  },
  {
    de: 'Libelle', ar: 'يعسوب', say: 'لِيبِلِه', article: 'die', plural: 'Libellen',
    family: 'المجموعة اليعسوبية', familyDe: 'Libellen', kind: 'حشرة طائرة',
    note: 'أجنحته شفافة ويرفرف بسرعة.', group: 'insects',
  },
  {
    de: 'Marienkäfer', ar: 'دعسوقة', say: 'مَارِيَنْكِيفَر', article: 'der',
    family: 'المجموعة الخنفسائية', familyDe: 'Käfer', kind: 'خنفساء مفيدة',
    note: 'حمراء ببقع سوداء وتُعدّ فألًا حسنًا؛ المفرد والجمع Marienkäfer.', group: 'insects',
  },
  {
    de: 'Mücke', ar: 'بعوضة', say: 'مُوكِه', article: 'die', plural: 'Mücken',
    family: 'المجموعة البعوضية', familyDe: 'Stechmücken', kind: 'حشرة ماصة للدماء',
    note: 'لا تخلطها مع Fliege (الذبابة).', group: 'insects',
  },
  {
    de: 'Ohrwurm', ar: 'أبو المقص', say: 'أُورْفُورْم', article: 'der', plural: 'Ohrwürmer',
    family: 'المجموعة الأذنية', familyDe: 'Ohrwürmer', kind: 'حشرة ليلية',
    note: 'وتُطلق الكلمة أيضًا على اللحن الذي يعلق في الذهن.', group: 'insects',
  },
  {
    de: 'Regenwurm', ar: 'دودة الأرض', say: 'رِيغِنْفُورْم', article: 'der', plural: 'Regenwürmer',
    family: 'المجموعة الدودية', familyDe: 'Regenwürmer', kind: 'دودة التربة',
    note: 'تهوّي التربة بعد المطر.', group: 'insects',
  },
  {
    de: 'Schmetterling', ar: 'فراشة', say: 'شْمِتِرْلِينْغ', article: 'der', plural: 'Schmetterlinge',
    family: 'المجموعة الحرشفية', familyDe: 'Schmetterlinge', kind: 'حشرة ملوّنة',
    note: 'تتطور من يرقة.', group: 'insects',
  },
  {
    de: 'Schnecke', ar: 'حلزون', say: 'شْنِكِه', article: 'die', plural: 'Schnecken',
    family: 'المجموعة الحلزونية', familyDe: 'Schnecken', kind: 'رخوي بطيء',
    note: 'يحمل بيته على ظهره؛ ومنه Weinbergschnecke.', group: 'insects',
  },
  {
    de: 'Spinne', ar: 'عنكبوت', say: 'شْبِينِه', article: 'die', plural: 'Spinnen',
    family: 'المجموعة العنكبوتية', familyDe: 'Spinnen', kind: 'عنكبوتي مفترس',
    note: 'ليس حشرة بل ذو ثمانية أرجل؛ ومنه Vogelspinne.', group: 'insects',
  },
  {
    de: 'Tausendfüßer', ar: 'أم ألف رجل', say: 'تَاوْزِنْتْفُوسَر', article: 'der',
    family: 'المجموعة الألفية', familyDe: 'Tausendfüßer', kind: 'كثير الأرجل',
    note: 'تتغذى على المواد المتحللة؛ المفرد والجمع Tausendfüßer.', group: 'insects',
  },
  {
    de: 'Termite', ar: 'أرضة', say: 'تِرْمِيتِه', article: 'die', plural: 'Termiten',
    family: 'المجموعة الأرضية', familyDe: 'Termiten', kind: 'حشرة اجتماعية',
    note: 'تتغذى على الخشب؛ وتُسمى أيضًا نملة بيضاء.', group: 'insects',
  },
  {
    de: 'Wespe', ar: 'زنبور', say: 'فِسْبِه', article: 'die', plural: 'Wespen',
    family: 'المجموعة الزنبورية', familyDe: 'Wespen', kind: 'حشرة لاسعة',
    note: 'خطوطه صفراء وسوداء ولسعته مؤلمة.', group: 'insects',
  },
  {
    de: 'Zecke', ar: 'قرادة', say: 'تْسِكِه', article: 'die', plural: 'Zecken',
    family: 'المجموعة القرادية', familyDe: 'Zecken', kind: 'طفيلي ماص للدماء',
    note: 'تعيش في العشب وليست حشرة بل من العنكبوتيات.', group: 'insects',
  },
]
