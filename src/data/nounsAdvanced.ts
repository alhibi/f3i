import type { Noun } from '../lib/nounTypes'

/**
 * The second shelf of core nouns: the objects and institutions a learner
 * meets between A2 and B2. Each one carries four case examples, the
 * collocations that make it sound German, its word family, the neighbour it
 * is confused with, and the mistake learners actually make.
 *
 * The selection is by need, not by count: book and newspaper, phone and
 * internet, bank and account, hospital and medicine, body and clothes, then
 * travel, insurance, tax, and four abstract nouns for working life.
 */
export const ADVANCED_NOUNS: Noun[] = [
  {
    id: 'buch',
    lemma: 'Buch',
    article: 'das',
    gender: 'n',
    plural: 'Bücher',
    genitive: 'Buches',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'كتاب',
    note: 'الجمع Bücher مع Umlaut. الفعل buchen يعني «يحجز» وليس «يقرأ كتابًا».',
    senses: [
      {
        ar: 'عمل مطبوع مقروء',
        de: 'gebundenes oder gedrucktes Werk zum Lesen',
      },
      {
        ar: 'دفتر حسابات أو سجل تجاري',
        de: 'Buchführung und geschäftliche Aufzeichnungen',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Buch liegt auf dem Tisch.',
        ar: 'الكتاب على الطاولة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich kaufe das Buch für den Kurs.',
        ar: 'أشتري الكتاب للدورة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich lerne aus dem Buch.',
        ar: 'أتعلم من الكتاب.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Titel des Buches ist lang.',
        ar: 'عنوان الكتاب طويل.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Buch lesen', ar: 'يقرأ كتابًا' },
      { de: 'ein Buch schreiben', ar: 'يكتب كتابًا' },
      { de: 'aus einem Buch vorlesen', ar: 'يقرأ بصوت عالٍ من كتاب' },
    ],
    derivations: [
      { de: 'die Buchhandlung', ar: 'مكتبة لبيع الكتب', kind: 'اسم مركب' },
      { de: 'das Büchlein', ar: 'كتيّب صغير', kind: 'اسم' },
      { de: 'buchen', ar: 'يحجز (من الجذر نفسه بمعنى مختلف)', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'das Heft',
        diff: 'الدفتر للتدوين والتمارين، والكتاب عمل منشور أو مجلد.',
      },
      {
        other: 'die Zeitschrift',
        diff: 'المجلة دورية متخصصة تصدر بفترات، والكتاب عمل مستقل بين دفتين.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe viele Buche gelesen.',
        right: 'Ich habe viele Bücher gelesen.',
        why: 'جمع Buch هو Bücher مع Umlaut، لا Buche. النهاية -e تخص أسماء أخرى.',
      },
    ],
  },
  {
    id: 'zeitung',
    lemma: 'Zeitung',
    article: 'die',
    gender: 'f',
    plural: 'Zeitungen',
    genitive: 'Zeitung',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'صحيفة',
    note: 'الجمع Zeitungen. الصحيفة اليومية Zeitung، والمجلة Zeitschrift. لا تخلط بينهما.',
    senses: [
      {
        ar: 'صحيفة يومية تُطبع على ورق',
        de: 'regelmäßig erscheinendes gedrucktes Nachrichtenblatt',
      },
      {
        ar: 'دار الصحافة كجهة ناشرة',
        de: 'Verlag oder Redaktion als Institution',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Zeitung liegt im Flur.',
        ar: 'الصحيفة في المدخل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich abonniere die Zeitung seit einem Jahr.',
        ar: 'أشترك في الصحيفة منذ عام.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Ich lese die Nachricht in der Zeitung.',
        ar: 'أقرأ الخبر في الصحيفة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Redaktion der Zeitung ist klein.',
        ar: 'تحرير الصحيفة صغير.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Zeitung lesen', ar: 'يقرأ الصحيفة' },
      { de: 'die Zeitung abonnieren', ar: 'يشترك في الصحيفة' },
      { de: 'in der Zeitung stehen', ar: 'يُذكر في الصحيفة' },
    ],
    derivations: [
      { de: 'der Zeitungsartikel', ar: 'مقال صحفي', kind: 'اسم مركب' },
      { de: 'die Tageszeitung', ar: 'صحيفة يومية', kind: 'اسم مركب' },
      { de: 'das Zeitungsabo', ar: 'اشتراك صحيفة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Zeitschrift',
        diff: 'المجلة تصدر بفترات أطول وموضوعها متخصص، والصحيفة يومية عامة.',
      },
      {
        other: 'die Nachricht',
        diff: 'الخبر مادة واحدة، والصحيفة الوعاء اليومي الذي يجمع الأخبار.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich lese die Zeitung auf der Zeitung.',
        right: 'Ich lese die Nachricht in der Zeitung.',
        why: 'الصحيفة وعاء للخبر: in der Zeitung، لا on der Zeitung.',
      },
    ],
  },
  {
    id: 'telefon',
    lemma: 'Telefon',
    article: 'das',
    gender: 'n',
    plural: 'Telefone',
    genitive: 'Telefons',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'هاتف',
    note: 'الهاتف الأرضي أو الجهاز عمومًا؛ الهاتف المحمول يُسمى Handy في ألمانيا.',
    senses: [
      {
        ar: 'جهاز للاتصال الصوتي',
        de: 'Gerät zur Übertragung von Telefongesprächen',
      },
      {
        ar: 'خط أو اتصال هاتفي',
        de: 'telefonische Verbindung oder Anschluss',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Telefon klingelt seit einer Minute.',
        ar: 'الهاتف يرن منذ دقيقة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme das Telefon nicht ab.',
        ar: 'لن أرد على الهاتف.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Das Gespräch läuft über das Telefon.',
        ar: 'المكالمة تجري عبر الهاتف.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Nummer des Telefons steht im Vertrag.',
        ar: 'رقم الهاتف مذكور في العقد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ans Telefon gehen', ar: 'يرد على الهاتف' },
      { de: 'am Telefon sprechen', ar: 'يتحدث على الهاتف' },
      { de: 'das Telefon klingelt', ar: 'الهاتف يرن' },
    ],
    derivations: [
      { de: 'telefonieren', ar: 'يتحدث هاتفيًا', kind: 'فعل' },
      { de: 'das Telefongespräch', ar: 'مكالمة هاتفية', kind: 'اسم مركب' },
      { de: 'die Telefonnummer', ar: 'رقم الهاتف', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Handy',
        diff: 'Handy هو الهاتف المحمول، وTelefon غالبًا الجهاز الأرضي أو الخط.',
      },
      {
        other: 'der Anruf',
        diff: 'Anruf مكالمة حدث عابر، وTelefon الجهاز أو الخط نفسه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich rufe dich mit dem Telefon an.',
        right: 'Ich rufe dich per Telefon an.',
        why: 'لوسيلة الاتصال الرسمية نقول per Telefon أو telefonisch، وليس mit dem Telefon في هذا السياق.',
      },
    ],
  },
  {
    id: 'handy',
    lemma: 'Handy',
    article: 'das',
    gender: 'n',
    plural: 'Handys',
    genitive: 'Handys',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'هاتف محمول',
    note: 'كلمة ألمانية خاصة تعني الهاتف المحمول، وليست الإنجليزية handy. الجمع Handys.',
    senses: [
      {
        ar: 'هاتف محمول شخصي',
        de: 'mobiles Telefon für den persönlichen Gebrauch',
      },
      {
        ar: 'رقم الهاتف المحمول نفسه',
        de: 'Mobilnummer als Kontaktweg',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Mein Handy ist fast leer.',
        ar: 'بطارية هاتفي تكاد تفرغ.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe mein Handy vergessen.',
        ar: 'نسيت هاتفي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich suche mit dem Handy nach der Adresse.',
        ar: 'أبحث عن العنوان بالهاتف.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Kamera des Handys ist überraschend gut.',
        ar: 'كاميرا الهاتف جيدة بشكل مفاجئ.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'das Handy aufladen', ar: 'يشحن الهاتف' },
      { de: 'das Handy ausschalten', ar: 'يطفئ الهاتف' },
      { de: 'aufs Handy schauen', ar: 'ينظر إلى الهاتف' },
    ],
    derivations: [
      { de: 'die Handyhülle', ar: 'غلاف الهاتف', kind: 'اسم مركب' },
      { de: 'die Handynummer', ar: 'رقم الهاتف المحمول', kind: 'اسم مركب' },
      { de: 'das Handyverbot', ar: 'حظر استخدام الهاتف', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Telefon',
        diff: 'Telefon أعم، وغالبًا الجهاز الأرضي؛ Handy محمول تحديدًا.',
      },
      {
        other: 'das Smartphone',
        diff: 'Smartphone أدق للهاتف الذكي، وHandy الكلمة اليومية العامة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe kein Handy dabei, ich habe nur ein Telefon.',
        right: 'Ich habe kein Handy dabei, ich habe nur ein Festnetztelefon.',
        why: 'Telefon قد يُفهم هاتفًا محمولًا أيضًا؛ للتوضيح قل Festnetztelefon.',
      },
    ],
  },
  {
    id: 'computer',
    lemma: 'Computer',
    article: 'der',
    gender: 'm',
    plural: 'Computer',
    genitive: 'Computers',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'حاسوب',
    note: 'الجمع بلا تغيير: die Computer. في الألمانية الجنوبية يُستعمل Rechner أيضًا.',
    senses: [
      {
        ar: 'جهاز حاسوب مكتبي أو محمول',
        de: 'elektronisches Gerät zur Datenverarbeitung',
      },
      {
        ar: 'نظام الحاسوب في العمل',
        de: 'Computersystem als Arbeitsmittel',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Computer startet nicht.',
        ar: 'الحاسوب لا يعمل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir kaufen einen neuen Computer.',
        ar: 'نشتري حاسوبًا جديدًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich arbeite an dem Computer.',
        ar: 'أعمل على الحاسوب.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Tastatur des Computers ist schmutzig.',
        ar: 'لوحة مفاتيح الحاسوب متسخة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'den Computer hochfahren', ar: 'يشغّل الحاسوب' },
      { de: 'am Computer arbeiten', ar: 'يعمل على الحاسوب' },
      { de: 'den Computer neu starten', ar: 'يعيد تشغيل الحاسوب' },
    ],
    derivations: [
      { de: 'der Computerbildschirm', ar: 'شاشة الحاسوب', kind: 'اسم مركب' },
      { de: 'computergestützt', ar: 'مدعوم بالحاسوب', kind: 'صفة' },
      { de: 'die Computertastatur', ar: 'لوحة مفاتيح الحاسوب', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Rechner',
        diff: 'Rechner مرادف شائع، لكنه يعني أيضًا الآلة الحاسبة؛ Computer أدق للجهاز.',
      },
      {
        other: 'das Laptop',
        diff: 'Laptop حاسوب محمول بجهاز واحد، وComputer اسم شامل للنوع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich arbeite auf dem Computer.',
        right: 'Ich arbeite am Computer.',
        why: 'العمل على الجهاز يُقال am Computer، لا auf dem Computer.',
      },
    ],
  },
  {
    id: 'internet',
    lemma: 'Internet',
    article: 'das',
    gender: 'n',
    plural: null,
    genitive: 'Internets',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'mass',
    ar: 'الإنترنت',
    note: 'لا جمع له. يُستعمل غالبًا بلا أداة: im Internet، أو مع الأداة عند الحديث عن الشبكة نفسها.',
    senses: [
      {
        ar: 'الشبكة العالمية للمعلومات',
        de: 'weltweites Netzwerk zur Übertragung von Daten',
      },
      {
        ar: 'اتصال الإنترنت في مكان ما',
        de: 'Internetzugang oder Verbindung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Internet ist ausgefallen.',
        ar: 'انقطع الإنترنت.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir brauchen das Internet für die Arbeit.',
        ar: 'نحتاج الإنترنت للعمل.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich habe die Antwort im Internet gefunden.',
        ar: 'وجدت الجواب على الإنترنت.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Geschwindigkeit des Internets ist niedrig.',
        ar: 'سرعة الإنترنت منخفضة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'im Internet suchen', ar: 'يبحث على الإنترنت' },
      { de: 'Zugang zum Internet haben', ar: 'يملك اتصالًا بالإنترنت' },
      { de: 'das Internet nutzen', ar: 'يستخدم الإنترنت' },
    ],
    derivations: [
      { de: 'die Internetseite', ar: 'صفحة إنترنت', kind: 'اسم مركب' },
      { de: 'der Internetzugang', ar: 'اتصال بالإنترنت', kind: 'اسم مركب' },
      { de: 'internetfähig', ar: 'متصل بالإنترنت', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Netz',
        diff: 'Netz أعم، وقد يعني الشبكة الكهربائية أو شبكة النقل؛ Internet محدد.',
      },
      {
        other: 'das WLAN',
        diff: 'WLAN شبكة لاسلكية محلية، وInternet الشبكة العالمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe es in Internet gelesen.',
        right: 'Ich habe es im Internet gelesen.',
        why: 'in + dem = im، والمكان الثابت يأخذ Dativ: im Internet.',
      },
    ],
  },
  {
    id: 'bank',
    lemma: 'Bank',
    article: 'die',
    gender: 'f',
    plural: 'Banken',
    genitive: 'Bank',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'بنك',
    note: 'الجمع Banken للمؤسسة المالية. المقعد يجمع Bänke، وهو اسم مؤنث آخر.',
    senses: [
      {
        ar: 'مؤسسة مالية',
        de: 'Institution für Geldgeschäfte und Konten',
      },
      {
        ar: 'فرع البنك الذي تتعامل معه',
        de: 'Filiale oder Geschäftsstelle einer Bank',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Bank öffnet um neun Uhr.',
        ar: 'يفتح البنك الساعة التاسعة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich rufe die Bank morgen an.',
        ar: 'سأتصل بالبنك غدًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich arbeite bei der Bank.',
        ar: 'أعمل في البنك.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Öffnungszeiten der Bank stehen online.',
        ar: 'ساعات عمل البنك منشورة على الإنترنت.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'zur Bank gehen', ar: 'يذهب إلى البنك' },
      { de: 'ein Konto bei der Bank haben', ar: 'لديه حساب في البنك' },
      { de: 'die Bank anrufen', ar: 'يتصل بالبنك' },
    ],
    derivations: [
      { de: 'der Bankangestellte', ar: 'موظف البنك', kind: 'اسم' },
      { de: 'die Bankfiliale', ar: 'فرع البنك', kind: 'اسم مركب' },
      { de: 'die Bankkarte', ar: 'بطاقة البنك', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Sparkasse',
        diff: 'Sparkasse بنك ادخار محلي غالبًا، وBank اسم عام لأي مؤسسة مصرفية.',
      },
      {
        other: 'die Filiale',
        diff: 'Filiale فرع واحد، وBank المؤسسة أو المبنى كله.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe in die Bank.',
        right: 'Ich gehe zur Bank.',
        why: 'للذهاب إلى مؤسسة نستخدم zu + Dativ: zur Bank، لا in die Bank.',
      },
    ],
  },
  {
    id: 'konto',
    lemma: 'Konto',
    article: 'das',
    gender: 'n',
    plural: 'Konten',
    genitive: 'Kontos',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'حساب مصرفي',
    note: 'الجمع Konten، والمضاف إليه Kontos. في النمسا قد يُسمع Konto أيضًا.',
    senses: [
      {
        ar: 'حساب بنكي',
        de: 'Bankkonto für Einzahlungen und Zahlungen',
      },
      {
        ar: 'حساب لدى مزود خدمة',
        de: 'Nutzerkonto bei einem Dienst',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Konto ist noch nicht aktiv.',
        ar: 'الحساب غير مفعّل بعد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich eröffne ein neues Konto.',
        ar: 'أفتح حسابًا جديدًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Das Geld liegt auf dem Konto.',
        ar: 'المال في الحساب.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Nummer des Kontos steht auf dem Brief.',
        ar: 'رقم الحساب مذكور في الخطاب.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Konto eröffnen', ar: 'يفتح حسابًا' },
      { de: 'Geld aufs Konto überweisen', ar: 'يحوّل مالًا إلى الحساب' },
      { de: 'das Konto kündigen', ar: 'يغلق الحساب' },
    ],
    derivations: [
      { de: 'der Kontostand', ar: 'رصيد الحساب', kind: 'اسم مركب' },
      { de: 'die Kontonummer', ar: 'رقم الحساب', kind: 'اسم مركب' },
      { de: 'das Bankkonto', ar: 'حساب بنكي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Karte',
        diff: 'البطاقة وسيلة دفع، والحساب هو الرصيد والسجل وراءها.',
      },
      {
        other: 'die Überweisung',
        diff: 'Überweisung عملية تحويل، وKonto الحساب الذي تُسجَّل فيه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe ein Konto in der Bank.',
        right: 'Ich habe ein Konto bei der Bank.',
        why: 'الحساب عند البنك يُقال bei der Bank، لا in der Bank.',
      },
    ],
  },
  {
    id: 'krankenhaus',
    lemma: 'Krankenhaus',
    article: 'das',
    gender: 'n',
    plural: 'Krankenhäuser',
    genitive: 'Krankenhauses',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'مستشفى',
    note: 'الجمع Krankenhäuser مع Umlaut. Klinik غالبًا مستشفى متخصص أو جامعي.',
    senses: [
      {
        ar: 'مؤسسة لعلاج المرضى',
        de: 'Einrichtung zur stationären Behandlung',
      },
      {
        ar: 'مبنى المستشفى وإقامة المريض فيه',
        de: 'Gebäude oder Aufenthalt im Krankenhaus',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Krankenhaus liegt am Stadtrand.',
        ar: 'المستشفى على أطراف المدينة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie bringt ihn ins Krankenhaus.',
        ar: 'تأخذه إلى المستشفى.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Er arbeitet in dem Krankenhaus.',
        ar: 'يعمل في المستشفى.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Adresse des Krankenhauses fehlt.',
        ar: 'عنوان المستشفى مفقود.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ins Krankenhaus kommen', ar: 'يُدخل المستشفى' },
      { de: 'im Krankenhaus liegen', ar: 'يرقد في المستشفى' },
      { de: 'aus dem Krankenhaus entlassen werden', ar: 'يُخرج من المستشفى' },
    ],
    derivations: [
      { de: 'der Krankenhausaufenthalt', ar: 'إقامة في المستشفى', kind: 'اسم مركب' },
      { de: 'die Krankenhausrechnung', ar: 'فاتورة المستشفى', kind: 'اسم مركب' },
      { de: 'das Krankenhauspersonal', ar: 'طاقم المستشفى', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Klinik',
        diff: 'Klinik قد تكون متخصصة أو خاصة، وKrankenhaus الاسم العام للمستشفى.',
      },
      {
        other: 'die Notaufnahme',
        diff: 'Notaufnahme قسم طوارئ داخل المستشفى، لا المستشفى كله.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe zum Krankenhaus für eine Operation.',
        right: 'Ich gehe für eine Operation ins Krankenhaus.',
        why: 'الدخول للعلاج يُقال ins Krankenhaus، وليس zum Krankenhaus.',
      },
    ],
  },
  {
    id: 'medikament',
    lemma: 'Medikament',
    article: 'das',
    gender: 'n',
    plural: 'Medikamente',
    genitive: 'Medikaments',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'دواء',
    note: 'الجمع Medikamente. الفعل einnehmen يعني «يتناول دواءً»، وليس «يأخذ» فقط.',
    senses: [
      {
        ar: 'دواء يُستعمل للعلاج',
        de: 'Arzneimittel zur Behandlung einer Krankheit',
      },
      {
        ar: 'علاج دوائي بوصفة',
        de: 'verordnete medikamentöse Behandlung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Medikament wirkt schnell.',
        ar: 'الدواء يعمل سريعًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme das Medikament täglich.',
        ar: 'أتناول الدواء يوميًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich reagiere empfindlich auf das Medikament.',
        ar: 'أتفاعل بحساسية مع الدواء.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Wirkung des Medikaments ist stark.',
        ar: 'تأثير الدواء قوي.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Medikament einnehmen', ar: 'يتناول دواءً' },
      { de: 'ein Medikament verschreiben', ar: 'يصف دواءً' },
      { de: 'ein Medikament absetzen', ar: 'يوقف دواءً' },
    ],
    derivations: [
      { de: 'die Medikamentendosis', ar: 'جرعة الدواء', kind: 'اسم مركب' },
      { de: 'medikamentös', ar: 'دوائي', kind: 'صفة' },
      { de: 'die Medikamentenliste', ar: 'قائمة الأدوية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Arzneimittel',
        diff: 'Arzneimittel مصطلح رسمي وعلمي، وMedikament الكلمة اليومية الشائعة.',
      },
      {
        other: 'die Tablette',
        diff: 'Tablette شكل واحد من الدواء، وMedikament الاسم العام.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich nehme das Medikament mit Wasser.',
        right: 'Ich nehme das Medikament mit Wasser ein.',
        why: 'تناول الدواء يحتاج الفعل einnehmen المنفصل: nimmt … ein.',
      },
    ],
  },
  {
    id: 'gesundheit',
    lemma: 'Gesundheit',
    article: 'die',
    gender: 'f',
    plural: null,
    genitive: 'Gesundheit',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'mass',
    ar: 'صحة',
    note: 'لا جمع لها في الاستعمال العادي. عند العطاس يقول الألمان «Gesundheit!».',
    senses: [
      {
        ar: 'حالة الجسم والعقل السليمة',
        de: 'körperliches und seelisches Wohlbefinden',
      },
      {
        ar: 'الصحة العامة كمجال',
        de: 'öffentliche Gesundheit als Politikbereich',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Gesundheit ist wichtiger als Geld.',
        ar: 'الصحة أهم من المال.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir schätzen unsere Gesundheit erst im Krankheitsfall.',
        ar: 'لا نقدّر صحتنا إلا عند المرض.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich achte auf meine Gesundheit.',
        ar: 'أنتبه إلى صحتي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Wert der Gesundheit zeigt sich im Alter.',
        ar: 'تظهر قيمة الصحة مع التقدم في العمر.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'auf die Gesundheit achten', ar: 'ينتبه إلى الصحة' },
      { de: 'der Gesundheit schaden', ar: 'يضر بالصحة' },
      { de: 'Gesundheit wünschen', ar: 'يتمنى الصحة' },
    ],
    derivations: [
      { de: 'gesund', ar: 'صحي', kind: 'صفة' },
      { de: 'die Gesundheitskarte', ar: 'بطاقة التأمين الصحي', kind: 'اسم مركب' },
      { de: 'der Gesundheitszustand', ar: 'الحالة الصحية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Krankheit',
        diff: 'Krankheit مرض، وGesundheit الحالة السليمة؛ الأول حالة والثاني نقيضها.',
      },
      {
        other: 'das Wohlbefinden',
        diff: 'Wohlbefinden شعور بالراحة أوسع من الصحة الطبية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe eine gute Gesundheit.',
        right: 'Ich bin gesund.',
        why: 'الألمانية تصف الشخص بالصفة gesund، ولا تقول «أملك صحة» بهذا التركيب. للرسمي: Ich erfreue mich guter Gesundheit.',
      },
    ],
  },
  {
    id: 'koerper',
    lemma: 'Körper',
    article: 'der',
    gender: 'm',
    plural: 'Körper',
    genitive: 'Körpers',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'جسم',
    note: 'الجمع بلا تغيير: die Körper. للجسد الميت تُستعمل Leiche، لا Körper.',
    senses: [
      {
        ar: 'جسم الإنسان أو الحيوان',
        de: 'physischer Organismus eines Lebewesens',
      },
      {
        ar: 'الجسم كمجال للطب والرياضة',
        de: 'Körper als Gegenstand von Medizin und Training',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Körper braucht Schlaf.',
        ar: 'الجسم يحتاج إلى النوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sport hält den Körper fit.',
        ar: 'الرياضة تحافظ على لياقة الجسم.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Ich höre auf meinen Körper.',
        ar: 'أستمع إلى جسدي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Abwehrkräfte des Körpers sinken im Winter.',
        ar: 'تنخفض مناعة الجسم في الشتاء.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'den Körper trainieren', ar: 'يدرّب الجسم' },
      { de: 'auf den Körper hören', ar: 'يستمع إلى الجسد' },
      { de: 'dem Körper schaden', ar: 'يضر بالجسم' },
    ],
    derivations: [
      { de: 'körperlich', ar: 'جسدي', kind: 'صفة' },
      { de: 'der Körperbau', ar: 'بنية الجسد', kind: 'اسم مركب' },
      { de: 'die Körpergröße', ar: 'طول الجسم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Figur',
        diff: 'Figur شكل الجسم الخارجي، وKörper الكيان الجسدي كله.',
      },
      {
        other: 'die Leiche',
        diff: 'Leiche جثة ميت، وKörper جسم حي أو ميت بوصفه كيانًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin gut in Körper.',
        right: 'Ich bin körperlich fit.',
        why: 'لا تُستعمل in Körper بهذا المعنى؛ الصفة körperlich أو التركيب körperlich fit.',
      },
    ],
  },
  {
    id: 'kopf',
    lemma: 'Kopf',
    article: 'der',
    gender: 'm',
    plural: 'Köpfe',
    genitive: 'Kopfes',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'رأس',
    note: 'الجمع Köpfe. pro Kopf تعني «للفرد الواحد» في الإحصاءات.',
    senses: [
      {
        ar: 'الرأس كعضو',
        de: 'oberer Körperteil mit Gehirn und Gesicht',
      },
      {
        ar: 'العقل أو الشخص في الإحصاء',
        de: 'Denken oder eine Person als Zähleinheit',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Kopf tut mir weh.',
        ar: 'رأسي يؤلمني.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich senke den Kopf.',
        ar: 'أخفض رأسي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich habe Schmerzen im Kopf.',
        ar: 'لدي ألم في الرأس.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Form des Kopfes ist auffällig.',
        ar: 'شكل الرأس لافت.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'den Kopf schütteln', ar: 'يهز رأسه' },
      { de: 'Kopfschmerzen haben', ar: 'لديه صداع' },
      { de: 'sich den Kopf stoßen', ar: 'يصطدم رأسه' },
    ],
    derivations: [
      { de: 'der Kopfschmerz', ar: 'صداع', kind: 'اسم مركب' },
      { de: 'kopfüber', ar: 'رأسًا على عقب', kind: 'ظرف' },
      { de: 'die Kopfbedeckung', ar: 'غطاء الرأس', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Haupt',
        diff: 'Haupt فصيحة وقديمة للرأس، وتظهر اليوم في تراكيب مثل Hauptstadt.',
      },
      {
        other: 'der Verstand',
        diff: 'Verstand قدرة التفكير، والKopf عضو الرأس.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Schmerzen auf dem Kopf.',
        right: 'Ich habe Schmerzen im Kopf.',
        why: 'الألم داخل الرأس يُقال im Kopf، لا auf dem Kopf.',
      },
    ],
  },
  {
    id: 'hand',
    lemma: 'Hand',
    article: 'die',
    gender: 'f',
    plural: 'Hände',
    genitive: 'Hand',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'يد',
    note: 'الجمع Hände مع Umlaut. الذراع Arm، واليد من المعصم إلى الأصابع.',
    senses: [
      {
        ar: 'اليد كعضو',
        de: 'Körperteil am Ende des Arms mit fünf Fingern',
      },
      {
        ar: 'اليد في التعبيرات المجازية',
        de: 'Hand als Bild für Hilfe, Besitz oder Richtung',
        register: 'figurative',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Hand ist gewaschen.',
        ar: 'اليد مغسولة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich hebe die Hand.',
        ar: 'أرفع يدي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Das Glas liegt in der Hand.',
        ar: 'الكأس في اليد.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Finger der Hand sind kalt.',
        ar: 'أصابع اليد باردة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Hand geben', ar: 'يصافح' },
      { de: 'die Hand heben', ar: 'يرفع يده' },
      { de: 'etwas in der Hand halten', ar: 'يمسك شيئًا بيده' },
    ],
    derivations: [
      { de: 'die Handschrift', ar: 'خط اليد', kind: 'اسم مركب' },
      { de: 'handlich', ar: 'عملي ومريح باليد', kind: 'صفة' },
      { de: 'der Handschuh', ar: 'قفاز', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Arm',
        diff: 'Arm الذراع من الكتف إلى المعصم، وHand الكف والأصابع.',
      },
      {
        other: 'der Finger',
        diff: 'Finger إصبع واحد، وHand الكف والأصابع معًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gebe dir die Hand mit meiner rechten Hand.',
        right: 'Ich gebe dir meine rechte Hand.',
        why: 'التركيب jemandem die Hand geben لا يحتاج تكرار «باليد».',
      },
    ],
  },
  {
    id: 'auge',
    lemma: 'Auge',
    article: 'das',
    gender: 'n',
    plural: 'Augen',
    genitive: 'Auges',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'عين',
    note: 'المضاف إليه Auges، والجمع Augen. العين organ داخلي، والنظرة Blick.',
    senses: [
      {
        ar: 'العين كعضو للبصر',
        de: 'Sinnesorgan zum Sehen',
      },
      {
        ar: 'العين في الحكم والملاحظة',
        de: 'Auge als Bild für Aufmerksamkeit und Urteil',
        register: 'figurative',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Auge ist gerötet.',
        ar: 'العين محمرّة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich schließe das Auge.',
        ar: 'أغلق عيني.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich habe Staub im Auge.',
        ar: 'لدي غبار في عيني.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Farbe des Auges ist braun.',
        ar: 'لون العين بني.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'die Augen schließen', ar: 'يغلق العينين' },
      { de: 'ein Auge auf etwas haben', ar: 'يراقب شيئًا' },
      { de: 'jemandem in die Augen sehen', ar: 'ينظر في عيني أحدهم' },
    ],
    derivations: [
      { de: 'der Augenblick', ar: 'لحظة', kind: 'اسم مركب' },
      { de: 'augenscheinlich', ar: 'على ما يبدو', kind: 'صفة' },
      { de: 'die Augenfarbe', ar: 'لون العين', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Blick',
        diff: 'Blick نظرة أو اتجاه النظر، وAuge العضو نفسه.',
      },
      {
        other: 'das Sehen',
        diff: 'Sehen حاسة الرؤية، وAuge العضو الذي يرى.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe etwas in meinem Auge.',
        right: 'Ich habe etwas im Auge.',
        why: 'العبارة الطبيعية تستخدم im Auge، والأداة الملكية زائدة هنا.',
      },
    ],
  },
  {
    id: 'kleidung',
    lemma: 'Kleidung',
    article: 'die',
    gender: 'f',
    plural: null,
    genitive: 'Kleidung',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'mass',
    ar: 'ملابس',
    note: 'اسم جمعي بلا جمع عادي. القطعة الواحدة Kleidungsstück، والقميص Hemd، والفستان Kleid.',
    senses: [
      {
        ar: 'الملابس كمجموعة',
        de: 'Gesamtheit der Kleidungsstücke',
      },
      {
        ar: 'الملابس كفئة أو صناعة',
        de: 'Bekleidung als Ware oder Branche',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kleidung ist noch feucht.',
        ar: 'الملابس ما زالت رطبة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich packe warme Kleidung ein.',
        ar: 'أحزم ملابس دافئة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich achte auf die Kleidung.',
        ar: 'أنتبه إلى الملابس.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Farbe der Kleidung gefällt mir.',
        ar: 'يعجبني لون الملابس.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'warme Kleidung tragen', ar: 'يرتدي ملابس دافئة' },
      { de: 'Kleidung waschen', ar: 'يغسل الملابس' },
      { de: 'Kleidung anprobieren', ar: 'يقيس الملابس' },
    ],
    derivations: [
      { de: 'das Kleidungsstück', ar: 'قطعة ملابس', kind: 'اسم مركب' },
      { de: 'die Arbeitskleidung', ar: 'ملابس العمل', kind: 'اسم مركب' },
      { de: 'der Kleiderschrank', ar: 'خزانة الملابس', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Wäsche',
        diff: 'Wäsche هي الملابس المعدّة للغسيل أو المغسولة، وKleidung الملابس كملابس.',
      },
      {
        other: 'das Outfit',
        diff: 'Outfit إطلالة منسقة، وKleidung الملابس بوصفها نوعًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kaufe eine neue Kleidung.',
        right: 'Ich kaufe neue Kleidung.',
        why: 'Kleidung جمعي وغير معدود، فلا يأخذ ein/eine ولا يصح جمعه هنا.',
      },
    ],
  },
  {
    id: 'reise',
    lemma: 'Reise',
    article: 'die',
    gender: 'f',
    plural: 'Reisen',
    genitive: 'Reise',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'رحلة',
    note: 'الرحلة الطويلة Reise، والرحلة القصيرة أو السفر اليومي Fahrt. السفر كفعل Reisen.',
    senses: [
      {
        ar: 'رحلة إلى مكان بعيد',
        de: 'längere Fahrt oder Reise an einen anderen Ort',
      },
      {
        ar: 'السفر كنشاط',
        de: 'das Reisen als Tätigkeit',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Reise dauert vier Tage.',
        ar: 'الرحلة تستغرق أربعة أيام.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir planen die Reise im Frühling.',
        ar: 'نخطط للرحلة في الربيع.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Auf der Reise habe ich viel gelesen.',
        ar: 'قرأت كثيرًا أثناء الرحلة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Der Preis der Reise ist gestiegen.',
        ar: 'ارتفع سعر الرحلة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Reise buchen', ar: 'يحجز رحلة' },
      { de: 'auf Reisen gehen', ar: 'يذهب في أسفار' },
      { de: 'von einer Reise zurückkommen', ar: 'يعود من رحلة' },
    ],
    derivations: [
      { de: 'reisen', ar: 'يسافر', kind: 'فعل' },
      { de: 'das Reisebüro', ar: 'مكتب سفر', kind: 'اسم مركب' },
      { de: 'die Reiseversicherung', ar: 'تأمين السفر', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Fahrt',
        diff: 'Fahrt انتقال قصير بالمركبة أو القطار، وReise رحلة أطول وغالبًا بغرض السفر.',
      },
      {
        other: 'der Ausflug',
        diff: 'Ausflug نزهة يوم قصيرة، وReise سفر أطول.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Reise nach Berlin für zwei Stunden.',
        right: 'Ich mache einen Ausflug nach Berlin für zwei Stunden.',
        why: 'رحلة ساعتين ليست Reise؛ Ausflug أنسب للرحلة القصيرة.',
      },
    ],
  },
  {
    id: 'urlaub',
    lemma: 'Urlaub',
    article: 'der',
    gender: 'm',
    plural: 'Urlaube',
    genitive: 'Urlaubs',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'عطلة',
    note: 'الجمع Urlaube. Urlaub من العمل، وFerien عطلة مدرسية. لا تخلط بينهما.',
    senses: [
      {
        ar: 'إجازة من العمل',
        de: 'bezahlte freie Zeit von der Arbeit',
      },
      {
        ar: 'رحلة العطلة نفسها',
        de: 'Reise oder Zeitraum der Erholung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Urlaub beginnt am Freitag.',
        ar: 'تبدأ العطلة يوم الجمعة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme den Urlaub im Juli.',
        ar: 'آخذ العطلة في يوليو.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Urlaub schlafe ich länger.',
        ar: 'أنام أطول في العطلة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Tage des Urlaubs vergehen schnell.',
        ar: 'أيام العطلة تمضي سريعًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Urlaub nehmen', ar: 'يأخذ عطلة' },
      { de: 'in den Urlaub fahren', ar: 'يسافر في عطلة' },
      { de: 'Urlaub beantragen', ar: 'يطلب عطلة' },
    ],
    derivations: [
      { de: 'der Urlaubstag', ar: 'يوم عطلة', kind: 'اسم مركب' },
      { de: 'urlaubsreif', ar: 'بحاجة إلى عطلة', kind: 'صفة' },
      { de: 'die Urlaubsplanung', ar: 'تخطيط العطلة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Ferien',
        diff: 'Ferien عطلة المدارس والجامعات، وUrlaub عطلة العمل.',
      },
      {
        other: 'die Pause',
        diff: 'Pause استراحة قصيرة، وUrlaub أيام عطلة من العمل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache Urlaub nach Italien.',
        right: 'Ich fahre in den Urlaub nach Italien.',
        why: 'الاتجاه إلى العطلة يُقال in den Urlaub fahren، لا Urlaub machen nach.',
      },
    ],
  },
  {
    id: 'hotel',
    lemma: 'Hotel',
    article: 'das',
    gender: 'n',
    plural: 'Hotels',
    genitive: 'Hotels',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'فندق',
    note: 'الجمع Hotels. النزيل Hotelgast، والاستقبال Rezeption.',
    senses: [
      {
        ar: 'مؤسسة إقامة للزوار',
        de: 'Beherbergungsbetrieb mit Zimmern für Gäste',
      },
      {
        ar: 'مبنى الفندق',
        de: 'Gebäude eines Hotels',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Hotel liegt im Zentrum.',
        ar: 'الفندق في المركز.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir buchen das Hotel online.',
        ar: 'نحجز الفندق عبر الإنترنت.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich wohne in dem Hotel.',
        ar: 'أقيم في الفندق.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Rezeption des Hotels ist rund um die Uhr besetzt.',
        ar: 'استقبال الفندق يعمل على مدار الساعة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Hotel buchen', ar: 'يحجز فندقًا' },
      { de: 'im Hotel übernachten', ar: 'يبيت في الفندق' },
      { de: 'vom Hotel abholen lassen', ar: 'يُطلب منه النقل من الفندق' },
    ],
    derivations: [
      { de: 'die Hotelrezeption', ar: 'استقبال الفندق', kind: 'اسم مركب' },
      { de: 'der Hotelgast', ar: 'نزيل الفندق', kind: 'اسم مركب' },
      { de: 'das Hotelzimmer', ar: 'غرفة فندق', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Pension',
        diff: 'Pension إقامة صغيرة عائلية، وHotel مؤسسة أكبر بخدمات كاملة.',
      },
      {
        other: 'die Jugendherberge',
        diff: 'Jugendherberge إقامة مشتركة رخيصة، وHotel غرف خاصة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich wohne in Hotel.',
        right: 'Ich wohne im Hotel.',
        why: 'in + dem = im في المكان الثابت: im Hotel.',
      },
    ],
  },
  {
    id: 'restaurant',
    lemma: 'Restaurant',
    article: 'das',
    gender: 'n',
    plural: 'Restaurants',
    genitive: 'Restaurants',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'مطعم',
    note: 'الجمع Restaurants. في سويسرا قد يُكتب Restaurante. النادل Kellner.',
    senses: [
      {
        ar: 'مكان لتناول الطعام مقابل المال',
        de: 'Gaststätte, in der Speisen serviert werden',
      },
      {
        ar: 'مطعم كجهة عمل أو استثمار',
        de: 'Restaurant als Betrieb',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Restaurant ist heute voll.',
        ar: 'المطعم ممتلئ اليوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich reserviere das Restaurant für acht Uhr.',
        ar: 'أحجز المطعم للثامنة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Wir essen in dem Restaurant.',
        ar: 'نأكل في المطعم.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Küche des Restaurants ist bekannt.',
        ar: 'مطبخ المطعم معروف.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Restaurant reservieren', ar: 'يحجز مطعمًا' },
      { de: 'ins Restaurant gehen', ar: 'يذهب إلى المطعم' },
      { de: 'im Restaurant bestellen', ar: 'يطلب في المطعم' },
    ],
    derivations: [
      { de: 'der Restaurantbesuch', ar: 'زيارة مطعم', kind: 'اسم مركب' },
      { de: 'die Restaurantkette', ar: 'سلسلة مطاعم', kind: 'اسم مركب' },
      { de: 'der Restaurantleiter', ar: 'مدير المطعم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Imbiss',
        diff: 'Imbiss مكان صغير للوجبات السريعة بلا خدمة طاولات، وRestaurant مطعم كامل.',
      },
      {
        other: 'das Café',
        diff: 'Café مشروبات ووجبات خفيفة، وRestaurant وجبات كاملة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe zu dem Restaurant.',
        right: 'Ich gehe in das Restaurant.',
        why: 'الدخول إلى مكان لتناول الطعام يُقال ins Restaurant، لا zum Restaurant.',
      },
    ],
  },
  {
    id: 'versicherung',
    lemma: 'Versicherung',
    article: 'die',
    gender: 'f',
    plural: 'Versicherungen',
    genitive: 'Versicherung',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'تأمين',
    note: 'الجمع Versicherungen. التأمين الصحي Gesetzliche/Krankenversicherung، والسيارة Kfz-Versicherung.',
    senses: [
      {
        ar: 'عقد تأمين',
        de: 'Vertrag zum Schutz vor finanziellen Risiken',
      },
      {
        ar: 'شركة التأمين',
        de: 'Unternehmen, das Versicherungen anbietet',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Versicherung zahlt den Schaden.',
        ar: 'التأمين يدفع قيمة الضرر.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich kündige die Versicherung zum Jahresende.',
        ar: 'ألغي التأمين بنهاية العام.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich bin bei der Versicherung angemeldet.',
        ar: 'أنا مسجل لدى شركة التأمين.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Bedingungen der Versicherung sind kompliziert.',
        ar: 'شروط التأمين معقدة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Versicherung abschließen', ar: 'يعقد تأمينًا' },
      { de: 'die Versicherung kündigen', ar: 'يلغي التأمين' },
      { de: 'sich bei der Versicherung melden', ar: 'يتواصل مع شركة التأمين' },
    ],
    derivations: [
      { de: 'versichern', ar: 'يؤمّن', kind: 'فعل' },
      { de: 'die Versicherungspolice', ar: 'وثيقة التأمين', kind: 'اسم مركب' },
      { de: 'der Versicherungsbeitrag', ar: 'قسط التأمين', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Versorgung',
        diff: 'Versorgung تعني الإمداد أو الرعاية، وVersicherung الحماية المالية التعاقدية.',
      },
      {
        other: 'die Police',
        diff: 'Police وثيقة عقد محدد، وVersicherung نظام التأمين أو العقد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin in der Versicherung angemeldet.',
        right: 'Ich bin bei der Versicherung angemeldet.',
        why: 'التسجيل لدى مؤسسة يُقال bei der Versicherung، لا in der Versicherung.',
      },
    ],
  },
  {
    id: 'steuer',
    lemma: 'Steuer',
    article: 'die',
    gender: 'f',
    plural: 'Steuern',
    genitive: 'Steuer',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'ضريبة',
    note: 'die Steuer (ضريبة) جمعها Steuern. das Steuer (عجلة القيادة) جمعها Steuer — انتبه للأداة.',
    senses: [
      {
        ar: 'مبلغ تجبيه الدولة',
        de: 'staatliche Abgabe auf Einkommen, Waren oder Leistungen',
      },
      {
        ar: 'العبء الضريبي',
        de: 'Steuerlast als finanzielle Belastung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Steuer wird jedes Jahr fällig.',
        ar: 'تُستحق الضريبة كل عام.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich zahle die Steuer im September.',
        ar: 'أدفع الضريبة في سبتمبر.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich habe Fragen zu der Steuer.',
        ar: 'لدي أسئلة بخصوص الضريبة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe der Steuer hängt vom Einkommen ab.',
        ar: 'يعتمد مقدار الضريبة على الدخل.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Steuern zahlen', ar: 'يدفع الضرائب' },
      { de: 'die Steuererklärung abgeben', ar: 'يقدّم الإقرار الضريبي' },
      { de: 'etwas von der Steuer absetzen', ar: 'يخصم شيئًا من الضريبة' },
    ],
    derivations: [
      { de: 'steuerlich', ar: 'ضريبي', kind: 'صفة' },
      { de: 'die Steuererklärung', ar: 'الإقرار الضريبي', kind: 'اسم مركب' },
      { de: 'der Steuerberater', ar: 'مستشار ضريبي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Gebühr',
        diff: 'Gebühr رسم مقابل خدمة محددة، وSteuer ضريبة تجبيها الدولة بلا مقابل مباشر.',
      },
      {
        other: 'der Zoll',
        diff: 'Zoll رسوم على البضائع عبر الحدود، وSteuer ضريبة عامة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich muss die Steuern bezahlen bis Freitag.',
        right: 'Ich muss die Steuern bis Freitag bezahlen.',
        why: 'الزمن bis Freitag يسبق الفعل في النهاية؛ ترتيب الكلمات الألماني لا يضعه بعد المفعول.',
      },
    ],
  },
  {
    id: 'herausforderung',
    lemma: 'Herausforderung',
    article: 'die',
    gender: 'f',
    plural: 'Herausforderungen',
    genitive: 'Herausforderung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'تحدٍّ',
    note: 'اسم طويل، والجمع Herausforderungen. الفعل herausfordern، والصفة herausfordernd.',
    senses: [
      {
        ar: 'مهمة صعبة تتطلب جهدًا',
        de: 'schwierige Aufgabe, die Einsatz verlangt',
      },
      {
        ar: 'استفزاز أو دعوة إلى مواجهة',
        de: 'Aufforderung zum Wettkampf oder Widerspruch',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die neue Aufgabe ist eine Herausforderung.',
        ar: 'المهمة الجديدة تحدٍّ.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme die Herausforderung an.',
        ar: 'أقبل التحدي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Wir wachsen an der Herausforderung.',
        ar: 'ننمو من خلال التحدي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Bewältigung der Herausforderung dauerte Monate.',
        ar: 'استغرق تجاوز التحدي أشهرًا.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Herausforderung annehmen', ar: 'يقبل التحدي' },
      { de: 'vor einer Herausforderung stehen', ar: 'يواجه تحديًا' },
      { de: 'an einer Herausforderung wachsen', ar: 'ينمو من خلال التحدي' },
    ],
    derivations: [
      { de: 'herausfordern', ar: 'يتحدى', kind: 'فعل' },
      { de: 'herausfordernd', ar: 'متطلب أو مستفز', kind: 'صفة' },
      { de: 'der Herausforderer', ar: 'المتحدّي', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'das Problem',
        diff: 'Problem صعوبة تحتاج حلًا، وHerausforderung صعوبة تُرى كفرصة للنمو.',
      },
      {
        other: 'die Schwierigkeit',
        diff: 'Schwierigkeit صعوبة موضوعية، وHerausforderung تحدٍّ يُقبل للنمو.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe eine Herausforderung mit der Sprache.',
        right: 'Die Sprache ist für mich eine Herausforderung.',
        why: 'التحدي يُوصف به الشيء نفسه: etwas ist eine Herausforderung، لا «أملك تحديًا مع».',
      },
    ],
  },
  {
    id: 'entwicklung',
    lemma: 'Entwicklung',
    article: 'die',
    gender: 'f',
    plural: 'Entwicklungen',
    genitive: 'Entwicklung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'count',
    ar: 'تطور',
    note: 'الجمع Entwicklungen. الفعل entwickeln، والصفة entwickelt. في التقنية تعني أيضًا «إصدار/نسخة».',
    senses: [
      {
        ar: 'عملية تغيّر تدريجي',
        de: 'Prozess der Veränderung über die Zeit',
      },
      {
        ar: 'نسخة أو تطوير منتج',
        de: 'erarbeitete Version oder Neuerung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Entwicklung ist noch nicht abgeschlossen.',
        ar: 'التطور لم يكتمل بعد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir beobachten die Entwicklung genau.',
        ar: 'نراقب التطور بدقة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Der Bericht beschäftigt sich mit der Entwicklung.',
        ar: 'يتناول التقرير التطور.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Folgen der Entwicklung sind unklar.',
        ar: 'عواقب التطور غير واضحة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Entwicklung beobachten', ar: 'يراقب تطورًا' },
      { de: 'die Entwicklung vorantreiben', ar: 'يدفع التطور قدمًا' },
      { de: 'eine positive Entwicklung nehmen', ar: 'يشهد تطورًا إيجابيًا' },
    ],
    derivations: [
      { de: 'entwickeln', ar: 'يطوّر', kind: 'فعل' },
      { de: 'entwicklungsfähig', ar: 'قابل للتطوير', kind: 'صفة' },
      { de: 'die Entwicklungsabteilung', ar: 'قسم التطوير', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Entfaltung',
        diff: 'Entfaltung إظهار القدرات الكامنة، وEntwicklung التغيّر الزمني العام.',
      },
      {
        other: 'der Fortschritt',
        diff: 'Fortschritt تقدم إيجابي، وEntwicklung تغيّر محايد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Entwicklung von das Projekt ist gut.',
        right: 'Die Entwicklung des Projekts ist gut.',
        why: 'بعد Entwicklung يأتي Genitiv: des Projekts، لا von das Projekt.',
      },
    ],
  },
  {
    id: 'verantwortung',
    lemma: 'Verantwortung',
    article: 'die',
    gender: 'f',
    plural: 'Verantwortungen',
    genitive: 'Verantwortung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'مسؤولية',
    note: 'الجمع نادر في الاستعمال اليومي. التركيب الأساسي: Verantwortung für etwas übernehmen.',
    senses: [
      {
        ar: 'مسؤولية عن عمل أو شخص',
        de: 'Pflicht, für etwas oder jemanden einzustehen',
      },
      {
        ar: 'المساءلة أمام جهة',
        de: 'Rechenschaft gegenüber einer Instanz',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Verantwortung liegt beim Team.',
        ar: 'المسؤولية على الفريق.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie übernimmt die Verantwortung.',
        ar: 'تتحمل المسؤولية.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Verantwortung wächst der Druck.',
        ar: 'مع المسؤولية يزداد الضغط.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen der Verantwortung sind nicht klar.',
        ar: 'حدود المسؤولية غير واضحة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Verantwortung übernehmen', ar: 'يتحمل المسؤولية' },
      { de: 'Verantwortung tragen', ar: 'يحمل المسؤولية' },
      { de: 'jemanden zur Verantwortung ziehen', ar: 'يحاسب أحدًا' },
    ],
    derivations: [
      { de: 'verantworten', ar: 'يتحمل مسؤولية', kind: 'فعل' },
      { de: 'verantwortlich', ar: 'مسؤول', kind: 'صفة' },
      { de: 'die Verantwortungsbereitschaft', ar: 'استعداد لتحمل المسؤولية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Pflicht',
        diff: 'Pflicht واجب محدد، وVerantwortung أوسع: تحمّل النتائج أمام الآخرين.',
      },
      {
        other: 'die Haftung',
        diff: 'Haftung مسؤولية قانونية أو مالية، وVerantwortung أوسع أخلاقيًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe die Verantwortung über das Projekt.',
        right: 'Ich habe die Verantwortung für das Projekt.',
        why: 'الصيغة الثابتة Verantwortung für + Akkusativ، لا über.',
      },
    ],
  },
  {
    id: 'zusammenhang',
    lemma: 'Zusammenhang',
    article: 'der',
    gender: 'm',
    plural: 'Zusammenhänge',
    genitive: 'Zusammenhangs',
    declension: 'strong',
    level: 'B2',
    domain: 'culture',
    countability: 'count',
    ar: 'ارتباط',
    note: 'الجمع Zusammenhänge مع Umlaut. التركيب im Zusammenhang mit = فيما يتصل بـ.',
    senses: [
      {
        ar: 'علاقة سبب أو معنى بين شيئين',
        de: 'Verbindung oder Beziehung zwischen Sachverhalten',
      },
      {
        ar: 'سياق الكلام',
        de: 'Kontext, in dem etwas verstanden wird',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Zusammenhang ist nicht eindeutig.',
        ar: 'الارتباط ليس واضحًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich erkenne den Zusammenhang nicht.',
        ar: 'لا أرى الارتباط.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In dem Zusammenhang fehlt eine Erklärung.',
        ar: 'في هذا السياق ينقص تفسير.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Analyse des Zusammenhangs ist schwierig.',
        ar: 'تحليل الارتباط صعب.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Zusammenhang erkennen', ar: 'يدرك ارتباطًا' },
      { de: 'im Zusammenhang mit', ar: 'فيما يتصل بـ' },
      { de: 'aus dem Zusammenhang reißen', ar: 'ينتزع من السياق' },
    ],
    derivations: [
      { de: 'zusammenhängen', ar: 'يرتبط', kind: 'فعل' },
      { de: 'zusammenhanglos', ar: 'بلا ارتباط', kind: 'صفة' },
      { de: 'zusammenhängend', ar: 'مترابط', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Verbindung',
        diff: 'Verbindung صلة أو اتصال مادي أو شخصي، وZusammenhang علاقة تفسيرية بين وقائع.',
      },
      {
        other: 'der Kontext',
        diff: 'Kontext السياق المحيط، وZusammenhang علاقة تفسيرية بين وقائع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das steht im Zusammenhang von dem Thema.',
        right: 'Das steht im Zusammenhang mit dem Thema.',
        why: 'التركيب الثابت هو im Zusammenhang mit + Dativ، لا von.',
      },
    ],
  },
]
