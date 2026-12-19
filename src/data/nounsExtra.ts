import type { Noun } from '../lib/nounTypes'

/**
 * A second shelf of nouns chosen by need, not by count: the doctor and the
 * pharmacy, the ticket, ending a contract, working from home, the sick note,
 * an opinion, a feeling, an apology, a film, music and a public holiday.
 * Each one carries what the four case examples cannot show on their own:
 * the collocation that makes it sound German, and the mistake learners make.
 */
export const EXTRA_NOUNS: Noun[] = [
  {
    id: 'arzt',
    lemma: 'Arzt',
    article: 'der',
    gender: 'm',
    plural: 'Ärzte',
    genitive: 'Arztes',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'طبيب',
    note: 'الجمع Ärzte مع Umlaut. في الكلام اليومي يُنادى الطبيب غالبًا بـ«Herr Doktor»، لكن «Doktor» لقب أكاديمي أيضًا.',
    senses: [
      {
        ar: 'طبيب يعالج المرضى',
        de: 'Person mit ärztlicher Zulassung, die Krankheiten behandelt',
      },
      {
        ar: 'الطبيب كجهة تُراجع في النظام الصحي',
        de: 'ärztliche Stelle, an die man sich wendet',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Arzt hat heute viele Termine.',
        ar: 'لدى الطبيب مواعيد كثيرة اليوم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich rufe den Arzt später zurück.',
        ar: 'سأعاود الاتصال بالطبيب لاحقًا.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Ich war gestern beim Arzt.',
        ar: 'كنت عند الطبيب أمس.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Das Zimmer des Arztes ist besetzt.',
        ar: 'غرفة الطبيب مشغولة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'zum Arzt gehen', ar: 'يذهب إلى الطبيب' },
      { de: 'einen Arzt aufsuchen', ar: 'يقصد طبيبًا، بصيغة رسمية' },
      { de: 'sich beim Arzt anmelden', ar: 'يُسجّل عند الطبيب' },
    ],
    derivations: [
      { de: 'die Ärztin', ar: 'طبيبة', kind: 'اسم' },
      { de: 'ärztlich', ar: 'طبي، متعلق بالطبيب', kind: 'صفة' },
      { de: 'die Arztpraxis', ar: 'عيادة الطبيب', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Doktor',
        diff: 'لقب أكاديمي، ويُستعمل للطبيب شفويًا؛ في الوثائق الرسمية يكون Arzt أدق.',
      },
      {
        other: 'die Praxis',
        diff: 'المكان والعيادة، لا الشخص الذي يعالج.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe zu der Arzt.',
        right: 'Ich gehe zum Arzt.',
        why: 'zu يحتاج Dativ، وArzt مذكر: zu + dem = zum.',
      },
    ],
  },
  {
    id: 'apotheke',
    lemma: 'Apotheke',
    article: 'die',
    gender: 'f',
    plural: 'Apotheken',
    genitive: 'Apotheke',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'صيدلية',
    note: 'الأدوية التي تُصرف بوصفة تُؤخذ من Apotheke، لا من Drogerie. كلمة Rezept هنا وصفة طبية.',
    senses: [
      {
        ar: 'متجر يُصرف فيه الدواء',
        de: 'Geschäft, in dem Arzneimittel verkauft werden',
      },
      {
        ar: 'صيدلية داخل مستشفى أو مؤسسة',
        de: 'Apotheke einer Klinik oder Einrichtung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Apotheke schließt um achtzehn Uhr.',
        ar: 'تُغلق الصيدلية في السادسة مساءً.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich suche eine Apotheke mit Notdienst.',
        ar: 'أبحث عن صيدلية لديها خدمة طوارئ.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Das Rezept liegt in der Apotheke.',
        ar: 'الوصفة موجودة في الصيدلية.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Mitarbeiter der Apotheke im Krankenhaus arbeiten rund um die Uhr.',
        ar: 'يعمل موظفو صيدلية المستشفى على مدار الساعة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'in die Apotheke gehen', ar: 'يذهب إلى الصيدلية' },
      { de: 'ein Rezept in der Apotheke einlösen', ar: 'يصرف وصفة من الصيدلية' },
      { de: 'eine Apotheke mit Notdienst', ar: 'صيدلية بخدمة طوارئ' },
    ],
    derivations: [
      { de: 'der Apotheker', ar: 'صيدلي', kind: 'اسم' },
      { de: 'die Apothekerin', ar: 'صيدلانية', kind: 'اسم' },
      { de: 'apothekenpflichtig', ar: 'يُباع في الصيدلية فقط', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Drogerie',
        diff: 'متجر مستحضرات العناية والتنظيف، ولا يصرف الأدوية بوصفة.',
      },
      {
        other: 'die Praxis',
        diff: 'عيادة الطبيب حيث يُكتب التشخيص والوصفة، لا مكان صرفها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe in der Apotheke.',
        right: 'Ich gehe in die Apotheke.',
        why: 'الفعل gehen يدل على حركة، فيأخذ in + Akkusativ.',
      },
    ],
  },
  {
    id: 'fahrkarte',
    lemma: 'Fahrkarte',
    article: 'die',
    gender: 'f',
    plural: 'Fahrkarten',
    genitive: 'Fahrkarte',
    declension: 'strong',
    level: 'A1',
    domain: 'everyday',
    countability: 'count',
    ar: 'تذكرة مواصلات',
    note: 'في المدن الكبرى قد تكون التذكرة تطبيقًا أو بطاقة، لكن السؤال يبقى بـ«Fahrkarte» أو «Ticket».',
    senses: [
      {
        ar: 'تذكرة سفر في وسائل النقل',
        de: 'Berechtigung zur Nutzung eines Verkehrsmittels',
      },
      {
        ar: 'تذكرة قطار لمسافة أو يوم محدد',
        de: 'Fahrkarte für eine bestimmte Strecke oder einen Zeitraum',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Fahrkarte gilt nur für diese Strecke.',
        ar: 'التذكرة صالحة لهذا الخط فقط.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich habe die Fahrkarte am Automaten gekauft.',
        ar: 'اشتريت التذكرة من الآلة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Fahrkarte darfst du den ganzen Tag fahren.',
        ar: 'بالتذكرة يمكنك التنقل طوال اليوم.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Preis der Fahrkarte ist gestiegen.',
        ar: 'ارتفع سعر التذكرة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Fahrkarte kaufen', ar: 'يشتري تذكرة' },
      { de: 'eine Fahrkarte entwerten', ar: 'يختم التذكرة قبل الرحلة' },
      { de: 'eine Fahrkarte kontrollieren lassen', ar: 'يُظهر التذكرة للمراقب' },
    ],
    derivations: [
      { de: 'der Fahrkartenautomat', ar: 'آلة التذاكر', kind: 'اسم مركب' },
      { de: 'der Fahrkartenschalter', ar: 'شباك التذاكر', kind: 'اسم مركب' },
      { de: 'die Fahrkartenkontrolle', ar: 'مراقبة التذاكر', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Ticket',
        diff: 'أوسع، ويشمل تذاكر الفعاليات والطيران؛ Fahrkarte أوضح في النقل المحلي.',
      },
      {
        other: 'der Fahrschein',
        diff: 'مرادف، شائع في بعض المناطق، وأقل استعمالًا في الكلام اليومي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich kaufe ein Fahrkarte.',
        right: 'Ich kaufe eine Fahrkarte.',
        why: 'Fahrkarte مؤنثة: die/eine، لا ein.',
      },
    ],
  },
  {
    id: 'kuendigung',
    lemma: 'Kündigung',
    article: 'die',
    gender: 'f',
    plural: 'Kündigungen',
    genitive: 'Kündigung',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'إنهاء عقد',
    note: 'الكلمة تعني الإنهاء نفسه والوثيقة المكتوبة معًا. في العمل تكون غالبًا من الموظف، وفي الإيجار من المستأجر أو المالك.',
    senses: [
      {
        ar: 'إنهاء عقد من طرف واحد',
        de: 'einseitige Beendigung eines Vertrags',
      },
      {
        ar: 'الوثيقة المكتوبة التي تُبلّغ بالإنهاء',
        de: 'schriftliche Erklärung der Vertragsbeendigung',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Kündigung muss schriftlich erfolgen.',
        ar: 'يجب أن يكون إنهاء العقد كتابيًا.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich habe die Kündigung per Einschreiben geschickt.',
        ar: 'أرسلت وثيقة الإنهاء بخطاب مسجّل.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Nach der Kündigung habe ich noch drei Monate Zeit.',
        ar: 'بعد الإنهاء يتبقى لي ثلاثة أشهر.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Frist der Kündigung beträgt drei Monate.',
        ar: 'مدة الإشعار في الإنهاء ثلاثة أشهر.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'die Kündigung einreichen', ar: 'يقدّم وثيقة الإنهاء' },
      { de: 'fristgerecht kündigen', ar: 'ينهي العقد ضمن المهلة' },
      { de: 'eine Kündigung widerrufen', ar: 'يتراجع عن الإنهاء' },
    ],
    derivations: [
      { de: 'kündigen', ar: 'ينهي عقدًا', kind: 'فعل' },
      { de: 'das Kündigungsschreiben', ar: 'خطاب الإنهاء', kind: 'اسم مركب' },
      { de: 'die Kündigungsfrist', ar: 'مهلة الإشعار', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Aufhebungsvertrag',
        diff: 'إنهاء بالاتفاق بين الطرفين، لا إرادة طرف واحد.',
      },
      {
        other: 'die Abmahnung',
        diff: 'إنذار رسمي بسبب مخالفة، وليس إنهاءً للعقد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Kündigung.',
        right: 'Ich reiche die Kündigung ein.',
        why: 'في هذا السياق تُقدَّم الوثيقة؛ «eine Kündigung machen» ليست طبيعية.',
      },
    ],
  },
  {
    id: 'krankmeldung',
    lemma: 'Krankmeldung',
    article: 'die',
    gender: 'f',
    plural: 'Krankmeldungen',
    genitive: 'Krankmeldung',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'count',
    ar: 'تبليغ المرض',
    note: 'التبليغ نفسه يسمى Krankmeldung، أما الشهادة الطبية فـKrankschreibung أو AU. أبلغ صاحب العمل في اليوم الأول.',
    senses: [
      {
        ar: 'إبلاغ جهة العمل بالمرض وعدم الحضور',
        de: 'Mitteilung an den Arbeitgeber, dass man krank ist',
      },
      {
        ar: 'شهادة المرض المقدمة إلى جهة العمل',
        de: 'ärztliche Bescheinigung für den Arbeitgeber',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Krankmeldung muss am ersten Tag erfolgen.',
        ar: 'يجب أن يكون تبليغ المرض في اليوم الأول.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich schicke die Krankmeldung heute per E-Mail.',
        ar: 'سأرسل تبليغ المرض اليوم بالبريد الإلكتروني.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit der Krankmeldung reicht man oft auch die AU ein.',
        ar: 'غالبًا ما تُرفق شهادة عدم القدرة على العمل (AU) بتبليغ المرض.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Wegen der Krankmeldung fällt das Meeting aus.',
        ar: 'بسبب تبليغ المرض يُلغى الاجتماع.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'sich krankmelden', ar: 'يبلّغ بأنه مريض' },
      { de: 'die Krankmeldung einreichen', ar: 'يقدّم تبليغ المرض' },
      { de: 'eine Krankmeldung für drei Tage', ar: 'تبليغ مرض لثلاثة أيام' },
    ],
    derivations: [
      { de: 'krankmelden', ar: 'يبلّغ بالمرض', kind: 'فعل' },
      { de: 'die Krankschreibung', ar: 'شهادة مرض من الطبيب', kind: 'اسم' },
      { de: 'die Arbeitsunfähigkeit', ar: 'عدم القدرة على العمل', kind: 'اسم' },
    ],
    confusions: [
      {
        other: 'die Krankschreibung',
        diff: 'الشهادة التي يكتبها الطبيب؛ Krankmeldung تشمل التبليغ نفسه.',
      },
      {
        other: 'der Urlaub',
        diff: 'عطلة مخططة، لا غياب بسبب المرض.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich melde mich krank für morgen.',
        right: 'Ich melde mich für morgen krank.',
        why: 'krankmelden فعل انفصالي: الضمير ثم الظرف ثم krank.',
      },
    ],
  },
  {
    id: 'homeoffice',
    lemma: 'Homeoffice',
    article: 'das',
    gender: 'n',
    plural: null,
    genitive: 'Homeoffice',
    declension: 'strong',
    level: 'A2',
    domain: 'work',
    countability: 'mass',
    ar: 'العمل من المنزل',
    note: 'يُستعمل غالبًا مع in + Dativ: «im Homeoffice». الجمع نادر، والبديل الرسمي «mobiles Arbeiten».',
    senses: [
      {
        ar: 'العمل من المنزل بالحاسوب والاتصال',
        de: 'Arbeiten von zu Hause aus mit digitaler Verbindung',
      },
      {
        ar: 'المكان المنزلي المهيأ للعمل',
        de: 'Arbeitsplatz in der eigenen Wohnung',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Homeoffice ist bei uns zweimal pro Woche erlaubt.',
        ar: 'العمل من المنزل مسموح عندنا مرتين أسبوعيًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich richte mir das Homeoffice im Arbeitszimmer ein.',
        ar: 'أُجهّز مكان العمل من المنزل في غرفة المكتب.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Im Homeoffice fehlt mir der direkte Austausch.',
        ar: 'أفتقد التواصل المباشر في العمل من المنزل.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Regeln des Homeoffice stehen im Vertrag.',
        ar: 'قواعد العمل من المنزل مذكورة في العقد.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'im Homeoffice arbeiten', ar: 'يعمل من المنزل' },
      { de: 'Homeoffice vereinbaren', ar: 'يتفق على العمل من المنزل' },
      { de: 'mobiles Arbeiten', ar: 'العمل المتنقل، المصطلح الرسمي' },
    ],
    derivations: [
      { de: 'die Homeoffice-Regelung', ar: 'تنظيم العمل من المنزل', kind: 'اسم مركب' },
      { de: 'der Homeoffice-Tag', ar: 'يوم العمل من المنزل', kind: 'اسم مركب' },
      { de: 'die Homeoffice-Ausrüstung', ar: 'تجهيزات العمل من المنزل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Telearbeit',
        diff: 'مصطلح قانوني أوسع، قد يشمل العمل من مكان بعيد لا المنزل فقط.',
      },
      {
        other: 'der Arbeitsplatz',
        diff: 'مكان العمل نفسه، في المكتب أو المنزل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich arbeite in Homeoffice.',
        right: 'Ich arbeite im Homeoffice.',
        why: 'التعبير الثابت يستعمل in + dem = im، لا in + Dativ بلا أداة.',
      },
    ],
  },
  {
    id: 'meinung',
    lemma: 'Meinung',
    article: 'die',
    gender: 'f',
    plural: 'Meinungen',
    genitive: 'Meinung',
    declension: 'strong',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'رأي',
    note: 'التعبير الثابت «meiner Meinung nach» يأتي في بداية الجملة، ويعني «في رأيي».',
    senses: [
      {
        ar: 'رأي شخصي في أمر',
        de: 'persönliche Auffassung zu einer Frage',
      },
      {
        ar: 'مجموع الآراء في مجتمع أو مجموعة',
        de: 'Gesamtheit der Auffassungen in einer Gruppe',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Meine Meinung hat sich nicht geändert.',
        ar: 'رأيي لم يتغيّر.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich respektiere deine Meinung.',
        ar: 'أحترم رأيك.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Meiner Meinung nach ist das zu früh.',
        ar: 'في رأيي هذا مبكر جدًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Mehrheit der Meinungen war dagegen.',
        ar: 'كانت أغلبية الآراء معارضة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'seine Meinung ändern', ar: 'يغيّر رأيه' },
      { de: 'eine Meinung vertreten', ar: 'يتبنّى رأيًا ويدافع عنه' },
      { de: 'der Meinung sein, dass …', ar: 'يرى أنّ …' },
    ],
    derivations: [
      { de: 'meinen', ar: 'يرى، يقصد', kind: 'فعل' },
      { de: 'die Meinungsfreiheit', ar: 'حرية الرأي', kind: 'اسم مركب' },
      { de: 'die Meinungsverschiedenheit', ar: 'اختلاف في الرأي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Ansicht',
        diff: 'رأي مدروس أو موقف أهدأ؛ Meinung أوسع وأكثر مباشرة.',
      },
      {
        other: 'das Urteil',
        diff: 'حكم أو تقييم نهائي، وقد يكون قضائيًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin die Meinung, dass das falsch ist.',
        right: 'Ich bin der Meinung, dass das falsch ist.',
        why: 'التعبير الثابت der Meinung sein يأخذ Genitiv مع sein.',
      },
    ],
  },
  {
    id: 'gefuehl',
    lemma: 'Gefühl',
    article: 'das',
    gender: 'n',
    plural: 'Gefühle',
    genitive: 'Gefühls',
    declension: 'strong',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'شعور',
    note: '«ein Gefühl» قد يعني حدسًا لا عاطفة: «Ich habe das Gefühl, dass …» أي «أشعر أنّ…».',
    senses: [
      {
        ar: 'إحساس داخلي عاطفي أو جسدي',
        de: 'innere Wahrnehmung, emotional oder körperlich',
      },
      {
        ar: 'حدس أو انطباع غير مؤكد',
        de: 'unbestimmte Ahnung oder Eindruck',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Gefühl von Sicherheit fehlt mir hier.',
        ar: 'أفتقد هنا شعور الأمان.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich habe ein ungutes Gefühl bei der Sache.',
        ar: 'لديّ شعور سيئ تجاه هذا الأمر.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dem Gefühl bin ich nicht allein.',
        ar: 'لست وحدي في هذا الشعور.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Sprache des Gefühls ist oft indirekt.',
        ar: 'لغة الشعور غالبًا غير مباشرة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein Gefühl haben', ar: 'يكون لديه شعور' },
      { de: 'Gefühle zeigen', ar: 'يُظهر مشاعره' },
      { de: 'ein ungutes Gefühl', ar: 'شعور بعدم الارتياح' },
    ],
    derivations: [
      { de: 'fühlen', ar: 'يشعر', kind: 'فعل' },
      { de: 'gefühlvoll', ar: 'مليء بالشعور', kind: 'صفة' },
      { de: 'das Bauchgefühl', ar: 'حدس داخلي', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Empfindung',
        diff: 'إحساس جسدي أو دقيق، وأكثر رسمية من Gefühl.',
      },
      {
        other: 'die Stimmung',
        diff: 'مزاج عام أو جوّ نفسي، لا شعور فردي محدد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe Angstgefühl.',
        right: 'Ich habe ein Angstgefühl.',
        why: 'الاسم المركب يبقى اسمًا معدودًا هنا ويحتاج أداة.',
      },
    ],
  },
  {
    id: 'entschuldigung',
    lemma: 'Entschuldigung',
    article: 'die',
    gender: 'f',
    plural: 'Entschuldigungen',
    genitive: 'Entschuldigung',
    declension: 'strong',
    level: 'A1',
    domain: 'social',
    countability: 'count',
    ar: 'اعتذار',
    note: '«Entschuldigung!» وحدها كلمة استئذان أو لفت انتباه، وليست اعترافًا كاملًا بالخطأ.',
    senses: [
      {
        ar: 'اعتذار عن خطأ',
        de: 'Bitte um Verzeihung für einen Fehler',
      },
      {
        ar: 'عذر أو تبرير الغياب',
        de: 'Begründung für ein Fernbleiben',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Deine Entschuldigung kam zu spät.',
        ar: 'اعتذارك جاء متأخرًا.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Ich nehme deine Entschuldigung an.',
        ar: 'أقبل اعتذارك.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit einer Entschuldigung ist es nicht getan.',
        ar: 'الاعتذار وحده لا يكفي.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Wegen der Entschuldigung für die Prüfung fehlt sie nur einen Tag.',
        ar: 'بسبب عذر الاختبار تغيب يومًا واحدًا فقط.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Entschuldigung annehmen', ar: 'يقبل اعتذارًا' },
      { de: 'sich entschuldigen', ar: 'يعتذر' },
      { de: 'um Entschuldigung bitten', ar: 'يلتمس العذر' },
    ],
    derivations: [
      { de: 'sich entschuldigen', ar: 'يعتذر', kind: 'فعل' },
      { de: 'entschuldbar', ar: 'قابل للعذر', kind: 'صفة' },
      { de: 'das Entschuldigungsschreiben', ar: 'خطاب اعتذار', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Ausrede',
        diff: 'عذر واهٍ يُتذرع به للتهرب؛ Entschuldigung اعتراف واحترام.',
      },
      {
        other: 'das Bedauern',
        diff: 'أسف رسمي أو تعبير مؤسسي، لا اعتذار شخصي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich mache eine Entschuldigung.',
        right: 'Ich entschuldige mich.',
        why: 'الفعل الطبيعي هو sich entschuldigen؛ «eine Entschuldigung machen» غير طبيعية.',
      },
    ],
  },
  {
    id: 'film',
    lemma: 'Film',
    article: 'der',
    gender: 'm',
    plural: 'Filme',
    genitive: 'Films',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'فيلم',
    note: '«Film» يشمل السينما والتلفزيون، لكن «ins Kino gehen» يعني الذهاب إلى السينما نفسها.',
    senses: [
      {
        ar: 'فيلم سينمائي أو تلفزيوني',
        de: 'bewegte Bildfolge als Kunstwerk oder Unterhaltung',
      },
      {
        ar: 'طبقة رقيقة على سطح',
        de: 'dünne Schicht auf einer Oberfläche',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Film läuft seit gestern im Kino.',
        ar: 'يُعرض الفيلم في السينما منذ أمس.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir sehen uns den Film am Freitag an.',
        ar: 'سنشاهد الفيلم يوم الجمعة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'In dem Film geht es um eine Familie.',
        ar: 'يتناول الفيلم عائلة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Dicke des Films wird im Labor gemessen.',
        ar: 'تُقاس سماكة الغشاء في المختبر.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'einen Film drehen', ar: 'يصوّر فيلمًا' },
      { de: 'ins Kino gehen', ar: 'يذهب إلى السينما' },
      { de: 'ein Film über …', ar: 'فيلم عن …' },
    ],
    derivations: [
      { de: 'filmen', ar: 'يصور', kind: 'فعل' },
      { de: 'der Filmemacher', ar: 'صانع أفلام', kind: 'اسم مركب' },
      { de: 'filmisch', ar: 'سينمائي', kind: 'صفة' },
    ],
    confusions: [
      {
        other: 'die Serie',
        diff: 'مسلسل من حلقات متتابعة، لا عمل واحد مكتمل.',
      },
      {
        other: 'die Dokumentation',
        diff: 'فيلم وثائقي عن الواقع، لا حكاية خيالية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe den Film gesehen im Kino.',
        right: 'Ich habe den Film im Kino gesehen.',
        why: 'الظرف im Kino يسبق Partizip في التركيب الألماني الطبيعي.',
      },
    ],
  },
  {
    id: 'musik',
    lemma: 'Musik',
    article: 'die',
    gender: 'f',
    plural: null,
    genitive: 'Musik',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'mass',
    ar: 'موسيقى',
    note: 'اسم غير معدود: «Musik hören» بلا أداة. الأغنية الواحدة «das Lied».',
    senses: [
      {
        ar: 'فن الأصوات والإيقاع',
        de: 'Kunst aus Klang, Rhythmus und Melodie',
      },
      {
        ar: 'مقطوعة أو تسجيل موسيقي',
        de: 'konkretes Musikstück oder Aufnahme',
        register: 'colloquial',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Musik im Hintergrund war zu laut.',
        ar: 'كانت الموسيقى في الخلفية عالية جدًا.',
        sense: 2,
      },
      {
        kasus: 'akk',
        de: 'Ich höre Musik beim Kochen.',
        ar: 'أستمع إلى الموسيقى أثناء الطبخ.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Mit Musik lerne ich besser.',
        ar: 'أتعلم بشكل أفضل مع الموسيقى.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Wirkung der Musik auf die Stimmung ist bekannt.',
        ar: 'تأثير الموسيقى في المزاج معروف.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'Musik hören', ar: 'يستمع إلى الموسيقى' },
      { de: 'Musik machen', ar: 'يعزف أو يمارس الموسيقى' },
      { de: 'live Musik spielen', ar: 'يعزف موسيقى مباشرة' },
    ],
    derivations: [
      { de: 'musikalisch', ar: 'موسيقي', kind: 'صفة' },
      { de: 'der Musiker', ar: 'موسيقي', kind: 'اسم' },
      { de: 'die Musikschule', ar: 'مدرسة موسيقى', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Lied',
        diff: 'أغنية بكلمات؛ Musik تشمل العزف والتأليف.',
      },
      {
        other: 'der Klang',
        diff: 'الرنين أو طابع الصوت، لا الفن نفسه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich höre zu Musik.',
        right: 'Ich höre Musik.',
        why: 'hören يأخذ مفعولًا منصوبًا مباشرًا، ولا يحتاج zu.',
      },
    ],
  },
  {
    id: 'feiertag',
    lemma: 'Feiertag',
    article: 'der',
    gender: 'm',
    plural: 'Feiertage',
    genitive: 'Feiertags',
    declension: 'strong',
    level: 'A1',
    domain: 'culture',
    countability: 'count',
    ar: 'يوم عطلة رسمي',
    note: 'الأعياد الرسمية تختلف بين الولايات. «Urlaub» عطلة سنوية، و«Fest» احتفال.',
    senses: [
      {
        ar: 'يوم عطلة رسمي في التقويم',
        de: 'gesetzlich arbeitsfreier Tag',
      },
      {
        ar: 'يوم احتفال ديني أو وطني',
        de: 'Tag eines religiösen oder nationalen Festes',
        register: 'formal',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Feiertag fällt dieses Jahr auf einen Montag.',
        ar: 'يقع العيد هذا العام يوم الاثنين.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Wir nutzen den Feiertag für einen Ausflug.',
        ar: 'نستغل يوم العطلة في رحلة قصيرة.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Am Feiertag sind die Geschäfte geschlossen.',
        ar: 'في يوم العطلة تُغلق المتاجر.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Wegen des Feiertags öffnet die Bank später.',
        ar: 'بسبب العطلة يفتح البنك متأخرًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'ein gesetzlicher Feiertag', ar: 'عيد رسمي قانوني' },
      { de: 'am Feiertag', ar: 'في يوم العطلة' },
      { de: 'über die Feiertage', ar: 'خلال أيام الأعياد' },
    ],
    derivations: [
      { de: 'feiern', ar: 'يحتفل', kind: 'فعل' },
      { de: 'feierlich', ar: 'احتفالي', kind: 'صفة' },
      { de: 'die Feiertagsregelung', ar: 'تنظيم أيام العطل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Urlaub',
        diff: 'عطلة سنوية يأخذها العامل، لا يوم في التقويم الرسمي.',
      },
      {
        other: 'das Fest',
        diff: 'احتفال أو مهرجان، وقد يكون في يوم عمل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Am Feiertag ich arbeite nicht.',
        right: 'Am Feiertag arbeite ich nicht.',
        why: 'الفعل في الألمانية يحتل الموضع الثاني: الظرف أولًا ثم الفعل.',
      },
    ],
  },
]
