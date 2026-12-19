import type { Conjunction } from '../lib/conjunctionTypes'

export const SUBORDINATING_CONJUNCTIONS: Conjunction[] = [
  {
    id: 'weil',
    lemma: 'weil',
    kind: 'subordinating',
    relation: 'causal',
    level: 'A1',
    gloss: 'لأنّ: سبب في جملة تابعة',
    job: 'تفتح جملة تابعة تشرح سبب الجملة الرئيسية، وتجعل السبب جزءًا نحويًا تابعًا.',
    logic: 'علاقة سبب مباشر: الجملة التابعة تجيب عن سؤال «لماذا؟».',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., weil ich krank bin. وإذا بدأت الجملة التابعة، يأتي فعل الرئيسية ثانيًا بعد الفاصلة.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت الجملة التابعة أولًا، فالفاصلة بعدها واجبة أيضًا.',
    examples: [
      {
        de: 'Ich bleibe zu Hause, weil ich krank bin.',
        ar: 'أبقى في البيت لأنني مريض.',
        order: 'weil: الفعل في النهاية',
      },
      {
        de: 'Weil der Zug Verspätung hatte, verpasste sie den Termin.',
        ar: 'لأن القطار تأخر، فوّتت الموعد.',
        order: 'الجملة التابعة أولًا، ثم فعل الرئيسية ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'denn',
        diff: 'denn عاطفة تُبقي الفعل ثانيًا؛ weil تابعة تُرسله إلى النهاية. كلتاهما سبب، لكن التركيب هو الفرق.',
      },
      {
        other: 'deshalb',
        diff: 'weil تقدّم السبب، وdeshalb تقدّم النتيجة. لا تخلط بين اتجاه العلاقة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bleibe zu Hause, weil ich bin krank.',
        right: 'Ich bleibe zu Hause, weil ich krank bin.',
        why: 'weil من أدوات الربط التابعة، وموضع الفعل المصرّف هو نهاية الجملة التابعة.',
      },
    ],
    note: 'في الكلام غير الرسمي قد تسمع weil مع ترتيب الجملة الرئيسية (weil ich bin krank)، لكن المعيار المكتوب يفضّل الفعل في النهاية.',
  },
  {
    id: 'da',
    lemma: 'da',
    kind: 'subordinating',
    relation: 'causal',
    level: 'B1',
    gloss: 'بما أنّ: سبب معروف أو مقدَّم',
    job: 'تقدّم سببًا يُفترض أنه معروف للمخاطب، أو سببًا يمهّد للجملة الرئيسية.',
    logic: 'علاقة سبب، لكنه يُعرض كخلفية معروفة لا كإجابة جديدة عن سؤال «لماذا؟».',
    order: 'الفعل المصرّف في نهاية الجملة التابعة، مثل weil. وتكثر da في بداية الجملة.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة إذا تقدمت.',
    examples: [
      {
        de: 'Da es stark regnet, bleiben wir heute zu Hause.',
        ar: 'بما أن المطر ينزل بغزارة، نبقى اليوم في البيت.',
        order: 'da: الفعل في النهاية',
      },
      {
        de: 'Da du schon hier bist, kannst du mir helfen.',
        ar: 'بما أنك هنا بالفعل، يمكنك مساعدتي.',
        order: 'الجملة التابعة أولًا، ثم فعل الرئيسية ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'weil',
        diff: 'weil حيادية وتصلح للإجابة عن «لماذا؟»؛ da تفترض أن السبب معلوم أو مقدَّم في السياق.',
      },
      {
        other: 'denn',
        diff: 'denn تحافظ على استقلال الجملة الثانية وفعلها الثاني؛ da تُخضع الفعل وتجعله في النهاية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Da ich krank bin, ich bleibe zu Hause.',
        right: 'Da ich krank bin, bleibe ich zu Hause.',
        why: 'إذا وقعت الجملة التابعة في الموضع الأول، فإن الجملة الرئيسية تبدأ بالفعل المصرّف (انقلاب).',
      },
    ],
    note: 'لا تخلط da أداة الربط بـ da ظرف المكان («هناك»). الوظيفة هي التي تحدد النوع.',
  },
  {
    id: 'obwohl',
    lemma: 'obwohl',
    kind: 'subordinating',
    relation: 'concessive',
    level: 'A2',
    gloss: 'رغم أنّ: تنازل',
    job: 'تفتح جملة تابعة تعبّر عن مانع أو ظرف معاكس، ومع ذلك يقع ما في الجملة الرئيسية.',
    logic: 'علاقة تنازل: المانع قائم، والنتيجة تحدث خلافًا له.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., obwohl es regnet. والرئيسية فعلها ثانٍ إذا تقدمت التابعة.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Obwohl es regnet, gehen wir spazieren.',
        ar: 'رغم أن المطر ينزل، نخرج في نزهة.',
        order: 'obwohl: الفعل في النهاية',
      },
      {
        de: 'Sie kam zur Arbeit, obwohl sie krank war.',
        ar: 'جاءت إلى العمل رغم أنها كانت مريضة.',
        order: 'الجملة التابعة بعد الرئيسية',
      },
    ],
    contrasts: [
      {
        other: 'trotzdem',
        diff: 'obwohl تبدأ جملة تابعة بفعل نهائي؛ trotzdem ظرف في الرئيسية وقد يقع بعد الفعل: Obwohl es regnet, gehen wir trotzdem.',
      },
      {
        other: 'obgleich',
        diff: 'obgleich فصيحة وأدبية، والمعنى واحد. الفرق في المستوى لا في النحو.',
      },
    ],
    mistakes: [
      {
        wrong: 'Obwohl es regnet, wir gehen spazieren.',
        right: 'Obwohl es regnet, gehen wir spazieren.',
        why: 'في هذا الترتيب تأتي التابعة أولًا فيتبعها فعل الرئيسية. يجوز توكيد التنازل داخل الرئيسية: Obwohl es regnet, gehen wir trotzdem spazieren.',
      },
    ],
    note: 'إذا أردت إبراز التنازل في جملتين مستقلتين، استخدم trotzdem وحده: Es regnet, trotzdem gehen wir spazieren.',
  },
  {
    id: 'wenn',
    lemma: 'wenn',
    kind: 'subordinating',
    relation: 'conditional',
    level: 'A1',
    gloss: 'إذا/عندما: شرط أو تكرار',
    job: 'تفتح جملة شرطية، أو جملة زمنية بمعنى «عندما» للحدث المتكرر أو الحاضر/المستقبل.',
    logic: 'علاقة شرط يتحقق في الحاضر أو المستقبل، أو تكرار زمني. ليست حدثًا ماضيًا منفردًا.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت الجملة الشرطية، يبدأ فعل الرئيسية بعد الفاصلة.',
    punctuation: 'فاصلة بين الجملتين. وتكثر الفاصلة بعد الجملة الشرطية المتقدمة حتى لو كانت قصيرة.',
    examples: [
      {
        de: 'Wenn ich Zeit habe, lese ich.',
        ar: 'إذا كان لدي وقت، أقرأ.',
        order: 'wenn: الفعل في النهاية',
      },
      {
        de: 'Immer wenn er in Berlin ist, besucht er uns.',
        ar: 'كلما كان في برلين، يزورنا.',
        order: 'شرط متكرر مع immer',
      },
    ],
    contrasts: [
      {
        other: 'als',
        diff: 'als لحدث ماضٍ منفرد؛ wenn للمتكرر أو الحاضر/المستقبل أو الشرط.',
      },
      {
        other: 'falls',
        diff: 'falls أضيق وأكثر تحفظًا، بمعنى «في حال»؛ wenn أوسع وتصلح للشرط والتكرار الزمني.',
      },
      {
        other: 'wann',
        diff: 'wann أداة سؤال عن الزمن، لا تفتح جملة شرطية ولا زمنية خبرية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wenn ich ein Kind war, wohnten wir in Hamburg.',
        right: 'Als ich ein Kind war, wohnten wir in Hamburg.',
        why: 'الحدث الماضي المنفرد يأخذ als لا wenn. wenn هنا توحي بالتكرار أو الشرط.',
      },
    ],
    note: 'يمكن أن تقع الجملة الرئيسية أولًا: Ich lese, wenn ich Zeit habe. الفعل يبقى ثانيًا في الرئيسية.',
  },
  {
    id: 'als',
    lemma: 'als',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'A2',
    gloss: 'عندما: حدث ماضٍ منفرد، أو مقارنة تفاضلية',
    job: 'تشير إلى حدث ماضٍ واحد لا يتكرر، أو تدخل مقارنة بعد صيغة تفضيل.',
    logic: 'علاقة زمن ماضٍ منفرد، أو مقارنة تفاضلية بين طرفين.',
    order: 'في الجملة الزمنية: الفعل المصرّف في النهاية. وفي المقارنة القصيرة لا جملة ولا فعل: größer als ich.',
    punctuation: 'فاصلة قبل الجملة الزمنية. ولا فاصلة في المقارنة القصيرة غير الجملية.',
    examples: [
      {
        de: 'Als ich ein Kind war, wohnten wir in Hamburg.',
        ar: 'عندما كنت طفلًا، كنا نسكن في هامبورغ.',
        order: 'als: الفعل في النهاية',
      },
      {
        de: 'Er ist größer als ich.',
        ar: 'هو أطول مني.',
        order: 'مقارنة قصيرة بلا فعل',
      },
    ],
    contrasts: [
      {
        other: 'wenn',
        diff: 'wenn للتكرار أو الشرط أو الحاضر/المستقبل؛ als للماضي المنفرد.',
      },
      {
        other: 'wie',
        diff: 'المقارنة المتساوية تأخذ wie: so groß wie ich. التفاضل يأخذ als: größer als ich.',
      },
      {
        other: 'wann',
        diff: 'wann تسأل عن الزمن؛ als تخبر عن زمن ماضٍ أو تقارن.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er ist größer wie ich.',
        right: 'Er ist größer als ich.',
        why: 'صيغة التفضيل (größer) تفرض als في المقارنة التفاضلية، وwie للتساوي.',
      },
    ],
    note: 'als تدخل أيضًا في als ob وals wenn بمعنى «كأنّ»، وهناك als + Konjunktiv II بترتيب ثانٍ: Er tut, als wäre er krank.',
  },
  {
    id: 'wann',
    lemma: 'wann',
    kind: 'subordinating',
    relation: 'complement',
    level: 'A2',
    gloss: 'متى: سؤال مباشر أو غير مباشر',
    job: 'تسأل عن الزمن، أو تنقل سؤالًا زمنيًا داخل جملة تابعة.',
    logic: 'علاقة سؤال عن زمن مجهول يُطلب تحديده، لا شرط ولا حدث ماضٍ.',
    order: 'في السؤال المباشر تبدأ الجملة. وفي السؤال غير المباشر يذهب الفعل المصرّف إلى النهاية: ..., wann der Zug kommt.',
    punctuation: 'فاصلة قبل السؤال غير المباشر. وعلامة استفهام في السؤال المباشر.',
    examples: [
      {
        de: 'Wann kommt der Zug?',
        ar: 'متى يصل القطار؟',
        order: 'سؤال مباشر: wann أولًا',
      },
      {
        de: 'Ich weiß nicht, wann der Zug kommt.',
        ar: 'لا أعرف متى يصل القطار.',
        order: 'سؤال غير مباشر: الفعل في النهاية',
      },
    ],
    contrasts: [
      {
        other: 'wenn',
        diff: 'wenn تفتح شرطًا أو حدثًا متكررًا؛ wann تسأل عن الزمن ولا تصلح للشرط.',
      },
      {
        other: 'als',
        diff: 'als تخبر عن ماضٍ منفرد؛ wann تطلب معلومة زمنية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich weiß nicht, wenn der Zug kommt.',
        right: 'Ich weiß nicht, wann der Zug kommt.',
        why: 'السؤال غير المباشر عن الزمن يأخذ wann. wenn هنا ستُفهم كشرط لا كسؤال.',
      },
    ],
    note: 'wann تأتي أيضًا في تركيب dann und wann بمعنى «من وقت لآخر»، وهناك ظرف استفهام مركب seit wann. وفي السؤال المباشر تُعدّ أداة استفهام لا أداة ربط تابعة؛ تصنيفها هنا بسبب السؤال غير المباشر.',
  },
  {
    id: 'dass',
    lemma: 'dass',
    kind: 'subordinating',
    relation: 'complement',
    level: 'A1',
    gloss: 'أنّ: محتوى جملة متممة',
    job: 'تنقل جملة كاملة لتكون فاعلًا أو مفعولًا أو متممًا لفعل مثل glauben, sagen, wissen, hoffen، أو خبرًا بعد sein.',
    logic: 'علاقة متمم محتوى: الجملة التابعة تملأ موضعًا يحتاجه الفعل الرئيسي.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., dass er kommt. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة قبل الجملة التابعة. وإذا تقدمت الجملة التابعة، فاصلة بعدها.',
    examples: [
      {
        de: 'Ich glaube, dass er kommt.',
        ar: 'أعتقد أنه سيأتي.',
        order: 'dass: الفعل في النهاية',
      },
      {
        de: 'Es ist wichtig, dass du pünktlich bist.',
        ar: 'من المهم أن تكون في الموعد.',
        order: 'جملة متممة بعد خبر',
      },
    ],
    contrasts: [
      {
        other: 'ob',
        diff: 'dass تقدّم محتوى خبريًا؛ ob تقدّم سؤال نعم/لا غير مباشر.',
      },
      {
        other: 'zu + Infinitiv',
        diff: 'إذا اتحد الفاعل، قد يُفضّل المصدر مع zu بدل جملة dass: Ich hoffe, pünktlich zu sein.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich glaube, dass er kommt heute.',
        right: 'Ich glaube, dass er heute kommt.',
        why: 'الفعل المصرّف في نهاية الجملة التابعة، ولا يبقى بعده ظرف متأخر.',
      },
    ],
    note: 'فرّق بين dass أداة الربط وdas (أداة تعريف أو ضمير إشارة). النطق واحد تقريبًا، والكتابة مختلفة.',
  },
  {
    id: 'ob',
    lemma: 'ob',
    kind: 'subordinating',
    relation: 'complement',
    level: 'A2',
    gloss: 'هل: سؤال نعم/لا غير مباشر',
    job: 'تنقل سؤالًا لا يبدأ بأداة استفهام، ويكون جوابه نعم أو لا.',
    logic: 'علاقة متمم اختياري بين احتمالين، لا سبب ولا شرط.',
    order: 'الفعل المصرّف في نهاية الجملة: ..., ob er kommt. وقد تتقدم الجملة التابعة فيأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة قبل الجملة التابعة. وإذا تقدمت، فاصلة بعدها.',
    examples: [
      {
        de: 'Ich weiß nicht, ob er kommt.',
        ar: 'لا أعرف هل سيأتي.',
        order: 'ob: الفعل في النهاية',
      },
      {
        de: 'Sie fragte, ob wir Zeit haben.',
        ar: 'سألت هل لدينا وقت.',
        order: 'سؤال غير مباشر بعد فعل القول',
      },
    ],
    contrasts: [
      {
        other: 'dass',
        diff: 'dass للخبر المؤكد أو المعتقد؛ ob للسؤال المعلّق الذي لم يُحسم.',
      },
      {
        other: 'wann',
        diff: 'wann لسؤال زمني محدد؛ ob لسؤال نعم/لا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich weiß nicht, wenn er kommt.',
        right: 'Ich weiß nicht, ob er kommt.',
        why: 'السؤال غير المباشر بلا أداة استفهام يأخذ ob. wenn ستُفهم شرطًا أو تكرارًا.',
      },
    ],
    note: 'ob لها أيضًا استعمال قديم في الجرّ بمعنى «بسبب/بشأن»: ob des Wetters. لكنها هنا أداة ربط تابعة.',
  },
  {
    id: 'damit',
    lemma: 'damit',
    kind: 'subordinating',
    relation: 'final',
    level: 'A2',
    gloss: 'كي: غرض وهدف',
    job: 'تفتح جملة غرضية تُبيّن الهدف من الفعل الرئيسي، وغالبًا حين يختلف فاعل الجملتين أو لا يمكن استخدام المصدر.',
    logic: 'علاقة غرض: الجملة التابعة تجيب عن «لماذا؟» بمعنى القصد والهدف.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., damit du mich verstehst. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقعت الجملة الغرضية أولًا، فاصلة بعدها.',
    examples: [
      {
        de: 'Ich spreche langsam, damit du mich verstehst.',
        ar: 'أتحدث ببطء كي تفهمني.',
        order: 'damit: الفعل في النهاية',
      },
      {
        de: 'Sie schickt die Adresse, damit wir sie finden.',
        ar: 'ترسل العنوان كي نجده.',
        order: 'فاعلان مختلفان: sie / wir',
      },
    ],
    contrasts: [
      {
        other: 'um … zu',
        diff: 'مع الفاعل نفسه يُفضَّل um … zu، ويجوز damit أيضًا: Ich spreche langsam, um verstanden zu werden. مع فاعلين مختلفين يلزم damit.',
        example: {
          de: 'Ich lerne Deutsch, um in Berlin zu arbeiten.',
          ar: 'أتعلم الألمانية كي أعمل في برلين.',
          order: 'um … zu مع الفاعل نفسه',
        },
      },
      {
        other: 'damit (Pronominaladverb)',
        diff: 'damit ظرف ضميري بمعنى «به/معها»: Ich schreibe mit dem Stift — ich schreibe damit. هنا ليست أداة ربط ولا تفتح جملة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich spreche langsam, damit du verstehst mich.',
        right: 'Ich spreche langsam, damit du mich verstehst.',
        why: 'damit تابعة، فالفعل المصرّف في نهاية الجملة والمفعول قبله.',
      },
    ],
    note: 'القاعدة العملية: مع الفاعل نفسه يُفضَّل um … zu ويجوز damit؛ ومع اختلاف الفاعلين يلزم damit. وdamit الظرفية لا تخلط بأداة الربط.',
  },
  {
    id: 'sodass',
    lemma: 'sodass',
    kind: 'subordinating',
    relation: 'consecutive',
    level: 'B1',
    gloss: 'بحيث: نتيجة',
    job: 'تعلن نتيجة ناتجة عن الفعل الرئيسي أو عن درجة/صفة فيه.',
    logic: 'علاقة نتيجة: الجملة التابعة تعبّر عن العاقبة، لا عن الهدف المقصود.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين. الكتابة sodass شائعة، وso dass مقبولة أيضًا.',
    examples: [
      {
        de: 'Er sprach leise, sodass ich ihn kaum verstand.',
        ar: 'تحدث بهدوء بحيث بالكاد فهمته.',
        order: 'sodass: الفعل في النهاية',
      },
      {
        de: 'Er arbeitete die ganze Nacht, sodass er am Morgen erschöpft war.',
        ar: 'عمل الليل كله، بحيث كان منهكًا في الصباح.',
        order: 'نتيجة لحدث سابق',
      },
    ],
    contrasts: [
      {
        other: 'so … dass',
        diff: 'so … dass تحمل درجة الصفة في الجزء الأول: Er war so müde, dass er einschlief. أما sodass فتربط النتيجة كوحدة.',
      },
      {
        other: 'damit',
        diff: 'damit غرض مقصود، وsodass نتيجة قد تكون غير مقصودة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er sprach leise, sodass ich ihn kaum verstehen.',
        right: 'Er sprach leise, sodass ich ihn kaum verstand.',
        why: 'في الجملة التابعة يجب أن يكون الفعل المصرّف في النهاية، لا مصدرًا مجردًا.',
      },
    ],
    note: 'إذا كانت النتيجة مرتبطة بدرجة صفة، فالأوضح so + صفة + dass: Sie war so müde, dass sie sofort einschlief.',
  },
  {
    id: 'waehrend',
    lemma: 'während',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'A2',
    gloss: 'بينما: تزامن أو تقابل',
    job: 'تفتح جملة زمنية متزامنة، أو تقابل بين حالين يحدثان في الفترة نفسها.',
    logic: 'علاقة تزامن زمني، أو تضاد بين جملتين متوازيتين.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Während ich koche, hört er Musik.',
        ar: 'بينما أطبخ، يستمع إلى الموسيقى.',
        order: 'während: الفعل في النهاية',
      },
      {
        de: 'Während er sparsam ist, gibt sie viel Geld aus.',
        ar: 'بينما هو مقتصد، هي تنفق كثيرًا.',
        order: 'تقابل بين حالين',
      },
    ],
    contrasts: [
      {
        other: 'als',
        diff: 'als لحدث منفرد؛ während لفترة ممتدة أو حالين متزامنين.',
      },
      {
        other: 'solange',
        diff: 'solange تربط المدة بشرط استمرار؛ während تصف التزامن وحده.',
      },
    ],
    mistakes: [
      {
        wrong: 'Während ich koche, er hört Musik.',
        right: 'Während ich koche, hört er Musik.',
        why: 'الجملة التابعة في الموضع الأول، لذلك تبدأ الرئيسية بالفعل المصرّف (انقلاب).',
      },
    ],
    note: 'während قد تكون حرف جر مع اسم في حالة المضاف إليه: während des Unterrichts. هنا ليست أداة ربط.',
  },
  {
    id: 'bevor',
    lemma: 'bevor',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'A2',
    gloss: 'قبل أن',
    job: 'تحدد أن الجملة الرئيسية تسبق الجملة التابعة زمنيًا.',
    logic: 'علاقة تعاقب زمني: الرئيسية أولًا، ثم التابعة.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين. وإذا تقدمت الجملة التابعة، فاصلة بعدها.',
    examples: [
      {
        de: 'Bevor du gehst, ruf mich an.',
        ar: 'قبل أن تذهب، اتصل بي.',
        order: 'bevor: الفعل في النهاية',
      },
      {
        de: 'Wir warten, bevor wir bestellen.',
        ar: 'ننتظر قبل أن نطلب.',
        order: 'الرئيسية أولًا ثم التابعة',
      },
    ],
    contrasts: [
      {
        other: 'nachdem',
        diff: 'nachdem تعكس الاتجاه الزمني: التابعة حدثت قبل الرئيسية.',
      },
      {
        other: 'bis',
        diff: 'bis تحدد نهاية فترة ممتدة؛ bevor تحدد نقطة سابقة لها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Bevor ich gehe, ich rufe dich an.',
        right: 'Bevor ich gehe, rufe ich dich an.',
        why: 'بعد الجملة التابعة المتقدمة يأتي الفعل المصرّف في بداية الرئيسية.',
      },
    ],
    note: 'إذا أردت التوكيد على اكتمال الحدث السابق، قد يظهر Plusquamperfekt: Bevor er gegessen hatte, kam sie.',
  },
  {
    id: 'nachdem',
    lemma: 'nachdem',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'B1',
    gloss: 'بعد أن',
    job: 'تربط حدثًا سابقًا بحدث لاحق، وتفرض تسلسل الأزمنة بين الجملتين.',
    logic: 'علاقة تعاقب زمني: التابعة أولًا ثم الرئيسية، مع تقدم زمني في الصيغة.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Nachdem er gegessen hatte, ging er spazieren.',
        ar: 'بعد أن أكل، خرج في نزهة.',
        order: 'nachdem: الفعل في النهاية',
      },
      {
        de: 'Nachdem sie angekommen ist, ruft sie uns an.',
        ar: 'بعد أن وصلت، تتصل بنا.',
        order: 'Perfekt في التابعة، Präsens في الرئيسية',
      },
    ],
    contrasts: [
      {
        other: 'bevor',
        diff: 'bevor تعكس الاتجاه: الرئيسية قبل التابعة.',
      },
      {
        other: 'als',
        diff: 'als تشير إلى الحدث نفسه؛ nachdem تشير إلى ما وقع قبله.',
      },
    ],
    mistakes: [
      {
        wrong: 'Nachdem ich gefrühstückt habe, ging ich los.',
        right: 'Nachdem ich gefrühstückt hatte, ging ich los.',
        why: 'nachdem يتطلب زمنًا سابقًا للجملة الرئيسية. مع ماضٍ في الرئيسية، تكون التابعة عادةً في Plusquamperfekt.',
      },
    ],
    note: 'مع الرئيسية في المضارع أو المستقبل، تأتي التابعة في Perfekt: Nachdem er angekommen ist, ruft er an.',
  },
  {
    id: 'bis',
    lemma: 'bis',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'A2',
    gloss: 'حتى: نهاية فترة',
    job: 'تحدد اللحظة التي تنتهي عندها فترة الفعل الرئيسي.',
    logic: 'علاقة حدّ زمني نهائي: الرئيسية تستمر إلى أن تتحقق التابعة.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين. وإذا تقدمت الجملة التابعة، فاصلة بعدها.',
    examples: [
      {
        de: 'Warte hier, bis ich zurückkomme.',
        ar: 'انتظر هنا حتى أعود.',
        order: 'bis: الفعل في النهاية',
      },
      {
        de: 'Wir bleiben, bis der Regen aufhört.',
        ar: 'نبقى حتى يتوقف المطر.',
        order: 'نهاية فترة ممتدة',
      },
    ],
    contrasts: [
      {
        other: 'bevor',
        diff: 'bevor نقطة سابقة؛ bis نهاية فترة ممتدة.',
      },
      {
        other: 'bis zu',
        diff: 'bis مع الاسم تأخذ حالة النصب غالبًا بلا حرف إضافي: bis morgen / bis nächste Woche. أما الحدود مثل «حتى المساء» فتأتي bis zu + Dativ: bis zum Abend. وبصفتها أداة ربط تأخذ bis جملة كاملة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Warte, bis ich komme zurück.',
        right: 'Warte, bis ich zurückkomme.',
        why: 'الفعل المنفصل يعود كاملًا إلى نهاية الجملة التابعة: zurückkommen.',
      },
    ],
    note: 'لا تخلط bis أداة الربط بـ bis حرف الجر: bis morgen / bis zum Bahnhof.',
  },
  {
    id: 'seitdem',
    lemma: 'seitdem',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'B1',
    gloss: 'منذ أن',
    job: 'تربط نقطة بداية في الماضي بحالة مستمرة حتى الآن.',
    logic: 'علاقة بداية فترة ممتدة إلى الحاضر.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Seitdem er hier wohnt, lernt er Deutsch.',
        ar: 'منذ أن يسكن هنا، يتعلم الألمانية.',
        order: 'seitdem: الفعل في النهاية',
      },
      {
        de: 'Seitdem sie umgezogen ist, sehen wir sie selten.',
        ar: 'منذ أن انتقلت، نادرًا ما نراها.',
        order: 'حالة مستمرة حتى الآن',
      },
    ],
    contrasts: [
      {
        other: 'seit',
        diff: 'كلتاهما تفتحان جملة لبداية فترة مستمرة حتى الآن؛ seitdem أكثر توكيدًا للربط بما سبق وقد تعمل ظرفًا مستقلًا، وseit أخف وأشيع.',
      },
      {
        other: 'seid',
        diff: 'seid فعل sein مع أنتم: ihr seid. لا تخلطه بـ seit/seitdem الزمنية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Seitdem ich hier wohne, ich lerne Deutsch.',
        right: 'Seitdem ich hier wohne, lerne ich Deutsch.',
        why: 'بعد الجملة التابعة المتقدمة يبدأ الفعل المصرّف الجملة الرئيسية.',
      },
    ],
    note: 'الزمن الغالب: التابعة في المضارع أو Perfekt، والرئيسية في المضارع أو Perfekt بحسب المقصود.',
  },
  {
    id: 'sobald',
    lemma: 'sobald',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'B1',
    gloss: 'حالما',
    job: 'تربط حدثًا يبدأ فور تحقق حدث آخر.',
    logic: 'علاقة تعاقب فوري: لا فجوة زمنية ملحوظة بين الحدثين.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Sobald er ankommt, rufen wir an.',
        ar: 'حالما يصل، نتصل.',
        order: 'sobald: الفعل في النهاية',
      },
      {
        de: 'Sobald du fertig bist, können wir gehen.',
        ar: 'حالما تنتهي، يمكننا الذهاب.',
        order: 'تعاقب فوري بين حدثين',
      },
    ],
    contrasts: [
      {
        other: 'wenn',
        diff: 'wenn أوسع وتصلح للشرط والتكرار؛ sobald تؤكد الفورية.',
      },
      {
        other: 'bis',
        diff: 'bis نهاية مدة؛ sobald بداية فورية لحدث جديد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Sobald er kommt an, rufen wir an.',
        right: 'Sobald er ankommt, rufen wir an.',
        why: 'في الجملة التابعة يعود الفعل المنفصل كاملًا إلى النهاية: ankommen.',
      },
    ],
    note: 'لا تخلط sobald بـ so bald («قريبًا جدًا»)؛ الكتابة المنفصلة تعني معنى آخر.',
  },
  {
    id: 'solange',
    lemma: 'solange',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'B1',
    gloss: 'طالما',
    job: 'تربط مدة استمرار فعل رئيسي بشرط زمني مستمر.',
    logic: 'علاقة تزامن ممتد: الرئيسية مستمرة ما دامت التابعة قائمة.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Solange du hier bist, bin ich ruhig.',
        ar: 'طالما أنت هنا، أنا مطمئن.',
        order: 'solange: الفعل في النهاية',
      },
      {
        de: 'Solange es nicht regnet, können wir draußen sitzen.',
        ar: 'طالما لا تمطر، يمكننا الجلوس خارجًا.',
        order: 'شرط زمني مستمر',
      },
    ],
    contrasts: [
      {
        other: 'während',
        diff: 'während تصف التزامن وحده؛ solange تربط استمرار الرئيسية باستمرار التابعة.',
      },
      {
        other: 'bis',
        diff: 'solange فترة مفتوحة؛ bis نهاية محددة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Solange du hier bist, ich bin ruhig.',
        right: 'Solange du hier bist, bin ich ruhig.',
        why: 'الجملة التابعة المتقدمة تفرض انقلابًا في الرئيسية: الفعل أولًا.',
      },
    ],
    note: 'solange لا تعني «طويلًا» (lange)، بل «ما دام». لا تخلط بينهما في الكتابة.',
  },
  {
    id: 'falls',
    lemma: 'falls',
    kind: 'subordinating',
    relation: 'conditional',
    level: 'B1',
    gloss: 'في حال: شرط محتمل',
    job: 'تفتح شرطًا محتملًا قد لا يتحقق، وغالبًا أقل يقينًا من wenn.',
    logic: 'علاقة شرط احتمالي، تُطرح كاحتياط أو احتمال لا كأساس مؤكد.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Falls es regnet, bleiben wir zu Hause.',
        ar: 'في حال أمطرت، نبقى في البيت.',
        order: 'falls: الفعل في النهاية',
      },
      {
        de: 'Falls du Hilfe brauchst, ruf mich an.',
        ar: 'إن احتجت مساعدة، اتصل بي.',
        order: 'شرط احتمالي',
      },
    ],
    contrasts: [
      {
        other: 'wenn',
        diff: 'wenn أوسع وتصلح للشرط المتكرر والزمني؛ falls أضيق وأكثر تحفظًا.',
      },
      {
        other: 'ob',
        diff: 'ob سؤال غير مباشر، وfalls شرط. لا تخلط بينهما في الكتابة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Falls es regnet, wir bleiben zu Hause.',
        right: 'Falls es regnet, bleiben wir zu Hause.',
        why: 'الجملة الشرطية المتقدمة تفرض انقلابًا في الرئيسية: الفعل المصرّف أولًا.',
      },
    ],
    note: 'falls مناسبة للتحذير أو الاحتياط: Falls du dich verspätest, gib mir Bescheid.',
  },
  {
    id: 'indem',
    lemma: 'indem',
    kind: 'subordinating',
    relation: 'modal',
    level: 'B1',
    gloss: 'بأن: وسيلة أو طريقة',
    job: 'تشرح الوسيلة أو الطريقة التي يتحقق بها الفعل الرئيسي.',
    logic: 'علاقة أسلوب ووسيلة: الجملة التابعة تجيب عن «كيف؟» أو «بأي وسيلة؟».',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Du lernst Deutsch, indem du jeden Tag übst.',
        ar: 'تتعلم الألمانية بأن تتمرن كل يوم.',
        order: 'indem: الفعل في النهاية',
      },
      {
        de: 'Sie beruhigte ihn, indem sie leise sprach.',
        ar: 'هدّأته بأن تحدثت بهدوء.',
        order: 'وسيلة تحقق الفعل الرئيسي',
      },
    ],
    contrasts: [
      {
        other: 'dadurch, dass',
        diff: 'dadurch, dass توكيد صريح للوسيلة، وindem أخف وأكثر اندماجًا في الجملة.',
      },
      {
        other: 'damit',
        diff: 'damit غرض وهدف، وindem وسيلة وطريقة. الهدف قد يتحقق أو لا، أما الوسيلة فتصف كيف تحقق.',
      },
    ],
    mistakes: [
      {
        wrong: 'Du lernst, indem du übst jeden Tag.',
        right: 'Du lernst, indem du jeden Tag übst.',
        why: 'في الجملة التابعة يأتي الفعل المصرّف في النهاية بعد الظرف.',
      },
    ],
    note: 'indem تفترض عادةً فاعلًا واحدًا للجملتين. إذا اختلف الفاعل، قد تحتاج dadurch, dass أو تركيبًا آخر.',
  },
  {
    id: 'ohne-dass',
    lemma: 'ohne dass',
    kind: 'subordinating',
    relation: 'modal',
    level: 'B1',
    gloss: 'دون أن: غياب حدث مصاحب',
    job: 'تنفي حدثًا متوقعًا مصاحبًا للفعل الرئيسي، وغالبًا بفاعل مختلف.',
    logic: 'علاقة أسلوب بالنفي: ما لم يحدث بالتوازي مع الحدث الرئيسي.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Er ging, ohne dass ich es merkte.',
        ar: 'ذهب دون أن ألاحظ.',
        order: 'ohne dass: الفعل في النهاية',
      },
      {
        de: 'Sie löste die Aufgabe, ohne dass jemand half.',
        ar: 'حلّت المهمة دون أن يساعد أحد.',
        order: 'فاعلان مختلفان',
      },
    ],
    contrasts: [
      {
        other: 'ohne … zu',
        diff: 'إذا اتحد الفاعل: Er ging, ohne zu grüßen. مع فاعل مختلف يبقى ohne dass.',
        example: {
          de: 'Er ging, ohne zu grüßen.',
          ar: 'ذهب دون أن يسلّم.',
          order: 'مصدر مع zu بلا جملة',
        },
      },
      {
        other: 'damit',
        diff: 'damit غرض إيجابي؛ ohne dass غياب حدث متوقع.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er ging, ohne dass ich merkte es.',
        right: 'Er ging, ohne dass ich es merkte.',
        why: 'الفعل المصرّف في نهاية الجملة التابعة، والمفعول قبله.',
      },
    ],
    note: 'مع الفاعل نفسه يُستعمل ohne … zu. وdamit تركيب غرضي إيجابي؛ يقابله ohne dass حين يُنفى حدوث غرض أو نتيجة متوقعة، وليس في كل استعمالات ohne dass (مثل: Er ging, ohne dass ich es merkte).',
  },
  {
    id: 'anstatt-dass',
    lemma: 'anstatt dass',
    kind: 'subordinating',
    relation: 'modal',
    level: 'B1',
    gloss: 'بدلًا من أن',
    job: 'تعلن أن الجملة التابعة بديل لم يحدث، بينما حدث الفعل الرئيسي.',
    logic: 'علاقة استبدال: فعلان متبادلان، أحدهما وقع والآخر كان بديلًا متوقعًا.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة. وإذا تقدمت، يأتي فعل الرئيسية ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة المتقدمة.',
    examples: [
      {
        de: 'Anstatt dass du hilfst, siehst du fern.',
        ar: 'بدلًا من أن تساعد، تشاهد التلفاز.',
        order: 'anstatt dass: الفعل في النهاية',
      },
      {
        de: 'Sie ging einkaufen, anstatt dass er kochte.',
        ar: 'ذهبت للتسوق بدلًا من أن يطبخ هو.',
        order: 'فاعلان مختلفان',
      },
    ],
    contrasts: [
      {
        other: 'anstatt … zu',
        diff: 'مع الفاعل نفسه: Anstatt zu helfen, sieht er fern. مع فاعل مختلف يبقى anstatt dass.',
        example: {
          de: 'Anstatt zu helfen, sieht er fern.',
          ar: 'بدلًا من أن يساعد، يشاهد التلفاز.',
          order: 'مصدر مع zu، فاعل واحد',
        },
      },
      {
        other: 'statt',
        diff: 'statt حرف جر مع اسم (statt eines Autos)؛ anstatt dass مع جملة كاملة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Anstatt dass du hilfst, du siehst fern.',
        right: 'Anstatt dass du hilfst, siehst du fern.',
        why: 'الجملة التابعة المتقدمة تفرض انقلابًا في الرئيسية: الفعل المصرّف أولًا.',
      },
    ],
    note: 'statt dass بديل مسموح، و«anstatt dass» أوضح في الكتابة الرسمية.',
  },
  {
    id: 'als-ob',
    lemma: 'als ob',
    kind: 'subordinating',
    relation: 'comparative',
    level: 'B1',
    gloss: 'كأنّ: مقارنة غير واقعية',
    job: 'تفتح جملة مقارنة تفترض أمرًا غير حقيقي أو مشكوكًا فيه.',
    logic: 'علاقة مقارنة افتراضية: التصرف أو الحال يشبه شيئًا غير محقق.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة مع als ob. وبديلها als + Konjunktiv II يأتي بترتيب ثانٍ: ..., als wäre er krank.',
    punctuation: 'فاصلة قبل الجملة المقارنة. ولا فاصلة إذا كان التركيب قصيرًا جدًا وغير جملة.',
    examples: [
      {
        de: 'Er tut, als ob er krank wäre.',
        ar: 'يتصرف كأنه مريض.',
        order: 'als ob: الفعل في النهاية',
      },
      {
        de: 'Sie sieht aus, als ob sie nicht geschlafen hätte.',
        ar: 'تبدو كأنها لم تنم.',
        order: 'Konjunktiv II في التابعة',
      },
    ],
    contrasts: [
      {
        other: 'als wenn',
        diff: 'als wenn بديل شائع في الكلام، والمعنى واحد، مع الفعل في النهاية أيضًا.',
      },
      {
        other: 'als + Konjunktiv II',
        diff: 'يمكن حذف ob: Er tut, als wäre er krank. هنا الفعل ثانٍ بعد als، لا في النهاية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er tut, als ob er ist krank.',
        right: 'Er tut, als ob er krank wäre.',
        why: 'في المقارنة الافتراضية يأتي الفعل في النهاية، ويشيع Konjunktiv II؛ ويجوز أيضًا Konjunktiv I.',
      },
    ],
    note: 'الفرق بين als ob وals: als ob يفتح جملة بفعل في النهاية؛ als + Konjunktiv II يعطي ترتيبًا ثانيًا. كلاهما يفترض غير الواقع.',
  },
]
