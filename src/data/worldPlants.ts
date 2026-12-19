import type { WorldPlant } from '../lib/worldTypes'

/**
 * The herbarium: 124 plants a learner meets in German gardens, forests,
 * kitchens, flats and parks. Each entry carries the article it really takes
 * (der, die or das) plus its plural, the botanical family it belongs to and
 * the growth type that tells a rose from an oak, a herb from a fern.
 *
 * Plants are grouped into six sheets and sorted by the German name inside
 * each sheet (umlauts counted as a/o/u). `de` never carries its article.
 * `say` writes the German pronunciation in vocalised Arabic letters with
 * the same fixed system the pronunciation key explains; `plural` is left
 * out where the plural is not used in everyday German.
 */
export const WORLD_PLANTS: WorldPlant[] = [
  // ── الزهور والورود ────────────────────────────────────────────────────────
  {
    de: 'Begonie', ar: 'بغونية', say: 'بِغُونِيَه', article: 'die', plural: 'Begonien',
    family: 'الفصيلة البغونية', familyDe: 'Begoniengewächse', kind: 'زهرة معمّرة', group: 'flowers',
  },
  {
    de: 'Dahlie', ar: 'داليا', say: 'دَالِيَه', article: 'die', plural: 'Dahlien',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة معمّرة', group: 'flowers',
  },
  {
    de: 'Edelweiß', ar: 'إديلفايس', say: 'إِيدِلْفَايْس', article: 'das', plural: 'Edelweiße',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة جبلية معمّرة',
    note: 'زهرة جبال الألب؛ رمز معروف للنمسا وبافاريا.', group: 'flowers',
  },
  {
    de: 'Eisenhut', ar: 'خانق الذئب', say: 'أَيْزِنْهُوت', article: 'der', plural: 'Eisenhüte',
    family: 'الفصيلة الحوذانية', familyDe: 'Hahnenfußgewächse', kind: 'زهرة جبلية سامة',
    note: 'من أكثر نباتات أوروبا سمية؛ لا تُلمس.', group: 'flowers',
  },
  {
    de: 'Freesie', ar: 'فريزيا', say: 'فْرِيزِيَه', article: 'die', plural: 'Freesien',
    family: 'الفصيلة السوسنية', familyDe: 'Schwertliliengewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Geranie', ar: 'إبرة الراعي', say: 'غِيرَانِيَه', article: 'die', plural: 'Geranien',
    family: 'الفصيلة الغرنوقية', familyDe: 'Storchschnabelgewächse', kind: 'زهرة أصيصية معمّرة', group: 'flowers',
  },
  {
    de: 'Gladiole', ar: 'غلاديولس', say: 'غْلَادْيُولِه', article: 'die', plural: 'Gladiolen',
    family: 'الفصيلة السوسنية', familyDe: 'Schwertliliengewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Hortensie', ar: 'هيدرانجيا', say: 'هُورْتِينْزِيَه', article: 'die', plural: 'Hortensien',
    family: 'الفصيلة الهيدرانجية', familyDe: 'Hortensiengewächse', kind: 'شجيرة مزهرة', group: 'flowers',
  },
  {
    de: 'Hyazinthe', ar: 'ياقوتية', say: 'هُوَاتْسِينْتِه', article: 'die', plural: 'Hyazinthen',
    family: 'الفصيلة الهليونية', familyDe: 'Spargelgewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Kamille', ar: 'بابونج', say: 'كَامِلِه', article: 'die', plural: 'Kamillen',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'عشبة مزهرة حولية',
    note: 'تُستخدم أزهاره في الشاي والتطبيب.', group: 'flowers',
  },
  {
    de: 'Kornblume', ar: 'زهرة الذرة', say: 'كُورْنْبْلُومِه', article: 'die', plural: 'Kornblumen',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة حقول حولية', group: 'flowers',
  },
  {
    de: 'Krokus', ar: 'كروكس', say: 'كْرُوكُوس', article: 'der', plural: 'Krokusse',
    family: 'الفصيلة السوسنية', familyDe: 'Schwertliliengewächse', kind: 'زهرة بصيلية مبكرة', group: 'flowers',
  },
  {
    de: 'Lilie', ar: 'زنبق', say: 'لِيلِيَه', article: 'die', plural: 'Lilien',
    family: 'الفصيلة الزنبقية', familyDe: 'Liliengewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Löwenzahn', ar: 'طرخشقون', say: 'لُوفِنْتْسَان', article: 'der', plural: 'Löwenzähne',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'عشبة مزهرة معمّرة',
    note: 'يُعرف أيضًا بهندباء برية.', group: 'flowers',
  },
  {
    de: 'Malve', ar: 'خبّازى', say: 'مَالْفِه', article: 'die', plural: 'Malven',
    family: 'الفصيلة الخبازية', familyDe: 'Malvengewächse', kind: 'زهرة برية معمّرة', group: 'flowers',
  },
  {
    de: 'Mohn', ar: 'خشخاش', say: 'مُون', article: 'der', plural: 'Mohne',
    family: 'الفصيلة الخشخاشية', familyDe: 'Mohngewächse', kind: 'زهرة حولية',
    note: 'منه Klatschmohn (الخشخاش الشائع) وSchlafmohn (خشخاش الأفيون).', group: 'flowers',
  },
  {
    de: 'Narzisse', ar: 'نرجس', say: 'نَارْتْسِسِه', article: 'die', plural: 'Narzissen',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Nelke', ar: 'قرنفل', say: 'نِلْكِه', article: 'die', plural: 'Nelken',
    family: 'الفصيلة القرنفلية', familyDe: 'Nelkengewächse', kind: 'زهرة معمّرة',
    note: 'زهرة القرنفل؛ وتوابل القرنفل هي Gewürznelke.', group: 'flowers',
  },
  {
    de: 'Osterglocke', ar: 'نرجس أصفر', say: 'أُوسْتَرْغْلُوكِه', article: 'die', plural: 'Osterglocken',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'زهرة بصيلية معمّرة',
    note: 'هي نوع من النرجس (Narzisse) يزهر في الربيع.', group: 'flowers',
  },
  {
    de: 'Pfingstrose', ar: 'بيونيا', say: 'بْفِينْغِسْتْرُوزِه', article: 'die', plural: 'Pfingstrosen',
    family: 'الفصيلة البيونية', familyDe: 'Pfingstrosengewächse', kind: 'زهرة معمّرة', group: 'flowers',
  },
  {
    de: 'Primel', ar: 'زهرة الربيع', say: 'بْرِيمِل', article: 'die', plural: 'Primeln',
    family: 'الفصيلة الربيعية', familyDe: 'Primelgewächse', kind: 'زهرة حولية ومعمّرة', group: 'flowers',
  },
  {
    de: 'Rose', ar: 'وردة', say: 'رُوزِه', article: 'die', plural: 'Rosen',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجيرة مزهرة',
    note: 'منها Wildrose (الورد البري) وKletterrose (الورد المتسلق).', group: 'flowers',
  },
  {
    de: 'Schneeglöckchen', ar: 'قطرة الثلج', say: 'شْنِيهْغْلُوكْشِين', article: 'das',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'زهرة بصيلية مبكرة', group: 'flowers',
  },
  {
    de: 'Sonnenblume', ar: 'عبّاد الشمس', say: 'زُونِنْبْلُومِه', article: 'die', plural: 'Sonnenblumen',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة حولية', group: 'flowers',
  },
  {
    de: 'Stiefmütterchen', ar: 'زهرة الثالوث', say: 'شْتِيفْمُوتَرْشِين', article: 'das',
    family: 'الفصيلة البنفسجية', familyDe: 'Veilchengewächse', kind: 'زهرة حولية شتوية',
    note: 'من أشهر زهور الشتاء في ألمانيا.', group: 'flowers',
  },
  {
    de: 'Tulpe', ar: 'توليب', say: 'تُولْبِه', article: 'die', plural: 'Tulpen',
    family: 'الفصيلة الزنبقية', familyDe: 'Liliengewächse', kind: 'زهرة بصيلية معمّرة', group: 'flowers',
  },
  {
    de: 'Veilchen', ar: 'بنفسج', say: 'فَايْلْشِين', article: 'das',
    family: 'الفصيلة البنفسجية', familyDe: 'Veilchengewächse', kind: 'زهرة معمّرة صغيرة', group: 'flowers',
  },
  {
    de: 'Vergissmeinnicht', ar: 'زهرة لا تنسني', say: 'فِرْغِسْمَايْنِشْت', article: 'das',
    family: 'الفصيلة الحمحمية', familyDe: 'Raublattgewächse', kind: 'زهرة حولية', group: 'flowers',
  },
  {
    de: 'Wildrose', ar: 'ورد بري', say: 'فِلْتْرُوزِه', article: 'die', plural: 'Wildrosen',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجيرة مزهرة', group: 'flowers',
  },
  {
    de: 'Zinnie', ar: 'زينيا', say: 'تْسِينِيَه', article: 'die', plural: 'Zinnien',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة حولية', group: 'flowers',
  },

  // ── الأشجار ───────────────────────────────────────────────────────────────
  {
    de: 'Ahorn', ar: 'قيقب', say: 'آهُورْن', article: 'der', plural: 'Ahorne',
    family: 'الفصيلة الصابونية', familyDe: 'Seifenbaumgewächse', kind: 'شجرة نفضية',
    note: 'منه Spitzahorn وBergahorn.', group: 'trees',
  },
  {
    de: 'Apfelbaum', ar: 'شجرة التفاح', say: 'أَبْفِلْبَاوْم', article: 'der', plural: 'Apfelbäume',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجرة مثمرة نفضية', group: 'trees',
  },
  {
    de: 'Birke', ar: 'بتولا', say: 'بِرْكِه', article: 'die', plural: 'Birken',
    family: 'الفصيلة البتولية', familyDe: 'Birkengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Blutbuche', ar: 'زان أحمر', say: 'بْلُوتْبُوخِه', article: 'die', plural: 'Blutbuchen',
    family: 'الفصيلة الزانية', familyDe: 'Buchengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Buche', ar: 'زان', say: 'بُوخِه', article: 'die', plural: 'Buchen',
    family: 'الفصيلة الزانية', familyDe: 'Buchengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Eberesche', ar: 'غبيراء', say: 'إِيبِرْإِشِه', article: 'die', plural: 'Ebereschen',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجرة نفضية',
    note: 'تُعرف أيضًا بـ Vogelbeere.', group: 'trees',
  },
  {
    de: 'Eibe', ar: 'طقسوس', say: 'أَيْبِه', article: 'die', plural: 'Eiben',
    family: 'الفصيلة الطقسوسية', familyDe: 'Eibengewächse', kind: 'شجرة دائمة الخضرة',
    note: 'أوراقها وبذورها سامة.', group: 'trees',
  },
  {
    de: 'Eiche', ar: 'بلوط', say: 'أَيْشِه', article: 'die', plural: 'Eichen',
    family: 'الفصيلة الزانية', familyDe: 'Buchengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Esche', ar: 'دردار', say: 'إِشِه', article: 'die', plural: 'Eschen',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Fichte', ar: 'تنوب', say: 'فِشْتِه', article: 'die', plural: 'Fichten',
    family: 'الفصيلة الصنوبرية', familyDe: 'Kieferngewächse', kind: 'شجرة صنوبرية دائمة الخضرة', group: 'trees',
  },
  {
    de: 'Kastanie', ar: 'كستناء', say: 'كَاسْتَانِيَه', article: 'die', plural: 'Kastanien',
    family: 'الفصيلة الصابونية', familyDe: 'Seifenbaumgewächse', kind: 'شجرة نفضية',
    note: 'Edelkastanie هي الكستناء الحلوة، وRosskastanie هي كستناء الحصان.', group: 'trees',
  },
  {
    de: 'Kiefer', ar: 'صنوبر', say: 'كِيفَر', article: 'die', plural: 'Kiefern',
    family: 'الفصيلة الصنوبرية', familyDe: 'Kieferngewächse', kind: 'شجرة صنوبرية دائمة الخضرة', group: 'trees',
  },
  {
    de: 'Kirschbaum', ar: 'شجرة الكرز', say: 'كِرْشْبَاوْم', article: 'der', plural: 'Kirschbäume',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجرة مثمرة نفضية', group: 'trees',
  },
  {
    de: 'Linde', ar: 'زيزفون', say: 'لِنْدِه', article: 'die', plural: 'Linden',
    family: 'الفصيلة الخبازية', familyDe: 'Malvengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Magnolie', ar: 'مغنوليا', say: 'مَاغْنُولِيَه', article: 'die', plural: 'Magnolien',
    family: 'الفصيلة المغنولية', familyDe: 'Magnoliengewächse', kind: 'شجرة مزهرة نفضية', group: 'trees',
  },
  {
    de: 'Ölbaum', ar: 'شجرة الزيتون', say: 'أُولْبَاوْم', article: 'der', plural: 'Ölbäume',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'شجرة مثمرة دائمة الخضرة',
    note: 'تُعرف أيضًا بـ Olivenbaum.', group: 'trees',
  },
  {
    de: 'Pappel', ar: 'حور', say: 'بَابِل', article: 'die', plural: 'Pappeln',
    family: 'الفصيلة الصفصافية', familyDe: 'Weidengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Pflaumenbaum', ar: 'شجرة البرقوق', say: 'بْفْلَاوْمِنْبَاوْم', article: 'der', plural: 'Pflaumenbäume',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجرة مثمرة نفضية', group: 'trees',
  },
  {
    de: 'Platane', ar: 'دلب', say: 'بْلَاتَانِه', article: 'die', plural: 'Platanen',
    family: 'الفصيلة الدلبية', familyDe: 'Platanengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Tanne', ar: 'شوح', say: 'تَانِه', article: 'die', plural: 'Tannen',
    family: 'الفصيلة الصنوبرية', familyDe: 'Kieferngewächse', kind: 'شجرة صنوبرية دائمة الخضرة',
    note: 'شجرة عيد الميلاد التقليدية في ألمانيا.', group: 'trees',
  },
  {
    de: 'Walnussbaum', ar: 'شجرة الجوز', say: 'فَالْنُوسْبَاوْم', article: 'der', plural: 'Walnussbäume',
    family: 'الفصيلة الجوزية', familyDe: 'Walnussgewächse', kind: 'شجرة مثمرة نفضية', group: 'trees',
  },
  {
    de: 'Weide', ar: 'صفصاف', say: 'فَايْدِه', article: 'die', plural: 'Weiden',
    family: 'الفصيلة الصفصافية', familyDe: 'Weidengewächse', kind: 'شجرة نفضية', group: 'trees',
  },
  {
    de: 'Zeder', ar: 'أرز', say: 'تْسِيدَر', article: 'die', plural: 'Zedern',
    family: 'الفصيلة الصنوبرية', familyDe: 'Kieferngewächse', kind: 'شجرة صنوبرية دائمة الخضرة', group: 'trees',
  },
  {
    de: 'Zypresse', ar: 'سرو', say: 'تْسُوبْرِسِه', article: 'die', plural: 'Zypressen',
    family: 'الفصيلة السروية', familyDe: 'Zypressengewächse', kind: 'شجرة صنوبرية دائمة الخضرة', group: 'trees',
  },

  // ── الشجيرات والمتسلقات ──────────────────────────────────────────────────
  {
    de: 'Blauregen', ar: 'ويستيريا', say: 'بْلَاوْرِيغِن', article: 'der',
    family: 'الفصيلة البقولية', familyDe: 'Hülsenfrüchtler', kind: 'متسلقة مزهرة', group: 'shrubs',
  },
  {
    de: 'Brombeere', ar: 'عليق', say: 'بْرُومْبِيرِه', article: 'die', plural: 'Brombeeren',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجيرة متسلقة', group: 'shrubs',
  },
  {
    de: 'Buchsbaum', ar: 'شمشاد', say: 'بُوكْسْبَاوْم', article: 'der', plural: 'Buchsbäume',
    family: 'الفصيلة الشمشادية', familyDe: 'Buchsbaumgewächse', kind: 'شجيرة تحوط دائمة الخضرة', group: 'shrubs',
  },
  {
    de: 'Efeu', ar: 'لبلاب', say: 'إِيفُويْ', article: 'der',
    family: 'الفصيلة الأرالية', familyDe: 'Araliengewächse', kind: 'متسلقة دائمة الخضرة', group: 'shrubs',
  },
  {
    de: 'Flieder', ar: 'ليلك', say: 'فْلِيدَر', article: 'der',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'شجيرة مزهرة عطرية', group: 'shrubs',
  },
  {
    de: 'Forsythie', ar: 'فورسيثيا', say: 'فُورْزُوتِيَه', article: 'die', plural: 'Forsythien',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'شجيرة مزهرة مبكرة', group: 'shrubs',
  },
  {
    de: 'Haselnussstrauch', ar: 'شجيرة البندق', say: 'هَازِلْنُوسْشْتْرَاوْخ', article: 'der', plural: 'Haselnusssträucher',
    family: 'الفصيلة البتولية', familyDe: 'Birkengewächse', kind: 'شجيرة مثمرة', group: 'shrubs',
  },
  {
    de: 'Holunder', ar: 'خمان', say: 'هُولُونْدَر', article: 'der',
    family: 'الفصيلة المسكية', familyDe: 'Moschuskrautgewächse', kind: 'شجيرة مزهرة',
    note: 'تُصنع من ثماره عصائر وشراب.', group: 'shrubs',
  },
  {
    de: 'Jasmin', ar: 'ياسمين', say: 'يَاسْمِين', article: 'der',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'متسلقة عطرية', group: 'shrubs',
  },
  {
    de: 'Kirschlorbeer', ar: 'غار الكرز', say: 'كِرْشْلُورْبِير', article: 'der',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجيرة تحوط دائمة الخضرة', group: 'shrubs',
  },
  {
    de: 'Liguster', ar: 'ليجستروم', say: 'لِيغُوسْتَر', article: 'der',
    family: 'الفصيلة الزيتونية', familyDe: 'Ölbaumgewächse', kind: 'شجيرة تحوط', group: 'shrubs',
  },
  {
    de: 'Oleander', ar: 'دفلى', say: 'أُولِيَانْدَر', article: 'der',
    family: 'الفصيلة الدفلية', familyDe: 'Hundsgiftgewächse', kind: 'شجيرة مزهرة دائمة الخضرة',
    note: 'جميع أجزائها سامة.', group: 'shrubs',
  },
  {
    de: 'Rhododendron', ar: 'رودودندرون', say: 'رُودُودِينْدْرُون', article: 'der', plural: 'Rhododendren',
    family: 'الفصيلة الخلنجية', familyDe: 'Heidekrautgewächse', kind: 'شجيرة مزهرة دائمة الخضرة', group: 'shrubs',
  },
  {
    de: 'Stechpalme', ar: 'بهشية', say: 'شْتِشْبَالْمِه', article: 'die', plural: 'Stechpalmen',
    family: 'الفصيلة البهشية', familyDe: 'Stechpalmengewächse', kind: 'شجيرة تحوط دائمة الخضرة',
    note: 'تزيّن أغصانها الخضراء وثمارها الحمراء زينة الميلاد.', group: 'shrubs',
  },
  {
    de: 'Wacholder', ar: 'عرعر', say: 'فَاخُولْدَر', article: 'der',
    family: 'الفصيلة السروية', familyDe: 'Zypressengewächse', kind: 'شجيرة دائمة الخضرة',
    note: 'تُستخدم ثماره في التوابل وصناعة الجن.', group: 'shrubs',
  },
  {
    de: 'Weißdorn', ar: 'زعرور', say: 'فَايْسْدُورْن', article: 'der', plural: 'Weißdorne',
    family: 'الفصيلة الوردية', familyDe: 'Rosengewächse', kind: 'شجيرة شائكة', group: 'shrubs',
  },

  // ── الأعشاب والتوابل ──────────────────────────────────────────────────────
  {
    de: 'Bärlauch', ar: 'ثوم الدببة', say: 'بِيرْلَاوْخ', article: 'der',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'عشبة غابة عطرية',
    note: 'تشتهر به ألمانيا في الربيع.', group: 'herbs',
  },
  {
    de: 'Basilikum', ar: 'ريحان', say: 'بَازِيلِيكُوم', article: 'das',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية حولية', group: 'herbs',
  },
  {
    de: 'Dill', ar: 'شبت', say: 'دِل', article: 'der',
    family: 'الفصيلة الخيمية', familyDe: 'Doldenblütler', kind: 'عشبة عطرية حولية', group: 'herbs',
  },
  {
    de: 'Estragon', ar: 'طرخون', say: 'إِسْتْرَاغُون', article: 'der',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Fenchel', ar: 'شمر', say: 'فِينْشِل', article: 'der',
    family: 'الفصيلة الخيمية', familyDe: 'Doldenblütler', kind: 'عشبة عطرية', group: 'herbs',
  },
  {
    de: 'Ingwer', ar: 'زنجبيل', say: 'إِنْغْفَر', article: 'der',
    family: 'الفصيلة الزنجبيلية', familyDe: 'Ingwergewächse', kind: 'نبتة عطرية ريزومية', group: 'herbs',
  },
  {
    de: 'Knoblauch', ar: 'ثوم', say: 'كْنُوبْلَاوْخ', article: 'der',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'عشبة بصيلية', group: 'herbs',
  },
  {
    de: 'Koriander', ar: 'كزبرة', say: 'كُورْيَانْدَر', article: 'der',
    family: 'الفصيلة الخيمية', familyDe: 'Doldenblütler', kind: 'عشبة عطرية حولية', group: 'herbs',
  },
  {
    de: 'Kresse', ar: 'رشاد', say: 'كْرِسِه', article: 'die', plural: 'Kressen',
    family: 'الفصيلة الصليبية', familyDe: 'Kreuzblütler', kind: 'عشبة حولية سريعة النمو', group: 'herbs',
  },
  {
    de: 'Kümmel', ar: 'كراوية', say: 'كُومِل', article: 'der',
    family: 'الفصيلة الخيمية', familyDe: 'Doldenblütler', kind: 'عشبة عطرية ثنائية الحول', group: 'herbs',
  },
  {
    de: 'Lavendel', ar: 'خزامى', say: 'لَافِينْدِل', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'شجيرة عطرية', group: 'herbs',
  },
  {
    de: 'Majoran', ar: 'مردقوش', say: 'مَايُورَان', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية', group: 'herbs',
  },
  {
    de: 'Melisse', ar: 'مليسة', say: 'مِلِسِه', article: 'die', plural: 'Melissen',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Minze', ar: 'نعناع', say: 'مِنْتْسِه', article: 'die', plural: 'Minzen',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Oregano', ar: 'أوريغانو', say: 'أُورِيغَانُو', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Petersilie', ar: 'بقدونس', say: 'بِيتَرْزِيلِيَه', article: 'die',
    family: 'الفصيلة الخيمية', familyDe: 'Doldenblütler', kind: 'عشبة عطرية ثنائية الحول', group: 'herbs',
  },
  {
    de: 'Pfefferminze', ar: 'نعناع فلفلي', say: 'بْفِفَرْمِنْتْسِه', article: 'die', plural: 'Pfefferminzen',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Ringelblume', ar: 'أذريون', say: 'رِينْغِلْبْلُومِه', article: 'die', plural: 'Ringelblumen',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'زهرة طبية حولية', group: 'herbs',
  },
  {
    de: 'Rosmarin', ar: 'إكليل الجبل', say: 'رُوسْمَارِين', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'شجيرة عطرية دائمة الخضرة', group: 'herbs',
  },
  {
    de: 'Salbei', ar: 'مريمية', say: 'زَالْبَاي', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Schafgarbe', ar: 'ألفية', say: 'شَافْغَارْبِه', article: 'die', plural: 'Schafgarben',
    family: 'الفصيلة النجمية', familyDe: 'Korbblütler', kind: 'عشبة برية مزهرة', group: 'herbs',
  },
  {
    de: 'Schnittlauch', ar: 'ثوم معمر', say: 'شْنِتْلَاوْخ', article: 'der',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },
  {
    de: 'Senf', ar: 'خردل', say: 'زِنْف', article: 'der',
    family: 'الفصيلة الصليبية', familyDe: 'Kreuzblütler', kind: 'عشبة حولية', group: 'herbs',
  },
  {
    de: 'Thymian', ar: 'زعتر', say: 'تُومِيَان', article: 'der',
    family: 'الفصيلة الشفوية', familyDe: 'Lippenblütler', kind: 'عشبة عطرية معمّرة', group: 'herbs',
  },

  // ── نباتات الغرف ──────────────────────────────────────────────────────────
  {
    de: 'Aloe', ar: 'ألوة', say: 'آلُوِه', article: 'die', plural: 'Aloen',
    family: 'الفصيلة البروقية', familyDe: 'Affodillgewächse', kind: 'نبتة عصارية', group: 'houseplants',
  },
  {
    de: 'Alpenveilchen', ar: 'بخور مريم', say: 'أَلْبِنْفَايْلْشِين', article: 'das',
    family: 'الفصيلة الربيعية', familyDe: 'Primelgewächse', kind: 'نبتة أصيصية مزهرة', group: 'houseplants',
  },
  {
    de: 'Amaryllis', ar: 'أمارلس', say: 'أَمَارُولِيس', article: 'die', plural: 'Amaryllen',
    family: 'الفصيلة النرجسية', familyDe: 'Amaryllisgewächse', kind: 'نبتة أصيصية بصيلية', group: 'houseplants',
  },
  {
    de: 'Bogenhanf', ar: 'سانسيفيريا', say: 'بُوغِنْهَانْف', article: 'der',
    family: 'الفصيلة الهليونية', familyDe: 'Spargelgewächse', kind: 'نبتة داخلية عصارية',
    note: 'تُعرف أيضًا بـ Sansevieria ولسان الحماة.', group: 'houseplants',
  },
  {
    de: 'Bromelie', ar: 'بروميليا', say: 'بْرُومِيلِيَه', article: 'die', plural: 'Bromelien',
    family: 'الفصيلة البروميلية', familyDe: 'Bromeliengewächse', kind: 'نبتة داخلية استوائية', group: 'houseplants',
  },
  {
    de: 'Efeutute', ar: 'بوتس', say: 'إِيفُويْتُوتِه', article: 'die', plural: 'Efeututen',
    family: 'الفصيلة القلقاسية', familyDe: 'Aronstabgewächse', kind: 'نبتة داخلية متسلقة', group: 'houseplants',
  },
  {
    de: 'Einblatt', ar: 'زنبقة السلام', say: 'أَيْنْبْلَات', article: 'das', plural: 'Einblätter',
    family: 'الفصيلة القلقاسية', familyDe: 'Aronstabgewächse', kind: 'نبتة داخلية مزهرة', group: 'houseplants',
  },
  {
    de: 'Grünlilie', ar: 'نبتة العنكبوت', say: 'غْرُونْلِيلِيَه', article: 'die', plural: 'Grünlilien',
    family: 'الفصيلة الهليونية', familyDe: 'Spargelgewächse', kind: 'نبتة داخلية معلّقة', group: 'houseplants',
  },
  {
    de: 'Gummibaum', ar: 'شجرة المطاط', say: 'غُومِيبَاوْم', article: 'der', plural: 'Gummibäume',
    family: 'الفصيلة التوتية', familyDe: 'Maulbeergewächse', kind: 'شجرة داخلية دائمة الخضرة', group: 'houseplants',
  },
  {
    de: 'Kaktee', ar: 'صبار', say: 'كَاكْتِيه', article: 'die', plural: 'Kakteen',
    family: 'الفصيلة الصبارية', familyDe: 'Kakteengewächse', kind: 'نبتة صحراوية عصارية',
    note: 'تُكتب أيضًا Kaktus (der).', group: 'houseplants',
  },
  {
    de: 'Monstera', ar: 'مونستيرا', say: 'مُونْسْتِيرَا', article: 'die', plural: 'Monsteras',
    family: 'الفصيلة القلقاسية', familyDe: 'Aronstabgewächse', kind: 'نبتة داخلية متسلقة', group: 'houseplants',
  },
  {
    de: 'Orchidee', ar: 'سحلبية', say: 'أُورْشِيدِيه', article: 'die', plural: 'Orchideen',
    family: 'الفصيلة السحلبية', familyDe: 'Orchideengewächse', kind: 'نبتة داخلية مزهرة', group: 'houseplants',
  },
  {
    de: 'Palme', ar: 'نخلة', say: 'بَالْمِه', article: 'die', plural: 'Palmen',
    family: 'الفصيلة النخيلية', familyDe: 'Palmengewächse', kind: 'شجرة داخلية دائمة الخضرة', group: 'houseplants',
  },
  {
    de: 'Philodendron', ar: 'فيلودندرون', say: 'فِيلُودِينْدْرُون', article: 'der', plural: 'Philodendren',
    family: 'الفصيلة القلقاسية', familyDe: 'Aronstabgewächse', kind: 'نبتة داخلية متسلقة', group: 'houseplants',
  },
  {
    de: 'Weihnachtsstern', ar: 'نجمة الميلاد', say: 'فَايْنَاخْتْسْشْتِرْن', article: 'der', plural: 'Weihnachtssterne',
    family: 'الفصيلة الفربيونية', familyDe: 'Wolfsmilchgewächse', kind: 'نبتة داخلية موسمية', group: 'houseplants',
  },
  {
    de: 'Zitronenbaum', ar: 'شجرة الليمون', say: 'تْسِيتْرُونِنْبَاوْم', article: 'der', plural: 'Zitronenbäume',
    family: 'الفصيلة السذابية', familyDe: 'Rautengewächse', kind: 'شجرة أصيصية مثمرة', group: 'houseplants',
  },

  // ── نباتات الغابة والماء ─────────────────────────────────────────────────
  {
    de: 'Alge', ar: 'طحلب', say: 'أَلْغِه', article: 'die', plural: 'Algen',
    family: 'الطحالب الخضراء', familyDe: 'Grünalgen', kind: 'طحلب مائي', group: 'forestWater',
  },
  {
    de: 'Buschwindröschen', ar: 'شقيقة النعمان', say: 'بُوشْفِنْتْرُوسْشِين', article: 'das',
    family: 'الفصيلة الحوذانية', familyDe: 'Hahnenfußgewächse', kind: 'زهرة غابة مبكرة', group: 'forestWater',
  },
  {
    de: 'Fingerhut', ar: 'قفاز الثعلب', say: 'فِينْغَرْهُوت', article: 'der', plural: 'Fingerhüte',
    family: 'الفصيلة الحملية', familyDe: 'Wegerichgewächse', kind: 'زهرة غابة سامة',
    note: 'جميع أجزائها سامة.', group: 'forestWater',
  },
  {
    de: 'Heidekraut', ar: 'خلنج', say: 'هَايْدِكْرَاوْت', article: 'das', plural: 'Heidekräuter',
    family: 'الفصيلة الخلنجية', familyDe: 'Heidekrautgewächse', kind: 'شجيرة برية مزهرة', group: 'forestWater',
  },
  {
    de: 'Lotosblume', ar: 'زهرة اللوتس', say: 'لُوتُوسْبْلُومِه', article: 'die', plural: 'Lotosblumen',
    family: 'الفصيلة اللوتسية', familyDe: 'Lotosgewächse', kind: 'نبات مائي معمّر', group: 'forestWater',
  },
  {
    de: 'Maiglöckchen', ar: 'زنبق الوادي', say: 'مَايْغْلُوكْشِين', article: 'das',
    family: 'الفصيلة الهليونية', familyDe: 'Spargelgewächse', kind: 'زهرة غابة سامة',
    note: 'زهرة ربيعية عطرة؛ جميع أجزائها سامة.', group: 'forestWater',
  },
  {
    de: 'Moos', ar: 'حزاز', say: 'مُوس', article: 'das', plural: 'Moose',
    family: 'الحزازيات', familyDe: 'Laubmoose', kind: 'نبات حزازي',
    note: 'ينمو في الأماكن الرطبة المظللة.', group: 'forestWater',
  },
  {
    de: 'Rohrkolben', ar: 'بوط', say: 'رُورْكُولْبِن', article: 'der',
    family: 'الفصيلة البوطية', familyDe: 'Rohrkolbengewächse', kind: 'نبات مائي', group: 'forestWater',
  },
  {
    de: 'Sauerklee', ar: 'حميض', say: 'زَاوَرْكْلِيه', article: 'der',
    family: 'الفصيلة الحماضية', familyDe: 'Sauerkleegewächse', kind: 'عشبة غابة', group: 'forestWater',
  },
  {
    de: 'Schilfrohr', ar: 'بوص', say: 'شِلْفْرُور', article: 'das', plural: 'Schilfrohre',
    family: 'الفصيلة النجيلية', familyDe: 'Süßgräser', kind: 'نبات مائي طويل', group: 'forestWater',
  },
  {
    de: 'Seerose', ar: 'نيلوفر', say: 'زِيرُوزِه', article: 'die', plural: 'Seerosen',
    family: 'الفصيلة النيلوفرية', familyDe: 'Seerosengewächse', kind: 'نبات مائي معمّر', group: 'forestWater',
  },
  {
    de: 'Torfmoos', ar: 'حزاز الخث', say: 'تُورْفْمُوس', article: 'das', plural: 'Torfmoose',
    family: 'الحزازيات الخثية', familyDe: 'Torfmoose', kind: 'حزاز رطب', group: 'forestWater',
  },
  {
    de: 'Wasserlinse', ar: 'عدس الماء', say: 'فَاسِرْلِنْزِه', article: 'die', plural: 'Wasserlinsen',
    family: 'الفصيلة العدسية المائية', familyDe: 'Wasserlinsengewächse', kind: 'نبات مائي طافٍ', group: 'forestWater',
  },
  {
    de: 'Wurmfarn', ar: 'خنشار', say: 'فُورْمْفَارْن', article: 'der', plural: 'Wurmfarne',
    family: 'الفصيلة الخنشارية', familyDe: 'Wurmfarngewächse', kind: 'سرخس غابة', group: 'forestWater',
  },
]
