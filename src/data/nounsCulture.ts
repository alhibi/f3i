import type { Noun } from '../lib/nounTypes'

/**
 * Culture and knowledge: language, history, museums, literature, art and the
 * nouns people use to talk about them. Two mixed nouns close the file.
 */
export const CULTURE_NOUNS: Noun[] = [
  {
    id: 'sprache',
    lemma: 'Sprache',
    article: 'die',
    gender: 'f',
    plural: 'Sprachen',
    genitive: 'Sprache',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'لغة',
    note: 'مؤنثة، والجمع Sprachen. «zur Sprache bringen» تعبير ثابت بمعنى يطرح للمناقشة.',
    senses: [
      {
        ar: 'لغة كنظام تواصل',
        de: 'System der Verständigung mit Wörtern',
      },
      {
        ar: 'أسلوب كلام أو لغة مجازية',
        de: 'Art des Sprechens, Stil',
        note: 'مثل Körpersprache، Bildersprache.',
      },
      {
        ar: 'لغة متخصصة',
        de: 'Fachsprache',
        register: 'formal',
        note: 'في المركبات: Rechtssprache، Wissenschaftssprache.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die juristische Sprache ist voller Fachbegriffe.',
        ar: 'اللغة القانونية مليئة بالمصطلحات.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich lernte die Sprache in zwei Jahren.',
        ar: 'تعلمت اللغة في عامين.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Sprache der Werbung klingt alles einfacher.',
        ar: 'بلغة الإعلانات يبدو كل شيء أبسط.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Schönheit der Sprache liegt in ihrer Klarheit.',
        ar: 'جمال اللغة في وضوحها.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Sprache lernen', ar: 'يتعلم لغة' },
      { de: 'die eigene Sprache', ar: 'اللغة الأم أو لغته الخاصة' },
      { de: 'zur Sprache bringen', ar: 'يطرح للمناقشة' },
    ],
    derivations: [
      { de: 'sprechen', ar: 'يتحدث', kind: 'فعل' },
      { de: 'sprachlich', ar: 'لغوي', kind: 'صفة' },
      { de: 'die Sprachschule', ar: 'مدرسة لغات', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Rede',
        diff: 'خطاب أو كلام متصل، لا نظام اللغة.',
      },
      {
        other: 'der Dialekt',
        diff: 'لهجة محلية داخل اللغة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich spreche deutsche Sprache.',
        right: 'Ich spreche Deutsch. / Ich spreche die deutsche Sprache.',
        why: 'اسم اللغة يُستعمل غالبًا بلا أداة: Deutsch، Englisch.',
      },
    ],
  },
  {
    id: 'geschichte',
    lemma: 'Geschichte',
    article: 'die',
    gender: 'f',
    plural: 'Geschichten',
    genitive: 'Geschichte',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'قصة وتاريخ',
    note: 'كلمة ذات معنيين كبيرين: القصة والتاريخ. الجمع Geschichten يغلب على القصص.',
    senses: [
      {
        ar: 'قصة أو حكاية',
        de: 'Erzählung von Ereignissen',
      },
      {
        ar: 'تاريخ، مسار الماضي',
        de: 'vergangene Entwicklung, Historie',
        note: 'بلا جمع في هذا المعنى عادة.',
      },
      {
        ar: 'أمر أو حكاية، مشكلة صغيرة',
        de: 'Angelegenheit, Sache',
        register: 'colloquial',
        note: 'في «Mach keine Geschichten!».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Geschichte endet überraschend.',
        ar: 'تنتهي القصة بشكل مفاجئ.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie erzählt die Geschichte ihrer Familie.',
        ar: 'تروي قصة عائلتها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Geschichte habe ich nichts zu tun.',
        ar: 'لا شأن لي بهذا الأمر.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Epochen der Geschichte sind vielfältig.',
        ar: 'عصور التاريخ متعددة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Geschichte erzählen', ar: 'يروي قصة' },
      { de: 'in die Geschichte eingehen', ar: 'يدخل التاريخ' },
      { de: 'Geschichte studieren', ar: 'يدرس التاريخ' },
    ],
    derivations: [
      { de: 'geschichtlich', ar: 'تاريخي', kind: 'صفة' },
      { de: 'der Geschichtsunterricht', ar: 'درس التاريخ', kind: 'اسم مركب' },
      { de: 'geschichtsträchtig', ar: 'حافل بالتاريخ', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Erzählung',
        diff: 'حكاية أو سرد أدبي، لا التاريخ.',
      },
      {
        other: 'die Historie',
        diff: 'تاريخ، بنبرة فصيحة أو أكاديمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich erzähle ein Geschichte.',
        right: 'Ich erzähle eine Geschichte.',
        why: 'Geschichte مؤنثة، والنكرة في النصب eine.',
      },
    ],
  },
  {
    id: 'museum',
    lemma: 'Museum',
    article: 'das',
    gender: 'n',
    plural: 'Museen',
    genitive: 'Museums',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'متحف',
    note: 'جمع لاتيني: die Museen. والمضاف إليه Museums.',
    senses: [
      {
        ar: 'متحف ومجموعة معروضة',
        de: 'öffentliche Sammlung mit Ausstellungsräumen',
      },
      {
        ar: 'المتحف كمؤسسة تحفظ الأعمال وتنظم المعارض',
        de: 'Institution, die Sammlungen bewahrt und Ausstellungen organisiert',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Museum ist montags geschlossen.',
        ar: 'المتحف مغلق أيام الاثنين.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir besuchen das Museum am Sonntag.',
        ar: 'نزور المتحف يوم الأحد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Museum hängt ein neues Bild.',
        ar: 'في المتحف لوحة جديدة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Eingang des Museums liegt an der Nordseite.',
        ar: 'مدخل المتحف في الجهة الشمالية.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ins Museum gehen', ar: 'يذهب إلى المتحف' },
      { de: 'das Museum besuchen', ar: 'يزور المتحف' },
      { de: 'ein Museum eröffnen', ar: 'يفتتح متحفًا' },
    ],
    derivations: [
      { de: 'museal', ar: 'متحفي', kind: 'صفة' },
      { de: 'der Museumsbesuch', ar: 'زيارة المتحف', kind: 'اسم مركب' },
      { de: 'die Museumsleitung', ar: 'إدارة المتحف', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Galerie',
        diff: 'صالة عرض أو معرض فني تجاري.',
      },
      {
        other: 'die Ausstellung',
        diff: 'معرض مؤقت، قد يقام داخل متحف أو خارجه.',
      },
    ],
    mistakes: [
      {
        wrong: 'der Museum',
        right: 'das Museum',
        why: 'Museum محايد، والجمع Museen.',
      },
    ],
  },
  {
    id: 'ausstellung',
    lemma: 'Ausstellung',
    article: 'die',
    gender: 'f',
    plural: 'Ausstellungen',
    genitive: 'Ausstellung',
    declension: 'strong',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'معرض',
    note: 'مؤنثة بلاحقة ‑ung. تختلف عن Messe التجاري.',
    senses: [
      {
        ar: 'معرض مؤقت للجمهور',
        de: 'öffentliche Präsentation von Objekten',
      },
      {
        ar: 'عرض أو إظهار شيء',
        de: 'das Ausstellen, Zurschaustellen',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Ausstellung läuft bis Ende Mai.',
        ar: 'المعرض مستمر حتى نهاية مايو.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Galerie übernimmt die Ausstellung der Bilder.',
        ar: 'تتولى الصالة عرض اللوحات.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'In der Ausstellung hängen Fotografien aus den Zwanzigern.',
        ar: 'في المعرض صور من العشرينيات.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Katalog der Ausstellung ist vergriffen.',
        ar: 'كتالوج المعرض نافد.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Ausstellung eröffnen', ar: 'يفتتح معرضًا' },
      { de: 'eine Ausstellung besuchen', ar: 'يزور معرضًا' },
      { de: 'eine Ausstellung zeigen', ar: 'يعرض معرضًا' },
    ],
    derivations: [
      { de: 'ausstellen', ar: 'يعرض أو يصدر', kind: 'فعل' },
      { de: 'der Aussteller', ar: 'العارض', kind: 'اسم' },
      { de: 'das Ausstellungsstück', ar: 'قطعة معروضة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Messe',
        diff: 'معرض تجاري أو صناعي، لا معرض فني.',
      },
      {
        other: 'die Galerie',
        diff: 'صالة فنون، أضيق من معرض مؤقت.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Ausstellung',
        right: 'die Ausstellung',
        why: 'كل اسم بلاحقة ‑ung مؤنث.',
      },
    ],
  },
  {
    id: 'roman',
    lemma: 'Roman',
    article: 'der',
    gender: 'm',
    plural: 'Romane',
    genitive: 'Romans',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'count',
    ar: 'رواية',
    note: 'مذكر. لا تخلط بين Roman (رواية) وromanisch (روماني أو رومانسكي) وRomanik (طراز رومانسكي).',
    special: 'كلمة متجانسة مع اسم العلم Roman (اسم شخص).',
    senses: [
      {
        ar: 'رواية أدبية طويلة',
        de: 'längere erzählende Dichtung',
      },
      {
        ar: 'اسم شخص',
        de: 'männlicher Vorname',
        register: 'neutral',
        note: 'اسم علم، لا عمل أدبي.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Roman ist ein häufiger Vorname in Deutschland.',
        ar: 'رومان اسم أول شائع في ألمانيا.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich lese den Roman zum zweiten Mal.',
        ar: 'أقرأ الرواية للمرة الثانية.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In dem Roman geht es um Schuld.',
        ar: 'الرواية تتناول الذنب.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Schluss des Romans ist offen.',
        ar: 'نهاية الرواية مفتوحة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Roman schreiben', ar: 'يكتب رواية' },
      { de: 'einen Roman verfilmen', ar: 'يحوّل رواية إلى فيلم' },
      { de: 'ein spannender Roman', ar: 'رواية مشوقة' },
    ],
    derivations: [
      { de: 'der Romancier', ar: 'روائي', kind: 'اسم' },
      { de: 'romanhaft', ar: 'روائي أو خيالي', kind: 'صفة' },
      { de: 'die Romanfigur', ar: 'شخصية روائية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Erzählung',
        diff: 'قصة أو سرد أقصر، لا رواية.',
      },
      {
        other: 'das Buch',
        diff: 'كتاب، أي نوع كان.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich lese ein Roman.',
        right: 'Ich lese einen Roman.',
        why: 'Roman مذكر، والمفعول به يأخذ einen.',
      },
    ],
  },
  {
    id: 'konzert',
    lemma: 'Konzert',
    article: 'das',
    gender: 'n',
    plural: 'Konzerte',
    genitive: 'Konzerts',
    declension: 'strong',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'حفلة موسيقية',
    note: 'محايد، والجمع Konzerte. وفي الموسيقى الكلاسيكية يعني «كونشرتو».',
    senses: [
      {
        ar: 'حفلة موسيقية أمام جمهور',
        de: 'öffentliche Aufführung von Musik',
      },
      {
        ar: 'كونشرتو، قطعة لآلة منفردة وأوركسترا',
        de: 'Komposition für Soloinstrument und Orchester',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Konzert beginnt um acht.',
        ar: 'الحفلة تبدأ في الثامنة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Solist spielte das Konzert für Klavier.',
        ar: 'عزف العازف المنفرد كونشرتو البيانو.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Beim Konzert war es unerträglich laut.',
        ar: 'في الحفلة كان الصوت عاليًا بشكل لا يُحتمل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Karten des Konzerts sind ausverkauft.',
        ar: 'تذاكر الحفلة نفدت.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Konzert geben', ar: 'يحيي حفلة' },
      { de: 'ins Konzert gehen', ar: 'يذهب إلى حفلة' },
      { de: 'ein Konzert veranstalten', ar: 'ينظم حفلة' },
    ],
    derivations: [
      { de: 'der Konzertsaal', ar: 'قاعة الحفلات', kind: 'اسم مركب' },
      { de: 'konzertant', ar: 'أوركسترالي', kind: 'صفة' },
      { de: 'das Konzertpublikum', ar: 'جمهور الحفلات', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Aufführung',
        diff: 'عرض مسرحي أو أداء، قد يكون بلا موسيقى.',
      },
      {
        other: 'die Show',
        diff: 'عرض ترفيهي، ليس حفلة موسيقية بالضرورة.',
      },
    ],
    mistakes: [
      {
        wrong: 'der Konzert',
        right: 'das Konzert',
        why: 'Konzert محايد، والجمع Konzerte.',
      },
    ],
  },
  {
    id: 'tradition',
    lemma: 'Tradition',
    article: 'die',
    gender: 'f',
    plural: 'Traditionen',
    genitive: 'Tradition',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'count',
    ar: 'تقليد',
    note: 'مؤنثة. التقليد الشعبي المحدد غالبًا Brauch، والتقليد الأوسع Tradition.',
    senses: [
      {
        ar: 'تقليد متوارث',
        de: 'überlieferte Gewohnheit',
      },
      {
        ar: 'استمرار قيم وممارسات عبر الأجيال',
        de: 'Weitergabe von Werten und Praktiken',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Tradition reicht bis ins Mittelalter zurück.',
        ar: 'يمتد التقليد إلى العصور الوسطى.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Viele Familien pflegen diese Tradition.',
        ar: 'كثير من العائلات تحافظ على هذا التقليد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Tradition der Familie werden Werte weitergegeben.',
        ar: 'في تقليد العائلة تنتقل القيم عبر الأجيال.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Der Ursprung der Tradition ist umstritten.',
        ar: 'أصل التقليد محل خلاف.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Tradition pflegen', ar: 'يحافظ على تقليد' },
      { de: 'eine Tradition brechen', ar: 'يكسر تقليدًا' },
      { de: 'aus Tradition', ar: 'بدافع التقليد' },
    ],
    derivations: [
      { de: 'traditionell', ar: 'تقليدي', kind: 'صفة' },
      { de: 'traditionsbewusst', ar: 'متمسك بالتقاليد', kind: 'صفة' },
      { de: 'die Traditionspflege', ar: 'رعاية التقاليد', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Brauch',
        diff: 'عادة أو طقس شعبي محدد، أصغر من التقليد.',
      },
      {
        other: 'die Sitte',
        diff: 'عرف اجتماعي وأخلاقي، لا ممارسة احتفالية بالضرورة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Tradition.',
        right: 'Ich pflege eine Tradition.',
        why: 'الفعل المناسب مع Tradition هو pflegen.',
      },
    ],
  },
  {
    id: 'brauch',
    lemma: 'Brauch',
    article: 'der',
    gender: 'm',
    plural: 'Bräuche',
    genitive: 'Brauchs',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'count',
    ar: 'عادة وتقليد',
    note: 'Umlaut في الجمع: Bräuche. لا تخلط بين der Brauch (التقليد) وbrauchen (يحتاج).',
    senses: [
      {
        ar: 'عادة أو طقس شعبي متوارث',
        de: 'überlieferte Sitte',
      },
      {
        ar: 'استعمال أو عرف قائم',
        de: 'Gewohnheit, Usus',
        register: 'formal',
        note: 'في «nach altem Brauch».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Brauch wird jedes Jahr im Dorf gepflegt.',
        ar: 'يُحافظ على هذا التقليد كل عام في القرية.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Kinder lernen den Brauch in der Schule.',
        ar: 'يتعلم الأطفال التقليد في المدرسة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Nach altem Brauch bringt man Brot und Salz.',
        ar: 'بحسب التقليد القديم يُقدّم الخبز والملح.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Wurzeln des Brauchs liegen im Ackerbau.',
        ar: 'جذور التقليد في الزراعة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein alter Brauch', ar: 'تقليد قديم' },
      { de: 'einen Brauch pflegen', ar: 'يحافظ على تقليد' },
      { de: 'nach Brauch', ar: 'وفق العرف' },
    ],
    derivations: [
      { de: 'brauchen', ar: 'يحتاج (معنى مختلف)', kind: 'فعل' },
      { de: 'gebrauchen', ar: 'يستخدم', kind: 'فعل' },
      { de: 'der Gebrauch', ar: 'الاستخدام', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Tradition',
        diff: 'تقليد أوسع ومؤسسي، قد يشمل عدة أعراف.',
      },
      {
        other: 'die Sitte',
        diff: 'عرف أخلاقي أو اجتماعي، لا طقس احتفالي.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Brauch',
        right: 'der Brauch',
        why: 'Brauch مذكر، والجمع Bräuche.',
      },
    ],
  },
  {
    id: 'kunst',
    lemma: 'Kunst',
    article: 'die',
    gender: 'f',
    plural: 'Künste',
    genitive: 'Kunst',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'both',
    countNote:
      'غير معدودة كمجال (Kunst und Musik)، ومعدودة كفنون أو مهارات (die Künste).',
    ar: 'فن',
    note: 'مؤنثة، والجمع Künste مع Umlaut. «künstlich» تعني صناعيًا لا فنيًا.',
    senses: [
      {
        ar: 'فن وإبداع',
        de: 'schöpferische Gestaltung',
      },
      {
        ar: 'مهارة وبراعة',
        de: 'Fertigkeit, Meisterschaft',
        note: 'في «die Kunst des Kochens».',
      },
      {
        ar: 'عمل فني أو نوع فني',
        de: 'Kunstwerk, Kunstgattung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kunst des Kochens besteht im richtigen Timing.',
        ar: 'فن الطهو يقوم على التوقيت الصحيح.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Das Museum zeigt Kunst aus dem 20. Jahrhundert.',
        ar: 'يعرض المتحف أعمالًا فنية من القرن العشرين.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'Mit Kunst verdient man selten viel Geld.',
        ar: 'نادرًا ما يجني المرء من الفن مالًا كثيرًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Geschichte der Kunst ist lang.',
        ar: 'تاريخ الفن طويل.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Kunst studieren', ar: 'يدرس الفن' },
      { de: 'bildende Kunst', ar: 'الفنون التشكيلية' },
      { de: 'die Kunst des Weglassens', ar: 'فن الإيجاز' },
    ],
    derivations: [
      { de: 'der Künstler', ar: 'الفنان', kind: 'اسم' },
      { de: 'künstlich', ar: 'صناعي', kind: 'صفة' },
      { de: 'die Kunstfertigkeit', ar: 'البراعة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Fertigkeit',
        diff: 'مهارة عملية، لا الفن كمجال.',
      },
      {
        other: 'das Handwerk',
        diff: 'حرفة وصنعة يدوية.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Kunst',
        right: 'die Kunst',
        why: 'Kunst مؤنثة، والجمع Künste.',
      },
    ],
  },
  {
    id: 'publikum',
    lemma: 'Publikum',
    article: 'das',
    gender: 'n',
    plural: null,
    pluralNote: 'لا جمع شائع؛ «Publika» نادرة وفصيحة.',
    genitive: 'Publikums',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'mass',
    countNote: 'غير معدود: ein großes Publikum، viel Publikum.',
    ar: 'جمهور',
    note: 'محايد رغم أنه يشير إلى جماعة، ولا جمع شائع له في الاستخدام اليومي.',
    senses: [
      {
        ar: 'جمهور حاضر في حدث',
        de: 'Menschen, die eine Veranstaltung verfolgen',
      },
      {
        ar: 'قراء أو مشاهدون، أو جمهور مستهدف',
        de: 'Leserschaft, Zielgruppe',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Publikum applaudierte lange.',
        ar: 'صفّق الجمهور طويلًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Das Magazin erreicht ein junges Publikum.',
        ar: 'تصل المجلة إلى جمهور شاب.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Vor dem Publikum zu sprechen, fällt ihr schwer.',
        ar: 'الكلام أمام الجمهور يصعب عليها.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Reaktion des Publikums war gemischt.',
        ar: 'كانت ردة فعل الجمهور متباينة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'das Publikum begeistern', ar: 'يذهل الجمهور' },
      { de: 'vor Publikum sprechen', ar: 'يتحدث أمام جمهور' },
      { de: 'ein breites Publikum', ar: 'جمهور واسع' },
    ],
    derivations: [
      { de: 'publikumsnah', ar: 'قريب من الجمهور', kind: 'صفة' },
      {
        de: 'die Publikumszeitschrift',
        ar: 'مجلة جماهيرية',
        kind: 'اسم مركب',
      },
      { de: 'publik', ar: 'علني', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Zuschauer',
        diff: 'المشاهدون، جمع فقط ولا يشمل القراء.',
      },
      {
        other: 'die Öffentlichkeit',
        diff: 'الرأي العام أو المجال العلني.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Publikum',
        right: 'das Publikum',
        why: 'Publikum محايد رغم دلالته الجماعية.',
      },
    ],
  },
  {
    id: 'kritik',
    lemma: 'Kritik',
    article: 'die',
    gender: 'f',
    plural: 'Kritiken',
    genitive: 'Kritik',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'count',
    ar: 'نقد',
    note: 'قد تعني النقد البنّاء أو الانتقاد السلبي. الفعل الثابت: Kritik üben.',
    senses: [
      {
        ar: 'نقد وتقييم',
        de: 'bewertende Äußerung',
      },
      {
        ar: 'مراجعة أو مقال نقدي',
        de: 'Rezension',
      },
      {
        ar: 'انتقاد واعتراض',
        de: 'Beanstandung, Tadel',
        note: 'في «Kritik an etwas».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kritik an dem Plan wächst.',
        ar: 'الانتقاد للخطة يتزايد.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich lese die Kritik in der Zeitung.',
        ar: 'أقرأ المراجعة في الصحيفة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit Kritik muss man im Beruf umgehen können.',
        ar: 'يجب أن يحسن المرء التعامل مع النقد في العمل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Ton der Kritik war scharf.',
        ar: 'كانت نبرة النقد حادة.',
        sense: 3,
      },
    ],
    collocations: [
      { de: 'Kritik üben', ar: 'يمارس النقد' },
      { de: 'Kritik einstecken', ar: 'يتلقى انتقادًا' },
      { de: 'berechtigte Kritik', ar: 'نقد محق' },
    ],
    derivations: [
      { de: 'kritisieren', ar: 'ينتقد', kind: 'فعل' },
      { de: 'der Kritiker', ar: 'الناقد', kind: 'اسم' },
      { de: 'kritisch', ar: 'نقدي', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Rezension',
        diff: 'مراجعة كتاب أو عمل فني، لا النقد العام.',
      },
      {
        other: 'die Beanstandung',
        diff: 'اعتراض رسمي على إجراء أو منتج.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache Kritik.',
        right: 'Ich übe Kritik.',
        why: 'التعبير الثابت هو «Kritik üben».',
      },
    ],
  },
  {
    id: 'einfluss',
    lemma: 'Einfluss',
    article: 'der',
    gender: 'm',
    plural: 'Einflüsse',
    genitive: 'Einflusses',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'count',
    ar: 'تأثير',
    note: 'Umlaut في الجمع: Einflüsse. والحرف الثابت: Einfluss auf + Akkusativ.',
    senses: [
      {
        ar: 'تأثير على تطور أو رأي',
        de: 'Wirkung auf eine Entwicklung',
      },
      {
        ar: 'نفوذ وقدرة على التأثير في القرار',
        de: 'Möglichkeit, auf Entscheidungen zu wirken',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Einfluss des Wetters auf die Stimmung ist bekannt.',
        ar: 'تأثير الطقس على المزاج معروف.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie hat den Einfluss ihrer Familie unterschätzt.',
        ar: 'قلّلت من تأثير عائلتها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Unter dem Einfluss von Alkohol fällt das Urteilen schwer.',
        ar: 'تحت تأثير الكحول يصعب الحكم.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen des Einflusses sind unklar.',
        ar: 'حدود النفوذ غير واضحة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Einfluss haben auf', ar: 'له تأثير على' },
      { de: 'Einfluss ausüben', ar: 'يمارس تأثيرًا' },
      { de: 'an Einfluss verlieren', ar: 'يفقد نفوذًا' },
    ],
    derivations: [
      { de: 'beeinflussen', ar: 'يؤثر على', kind: 'فعل' },
      { de: 'einflussreich', ar: 'ذو نفوذ', kind: 'صفة' },
      { de: 'der Einflussbereich', ar: 'مجال النفوذ', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Wirkung',
        diff: 'أثر أو فاعلية ناتجة عن شيء، لا النفوذ.',
      },
      {
        other: 'die Macht',
        diff: 'سلطة أو قوة، أوسع من التأثير.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Einfluss für ihn.',
        right: 'Ich habe Einfluss auf ihn.',
        why: 'الحرف الثابت مع Einfluss هو auf + Akkusativ.',
      },
    ],
  },
  {
    id: 'thema',
    lemma: 'Thema',
    article: 'das',
    gender: 'n',
    plural: 'Themen',
    genitive: 'Themas',
    declension: 'strong',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'موضوع',
    note: 'جمع لاتيني: die Themen (وأحيانًا Themata في سياق أكاديمي قديم). des Themas.',
    senses: [
      {
        ar: 'موضوع حديث أو بحث',
        de: 'Gegenstand einer Aussage oder Diskussion',
      },
      {
        ar: 'فكرة محورية في عمل فني',
        de: 'Leitgedanke eines Werkes',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Thema interessiert mich sehr.',
        ar: 'الموضوع يثير اهتمامي كثيرًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Regisseur wählte das Thema der Schuld für seinen Film.',
        ar: 'اختار المخرج موضوع الذنب لفيلمه.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Zu diesem Thema gibt es viele Studien.',
        ar: 'توجد دراسات كثيرة حول هذا الموضوع.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Wahl des Themas ist entscheidend.',
        ar: 'اختيار الموضوع حاسم.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Thema ansprechen', ar: 'يطرح موضوعًا' },
      { de: 'vom Thema abweichen', ar: 'يخرج عن الموضوع' },
      { de: 'ein Thema behandeln', ar: 'يتناول موضوعًا' },
    ],
    derivations: [
      { de: 'thematisch', ar: 'موضوعي', kind: 'صفة' },
      { de: 'die Themenwahl', ar: 'اختيار الموضوع', kind: 'اسم مركب' },
      { de: 'thematisieren', ar: 'يجعله موضوعًا للنقاش', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'die Frage',
        diff: 'سؤال أو مسألة، قد تكون أضيق من الموضوع.',
      },
      {
        other: 'das Sujet',
        diff: 'موضوع فني، بنبرة فصيحة أو أكاديمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich spreche über dem Thema.',
        right: 'Ich spreche über das Thema.',
        why: 'über يأخذ Akkusativ: über das Thema.',
      },
    ],
  },
  {
    id: 'interesse',
    lemma: 'Interesse',
    article: 'das',
    gender: 'n',
    plural: 'Interessen',
    genitive: 'Interesses',
    declension: 'mixed',
    declensionNote:
      'اسم مختلط: des Interesses في المضاف إليه، لكن النصب والجر Interesse؛ الجمع Interessen.',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'اهتمام',
    note: 'محايد، والمضاف إليه Interesses. حرف الجر الثابت: Interesse an + Dativ.',
    senses: [
      {
        ar: 'اهتمام بشيء',
        de: 'Aufmerksamkeit für eine Sache',
      },
      {
        ar: 'مصلحة أو منفعة',
        de: 'Nutzen, Vorteil einer Person oder Gruppe',
        note: 'غالبًا في الجمع: die Interessen.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Interesse an Sprachen ist groß.',
        ar: 'الاهتمام باللغات كبير.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie zeigt kein Interesse an dem Angebot.',
        ar: 'لا تُبدي اهتمامًا بالعرض.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Aus eigenem Interesse hat er den Kurs belegt.',
        ar: 'بدافع اهتمامه الشخصي التحق بالدورة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Vertretung der Interessen ist Aufgabe des Betriebsrats.',
        ar: 'تمثيل المصالح مهمة مجلس العمال.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Interesse haben an', ar: 'له اهتمام بـ' },
      { de: 'Interesse wecken', ar: 'يثير الاهتمام' },
      { de: 'im Interesse von', ar: 'لمصلحة' },
    ],
    derivations: [
      { de: 'sich interessieren', ar: 'يهتم', kind: 'فعل' },
      { de: 'interessant', ar: 'مثير للاهتمام', kind: 'صفة' },
      { de: 'der Interessent', ar: 'المهتم أو الراغب', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Neugier',
        diff: 'فضول لمعرفة ما لا يخصك، أقوى وأقل رسمية.',
      },
      {
        other: 'das Hobby',
        diff: 'هواية تمارسها، لا الاهتمام نفسه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Interesse für Musik.',
        right: 'Ich habe Interesse an Musik.',
        why: 'الحرف الثابت مع Interesse هو an + Dativ.',
      },
    ],
  },
  {
    id: 'name',
    lemma: 'Name',
    article: 'der',
    gender: 'm',
    plural: 'Namen',
    genitive: 'Namens',
    accusativeSingular: 'Namen',
    dativeSingular: 'Namen',
    declension: 'mixed',
    declensionNote:
      'اسم مختلط: des Namens، den/dem Namen، والجمع Namen. لا تبقى Name إلا في المرفوع.',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'اسم',
    note: 'اسم مختلط؛ في النصب والجر يصبح Namen. والجمع Namen أيضًا.',
    senses: [
      {
        ar: 'اسم شخص أو شيء',
        de: 'Bezeichnung einer Person oder Sache',
      },
      {
        ar: 'سمعة وصيت',
        de: 'Ruf, Ansehen',
        note: 'في «einen Namen haben».',
      },
      {
        ar: 'اسم عائلة أو لقب',
        de: 'Familienname',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Sein Name ist Müller, sein Vorname Hans.',
        ar: 'اسم عائلته مولر واسمه الأول هانز.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich habe den Namen vergessen.',
        ar: 'نسيت الاسم.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit diesem Namen kann man in der Branche viel erreichen.',
        ar: 'بهذا الاسم يمكن للمرء أن يحقق الكثير في المجال.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Bedeutung des Namens ist arabisch.',
        ar: 'معنى الاسم عربي.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'seinen Namen nennen', ar: 'يذكر اسمه' },
      { de: 'im Namen von', ar: 'باسم' },
      { de: 'einen Namen machen', ar: 'يصنع اسمًا أو سمعة' },
    ],
    derivations: [
      { de: 'namentlich', ar: 'بالاسم', kind: 'صفة/ظرف' },
      { de: 'die Namensgebung', ar: 'التسمية', kind: 'اسم مركب' },
      { de: 'namenlos', ar: 'بلا اسم', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Titel',
        diff: 'عنوان عمل أو لقب رسمي، لا الاسم الشخصي.',
      },
      {
        other: 'die Bezeichnung',
        diff: 'تسمية أو مصطلح يصف شيئًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kenne seinen Name.',
        right: 'Ich kenne seinen Namen.',
        why: 'الاسم المختلط يأخذ ‑n في النصب: seinen Namen.',
      },
    ],
  },
  {
    id: 'herz',
    lemma: 'Herz',
    article: 'das',
    gender: 'n',
    plural: 'Herzen',
    genitive: 'Herzens',
    dativeSingular: 'Herzen',
    declension: 'mixed',
    declensionNote:
      'اسم مختلط: des Herzens، dem Herzen، لكن النصب das Herz؛ والجمع Herzen.',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'قلب',
    note: 'محايد ومختلط: النصب يبقى Herz، والجر Herzen، والجمع Herzen.',
    senses: [
      {
        ar: 'القلب كعضو',
        de: 'Organ, das Blut pumpt',
      },
      {
        ar: 'مركز أو لبّ شيء',
        de: 'Mitte, Kern',
        register: 'figurative',
        note: 'في «das Herz der Stadt».',
      },
      {
        ar: 'محل المشاعر والعواطف',
        de: 'Sitz der Gefühle',
        register: 'figurative',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Herz der Stadt ist der Marktplatz.',
        ar: 'قلب المدينة هو ساحة السوق.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Sie trägt das Herz auf der Zunge.',
        ar: 'تقول ما في قلبها بلا تحفظ.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'Diese Stadt liegt mir am Herzen.',
        ar: 'هذه المدينة قريبة من قلبي.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Gesundheit des Herzens ist wichtig.',
        ar: 'صحة القلب مهمة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'von Herzen', ar: 'من القلب' },
      { de: 'jemandem ans Herz legen', ar: 'يوصي أحدًا بشيء من قلبه' },
      { de: 'das Herz der Stadt', ar: 'قلب المدينة' },
    ],
    derivations: [
      { de: 'herzlich', ar: 'قلبي أو ودي', kind: 'صفة' },
      { de: 'beherzt', ar: 'جرئ', kind: 'صفة' },
      { de: 'das Herzstück', ar: 'الجزء الأهم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Gemüt',
        diff: 'مزاج أو طبع داخلي، لا العضو ولا مركز الشيء.',
      },
      {
        other: 'die Seele',
        diff: 'روح، أقرب إلى الجوهر الداخلي.',
      },
    ],
    mistakes: [
      {
        wrong: 'der Herz',
        right: 'das Herz',
        why: 'Herz محايد، والجمع Herzen.',
      },
    ],
  },
  {
    id: 'wissen',
    lemma: 'Wissen',
    article: 'das',
    gender: 'n',
    plural: null,
    pluralNote: 'لا جمع للكلمة.',
    genitive: 'Wissens',
    declension: 'strong',
    level: 'B1',
    domain: 'culture',
    countability: 'mass',
    countNote: 'غير معدود: viel Wissen، kein Wissen. لا يُعدّ.',
    ar: 'معرفة',
    note: 'مصدر مستعمل اسمًا، محايد، بلا جمع: das Wissen، des Wissens.',
    special: 'اسم من مصدر الفعل wissen، ويُستعمل بلا جمع.',
    senses: [
      {
        ar: 'معرفة وعلم متراكم',
        de: 'Gesamtheit von Kenntnissen',
      },
      {
        ar: 'علم بمعلومة محددة',
        de: 'Bekanntsein einer Information',
        note: 'في «mein Wissen über etwas».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Wissen ist Macht.',
        ar: 'المعرفة قوة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich stelle mein Wissen zur Verfügung.',
        ar: 'أُتيح معرفتي لمن يحتاجها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit diesem Wissen konnte er die Aufgabe lösen.',
        ar: 'بهذه المعرفة استطاع حل المهمة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen des Wissens sind fließend.',
        ar: 'حدود المعرفة متغيرة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Wissen erwerben', ar: 'يكتسب معرفة' },
      { de: 'nach bestem Wissen', ar: 'بأفضل ما لديه من معرفة' },
      { de: 'das Wissen teilen', ar: 'يتقاسم المعرفة' },
    ],
    derivations: [
      { de: 'wissen', ar: 'يعرف', kind: 'فعل' },
      { de: 'der Wissende', ar: 'العارف', kind: 'اسم' },
      { de: 'wissenschaftlich', ar: 'علمي', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Kenntnis',
        diff: 'معرفة جزئية أو دراية بمعلومة، أقرب من المعرفة الكلية.',
      },
      {
        other: 'die Erkenntnis',
        diff: 'إدراك أو استنتاج توصلت إليه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe viele Wissens.',
        right: 'Ich habe viel Wissen.',
        why: 'Wissen غير معدود، ويأخذ viel لا viele.',
      },
    ],
  },
  {
    id: 'kultur',
    lemma: 'Kultur',
    article: 'die',
    gender: 'f',
    plural: 'Kulturen',
    genitive: 'Kultur',
    declension: 'strong',
    level: 'A2',
    domain: 'culture',
    countability: 'count',
    ar: 'ثقافة',
    note: 'مؤنثة، والجمع Kulturen. وفي الأحياء تعني مستنبتًا جرثوميًا أيضًا.',
    senses: [
      {
        ar: 'ثقافة مجتمع وطرائق حياته',
        de: 'Gesamtheit der Lebensformen einer Gemeinschaft',
      },
      {
        ar: 'زراعة أو استنبات في الأحياء',
        de: 'Anbau von Pflanzen oder Mikroorganismen',
        register: 'formal',
        note: 'لغة متخصصة: eine Kultur anlegen.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kultur prägt die Sprache.',
        ar: 'الثقافة تشكّل اللغة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Das Labor untersucht die Kultur der Bakterien.',
        ar: 'يفحص المختبر مزرعة البكتيريا.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'In der Kultur gibt es viele ungeschriebene Regeln.',
        ar: 'في الثقافة قواعد غير مكتوبة كثيرة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Vielfalt der Kultur ist ein Schatz.',
        ar: 'تنوع الثقافة ثروة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Kultur erleben', ar: 'يعيش الثقافة' },
      { de: 'die Kultur fördern', ar: 'يدعم الثقافة' },
      { de: 'kulturelle Vielfalt', ar: 'تنوع ثقافي' },
    ],
    derivations: [
      { de: 'kulturell', ar: 'ثقافي', kind: 'صفة' },
      { de: 'der Kulturaustausch', ar: 'تبادل ثقافي', kind: 'اسم مركب' },
      { de: 'kultivieren', ar: 'يزرع أو يهذب', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'die Zivilisation',
        diff: 'حضارة أو تمدن، بنبرة تاريخية أوسع.',
      },
      {
        other: 'die Bildung',
        diff: 'تعليم وتكوين ثقافي فردي.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Kultur',
        right: 'die Kultur',
        why: 'Kultur مؤنثة، والجمع Kulturen.',
      },
    ],
  },
]
