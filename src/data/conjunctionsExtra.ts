import type { Conjunction } from '../lib/conjunctionTypes'

/**
 * The connectors the A1–B2 shelf was missing. Each one answers a question the
 * existing list could not: adding a second item (sowie), a starting point in
 * time (seit, ehe), an equality (wie), a place (wo), a contrast (wohingegen), a
 * justification (zumal) or a consequence that blocks the result (als dass).
 */
export const EXTRA_CONJUNCTIONS: Conjunction[] = [
  {
    id: 'sowie',
    lemma: 'sowie',
    kind: 'coordinating',
    relation: 'additive',
    level: 'A2',
    gloss: 'وكذلك، أو بالإضافة إلى',
    job: 'تضيف عنصرًا أو بندًا إلى ما قبله في قائمة أو تعليمات، بلا أن تغيّر ترتيب الكلمات.',
    logic: 'علاقة إضافة: الطرف الثاني يُضاف إلى الأول، وغالبًا في السياق الرسمي أو المكتوب.',
    order: 'في معنى الإضافة: أداة تنسيق لا تفتح جملة تابعة؛ الفعل يبقى في الموضع الثاني بعدها، مثل und.',
    punctuation: 'فاصلة اختيارية قبلها في القوائم الطويلة، ولا فاصلة إلزامية بعدها.',
    note: 'sowie تأتي أيضًا أداة ربط تابعة بمعنى sobald: Sowie er ankommt, rufen wir an. وهناك يذهب الفعل المصرّف إلى نهاية الجملة التابعة.',
    examples: [
      {
        de: 'Bitte bringen Sie den Ausweis sowie zwei Fotos mit.',
        ar: 'يرجى إحضار الهوية وكذلك صورتين.',
        order: 'sowie: الفعل ثانٍ، والجملة مستمرة',
      },
      {
        de: 'Wir besuchen Museen sowie kleine Galerien.',
        ar: 'نزور المتاحف وكذلك المعارض الصغيرة.',
        order: 'sowie تربط مفعولين في الجملة نفسها',
      },
    ],
    contrasts: [
      {
        other: 'und',
        diff: 'und إضافة يومية عامة؛ sowie أكثر رسمية وتكثر في القوائم والتعليمات المكتوبة.',
      },
      {
        other: 'sowohl … als auch',
        diff: 'sowohl … als auch تؤكد الطرفين معًا؛ sowie تضيف عنصرًا بلا تأكيد مزدوج.',
      },
    ],
    mistakes: [
      {
        wrong: 'Bitte bringen Sie den Ausweis sowie bringen Sie zwei Fotos mit.',
        right: 'Bitte bringen Sie den Ausweis sowie zwei Fotos mit.',
        why: 'sowie أداة تنسيق تضيف عنصرًا إلى الجملة نفسها، ولا تعيد الفعل في جملة ثانية.',
      },
    ],
  },
  {
    id: 'seit',
    lemma: 'seit',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'A2',
    gloss: 'منذ أن، أو منذ',
    job: 'تفتح جملة تابعة تحدد بداية فترة ما زالت مستمرة حتى الآن.',
    logic: 'علاقة زمنية مفتوحة: الحدث في الجملة الرئيسية بدأ في الماضي ويستمر في الحاضر.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., seit er in Berlin wohnt. وفي الجملة الرئيسية يبقى الفعل ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة إذا تقدمت.',
    examples: [
      {
        de: 'Seit er in Berlin wohnt, fährt er jeden Tag Fahrrad.',
        ar: 'منذ أن يسكن في برلين، يركب الدراجة كل يوم.',
        order: 'seit: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Ich lerne Deutsch, seit ich hier arbeite.',
        ar: 'أتعلم الألمانية منذ أن أعمل هنا.',
        order: 'seit: الفعل في نهاية الجملة التابعة',
      },
    ],
    contrasts: [
      {
        other: 'seitdem',
        diff: 'seitdem تؤكد الربط بين حدثين وتربط الجملتين بقوة أكبر؛ seit تحدد بداية الفترة وحدها.',
      },
      {
        other: 'vor',
        diff: 'vor + Dativ تحدد نقطة قبل الآن؛ seit تحدد بداية فترة مستمرة حتى الآن.',
      },
    ],
    mistakes: [
      {
        wrong: 'Seit ich bin hier, habe ich viele Freunde.',
        right: 'Seit ich hier bin, habe ich viele Freunde.',
        why: 'seit من أدوات الربط التابعة، فيجب أن يقع الفعل المصرّف في نهاية الجملة التابعة.',
      },
    ],
  },
  {
    id: 'wie',
    lemma: 'wie',
    kind: 'subordinating',
    relation: 'comparative',
    level: 'A2',
    gloss: 'كما، أو مثلما',
    job: 'تفتح جملة تابعة للمقارنة أو للمطابقة، أو تقدم معلومة معروفة قبل الجملة الرئيسية.',
    logic: 'علاقة مقارنة أو مطابقة: الطرفان متساويان في الصفة أو الحال، لا متفاضلان.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., wie du weißt. وفي المقارنة يبقى الفعل في النهاية.',
    punctuation: 'فاصلة قبل الجملة التابعة، وفاصلة بعدها إذا تقدمت.',
    examples: [
      {
        de: 'Er ist so groß, wie sein Bruder ist.',
        ar: 'هو بطول أخيه تمامًا.',
        order: 'wie: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Wie du weißt, beginnt der Kurs morgen.',
        ar: 'كما تعلم، تبدأ الدورة غدًا.',
        order: 'wie: الجملة التابعة أولًا، ثم فعل الرئيسية ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'als',
        diff: 'als للمقارنة بين طرفين مختلفين بعد صيغة المقارنة؛ wie للمطابقة بين طرفين متساويين.',
      },
      {
        other: 'wann',
        diff: 'wann أداة استفهام عن الزمن؛ wie للمقارنة أو للمطابقة، لا للسؤال عن الوقت.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er ist größer wie sein Bruder.',
        right: 'Er ist größer als sein Bruder.',
        why: 'بعد صيغة المقارنة (größer) نستخدم als لا wie؛ wie تصلح للمطابقة: so groß wie.',
      },
    ],
  },
  {
    id: 'wo',
    lemma: 'wo',
    kind: 'subordinating',
    relation: 'local',
    level: 'A2',
    gloss: 'حيث، أو في المكان الذي',
    job: 'تفتح جملة تابعة تحدد المكان، أو تضيف تعليقًا على الجملة كلها في الكلام اليومي.',
    logic: 'علاقة مكانية: الجملة التابعة تحدد المكان الذي تشير إليه الرئيسية.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., wo die Straße endet. وفي الجملة الرئيسية يبقى الفعل ثانيًا.',
    punctuation: 'فاصلة قبل الجملة التابعة، وفاصلة بعدها إذا تقدمت.',
    examples: [
      {
        de: 'Ich wohne dort, wo die Straße endet.',
        ar: 'أسكن حيث ينتهي الشارع.',
        order: 'wo: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Wo ich herkomme, regnet es oft.',
        ar: 'في المكان الذي أتيت منه، تمطر كثيرًا.',
        order: 'wo: الجملة التابعة أولًا، ثم فعل الرئيسية ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'wann',
        diff: 'wo للسؤال عن المكان أو ربطه؛ wann للسؤال عن الزمن. لا تخلط بينهما.',
      },
      {
        other: 'dass',
        diff: 'dass تفتح جملة مكملة بلا معنى مكاني؛ wo تضيف تحديد المكان.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich wohne dort, wo endet die Straße.',
        right: 'Ich wohne dort, wo die Straße endet.',
        why: 'wo أداة ربط تابعة، فالفعل المصرّف يقع في نهاية الجملة التابعة.',
      },
    ],
  },
  {
    id: 'ehe',
    lemma: 'ehe',
    kind: 'subordinating',
    relation: 'temporal',
    level: 'B1',
    gloss: 'قبل أن',
    job: 'تفتح جملة تابعة لحدث يسبق حدثًا آخر، بنبرة أدبية أو رسمية أكثر من bevor.',
    logic: 'علاقة زمنية: الجملة التابعة تحدث أولًا، ثم تأتي الجملة الرئيسية.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., ehe wir gehen. وفي الرئيسية يبقى الفعل ثانيًا.',
    punctuation: 'فاصلة بين الجملتين، وفاصلة بعد الجملة التابعة إذا تقدمت.',
    examples: [
      {
        de: 'Ehe wir gehen, räumen wir die Küche auf.',
        ar: 'قبل أن نذهب، نرتب المطبخ.',
        order: 'ehe: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Überlege gut, ehe du unterschreibst.',
        ar: 'فكّر جيدًا قبل أن توقّع.',
        order: 'ehe: الفعل في نهاية الجملة التابعة',
      },
    ],
    contrasts: [
      {
        other: 'bevor',
        diff: 'bevor هي الخيار اليومي الشائع؛ ehe أكثر أدبية أو رسمية في الكلام المكتوب.',
      },
      {
        other: 'nachdem',
        diff: 'nachdem للحدث اللاحق؛ ehe للحدث السابق. اتجاه الزمن معاكس.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ehe du gehst, du musst noch bezahlen.',
        right: 'Ehe du gehst, musst du noch bezahlen.',
        why: 'بعد الجملة التابعة في أول الجملة، يأتي الفعل المصرّف للرئيسية قبل الفاعل.',
      },
    ],
  },
  {
    id: 'wohingegen',
    lemma: 'wohingegen',
    kind: 'subordinating',
    relation: 'adversative',
    level: 'B2',
    gloss: 'في حين أن، أو بينما',
    job: 'تفتح جملة تابعة تقابل بين حالتين أو موقفين مقارنةً صريحة.',
    logic: 'علاقة تضاد ومقابلة: الجملة الثانية تعارض الأولى أو توازنها في الوصف.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., wohingegen die Kosten steigen. وفي الرئيسية يبقى الفعل ثانيًا.',
    punctuation: 'فاصلة قبل الجملة التابعة.',
    note: 'تكثر في النصوص التحليلية والتقارير.',
    examples: [
      {
        de: 'Die Mieten steigen, wohingegen die Löhne kaum wachsen.',
        ar: 'ترتفع الإيجارات، في حين أن الأجور تكاد لا تنمو.',
        order: 'wohingegen: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Er arbeitet gern im Team, wohingegen sie lieber allein plant.',
        ar: 'يحب العمل في فريق، في حين أنها تفضل التخطيط وحدها.',
        order: 'wohingegen: الفعل في نهاية الجملة التابعة',
      },
    ],
    contrasts: [
      {
        other: 'aber',
        diff: 'aber تنسق جملتين مستقلتين بفعل ثانٍ؛ wohingegen تُخضع الجملة وتنقل الفعل إلى النهاية.',
      },
      {
        other: 'während',
        diff: 'während قد تكون زمنية أو مقابلة؛ wohingegen مقابلة صريحة ولا تفيد الزمن.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Mieten steigen, wohingegen die Löhne wachsen kaum.',
        right: 'Die Mieten steigen, wohingegen die Löhne kaum wachsen.',
        why: 'wohingegen أداة تابعة، فيجب أن يقع الفعل المصرّف في نهاية الجملة التابعة.',
      },
    ],
  },
  {
    id: 'zumal',
    lemma: 'zumal',
    kind: 'subordinating',
    relation: 'causal',
    level: 'B2',
    gloss: 'خاصةً أن، أو لا سيما أن',
    job: 'تفتح جملة تابعة تقدم سببًا إضافيًا يقوّي الحكم السابق.',
    logic: 'علاقة سبب مع تعزيز: السبب الثاني يزيد قوة السبب الأول ولا يستبدله.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., zumal er kaum Zeit hat. وفي الرئيسية يبقى الفعل ثانيًا.',
    punctuation: 'فاصلة قبل الجملة التابعة، وغالبًا فاصلة بعدها إذا تقدمت.',
    examples: [
      {
        de: 'Wir sollten früher losfahren, zumal der Verkehr dichter wird.',
        ar: 'ينبغي أن ننطلق مبكرًا، خاصةً أن الحركة تزداد كثافة.',
        order: 'zumal: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Das Angebot ist attraktiv, zumal es zeitlich begrenzt ist.',
        ar: 'العرض جاذب، لا سيما أنه محدود زمنيًا.',
        order: 'zumal: الفعل في نهاية الجملة التابعة',
      },
    ],
    contrasts: [
      {
        other: 'weil',
        diff: 'weil تقدم السبب الأساسي؛ zumal تضيف سببًا معززًا إلى حكم مذكور قبله.',
      },
      {
        other: 'obwohl',
        diff: 'obwohl تقدم سببًا معاكسًا للتوقع؛ zumal تقدم سببًا مؤيدًا للحكم.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wir fahren früher, zumal es wird voll.',
        right: 'Wir fahren früher, zumal es voll wird.',
        why: 'zumal أداة تابعة، فالفعل المصرّف في نهاية الجملة التابعة.',
      },
    ],
  },
  {
    id: 'als-dass',
    lemma: 'als dass',
    kind: 'subordinating',
    relation: 'consecutive',
    level: 'B2',
    gloss: 'لدرجة أن لا…، في تركيب «أكثر من أن»',
    job: 'تفتح جملة تابعة تنفي نتيجة ممكنة بعد صفة أو ظرف يفيد المبالغة، غالبًا مع zu.',
    logic: 'علاقة نتيجة ممتنعة: الدرجة عالية إلى حد لا يسمح بالنتيجة المذكورة.',
    order: 'الفعل المصرّف في نهاية الجملة التابعة: ..., als dass wir noch beginnen könnten. والتركيب يبدأ غالبًا بـzu + صفة.',
    punctuation: 'فاصلة قبل als dass، والتركيب كله جملة واحدة ممتدة.',
    examples: [
      {
        de: 'Es ist zu spät, als dass wir noch anfangen könnten.',
        ar: 'الوقت متأخر جدًا بحيث لا يمكننا أن نبدأ الآن.',
        order: 'als dass: الفعل في نهاية الجملة التابعة',
      },
      {
        de: 'Er ist zu müde, als dass er noch Auto fahren sollte.',
        ar: 'هو متعب جدًا بحيث لا ينبغي أن يقود السيارة الآن.',
        order: 'als dass: الفعل في نهاية الجملة التابعة',
      },
    ],
    contrasts: [
      {
        other: 'sodass',
        diff: 'sodass تقدم نتيجة حاصلة؛ als dass تقدم نتيجة ممتنعة بعد درجة مبالغ فيها.',
      },
      {
        other: 'damit',
        diff: 'damit تقدم هدفًا مرغوبًا؛ als dass تنفي نتيجة ممكنة بسبب المبالغة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Es ist zu spät, als dass wir können noch anfangen.',
        right: 'Es ist zu spät, als dass wir noch anfangen könnten.',
        why: 'als dass تابعة، فالفعل المصرّف في نهاية الجملة، والتركيب المعتاد مع könnte.',
      },
    ],
  },
]
