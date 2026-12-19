import type { Noun } from '../lib/nounTypes'

/**
 * Social life: neighbours, friendships, invitations, trust and the nouns of
 * living with other people. Two plural-only nouns live here as well.
 */
export const SOCIAL_NOUNS: Noun[] = [
  {
    id: 'freundschaft',
    lemma: 'Freundschaft',
    article: 'die',
    gender: 'f',
    plural: 'Freundschaften',
    genitive: 'Freundschaft',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'صداقة',
    note: 'Freundschaft علاقة شخصية؛ Bekanntschaft معرفة أخف. ولا تخلطها بـ Partnerschaft.',
    senses: [
      {
        ar: 'صداقة بين شخصين',
        de: 'enge persönliche Beziehung zwischen Freunden',
      },
      {
        ar: 'صداقة بين جماعات أو دول',
        de: 'freundschaftliches Verhältnis zwischen Gruppen oder Staaten',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Freundschaft hält seit der Schulzeit.',
        ar: 'الصداقة مستمرة منذ أيام المدرسة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich schätze unsere Freundschaft sehr.',
        ar: 'أقدّر صداقتنا كثيرًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Aus einer Freundschaft kann mehr werden.',
        ar: 'قد تتحول الصداقة إلى شيء أكثر.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen der Freundschaft sind unterschiedlich.',
        ar: 'حدود الصداقة تختلف من شخص لآخر.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Freundschaft schließen', ar: 'يعقد صداقة' },
      { de: 'eine Freundschaft pflegen', ar: 'يرعى صداقة' },
      { de: 'eine Freundschaft beenden', ar: 'ينهي صداقة' },
    ],
    derivations: [
      { de: 'der Freund', ar: 'الصديق', kind: 'اسم' },
      { de: 'befreundet', ar: 'على علاقة صداقة', kind: 'صفة' },
      { de: 'freundlich', ar: 'ودود', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Bekanntschaft',
        diff: 'معرفة أو تعارف سطحيان، لا صداقة عميقة.',
      },
      {
        other: 'die Partnerschaft',
        diff: 'شراكة أو علاقة ثنائية، قد تكون عملية أو عاطفية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe eine Freundschaft mit ihm.',
        right: 'Ich bin mit ihm befreundet.',
        why: 'الألمانية تفضل «befreundet sein» للتعبير عن الصداقة.',
      },
    ],
  },
  {
    id: 'nachbar',
    lemma: 'Nachbar',
    article: 'der',
    gender: 'm',
    plural: 'Nachbarn',
    genitive: 'Nachbarn',
    accusativeSingular: 'Nachbarn',
    dativeSingular: 'Nachbarn',
    declension: 'weak',
    declensionNote:
      'اسم ضعيف: den/dem/des Nachbarn، والجمع Nachbarn. لا تبقى Nachbar إلا في المرفوع.',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'جار',
    senses: [
      {
        ar: 'جار يسكن بجوارك',
        de: 'Person, die nebenan wohnt',
      },
      {
        ar: 'جار أو مجاور في الطاولة أو المقعد',
        de: 'Person am Nebensitz oder am Nachbartisch',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Mein Nachbar hilft mir beim Umzug.',
        ar: 'جاري يساعدني في الانتقال.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich sehe den Nachbarn jeden Morgen.',
        ar: 'أرى الجار كل صباح.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Nachbarn am Nebentisch kam ich ins Gespräch.',
        ar: 'دخلت في حديث مع الجار على الطاولة المجاورة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Katze des Nachbarn sitzt auf dem Balkon.',
        ar: 'قطة الجار تجلس على الشرفة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'der Nachbar von nebenan', ar: 'الجار المجاور' },
      { de: 'gut mit den Nachbarn auskommen', ar: 'يتفاهم مع الجيران' },
      { de: 'die Nachbarn grüßen', ar: 'يسلّم على الجيران' },
    ],
    derivations: [
      { de: 'die Nachbarin', ar: 'الجارة', kind: 'اسم' },
      { de: 'die Nachbarschaft', ar: 'الجيرة والحي', kind: 'اسم' },
      { de: 'benachbart', ar: 'مجاور', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Anwohner',
        diff: 'ساكن في المنطقة أو الشارع، لا بالجوار المباشر بالضرورة.',
      },
      {
        other: 'der Mitbewohner',
        diff: 'شريك السكن داخل الشقة نفسها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich frage meinen Nachbar.',
        right: 'Ich frage meinen Nachbarn.',
        why: 'الاسم الضعيف يأخذ ‑n في النصب: meinen Nachbarn.',
      },
    ],
  },
  {
    id: 'gesellschaft',
    lemma: 'Gesellschaft',
    article: 'die',
    gender: 'f',
    plural: 'Gesellschaften',
    genitive: 'Gesellschaft',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'count',
    ar: 'مجتمع',
    note: 'كلمة واسعة: المجتمع، الشركة، والرفقة. المعنى من السياق.',
    senses: [
      {
        ar: 'المجتمع، الجماعة البشرية',
        de: 'Gemeinschaft der Menschen in einem Staat',
      },
      {
        ar: 'شركة أو كيان تجاري مسجل',
        de: 'Unternehmen als Rechtsform',
        register: 'formal',
      },
      {
        ar: 'رفقة وأنس، مجالسة',
        de: 'Beisammensein, Begleitung',
        note: 'في «jemandem Gesellschaft leisten».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Gesellschaft verändert sich schneller, als viele denken.',
        ar: 'المجتمع يتغير أسرع مما يظن كثيرون.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Er leistet seiner Großmutter Gesellschaft.',
        ar: 'يؤنس جدته.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'In der Gesellschaft gibt es unterschiedliche Meinungen.',
        ar: 'في المجتمع آراء مختلفة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Gründung der Gesellschaft kostet viel Geld.',
        ar: 'تأسيس الشركة يكلف مالًا كثيرًا.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'der Gesellschaft angehören', ar: 'ينتمي إلى المجتمع' },
      { de: 'jemandem Gesellschaft leisten', ar: 'يؤنس أحدًا' },
      { de: 'eine Gesellschaft gründen', ar: 'يؤسس شركة' },
    ],
    derivations: [
      { de: 'gesellschaftlich', ar: 'مجتمعي', kind: 'صفة' },
      { de: 'der Gesellschaftsvertrag', ar: 'عقد الشركة', kind: 'اسم مركب' },
      { de: 'die Gesellschaftsform', ar: 'شكل الشركة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Gemeinschaft',
        diff: 'جماعة أو تجمع تربطه رابطة مشتركة، أصغر من المجتمع.',
      },
      {
        other: 'die Firma',
        diff: 'شركة تجارية، لا المجتمع ولا الرفقة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich leiste ihm eine Gesellschaft.',
        right: 'Ich leiste ihm Gesellschaft.',
        why: 'التعبير الثابت يأتي بلا أداة: Gesellschaft leisten.',
      },
    ],
  },
  {
    id: 'gespraech',
    lemma: 'Gespräch',
    article: 'das',
    gender: 'n',
    plural: 'Gespräche',
    genitive: 'Gesprächs',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'حديث',
    note: 'محايد، والجمع Gespräche مع Umlaut. الفعل الثابت: ein Gespräch führen.',
    senses: [
      {
        ar: 'حديث أو محادثة بين أشخاص',
        de: 'mündlicher Austausch zwischen Personen',
      },
      {
        ar: 'مكالمة هاتفية',
        de: 'Telefonat',
        note: 'في «ein telefonisches Gespräch».',
      },
      {
        ar: 'مقابلة أو جلسة رسمية',
        de: 'offizielles Beratungsgespräch',
        register: 'formal',
        note: 'مثل Bewerbungsgespräch، Elterngespräch.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das telefonische Gespräch dauerte zwanzig Minuten.',
        ar: 'استغرقت المكالمة الهاتفية عشرين دقيقة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir hatten ein Gespräch mit der Schulleitung.',
        ar: 'كان لنا جلسة مع إدارة المدرسة.',
        sense: 3,
      },
      {
        kasus: 'dat',
        de: 'Nach dem Gespräch fühle ich mich leichter.',
        ar: 'بعد الحديث أشعر بخفة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Ton des Gesprächs war freundlich.',
        ar: 'كانت نبرة الحديث ودودة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Gespräch führen', ar: 'يجري حديثًا' },
      { de: 'ins Gespräch kommen', ar: 'يدخل في حديث' },
      { de: 'ein offenes Gespräch', ar: 'حديث صريح' },
    ],
    derivations: [
      { de: 'gesprächig', ar: 'ثرثار أو مستعد للحديث', kind: 'صفة' },
      { de: 'das Gesprächsthema', ar: 'موضوع الحديث', kind: 'اسم مركب' },
      { de: 'die Gesprächsführung', ar: 'إدارة الحوار', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Diskussion',
        diff: 'مناقشة أو جدال حول موضوع، قد تكون حادة.',
      },
      {
        other: 'die Unterhaltung',
        diff: 'محادثة مسلية أو خفيفة، أو صيانة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache ein Gespräch.',
        right: 'Ich führe ein Gespräch.',
        why: 'الفعل الثابت مع Gespräch هو führen.',
      },
    ],
  },
  {
    id: 'einladung',
    lemma: 'Einladung',
    article: 'die',
    gender: 'f',
    plural: 'Einladungen',
    genitive: 'Einladung',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'دعوة',
    note: 'مؤنثة بلاحقة ‑ung. الفعل einladen، والمدعو der Eingeladene.',
    senses: [
      {
        ar: 'دعوة للمشاركة في حدث',
        de: 'Aufforderung, an etwas teilzunehmen',
      },
      {
        ar: 'بطاقة أو رسالة الدعوة',
        de: 'Karte oder Nachricht mit dieser Aufforderung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Einladung kam zu spät.',
        ar: 'وصلت الدعوة متأخرة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme die Einladung gern an.',
        ar: 'أقبل الدعوة بسرور.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In der Einladung ist die Anfahrt beschrieben.',
        ar: 'في الدعوة وصف لطريق الوصول.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Zahl der Einladungen wächst.',
        ar: 'عدد الدعوات يزداد.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Einladung annehmen', ar: 'يقبل دعوة' },
      { de: 'eine Einladung absagen', ar: 'يعتذر عن دعوة' },
      { de: 'eine Einladung verschicken', ar: 'يرسل دعوة' },
    ],
    derivations: [
      { de: 'einladen', ar: 'يدعو', kind: 'فعل' },
      { de: 'der Eingeladene', ar: 'المدعو', kind: 'اسم' },
      { de: 'die Einladungskarte', ar: 'بطاقة دعوة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Aufforderung',
        diff: 'مطالبة أو طلب إلزامي، لا دعوة اختيارية.',
      },
      {
        other: 'die Anmeldung',
        diff: 'تسجيل في خدمة أو دورة، لا دعوة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe eine Einladung bei Anna.',
        right: 'Ich habe eine Einladung von Anna.',
        why: 'مصدر الدعوة يُعبَّر عنه بـ von، لا bei.',
      },
    ],
  },
  {
    id: 'streit',
    lemma: 'Streit',
    article: 'der',
    gender: 'm',
    plural: 'Streite',
    pluralNote:
      'الجمع Streite نادر. عند تعداد النزاعات يُستعمل غالبًا Streitigkeiten أو Auseinandersetzungen.',
    genitive: 'Streits',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'count',
    ar: 'خلاف',
    note: 'الجمع القياسي نادر؛ الشائع في اليومي «Streit haben» أو «sich streiten».',
    senses: [
      {
        ar: 'خلاف أو مشادة كلامية',
        de: 'heftige Meinungsverschiedenheit',
      },
      {
        ar: 'نزاع قانوني أو سياسي',
        de: 'rechtlicher oder politischer Konflikt',
        register: 'formal',
        note: 'في «Streit um etwas».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Streit um das Grundstück landete vor Gericht.',
        ar: 'وصل النزاع على الأرض إلى المحكمة.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Sie wollen den Streit beenden.',
        ar: 'يريدان إنهاء الخلاف.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Nach dem Streit sprachen sie nicht mehr.',
        ar: 'بعد الخلاف لم يتحدثا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Ursache des Streits war ein Missverständnis.',
        ar: 'سبب الخلاف كان سوء فهم.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'einen Streit haben', ar: 'يتشاجران' },
      { de: 'den Streit beilegen', ar: 'يسوي الخلاف' },
      { de: 'in Streit geraten', ar: 'يدخل في خلاف' },
    ],
    derivations: [
      { de: 'streiten', ar: 'يتجادل', kind: 'فعل' },
      { de: 'streitig', ar: 'متنازع عليه', kind: 'صفة' },
      { de: 'der Streitpunkt', ar: 'نقطة الخلاف', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Diskussion',
        diff: 'مناقشة لموضوع، وقد تبقى هادئة.',
      },
      {
        other: 'der Konflikt',
        diff: 'نزاع أعمق وأطول، قد يكون سياسيًا أو مسلحًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache Streit.',
        right: 'Ich habe Streit. / Ich suche Streit.',
        why: 'الألمانية تستخدم «Streit haben» أو «sich streiten»، لا «Streit machen».',
      },
    ],
  },
  {
    id: 'hilfe',
    lemma: 'Hilfe',
    article: 'die',
    gender: 'f',
    plural: 'Hilfen',
    genitive: 'Hilfe',
    declension: 'strong',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'مساعدة',
    note: 'مؤنثة. الفعل helfen يأخذ Dativ: Ich helfe ihm.',
    senses: [
      {
        ar: 'مساعدة في موقف صعب',
        de: 'Unterstützung in einer schwierigen Lage',
      },
      {
        ar: 'إغاثة أو إنقاذ',
        de: 'Rettung, Beistand',
        note: 'في «Erste Hilfe».',
      },
      {
        ar: 'شخص أو شيء يساعد',
        de: 'helfende Person oder Sache',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Diese App ist eine große Hilfe im Alltag.',
        ar: 'هذا التطبيق عون كبير في الحياة اليومية.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Die Passantin leistete sofort Erste Hilfe.',
        ar: 'قدّمت عابرةُ سبيلٍ الإسعافات الأولية فورًا.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit deiner Hilfe schaffe ich das.',
        ar: 'بمساعدتك أستطيع إنجاز ذلك.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Art der Hilfe entscheidet über den Erfolg.',
        ar: 'نوع المساعدة يحدد النجاح.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'um Hilfe bitten', ar: 'يطلب المساعدة' },
      { de: 'Hilfe leisten', ar: 'يقدم مساعدة' },
      { de: 'Erste Hilfe', ar: 'الإسعافات الأولية' },
    ],
    derivations: [
      { de: 'helfen', ar: 'يساعد', kind: 'فعل' },
      { de: 'hilflos', ar: 'عاجز', kind: 'صفة' },
      { de: 'der Helfer', ar: 'المساعد', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Unterstützung',
        diff: 'دعم مستمر أو مادي، أوسع من مساعدة عابرة.',
      },
      {
        other: 'die Rettung',
        diff: 'إنقاذ من خطر مباشر.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gebe ihm eine Hilfe.',
        right: 'Ich helfe ihm. / Ich leiste ihm Hilfe.',
        why: 'الفعل helfen يتعدى بـ Dativ مباشرة، بلا أداة مساعدة.',
      },
    ],
  },
  {
    id: 'vertrauen',
    lemma: 'Vertrauen',
    article: 'das',
    gender: 'n',
    plural: null,
    pluralNote: 'لا جمع للكلمة في الاستخدام القياسي.',
    genitive: 'Vertrauens',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'mass',
    countNote: 'غير معدود: viel Vertrauen، kein Vertrauen. لا يُعدّ.',
    ar: 'ثقة',
    note: 'مصدر مستعمل اسمًا، محايد، بلا جمع: das Vertrauen، des Vertrauens.',
    special: 'اسم من مصدر الفعل vertrauen، ويُستعمل بلا جمع.',
    senses: [
      {
        ar: 'ثقة في شخص أو جهة',
        de: 'feste Überzeugung von der Zuverlässigkeit einer Person',
      },
      {
        ar: 'ثقة في مؤسسة أو جهة',
        de: 'Vertrauen in Institutionen oder Märkte',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Vertrauen wächst langsam.',
        ar: 'الثقة تنمو ببطء.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe das Vertrauen in die Regierung verloren.',
        ar: 'فقدت الثقة في الحكومة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit Vertrauen lässt sich viel erreichen.',
        ar: 'بالثقة يمكن تحقيق الكثير.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Grundlage des Vertrauens ist Offenheit.',
        ar: 'أساس الثقة الصراحة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Vertrauen aufbauen', ar: 'يبني الثقة' },
      { de: 'Vertrauen schenken', ar: 'يمنح ثقة' },
      { de: 'das Vertrauen verlieren', ar: 'يفقد الثقة' },
    ],
    derivations: [
      { de: 'vertrauen', ar: 'يثق', kind: 'فعل' },
      { de: 'vertrauenswürdig', ar: 'جدير بالثقة', kind: 'صفة' },
      { de: 'das Vertrauensverhältnis', ar: 'علاقة ثقة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Zutrauen',
        diff: 'ثقة في قدرة شخص على فعل شيء، أضيق.',
      },
      {
        other: 'die Zuversicht',
        diff: 'تفاؤل وثقة بالمستقبل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Vertrauen an ihn.',
        right: 'Ich habe Vertrauen zu ihm. / Ich habe Vertrauen in ihn.',
        why: 'الحرفان القياسيان هما zu وin، لا an.',
      },
    ],
  },
  {
    id: 'respekt',
    lemma: 'Respekt',
    article: 'der',
    gender: 'm',
    plural: null,
    pluralNote: 'لا جمع للكلمة.',
    genitive: 'Respekts',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'mass',
    countNote: 'غير معدود: viel Respekt، keinen Respekt.',
    ar: 'احترام',
    note: '«Respekt!» وحدها تعبير يومي يعني «أحسنت» أو «احترامي».',
    senses: [
      {
        ar: 'احترام وتقدير لشخص',
        de: 'Achtung vor einer Person oder Leistung',
      },
      {
        ar: 'إعجاب وتحية',
        de: 'Anerkennung, Bewunderung',
        register: 'colloquial',
        note: 'في التعجب «Respekt!».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Respekt muss man sich verdienen.',
        ar: 'الاحترام يجب أن يُستحق.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe großen Respekt vor ihrer Entscheidung.',
        ar: 'لدي احترام كبير لقرارها.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit Respekt behandelt man andere fair.',
        ar: 'بالاحترام يعامل المرء الآخرين بإنصاف.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Respekt der Kollegen war ihm wichtig.',
        ar: 'كان تقدير الزملاء مهمًا له.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Respekt haben vor', ar: 'يكن احترامًا لـ' },
      { de: 'Respekt zeigen', ar: 'يظهر احترامًا' },
      { de: 'sich Respekt verschaffen', ar: 'يفرض احترامه' },
    ],
    derivations: [
      { de: 'respektvoll', ar: 'محترم', kind: 'صفة' },
      { de: 'respektlos', ar: 'قليل الاحترام', kind: 'صفة' },
      { de: 'die Respektlosigkeit', ar: 'قلة الاحترام', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Achtung',
        diff: 'احترام وتقدير، بنبرة أرقى قليلًا.',
      },
      {
        other: 'die Ehrfurcht',
        diff: 'رهبة وإجلال، أقوى من الاحترام العادي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Respekt für ihn.',
        right: 'Ich habe Respekt vor ihm.',
        why: 'الحرف الثابت مع Respekt هو vor + Dativ.',
      },
    ],
  },
  {
    id: 'verabredung',
    lemma: 'Verabredung',
    article: 'die',
    gender: 'f',
    plural: 'Verabredungen',
    genitive: 'Verabredung',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'موعد لقاء',
    note: 'اجتماعية أكثر من Termin؛ في اليومي قد تعني لقاءً عاطفيًا.',
    senses: [
      {
        ar: 'موعد لقاء متفق عليه',
        de: 'vereinbartes Treffen',
      },
      {
        ar: 'اتفاق أو ترتيب مسبق',
        de: 'Absprache',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Unsere Verabredung gilt noch.',
        ar: 'موعدنا ما زال قائمًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir trafen eine Verabredung für den Notfall.',
        ar: 'اتفقنا على ترتيب للحالات الطارئة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Nach der Verabredung fahre ich nach Hause.',
        ar: 'بعد الموعد أعود إلى البيت.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Ort der Verabredung war geheim.',
        ar: 'مكان الموعد كان سريًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Verabredung treffen', ar: 'يعقد موعدًا' },
      { de: 'eine Verabredung einhalten', ar: 'يلتزم بموعد' },
      { de: 'eine Verabredung absagen', ar: 'يلغي موعدًا' },
    ],
    derivations: [
      { de: 'sich verabreden', ar: 'يتفق على لقاء', kind: 'فعل' },
      { de: 'verabredungsgemäß', ar: 'وفق الاتفاق', kind: 'صفة' },
      { de: 'die Verabredungszeit', ar: 'وقت الموعد', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Termin',
        diff: 'أشمل ويغلب على الرسمي والعمل؛ Verabredung اجتماعية أكثر.',
      },
      {
        other: 'das Date',
        diff: 'موعد عاطفي، اقتراض إنجليزي شائع في اليومي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Verabredung.',
        right: 'Ich treffe eine Verabredung.',
        why: 'الفعل الثابت مع Verabredung هو treffen.',
      },
    ],
  },
  {
    id: 'verhaeltnis',
    lemma: 'Verhältnis',
    article: 'das',
    gender: 'n',
    plural: 'Verhältnisse',
    genitive: 'Verhältnisses',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'count',
    ar: 'علاقة',
    note: 'قد تعني علاقة عاطفية سرية في «ein Verhältnis mit jemandem haben»؛ للعلاقة العادية استخدم Beziehung.',
    senses: [
      {
        ar: 'علاقة بين أشخاص أو أشياء',
        de: 'Beziehung zwischen Personen oder Dingen',
      },
      {
        ar: 'نسبة أو معدل',
        de: 'Proportion, Relation',
        note: 'في «im Verhältnis zu».',
      },
      {
        ar: 'ظروف وأحوال',
        de: 'Lebensumstände',
        register: 'formal',
        note: 'غالبًا في الجمع: die Verhältnisse.',
      },
      {
        ar: 'علاقة عاطفية، غالبًا سرية',
        de: 'Liebesverhältnis',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Verhältnisse in der Wohnung sind einfach.',
        ar: 'ظروف السكن بسيطة.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Er hatte ein heimliches Verhältnis mit seiner Kollegin.',
        ar: 'كانت له علاقة سرية بزميلته.',
        sense: 4,
      },
      {
        kasus: 'dat',
        de: 'Im Verhältnis zum Einkommen sind die Mieten hoch.',
        ar: 'قياسًا إلى الدخل، الإيجارات مرتفعة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Entwicklung des Verhältnisses ist positiv.',
        ar: 'تطور العلاقة إيجابي.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Verhältnis haben', ar: 'تربطه علاقة' },
      { de: 'im Verhältnis zu', ar: 'قياسًا إلى' },
      { de: 'die Verhältnisse ändern', ar: 'تتغير الظروف' },
    ],
    derivations: [
      { de: 'verhältnismäßig', ar: 'نسبيًا', kind: 'صفة' },
      { de: 'das Missverhältnis', ar: 'اختلال النسبة', kind: 'اسم' },
      { de: 'verhalten', ar: 'يتصرف', kind: 'فعل' },
    ],
    confusions: [
      {
        other: 'die Beziehung',
        diff: 'علاقة شخصية أو عاطفية، أدق وأكثر شيوعًا للعلاقات العادية.',
      },
      {
        other: 'die Relation',
        diff: 'علاقة رياضية أو منطقية، لغة متخصصة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe ein gutes Verhältnis mit ihm.',
        right: 'Ich habe ein gutes Verhältnis zu ihm.',
        why: 'الحرف القياسي هو zu؛ «ein Verhältnis mit jemandem» قد تُفهم علاقة سرية.',
      },
    ],
  },
  {
    id: 'gast',
    lemma: 'Gast',
    article: 'der',
    gender: 'm',
    plural: 'Gäste',
    genitive: 'Gastes',
    declension: 'strong',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'ضيف',
    note: 'Umlaut في الجمع: Gäste. وفي «zu Gast sein» تأتي بلا أداة.',
    senses: [
      {
        ar: 'ضيف في بيت أو مناسبة',
        de: 'Person, die zu Besuch ist',
      },
      {
        ar: 'زبون في مطعم أو فندق',
        de: 'Kunde in Gastronomie oder Hotel',
      },
      {
        ar: 'ضيف في برنامج أو لجنة',
        de: 'geladene Person in einer Sendung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Gast wartet an der Rezeption.',
        ar: 'الضيف ينتظر عند الاستقبال.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Wir begrüßen den Gast persönlich.',
        ar: 'نرحب بالضيف شخصيًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Gast in der Talkshow sprach sie über Musik.',
        ar: 'تحدثت مع الضيف في البرنامج الحواري عن الموسيقى.',
        sense: 3,
      },
      {
        kasus: 'gen',
        de: 'Die Wünsche des Gastes stehen im Vordergrund.',
        ar: 'رغبات الضيف في المقدمة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Gäste einladen', ar: 'يدعو ضيوفًا' },
      { de: 'zu Gast sein', ar: 'يكون ضيفًا' },
      { de: 'der Gast hat immer recht', ar: 'الضيف على حق دائمًا' },
    ],
    derivations: [
      { de: 'der Gastgeber', ar: 'المضيف', kind: 'اسم' },
      { de: 'die Gastfreundschaft', ar: 'كرم الضيافة', kind: 'اسم مركب' },
      { de: 'gastlich', ar: 'مضياف', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Besucher',
        diff: 'زائر لمكان أو معرض، ليس بالضرورة مدعوًا.',
      },
      {
        other: 'der Kunde',
        diff: 'عميل يدفع مقابل خدمة، أوسع من ضيف المطعم.',
      },
    ],
    mistakes: [
      {
        wrong: 'die Gast',
        right: 'der Gast',
        why: 'Gast مذكر، والجمع Gäste.',
      },
    ],
  },
  {
    id: 'menge',
    lemma: 'Menge',
    article: 'die',
    gender: 'f',
    plural: 'Mengen',
    genitive: 'Menge',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'كمية',
    note: 'واسعة: كمية، حشد، ووفرة. «eine Menge Leute» = كثير من الناس.',
    senses: [
      {
        ar: 'كمية محددة',
        de: 'bestimmte Quantität',
      },
      {
        ar: 'حشد أو جمهور',
        de: 'große Zahl von Menschen',
      },
      {
        ar: 'كثير من شيء',
        de: 'Vielzahl',
        register: 'colloquial',
        note: 'في «eine Menge Geld».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Eine Menge Leute wartete vor der Tür.',
        ar: 'كان جمع كبير من الناس ينتظر أمام الباب.',
        sense: 3,
      },
      {
        kasus: 'akk',
        de: 'Ich kaufe eine große Menge Reis.',
        ar: 'أشتري كمية كبيرة من الأرز.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Menge kommen wir nicht aus.',
        ar: 'هذه الكمية لا تكفينا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Größe der Menge ist schwer zu schätzen.',
        ar: 'يصعب تقدير حجم الحشد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Menge Geld', ar: 'مبلغ كبير من المال' },
      { de: 'die Menge der Besucher', ar: 'عدد الزوار' },
      { de: 'in Mengen', ar: 'بكميات' },
    ],
    derivations: [
      { de: 'mengenmäßig', ar: 'من حيث الكمية', kind: 'صفة' },
      { de: 'die Menschenmenge', ar: 'حشد بشري', kind: 'اسم مركب' },
      { de: 'das Mengenverhältnis', ar: 'نسبة الكميات', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Anzahl',
        diff: 'عدد معدود، لا كمية مادية.',
      },
      {
        other: 'die Masse',
        diff: 'كتلة أو جمهور كبير، بنبرة فيزيائية أو اجتماعية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das ist eine Menge von Arbeit.',
        right: 'Das ist eine Menge Arbeit.',
        why: 'بعد Menge يأتي الاسم مباشرة بلا von: eine Menge Arbeit، eine Menge Leute.',
      },
    ],
  },
  {
    id: 'mitglied',
    lemma: 'Mitglied',
    article: 'das',
    gender: 'n',
    plural: 'Mitglieder',
    genitive: 'Mitglieds',
    declension: 'strong',
    level: 'A2',
    domain: 'social',
    countability: 'count',
    ar: 'عضو',
    note: 'محايد رغم أنه يشير إلى شخص: das Mitglied.',
    senses: [
      {
        ar: 'عضو في جمعية أو فريق',
        de: 'Person, die zu einer Gruppe gehört',
      },
      {
        ar: 'دولة أو جهة عضو',
        de: 'Mitglied eines Bündnisses oder einer Organisation',
        register: 'formal',
        note: 'في المركب Mitgliedsland.',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Mitglied hat Stimmrecht.',
        ar: 'العضو له حق التصويت.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Verein nimmt das Mitglied auf.',
        ar: 'تقبل الجمعية العضو.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Dem Mitglied steht eine Entschädigung zu.',
        ar: 'للعضو الحق في تعويض.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Rechte des Mitglieds der Europäischen Union sind vertraglich geregelt.',
        ar: 'حقوق الدولة العضو في الاتحاد الأوروبي منظمة تعاقديًا.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'Mitglied werden', ar: 'يصبح عضوًا' },
      { de: 'ein Mitglied aufnehmen', ar: 'يقبل عضوًا' },
      { de: 'aus dem Verein austreten', ar: 'يترك الجمعية' },
    ],
    derivations: [
      { de: 'die Mitgliedschaft', ar: 'العضوية', kind: 'اسم' },
      { de: 'das Mitgliedsland', ar: 'دولة عضو', kind: 'اسم مركب' },
      { de: 'mitgliederstark', ar: 'كثير الأعضاء', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'der Teilnehmer',
        diff: 'مشارك في حدث أو دورة، لا عضو دائم.',
      },
      {
        other: 'der Angehörige',
        diff: 'قريب أو منتسب إلى شخص، لا عضو جمعية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin ein Mitglied.',
        right: 'Ich bin Mitglied.',
        why: 'مع العضوية والمهن لا نستخدم أداة نكرة.',
      },
    ],
  },
  {
    id: 'mensch',
    lemma: 'Mensch',
    article: 'der',
    gender: 'm',
    plural: 'Menschen',
    genitive: 'Menschen',
    accusativeSingular: 'Menschen',
    dativeSingular: 'Menschen',
    declension: 'weak',
    declensionNote:
      'اسم ضعيف: den/dem/des Menschen، والجمع Menschen. «Mensch!» وحدها تعبير دهشة.',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'إنسان',
    note: 'اسم ضعيف؛ لا تبقى Mensch إلا في المرفوع المفرد. والجمع Menschen.',
    senses: [
      {
        ar: 'إنسان ككائن بشري',
        de: 'menschliches Lebewesen',
      },
      {
        ar: 'شخص أو فرد',
        de: 'Person, jemand',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Mensch braucht Gemeinschaft.',
        ar: 'الإنسان يحتاج إلى جماعة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich kenne den Menschen nicht.',
        ar: 'لا أعرف هذا الشخص.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Dem Menschen sind Fehler eigen.',
        ar: 'الخطأ من طبيعة الإنسان.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Würde des Menschen ist unantastbar.',
        ar: 'كرامة الإنسان لا تُمس.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Mensch sein', ar: 'يكون إنسانًا' },
      { de: 'kein Mensch', ar: 'لا أحد (يومي)' },
      { de: 'der Mensch von heute', ar: 'إنسان اليوم' },
    ],
    derivations: [
      { de: 'menschlich', ar: 'إنساني', kind: 'صفة' },
      { de: 'die Menschheit', ar: 'البشرية', kind: 'اسم' },
      { de: 'die Menschlichkeit', ar: 'الإنسانية', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Person',
        diff: 'شخص، بنبرة رسمية أو قانونية.',
      },
      {
        other: 'der Mann',
        diff: 'رجل، لا الإنسان عمومًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kenne der Mensch.',
        right: 'Ich kenne den Menschen.',
        why: 'الاسم الضعيف يأخذ ‑en في النصب.',
      },
    ],
  },
  {
    id: 'eltern',
    lemma: 'Eltern',
    article: 'die',
    gender: 'f',
    plural: 'Eltern',
    pluralOnly: true,
    pluralNote: 'جمع فقط، بلا مفرد قياسي. يُشار لأحدهما بـ das Elternteil.',
    genitive: '',
    declension: 'strong',
    declensionNote:
      'جمع فقط: die Eltern، den Eltern، der Eltern. لا يوجد مفرد قياسي؛ المفرد الوصفي هو das Elternteil.',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    countNote:
      'جمع فقط: الوالدان معًا. لا يُعدّان بالمفرد، وللأب أو الأم مفرد وصفي هو das Elternteil.',
    ar: 'الوالدان',
    note: 'جمع فقط (Pluraletantum)، ويعامل معاملة الجمع دائمًا.',
    special: 'اسم بلا مفرد: الوالدان معًا. للمفرد: das Elternteil.',
    senses: [
      {
        ar: 'الأب والأم معًا',
        de: 'Mutter und Vater zusammen',
      },
      {
        ar: 'الآباء والأمهات في سياق تربوي',
        de: 'Erziehungsberechtigte allgemein',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Meine Eltern wohnen in Köln.',
        ar: 'والداي يسكنان في كولونيا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich besuche meine Eltern am Wochenende.',
        ar: 'أزور والديّ في نهاية الأسبوع.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit meinen Eltern spreche ich jeden Sonntag.',
        ar: 'أتحدث مع والديّ كل أحد.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Erlaubnis der Eltern liegt vor.',
        ar: 'إذن الوالدين موجود.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'die Eltern besuchen', ar: 'يزور الوالدين' },
      { de: 'Eltern sein', ar: 'يكون والدًا أو والدة' },
      { de: 'alleinerziehende Eltern', ar: 'والد يقوم بالتربية وحده' },
    ],
    derivations: [
      { de: 'das Elternteil', ar: 'أحد الوالدين', kind: 'اسم' },
      { de: 'elterlich', ar: 'والدي', kind: 'صفة' },
      { de: 'die Elternschaft', ar: 'الأبوة والأمومة', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Verwandten',
        diff: 'الأقارب عمومًا، لا الوالدان فقط.',
      },
      {
        other: 'die Großeltern',
        diff: 'الجدّان، وهم أيضًا جمع فقط.',
      },
    ],
    mistakes: [
      {
        wrong: 'Mein Eltern',
        right: 'Meine Eltern',
        why: 'Eltern جمع فقط، ويأخذ meine لا mein.',
      },
    ],
  },
  {
    id: 'leute',
    lemma: 'Leute',
    article: 'die',
    gender: 'f',
    plural: 'Leute',
    pluralOnly: true,
    pluralNote: 'جمع فقط. للمفرد: der Mensch أو die Person.',
    genitive: '',
    declension: 'strong',
    declensionNote:
      'جمع فقط: die Leute، den Leuten، der Leute. لا مفرد للكلمة.',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    countNote:
      'جمع فقط: عدة أشخاص. لا مفرد للكلمة؛ للمفرد Mensch أو Person.',
    ar: 'ناس',
    note: 'جمع فقط وغير رسمية نسبيًا؛ «Menschen» أكثر حيادًا في الكتابة.',
    special: 'اسم بلا مفرد: الناس كجماعة. المفرد Mensch أو Person.',
    senses: [
      {
        ar: 'ناس، عدة أشخاص',
        de: 'mehrere Menschen',
      },
      {
        ar: 'فريق أو مجموعة عمل',
        de: 'Beschäftigte, Gruppe',
        register: 'colloquial',
        note: 'في «die Leute im Büro».',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Leute auf der Straße sind freundlich.',
        ar: 'الناس في الشارع ودودون.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich kenne die Leute aus dem Kurs.',
        ar: 'أعرف هؤلاء من الدورة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit den Leuten im Büro verstehe ich mich gut.',
        ar: 'أتفاهم جيدًا مع فريق المكتب.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Meinung der Leute ändert sich.',
        ar: 'رأي الناس يتغير.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'junge Leute', ar: 'شباب' },
      { de: 'die Leute im Dorf', ar: 'أهل القرية' },
      { de: 'unter die Leute gehen', ar: 'يختلط بالناس' },
    ],
    derivations: [
      { de: 'leutselig', ar: 'ودود ومنفتح', kind: 'صفة' },
      { de: 'die Landleute', ar: 'أهل الريف', kind: 'اسم مركب' },
      { de: 'die Mitmenschen', ar: 'الآخرون من حولنا', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Menschen',
        diff: 'البشر كأفراد، أكثر حيادًا ورسمية.',
      },
      {
        other: 'die Personen',
        diff: 'أشخاص محددون، لغة رسمية أو قانونية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich sehe ein Leute.',
        right: 'Ich sehe Leute.',
        why: 'Leute جمع فقط، ولا يأخذ أداة نكرة مفردة.',
      },
    ],
  },
  {
    id: 'missverstaendnis',
    lemma: 'Missverständnis',
    article: 'das',
    gender: 'n',
    plural: 'Missverständnisse',
    genitive: 'Missverständnisses',
    declension: 'strong',
    level: 'B1',
    domain: 'social',
    countability: 'count',
    ar: 'سوء فهم',
    note: 'محايد، والجمع Missverständnisse. تنتهي صيغة المضاف إليه des Missverständnisses بـ -nisses.',
    senses: [
      {
        ar: 'فهم خاطئ لكلام أو موقف',
        de: 'falsche Deutung einer Äußerung',
      },
      {
        ar: 'خلاف ناتج عن سوء فهم',
        de: 'daraus entstandener Konflikt',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Missverständnis ist schnell geklärt.',
        ar: 'سوء الفهم يُحل سريعًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich möchte das Missverständnis ausräumen.',
        ar: 'أريد إزالة سوء الفهم.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Nach dem Missverständnis kam es zu Streit.',
        ar: 'بعد سوء الفهم نشأ خلاف.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Folge des Missverständnisses war groß.',
        ar: 'كانت نتيجة سوء الفهم كبيرة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Missverständnis aufklären', ar: 'يوضح سوء فهم' },
      { de: 'auf einem Missverständnis beruhen', ar: 'يقوم على سوء فهم' },
      { de: 'ein Missverständnis vermeiden', ar: 'يتجنب سوء فهم' },
    ],
    derivations: [
      { de: 'missverstehen', ar: 'يسيء الفهم', kind: 'فعل' },
      { de: 'verständlich', ar: 'مفهوم', kind: 'صفة' },
      { de: 'das Einverständnis', ar: 'موافقة أو تفاهم', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'der Irrtum',
        diff: 'خطأ أو اعتقاد خاطئ، لا سوء فهم لكلام.',
      },
      {
        other: 'der Konflikt',
        diff: 'نزاع قائم، قد يكون أوسع من سوء فهم واحد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wegen einem Missverständnis kamen wir zu spät.',
        right: 'Wegen eines Missverständnisses kamen wir zu spät.',
        why: 'wegen يأخذ Genitiv: wegen eines Missverständnisses، والمضاف إليه ينتهي بـ -nisses.',
      },
    ],
  },
]
