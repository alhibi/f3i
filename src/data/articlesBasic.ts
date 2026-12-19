import type { ArticleCategory } from '../lib/articleTypes'

export const DEFINITE_ARTICLE: ArticleCategory = {
  id: 'definite',
  de: 'Bestimmter Artikel',
  ar: 'أداة التعريف',
  short: 'تعريف',
  level: 'A1',
  gloss: 'der/die/das: تحدد شيئاً معروفاً أو فريداً، وتحمل الجنس والعدد والحالة نيابة عن الاسم.',
  job: 'تجعل الاسم معروفاً للمستمع: إما لأنه ذُكر قبلاً، أو لأنه فريد في السياق، أو لأنه محدد بصفة أو جملة. وهي التي تحمل علامة الجنس والعدد والحالة، لأن الاسم نفسه لا يحمل علامة الحالة غالباً (إلا في الجمع والمضاف إليه وفي المذكر الضعيف).',
  core: 'الحالة من وظيفة الاسم في الجملة، والجنس والعدد من الاسم نفسه؛ الأداة تجمع القرارين في كلمة واحدة.',
  intro:
    'لا تحفظ der وdie وdas كثلاث كلمات. احفظها كجدول واحد: أربع حالات في أربعة أعمدة. المفتاح أن الاسم يحدد العمود (مذكر/مؤنث/محايد/جمع)، والجملة تحدد الصف (فاعل/مفعول/مجرور/مضاف إليه). لذلك قد يحمل الاسم نفسه أكثر من شكل: der Mann، den Mann، dem Mann، des Mannes.',
  caseLogic:
    'الفاعل der، المفعول المباشر den، المفعول غير المباشر أو ما بعد حرف جر Dativ هو dem، والمضاف إليه des. في الجمع: die/die/den/der، مع نون في الداتيف غالباً (den Kindern؛ ولا تُزاد إذا انتهى الجمع بـ-n أو -s: den Frauen، den Autos) و-س أو -es في المضاف إليه المفرد المذكر والمحايد (des Mannes، des Kindes).',
  agreement:
    'der للمذكر، die للمؤنث والجمع، das للمحايد. الجنس نحوي لا دلالي: das Mädchen محايد لأن -chen تصغير، وder Löffel مذكر بلا سبب دلالي. لا تستنتج الجنس من المعنى، بل من الاسم نفسه.',
  position:
    'قبل الاسم مباشرة، وقد تفصل بينهما صفة أو عدد: der gute Wein، die zwei Kinder. لا تسبق ضميراً ولا فعلاً، ولا تجتمع مع أداة تعريف أخرى.',
  use:
    'المعروف من السياق، والفريد (die Sonne، der Himmel)، والجنس كله (Der Hund ist ein Haustier)، والاسم المحدد بصفة (der beste Film) أو بجملة موصولة (der Mann, der dort steht)، والأسماء التي تأخذ أداة تعريف بحكم العادة (die Schweiz، der Iran).',
  forms: [
    'der',
    'die',
    'das',
    'den',
    'dem',
    'des',
    'die',
    'den',
    'der',
  ],
  tables: [
    {
      id: 'definite-paradigm',
      title: 'تصريف أداة التعريف كاملاً',
      de: 'Bestimmter Artikel: der, die, das',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'لاحظ ثبات المؤنث في Nominativ وAkkusativ (die)، وتغيّر المذكر (der ← den). جمع الداتيف den يحتاج نوناً على الاسم غالباً: den Kindern، den Männern؛ ولا تُزاد إذا كان الجمع منتهياً بـ-n أو -s: den Frauen، den Autos. والمضاف إليه المفرد المذكر والمحايد يحتاج -س أو -es: des Mannes، des Kindes.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['der', 'die', 'das', 'die'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['den', 'die', 'das', 'die'] },
        { label: 'Dativ', cells: ['dem', 'der', 'dem', 'den'] },
        { label: 'Genitiv', cells: ['des', 'der', 'des', 'der'] },
      ],
    },
    {
      id: 'definite-in-sentence',
      title: 'الأداة داخل الجملة',
      de: 'Kasus und Funktion',
      columns: ['الحالة', 'الوظيفة', 'مثال'],
      note:
        'غيّر الفعل أو حرف الجر تتغير الأداة، ويبقى الاسم والجنس كما هما. هذا هو الاختبار العملي: اسأل عن وظيفة الاسم، لا عن شكله السابق.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['الفاعل', 'Der Mann liest.'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['المفعول المباشر', 'Ich sehe den Mann.'] },
        {
          label: 'Dativ',
          cells: ['المفعول غير المباشر', 'Ich helfe dem Mann.'],
        },
        {
          label: 'Genitiv',
          cells: ['المضاف إليه', 'das Auto des Mannes'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Der Mann wartet vor der Tür.',
      ar: 'الرجل ينتظر أمام الباب.',
      focus:
        'der الأولى أداة لمذكر فاعل، والثانية أداة لمؤنث بعد vor في Dativ. الشكل واحد والوظيفة مختلفة؛ الاسم هو الذي يحدد الجنس.',
    },
    {
      de: 'Ich sehe den Mann.',
      ar: 'أرى الرجل.',
      focus: 'المفعول المباشر بعد sehen يأخذ Akkusativ مذكر den.',
    },
    {
      de: 'Ich helfe dem Mann.',
      ar: 'أساعد الرجل.',
      focus: 'helfen يطلب Dativ، فتأخذ الأداة dem.',
    },
    {
      de: 'Das ist das Auto des Mannes.',
      ar: 'هذه سيارة الرجل.',
      focus: 'المضاف إليه des، والاسم يأخذ -s: des Mannes.',
    },
    {
      de: 'Die Kinder spielen im Garten.',
      ar: 'الأطفال يلعبون في الحديقة.',
      focus: 'die للجمع، وim اندماج in + dem؛ المكان يأخذ Dativ.',
    },
    {
      de: 'Der Hund ist ein Haustier.',
      ar: 'الكلب حيوان أليف.',
      focus: 'der هنا تمثل الجنس كله، لا كلباً بعينه.',
    },
    {
      de: 'Die Sonne scheint.',
      ar: 'الشمس مشرقة.',
      focus: 'اسم فريد في السياق، فيأخذ أداة التعريف دائماً.',
    },
    {
      de: 'Wir treffen die Kinder.',
      ar: 'نلتقي بالأطفال.',
      focus: 'جمع في Akkusativ يبقى die؛ لأن الجمع لا يفرّق بين Nominativ وAkkusativ.',
    },
  ],
  contrasts: [
    {
      other: 'der Mann / ein Mann',
      diff: 'der يشير إلى رجل معروف أو سبق ذكره، وein يقدم رجلاً جديداً غير محدد. الترجمة العربية قد تقول «الرجل» و«رجل» فقط، لكن الفرق في معرفة المستمع.',
      example: {
        de: 'Ich sehe den Mann. / Ich sehe einen Mann.',
        ar: 'أرى الرجل. / أرى رجلاً.',
        focus: 'الأول معروف، والثاني جديد. الحالة نفسها، والدرجة في التعريف مختلفة.',
      },
    },
    {
      other: 'der / der',
      diff: 'der قبل اسم أداة تعريف، وder بعد فاصلة وبداية جملة موصولة ضمير موصول. الشكل واحد، والوظيفة تحددها البنية.',
      example: {
        de: 'Der Mann, der dort steht, ist mein Lehrer.',
        ar: 'الرجل الذي يقف هناك أستاذي.',
        focus: 'der الأولى أداة، والثانية موصول فاعل داخل الجملة الموصولة.',
      },
    },
    {
      other: 'die (مفرد) / die (جمع)',
      diff: 'die نفسها للمؤنث المفرد وللجمع. الفعل والصفة يكشفان العدد: die Frau ist، لكن die Frauen sind.',
      example: {
        de: 'Die Frau ist müde. / Die Frauen sind müde.',
        ar: 'المرأة متعبة. / النساء متعبات.',
        focus: 'الأداة لا تحدد العدد وحدها؛ مطابقة الفعل هي الفيصل.',
      },
    },
    {
      other: 'des / dessen',
      diff: 'des أداة مضاف إليه تسبق اسماً: des Mannes. dessen ضمير موصول مضاف إليه يحل محل الاسم ويعود عليه: der Mann, dessen Auto…',
      example: {
        de: 'das Auto des Mannes / der Mann, dessen Auto neu ist',
        ar: 'سيارة الرجل / الرجل الذي سيارته جديدة',
        focus: 'des تحتاج اسماً بعدها، وdessen تفتح جملة موصولة.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich sehe der Mann.',
      right: 'Ich sehe den Mann.',
      why: 'sehen يطلب Akkusativ، والمذكر في Akkusativ den.',
    },
    {
      wrong: 'Ich helfe den Mann.',
      right: 'Ich helfe dem Mann.',
      why: 'helfen من أفعال Dativ، فالمذكر dem لا den.',
    },
    {
      wrong: 'Das Auto des Mann.',
      right: 'Das Auto des Mannes.',
      why: 'المضاف إليه المفرد المذكر يأخذ -s أو -es على الاسم نفسه.',
    },
    {
      wrong: 'Die Mädchen ist müde.',
      right: 'Das Mädchen ist müde.',
      why: 'Mädchen محايد بسبب -chen، رغم أن المعنى مؤنث.',
    },
    {
      wrong: 'Ich danke der Mann.',
      right: 'Ich danke dem Mann.',
      why: 'danken يطلب Dativ؛ الجنس مذكر، والحالة Dativ.',
    },
  ],
  pronoun: {
    kind: 'demonstrative',
    title: 'الضمائر الإشارية',
    reason:
      'der وحدها، بلا اسم بعدها، ضمير إشاري أو موصول: Der ist neu. الجدول المنفصل وحدوده في عائلة الإشارة.',
  },
}

export const INDEFINITE_ARTICLE: ArticleCategory = {
  id: 'indefinite',
  de: 'Unbestimmter Artikel',
  ar: 'أداة التنكير',
  short: 'تنكير',
  level: 'A1',
  gloss: 'ein/eine: تُدخل شيئاً غير محدد في الكلام، أو تعني «واحد من نوعه».',
  job: 'تقدّم اسماً جديداً لم يذكره المستمع من قبل، أو فرداً واحداً من فئة. لا جمع لها: في الجمع إما أن يقف الاسم بلا أداة (Äpfel)، أو تأخذ أداة نفي/ملكية (keine Äpfel، meine Äpfel).',
  core: 'ein لا يحمل نهاية في Nominativ المذكر والمحايد ولا في Akkusativ المحايد؛ لذلك لا يكشف الجنس وحده في هذه الخانات، بل تعمل الصفة عملها: ein guter Wein، ein gutes Bier. أما المؤنث فتظهر فيه النهاية: eine Stadt.',
  intro:
    'ein ليس «واحداً» فقط، بل هو الأداة التي تفتح اسماً جديداً. لذلك أول ذكر للاسم يأخذ ein، والذكر التالي يأخذ der: Ein Mann kommt. Der Mann trägt einen Hut. هذا الانتقال من التنكير إلى التعريف هو جوهر استعماله.',
  caseLogic:
    'einen للمذكر في Akkusativ، einem للمذكر والمحايد في Dativ، eines لهما في Genitiv. المؤنث eine/einer/einer، والمحايد ein/ein/einem/eines. لا يوجد ein في الجمع.',
  agreement:
    'المذكر ein، المؤنث eine، المحايد ein. في الجمع يسقط ein تماماً، ولا يعود إلا عبر kein أو possessive: keine Kinder، meine Kinder. الصفة بعد ein تأخذ النهاية المختلطة، لأن ein لا يحمل علامة كافية.',
  position:
    'قبل الاسم، وبعده الصفة إن وجدت: ein kleines Haus. لا تجتمع مع أداة تعريف أو إشارة: لا يقال ein der Mann ولا dieser ein Mann.',
  use:
    'أول ذكر (Ich habe ein Auto)، وفرد من فئة (Ein Hund bellt)، والمهن والجنسيات والديانات كمحمول (Er ist Lehrer / ein guter Lehrer)، وبعد es gibt (Es gibt einen Park)، وبمعنى العدد واحد (ein Buch, nicht zwei)، وفي التعجب (So ein Tag!).',
  forms: [
    'ein',
    'eine',
    'einen',
    'einem',
    'einer',
    'eines',
    'eins',
    'einer',
  ],
  tables: [
    {
      id: 'indefinite-paradigm',
      title: 'تصريف أداة التنكير',
      de: 'Unbestimmter Artikel: ein, eine, ein',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'الفراغات في الجدول ليست نقصاً في الحفظ، بل هي سبب وجود التصريف المختلط: حيث لا نهاية لـein، تأخذ الصفة نهاية قوية (ein guter Mann، ein gutes Buch). الجمع لا يعرف ein أصلاً.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['ein', 'eine', 'ein', '—'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['einen', 'eine', 'ein', '—'] },
        { label: 'Dativ', cells: ['einem', 'einer', 'einem', '—'] },
        { label: 'Genitiv', cells: ['eines', 'einer', 'eines', '—'] },
      ],
    },
    {
      id: 'indefinite-plural',
      title: 'ein في المفرد، وماذا في الجمع؟',
      de: 'Kein Plural mit ein',
      columns: ['النوع', 'المفرد', 'الجمع', 'القاعدة'],
      note:
        'إذا احتجت جمعاً غير معرف، احذف الأداة. وإذا احتجت نفياً أو ملكية، استخدم أداة الجمع المناسبة: keine، meine، diese.',
      rows: [
        {
          label: 'مذكر',
          cells: ['ein Apfel', 'Äpfel', 'لا جمع لـein؛ الاسم وحده يكفي.'],
          key: true,
        },
        {
          label: 'مؤنث',
          cells: ['eine Frau', 'Frauen', 'نفس القاعدة مع المؤنث.'],
        },
        {
          label: 'محايد',
          cells: ['ein Kind', 'Kinder', 'نفس القاعدة مع المحايد.'],
        },
        {
          label: 'نفي',
          cells: ['kein Apfel', 'keine Äpfel', 'النفي يحتفظ بأداة في الجمع.'],
        },
        {
          label: 'ملكية',
          cells: ['mein Apfel', 'meine Äpfel', 'الملكية كذلك تحتفظ بأداة.'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich brauche einen Stift.',
      ar: 'أحتاج قلماً.',
      focus: 'Stift مذكر، والمفعول المباشر يجعله Akkusativ: einen.',
    },
    {
      de: 'Das ist eine gute Idee.',
      ar: 'هذه فكرة جيدة.',
      focus: 'المؤنث Nominativ: eine، والصفة بعدها تأخذ -e.',
    },
    {
      de: 'Er ist ein guter Lehrer.',
      ar: 'هو أستاذ جيد.',
      focus: 'ein مذكر Nominativ بلا نهاية، فالصفة تحمل العلامة: guter.',
    },
    {
      de: 'Wir wohnen in einem kleinen Dorf.',
      ar: 'نسكن في قرية صغيرة.',
      focus: 'Dorf محايد بعد in في Dativ: einem، والصفة -en.',
    },
    {
      de: 'Es gibt einen Park in der Nähe.',
      ar: 'هناك منتزه قريب.',
      focus: 'es gibt يطلب Akkusativ، وPark مذكر: einen.',
    },
    {
      de: 'Ein Mann wartet draußen; der Mann trägt einen Hut.',
      ar: 'رجل ينتظر في الخارج؛ الرجل يلبس قبعة.',
      focus: 'الاسم الجديد أخذ ein، ثم صار معروفاً فأخذ der في الجملة التالية.',
    },
    {
      de: 'Sie hat ein Kind.',
      ar: 'لديها طفل.',
      focus: 'Kind محايد، والمفعول المباشر محايد لا يتغير: ein.',
    },
    {
      de: 'Ich möchte einen Kaffee, bitte.',
      ar: 'أريد فنجان قهوة، من فضلك.',
      focus: 'هنا ein بمعنى «واحد/فنجان»، لا مجرد تنكير.',
    },
  ],
  contrasts: [
    {
      other: 'ein / der',
      diff: 'ein يقدم معلومة جديدة، وder يشير إلى ما صار معروفاً. الأثر يظهر في الصفة: ein guter Wein (نهاية قوية) مقابل der gute Wein (نهاية ضعيفة).',
      example: {
        de: 'Da ist ein Wein. Der Wein ist gut.',
        ar: 'هناك نبيذ. النبيذ جيد.',
        focus: 'الانتقال من ein إلى der هو انتقال من الجديد إلى المعروف.',
      },
    },
    {
      other: 'ein / einer',
      diff: 'ein قبل اسم أداة، وeiner وحده ضمير يحل محل الاسم. الثاني يأخذ نهاية الضمير لا نهاية الأداة.',
      example: {
        de: 'Ich brauche einen Stift. / Ich brauche einen.',
        ar: 'أحتاج قلماً. / أحتاج واحداً.',
        focus: 'الاسم ظاهر في الأولى، محذوف في الثانية.',
      },
    },
    {
      other: 'ein / kein',
      diff: 'ein يثبت وجود فرد غير محدد، وkein ينفي وجوده. كلاهما يأخذ النهايات نفسها، لكن المعنى عكسياً.',
      example: {
        de: 'Ich habe ein Auto. / Ich habe kein Auto.',
        ar: 'لدي سيارة. / ليست لدي سيارة.',
        focus: 'نفس الاسم والحالة، وأداة مختلفة.',
      },
    },
    {
      other: 'ein / eins',
      diff: 'ein يسبق اسماً، وeins عدد مستقل أو ضمير عند العد أو عندما لا يتبع اسم. لا تكتب eins قبل اسم.',
      example: {
        de: 'Ich habe ein Buch. / Ich habe nur eins.',
        ar: 'لدي كتاب. / لدي واحد فقط.',
        focus: 'الاسم في الأولى، والعدد وحده في الثانية.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich brauche ein Stift.',
      right: 'Ich brauche einen Stift.',
      why: 'Stift مذكر، والمفعول المباشر Akkusativ، فالصيغة einen.',
    },
    {
      wrong: 'Er ist ein gute Lehrer.',
      right: 'Er ist ein guter Lehrer.',
      why: 'ein لا يحمل نهاية في Nominativ المذكر، فالصفة تأخذ -er.',
    },
    {
      wrong: 'Ich habe ein Bücher.',
      right: 'Ich habe Bücher.',
      why: 'لا يوجد ein مع الجمع؛ الاسم يقف بلا أداة.',
    },
    {
      wrong: 'In ein Haus wohnen wir.',
      right: 'In einem Haus wohnen wir.',
      why: 'in للمكان يطلب Dativ، وHaus محايد: einem.',
    },
    {
      wrong: 'Das ist eine guter Wein.',
      right: 'Das ist ein guter Wein.',
      why: 'Wein مذكر لا مؤنث؛ الجنس يحدد ein لا eine.',
    },
  ],
  pronoun: {
    kind: 'indefinite',
    title: 'ضمائر النكرة',
    reason:
      'einer/eine/eines وحدها ضمير نكرة، وeins عدد مستقل. جداولها وأمثلتها في عائلة النكرة.',
  },
}

export const NEGATIVE_ARTICLE: ArticleCategory = {
  id: 'negative',
  de: 'Negationsartikel',
  ar: 'أداة النفي',
  short: 'نفي',
  level: 'A1',
  gloss: 'kein/keine: تنفي وجود اسم نكرة أو اسماً بلا أداة، بمعنى «لا يوجد / ليس أي».',
  job: 'تنفي ما كان سيأخذ ein أو ما كان سيقف بلا أداة. فلا تقال لاسم معرفة، ولا لفعل أو صفة؛ هناك يأتي nicht. وهي تحمل نهايات ein-words نفسها التي تحملها ein وmein.',
  core: 'اختر kein إذا كان الاسم سيأخذ ein أو لا أداة، وnicht إذا كان الاسم معرفة أو كان النفي للفعل أو الصفة. العبرة بالأداة الأصلية، لا بنوع الجملة.',
  intro:
    'الخطأ الأكثر شيوعاً في النفي ليس صيغة kein، بل اختياره في الموضع الخطأ. «Ich habe nicht Zeit» تبدو ترجمة مباشرة لـ«ليس لديّ وقت»، لكن الألمانية تريد keine Zeit. السؤال قبل النفي: هل الاسم نكرة؟ إذا نعم، فلا مكان لـnicht.',
  caseLogic:
    'keinen للمذكر في Akkusativ، keinem للمذكر والمحايد في Dativ، keines لهما في Genitiv. المؤنث: keine (Nominativ/Akkusativ) وkeiner (Dativ/Genitiv)، والجمع: keine (Nominativ/Akkusativ) وkeinen (Dativ) وkeiner (Genitiv). الحالة تأتي من وظيفة العبارة الاسمية في الجملة كأي أداة أخرى.',
  agreement:
    'kein للمذكر، keine للمؤنث، kein للمحايد، keine للجمع. الجمع keine هو النفي الطبيعي للاسم بلا أداة: Ich habe keine Äpfel. لا تحذف kein في الجمع.',
  position:
    'قبل الاسم، وبعدها الصفة: kein gutes Buch. لا تجتمع مع ein ولا مع أداة تعريف، ولا تأتي بعد الاسم.',
  use:
    'نفي النكرة (Ich habe kein Auto)، ونفي الوجود (Es gibt keinen Aufzug)، والنفي القوي في الأمر (Keine Angst!)، ونفي الاسم غير المعدود (keine Zeit، kein Geld)، وفي الجمع حيث لا يوجد ein.',
  forms: [
    'kein',
    'keine',
    'keinen',
    'keinem',
    'keiner',
    'keines',
    'keiner',
  ],
  tables: [
    {
      id: 'negative-paradigm',
      title: 'تصريف أداة النفي',
      de: 'Negationsartikel: kein, keine, kein',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'kein يتبع ein-words، لا der-words: في Nominativ المذكر والمحايد لا نهاية، وفي Akkusativ المحايد لا نهاية. هذا يجعله شبيهاً بـein في الشكل، لكنه ينفي بدلاً من أن يقدم.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['kein', 'keine', 'kein', 'keine'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['keinen', 'keine', 'kein', 'keine'] },
        { label: 'Dativ', cells: ['keinem', 'keiner', 'keinem', 'keinen'] },
        { label: 'Genitiv', cells: ['keines', 'keiner', 'keines', 'keiner'] },
      ],
    },
    {
      id: 'negative-or-nicht',
      title: 'kein أم nicht؟',
      de: 'kein oder nicht',
      columns: ['الحالة', 'الأداة', 'مثال'],
      note:
        'قاعدة عملية: إذا وجدت ein أو فراغاً قبل الاسم، فاستخدم kein. وإذا وجدت der/die/das أو كان النفي على الفعل/الصفة، فاستخدم nicht. «nicht ein» ممكنة فقط للتوكيد بمعنى «ولا واحد».',
      rows: [
        {
          label: 'اسم نكرة',
          cells: ['kein', 'Ich habe kein Auto.'],
          key: true,
        },
        {
          label: 'اسم معرفة',
          cells: ['nicht', 'Ich habe das Auto nicht.'],
        },
        {
          label: 'فعل أو صفة',
          cells: ['nicht', 'Er arbeitet nicht. / Das ist nicht gut.'],
        },
        {
          label: 'جملة كاملة',
          cells: ['nicht', 'Er kommt nicht.'],
        },
        {
          label: 'توكيد «ولا واحد»',
          cells: ['nicht ein', 'Ich habe nicht ein Buch gelesen.'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich habe kein Auto.',
      ar: 'ليست لدي سيارة.',
      focus: 'Auto محايد في Akkusativ، وkein لا تأخذ نهاية في هذه الخانة.',
    },
    {
      de: 'Ich habe keine Zeit.',
      ar: 'ليس لديّ وقت.',
      focus: 'Zeit اسم غير معدود بلا أداة، ونفيه بـkeine لا بـnicht.',
    },
    {
      de: 'Es gibt keinen Aufzug im Gebäude.',
      ar: 'لا يوجد مصعد في المبنى.',
      focus: 'es gibt يطلب Akkusativ، وAufzug مذكر: keinen.',
    },
    {
      de: 'Wir haben keine Kinder.',
      ar: 'ليس لدينا أطفال.',
      focus: 'الجمع keine هو نفي الجمع بلا أداة.',
    },
    {
      de: 'Das ist kein gutes Buch.',
      ar: 'هذا ليس كتاباً جيداً.',
      focus: 'kein محايد بلا نهاية، فالصفة تأخذ -es: gutes.',
    },
    {
      de: 'Ich trinke keinen Kaffee.',
      ar: 'لا أشرب قهوة.',
      focus: 'Kaffee مذكر في Akkusativ: keinen، حتى مع الاسم غير المعدود.',
    },
    {
      de: 'Keine Angst, das schaffen wir.',
      ar: 'لا تقلق، سننجح في ذلك.',
      focus: 'تعبير ثابت بـkeine في بداية الجملة.',
    },
    {
      de: 'Ich habe das Buch nicht gelesen.',
      ar: 'لم أقرأ الكتاب.',
      focus: 'الاسم معرفة، فالنفي بـnicht لا بـkein.',
    },
    {
      de: 'Er kommt heute nicht.',
      ar: 'هو لن يأتي اليوم.',
      focus: 'النفي على الفعل، فلا علاقة له بأداة الاسم.',
    },
  ],
  contrasts: [
    {
      other: 'kein / nicht',
      diff: 'kein ينفي اسماً نكرة أو بلا أداة، وnicht ينفي فعلاً أو صفة أو اسماً معرفة. الخطأ في الاختيار يغيّر البنية، لا المعنى فقط.',
      example: {
        de: 'Ich habe kein Auto. / Ich habe das Auto nicht.',
        ar: 'ليست لدي سيارة. / ليست لدي السيارة (لا أملكها).',
        focus: 'الأول نكرة، والثاني معرفة؛ لذلك اختلفت الأداة.',
      },
    },
    {
      other: 'kein / nicht ein',
      diff: 'kein هو النفي العادي. nicht ein توكيد قوي بمعنى «ولا واحد»، ويظهر غالباً مع ein einziger أو في الأسلوب الأدبي.',
      example: {
        de: 'Ich habe kein Buch gelesen. / Ich habe nicht ein Buch gelesen.',
        ar: 'لم أقرأ كتاباً. / لم أقرأ كتاباً واحداً.',
        focus: 'الثانية توكيد صريح على العدد واحد.',
      },
    },
    {
      other: 'kein / keiner',
      diff: 'kein قبل اسم، وkeiner وحده ضمير. الثاني لا يحتاج اسماً، ويأخذ نهاية الضمير.',
      example: {
        de: 'Kein Student kommt. / Keiner kommt.',
        ar: 'لا طالب يأتي. / لا أحد يأتي.',
        focus: 'kein تسبق Student، وkeiner تحل محل الاسم كله.',
      },
    },
    {
      other: 'kein / nichts',
      diff: 'kein ينفي اسماً مذكوراً بعدها، وnichts ضمير نفي مستقل يعني «لا شيء». لا تكتب nichts مكان kein قبل اسم.',
      example: {
        de: 'Ich habe kein Geld. / Ich habe nichts.',
        ar: 'ليست لدي نقود. / ليس لدي شيء.',
        focus: 'الأولى اسم ظاهر، والثانية ضمير لا يتبعه اسم.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich habe nicht Zeit.',
      right: 'Ich habe keine Zeit.',
      why: 'الاسم نكرة بلا أداة، فنفيه بـkein لا بـnicht.',
    },
    {
      wrong: 'Ich habe kein Auto nicht.',
      right: 'Ich habe kein Auto.',
      why: 'الألمانية لا تستخدم نفيين في الجملة نفسها بهذه الطريقة.',
    },
    {
      wrong: 'Ich sehe kein Mann.',
      right: 'Ich sehe keinen Mann.',
      why: 'Mann مذكر في Akkusativ، فالصيغة keinen.',
    },
    {
      wrong: 'Das ist nicht gutes Buch.',
      right: 'Das ist kein gutes Buch.',
      why: 'الاسم نكرة مفردة، فينفى بـkein لا بـnicht.',
    },
    {
      wrong: 'Ich habe keinen Zeit.',
      right: 'Ich habe keine Zeit.',
      why: 'Zeit مؤنث، فالأداة keine لا keinen.',
    },
  ],
  pronoun: {
    kind: 'indefinite',
    title: 'ضمائر النكرة',
    reason:
      'keiner/keine/keines وحدها ضمير نكرة منفي: Keiner kommt. وإذا لم يتبعها اسم فأنت خارج باب الأداة.',
  },
}
