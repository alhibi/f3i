import type { Noun } from '../lib/nounTypes'

/**
 * Twelve B2 nouns for work, society and public discussion: the vocabulary of
 * requirements, measures, effects, willingness and change. Every noun carries
 * four case examples, and every sense is illustrated by one of them.
 */
export const ADVANCED_B2_NOUNS: Noun[] = [
  {
    id: 'voraussetzung',
    lemma: 'Voraussetzung',
    article: 'die',
    gender: 'f',
    plural: 'Voraussetzungen',
    genitive: 'Voraussetzung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'شرط مسبق / متطلب',
    note: 'غالبًا: eine Voraussetzung für + Akkusativ. والتركيب الشائع unter der Voraussetzung, dass … = بشرط أن …',
    senses: [
      {
        ar: 'شرط لازم مسبق',
        de: 'Bedingung, die vorher erfüllt sein muss',
      },
      {
        ar: 'افتراض مسبق',
        de: 'Annahme, die als selbstverständlich gilt',
        register: 'formal',
        note: 'أقل شيوعًا من المعنى الأول؛ تُستعمل في المناقشات النظرية.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Eine gute Ausbildung ist eine wichtige Voraussetzung für diesen Beruf.',
        ar: 'التعليم الجيد شرط مهم لهذه المهنة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Er erfüllt die Voraussetzung für die Teilnahme am Kurs.',
        ar: 'يستوفي شرط المشاركة في الدورة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Wir gehen von der Voraussetzung aus, dass alle pünktlich erscheinen.',
        ar: 'ننطلق من افتراض أن الجميع سيحضرون في الموعد.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Erfüllung der Voraussetzung wird im Vertrag bestätigt.',
        ar: 'يُؤكَّد استيفاء الشرط في العقد.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Voraussetzung erfüllen', ar: 'يستوفي شرطًا' },
      { de: 'eine Voraussetzung für etwas schaffen', ar: 'يهيئ شرطًا لشيء ما' },
      { de: 'unter der Voraussetzung, dass …', ar: 'بشرط أن …' },
      { de: 'von einer Voraussetzung ausgehen', ar: 'ينطلق من افتراض' },
    ],
    derivations: [
      { de: 'voraussetzen', ar: 'يفترض / يستلزم', kind: 'فعل' },
      { de: 'vorausgesetzt', ar: 'بشرط / مفترَض', kind: 'صفة (اسم مفعول)' },
      { de: 'die Grundvoraussetzung', ar: 'الشرط الأساسي', kind: 'اسم مركب' },
      { de: 'voraussetzungslos', ar: 'بلا شروط مسبقة', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Bedingung',
        diff: 'Bedingung شرط عام قد يرد في عقد أو اتفاق، وVoraussetzung شرط لا يبدأ الشيء بدونه.',
      },
      {
        other: 'die Vorbereitung',
        diff: 'Vorbereitung التحضير (نشاط)، وVoraussetzung الشرط المسبق؛ تشابه اللفظ يخدع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Deutschkenntnisse sind eine Voraussetzung zu diesem Beruf.',
        right: 'Deutschkenntnisse sind eine Voraussetzung für diesen Beruf.',
        why: 'الصيغة الثابتة Voraussetzung für + Akkusativ، لا zu.',
      },
    ],
  },
  {
    id: 'auswirkung',
    lemma: 'Auswirkung',
    article: 'die',
    gender: 'f',
    plural: 'Auswirkungen',
    genitive: 'Auswirkung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'count',
    ar: 'أثر / تبعات',
    note: 'غالبًا في الجمع: Auswirkungen auf + Akkusativ. والفعل sich auswirken auf = ينعكس على.',
    senses: [
      {
        ar: 'أثر أو نتيجة مباشرة',
        de: 'Folge oder Wirkung, die etwas auf anderes hat',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Auswirkung der neuen Regel ist noch unklar.',
        ar: 'لا يزال أثر القاعدة الجديدة غير واضح.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Experten untersuchen die Auswirkung auf die Umwelt.',
        ar: 'يفحص الخبراء الأثر على البيئة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Auswirkung auf die Preise hatte niemand gerechnet.',
        ar: 'لم يتوقع أحد هذا الأثر على الأسعار.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Das Ausmaß der Auswirkung überrascht selbst die Forscher.',
        ar: 'حجم الأثر يفاجئ الباحثين أنفسهم.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Auswirkungen auf etwas haben', ar: 'يكون له آثار على شيء' },
      { de: 'die Auswirkungen untersuchen', ar: 'يدرس الآثار' },
      { de: 'erhebliche Auswirkungen', ar: 'آثار كبيرة / جسيمة' },
      { de: 'sich auf etwas auswirken', ar: 'ينعكس على شيء' },
    ],
    derivations: [
      { de: 'sich auswirken', ar: 'ينعكس على / يؤثر في', kind: 'فعل' },
      { de: 'die Wirkung', ar: 'المفعول / الأثر', kind: 'اسم (جذر مشترك)' },
      { de: 'wirksam', ar: 'فعّال', kind: 'صفة (جذر مشترك)' },
    ],
    confusions: [
      {
        other: 'die Folge',
        diff: 'Folge نتيجة تقع بعد حدث، وAuswirkung أثر مستمر قد يظهر تدريجيًا.',
      },
      {
        other: 'der Einfluss',
        diff: 'Einfluss تأثير شخص أو جهة (نفوذ)، وAuswirkung النتيجة الموضوعية على شيء.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Auswirkung für die Wirtschaft ist groß.',
        right: 'Die Auswirkung auf die Wirtschaft ist groß.',
        why: 'نقول Auswirkung auf + Akkusativ، تمامًا مثل sich auswirken auf.',
      },
    ],
  },
  {
    id: 'anspruch',
    lemma: 'Anspruch',
    article: 'der',
    gender: 'm',
    plural: 'Ansprüche',
    genitive: 'Anspruchs',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'حق / مطالبة',
    note: 'الجمع Ansprüche مع Umlaut. الأساس: Anspruch auf + Akkusativ haben/erheben. والصفة anspruchsvoll = متطلّب.',
    senses: [
      {
        ar: 'حق يمكن المطالبة به',
        de: 'Recht auf etwas, das jemand verlangen kann',
      },
      {
        ar: 'مطلب أو مستوى متوقّع',
        de: 'Erwartung an Qualität oder Verhalten',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Anspruch der Kunden an die Qualität ist gestiegen.',
        ar: 'ارتفع مستوى ما يطلبه العملاء من حيث الجودة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Sie hat einen Anspruch auf bezahlten Urlaub.',
        ar: 'لها حق في إجازة مدفوعة الأجر.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Wir halten an unserem Anspruch auf eine faire Behandlung fest.',
        ar: 'نتمسك بحقنا في معاملة عادلة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Durchsetzung des Anspruchs vor Gericht dauert lange.',
        ar: 'يستغرق إثبات الحق أمام المحكمة وقتًا طويلًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Anspruch auf etwas haben', ar: 'له حق في شيء' },
      { de: 'einen Anspruch geltend machen', ar: 'يطالب بحق / يتمسك بحق' },
      { de: 'hohe Ansprüche an etwas stellen', ar: 'يضع مطالب عالية على شيء' },
      { de: 'einen Anspruch erheben', ar: 'يرفع مطالبة' },
    ],
    derivations: [
      { de: 'beanspruchen', ar: 'يطالب بـ / يستحوذ على', kind: 'فعل' },
      { de: 'anspruchsvoll', ar: 'متطلّب / صعب', kind: 'صفة' },
      { de: 'der Anspruchsteller', ar: 'المُطالِب', kind: 'اسم' },
      { de: 'die Anspruchsvoraussetzung', ar: 'شرط الاستحقاق', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Forderung',
        diff: 'Forderung مطالبة صريحة قد تكون غير مشروعة، وAnspruch حق مستند إلى قانون أو اتفاق.',
      },
      {
        other: 'die Anforderung',
        diff: 'Anforderung متطلب أو مواصفة يجب تلبيتها، وAnspruch حق يُطالب به صاحبه؛ anspruchsvoll من Anspruch لا Anforderung.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er hat Anspruch für eine Entschädigung.',
        right: 'Er hat Anspruch auf eine Entschädigung.',
        why: 'الفعل anspruchsvoll يستعمل Anspruch auf + Akkusativ، وليس für.',
      },
    ],
  },
  {
    id: 'massnahme',
    lemma: 'Maßnahme',
    article: 'die',
    gender: 'f',
    plural: 'Maßnahmen',
    genitive: 'Maßnahme',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'إجراء / تدبير',
    note: 'غالبًا في الجمع: Maßnahmen ergreifen = يتخذ إجراءات. لا تخلطها بـ das Maß = المقدار أو القياس.',
    senses: [
      {
        ar: 'إجراء مخطط لتحقيق هدف',
        de: 'geplante Handlung, die ein Ziel erreichen soll',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Maßnahme gegen den Lärm tritt nächsten Monat in Kraft.',
        ar: 'يدخل الإجراء الخاص بالضوضاء حيز التنفيذ الشهر المقبل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Stadt ergreift eine Maßnahme gegen zu schnelles Fahren.',
        ar: 'تتخذ المدينة إجراءً ضد القيادة بسرعة زائدة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Maßnahme will die Firma Kosten senken.',
        ar: 'تهدف الشركة بهذا الإجراء إلى خفض التكاليف.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Wirkung der Maßnahme wird nach einem Jahr überprüft.',
        ar: 'تُراجَع نتائج الإجراء بعد سنة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Maßnahme ergreifen', ar: 'يتخذ إجراءً' },
      { de: 'Maßnahmen einleiten', ar: 'يبدأ إجراءات' },
      { de: 'eine Maßnahme umsetzen', ar: 'ينفّذ إجراءً' },
      { de: 'wirksame Maßnahmen', ar: 'إجراءات فعّالة' },
    ],
    derivations: [
      { de: 'das Maß', ar: 'المقدار / القياس', kind: 'اسم (جذر مشترك)' },
      { de: 'messen', ar: 'يقيس', kind: 'فعل (جذر مشترك)' },
      { de: 'maßvoll', ar: 'معتدل / متزن', kind: 'صفة (جذر مشترك)' },
      { de: 'die Sofortmaßnahme', ar: 'إجراء فوري', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Aktion',
        diff: 'Aktion حملة أو نشاط لحدث معين، وMaßnahme إجراء رسمي يستهدف مشكلة.',
      },
      {
        other: 'das Maß',
        diff: 'Maß مقدار أو وحدة قياس، وMaßnahme إجراء متخذ؛ الجمع Maßnahmen مقابل Maße.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Regierung nimmt eine Maßnahme gegen die Krise.',
        right: 'Die Regierung ergreift eine Maßnahme gegen die Krise.',
        why: 'الفعل الثابت مع Maßnahme هو ergreifen، لا nehmen.',
      },
      {
        wrong: 'Das ist eine gute Massnahme.',
        right: 'Das ist eine gute Maßnahme.',
        why: 'الحرف ß لا ss في Maßnahme.',
      },
    ],
  },
  {
    id: 'nachhaltigkeit',
    lemma: 'Nachhaltigkeit',
    article: 'die',
    gender: 'f',
    plural: null,
    genitive: 'Nachhaltigkeit',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'mass',
    ar: 'الاستدامة',
    note: 'اسم مجرّد بلا جمع. الصفة nachhaltig تعني «مستدام» وأيضًا «دائم/ملموس»: eine nachhaltige Wirkung.',
    senses: [
      {
        ar: 'مبدأ استخدام الموارد دون استنزافها',
        de: 'Prinzip, Ressourcen so zu nutzen, dass sie erhalten bleiben',
      },
      {
        ar: 'أثر دائم / رسوخ',
        de: 'dauerhafte Wirkung einer Sache',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Nachhaltigkeit spielt in der neuen Bauplanung eine zentrale Rolle.',
        ar: 'تلعب الاستدامة دورًا محوريًا في خطة البناء الجديدة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Firma will Nachhaltigkeit stärker in die Produktion einbeziehen.',
        ar: 'تريد الشركة إدماج الاستدامة بقوة أكبر في الإنتاج.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit Nachhaltigkeit lässt sich langfristig Geld sparen.',
        ar: 'بالاستدامة يمكن توفير المال على المدى الطويل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Nachhaltigkeit der Reform zeigt sich erst in einigen Jahren.',
        ar: 'لا يظهر أثر الإصلاح الدائم إلا بعد بضع سنوات.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'auf Nachhaltigkeit setzen', ar: 'يعتمد على الاستدامة' },
      { de: 'Nachhaltigkeit fördern', ar: 'يعزز الاستدامة' },
      { de: 'ökologische Nachhaltigkeit', ar: 'الاستدامة البيئية' },
      { de: 'nach dem Prinzip der Nachhaltigkeit', ar: 'وفق مبدأ الاستدامة' },
    ],
    derivations: [
      { de: 'nachhaltig', ar: 'مستدام / دائم', kind: 'صفة' },
      { de: 'die Nachhaltigkeitsstrategie', ar: 'استراتيجية الاستدامة', kind: 'اسم مركب' },
      { de: 'der Nachhaltigkeitsbericht', ar: 'تقرير الاستدامة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Umweltfreundlichkeit',
        diff: 'Umweltfreundlichkeit تعني عدم الإضرار بالبيئة، وNachhaltigkeit أوسع: تلبية حاجات اليوم دون حرمان الأجيال القادمة.',
      },
      {
        other: 'die Haltbarkeit',
        diff: 'Haltbarkeit عمر المنتج أو صلاحيته، وNachhaltigkeit مبدأ في الموارد والتنمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Nachhaltigkeiten des Projekts sind wichtig.',
        right: 'Die Nachhaltigkeit des Projekts ist wichtig.',
        why: 'Nachhaltigkeit اسم مجرّد يُستعمل غالبًا بلا جمع.',
      },
    ],
  },
  {
    id: 'mehrwert',
    lemma: 'Mehrwert',
    article: 'der',
    gender: 'm',
    plural: 'Mehrwerte',
    genitive: 'Mehrwerts',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'both',
    ar: 'قيمة مضافة',
    note: 'في الاقتصاد: قيمة تنشأ من التصنيع أو الخدمة. وفي الاستعمال اليومي: فائدة إضافية. الجمع Mehrwerte.',
    senses: [
      {
        ar: 'قيمة إضافية تنشأ من الخدمة أو التصنيع',
        de: 'zusätzlicher Wert, der durch Bearbeitung oder Service entsteht',
      },
      {
        ar: 'فائدة إضافية تتجاوز المتوقع',
        de: 'praktischer Nutzen, der über das Erwartete hinausgeht',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Mehrwert entsteht erst durch die Verarbeitung der Rohstoffe.',
        ar: 'لا تنشأ القيمة المضافة إلا من خلال تصنيع المواد الخام.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Beratung soll einen konkreten Mehrwert für die Kunden schaffen.',
        ar: 'يُفترض أن تخلق الاستشارة قيمة مضافة ملموسة للعملاء.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Mehrwert der Digitalisierung rechnet nicht jede Firma.',
        ar: 'لا تتوقع كل شركة الفائدة الإضافية للرقمنة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe des Mehrwerts wird jedes Jahr neu berechnet.',
        ar: 'تُحتسب نسبة القيمة المضافة من جديد كل عام.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Mehrwert schaffen', ar: 'يخلق قيمة مضافة' },
      { de: 'der Mehrwert für den Kunden', ar: 'القيمة المضافة للعميل' },
      { de: 'einen konkreten Mehrwert bieten', ar: 'يقدّم فائدة ملموسة' },
      { de: 'der wirtschaftliche Mehrwert', ar: 'القيمة المضافة الاقتصادية' },
    ],
    derivations: [
      { de: 'die Mehrwertsteuer', ar: 'ضريبة القيمة المضافة', kind: 'اسم مركب' },
      { de: 'der Mehrwertdienst', ar: 'خدمة ذات قيمة مضافة', kind: 'اسم مركب' },
      { de: 'der Wert', ar: 'القيمة', kind: 'اسم (جذر مشترك)' },
    ],
    confusions: [
      {
        other: 'der Gewinn',
        diff: 'Gewinn الربح المالي بعد خصم التكاليف، وMehrwert قيمة إضافية قد تكون خدمة أو فائدة لا ربحًا مباشرًا.',
      },
      {
        other: 'der Nutzen',
        diff: 'Nutzen المنفعة العامة أو العملية، وMehrwert فائدة إضافية تتجاوز ما كان متوقعًا أو موجودًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Beratung macht einen großen Mehrwert.',
        right: 'Die Beratung schafft einen großen Mehrwert.',
        why: 'الأفعال الشائعة مع Mehrwert هي schaffen أو bieten، لا machen.',
      },
    ],
  },
  {
    id: 'wahrnehmung',
    lemma: 'Wahrnehmung',
    article: 'die',
    gender: 'f',
    plural: 'Wahrnehmungen',
    genitive: 'Wahrnehmung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'both',
    ar: 'إدراك / تصوّر',
    note: 'من الفعل wahrnehmen (يدرك/يلاحظ)، والصفة wahrnehmbar (مُدرَك). في الإعلام: öffentliche Wahrnehmung = الصورة الذهنية لدى الجمهور.',
    senses: [
      {
        ar: 'إدراك حسي',
        de: 'Aufnahme von Sinneseindrücken',
      },
      {
        ar: 'تصوّر أو انطباع لدى الناس',
        de: 'Art, wie jemand etwas auffasst oder beurteilt',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Wahrnehmung der Öffentlichkeit hat sich nach dem Skandal verändert.',
        ar: 'تغيّر تصوّر الرأي العام بعد الفضيحة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Lärm beeinträchtigt die Wahrnehmung von Sprache.',
        ar: 'يؤثر الضجيج في إدراك الكلام.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Wahrnehmung vieler Bürger bleibt die Reform unsichtbar.',
        ar: 'تبقى الإصلاحات بعيدة عن تصوّر كثير من المواطنين.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen der menschlichen Wahrnehmung sind bekannt.',
        ar: 'حدود الإدراك البشري معروفة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die öffentliche Wahrnehmung', ar: 'التصوّر العام / الصورة لدى الجمهور' },
      { de: 'etwas in der Wahrnehmung verändern', ar: 'يغيّر تصوّر شيء ما' },
      { de: 'die Wahrnehmung schärfen', ar: 'يصقل الإدراك / يزيد الانتباه' },
      { de: 'sinnliche Wahrnehmung', ar: 'الإدراك الحسي' },
    ],
    derivations: [
      { de: 'wahrnehmen', ar: 'يدرك / يلاحظ', kind: 'فعل' },
      { de: 'wahrnehmbar', ar: 'مُدرَك / ملحوظ', kind: 'صفة' },
      { de: 'der Wahrnehmungsfehler', ar: 'خطأ إدراكي', kind: 'اسم مركب' },
      { de: 'die Selbstwahrnehmung', ar: 'الإدراك الذاتي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Meinung',
        diff: 'Meinung رأي يُصاغ بالكلام، وWahrnehmung طريقة استقبال الشيء وإدراكه وقد تكون غير واعية.',
      },
      {
        other: 'die Beobachtung',
        diff: 'Beobachtung ملاحظة مقصودة لشيء محدد، وWahrnehmung العملية العامة لإدراك المحيط.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Wahrnehmung über die Reform ist negativ.',
        right: 'Die Wahrnehmung der Reform ist negativ.',
        why: 'نقول Wahrnehmung + Genitiv أو in der Wahrnehmung von، وليس über.',
      },
    ],
  },
  {
    id: 'bereitschaft',
    lemma: 'Bereitschaft',
    article: 'die',
    gender: 'f',
    plural: null,
    genitive: 'Bereitschaft',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'mass',
    ar: 'استعداد / جهوزية',
    note: 'اسم مجرّد من الصفة bereit + اللاحقة -schaft. الأساس: Bereitschaft zu + Dativ أو Bereitschaft, etwas zu tun.',
    senses: [
      {
        ar: 'استعداد داخلي للقيام بشيء',
        de: 'innere Einstellung, etwas tun zu wollen',
      },
      {
        ar: 'جاهزية دائمة للعمل أو المناوبة',
        de: 'Zustand, in dem jemand jederzeit einsatzbereit ist',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Bereitschaft zur Zusammenarbeit ist auf beiden Seiten groß.',
        ar: 'الاستعداد للتعاون كبير لدى الطرفين.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir erwarten eine klare Bereitschaft zu Veränderungen.',
        ar: 'نتوقع استعدادًا واضحًا للتغيير.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Die Ärztin ist heute Nacht in Bereitschaft.',
        ar: 'الطبيبة في مناوبة جاهزية الليلة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Bereitschaft der Freiwilligen hat das Projekt gerettet.',
        ar: 'استعداد المتطوعين أنقذ المشروع.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Bereitschaft zeigen', ar: 'يُبدي استعدادًا' },
      { de: 'die Bereitschaft zu Verhandlungen', ar: 'الاستعداد للتفاوض' },
      { de: 'in Bereitschaft sein', ar: 'يكون في حالة جاهزية / مناوبة' },
      { de: 'freiwillige Bereitschaft', ar: 'استعداد طوعي' },
    ],
    derivations: [
      { de: 'bereit', ar: 'مستعد / جاهز', kind: 'صفة' },
      { de: 'die Einsatzbereitschaft', ar: 'الاستعداد للخدمة / الجاهزية', kind: 'اسم مركب' },
      { de: 'der Bereitschaftsdienst', ar: 'خدمة المناوبة / الطوارئ', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Vorbereitung',
        diff: 'Vorbereitung التحضير المسبق، وBereitschaft الاستعداد الداخلي؛ تشابه اللفظ لا يعني الترادف.',
      },
      {
        other: 'die Fähigkeit',
        diff: 'Fähigkeit قدرة ومهارة موجودة، وBereitschaft رغبة واستعداد لاستخدامها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Sie hat große Bereitschaft für Verantwortung.',
        right: 'Sie zeigt große Bereitschaft, Verantwortung zu übernehmen.',
        why: 'Bereitschaft تُربط بـ zu + Dativ أو بجملة مصدرية مع أن: Bereitschaft, etwas zu tun؛ «Bereitschaft für» غير قياسية.',
      },
    ],
  },
  {
    id: 'wandel',
    lemma: 'Wandel',
    article: 'der',
    gender: 'm',
    plural: null,
    genitive: 'Wandels',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'mass',
    ar: 'تحوّل / تغيّر',
    note: 'اسم مجرّد بلا جمع، من الفعل sich wandeln. الصيغة الثابتة: im Wandel sein / sich im Wandel befinden = يشهد تحوّلًا. لا تخلطه بـ der Handel = التجارة.',
    senses: [
      {
        ar: 'تحوّل تدريجي عميق',
        de: 'Prozess der Veränderung über längere Zeit',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Wandel der Arbeitswelt betrifft alle Branchen.',
        ar: 'تحوّل عالم العمل يمس جميع القطاعات.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Digitalisierung treibt den Wandel voran.',
        ar: 'تدفع الرقمنة التحوّل إلى الأمام.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Die Gesellschaft befindet sich im Wandel.',
        ar: 'المجتمع يشهد تحوّلًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Geschwindigkeit des Wandels überfordert manche Betriebe.',
        ar: 'سرعة التحوّل تُربك بعض الشركات.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'im Wandel sein', ar: 'يشهد تحوّلًا' },
      { de: 'den Wandel vorantreiben', ar: 'يدفع التحوّل قدمًا' },
      { de: 'ein tiefgreifender Wandel', ar: 'تحوّل جذري / عميق' },
      { de: 'der Wandel der Gesellschaft', ar: 'تحوّل المجتمع' },
    ],
    derivations: [
      { de: 'sich wandeln', ar: 'يتحوّل', kind: 'فعل' },
      { de: 'der Wandlungsprozess', ar: 'عملية التحوّل', kind: 'اسم مركب' },
      { de: 'wandelbar', ar: 'قابل للتحوّل / متغيّر', kind: 'صفة' },
      { de: 'der Klimawandel', ar: 'تغيّر المناخ', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Veränderung',
        diff: 'Veränderung تغيير محدد قد يكون صغيرًا أو لحظيًا، وWandel تحوّل أعمق وأطول أمدًا.',
      },
      {
        other: 'die Entwicklung',
        diff: 'Entwicklung تطوّر تدريجي نحو الأفضل غالبًا، وWandel تحوّل قد يكون محايدًا أو غير مرغوب فيه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das Wandel der Gesellschaft ist deutlich.',
        right: 'Der Wandel der Gesellschaft ist deutlich.',
        why: 'Wandel مذكر: der Wandel، مع الدمج im = in dem.',
      },
      {
        wrong: 'Die Firma steht unter einem großen Wandel.',
        right: 'Die Firma befindet sich in einem großen Wandel.',
        why: 'الصيغة الشائعة sich im Wandel befinden أو im Wandel sein، لا «stehen unter».',
      },
    ],
  },
  {
    id: 'fortschritt',
    lemma: 'Fortschritt',
    article: 'der',
    gender: 'm',
    plural: 'Fortschritte',
    genitive: 'Fortschritts',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'both',
    ar: 'تقدّم',
    note: 'الجمع Fortschritte. غالبًا: Fortschritte machen = يحرز تقدمًا؛ einen Fortschritt erzielen. الصفة fortschrittlich = تقدّمي.',
    senses: [
      {
        ar: 'تطوّر إيجابي نحو الأفضل',
        de: 'positive Entwicklung hin zu einem besseren Zustand',
      },
      {
        ar: 'إنجاز تقني أو علمي',
        de: 'technische oder wissenschaftliche Errungenschaft',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der technische Fortschritt verändert unseren Alltag schneller als je zuvor.',
        ar: 'يغيّر التقدّم التقني حياتنا اليومية أسرع من أي وقت مضى.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Die Forscherin macht große Fortschritte bei ihrer Studie.',
        ar: 'تحرز الباحثة تقدمًا كبيرًا في دراستها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Fortschritt der Medizin steigt die Lebenserwartung.',
        ar: 'مع تقدّم الطب يرتفع متوسط العمر المتوقع.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Kehrseite des Fortschritts zeigt sich in neuen Risiken.',
        ar: 'يظهر الوجه الآخر للتقدّم في مخاطر جديدة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Fortschritte machen', ar: 'يحرز تقدمًا' },
      { de: 'einen Fortschritt erzielen', ar: 'يحقق تقدمًا' },
      { de: 'der technische Fortschritt', ar: 'التقدّم التقني' },
      { de: 'mit dem Fortschritt Schritt halten', ar: 'يواكب التقدّم' },
    ],
    derivations: [
      { de: 'fortschrittlich', ar: 'تقدّمي / متقدّم', kind: 'صفة' },
      { de: 'der Fortschrittsbericht', ar: 'تقرير تقدّم العمل', kind: 'اسم مركب' },
      { de: 'der Fortschrittsglaube', ar: 'الإيمان الأعمى بالتقدّم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Entwicklung',
        diff: 'Entwicklung وصف محايد لعملية التغيّر، وFortschritt يفترض تحسّنًا.',
      },
      {
        other: 'der Erfolg',
        diff: 'Erfolg نتيجة إيجابية لهدف محدد، وFortschritt تقدّم تدريجي مستمر.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wir haben viele Fortschritten gemacht.',
        right: 'Wir haben viele Fortschritte gemacht.',
        why: 'جمع Fortschritt هو Fortschritte بلا n، وهو أيضًا صيغة النصب هنا.',
      },
    ],
  },
  {
    id: 'belastung',
    lemma: 'Belastung',
    article: 'die',
    gender: 'f',
    plural: 'Belastungen',
    genitive: 'Belastung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'both',
    ar: 'عبء / ضغط',
    note: 'من الفعل belasten (يُثقل / يُجهِد). تُستعمل للضغط النفسي والعبء المالي والحمل التقني. الصفة belastend = مُرهِق.',
    senses: [
      {
        ar: 'عبء نفسي أو جسدي',
        de: 'psychische oder körperliche Anstrengung, die jemanden fordert',
      },
      {
        ar: 'عبء مالي أو حمل تقني',
        de: 'finanzielle oder technische Last',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die hohe Belastung am Arbeitsplatz führt zu Schlafproblemen.',
        ar: 'يؤدي العبء الكبير في العمل إلى اضطرابات في النوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Bank prüft die finanzielle Belastung der Familie.',
        ar: 'يفحص البنك العبء المالي للأسرة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit der zusätzlichen Belastung wächst der Druck auf das Team.',
        ar: 'مع العبء الإضافي يزداد الضغط على الفريق.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Folgen der Belastung zeigen sich erst nach Jahren.',
        ar: 'لا تظهر آثار الضغط إلا بعد سنوات.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine hohe Belastung', ar: 'عبء كبير' },
      { de: 'Belastungen abbauen', ar: 'يخفف الأعباء' },
      { de: 'die finanzielle Belastung', ar: 'العبء المالي' },
      { de: 'unter starker Belastung stehen', ar: 'يكون تحت ضغط شديد' },
    ],
    derivations: [
      { de: 'belasten', ar: 'يُثقل / يُجهد', kind: 'فعل' },
      { de: 'belastend', ar: 'مُرهِق', kind: 'صفة' },
      { de: 'die Mehrbelastung', ar: 'عبء إضافي', kind: 'اسم مركب' },
      { de: 'die Umweltbelastung', ar: 'العبء البيئي / التلوث', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Last',
        diff: 'Last حمل مادي أو ثقل شيء، وBelastung أوسع وتشمل الضغط النفسي والعبء المالي والتقني.',
      },
      {
        other: 'der Stress',
        diff: 'Stress توتر يومي غالبًا مؤقت، وBelastung عبء ممتد قد يكون صحيًا أو ماليًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Belastung auf das Team ist groß.',
        right: 'Die Belastung des Teams ist groß.',
        why: 'نقول Belastung + Genitiv أو Belastung für + Akkusativ، لا على النمط الإنجليزي مع on.',
      },
      {
        wrong: 'Die finanzielle Belastungen sind zu hoch.',
        right: 'Die finanziellen Belastungen sind zu hoch.',
        why: 'الصفة قبل جمع المؤنث تأخذ -en: die finanziellen Belastungen.',
      },
    ],
  },
  {
    id: 'verguetung',
    lemma: 'Vergütung',
    article: 'die',
    gender: 'f',
    plural: 'Vergütungen',
    genitive: 'Vergütung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'both',
    ar: 'أجر / مكافأة / مقابِل مالي',
    note: 'من الفعل vergüten (يدفع مقابلًا / يعوّض). تُستعمل للعمل الحر وللمكافآت ولتعويض النفقات: Vergütung für + Akkusativ. تختلف عن Gehalt = راتب شهري ثابت.',
    senses: [
      {
        ar: 'مقابل مالي عن عمل أو خدمة',
        de: 'Geld, das für eine Arbeit oder Leistung gezahlt wird',
      },
      {
        ar: 'تعويض النفقات',
        de: 'Erstattung von Ausgaben oder Kosten',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Vergütung wird am Monatsende auf das Konto überwiesen.',
        ar: 'يُحوَّل المقابل المالي إلى الحساب في نهاية الشهر.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Firma übernimmt die Vergütung der Reisekosten.',
        ar: 'تتكفل الشركة بتعويض نفقات السفر.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit der Vergütung war niemand im Team zufrieden.',
        ar: 'لم يكن أحد في الفريق راضيًا عن المقابل المالي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe der Vergütung hängt von der Erfahrung ab.',
        ar: 'يتوقف مقدار المقابل المالي على الخبرة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine angemessene Vergütung', ar: 'مقابل مالي عادل' },
      { de: 'die Vergütung für eine Leistung', ar: 'المقابل المالي عن خدمة' },
      { de: 'die Vergütung auszahlen', ar: 'يصرف المقابل المالي' },
      { de: 'die Vergütung von Überstunden', ar: 'تعويض ساعات العمل الإضافية' },
    ],
    derivations: [
      { de: 'vergüten', ar: 'يدفع مقابلًا / يعوّض', kind: 'فعل' },
      { de: 'vergütet', ar: 'مُعوَّض / مدفوع الأجر', kind: 'صفة' },
      { de: 'die Vergütungsvereinbarung', ar: 'اتفاقية تحديد الأجر', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Gehalt',
        diff: 'Gehalt راتب شهري ثابت للموظف، وVergütung مقابل مالي لأداء أو خدمة وقد يكون لمرة واحدة أو للعمل الحر.',
      },
      {
        other: 'der Lohn',
        diff: 'Lohn أجر العمل اليدوي أو بالساعة غالبًا، وVergütung أوسع وتشمل المكافآت وتعويض النفقات.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Vergütung von den Reisekosten dauert lange.',
        right: 'Die Vergütung der Reisekosten dauert lange.',
        why: 'نقول Vergütung + Genitiv (تعويض شيء) أو Vergütung für + Akkusativ، وليس von + Dativ.',
      },
      {
        wrong: 'Die Firma macht keine Vergütung für die Überstunden.',
        right: 'Die Firma zahlt keine Vergütung für die Überstunden.',
        why: 'الفعل المناسب مع Vergütung هو zahlen أو auszahlen، لا machen.',
      },
    ],
  },
]
