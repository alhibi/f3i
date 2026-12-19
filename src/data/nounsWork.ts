import type { Noun } from '../lib/nounTypes'

/**
 * Work and professional life: applications, contracts, meetings, deadlines
 * and the nouns that carry a German working day.
 */
export const WORK_NOUNS: Noun[] = [
  {
    id: 'arbeit',
    lemma: 'Arbeit',
    article: 'die',
    gender: 'f',
    plural: 'Arbeiten',
    genitive: 'Arbeit',
    declension: 'strong',
    level: 'A1',
    domain: 'work',
    countability: 'both',
    countNote:
      'غير معدود كفكرة (Arbeit und Freizeit)، ومعدود كمهمة أو بحث مكتوب (zwei Arbeiten).',
    ar: 'عمل',
    note: 'تجمع على Arbeiten، لكنها تبقى بلا جمع في المعنى العام: «العمل» مقابل «الراحة».',
    senses: [
      {
        ar: 'عمل وجهد',
        de: 'Tätigkeit, die Anstrengung erfordert',
      },
      {
        ar: 'عمل بأجر، وظيفة',
        de: 'bezahlte Beschäftigung, Stelle',
      },
      {
        ar: 'بحث أو مهمة مكتوبة',
        de: 'schriftliche oder wissenschaftliche Aufgabe',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Arbeit macht mir Spaß.',
        ar: 'العمل يمنحني المتعة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich suche eine neue Arbeit.',
        ar: 'أبحث عن عمل جديد.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Nach der Arbeit gehe ich ins Fitnessstudio.',
        ar: 'بعد العمل أذهب إلى النادي.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Ergebnisse der Arbeit überzeugen.',
        ar: 'نتائج البحث مقنعة.',
        sense: 3,
      },
    ],
    collocations: [
      { de: 'zur Arbeit gehen', ar: 'يذهب إلى العمل' },
      { de: 'eine Arbeit schreiben', ar: 'يكتب بحثًا' },
      { de: 'harte Arbeit', ar: 'عمل شاق' },
    ],
    derivations: [
      { de: 'arbeiten', ar: 'يعمل', kind: 'فعل' },
      { de: 'der Arbeiter', ar: 'عامل', kind: 'اسم' },
      { de: 'arbeitslos', ar: 'عاطل عن العمل', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Job',
        diff: 'وظيفة يومية أو مؤقتة، بنبرة أقل رسمية.',
      },
      {
        other: 'der Beruf',
        diff: 'مهنة كتخصص ومؤهل، لا العمل اليومي نفسه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe in die Arbeit.',
        right: 'Ich gehe zur Arbeit.',
        why: 'التعبير القياسي هو «zur Arbeit gehen».',
      },
    ],
  },
  {
    id: 'beruf',
    lemma: 'Beruf',
    article: 'der',
    gender: 'm',
    plural: 'Berufe',
    genitive: 'Berufs',
    declension: 'strong',
    level: 'A1',
    domain: 'work',
    countability: 'count',
    ar: 'مهنة',
    note: 'في جواب المهنة لا نستخدم أداة: Ich bin Lehrerin، لا «eine Lehrerin».',
    senses: [
      {
        ar: 'مهنة تعلّمها المرء ويعتاش منها',
        de: 'erlernte Tätigkeit, mit der man Geld verdient',
      },
      {
        ar: 'الحياة المهنية والموقع الوظيفي',
        de: 'Stellung im Erwerbsleben',
        note: 'في «im Beruf stehen»، «Beruf und Familie».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Sein Beruf verlangt viel Geduld.',
        ar: 'مهنته تتطلب صبرًا كبيرًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie hat ihren Beruf gewechselt.',
        ar: 'غيّرت مهنتها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Im Beruf zählt vor allem Erfahrung.',
        ar: 'في المهنة تهم الخبرة أولًا.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Wahl des Berufs fällt vielen schwer.',
        ar: 'اختيار المهنة يصعب على كثيرين.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Beruf ausüben', ar: 'يمارس مهنة' },
      { de: 'den Beruf wechseln', ar: 'يغيّر المهنة' },
      { de: 'Was sind Sie von Beruf?', ar: 'ما مهنتك؟' },
    ],
    derivations: [
      { de: 'beruflich', ar: 'مهني', kind: 'صفة' },
      { de: 'berufstätig', ar: 'عامل أو موظف', kind: 'صفة' },
      { de: 'die Berufsschule', ar: 'المدرسة المهنية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Job',
        diff: 'عمل بأجر، غالبًا غير دائم وغير مرتبط بمؤهل.',
      },
      {
        other: 'die Karriere',
        diff: 'مسار وظيفي وصعود مهني، لا المهنة نفسها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache Lehrer als Beruf.',
        right: 'Ich bin Lehrer von Beruf.',
        why: 'مع المهن يأتي sein بلا أداة، ويُضاف «von Beruf» للسؤال عن المهنة.',
      },
    ],
  },
  {
    id: 'bewerbung',
    lemma: 'Bewerbung',
    article: 'die',
    gender: 'f',
    plural: 'Bewerbungen',
    genitive: 'Bewerbung',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'طلب توظيف',
    note: 'تُرسل عادة مع Lebenslauf وZeugnisse. الفعل الانعكاسي: sich bewerben.',
    senses: [
      {
        ar: 'طلب توظيف أو ترشح لوظيفة',
        de: 'Antrag auf eine Stelle',
      },
      {
        ar: 'ترشح لمنحة أو برنامج دراسي',
        de: 'Antrag auf einen Platz oder ein Stipendium',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Bewerbung muss bis Freitag eingehen.',
        ar: 'يجب أن يصل الطلب بحلول الجمعة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich schreibe die Bewerbung heute Abend.',
        ar: 'سأكتب الطلب الليلة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Bewerbung schicke ich meine Zeugnisse.',
        ar: 'مع الطلب أرسل شهاداتي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Frist der Bewerbung für das Stipendium ist kurz.',
        ar: 'مهلة التقديم للمنحة قصيرة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Bewerbung einreichen', ar: 'يقدم طلبًا' },
      { de: 'eine Bewerbung abschicken', ar: 'يرسل الطلب' },
      { de: 'eine Bewerbung zurückziehen', ar: 'يسحب الطلب' },
    ],
    derivations: [
      { de: 'sich bewerben', ar: 'يتقدم لوظيفة', kind: 'فعل' },
      { de: 'der Bewerber', ar: 'المتقدم', kind: 'اسم' },
      { de: 'die Bewerbungsfrist', ar: 'مهلة التقديم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Anmeldung',
        diff: 'تسجيل في دورة أو مدرسة أو حدث، لا ترشح لوظيفة.',
      },
      {
        other: 'das Angebot',
        diff: 'عرض عمل أو خدمة، يأتي بعد الطلب غالبًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Bewerbung.',
        right: 'Ich schreibe eine Bewerbung. / Ich bewerbe mich.',
        why: 'الألمانية تستخدم «schreiben» أو الفعل «sich bewerben»، لا «machen».',
      },
    ],
  },
  {
    id: 'vertrag',
    lemma: 'Vertrag',
    article: 'der',
    gender: 'm',
    plural: 'Verträge',
    genitive: 'Vertrags',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'عقد',
    note: 'Umlaut في الجمع: Verträge. والمضاف إليه Vertrags أو Vertrages.',
    senses: [
      {
        ar: 'عقد ملزم بين طرفين',
        de: 'rechtsgültige Vereinbarung zwischen Parteien',
      },
      {
        ar: 'اتفاقية أو معاهدة بين دول',
        de: 'zwischenstaatliche Vereinbarung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Vertrag tritt am ersten Januar in Kraft.',
        ar: 'يدخل العقد حيز التنفيذ في الأول من يناير.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe den Vertrag nicht unterschrieben.',
        ar: 'لم أوقّع العقد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Vertrag sichern wir uns die Wohnung.',
        ar: 'بالعقد نضمن الشقة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Unterzeichnung des Vertrags zwischen den Staaten steht bevor.',
        ar: 'توقيع الاتفاقية بين الدولتين وشيك.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'einen Vertrag unterschreiben', ar: 'يوقّع عقدًا' },
      { de: 'einen Vertrag kündigen', ar: 'يفسخ عقدًا' },
      { de: 'einen Vertrag einhalten', ar: 'يلتزم بالعقد' },
    ],
    derivations: [
      { de: 'vertraglich', ar: 'تعاقدي', kind: 'صفة' },
      { de: 'der Vertragspartner', ar: 'الطرف المتعاقد', kind: 'اسم' },
      { de: 'die Vertragslaufzeit', ar: 'مدة العقد', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Vereinbarung',
        diff: 'اتفاق أقل رسمية، وقد يكون شفهيًا.',
      },
      {
        other: 'die Urkunde',
        diff: 'وثيقة رسمية تثبت حقًا أو واقعة، لا العقد نفسه بالضرورة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe einen Vertrag mit die Firma.',
        right: 'Ich habe einen Vertrag mit der Firma.',
        why: 'mit يأخذ Dativ، وFirma مؤنثة: mit der Firma.',
      },
    ],
  },
  {
    id: 'besprechung',
    lemma: 'Besprechung',
    article: 'die',
    gender: 'f',
    plural: 'Besprechungen',
    genitive: 'Besprechung',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'اجتماع عمل',
    note: 'أكثر رسمية من Treffen، وأقل رسمية من Sitzung.',
    senses: [
      {
        ar: 'اجتماع لمناقشة موضوع عمل',
        de: 'Treffen zur Beratung eines Themas',
      },
      {
        ar: 'مراجعة نقدية لكتاب أو عرض',
        de: 'kritische Durchsicht eines Werkes',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Ihre Besprechung des Romans erschien in der Zeitung.',
        ar: 'ظهرت مراجعتها للرواية في الصحيفة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir verschieben die Besprechung auf morgen.',
        ar: 'نؤجل الاجتماع إلى الغد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Besprechung ging es um das Budget.',
        ar: 'تناول الاجتماع الميزانية.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Das Protokoll der Besprechung fehlt noch.',
        ar: 'محضر الاجتماع ما زال ناقصًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Besprechung ansetzen', ar: 'يحدد اجتماعًا' },
      { de: 'an einer Besprechung teilnehmen', ar: 'يشارك في اجتماع' },
      { de: 'die Besprechung leiten', ar: 'يدير الاجتماع' },
    ],
    derivations: [
      { de: 'besprechen', ar: 'يناقش', kind: 'فعل' },
      { de: 'der Besprechungsraum', ar: 'غرفة الاجتماعات', kind: 'اسم مركب' },
      { de: 'die Besprechungsrunde', ar: 'جولة مشاورات', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Sitzung',
        diff: 'جلسة رسمية لهيئة أو لجنة أو برلمان.',
      },
      {
        other: 'das Meeting',
        diff: 'اقتراض يومي شائع في الشركات، أقل رسمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin in die Besprechung.',
        right: 'Ich bin in der Besprechung.',
        why: 'الحضور داخل اجتماع يأخذ in + Dativ: in der Besprechung.',
      },
    ],
  },
  {
    id: 'kollege',
    lemma: 'Kollege',
    article: 'der',
    gender: 'm',
    plural: 'Kollegen',
    genitive: 'Kollegen',
    accusativeSingular: 'Kollegen',
    dativeSingular: 'Kollegen',
    declension: 'weak',
    declensionNote:
      'اسم ضعيف: den/dem/des Kollegen في المفرد، والجمع Kollegen. لا تبقى الكلمة على Kollege إلا في المرفوع.',
    level: 'A1',
    domain: 'work',
    countability: 'count',
    ar: 'زميل',
    senses: [
      {
        ar: 'زميل في العمل',
        de: 'Person, die mit einem zusammenarbeitet',
      },
      {
        ar: 'زميل دراسة',
        de: 'Person im selben Studiengang',
        note: 'غالبًا في المركب Studienkollege.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Mein Kollege kommt aus Hamburg.',
        ar: 'زميلي من هامبورغ.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich frage den Kollegen nach dem Termin.',
        ar: 'أسأل الزميل عن الموعد.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Kollegen arbeite ich seit Jahren.',
        ar: 'أعمل مع الزميل منذ سنوات.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Idee des Kollegen war gut.',
        ar: 'فكرة الزميل كانت جيدة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Kollege von mir', ar: 'زميل لي' },
      { de: 'mit den Kollegen essen', ar: 'يأكل مع الزملاء' },
      { de: 'ein guter Kollege', ar: 'زميل جيد' },
    ],
    derivations: [
      { de: 'die Kollegin', ar: 'زميلة', kind: 'اسم' },
      { de: 'kollegial', ar: 'ودّي بين الزملاء', kind: 'صفة' },
      { de: 'die Kollegialität', ar: 'روح الزمالة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Mitarbeiter',
        diff: 'موظف في المؤسسة نفسها، أوسع من علاقة الزمالة المباشرة.',
      },
      {
        other: 'der Partner',
        diff: 'شريك في عمل أو حياة، لا زميل بالضرورة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich frage der Kollege.',
        right: 'Ich frage den Kollegen.',
        why: 'الاسم الضعيف يأخذ ‑en في النصب: den Kollegen.',
      },
    ],
  },
  {
    id: 'firma',
    lemma: 'Firma',
    article: 'die',
    gender: 'f',
    plural: 'Firmen',
    genitive: 'Firma',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'شركة',
    note: 'الجمع Firmen بلا e إضافية. وفي القانون تعني الاسم التجاري المسجل.',
    senses: [
      {
        ar: 'شركة ككيان اقتصادي',
        de: 'Unternehmen als wirtschaftliche Einheit',
      },
      {
        ar: 'الاسم التجاري المسجل للشركة',
        de: 'eingetragener Handelsname',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Firma stellt neue Leute ein.',
        ar: 'الشركة توظف أشخاصًا جددًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe die Firma nach dem Praktikum verlassen.',
        ar: 'تركت الشركة بعد التدريب.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Bei dieser Firma möchte ich arbeiten.',
        ar: 'أود العمل في هذه الشركة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Name der Firma bleibt gleich.',
        ar: 'اسم الشركة يبقى كما هو.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'bei einer Firma arbeiten', ar: 'يعمل في شركة' },
      { de: 'eine Firma gründen', ar: 'يؤسس شركة' },
      { de: 'die Firma verlassen', ar: 'يترك الشركة' },
    ],
    derivations: [
      { de: 'der Firmenwagen', ar: 'سيارة الشركة', kind: 'اسم مركب' },
      { de: 'die Firmenleitung', ar: 'إدارة الشركة', kind: 'اسم مركب' },
      { de: 'firmeneigen', ar: 'خاص بالشركة', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Unternehmen',
        diff: 'مؤسسة أو شركة، أوسع وأكثر رسمية.',
      },
      {
        other: 'das Geschäft',
        diff: 'متجر أو صفقة تجارية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich arbeite in eine Firma.',
        right: 'Ich arbeite in einer Firma. / Ich arbeite bei einer Firma.',
        why: 'in للمكان مع Dativ، وbei شائعة مع أصحاب العمل.',
      },
    ],
  },
  {
    id: 'chef',
    lemma: 'Chef',
    article: 'der',
    gender: 'm',
    plural: 'Chefs',
    genitive: 'Chefs',
    declension: 'strong',
    level: 'A1',
    domain: 'work',
    countability: 'count',
    ar: 'مدير',
    note: 'الجمع Chefs، لا «Chefe». والمؤنث die Chefin.',
    senses: [
      {
        ar: 'مدير أو رئيس عمل',
        de: 'Person, die einen Betrieb oder eine Gruppe leitet',
      },
      {
        ar: 'رئيس حكومة أو وفد',
        de: 'Leiter einer Regierung oder Delegation',
        note: 'غالبًا في المركبات: Regierungschef، Delegationschef.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Chef ist heute nicht im Büro.',
        ar: 'المدير ليس في المكتب اليوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich frage den Chef um Erlaubnis.',
        ar: 'أطلب الإذن من المدير.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Chef zu reden, hilft manchmal.',
        ar: 'الكلام مع المدير يساعد أحيانًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Rede des Chefs der Delegation war kurz.',
        ar: 'كان خطاب رئيس الوفد قصيرًا.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'der Chef sein', ar: 'يكون المدير' },
      { de: 'mit dem Chef sprechen', ar: 'يتحدث مع المدير' },
      { de: 'der direkte Chef', ar: 'المدير المباشر' },
    ],
    derivations: [
      { de: 'die Chefin', ar: 'المديرة', kind: 'اسم' },
      { de: 'der Chefkoch', ar: 'رئيس الطهاة', kind: 'اسم مركب' },
      { de: 'die Chefetage', ar: 'طابق الإدارة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Vorgesetzte',
        diff: 'الرئيس المباشر في العمل، أدق في السياق الإداري.',
      },
      {
        other: 'der Leiter',
        diff: 'مدير قسم أو مؤسسة، غالبًا بصفة رسمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Chef',
        right: 'der Chef',
        why: 'Chef مذكر. والمؤنث يكون die Chefin لا die Chef.',
      },
    ],
  },
  {
    id: 'frist',
    lemma: 'Frist',
    article: 'die',
    gender: 'f',
    plural: 'Fristen',
    genitive: 'Frist',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'مهلة',
    note: 'Frist زمن متاح للإنجاز، وليست موعد لقاء. لا تخلطها بـ Termin.',
    senses: [
      {
        ar: 'مهلة يجب إنجاز شيء خلالها',
        de: 'Zeitraum, innerhalb dessen etwas erledigt sein muss',
      },
      {
        ar: 'أجل قانوني محدد',
        de: 'rechtlich gesetzter Termin',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die gesetzliche Frist endet am 31. März.',
        ar: 'ينتهي الأجل القانوني في الحادي والثلاثين من مارس.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir müssen die Frist verlängern.',
        ar: 'علينا تمديد المهلة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Frist kommen wir gut aus.',
        ar: 'هذه المهلة تكفينا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Das Ende der Frist ist bekannt.',
        ar: 'نهاية المهلة معروفة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Frist setzen', ar: 'يحدد مهلة' },
      { de: 'die Frist einhalten', ar: 'يلتزم بالمهلة' },
      { de: 'die Frist verstreichen lassen', ar: 'يدع المهلة تمضي' },
    ],
    derivations: [
      { de: 'fristgerecht', ar: 'في الموعد المحدد', kind: 'صفة' },
      { de: 'die Fristverlängerung', ar: 'تمديد المهلة', kind: 'اسم مركب' },
      { de: 'fristlos', ar: 'دون مهلة أو إشعار', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Termin',
        diff: 'موعد لقاء أو نقطة في الجدول، لا مدة إنجاز.',
      },
      {
        other: 'die Deadline',
        diff: 'اقتراض يومي شائع، بنبرة عمل حديثة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Termin ist abgelaufen.',
        right: 'Die Frist ist abgelaufen.',
        why: 'الموعد المنتهي هنا مهلة، لا لقاء: Frist مؤنثة.',
      },
    ],
  },
  {
    id: 'gehalt',
    lemma: 'Gehalt',
    article: 'das',
    gender: 'n',
    plural: 'Gehälter',
    genitive: 'Gehalts',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'راتب',
    note: 'جنس الكلمة يغيّر المعنى: das Gehalt = الراتب، der Gehalt = المحتوى أو المضمون.',
    special: 'كلمة متجانسة اللفظ مختلفة الجنس: das Gehalt (راتب) وder Gehalt (مضمون).',
    senses: [
      {
        ar: 'راتب شهري منتظم',
        de: 'regelmäßige Bezahlung für eine Anstellung',
      },
      {
        ar: 'قيمة الراتب ومقداره',
        de: 'Höhe der regelmäßigen Bezahlung',
        note: 'في «die Höhe des Gehalts».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Gehalt wird am Monatsende überwiesen.',
        ar: 'يُحوّل الراتب في نهاية الشهر.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie verhandelt das Gehalt mit der Personalabteilung.',
        ar: 'تتفاوض على الراتب مع إدارة الموارد البشرية.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Gehalt ist sie zufrieden.',
        ar: 'هي راضية عن الراتب.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe des Gehalts bleibt vertraulich.',
        ar: 'قيمة الراتب تبقى سرية.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Gehalt beziehen', ar: 'يتقاضى راتبًا' },
      { de: 'das Gehalt verhandeln', ar: 'يتفاوض على الراتب' },
      { de: 'ein festes Gehalt', ar: 'راتب ثابت' },
    ],
    derivations: [
      { de: 'das Monatsgehalt', ar: 'راتب شهري', kind: 'اسم مركب' },
      { de: 'die Gehaltsabrechnung', ar: 'كشف الراتب', kind: 'اسم مركب' },
      { de: 'die Gehaltserhöhung', ar: 'زيادة الراتب', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Lohn',
        diff: 'أجر بالساعة أو مقابل عمل يدوي، غالبًا للعمال.',
      },
      {
        other: 'der Gehalt',
        diff: 'المحتوى أو المضمون، مذكر: der Gehalt einer Rede.',
      },
    ],
    mistakes: [
      {
        wrong: 'Der Gehalt ist hoch.',
        right: 'Das Gehalt ist hoch.',
        why: 'الراتب محايد. «der Gehalt» يعني المضمون أو المحتوى فقط.',
      },
    ],
  },
  {
    id: 'erfahrung',
    lemma: 'Erfahrung',
    article: 'die',
    gender: 'f',
    plural: 'Erfahrungen',
    genitive: 'Erfahrung',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'both',
    countNote:
      'غير معدودة كخبرة عامة (viel Erfahrung)، ومعدودة كتجارب محددة (gute Erfahrungen).',
    ar: 'خبرة',
    note: 'تجمع عند تعداد التجارب، وتبقى بلا جمع بمعنى الخبرة عمومًا.',
    senses: [
      {
        ar: 'خبرة مكتسبة من العمل والحياة',
        de: 'Wissen, das durch Erleben erworben wurde',
      },
      {
        ar: 'تجربة شخصية محددة',
        de: 'einzelnes Erlebnis',
        note: 'غالبًا في الجمع: Erfahrungen machen.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Erfahrung ist in diesem Beruf entscheidend.',
        ar: 'الخبرة حاسمة في هذه المهنة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe gute Erfahrungen mit dem Arzt gemacht.',
        ar: 'مررت بتجارب جيدة مع الطبيب.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit Erfahrung löst man solche Probleme schneller.',
        ar: 'بالخبرة تُحل مثل هذه المشكلات أسرع.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Summe der Erfahrungen macht den Unterschied.',
        ar: 'مجموع التجارب يصنع الفرق.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Erfahrung sammeln', ar: 'يجمع خبرة' },
      { de: 'aus Erfahrung sprechen', ar: 'يتحدث من خبرة' },
      { de: 'die Erfahrung zeigt, dass …', ar: 'تثبت التجربة أنّ …' },
    ],
    derivations: [
      { de: 'erfahren', ar: 'ذو خبرة، أو يعلم', kind: 'صفة/فعل' },
      { de: 'die Berufserfahrung', ar: 'خبرة مهنية', kind: 'اسم مركب' },
      { de: 'erfahrungsgemäß', ar: 'بحسب التجربة', kind: 'ظرف' },
    ],
    confusions: [
      {
        other: 'das Erlebnis',
        diff: 'تجربة أو حدث عاشته النفس، بنبرة عاطفية.',
      },
      {
        other: 'die Kenntnis',
        diff: 'معرفة نظرية أو دراية بمعلومة، لا خبرة عملية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe viel Erfahrungen.',
        right: 'Ich habe viel Erfahrung. / Ich habe viele Erfahrungen.',
        why: 'viel مع غير المعدود، وviele مع الجمع المعدود.',
      },
    ],
  },
  {
    id: 'antrag',
    lemma: 'Antrag',
    article: 'der',
    gender: 'm',
    plural: 'Anträge',
    genitive: 'Antrags',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'طلب رسمي',
    note: 'Umlaut في الجمع: Anträge. الفعل الثابت: einen Antrag stellen.',
    senses: [
      {
        ar: 'طلب رسمي مكتوب',
        de: 'formeller schriftlicher Wunsch',
      },
      {
        ar: 'اقتراح يقدم في اجتماع أو جمعية',
        de: 'Vorschlag in einer Versammlung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Antrag der Opposition wurde abgelehnt.',
        ar: 'رُفض اقتراح المعارضة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich stelle den Antrag nächste Woche.',
        ar: 'سأقدم الطلب الأسبوع القادم.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Antrag reichen Sie die Unterlagen ein.',
        ar: 'مع الطلب تقدّمون المستندات.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Bearbeitung des Antrags dauert sechs Wochen.',
        ar: 'معالجة الطلب تستغرق ستة أسابيع.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Antrag stellen', ar: 'يقدم طلبًا' },
      { de: 'einen Antrag genehmigen', ar: 'يوافق على طلب' },
      { de: 'einen Antrag ablehnen', ar: 'يرفض طلبًا' },
    ],
    derivations: [
      { de: 'beantragen', ar: 'يطلب رسميًا', kind: 'فعل' },
      { de: 'der Antragsteller', ar: 'مقدم الطلب', kind: 'اسم' },
      { de: 'antragsgemäß', ar: 'وفق الطلب', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Bewerbung',
        diff: 'طلب توظيف أو ترشح، لا طلب إداري عام.',
      },
      {
        other: 'die Anmeldung',
        diff: 'تسجيل في خدمة أو دورة أو مدرسة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache einen Antrag.',
        right: 'Ich stelle einen Antrag.',
        why: 'الفعل الثابت مع Antrag هو stellen.',
      },
    ],
  },
  {
    id: 'abteilung',
    lemma: 'Abteilung',
    article: 'die',
    gender: 'f',
    plural: 'Abteilungen',
    genitive: 'Abteilung',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'قسم',
    note: 'مؤنثة بلاحقة ‑ung؛ تصلح للشركة والمتجر والمستشفى.',
    senses: [
      {
        ar: 'قسم تنظيمي داخل شركة',
        de: 'organisatorischer Teil eines Unternehmens',
      },
      {
        ar: 'قسم أو جناح في متجر كبير',
        de: 'Bereich in einem Kaufhaus',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Abteilung für Herrenmode ist im ersten Stock.',
        ar: 'قسم ملابس الرجال في الطابق الأول.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich wechsle die Abteilung im Herbst.',
        ar: 'سأنتقل إلى قسم آخر في الخريف.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In dieser Abteilung arbeiten zwölf Menschen.',
        ar: 'في هذا القسم يعمل اثنا عشر شخصًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Aufgaben der Abteilung sind klar.',
        ar: 'مهام القسم واضحة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Abteilung leiten', ar: 'يدير القسم' },
      { de: 'in einer Abteilung arbeiten', ar: 'يعمل في قسم' },
      { de: 'die Abteilung wechseln', ar: 'ينتقل بين الأقسام' },
    ],
    derivations: [
      { de: 'abteilen', ar: 'يقسم', kind: 'فعل' },
      { de: 'abteilungsübergreifend', ar: 'بين الأقسام', kind: 'صفة' },
      { de: 'die Abteilungsleitung', ar: 'إدارة القسم', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Gruppe',
        diff: 'مجموعة أشخاص، أوسع وغير تنظيمية بالضرورة.',
      },
      {
        other: 'das Referat',
        diff: 'قسم أو وحدة في إدارة حكومية، أو عرض تقديمي.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Abteilung',
        right: 'die Abteilung',
        why: 'كل اسم بلاحقة ‑ung مؤنث: die Abteilung.',
      },
    ],
  },
  {
    id: 'projekt',
    lemma: 'Projekt',
    article: 'das',
    gender: 'n',
    plural: 'Projekte',
    genitive: 'Projekts',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'مشروع',
    note: 'محايد. الفعل الثابت: an einem Projekt arbeiten (an + Dativ).',
    senses: [
      {
        ar: 'مشروع عمل محدد الأهداف',
        de: 'zeitlich begrenztes Vorhaben mit Ziel',
      },
      {
        ar: 'مشروع بحثي أو دراسي',
        de: 'wissenschaftliches Vorhaben',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Projekt läuft besser als geplant.',
        ar: 'المشروع يسير أفضل من المخطط.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir starten das Projekt im April.',
        ar: 'نبدأ المشروع في أبريل.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'An dem Projekt arbeiten drei Abteilungen.',
        ar: 'يعمل على المشروع ثلاثة أقسام.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Das Ziel des Projekts ist klar.',
        ar: 'هدف المشروع واضح.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Projekt leiten', ar: 'يدير مشروعًا' },
      { de: 'ein Projekt starten', ar: 'يبدأ مشروعًا' },
      { de: 'ein Projekt abschließen', ar: 'ينهي مشروعًا' },
    ],
    derivations: [
      { de: 'der Projektleiter', ar: 'مدير المشروع', kind: 'اسم' },
      { de: 'die Projektarbeit', ar: 'عمل المشروع', kind: 'اسم مركب' },
      { de: 'projektbezogen', ar: 'متعلق بالمشروع', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Plan',
        diff: 'خطة أو تصميم، قد لا تكون مشروعًا قائمًا.',
      },
      {
        other: 'das Vorhaben',
        diff: 'مشروع أو نية منشودة، بنبرة رسمية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich arbeite in einem Projekt.',
        right: 'Ich arbeite an einem Projekt.',
        why: 'الفعل arbeiten مع المشروع يأخذ an + Dativ.',
      },
    ],
  },
  {
    id: 'zeugnis',
    lemma: 'Zeugnis',
    article: 'das',
    gender: 'n',
    plural: 'Zeugnisse',
    genitive: 'Zeugnisses',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'شهادة',
    note: 'محايد، والجمع Zeugnisse. يُكتب الجمع والمضاف إليه des Zeugnisses بحرفي s متتاليين.',
    senses: [
      {
        ar: 'شهادة عمل أو تقرير أداء',
        de: 'schriftliche Bescheinigung über Leistungen',
      },
      {
        ar: 'شهادة مدرسية',
        de: 'Schulzeugnis',
      },
      {
        ar: 'إفادة أو شهادة أمام جهة',
        de: 'Aussage vor Gericht oder öffentliche Erklärung',
        register: 'formal',
        note: 'في «Zeugnis ablegen».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Zeugnis liegt der Bewerbung bei.',
        ar: 'الشهادة مرفقة مع الطلب.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe das Zeugnis noch nicht erhalten.',
        ar: 'لم أستلم الشهادة بعد.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit ihrem Zeugnis belastete die Zeugin den Angeklagten.',
        ar: 'أدانت الشاهدة المتهم بشهادتها.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Kopie des Zeugnisses ist beglaubigt.',
        ar: 'نسخة الشهادة مصدقة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Zeugnis ausstellen', ar: 'يصدر شهادة' },
      { de: 'ein gutes Zeugnis bekommen', ar: 'يحصل على شهادة جيدة' },
      { de: 'Zeugnis ablegen', ar: 'يشهد أو يقدم إفادة' },
    ],
    derivations: [
      { de: 'bezeugen', ar: 'يشهد', kind: 'فعل' },
      { de: 'der Zeuge', ar: 'الشاهد', kind: 'اسم' },
      { de: 'das Arbeitszeugnis', ar: 'شهادة عمل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Urkunde',
        diff: 'وثيقة رسمية تثبت حقًا أو واقعة، لا تقرير أداء.',
      },
      {
        other: 'die Bescheinigung',
        diff: 'شهادة إثبات قصيرة، مثل شهادة سكن أو مرض.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Zeugnis',
        right: 'das Zeugnis',
        why: 'Zeugnis محايد دائمًا.',
      },
    ],
  },
  {
    id: 'aufgabe',
    lemma: 'Aufgabe',
    article: 'die',
    gender: 'f',
    plural: 'Aufgaben',
    genitive: 'Aufgabe',
    declension: 'strong',
    level: 'A1',
    domain: 'work',
    countability: 'count',
    ar: 'مهمة',
    note: 'من الفعل المنفصل aufgeben: ich gebe auf. الجمع Aufgaben.',
    senses: [
      {
        ar: 'مهمة يجب إنجازها',
        de: 'zu erledigende Arbeit',
      },
      {
        ar: 'تمرين دراسي',
        de: 'Übungsstück im Unterricht',
      },
      {
        ar: 'تخلٍّ عن شيء أو تسليمه',
        de: 'das Aufgeben, Verzicht',
        register: 'formal',
        note: 'في «die Aufgabe eines Plans».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Aufgabe des Plans war ein Fehler.',
        ar: 'كان التخلي عن الخطة خطأً.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich erledige die Aufgabe bis Mittag.',
        ar: 'سأنجز المهمة قبل الظهر.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Bei dieser Aufgabe brauche ich Hilfe.',
        ar: 'في هذه المهمة أحتاج مساعدة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Lösung der Aufgabe steht an der Tafel.',
        ar: 'حل التمرين على السبورة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Aufgabe erledigen', ar: 'ينجز مهمة' },
      { de: 'eine Aufgabe lösen', ar: 'يحل تمرينًا' },
      { de: 'eine Aufgabe übernehmen', ar: 'يتولى مهمة' },
    ],
    derivations: [
      { de: 'aufgeben', ar: 'يستسلم أو يكلف', kind: 'فعل' },
      { de: 'die Aufgabenstellung', ar: 'صياغة المهمة', kind: 'اسم مركب' },
      { de: 'aufgabenorientiert', ar: 'موجه بالمهام', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Übung',
        diff: 'تمرين تدريبي متكرر، لا مهمة عمل.',
      },
      {
        other: 'die Pflicht',
        diff: 'واجب إلزامي أو التزام أخلاقي.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Aufgabe',
        right: 'die Aufgabe',
        why: 'Aufgabe مؤنثة؛ لا تستنتج الجنس من معنى «المهمة».',
      },
    ],
  },
  {
    id: 'sitzung',
    lemma: 'Sitzung',
    article: 'die',
    gender: 'f',
    plural: 'Sitzungen',
    genitive: 'Sitzung',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'جلسة',
    note: 'أكثر رسمية من Besprechung؛ تُستخدم للجان والمجالس والبرلمانات.',
    senses: [
      {
        ar: 'جلسة رسمية لهيئة أو لجنة',
        de: 'formelles Treffen eines Gremiums',
      },
      {
        ar: 'دورة عمل برلماني أو مجلس',
        de: 'Tagungsperiode eines Parlaments',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Sitzung dauert länger als geplant.',
        ar: 'الجلسة تستغرق وقتًا أطول من المخطط.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Vorstand eröffnet die Sitzung.',
        ar: 'يفتتح المجلس الجلسة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Sitzung wurde heftig diskutiert.',
        ar: 'جرى نقاش حاد في الجلسة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Das Ergebnis der Sitzung bleibt offen.',
        ar: 'نتيجة الجلسة ما زالت غير محسومة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Sitzung eröffnen', ar: 'يفتتح جلسة' },
      { de: 'an einer Sitzung teilnehmen', ar: 'يحضر جلسة' },
      { de: 'die Sitzung unterbrechen', ar: 'يقطع الجلسة' },
    ],
    derivations: [
      { de: 'der Sitzungssaal', ar: 'قاعة الجلسات', kind: 'اسم مركب' },
      { de: 'die Sitzungsleitung', ar: 'رئاسة الجلسة', kind: 'اسم مركب' },
      { de: 'sitzungsfrei', ar: 'بلا جلسات', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Besprechung',
        diff: 'اجتماع عمل عادي، أقل رسمية.',
      },
      {
        other: 'das Meeting',
        diff: 'اجتماع، اقتراض يومي في بيئات العمل.',
      },
    ],
    mistakes: [
      {
        wrong: 'das Sitzung',
        right: 'die Sitzung',
        why: 'كل اسم بلاحقة ‑ung مؤنث.',
      },
    ],
  },
  {
    id: 'ausbildung',
    lemma: 'Ausbildung',
    article: 'die',
    gender: 'f',
    plural: 'Ausbildungen',
    genitive: 'Ausbildung',
    declension: 'strong',
    level: 'B1',
    domain: 'work',
    countability: 'count',
    ar: 'تدريب مهني',
    note: 'في ألمانيا نظام تدريب مزدوج: شركة ومدرسة مهنية معًا.',
    senses: [
      {
        ar: 'تدريب مهني منظم',
        de: 'geregelte berufliche Bildung',
      },
      {
        ar: 'مؤهل أو تكوين ناتج عن التدريب',
        de: 'abgeschlossene Qualifikation',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Ausbildung dauert drei Jahre.',
        ar: 'التدريب المهني يستغرق ثلاث سنوات.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie beginnt die Ausbildung im September.',
        ar: 'تبدأ التدريب في سبتمبر.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Ausbildung beginnt sie im September.',
        ar: 'تبدأ التدريب المهني في سبتمبر.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Inhalte der Ausbildung sind praxisnah.',
        ar: 'محتوى التدريب قريب من الممارسة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Ausbildung machen', ar: 'يتدرب مهنيًا' },
      { de: 'die Ausbildung abschließen', ar: 'ينهي التدريب' },
      { de: 'eine Ausbildung anerkennen', ar: 'يعترف بالشهادة' },
    ],
    derivations: [
      { de: 'ausbilden', ar: 'يدرب', kind: 'فعل' },
      { de: 'der Auszubildende', ar: 'المتدرب', kind: 'اسم' },
      { de: 'ausbildungsbegleitend', ar: 'مرافق للتدريب', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'das Studium',
        diff: 'دراسة جامعية، لا تدريب مهني مزدوج.',
      },
      {
        other: 'die Fortbildung',
        diff: 'تطوير مهني لاحق بعد المؤهل الأول.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich lerne eine Ausbildung.',
        right: 'Ich mache eine Ausbildung.',
        why: 'التعبير الثابت هو «eine Ausbildung machen».',
      },
    ],
  },
]
