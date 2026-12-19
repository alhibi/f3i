import type { Conjunction } from '../lib/conjunctionTypes'

export const ADVERBIAL_CONJUNCTIONS: Conjunction[] = [
  {
    id: 'deshalb',
    lemma: 'deshalb',
    kind: 'adverbial',
    relation: 'consecutive',
    level: 'A2',
    gloss: 'لذلك: نتيجة الجملة السابقة',
    job: 'تعلن نتيجة الجملة السابقة، وتقدّمها كاستنتاج أو أثر مباشر.',
    logic: 'علاقة سبب ← نتيجة: الجملة الثانية نتيجة للأولى، لا سبب لها.',
    order: 'تشغل Vorfeld عادة، فيأتي الفعل المصرّف ثانيًا مباشرة: ..., deshalb bleibe ich zu Hause. وقد تبقى في الوسط: Ich bleibe deshalb zu Hause.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Ich bin krank, deshalb bleibe ich zu Hause.',
        ar: 'أنا مريض، لذلك أبقى في البيت.',
        order: 'deshalb في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Der Zug fiel aus, deshalb kam sie zu spät.',
        ar: 'أُلغي القطار، لذلك تأخرت.',
        order: 'نتيجة مباشرة لحدث سابق',
      },
    ],
    contrasts: [
      {
        other: 'weil',
        diff: 'weil تعلن السبب في جملة تابعة؛ deshalb تعلن النتيجة في جملة مستقلة. اتجاه العلاقة معاكس.',
      },
      {
        other: 'deswegen / darum / daher',
        diff: 'بدائل قريبة جدًا. daher أكثر رسمية، وdeshalb الأكثر شيوعًا في الشرح. الفرق أسلوبي غالبًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bin krank, deshalb ich bleibe zu Hause.',
        right: 'Ich bin krank, deshalb bleibe ich zu Hause.',
        why: 'deshalb ظرف في Vorfeld، لذلك يأتي الفعل المصرّف قبله مباشرة ويليه الفاعل (انقلاب).',
      },
    ],
    note: 'deshalb ليست أداة ربط عاطفة ولا تابعة. لا تصلح بعدها صيغة weil، ولا تفتح جملة تابعة.',
  },
  {
    id: 'trotzdem',
    lemma: 'trotzdem',
    kind: 'adverbial',
    relation: 'concessive',
    level: 'A2',
    gloss: 'رغم ذلك: تنازل مع نتيجة مخالفة',
    job: 'تعلن أن الجملة الثانية تحدث رغم المانع المذكور في الأولى.',
    logic: 'علاقة تنازل: المانع قائم، لكن النتيجة تحدث خلافًا له.',
    order: 'Vorfeld + فعل ثانٍ: Es regnet, trotzdem gehen wir spazieren. أو في الوسط: Wir gehen trotzdem spazieren.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Es regnet, trotzdem gehen wir spazieren.',
        ar: 'تمطر، رغم ذلك نخرج في نزهة.',
        order: 'trotzdem في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Sie war müde, trotzdem arbeitete sie weiter.',
        ar: 'كانت متعبة، رغم ذلك واصلت العمل.',
        order: 'نتيجة تخالف المانع',
      },
    ],
    contrasts: [
      {
        other: 'obwohl',
        diff: 'obwohl أداة ربط تابعة تُرسل الفعل إلى النهاية؛ trotzdem ظرف ربط يبقي الفعل ثانيًا. لا تستخدم trotzdem بترتيب الجملة التابعة.',
      },
      {
        other: 'dennoch',
        diff: 'dennoch أكثر رسمية وأدبية؛ trotzdem أوسع شيوعًا في الكلام اليومي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Trotzdem ich müde war, arbeitete ich weiter.',
        right: 'Obwohl ich müde war, arbeitete ich weiter.',
        why: 'trotzdem ليست أداة ربط تابعة في الألمانية المعيارية. بعدها لا يأتي الفعل في النهاية. استخدم obwohl.',
      },
    ],
    note: 'الخطأ الشائع «trotzdem ich ...» سببه التداخل مع obwohl. الصحيح إما obwohl + فعل نهائي، أو جملتان مستقلتان مع trotzdem.',
  },
  {
    id: 'dennoch',
    lemma: 'dennoch',
    kind: 'adverbial',
    relation: 'concessive',
    level: 'B1',
    gloss: 'ومع ذلك: تنازل رسمي',
    job: 'تعلن نتيجة تخالف المانع السابق، بنبرة أكثر رسمية من trotzdem.',
    logic: 'علاقة تنازل: المانع لا يمنع النتيجة، مع مستوى أدبي أو كتابي.',
    order: 'Vorfeld + فعل ثانٍ: ..., dennoch kamen viele Besucher. أو في الوسط بعد الفعل.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Das Wetter war schlecht, dennoch kamen viele Besucher.',
        ar: 'كان الطقس سيئًا، ومع ذلك جاء زوار كثيرون.',
        order: 'dennoch في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Sie hatte wenig Zeit, dennoch half sie uns.',
        ar: 'كان لديها وقت قليل، ومع ذلك ساعدتنا.',
        order: 'تنازل في جملة مستقلة',
      },
    ],
    contrasts: [
      {
        other: 'trotzdem',
        diff: 'trotzdem أوسع وأكثر شيوعًا؛ dennoch أكثر رسمية وتظهر كثيرًا في الكتابة والأخبار.',
      },
      {
        other: 'obwohl',
        diff: 'obwohl تابعة؛ dennoch ظرف مستقل. ويمكن أن يرد dennoch في الرئيسية مع جملة obwohl للتوكيد: Obwohl es regnete, gingen wir dennoch spazieren.',
      },
    ],
    mistakes: [
      {
        wrong: 'Dennoch es regnete, gingen wir spazieren.',
        right: 'Obwohl es regnete, gingen wir spazieren.',
        why: 'dennoch لا تفتح جملة تابعة. إن أردت التبعية استخدم obwohl، وإن أردت الظرف فاجعله في Vorfeld مع فعل ثانٍ.',
      },
    ],
    note: 'dennoch ليست أداة ربط ولا مرادفًا حرفيًا لـaber؛ هي ظرف يعلن التنازل من موقع مستقل.',
  },
  {
    id: 'ausserdem',
    lemma: 'außerdem',
    kind: 'adverbial',
    relation: 'additive',
    level: 'A2',
    gloss: 'بالإضافة إلى ذلك: إضافة معلومة',
    job: 'تضيف معلومة جديدة إلى ما سبق، من غير أن تعلّق عليها استدراكًا.',
    logic: 'علاقة إضافة: معلومة ثانية مستقلة تنضم إلى الأولى.',
    order: 'Vorfeld + فعل ثانٍ: ..., außerdem ist er fleißig. أو في الوسط: Er ist außerdem fleißig.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Er ist klug, außerdem ist er sehr fleißig.',
        ar: 'هو ذكي، بالإضافة إلى ذلك هو مجتهد جدًا.',
        order: 'außerdem في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Wir brauchen Milch, außerdem fehlt uns Brot.',
        ar: 'نحتاج حليبًا، بالإضافة إلى ذلك ينقصنا خبز.',
        order: 'إضافة معلومة مستقلة',
      },
    ],
    contrasts: [
      {
        other: 'und',
        diff: 'und تضم في الجملة نفسها؛ außerdem تضيف جملة أو معلومة جديدة وتشغل موقعًا في Vorfeld.',
      },
      {
        other: 'zudem / des Weiteren',
        diff: 'zudem وdes Weiteren أكثر رسمية؛ außerdem هي الصيغة اليومية الأوسع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er ist klug, außerdem er ist fleißig.',
        right: 'Er ist klug, außerdem ist er fleißig.',
        why: 'außerdem في Vorfeld يقلب الترتيب: الفعل المصرّف قبل الفاعل.',
      },
    ],
    note: 'لا تنسَ ß: außerdem، لا ausserdem، في الكتابة المعيارية.',
  },
  {
    id: 'allerdings',
    lemma: 'allerdings',
    kind: 'adverbial',
    relation: 'adversative',
    level: 'B1',
    gloss: 'غير أنّ: تقييد أو استدراك',
    job: 'تضيف تقييدًا أو استدراكًا على ما سبق، وغالبًا تصحيحًا جزئيًا لا إلغاءً كاملًا.',
    logic: 'علاقة تقييد: نعم، لكن بحدود أو بشرط.',
    order: 'Vorfeld + فعل ثانٍ: ..., allerdings ist es teuer. أو في الوسط بعد الفعل: Das ist allerdings teuer.',
    punctuation: 'فاصلة بين الجملتين عند الاستدراك. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Das Hotel ist schön, allerdings ist es sehr teuer.',
        ar: 'الفندق جميل، غير أنه غالٍ جدًا.',
        order: 'allerdings في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Ich komme, allerdings etwas später.',
        ar: 'سآتي، لكن متأخرًا قليلًا.',
        order: 'تقييد في نهاية الجملة',
      },
    ],
    contrasts: [
      {
        other: 'aber',
        diff: 'aber عاطفة عند حدود الجملة؛ allerdings ظرف يمكن أن يبقى في الوسط بعد الفعل.',
      },
      {
        other: 'jedoch',
        diff: 'jedoch أكثر رسمية وأقرب إلى «غير أن»؛ allerdings تحمل أيضًا نبرة تقييد عملية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das Hotel ist schön, allerdings es ist teuer.',
        right: 'Das Hotel ist schön, allerdings ist es teuer.',
        why: 'allerdings في Vorfeld يليه الفعل المصرّف مباشرة.',
      },
    ],
    note: 'allerdings لها أيضًا استعمال جسيمي بمعنى «بالفعل/حقًا»: Das ist allerdings wahr! هنا لا تربط جملتين.',
  },
  {
    id: 'sonst',
    lemma: 'sonst',
    kind: 'adverbial',
    relation: 'conditional',
    level: 'A2',
    gloss: 'وإلا: نتيجة إن لم يتحقق الشرط',
    job: 'تعلن نتيجة سلبية تحدث إن لم يتحقق ما سبق، أو بديلًا عن الوضع المذكور.',
    logic: 'علاقة شرط ضمني + نتيجة: إن لم تفعل الأول، سيحدث الثاني.',
    order: 'Vorfeld + فعل ثانٍ: ..., sonst verpassen wir den Zug. أو في الوسط: Wir verpassen sonst den Zug.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Beeil dich, sonst verpassen wir den Zug.',
        ar: 'أسرع، وإلا فسيفوتنا القطار.',
        order: 'sonst في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Ich muss lernen, sonst bestehe ich die Prüfung nicht.',
        ar: 'يجب أن أدرس، وإلا لن أنجح.',
        order: 'نتيجة تحذيرية',
      },
    ],
    contrasts: [
      {
        other: 'oder',
        diff: 'oder تعرض بديلًا؛ sonst تقدّم نتيجة سلبية إن لم يتحقق الأول.',
      },
      {
        other: 'ansonsten',
        diff: 'ansonsten صيغة أكثر رسمية، والمعنى قريب. sonst أوسع في الكلام.',
      },
    ],
    mistakes: [
      {
        wrong: 'Beeil dich, sonst wir verpassen den Zug.',
        right: 'Beeil dich, sonst verpassen wir den Zug.',
        why: 'sonst في Vorfeld، فالفعل المصرّف يأتي قبله مباشرة.',
      },
    ],
    note: 'sonst لها أيضًا معنى «عادةً/في الأحوال الأخرى»: Wie geht es dir sonst? هنا ظرف زمان أو حال، لا ربط شرطي.',
  },
  {
    id: 'also',
    lemma: 'also',
    kind: 'adverbial',
    relation: 'consecutive',
    level: 'A2',
    gloss: 'إذن: استنتاج أو خلاصة',
    job: 'تعلن استنتاجًا أو خلاصة من الكلام السابق، وقد تلخّص الموقف كله.',
    logic: 'علاقة نتيجة استنتاجية: إذن، بناءً على ما سبق.',
    order: 'Vorfeld + فعل ثانٍ: ..., also bleiben wir zu Hause. أو في الوسط: Wir bleiben also zu Hause.',
    punctuation: 'فاصلة بين الجملتين عند الاستنتاج. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Es regnet, also bleiben wir zu Hause.',
        ar: 'تمطر، إذن نبقى في البيت.',
        order: 'also في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Du hast keine Zeit, also treffen wir uns morgen.',
        ar: 'ليس لديك وقت، إذن نلتقي غدًا.',
        order: 'خلاصة من المعلومة السابقة',
      },
    ],
    contrasts: [
      {
        other: 'deshalb',
        diff: 'deshalb تربط سببًا بنتيجته؛ also غالبًا استنتاج منطقي أو خلاصة، وقد لا يكون السبب مباشرًا.',
      },
      {
        other: 'folglich',
        diff: 'folglich أكثر رسمية ومنطقية؛ also أوسع وتظهر في الكلام اليومي.',
      },
    ],
    mistakes: [
      {
        wrong: 'Es regnet, also wir bleiben zu Hause.',
        right: 'Es regnet, also bleiben wir zu Hause.',
        why: 'also في Vorfeld يقلب الترتيب: الفعل المصرّف قبل الفاعل.',
      },
    ],
    note: 'also جسيم خطابي شائع في بداية الكلام: Also, ich weiß nicht … هنا لا تعني «إذن» بالضرورة، بل تمهّد أو تلخّص.',
  },
  {
    id: 'folglich',
    lemma: 'folglich',
    kind: 'adverbial',
    relation: 'consecutive',
    level: 'B2',
    gloss: 'وبالتالي: نتيجة منطقية',
    job: 'تعلن نتيجة منطقية أو عملية تترتب على ما سبق، بنبرة رسمية.',
    logic: 'علاقة استنتاج: النتيجة تلزم من المقدمات المذكورة.',
    order: 'Vorfeld + فعل ثانٍ: ..., folglich kaufen die Menschen weniger. أو في الوسط بعد الفعل.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Die Preise steigen, folglich kaufen die Menschen weniger.',
        ar: 'ترتفع الأسعار، وبالتالي يشتري الناس أقل.',
        order: 'folglich في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Er hat nicht trainiert, folglich fehlt ihm die Ausdauer.',
        ar: 'لم يتدرب، وبالتالي تنقصه القدرة على التحمل.',
        order: 'نتيجة منطقية',
      },
    ],
    contrasts: [
      {
        other: 'deshalb',
        diff: 'deshalb أشيع وأخف؛ folglich أكثر رسمية وتؤكد اللزوم المنطقي.',
      },
      {
        other: 'also',
        diff: 'also استنتاج حواري أوسع؛ folglich نتيجة كتابية منظمة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Preise steigen, folglich die Menschen kaufen weniger.',
        right: 'Die Preise steigen, folglich kaufen die Menschen weniger.',
        why: 'folglich في Vorfeld، فالفعل المصرّف يليه مباشرة.',
      },
    ],
    note: 'folglich مناسبة للنصوص التحليلية والتقارير. في الكلام اليومي يفضّل deshalb أو also.',
  },
  {
    id: 'stattdessen',
    lemma: 'stattdessen',
    kind: 'adverbial',
    relation: 'adversative',
    level: 'B1',
    gloss: 'بدلًا من ذلك: بديل يحل محل الأول',
    job: 'تعلن أن الجملة الثانية تحل محل الأولى التي لم تحدث أو لم تُقبل.',
    logic: 'علاقة استبدال: الأول لم يقع، والثاني أخذ مكانه.',
    order: 'Vorfeld + فعل ثانٍ: ..., stattdessen ging ich allein. أو في الوسط بعد الفعل.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Er kam nicht, stattdessen ging ich allein.',
        ar: 'لم يأتِ، بدلًا من ذلك ذهبت وحدي.',
        order: 'stattdessen في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Wir fliegen nicht, stattdessen nehmen wir den Zug.',
        ar: 'لا نسافر جوًا، بل نأخذ القطار بدلًا من ذلك.',
        order: 'بديل عن خطة سابقة',
      },
    ],
    contrasts: [
      {
        other: 'anstatt dass',
        diff: 'anstatt dass أداة ربط تابعة تفتح جملة بفعل نهائي؛ stattdessen ظرف مستقل يقلب الترتيب.',
      },
      {
        other: 'statt',
        diff: 'statt حرف جر مع اسم (statt des Autos)؛ stattdessen ظرف يربط جملتين.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er kam nicht, stattdessen ich ging allein.',
        right: 'Er kam nicht, stattdessen ging ich allein.',
        why: 'stattdessen في Vorfeld يليه الفعل المصرّف مباشرة.',
      },
    ],
    note: 'stattdessen لا تصلح مع جملة تابعة، ولا تعني «بدل أن» حرفيًا. إن أردت التبعية استخدم anstatt dass.',
  },
  {
    id: 'dann',
    lemma: 'dann',
    kind: 'adverbial',
    relation: 'temporal',
    level: 'A1',
    gloss: 'ثم/بعد ذلك: تعاقب أو نتيجة شرطية',
    job: 'تعلن تعاقبًا زمنيًا أو نتيجة بعد شرط، وتنظّم تسلسل الكلام.',
    logic: 'علاقة تسلسل: بعد ذلك، أو في هذه الحالة.',
    order: 'Vorfeld + فعل ثانٍ: ..., dann decke ich den Tisch. أو في الوسط بعد الفعل.',
    punctuation: 'فاصلة بين الجملتين عند التعاقب. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Zuerst koche ich, dann decke ich den Tisch.',
        ar: 'أولًا أطبخ، ثم أجهّز الطاولة.',
        order: 'dann في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Wenn du fertig bist, dann ruf mich an.',
        ar: 'عندما تنتهي، اتصل بي.',
        order: 'نتيجة بعد شرط',
      },
    ],
    contrasts: [
      {
        other: 'danach',
        diff: 'danach تؤكد «بعد ذلك» الزمني؛ dann أوسع وتصلح للتعاقب وللنتيجة الشرطية.',
      },
      {
        other: 'anschließend',
        diff: 'anschließend أكثر رسمية؛ dann هي الصيغة اليومية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Zuerst koche ich, dann ich decke den Tisch.',
        right: 'Zuerst koche ich, dann decke ich den Tisch.',
        why: 'dann في Vorfeld يقلب الترتيب: الفعل المصرّف قبل الفاعل.',
      },
    ],
    note: 'dann ليست «than» في المقارنة. المقارنة التفاضلية تأخذ als: größer als ich.',
  },
  {
    id: 'jedoch',
    lemma: 'jedoch',
    kind: 'adverbial',
    relation: 'adversative',
    level: 'B1',
    gloss: 'غير أنّ: استدراك رسمي',
    job: 'تضيف استدراكًا رسميًا أو تقييدًا على ما سبق، أقرب إلى «غير أن».',
    logic: 'علاقة استدراك: الثاني يقيّد الأول أو يخالفه، بنبرة كتابية.',
    order: 'يمكن أن تفتح Vorfeld فيأتي الفعل ثانيًا، أو تبقى في الوسط بعد الفعل: Das ist jedoch teuer.',
    punctuation: 'فاصلة بين الجملتين عند الاستدراك. وإذا وقعت في الوسط، لا فاصلة إضافية.',
    examples: [
      {
        de: 'Das Zimmer ist klein, jedoch sehr gemütlich.',
        ar: 'الغرفة صغيرة، غير أنها مريحة جدًا.',
        order: 'jedoch تربط خبرين',
      },
      {
        de: 'Er versuchte es, jedoch ohne Erfolg.',
        ar: 'حاول، غير أنه لم ينجح.',
        order: 'تقييد في نهاية الجملة',
      },
    ],
    contrasts: [
      {
        other: 'aber',
        diff: 'aber عاطفة عند حدود الجملة؛ jedoch ظرف يمكن أن يبقى في الوسط بعد الفعل.',
      },
      {
        other: 'doch',
        diff: 'doch أخف وأكثر أدبية في الاستدراك، وقد تكون جسيمًا؛ jedoch أكثر رسمية وكتابية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das Zimmer ist klein, jedoch es ist gemütlich.',
        right: 'Das Zimmer ist klein, jedoch ist es gemütlich.',
        why: 'jedoch في Vorfeld يليه الفعل المصرّف مباشرة.',
      },
    ],
    note: 'jedoch تُصنّف ظرف ربط لا أداة ربط عاطفة، رغم قرب وظيفتها من aber. اختبرها بالموقع: هل تستطيع أن تنتقل إلى الوسط؟',
  },
]
