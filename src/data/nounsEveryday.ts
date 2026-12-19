import type { Noun } from '../lib/nounTypes'

/**
 * Everyday nouns: home, errands, transport, food and the small vocabulary of
 * a normal week. Every entry carries one sentence per case.
 */
export const EVERYDAY_NOUNS: Noun[] = [
  {
    id: 'termin',
    lemma: 'Termin',
    article: 'der',
    gender: 'm',
    plural: 'Termine',
    genitive: 'Termins',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'موعد',
    note: 'في الكلام اليومي قد يعني لقاءً شخصيًا، لكن «Verabredung» أو «Date» أوضح في هذا المعنى.',
    senses: [
      {
        ar: 'موعد متفق عليه للقاء',
        de: 'vereinbarter Zeitpunkt für ein Treffen',
      },
      {
        ar: 'موعد محدد ضمن جدول أو إجراء',
        de: 'angesetzter Zeitpunkt in einem Ablauf',
        register: 'formal',
      },
      {
        ar: 'لقاء شخصي أو عاطفي',
        de: 'persönliches Treffen',
        register: 'colloquial',
        note: 'يُفهم من السياق، وغالبًا يُستعمل «Date» بدلًا منه.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Termin am Montag passt mir gut.',
        ar: 'موعد الاثنين يناسبني.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich muss den Termin leider verschieben.',
        ar: 'للأسف عليّ تأجيل الموعد.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Bei unserem Termin am Samstag ging es nur um uns.',
        ar: 'في لقائنا يوم السبت لم يكن الحديث إلا عنّا.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Wegen des Termins komme ich später.',
        ar: 'سآتي متأخرًا بسبب الموعد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'einen Termin vereinbaren', ar: 'يحدد موعدًا' },
      { de: 'einen Termin wahrnehmen', ar: 'يحضر موعدًا' },
      { de: 'einen Termin absagen', ar: 'يلغي موعدًا' },
    ],
    derivations: [
      { de: 'terminieren', ar: 'يحدد موعدًا', kind: 'فعل' },
      { de: 'terminlich', ar: 'متعلق بالموعد', kind: 'صفة' },
      { de: 'der Terminkalender', ar: 'مفكرة المواعيد', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Frist',
        diff: 'مهلة زمنية يجب إنجاز شيء خلالها، لا لقاء ولا موعد حضور.',
      },
      {
        other: 'die Verabredung',
        diff: 'اتفاق للقاء، غالبًا اجتماعي؛ Termin أوسع ويشمل العمل والرسمي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe ein Termin.',
        right: 'Ich habe einen Termin.',
        why: 'Termin مذكر، والمفعول به المحدد بالنكرة يأخذ einen.',
      },
    ],
  },
  {
    id: 'wohnung',
    lemma: 'Wohnung',
    article: 'die',
    gender: 'f',
    plural: 'Wohnungen',
    genitive: 'Wohnung',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'شقة',
    note: 'الجنس لا يُستنتج من المعنى: «Wohnung» مؤنثة دائمًا، ولو كان السكن مذكرًا في لغات أخرى.',
    senses: [
      {
        ar: 'شقة، وحدة سكنية مستقلة',
        de: 'abgeschlossene Wohneinheit in einem Gebäude',
      },
      {
        ar: 'مسكن، مكان الإقامة',
        de: 'Ort, an dem jemand wohnt',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Wohnung liegt im dritten Stock.',
        ar: 'تقع الشقة في الطابق الثالث.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir renovieren die Wohnung im Sommer.',
        ar: 'سنجدد الشقة صيفًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Wohnung riecht es nach frischem Brot.',
        ar: 'تفوح في الشقة رائحة خبز طازج.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Miete der Wohnung ist zu hoch.',
        ar: 'إيجار الشقة مرتفع جدًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Wohnung mieten', ar: 'يستأجر شقة' },
      { de: 'die Wohnung kündigen', ar: 'يفسخ عقد الشقة' },
      { de: 'in eine Wohnung ziehen', ar: 'ينتقل إلى شقة' },
    ],
    derivations: [
      { de: 'wohnen', ar: 'يسكن', kind: 'فعل' },
      { de: 'der Wohnungsmarkt', ar: 'سوق السكن', kind: 'اسم مركب' },
      { de: 'wohnlich', ar: 'مريح للسكن', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Haus',
        diff: 'بيت كامل أو مبنى؛ Wohnung وحدة داخل مبنى.',
      },
      {
        other: 'das Zimmer',
        diff: 'غرفة واحدة داخل الشقة أو البيت.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich wohne in eine Wohnung.',
        right: 'Ich wohne in einer Wohnung.',
        why: 'in للمكان يأخذ Dativ، وWohnung مؤنثة: in einer Wohnung.',
      },
    ],
  },
  {
    id: 'zimmer',
    lemma: 'Zimmer',
    article: 'das',
    gender: 'n',
    plural: 'Zimmer',
    genitive: 'Zimmers',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'غرفة',
    note: 'المفرد والجمع متطابقان: das Zimmer / die Zimmer. الأداة والسياق يحددان العدد.',
    senses: [
      {
        ar: 'غرفة داخل بيت أو شقة',
        de: 'Raum in einer Wohnung oder einem Haus',
      },
      {
        ar: 'غرفة نوم في فندق',
        de: 'Übernachtungsraum im Hotel',
        note: 'خاصة مع buchen وreservieren.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Zimmer im Hotel war klein, aber sauber.',
        ar: 'كانت غرفة الفندق صغيرة لكن نظيفة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich räume das Zimmer heute auf.',
        ar: 'سأرتب الغرفة اليوم.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Zimmer ist es zu dunkel.',
        ar: 'الغرفة مظلمة أكثر من اللازم.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Miete des Zimmers ist fair.',
        ar: 'إيجار الغرفة معقول.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Zimmer buchen', ar: 'يحجز غرفة' },
      { de: 'das Zimmer lüften', ar: 'يهوي الغرفة' },
      { de: 'ein Zimmer mit Frühstück', ar: 'غرفة مع فطور' },
    ],
    derivations: [
      { de: 'das Schlafzimmer', ar: 'غرفة نوم', kind: 'اسم مركب' },
      { de: 'das Wohnzimmer', ar: 'غرفة معيشة', kind: 'اسم مركب' },
      { de: 'die Zimmertür', ar: 'باب الغرفة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Kammer',
        diff: 'غرفة صغيرة أو مخزن، أقل شيوعًا في السكن العادي.',
      },
      {
        other: 'das Gemach',
        diff: 'غرفة فاخرة أو أسلوب أدبي ساخر، لا كلمة يومية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe in die Zimmer.',
        right: 'Ich gehe ins Zimmer.',
        why: 'غرفة محددة مفردة: in + das = ins. الجمع «in die Zimmer» صحيح في سياق آخر.',
      },
    ],
  },
  {
    id: 'schluessel',
    lemma: 'Schlüssel',
    article: 'der',
    gender: 'm',
    plural: 'Schlüssel',
    genitive: 'Schlüssels',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'مفتاح',
    note: 'الجمع مطابق للمفرد: die Schlüssel. وفي المضاف إليه تبقى s: des Schlüssels.',
    senses: [
      {
        ar: 'مفتاح يفتح قفلًا',
        de: 'Gegenstand zum Öffnen eines Schlosses',
      },
      {
        ar: 'مفتاح حل مشكلة، وسيلة نجاح',
        de: 'Mittel, das eine Lösung ermöglicht',
        register: 'figurative',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Dieser Kurs ist der Schlüssel zum Erfolg.',
        ar: 'هذه الدورة مفتاح النجاح.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich habe den Schlüssel verloren.',
        ar: 'أضعت المفتاح.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Schlüssel öffnest du die Hintertür.',
        ar: 'بهذا المفتاح تفتح الباب الخلفي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Kopie des Schlüssels liegt beim Hausmeister.',
        ar: 'نسخة المفتاح عند حارس المبنى.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'den Schlüssel abziehen', ar: 'ينزع المفتاح من القفل' },
      { de: 'den Schlüssel abgeben', ar: 'يسلّم المفتاح' },
      { de: 'der Schlüssel zum Erfolg', ar: 'مفتاح النجاح' },
    ],
    derivations: [
      { de: 'aufschließen', ar: 'يفتح بالمفتاح', kind: 'فعل' },
      { de: 'der Schlüsselbund', ar: 'حلقة المفاتيح', kind: 'اسم مركب' },
      { de: 'schlüssig', ar: 'محكم ومقنع', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Taste',
        diff: 'زر أو مفتاح على لوحة مفاتيح، لا مفتاح باب.',
      },
      {
        other: 'das Schloss',
        diff: 'القفل نفسه، أو القصر. المفتاح يفتح Schloss لا العكس.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich finde mein Schlüssel nicht.',
        right: 'Ich finde meinen Schlüssel nicht.',
        why: 'Schlüssel مذكر، والمفعول به بعد mein يأخذ meinen.',
      },
    ],
  },
  {
    id: 'tasche',
    lemma: 'Tasche',
    article: 'die',
    gender: 'f',
    plural: 'Taschen',
    genitive: 'Tasche',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'حقيبة',
    senses: [
      {
        ar: 'حقيبة أو كيس للحمل',
        de: 'Behälter zum Tragen von Dingen',
      },
      {
        ar: 'جيب مخيط في الثياب',
        de: 'eingenähter Teil der Kleidung',
        note: 'غالبًا في المركبات: Manteltasche، Hosentasche.',
      },
      {
        ar: 'استغلال المال لمصلحة شخصية',
        de: 'eigennütziger Umgang mit Geld',
        register: 'figurative',
        note: 'في التعبير in die eigene Tasche wirtschaften فقط.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Tasche steht neben dem Stuhl.',
        ar: 'الحقيبة بجانب الكرسي.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Trainer wirtschaftete in die eigene Tasche.',
        ar: 'دسّ المدرّب المال في جيبه.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'In der Tasche meiner Jacke steckt noch ein Fahrschein.',
        ar: 'ما زال في جيب سترتي تذكرة قديمة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Der Griff der Tasche ist gerissen.',
        ar: 'مقبض الحقيبة انقطع.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Tasche packen', ar: 'يحزم الحقيبة' },
      { de: 'etwas aus der Tasche ziehen', ar: 'يسحب شيئًا من الحقيبة' },
      {
        de: 'in die eigene Tasche wirtschaften',
        ar: 'يستغل المال لمصلحته',
      },
    ],
    derivations: [
      { de: 'die Handtasche', ar: 'حقيبة يد', kind: 'اسم مركب' },
      { de: 'die Hosentasche', ar: 'جيب البنطال', kind: 'اسم مركب' },
      { de: 'der Taschenrechner', ar: 'آلة حاسبة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Koffer',
        diff: 'حقيبة سفر صلبة، أكبر وأثقل.',
      },
      {
        other: 'der Beutel',
        diff: 'كيس صغير، غالبًا من قماش أو بلاستيك.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kaufe ein Tasche.',
        right: 'Ich kaufe eine Tasche.',
        why: 'Tasche مؤنثة، والنكرة في النصب eine.',
      },
    ],
  },
  {
    id: 'brot',
    lemma: 'Brot',
    article: 'das',
    gender: 'n',
    plural: 'Brote',
    pluralNote: 'الجمع Brote للأرغفة أو الأنواع، لا للمادة عمومًا.',
    genitive: 'Brotes',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'both',
    countNote:
      'غير معدود بمعنى المادة (viel Brot)، ومعدود عند تعداد الرغيف أو النوع (ein Brot، zwei Brote).',
    ar: 'خبز',
    note: 'اسم مادي: الأداة «das» لا تعني عدّ الرغيف. العدّ يحتاج Brote أو Stück.',
    senses: [
      {
        ar: 'خبز كمادة غذائية',
        de: 'Lebensmittel aus gebackenem Mehl',
        note: 'غير معدود: viel Brot، ein Stück Brot.',
      },
      {
        ar: 'رغيف أو نوع من الخبز',
        de: 'ein einzelner Laib oder eine Sorte',
      },
      {
        ar: 'الرزق والمعيشة',
        de: 'Lebensunterhalt',
        register: 'figurative',
        note: 'في sein Brot verdienen.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Ein Brot aus Sauerteig hält länger frisch.',
        ar: 'رغيف من العجين المخمّر يبقى طازجًا مدة أطول.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Er verdient sein Brot als Koch.',
        ar: 'يكسب رزقه من الطبخ.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Brot schmeckt die Suppe besser.',
        ar: 'الحساء ألذ مع الخبز.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Duft des Brotes füllt die Küche.',
        ar: 'رائحة الخبز تملأ المطبخ.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'frisches Brot', ar: 'خبز طازج' },
      { de: 'ein Brot backen', ar: 'يخبز رغيفًا' },
      { de: 'sein Brot verdienen', ar: 'يكسب رزقه' },
    ],
    derivations: [
      { de: 'die Bäckerei', ar: 'مخبز', kind: 'اسم' },
      { de: 'das Brötchen', ar: 'قرص خبز صغير', kind: 'اسم مصغر' },
      { de: 'belegtes Brot', ar: 'شطيرة مفتوحة', kind: 'تركيب' },
    ],
    confusions: [
      {
        other: 'die Schnitte',
        diff: 'شريحة خبز واحدة، لا رغيف.',
      },
      {
        other: 'das Brötchen',
        diff: 'قرص صغير للفطور، وليس رغيفًا كاملًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kaufe viele Brot.',
        right: 'Ich kaufe viele Brote.',
        why: 'عند تعداد الأرغفة يُجمع الاسم: viele Brote. أما «viel Brot» فللكمية غير المعدودة.',
      },
    ],
  },
  {
    id: 'einkauf',
    lemma: 'Einkauf',
    article: 'der',
    gender: 'm',
    plural: 'Einkäufe',
    genitive: 'Einkaufs',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'تسوق',
    note: 'الجمع Einkäufe مع Umlaut. وفي الشركات يعني «قسم المشتريات» أيضًا.',
    senses: [
      {
        ar: 'عملية الشراء والتسوق',
        de: 'das Kaufen von Waren',
      },
      {
        ar: 'المشتريات، ما اشتريته',
        de: 'die gekauften Waren',
        note: 'غالبًا في الجمع: die Einkäufe.',
      },
      {
        ar: 'قسم المشتريات في شركة',
        de: 'Abteilung für Beschaffung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Einkauf dauert heute länger.',
        ar: 'التسوق سيستغرق وقتًا أطول اليوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich packe den Einkauf in den Kühlschrank.',
        ar: 'أرتّب المشتريات في الثلاجة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Im Einkauf der Firma arbeiten zwanzig Menschen.',
        ar: 'يعمل في قسم المشتريات بالشركة عشرون شخصًا.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Kosten des Einkaufs trägt die Firma.',
        ar: 'الشركة تتحمل تكاليف الشراء.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Einkäufe erledigen', ar: 'ينجز المشتريات' },
      { de: 'einen Einkauf planen', ar: 'يخطط للتسوق' },
      { de: 'im Einkauf arbeiten', ar: 'يعمل في قسم المشتريات' },
    ],
    derivations: [
      { de: 'einkaufen', ar: 'يشتري', kind: 'فعل' },
      { de: 'der Einkaufswagen', ar: 'عربة تسوق', kind: 'اسم مركب' },
      { de: 'die Einkaufsliste', ar: 'قائمة مشتريات', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Kauf',
        diff: 'عملية شراء واحدة أو الشراء عمومًا، لا التسوق كله.',
      },
      {
        other: 'das Geschäft',
        diff: 'متجر، أو صفقة تجارية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache Einkauf.',
        right: 'Ich gehe einkaufen. / Ich mache einen Einkauf.',
        why: 'الألمانية تفضل الفعل einkaufen، أو الاسم مع أداة: einen Einkauf.',
      },
    ],
  },
  {
    id: 'rechnung',
    lemma: 'Rechnung',
    article: 'die',
    gender: 'f',
    plural: 'Rechnungen',
    genitive: 'Rechnung',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'فاتورة',
    note: 'مؤنثة بلاحقة ‑ung؛ الجمع Rechnungen بلا Umlaut.',
    senses: [
      {
        ar: 'فاتورة تطالب بدفع مبلغ',
        de: 'Aufforderung, einen Betrag zu zahlen',
      },
      {
        ar: 'عملية حسابية',
        de: 'Rechenaufgabe',
      },
      {
        ar: 'حساب وتقييم، نتيجة',
        de: 'Bilanz, Bewertung',
        register: 'figurative',
        note: 'في die Rechnung geht auf / nicht auf.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Am Ende ging die Rechnung auf.',
        ar: 'في النهاية تحقّق ما كان متوقعًا.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Die Kinder lösen die Rechnung im Kopf.',
        ar: 'يحل الأطفال العملية الحسابية ذهنيًا.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit der Rechnung in der Hand ging sie zur Kasse.',
        ar: 'وبالفاتورة في يدها ذهبت إلى الصندوق.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Summe der Rechnung überrascht mich.',
        ar: 'مبلغ الفاتورة فاجأني.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Rechnung bezahlen', ar: 'يدفع الفاتورة' },
      { de: 'eine Rechnung ausstellen', ar: 'يصدر فاتورة' },
      { de: 'auf seine Rechnung kommen', ar: 'ينال ما يريد' },
    ],
    derivations: [
      { de: 'rechnen', ar: 'يحسب', kind: 'فعل' },
      { de: 'der Rechner', ar: 'حاسوب أو آلة حاسبة', kind: 'اسم' },
      { de: 'berechnen', ar: 'يحسب أو يفوتِر', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'die Quittung',
        diff: 'إيصال يثبت الدفع، لا مطالبة بمبلغ.',
      },
      {
        other: 'die Gebühr',
        diff: 'رسم مقابل خدمة، وغالبًا مبلغ ثابت.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe ein Rechnung bekommen.',
        right: 'Ich habe eine Rechnung bekommen.',
        why: 'Rechnung مؤنثة، والنكرة في النصب eine.',
      },
    ],
  },
  {
    id: 'bahnhof',
    lemma: 'Bahnhof',
    article: 'der',
    gender: 'm',
    plural: 'Bahnhöfe',
    genitive: 'Bahnhofs',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'محطة قطار',
    note: 'مركب، وجنسه يتبع الجزء الأخير: der Hof ← der Bahnhof. الجمع Bahnhöfe.',
    senses: [
      {
        ar: 'مكان تتوقف فيه القطارات',
        de: 'Ort, an dem Züge halten',
      },
      {
        ar: 'مبنى المحطة بأرصفتها ومرافقها',
        de: 'Gebäude mit Gleisen und Einrichtungen',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Bahnhof liegt mitten in der Stadt.',
        ar: 'تقع المحطة وسط المدينة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir erreichen den Bahnhof in zehn Minuten.',
        ar: 'نصل المحطة بعد عشر دقائق.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Am Bahnhof treffen wir uns.',
        ar: 'نتقابل عند المحطة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Uhr des Bahnhofs geht vor.',
        ar: 'ساعة المحطة متقدمة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'am Bahnhof ankommen', ar: 'يصل إلى المحطة' },
      { de: 'zum Bahnhof gehen', ar: 'يمشي إلى المحطة' },
      { de: 'Ich verstehe nur Bahnhof', ar: 'لا أفهم شيئًا (تعبير يومي)' },
    ],
    derivations: [
      { de: 'die Bahn', ar: 'القطار أو السكة', kind: 'اسم' },
      { de: 'der Hauptbahnhof', ar: 'المحطة المركزية', kind: 'اسم مركب' },
      { de: 'bahnhofsnah', ar: 'قريب من المحطة', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Haltestelle',
        diff: 'موقف باص أو ترام، أصغر من محطة قطار.',
      },
      {
        other: 'das Gleis',
        diff: 'مسار القطار على السكة، لا المحطة كلها؛ رصيف المحطة اسمه Bahnsteig.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe zu dem Bahnhof.',
        right: 'Ich gehe zum Bahnhof.',
        why: 'في اليومي تُدمج zu + dem = zum.',
      },
    ],
  },
  {
    id: 'verspaetung',
    lemma: 'Verspätung',
    article: 'die',
    gender: 'f',
    plural: 'Verspätungen',
    genitive: 'Verspätung',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'تأخير',
    note: 'مؤنثة بلاحقة ‑ung. الفعل verspäten، والصفة verspätet.',
    senses: [
      {
        ar: 'وصول أو مغادرة متأخرة عن الموعد',
        de: 'späteres Eintreffen als geplant',
      },
      {
        ar: 'تأخر في إنجاز شيء',
        de: 'Verzögerung im Ablauf',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Verspätung beträgt zwanzig Minuten.',
        ar: 'التأخير عشرون دقيقة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir müssen die Verspätung akzeptieren.',
        ar: 'علينا تقبّل التأخير.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Verspätung verpasse ich den Anschluss.',
        ar: 'مع هذا التأخير يفوتني القطار الموصل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Ursache der Verspätung ist unklar.',
        ar: 'سبب التأخير غير واضح.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Verspätung haben', ar: 'يتأخر' },
      { de: 'mit Verspätung ankommen', ar: 'يصل متأخرًا' },
      { de: 'die Verspätung aufholen', ar: 'يعوّض التأخير' },
    ],
    derivations: [
      { de: 'verspäten', ar: 'يتأخر', kind: 'فعل' },
      { de: 'verspätet', ar: 'متأخر', kind: 'صفة' },
      { de: 'die Verspätungsmeldung', ar: 'إشعار تأخير', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Verzögerung',
        diff: 'تأخير أو تعطيل تقني وإداري، أوسع من موعد القطار.',
      },
      {
        other: 'die Säumnis',
        diff: 'تخلف عن التزام رسمي أو قانوني.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin Verspätung.',
        right: 'Ich habe Verspätung.',
        why: 'الألمانية تقول «Verspätung haben»، لا «Verspätung sein».',
      },
    ],
  },
  {
    id: 'rezept',
    lemma: 'Rezept',
    article: 'das',
    gender: 'n',
    plural: 'Rezepte',
    genitive: 'Rezepts',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'وصفة',
    note: 'محايد رغم أن ‑ept لا يدل على جنس. لا تستنتج الجنس من النهاية.',
    senses: [
      {
        ar: 'وصفة طهي',
        de: 'Anleitung zur Zubereitung eines Gerichts',
      },
      {
        ar: 'وصفة طبية',
        de: 'ärztliche Verordnung',
      },
      {
        ar: 'وصفة أو حل لموقف صعب',
        de: 'Mittel gegen ein Problem',
        register: 'figurative',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Geduld ist das beste Rezept gegen Stress.',
        ar: 'الصبر أفضل وصفة ضد التوتر.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich habe das Rezept von meiner Großmutter.',
        ar: 'الوصفة من جدتي.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Rezept aus der Apotheke bekommst du das Medikament.',
        ar: 'بوصفة من الصيدلية تحصل على الدواء.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Zutaten des Rezepts sind günstig.',
        ar: 'مكونات الوصفة رخيصة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Rezept ausstellen', ar: 'يصدر وصفة طبية' },
      { de: 'nach Rezept kochen', ar: 'يطبخ حسب الوصفة' },
      { de: 'ein Rezept gegen Stress', ar: 'وصفة ضد التوتر' },
    ],
    derivations: [
      { de: 'verschreiben', ar: 'يصف دواء', kind: 'فعل' },
      { de: 'die Verschreibung', ar: 'وصف طبي', kind: 'اسم' },
      { de: 'das Kochrezept', ar: 'وصفة طهي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Verordnung',
        diff: 'لائحة أو قرار رسمي، وأيضًا وصفة طبية بصياغة قانونية.',
      },
      {
        other: 'die Anleitung',
        diff: 'تعليمات استخدام أو تركيب، لا وصفة طهي.',
      },
    ],
    mistakes: [
      {
        wrong: 'der Rezept',
        right: 'das Rezept',
        why: 'Rezept محايد دائمًا، ولا علاقة للنهاية ‑ept بالجنس.',
      },
    ],
  },
  {
    id: 'kuehlschrank',
    lemma: 'Kühlschrank',
    article: 'der',
    gender: 'm',
    plural: 'Kühlschränke',
    genitive: 'Kühlschranks',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'ثلاجة',
    note: 'مركب: der Schrank ← der Kühlschrank. الجمع Kühlschränke مع Umlaut.',
    senses: [
      {
        ar: 'ثلاجة كهربائية',
        de: 'elektrisches Gerät zum Kühlen von Lebensmitteln',
      },
      {
        ar: 'الثلاجة تعبيرًا عن خلو البيت من الطعام',
        de: 'leerer Vorrat zu Hause',
        register: 'figurative',
        note: 'في der Kühlschrank ist leer.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Kühlschrank ist kaputt.',
        ar: 'الثلاجة معطلة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir müssen den Kühlschrank abtauen.',
        ar: 'علينا إذابة الجليد من الثلاجة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Kühlschrank ist nichts mehr, wir müssen einkaufen.',
        ar: 'لم يبقَ شيء في الثلاجة، علينا أن نتسوق.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Tür des Kühlschranks schließt nicht mehr.',
        ar: 'باب الثلاجة لم يعد يُغلق.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'den Kühlschrank öffnen', ar: 'يفتح الثلاجة' },
      { de: 'etwas in den Kühlschrank stellen', ar: 'يضع شيئًا في الثلاجة' },
      { de: 'der Kühlschrank ist leer', ar: 'الثلاجة فارغة' },
    ],
    derivations: [
      { de: 'kühl', ar: 'بارد', kind: 'صفة' },
      { de: 'kühlen', ar: 'يبرد', kind: 'فعل' },
      { de: 'die Kühlung', ar: 'تبريد', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Gefriertruhe',
        diff: 'فريزر أفقي للتجميد، لا ثلاجة عادية.',
      },
      {
        other: 'das Kühlfach',
        diff: 'درج أو حيز تبريد داخل الثلاجة.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Kühlschrank',
        right: 'der Kühlschrank',
        why: 'جنس المركب يتبع الجزء الأخير: der Schrank.',
      },
    ],
  },
  {
    id: 'mahlzeit',
    lemma: 'Mahlzeit',
    article: 'die',
    gender: 'f',
    plural: 'Mahlzeiten',
    genitive: 'Mahlzeit',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'وجبة',
    note: 'مؤنثة. وكلمة «Mahlzeit!» وحدها تحية يومية وقت الغداء في العمل.',
    senses: [
      {
        ar: 'وجبة في وقت محدد',
        de: 'Essen zu einer bestimmten Tageszeit',
      },
      {
        ar: 'تحية وقت الطعام',
        de: 'Gruß zur Essenszeit',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Ein kurzes „Mahlzeit“ gehört in der Kantine zum guten Ton.',
        ar: 'تحية سريعة وقت الطعام في الكانتين من آداب التعامل.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir nehmen die Mahlzeit gemeinsam ein.',
        ar: 'نتناول الوجبة معًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Nach der Mahlzeit gehen wir spazieren.',
        ar: 'بعد الوجبة نتمشى.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Qualität der Mahlzeit ist wichtiger als die Menge.',
        ar: 'جودة الوجبة أهم من كميتها.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Mahlzeit einnehmen', ar: 'يتناول وجبة' },
      { de: 'eine warme Mahlzeit', ar: 'وجبة ساخنة' },
      { de: 'Mahlzeit!', ar: 'تحية وقت الغداء' },
    ],
    derivations: [
      { de: 'das Mahl', ar: 'مأدبة أو وجبة فصيحة', kind: 'اسم' },
      { de: 'die Hauptmahlzeit', ar: 'الوجبة الرئيسية', kind: 'اسم مركب' },
      { de: 'die Zwischenmahlzeit', ar: 'وجبة خفيفة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Essen',
        diff: 'الطعام عمومًا، لا وجبة بوقتها.',
      },
      {
        other: 'das Gericht',
        diff: 'طبق محدد في قائمة مطعم.',
      },
    ],
    mistakes: [
      {
        wrong: 'Nach dem Mahlzeit gehen wir spazieren.',
        right: 'Nach der Mahlzeit gehen wir spazieren.',
        why: 'Mahlzeit مؤنثة: die Mahlzeit، وبعد nach تأخذ Dativ: nach der Mahlzeit.',
      },
    ],
  },
  {
    id: 'geld',
    lemma: 'Geld',
    article: 'das',
    gender: 'n',
    plural: 'Gelder',
    pluralNote: 'الجمع Gelder نادر ويخص المخصصات أو المبالغ المتعددة، لا النقود اليومية.',
    genitive: 'Geldes',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'mass',
    countNote:
      'غير معدود يوميًا: viel Geld، ein bisschen Geld. جمعه Gelder يخص المخصصات والمبالغ المتعددة.',
    ar: 'مال',
    note: 'لا يُجمع في الحياة اليومية. «Gelder» لغة إدارية ومالية.',
    senses: [
      {
        ar: 'نقود، وسيلة دفع',
        de: 'Zahlungsmittel',
      },
      {
        ar: 'مال وثروة ومخصصات',
        de: 'Vermögen, finanzielle Mittel',
        note: 'في صيغة الجمع Gelder يغلب المعنى المؤسسي.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Geld liegt auf dem Tisch.',
        ar: 'المال على الطاولة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe das Geld noch nicht überwiesen.',
        ar: 'لم أحوّل المال بعد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Geld können wir die Rechnung bezahlen.',
        ar: 'بهذا المال يمكننا دفع الفاتورة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Verwaltung des Geldes ist Aufgabe des Vereins.',
        ar: 'إدارة المال مهمة الجمعية.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Geld verdienen', ar: 'يكسب مالًا' },
      { de: 'Geld abheben', ar: 'يسحب مالًا' },
      { de: 'Geld sparen', ar: 'يوفر مالًا' },
    ],
    derivations: [
      { de: 'der Geldbeutel', ar: 'محفظة', kind: 'اسم مركب' },
      { de: 'die Geldbörse', ar: 'محفظة', kind: 'اسم مركب' },
      { de: 'geldlich', ar: 'مالي', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Vermögen',
        diff: 'ثروة وأصول، لا النقود السائلة وحدها.',
      },
      {
        other: 'die Währung',
        diff: 'عملة بلد أو نظام نقدي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe viele Gelder.',
        right: 'Ich habe viel Geld.',
        why: 'اسم غير معدود؛ «viel» مع المال اليومي، و«Gelder» للمخصصات فقط.',
      },
    ],
  },
  {
    id: 'laerm',
    lemma: 'Lärm',
    article: 'der',
    gender: 'm',
    plural: null,
    pluralNote: 'لا جمع قياسي للكلمة.',
    genitive: 'Lärms',
    declension: 'strong',
    level: 'B1',
    domain: 'everyday',
    countability: 'mass',
    countNote: 'غير معدود: viel Lärm، kein Lärm. لا يُعدّ بالواحد والاثنين.',
    ar: 'ضجيج',
    note: 'مذكر رغم أنه لا ينتهي بلاحقة مذكر معروفة. لا جمع له.',
    senses: [
      {
        ar: 'ضجيج مزعج',
        de: 'laute, störende Geräusche',
      },
      {
        ar: 'صخب أو فوضى صوتية',
        de: 'unnötiger Krach',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Lärm aus der Wohnung hört nicht auf.',
        ar: 'الضجيج من الشقة لا يتوقف.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich ertrage den Lärm nicht mehr.',
        ar: 'لم أعد أتحمل الضجيج.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Bei diesem Lärm kann ich nicht arbeiten.',
        ar: 'مع هذا الضجيج لا أستطيع العمل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Ursache des Lärms ist der Verkehr.',
        ar: 'سبب الضجيج حركة المرور.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Lärm machen', ar: 'يحدث ضجيجًا' },
      { de: 'sich über Lärm beschweren', ar: 'يشتكي من الضجيج' },
      { de: 'unter Lärm leiden', ar: 'يعاني من الضجيج' },
    ],
    derivations: [
      { de: 'lärmen', ar: 'يُحدث ضجيجًا', kind: 'فعل' },
      { de: 'lärmig', ar: 'صاخب (إقليمية)', kind: 'صفة' },
      { de: 'der Lärmschutz', ar: 'الحماية من الضجيج', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Krach',
        diff: 'ضجيج مفاجئ أو شجار يومي.',
      },
      {
        other: 'das Geräusch',
        diff: 'صوت محدد، وليس بالضرورة مزعجًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Lärm',
        right: 'der Lärm',
        why: 'Lärm مذكر؛ الجنس لا يُستنتج من المعنى ولا من النهاية.',
      },
    ],
  },
  {
    id: 'moeglichkeit',
    lemma: 'Möglichkeit',
    article: 'die',
    gender: 'f',
    plural: 'Möglichkeiten',
    genitive: 'Möglichkeit',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'إمكانية',
    note: 'مؤنثة بلاحقة ‑keit، مثل جميع الأسماء بهذه اللاحقة.',
    senses: [
      {
        ar: 'إمكانية أو خيار متاح',
        de: 'gegebene Option',
      },
      {
        ar: 'احتمال حدوث شيء',
        de: 'Chance, dass etwas geschieht',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Möglichkeit, von zu Hause zu arbeiten, bleibt.',
        ar: 'تبقى إمكانية العمل من المنزل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir prüfen jede Möglichkeit.',
        ar: 'ندرس كل احتمال.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Möglichkeit hatte ich nicht gerechnet.',
        ar: 'لم أكن أتوقع هذا الاحتمال.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Zahl der Möglichkeiten ist begrenzt.',
        ar: 'عدد الخيارات محدود.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Möglichkeit haben', ar: 'تتاح له الفرصة' },
      { de: 'eine Möglichkeit nutzen', ar: 'يستفيد من فرصة' },
      { de: 'alle Möglichkeiten ausschöpfen', ar: 'يستغل كل الإمكانات المتاحة' },
    ],
    derivations: [
      { de: 'möglich', ar: 'ممكن', kind: 'صفة' },
      { de: 'möglicherweise', ar: 'ربما', kind: 'ظرف' },
      { de: 'die Ermöglichung', ar: 'التمكين', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Gelegenheit',
        diff: 'فرصة مناسبة أو ظرف مؤقت، لا مجرد إمكانية.',
      },
      {
        other: 'die Chance',
        diff: 'فرصة حظ أو احتمال نجاح.',
      },
    ],
    mistakes: [
      {
        wrong: 'eine Möglichkeit machen',
        right: 'eine Möglichkeit schaffen',
        why: 'الألمانية تقول «eine Möglichkeit schaffen»، لا «machen».',
      },
    ],
  },
  {
    id: 'glueck',
    lemma: 'Glück',
    article: 'das',
    gender: 'n',
    plural: null,
    pluralNote: 'لا جمع للكلمة.',
    genitive: 'Glücks',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'mass',
    countNote: 'غير معدود: viel Glück، kein Glück. لا يُعدّ.',
    ar: 'حظ وسعادة',
    note: 'تجمع بين الحظ والسعادة؛ السياق يحدد. في التعبير اليومي «zum Glück» = لحسن الحظ.',
    special: 'اسم غير معدود بلا جمع؛ معناه يتغير بين الحظ والسعادة.',
    senses: [
      {
        ar: 'حظ، صدفة مواتية',
        de: 'günstiger Zufall',
      },
      {
        ar: 'سعادة، رضا داخلي',
        de: 'Zustand innerer Zufriedenheit',
      },
      {
        ar: 'لحسن الحظ',
        de: 'glücklicher Umstand',
        register: 'colloquial',
        note: 'في «zum Glück».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Glück lässt sich nicht planen.',
        ar: 'الحظ لا يمكن التخطيط له.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich wünsche dir viel Glück.',
        ar: 'أتمنى لك حظًا كثيرًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Zum Glück haben wir noch Karten bekommen.',
        ar: 'لحسن الحظ حصلنا على تذاكر بعد.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Kehrseite des Glücks ist die Angst, es zu verlieren.',
        ar: 'الوجه الآخر للسعادة هو الخوف من فقدانها.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'viel Glück haben', ar: 'يحظى بحظ كبير' },
      { de: 'zum Glück', ar: 'لحسن الحظ' },
      { de: 'Glück bringen', ar: 'يجلب الحظ' },
    ],
    derivations: [
      { de: 'glücklich', ar: 'سعيد', kind: 'صفة' },
      { de: 'das Glücksspiel', ar: 'لعبة حظ', kind: 'اسم مركب' },
      { de: 'beglücken', ar: 'يُسعد', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'die Freude',
        diff: 'فرح أو بهجة مؤقتة، لا حظ ولا سعادة كحالة.',
      },
      {
        other: 'das Heil',
        diff: 'نعمة أو خلاص، ذات نبرة دينية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin Glück.',
        right: 'Ich habe Glück.',
        why: 'الحظ يُعبَّر عنه بـ haben: Ich habe Glück. السعادة تُعبَّر عنها بـ glücklich sein.',
      },
    ],
  },
  {
    id: 'schrank',
    lemma: 'Schrank',
    article: 'der',
    gender: 'm',
    plural: 'Schränke',
    genitive: 'Schranks',
    declension: 'strong',
    level: 'A2',
    domain: 'everyday',
    countability: 'count',
    ar: 'خزانة',
    note: 'Umlaut في الجمع: der Schrank ← die Schränke.',
    senses: [
      {
        ar: 'خزانة بأبواب للحفظ',
        de: 'Möbelstück mit Türen zum Aufbewahren',
      },
      {
        ar: 'خزانة ملفات أو أدوات',
        de: 'Aufbewahrungsmöbel für Akten oder Geräte',
        note: 'في المركبات: Aktenschrank، Werkzeugschrank.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Schrank im Büro ist voller Akten.',
        ar: 'خزانة المكتب مليئة بالملفات.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir stellen den Schrank um.',
        ar: 'سننقل الخزانة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Schrank liegen die Handtücher.',
        ar: 'المناشف في الخزانة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Türen des Schranks quietschen.',
        ar: 'أبواب الخزانة تصرّ.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'den Schrank aufräumen', ar: 'يرتب الخزانة' },
      { de: 'etwas in den Schrank hängen', ar: 'يعلق شيئًا في الخزانة' },
      { de: 'der Schrank steht an der Wand', ar: 'الخزانة على الحائط' },
    ],
    derivations: [
      { de: 'der Kleiderschrank', ar: 'خزانة ملابس', kind: 'اسم مركب' },
      { de: 'die Schranktür', ar: 'باب الخزانة', kind: 'اسم مركب' },
      { de: 'das Schränkchen', ar: 'خزانة صغيرة', kind: 'اسم مصغر' },
    ],
    confusions: [
      {
        other: 'das Regal',
        diff: 'رفوف مفتوحة بلا أبواب.',
      },
      {
        other: 'der Spind',
        diff: 'خزانة معدنية صغيرة، خاصة في العمل أو المدرسة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe die Schrank geöffnet.',
        right: 'Ich habe den Schrank geöffnet.',
        why: 'Schrank مذكر، والمفعول به المحدد den.',
      },
    ],
  },
]
