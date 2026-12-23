import type { Noun } from '../lib/nounTypes'

/**
 * Twelve everyday nouns for life in Germany: the offices, contracts and
 * payments a newcomer meets in the first months. Each one carries four case
 * examples, with every sense illustrated.
 */
export const EVERYDAY_LIFE_NOUNS: Noun[] = [
  {
    id: 'krankenkasse',
    lemma: 'Krankenkasse',
    article: 'die',
    gender: 'f',
    plural: 'Krankenkassen',
    genitive: 'Krankenkasse',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'صندوق التأمين الصحي',
    note: 'مؤسسة التأمين الصحي القانوني في ألمانيا. يُقال: bei einer Krankenkasse versichert sein. الجمع Krankenkassen.',
    senses: [
      {
        ar: 'مؤسسة التأمين الصحي القانوني',
        de: 'Träger der gesetzlichen Krankenversicherung',
      },
      {
        ar: 'اشتراك التأمين الصحي الشهري (مجازًا)',
        de: 'Beitrag zur Krankenversicherung, umgangssprachlich',
        register: 'colloquial',
        note: 'استعمال شائع في الكلام اليومي: «die Krankenkasse zahlen» أي دفع الاشتراك.',
        examples: [
          {
            de: 'Die Krankenkasse wird direkt vom Gehalt abgezogen.',
            ar: 'يُخصم اشتراك التأمين الصحي مباشرة من الراتب.',
          },
        ],
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Meine Krankenkasse übernimmt die Kosten für die Behandlung.',
        ar: 'يتحمل صندوق التأمين الصحي الخاص بي تكاليف العلاج.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich möchte meine Krankenkasse wechseln.',
        ar: 'أريد تغيير صندوق التأمين الصحي الخاص بي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Bei welcher Krankenkasse sind Sie versichert?',
        ar: 'في أي صندوق تأمين صحي أنت مؤمَّن؟',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Leistungen der Krankenkasse sind gesetzlich geregelt.',
        ar: 'خدمات صندوق التأمين الصحي منظمة قانونًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'bei einer Krankenkasse versichert sein', ar: 'يكون مؤمَّنًا لدى صندوق تأمين صحي' },
      { de: 'die Krankenkasse wechseln', ar: 'يغيّر صندوق التأمين الصحي' },
      { de: 'eine Rechnung bei der Krankenkasse einreichen', ar: 'يقدّم فاتورة إلى صندوق التأمين الصحي' },
      { de: 'die gesetzliche Krankenkasse', ar: 'صندوق التأمين الصحي القانوني' },
    ],
    derivations: [
      { de: 'krank', ar: 'مريض', kind: 'صفة' },
      { de: 'die Krankenversicherung', ar: 'التأمين الصحي', kind: 'اسم' },
      { de: 'der Krankenkassenbeitrag', ar: 'اشتراك التأمين الصحي', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Krankenversicherung',
        diff: 'Krankenversicherung هي التأمين نفسه (النظام والتغطية)، وKrankenkasse هي المؤسسة التي تدير التأمين القانوني.',
      },
      {
        other: 'das Krankenhaus',
        diff: 'Krankenhaus مستشفى يُعالَج فيه المرضى، وKrankenkasse مؤسسة التأمين التي تدفع الفاتورة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin in der Krankenkasse.',
        right: 'Ich bin bei einer Krankenkasse versichert.',
        why: 'يُقال مع المؤسسة: bei einer Krankenkasse versichert sein، لا in der Krankenkasse.',
      },
    ],
  },
  {
    id: 'aufenthaltstitel',
    lemma: 'Aufenthaltstitel',
    article: 'der',
    gender: 'm',
    plural: 'Aufenthaltstitel',
    genitive: 'Aufenthaltstitels',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'تصريح الإقامة',
    note: 'وثيقة رسمية تسمح للأجنبي بالإقامة في ألمانيا. الجمع هو أيضًا Aufenthaltstitel. ويشمل أنواعًا مثل Aufenthaltserlaubnis وNiederlassungserlaubnis.',
    senses: [
      {
        ar: 'تصريح رسمي بالإقامة في بلد أجنبي',
        de: 'amtliche Erlaubnis, in einem Land zu wohnen',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Mein Aufenthaltstitel ist bis nächsten März gültig.',
        ar: 'تصريح إقامتي صالح حتى مارس القادم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich muss meinen Aufenthaltstitel verlängern lassen.',
        ar: 'يجب أن أمدّد تصريح إقامتي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Aufenthaltstitel darf ich in Deutschland arbeiten.',
        ar: 'بتصريح الإقامة يُسمح لي بالعمل في ألمانيا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Gültigkeit des Aufenthaltstitels endet im Juni.',
        ar: 'تنتهي صلاحية تصريح الإقامة في يونيو.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Aufenthaltstitel beantragen', ar: 'يقدّم طلب تصريح إقامة' },
      { de: 'den Aufenthaltstitel verlängern', ar: 'يمدّد تصريح الإقامة' },
      { de: 'einen gültigen Aufenthaltstitel besitzen', ar: 'يحمل تصريح إقامة ساريًا' },
      { de: 'der Aufenthaltstitel läuft ab', ar: 'تنتهي صلاحية تصريح الإقامة' },
    ],
    derivations: [
      { de: 'sich aufhalten', ar: 'يقيم / يمكث', kind: 'فعل' },
      { de: 'der Aufenthalt', ar: 'الإقامة', kind: 'اسم' },
      { de: 'die Aufenthaltserlaubnis', ar: 'إذن الإقامة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'das Visum',
        diff: 'Visum تأشيرة دخول تُطلب عادة قبل السفر، وAufenthaltstitel تصريح إقامة طويل الأمد يُصدر غالبًا بعد الوصول.',
      },
      {
        other: 'die Aufenthaltserlaubnis',
        diff: 'Aufenthaltserlaubnis نوع مؤقت من Aufenthaltstitel، أما Niederlassungserlaubnis فنوع دائم منه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe einen Aufenthaltstitel für zwei Jahre gemacht.',
        right: 'Ich habe einen Aufenthaltstitel für zwei Jahre beantragt.',
        why: 'التصريح الرسمي لا «يُصنع» بل يُطلب: einen Aufenthaltstitel beantragen.',
      },
    ],
  },
  {
    id: 'anmeldung',
    lemma: 'Anmeldung',
    article: 'die',
    gender: 'f',
    plural: 'Anmeldungen',
    genitive: 'Anmeldung',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'تسجيل',
    note: 'تسجيل رسمي (سكن، جامعة، موعد) أو مكتب الاستقبال. الفعل anmelden، والمضاد Abmeldung.',
    senses: [
      {
        ar: 'تسجيل رسمي لدى جهة',
        de: 'offizielle Registrierung bei einer Stelle',
      },
      {
        ar: 'مكتب الاستقبال حيث يُسجَّل الوافدون',
        de: 'Empfang, an dem man sich anmeldet',
        note: 'شائع في العيادات والفنادق والمؤسسات.',
        examples: [
          {
            de: 'Die Anmeldung ist im Erdgeschoss links.',
            ar: 'مكتب الاستقبال في الطابق الأرضي على اليسار.',
          },
        ],
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Anmeldung beim Bürgeramt dauert nur wenige Minuten.',
        ar: 'لا يستغرق التسجيل في مكتب شؤون المواطنين سوى دقائق قليلة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe die Anmeldung gestern online abgeschickt.',
        ar: 'أرسلتُ التسجيل عبر الإنترنت أمس.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Bei der Anmeldung brauchen Sie nur Ihren Pass.',
        ar: 'عند التسجيل تحتاج إلى جواز سفرك فقط.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Bestätigung der Anmeldung kommt per Post.',
        ar: 'يصل تأكيد التسجيل بالبريد.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Anmeldung ausfüllen', ar: 'يملأ استمارة التسجيل' },
      { de: 'zur Anmeldung gehen', ar: 'يذهب إلى التسجيل' },
      { de: 'die Bestätigung der Anmeldung', ar: 'تأكيد التسجيل' },
      { de: 'eine Anmeldung beim Bürgeramt', ar: 'تسجيل في مكتب شؤون المواطنين' },
    ],
    derivations: [
      { de: 'anmelden', ar: 'يسجّل', kind: 'فعل' },
      { de: 'die Abmeldung', ar: 'إلغاء التسجيل', kind: 'اسم' },
      { de: 'das Anmeldeformular', ar: 'استمارة التسجيل', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Bewerbung',
        diff: 'Bewerbung طلب توظيف أو دراسة مع سيرة ذاتية، وAnmeldung تسجيل إداري بسيط.',
      },
      {
        other: 'der Antrag',
        diff: 'Antrag طلب رسمي للحصول على شيء، وAnmeldung إبلاغ الجهة بوجودك أو اشتراكك.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe meine Anmeldung im Bürgeramt gemacht.',
        right: 'Ich habe mich im Bürgeramt angemeldet.',
        why: 'الأفصح استخدام الفعل anmelden مع sich: sich anmelden، بدل «عمل التسجيل».',
      },
    ],
  },
  {
    id: 'buergeramt',
    lemma: 'Bürgeramt',
    article: 'das',
    gender: 'n',
    plural: 'Bürgerämter',
    genitive: 'Bürgeramts',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'مكتب شؤون المواطنين',
    note: 'المكتب البلدي الذي يُسجَّل فيه العنوان وتُصدر فيه الهوية والوثائق. الجمع Bürgerämter. يُسمّى في بعض المدن Bürgerbüro أو Meldeamt.',
    senses: [
      {
        ar: 'مكتب بلدي لخدمات المواطنين',
        de: 'städtische Behörde für Melde- und Ausweisdienste',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Bürgeramt ist heute bis zwölf Uhr geöffnet.',
        ar: 'مكتب شؤون المواطنين مفتوح اليوم حتى الساعة الثانية عشرة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich muss das Bürgeramt wegen meines Ausweises besuchen.',
        ar: 'يجب أن أزور مكتب شؤون المواطنين من أجل بطاقة هويتي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Bürgeramt bekommt man einen Termin oft erst nach Wochen.',
        ar: 'في مكتب شؤون المواطنين لا يحصل المرء على موعد غالبًا إلا بعد أسابيع.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Öffnungszeiten des Bürgeramts stehen online.',
        ar: 'ساعات عمل مكتب شؤون المواطنين متاحة على الإنترنت.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Termin beim Bürgeramt vereinbaren', ar: 'يحجز موعدًا في مكتب شؤون المواطنين' },
      { de: 'sich beim Bürgeramt anmelden', ar: 'يسجّل عنوانه في مكتب شؤون المواطنين' },
      { de: 'beim Bürgeramt einen Ausweis beantragen', ar: 'يطلب بطاقة هوية من مكتب شؤون المواطنين' },
    ],
    derivations: [
      { de: 'der Bürger', ar: 'المواطن', kind: 'اسم' },
      { de: 'das Amt', ar: 'المكتب أو الدائرة', kind: 'اسم' },
      { de: 'bürgerlich', ar: 'مدني / بلدي', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Bürgerbüro',
        diff: 'Bürgerbüro تسمية مشابهة في بعض المدن لخدمات المواطنين، وBürgeramt هو الاسم الرسمي الشائع في مدن كثيرة.',
      },
      {
        other: 'das Ausländeramt',
        diff: 'Ausländeramt يختص بشؤون الأجانب وتصاريح الإقامة، وBürgeramt يختص بتسجيل العنوان والهوية لجميع السكان.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe zu das Bürgeramt.',
        right: 'Ich gehe zum Bürgeramt.',
        why: 'حرف الجر zu يأخذ Dativ دائمًا: zum Bürgeramt (zu + dem).',
      },
    ],
  },
  {
    id: 'kaution',
    lemma: 'Kaution',
    article: 'die',
    gender: 'f',
    plural: 'Kautionen',
    genitive: 'Kaution',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    ar: 'مبلغ التأمين (الإيجار)',
    note: 'مبلغ يُدفع ضمانًا ويُسترد لاحقًا، خاصة عند استئجار شقة (Mietkaution). يُستعمل معها: eine Kaution zahlen أو einbehalten.',
    senses: [
      {
        ar: 'مبلغ يُدفع ضمانًا ويُسترد لاحقًا',
        de: 'Geldbetrag als Sicherheit, der später zurückgezahlt wird',
      },
      {
        ar: 'كفالة مالية للإفراج المؤقت عن متهم',
        de: 'Geldbetrag, der als Sicherheit für die vorläufige Freilassung gezahlt wird',
        examples: [
          {
            de: 'Der Angeklagte kam gegen eine Kaution von zehntausend Euro frei.',
            ar: 'أُفرج عن المتهم مقابل كفالة قدرها عشرة آلاف يورو.',
          },
        ],
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kaution beträgt drei Monatsmieten.',
        ar: 'يبلغ مبلغ التأمين ثلاثة إيجارات شهرية.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Vermieter verlangt eine Kaution von zwei Monatsmieten.',
        ar: 'يطالب المؤجّر بمبلغ تأمين يعادل إيجار شهرين.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Kaution haftet der Mieter für Schäden.',
        ar: 'بمبلغ التأمين يضمن المستأجر الأضرار.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Rückzahlung der Kaution erfolgt nach dem Auszug.',
        ar: 'يُسترد مبلغ التأمين بعد مغادرة الشقة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Kaution zahlen', ar: 'يدفع مبلغ التأمين' },
      { de: 'die Kaution zurückbekommen', ar: 'يستعيد مبلغ التأمين' },
      { de: 'die Kaution einbehalten', ar: 'يحتفظ بمبلغ التأمين' },
      { de: 'eine Kaution von drei Monatsmieten', ar: 'مبلغ تأمين يعادل ثلاثة إيجارات شهرية' },
    ],
    derivations: [
      { de: 'die Mietkaution', ar: 'تأمين الإيجار', kind: 'اسم' },
      { de: 'die Kautionszahlung', ar: 'دفع مبلغ التأمين', kind: 'اسم' },
      { de: 'kautionsfrei', ar: 'بدون مبلغ تأمين', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Miete',
        diff: 'Miete إيجار شهري متكرر، وKaution مبلغ ضمان يُدفع مرة واحدة ويُسترد عند المغادرة.',
      },
      {
        other: 'die Anzahlung',
        diff: 'Anzahlung دفعة أولى تُخصم من الثمن، وKaution ضمان يُعاد إليك إذا لم تتسبب بأضرار.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das Kaution ist zu hoch.',
        right: 'Die Kaution ist zu hoch.',
        why: 'Kaution مؤنث (die Kaution)، فلا تقل «das Kaution».',
      },
    ],
  },
  {
    id: 'miete',
    lemma: 'Miete',
    article: 'die',
    gender: 'f',
    plural: 'Mieten',
    genitive: 'Miete',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'both',
    countNote: 'يُجمع Mieten، ويُستعمل أيضًا بلا جمع للحديث عن الإيجار ككل.',
    ar: 'الإيجار',
    note: 'ما يدفعه المستأجر شهريًا للسكن. الفعل mieten، والمؤجّر Vermieter، والمستأجر Mieter. لا تخلطها بـ Pacht (إيجار أرض أو مزرعة).',
    senses: [
      {
        ar: 'مبلغ يُدفع مقابل استئجار مسكن',
        de: 'regelmäßig gezahlter Betrag für eine Wohnung oder ein Haus',
      },
      {
        ar: 'بدل استئجار شيء آخر (سيارة، دراجة، معدات)',
        de: 'Entgelt für die Überlassung einer Sache',
        examples: [
          {
            de: 'Die Miete für das Fahrrad beträgt zehn Euro pro Tag.',
            ar: 'يبلغ بدل استئجار الدراجة عشرة يورو في اليوم.',
          },
        ],
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Miete wird jeden Monat am Ersten fällig.',
        ar: 'يستحق الإيجار في الأول من كل شهر.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir können die Miete diesen Monat nicht pünktlich zahlen.',
        ar: 'لا نستطيع دفع الإيجار في موعده هذا الشهر.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Neben der Miete kommen noch die Nebenkosten dazu.',
        ar: 'إلى جانب الإيجار تأتي أيضًا التكاليف الإضافية.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Erhöhung der Miete ist nur mit Zustimmung erlaubt.',
        ar: 'لا يُسمح بزيادة الإيجار إلا بالموافقة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Miete zahlen', ar: 'يدفع الإيجار' },
      { de: 'die Miete erhöhen', ar: 'يرفع الإيجار' },
      { de: 'die Miete ist fällig', ar: 'يحين موعد دفع الإيجار' },
      { de: 'die Miete inklusive Nebenkosten', ar: 'الإيجار شامل التكاليف الإضافية' },
    ],
    derivations: [
      { de: 'mieten', ar: 'يستأجر', kind: 'فعل' },
      { de: 'der Mieter', ar: 'المستأجر', kind: 'اسم' },
      { de: 'die Mietwohnung', ar: 'شقة مستأجرة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Nebenkosten',
        diff: 'Nebenkosten تكاليف إضافية للتدفئة والماء والنفايات، وMiete هي الدفعة الأساسية لاستعمال المسكن.',
      },
      {
        other: 'die Pacht',
        diff: 'Pacht إيجار أرض أو مزرعة أو محل تجاري، وMiete إيجار مسكن أو شيء يُستأجر.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich wohne in Miete.',
        right: 'Ich wohne zur Miete.',
        why: 'العبارة الثابتة هي zur Miete wohnen (بالإيجار)، لا in Miete.',
      },
    ],
  },
  {
    id: 'vermieter',
    lemma: 'Vermieter',
    article: 'der',
    gender: 'm',
    plural: 'Vermieter',
    genitive: 'Vermieters',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'المؤجِّر (صاحب العقار)',
    note: 'صاحب العقار الذي يؤجّره. المؤنث Vermieterin، والمضاد Mieter. تُستعمل أيضًا للتأجير غير العقاري.',
    senses: [
      {
        ar: 'من يؤجّر مسكنًا أو عقارًا',
        de: 'Person oder Firma, die eine Wohnung oder ein Haus vermietet',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Vermieter hat die Heizung noch nicht repariert.',
        ar: 'لم يُصلح المؤجّر التدفئة بعد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich muss den Vermieter wegen der Nebenkosten anrufen.',
        ar: 'يجب أن أتصل بالمؤجّر بخصوص التكاليف الإضافية.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Dem Vermieter gehört das ganze Haus.',
        ar: 'يملك المؤجّر المبنى بأكمله.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Zustimmung des Vermieters ist erforderlich.',
        ar: 'موافقة المؤجّر مطلوبة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'den Vermieter informieren', ar: 'يُبلغ المؤجّر' },
      { de: 'die Zustimmung des Vermieters einholen', ar: 'يحصل على موافقة المؤجّر' },
      { de: 'mit dem Vermieter sprechen', ar: 'يتحدث مع المؤجّر' },
    ],
    derivations: [
      { de: 'vermieten', ar: 'يؤجّر', kind: 'فعل' },
      { de: 'die Vermieterin', ar: 'المؤجّرة', kind: 'اسم' },
      { de: 'die Vermietung', ar: 'التأجير', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Mieter',
        diff: 'Mieter هو المستأجر الذي يدفع الإيجار، وVermieter هو المالك الذي يؤجّر المسكن.',
      },
      {
        other: 'der Eigentümer',
        diff: 'Eigentümer هو المالك قانونيًا (وقد يسكن العقار بنفسه)، وVermieter هو من يؤجّر العقار للغير.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich rufe meinem Vermieter an.',
        right: 'Ich rufe meinen Vermieter an.',
        why: 'الفعل anrufen يأخذ Akkusativ: meinen Vermieter.',
      },
    ],
  },
  {
    id: 'nebenkosten',
    lemma: 'Nebenkosten',
    article: 'die',
    gender: 'f',
    plural: 'Nebenkosten',
    pluralOnly: true,
    pluralNote: 'جمع فقط: التكاليف الإضافية للإيجار. لا يُستعمل مفردها عادة.',
    genitive: '',
    declension: 'strong',
    declensionNote:
      'جمع فقط: die Nebenkosten، den Nebenkosten (لأن الجمع ينتهي بـ -n)، der Nebenkosten. لا مفرد مستعمل.',
    level: 'B1',
    domain: 'everyday',
    countability: 'count',
    countNote: 'جمع فقط: تُعدّ بنودًا (die Nebenkosten)، ولا تُستعمل بالمفرد.',
    ar: 'التكاليف الإضافية للإيجار',
    note: 'مصاريف التدفئة والماء والنفايات وصيانة المبنى التي تُدفع مع الإيجار. تُختصر في العقود بـ NK.',
    special: 'جمع فقط (Pluraletantum): يُستعمل دائمًا بصيغة الجمع.',
    senses: [
      {
        ar: 'تكاليف إضافية تُدفع مع الإيجار',
        de: 'zusätzliche Kosten für Heizung, Wasser und Hausbetrieb neben der Grundmiete',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Nebenkosten sind im Mietvertrag genau aufgeführt.',
        ar: 'التكاليف الإضافية مدرجة بدقة في عقد الإيجار.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir zahlen die Miete und die Nebenkosten per Überweisung.',
        ar: 'ندفع الإيجار والتكاليف الإضافية بالتحويل البنكي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit den Nebenkosten zahlt sie 950 Euro im Monat.',
        ar: 'مع التكاليف الإضافية تدفع 950 يورو شهريًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe der Nebenkosten hängt vom Verbrauch ab.',
        ar: 'يعتمد مقدار التكاليف الإضافية على الاستهلاك.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Nebenkosten zahlen', ar: 'يدفع التكاليف الإضافية' },
      { de: 'die Nebenkosten sind in der Miete enthalten', ar: 'التكاليف الإضافية مشمولة في الإيجار' },
      { de: 'eine Abrechnung der Nebenkosten', ar: 'كشف حساب التكاليف الإضافية' },
      { de: 'die Nebenkosten senken', ar: 'يخفض التكاليف الإضافية' },
    ],
    derivations: [
      { de: 'die Nebenkostenabrechnung', ar: 'كشف حساب التكاليف الإضافية', kind: 'اسم' },
      { de: 'die Nebenkostenpauschale', ar: 'مبلغ ثابت للتكاليف الإضافية', kind: 'اسم' },
      { de: 'neben', ar: 'بجانب', kind: 'ظرف' },
    ],
    confusions: [
      {
        other: 'die Miete',
        diff: 'Miete هي الإيجار الأساسي (Kaltmiete)، وNebenkosten تكاليف إضافية للتدفئة والماء والنفايات.',
      },
      {
        other: 'die Betriebskosten',
        diff: 'Betriebskosten مصطلح قانوني يشمل تكاليف تشغيل المبنى، وNebenkosten هو الاسم الشائع لها في عقود الإيجار.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Nebenkosten ist nicht in der Miete enthalten.',
        right: 'Die Nebenkosten sind nicht in der Miete enthalten.',
        why: 'Nebenkosten جمع فقط، فيأخذ الفعل sind لا ist.',
      },
      {
        wrong: 'Die Nebenkost ist zu hoch.',
        right: 'Die Nebenkosten sind zu hoch.',
        why: 'الكلمة تُستعمل بصيغة الجمع فقط: die Nebenkosten.',
      },
    ],
  },
  {
    id: 'lebenslauf',
    lemma: 'Lebenslauf',
    article: 'der',
    gender: 'm',
    plural: 'Lebensläufe',
    genitive: 'Lebenslaufs',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'السيرة الذاتية',
    note: 'ملخص مؤهلاتك وخبراتك المقدَّم مع طلب عمل. الجمع Lebensläufe. يُقدَّم غالبًا بصيغة PDF وبشكل جدولي (tabellarisch).',
    senses: [
      {
        ar: 'ملخص مكتوب للمؤهلات والخبرات',
        de: 'schriftliche Übersicht über Ausbildung und Berufserfahrung',
      },
      {
        ar: 'مسار الحياة وتطورها',
        de: 'Verlauf und Entwicklung eines Lebens',
        examples: [
          {
            de: 'Der Lebenslauf der Künstlerin lässt sich in drei Phasen teilen.',
            ar: 'يمكن تقسيم مسار حياة الفنانة إلى ثلاث مراحل.',
          },
        ],
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Mein Lebenslauf ist zwei Seiten lang.',
        ar: 'سيرتي الذاتية من صفحتين.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Bitte senden Sie uns Ihren Lebenslauf als PDF.',
        ar: 'يرجى إرسال سيرتك الذاتية إلينا بصيغة PDF.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Lebenslauf steht meine letzte Arbeitsstelle.',
        ar: 'في السيرة الذاتية وظيفتي الأخيرة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Angaben des Lebenslaufs müssen vollständig sein.',
        ar: 'يجب أن تكون بيانات السيرة الذاتية كاملة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Lebenslauf schreiben', ar: 'يكتب سيرة ذاتية' },
      { de: 'den Lebenslauf aktualisieren', ar: 'يحدّث السيرة الذاتية' },
      { de: 'einen tabellarischen Lebenslauf erstellen', ar: 'يُعدّ سيرة ذاتية في جدول' },
      { de: 'Lebenslauf und Zeugnisse beifügen', ar: 'يُرفق السيرة الذاتية والشهادات' },
    ],
    derivations: [
      { de: 'das Leben', ar: 'الحياة', kind: 'اسم' },
      { de: 'der Lauf', ar: 'المسار أو السير', kind: 'اسم' },
      { de: 'lebenslang', ar: 'مدى الحياة', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Anschreiben',
        diff: 'Anschreiben رسالة تقديم تشرح دافعك، وLebenslauf جدول مختصر للمؤهلات والخبرات.',
      },
      {
        other: 'die Bewerbung',
        diff: 'Bewerbung هو ملف التقديم كاملًا (رسالة + سيرة ذاتية + شهادات)، وLebenslauf جزء منه فقط.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich schicke meinem Lebenslauf.',
        right: 'Ich schicke meinen Lebenslauf.',
        why: 'schicken يأخذ Akkusativ للشيء المرسل: meinen Lebenslauf، والداتيف للشخص المستلم.',
      },
    ],
  },
  {
    id: 'arbeitsvertrag',
    lemma: 'Arbeitsvertrag',
    article: 'der',
    gender: 'm',
    plural: 'Arbeitsverträge',
    genitive: 'Arbeitsvertrags',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'عقد العمل',
    note: 'العقد المكتوب بين الموظف وصاحب العمل. الجمع Arbeitsverträge. يُقال أيضًا Anstellungsvertrag.',
    senses: [
      {
        ar: 'اتفاق قانوني بين الموظف وصاحب العمل',
        de: 'rechtlicher Vertrag zwischen Arbeitnehmer und Arbeitgeber',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Arbeitsvertrag muss vor dem ersten Arbeitstag unterschrieben werden.',
        ar: 'يجب توقيع عقد العمل قبل أول يوم عمل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe den Arbeitsvertrag noch nicht unterschrieben.',
        ar: 'لم أوقّع عقد العمل بعد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Arbeitsvertrag stehen die Arbeitszeiten und das Gehalt.',
        ar: 'في عقد العمل ساعات العمل والراتب.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Eine Kopie des Arbeitsvertrags liegt bei den Personalakten.',
        ar: 'توجد نسخة من عقد العمل في ملفات الموظفين.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Arbeitsvertrag unterschreiben', ar: 'يوقّع عقد العمل' },
      { de: 'einen Arbeitsvertrag abschließen', ar: 'يُبرم عقد عمل' },
      { de: 'die Bedingungen des Arbeitsvertrags', ar: 'شروط عقد العمل' },
      { de: 'der Arbeitsvertrag läuft aus', ar: 'تنتهي مدة عقد العمل' },
    ],
    derivations: [
      { de: 'die Arbeit', ar: 'العمل', kind: 'اسم' },
      { de: 'der Vertrag', ar: 'العقد', kind: 'اسم' },
      { de: 'der Arbeitnehmer', ar: 'الموظف / العامل', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Vertrag',
        diff: 'Vertrag عقد بأي شأن، وArbeitsvertrag عقد عمل يحدد الأجر وساعات العمل والحقوق.',
      },
      {
        other: 'die Kündigung',
        diff: 'Kündigung إشعار إنهاء العقد، وArbeitsvertrag هو العقد نفسه الذي ينظم العلاقة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe mit meinem Chef einen Arbeitsvertrag gemacht.',
        right: 'Ich habe mit meinem Chef einen Arbeitsvertrag abgeschlossen.',
        why: 'يُقال einen Vertrag abschließen أو unterschreiben، لا machen.',
      },
    ],
  },
  {
    id: 'vorstellungsgespraech',
    lemma: 'Vorstellungsgespräch',
    article: 'das',
    gender: 'n',
    plural: 'Vorstellungsgespräche',
    genitive: 'Vorstellungsgesprächs',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'مقابلة العمل',
    note: 'اللقاء الذي يجري فيه صاحب العمل مقابلة مع المتقدم للوظيفة. الجمع Vorstellungsgespräche. يُسمى أيضًا Bewerbungsgespräch.',
    senses: [
      {
        ar: 'لقاء تقييم المتقدم لوظيفة',
        de: 'Gespräch zwischen Arbeitgeber und Bewerber über eine Stelle',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Vorstellungsgespräch findet am Montag um zehn Uhr statt.',
        ar: 'تُعقد مقابلة العمل يوم الاثنين في الساعة العاشرة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe das Vorstellungsgespräch gut vorbereitet.',
        ar: 'حضّرت مقابلة العمل جيدًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Vorstellungsgespräch fragt man oft nach den Stärken.',
        ar: 'في مقابلة العمل يسألون غالبًا عن نقاط القوة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Vorbereitung des Vorstellungsgesprächs beginnt mit der Recherche.',
        ar: 'يبدأ التحضير لمقابلة العمل بالبحث عن الشركة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Vorstellungsgespräch führen', ar: 'يجري مقابلة عمل' },
      { de: 'sich auf ein Vorstellungsgespräch vorbereiten', ar: 'يستعد لمقابلة عمل' },
      { de: 'zum Vorstellungsgespräch eingeladen werden', ar: 'يُدعى إلى مقابلة عمل' },
      { de: 'einen guten Eindruck im Vorstellungsgespräch machen', ar: 'يترك انطباعًا جيدًا في مقابلة العمل' },
    ],
    derivations: [
      { de: 'sich vorstellen', ar: 'يقدّم نفسه', kind: 'فعل' },
      { de: 'die Vorstellung', ar: 'العرض أو التقديم', kind: 'اسم' },
      { de: 'das Gespräch', ar: 'الحديث أو المحادثة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'das Bewerbungsgespräch',
        diff: 'Bewerbungsgespräch مرادف شائع لـVorstellungsgespräch، وكلاهما يعني مقابلة التقديم على الوظيفة.',
      },
      {
        other: 'die Besprechung',
        diff: 'Besprechung اجتماع عمل داخلي بين الموظفين، وVorstellungsgespräch مقابلة توظيف بين صاحب العمل والمتقدم.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe ein Termin für das Vorstellungsgespräch.',
        right: 'Ich habe einen Termin für das Vorstellungsgespräch.',
        why: 'Termin مذكر (der Termin)، فالنصب einen Termin.',
      },
    ],
  },
  {
    id: 'haltestelle',
    lemma: 'Haltestelle',
    article: 'die',
    gender: 'f',
    plural: 'Haltestellen',
    genitive: 'Haltestelle',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'الموقف (موقف الباص أو الترام)',
    note: 'المكان المخصص لتوقف الباص أو الترام حيث ينتظر الركاب. لمحطة القطار يُقال Bahnhof، ولمحطة المترو U-Bahn-Station.',
    senses: [
      {
        ar: 'مكان مخصص لتوقف الباص أو الترام',
        de: 'fester Ort, an dem Busse oder Straßenbahnen halten',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Haltestelle ist direkt vor unserem Haus.',
        ar: 'الموقف أمام منزلنا مباشرة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich suche die Haltestelle für den Bus Nummer sieben.',
        ar: 'أبحث عن موقف الباص رقم سبعة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'An der Haltestelle warten schon viele Fahrgäste.',
        ar: 'عند الموقف ينتظر ركاب كثيرون بالفعل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Fahrplan hängt am Schild der Haltestelle.',
        ar: 'جدول المواعيد معلّق على لافتة الموقف.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'an der Haltestelle warten', ar: 'ينتظر عند الموقف' },
      { de: 'die nächste Haltestelle', ar: 'الموقف التالي' },
      { de: 'an der Haltestelle aussteigen', ar: 'ينزل عند الموقف' },
      { de: 'zur Haltestelle gehen', ar: 'يذهب إلى الموقف' },
    ],
    derivations: [
      { de: 'halten', ar: 'يتوقف', kind: 'فعل' },
      { de: 'die Bushaltestelle', ar: 'موقف الباص', kind: 'اسم' },
      { de: 'die Straßenbahnhaltestelle', ar: 'موقف الترام', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Bahnhof',
        diff: 'Bahnhof محطة قطار كبيرة، وHaltestelle موقف صغير للباص أو الترام يُنتظر فيه.',
      },
      {
        other: 'der Bahnsteig',
        diff: 'Bahnsteig رصيف المحطة في القطار، وHaltestelle المكان الذي يتوقف فيه الباص أو الترام في الشارع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich warte auf die Haltestelle.',
        right: 'Ich warte an der Haltestelle.',
        why: 'الانتظار في الموقف يكون بـ an + Dativ: an der Haltestelle، وauf تُستخدم مع الشخص أو الشيء المنتظَر.',
      },
    ],
  },
]
