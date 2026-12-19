import type { ArticleCategory } from '../lib/articleTypes'

export const POSSESSIVE_ARTICLE: ArticleCategory = {
  id: 'possessive',
  de: 'Possessivartikel',
  ar: 'أداة الملكية',
  short: 'ملكية',
  level: 'A1',
  gloss: 'mein/dein/sein… تحدد مالك الاسم، وتأخذ نهايات ein-words بحسب الاسم المملوك.',
  job: 'تقول لمن يعود الاسم. جذرها يتبع المالك، ونهايتها تتبع الشيء المملوك في جنسه وعدده وحالته. لذلك قد يتغير الشكل مرتين في الجملة الواحدة: mein Vater، meinen Vater، meinem Vater.',
  core: 'قراران منفصلان: من المالك؟ (ich → mein، du → dein، sie → ihr) وما الاسم المملوك؟ (Vater مذكر → mein، Mutter مؤنث → meine، Kind محايد → mein). النهاية من الحالة، والجذر من المالك.',
  intro:
    'لا تخلط بين جنس المالك وجنس الشيء المملوك. «أخوها» هو ihr Bruder حتى لو كان المالك أنثى، لأن Bruder مذكر. و«كتابها» هو ihr Buch لأن Buch محايد. المالك يحدد الجذر فقط، والاسم المملوك يحدد النهاية.',
  caseLogic:
    'meinen للمذكر في Akkusativ، meinem للمذكر والمحايد في Dativ، meines لهما في Genitiv. المؤنث meine/meiner/meiner، والجمع meine/meinen/meiner. الحالة من وظيفة العبارة الاسمية في الجملة.',
  agreement:
    'جذر الملكية من المالك: ich → mein، du → dein، er/es → sein، sie → ihr، wir → unser، ihr → euer، sie/Sie → ihr/Ihr. النهاية من الاسم المملوك. euer يفقد -e- قبل النهاية: eure، euren، eurem، eures. وunser يحتفظ بها: unsere، unserem.',
  position:
    'قبل الاسم: mein Bruder. ومع الصفة: mein kleiner Bruder. لا تسبق أداة تعريف: mein der Bruder خطأ، ولا تجتمع مع ein.',
  use:
    'الملكية الحقيقية (mein Fahrrad)، والعلاقات (meine Mutter، mein Freund)، وأجزاء الجسم (meine Hand)، والملابس (deine Jacke)، والملكية المجازية (meine Meinung، meine Zeit). وفي المخاطبة الرسمية تُكتب Ihr بحرف كبير.',
  forms: [
    'mein',
    'meine',
    'meinen',
    'meinem',
    'meiner',
    'meines',
    'dein',
    'deine',
    'deinen',
    'sein',
    'seine',
    'seinen',
    'ihr',
    'ihre',
    'ihren',
    'unser',
    'unsere',
    'unserem',
    'euer',
    'eure',
    'euren',
    'eurem',
    'Ihr',
    'Ihre',
  ],
  tables: [
    {
      id: 'possessive-paradigm',
      title: 'تصريف mein- كاملاً',
      de: 'Possessivartikel: mein, meine, mein',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'الجذر mein- ثابت، والنهاية وحدها تتغير. بقية الجذور (dein-، sein-، ihr-، unser-، euer-، Ihr-) تأخذ النهايات نفسها. في الجمع لا توجد خانة بلا نهاية؛ meine/meinen/meiner دائماً.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['mein', 'meine', 'mein', 'meine'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['meinen', 'meine', 'mein', 'meine'] },
        { label: 'Dativ', cells: ['meinem', 'meiner', 'meinem', 'meinen'] },
        { label: 'Genitiv', cells: ['meines', 'meiner', 'meines', 'meiner'] },
      ],
    },
    {
      id: 'possessive-stems',
      title: 'من المالك إلى الجذر',
      de: 'Possessive Stämme',
      columns: ['المالك', 'الجذر', 'مثال'],
      note:
        'sein يعود على er وes معاً، وihr يعود على sie (هي) وsie (هم) معاً. السياق وحده يفرّق: Sein Vater ist Arzt (هو) / Ihr Vater ist Arzt (هي أو هم).',
      rows: [
        { label: 'ich', cells: ['mein-', 'mein Bruder'], key: true },
        { label: 'du', cells: ['dein-', 'dein Bruder'] },
        { label: 'er', cells: ['sein-', 'sein Bruder'] },
        { label: 'es', cells: ['sein-', 'sein Buch'] },
        { label: 'sie (هي)', cells: ['ihr-', 'ihr Bruder'] },
        { label: 'wir', cells: ['unser-', 'unser Haus'] },
        { label: 'ihr (أنتم)', cells: ['euer-', 'euer Haus'] },
        { label: 'sie (هم)', cells: ['ihr-', 'ihr Haus'] },
        { label: 'Sie (رسمي)', cells: ['Ihr-', 'Ihr Haus'] },
      ],
    },
    {
      id: 'possessive-euer',
      title: 'euer: الجذر الذي يفقد حرفه',
      de: 'euer und unser',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'euer يفقد -e- الداخلية حين تأتي بعده نهاية: euer Haus، لكن eure Tür، eurem Haus، euren Kindern. أما unser فلا يفقد شيئاً: unser Haus، unsere Tür، unserem Haus. هذا فرق شكلي صغير يسبب أخطاء كثيرة.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['euer', 'eure', 'euer', 'eure'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['euren', 'eure', 'euer', 'eure'] },
        { label: 'Dativ', cells: ['eurem', 'eurer', 'eurem', 'euren'] },
        { label: 'Genitiv', cells: ['eures', 'eurer', 'eures', 'eurer'] },
      ],
    },
  ],
  examples: [
    {
      de: 'Mein Bruder wohnt in Berlin.',
      ar: 'أخي يسكن في برلين.',
      focus: 'Bruder مذكر مرفوع، فالجذر mein بلا نهاية.',
    },
    {
      de: 'Ich rufe meinen Bruder an.',
      ar: 'أتصل بأخي.',
      focus: 'anrufen يطلب Akkusativ، والمذكر meinen.',
    },
    {
      de: 'Ich helfe meiner Mutter.',
      ar: 'أساعد أمي.',
      focus: 'helfen يطلب Dativ، والمؤنث meiner.',
    },
    {
      de: 'Das ist das Auto meines Vaters.',
      ar: 'هذه سيارة أبي.',
      focus: 'المضاف إليه المذكر meines + -s على Vaters.',
    },
    {
      de: 'Unsere Kinder spielen im Garten.',
      ar: 'أطفالنا يلعبون في الحديقة.',
      focus: 'unser- + جمع في Nominativ: unsere؛ الجمع لا يفرّق بين المذكر والمؤنث.',
    },
    {
      de: 'Habt ihr eure Hausaufgaben gemacht?',
      ar: 'هل أنجزتم واجباتكم؟',
      focus: 'euer + جمع في Akkusativ: eure، وقد فقدت -e- الداخلية.',
    },
    {
      de: 'Sie liebt ihren Hund.',
      ar: 'هي تحب كلبها.',
      focus: 'ihr- للمالك المؤنث، وHund مذكر في Akkusativ: ihren.',
    },
    {
      de: 'Sein Vater und ihr Vater sind Freunde.',
      ar: 'والده ووالدها صديقان.',
      focus: 'sein للمالك المذكر وihr للمالك المؤنث؛ الاسم المملوك واحد.',
    },
    {
      de: 'Ich fahre mit meinem Fahrrad.',
      ar: 'أذهب بدراجتي.',
      focus: 'mit يطلب Dativ، وFahrrad محايد: meinem.',
    },
  ],
  contrasts: [
    {
      other: 'sein / ihr',
      diff: 'sein تعود على مالك مذكر أو محايد، وihr على مالكة مؤنثة أو مالكين جمع. الشكل لا يتبع الشيء المملوك، بل المالك.',
      example: {
        de: 'Er liebt sein Auto. / Sie liebt ihr Auto.',
        ar: 'هو يحب سيارته. / هي تحب سيارتها.',
        focus: 'Auto محايد في الجملتين؛ الذي تغير هو جنس المالك.',
      },
    },
    {
      other: 'mein / meiner',
      diff: 'mein قبل اسم أداة، وmeiner وحده ضمير ملكي يحل محل الاسم. الثاني لا يسبق اسماً في هذه الوظيفة.',
      example: {
        de: 'Das ist mein Stift. / Ja, das ist meiner.',
        ar: 'هذا قلمي. / نعم، هذا قلمي (هو).',
        focus: 'الاسم ظاهر في الأولى ومحذوف في الثانية.',
      },
    },
    {
      other: 'euer / eure',
      diff: 'euer يبقى كاملاً حين لا تأتي نهاية (مذكر Nominativ، محايد Nominativ/Akkusativ). ومع أي نهاية تفقد -e-: eure، euren، eurem، eures.',
      example: {
        de: 'Euer Haus ist groß. / Eure Häuser sind groß.',
        ar: 'بيتكم كبير. / بيوتكم كبيرة.',
        focus: 'المحايد بلا نهاية، والجمع يأخذ -e مع حذف -e- من الجذر.',
      },
    },
    {
      other: 'ihr / Ihr',
      diff: 'ihr الصغيرة تعني «لها/لهن/لهم»، وIhr الكبيرة في المخاطبة الرسمية تعني «لكم». الحرف الكبير ليس تزييناً، بل علامة احترام نحوية.',
      example: {
        de: 'ihr Vater / Ihr Vater',
        ar: 'والدها أو والدهم / والدكم (رسمي)',
        focus: 'الشكل المنطوق واحد، والكتابة تحدد المخاطب.',
      },
    },
    {
      other: 'mein Bruder / der Bruder von mir',
      diff: 'الملكية المباشرة هي الأصل: mein Bruder. تركيب von + ضمير ممكن، لكنه أقل شيوعاً وأثقل، ويُستخدم للتوكيد أو التقابل.',
      example: {
        de: 'Das ist mein Bruder.',
        ar: 'هذا أخي.',
        focus: 'الأداة الملكية تختصر العلاقة في كلمة واحدة.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich liebe mein Mutter.',
      right: 'Ich liebe meine Mutter.',
      why: 'Mutter مؤنث، والنهاية -e في Akkusativ المؤنث.',
    },
    {
      wrong: 'Ich helfe meinen Vater.',
      right: 'Ich helfe meinem Vater.',
      why: 'helfen يطلب Dativ، والمذكر meinem لا meinen.',
    },
    {
      wrong: 'Das ist eure Haus.',
      right: 'Das ist euer Haus.',
      why: 'Haus محايد في Nominativ، فلا نهاية بعد euer.',
    },
    {
      wrong: 'Ich sehe seinen Auto.',
      right: 'Ich sehe sein Auto.',
      why: 'Auto محايد، وAkkusativ المحايد لا يأخذ نهاية.',
    },
    {
      wrong: 'Mein der Bruder kommt.',
      right: 'Mein Bruder kommt.',
      why: 'أداة الملكية تحل محل أداة التعريف، ولا تجتمع معها.',
    },
  ],
  pronoun: {
    kind: 'possessive',
    title: 'الضمائر الملكية',
    reason:
      'meiner/deiner/seiner وحدها ضمائر ملكية. جداولها المنفصلة والفرق بين «mein Bruder» و«meiner» في عائلة الملكية.',
  },
}

export const DEMONSTRATIVE_ARTICLE: ArticleCategory = {
  id: 'demonstrative',
  de: 'Demonstrativartikel',
  ar: 'أداة الإشارة',
  short: 'إشارة',
  level: 'A2',
  gloss: 'dieser/jener/derselbe/derjenige/solcher: تحدد المشار إليه، وتقرّبه أو تبعده أو تؤكد هويته.',
  job: 'تسبق الاسم لتوجيه النظر إليه: هذا، ذاك، نفسه، ذاك الذي، أو من هذا النوع. تأخذ dieser/jener/welcher/solcher نهايات der-words كاملة؛ أما derselbe وderjenige فيدمجان der مع selbe/jenige، فيتصرف الجزء الأول كأداة تعريف ويتصرف الثاني تصريف الصفة الضعيف (-e/-en).',
  core: 'النهاية في dieser/jener/welcher/solcher هي نهاية der نفسها: -er/-e/-es/-e. أما derselbe/derjenige فقاعدتهما: der + selbe/jenige، نحو derselbe ← denselben ← demselben ← desselben.',
  intro:
    'أدوات الإشارة هي أقرب أدوات التحديد إلى أداة التعريف. dieser يصرّح بالإشارة إلى القريب، jener يبعدها (وأسلوبه أدبي)، derselbe يؤكد أن المرجع هو الشيء نفسه بعينه، derjenige يمهد لجملة موصولة، solcher يعني «من هذا النوع».',
  caseLogic:
    'نهايات der: -er/-e/-es/-e في Nominativ، -en/-e/-es/-e في Akkusativ، -em/-er/-em/-en في Dativ، -es/-er/-es/-er في Genitiv. derselbe وderjenige يدمجان der مع selbe/jenige؛ يتغير الجزء الأول كأداة تعريف (der/den/dem/des) ويأخذ الجزء الثاني -e أو -en: denselben، demselben، desselben.',
  agreement:
    'تتبع جنس الاسم وعدده: dieser Mann، diese Frau، dieses Kind، diese Kinder. derselbe يتصرف مثل der + selbe: denselben، demselben، desselben. الجمع derselben/denselben يعود على جمع، لا على مفرد.',
  position:
    'قبل الاسم، وبعدها الصفة ضعيفة: dieser gute Film. إذا وقفت وحدها صارت ضميراً إشارياً: Dieser ist neu. لا تجتمع مع أداة تعريف.',
  use:
    'dieser للقريب أو الحاضر، jener للبعيد والأسلوب الأدبي، derselbe للهوية الفردية، derjenige للتمهيد لجملة موصولة، solcher للنوع. في الكلام اليومي يُستبدل jener غالباً بـder da أو dieser.',
  forms: [
    'dieser',
    'diese',
    'dieses',
    'diesen',
    'diesem',
    'jener',
    'jene',
    'jenes',
    'jenen',
    'jenem',
    'derselbe',
    'dieselbe',
    'dasselbe',
    'denselben',
    'demselben',
    'derjenige',
    'diejenige',
    'dasjenige',
    'denjenigen',
    'solcher',
    'solche',
    'solches',
    'solchen',
    'solchem',
  ],
  tables: [
    {
      id: 'demonstrative-dieser',
      title: 'dieser: هذا / هذه / هؤلاء',
      de: 'Demonstrativartikel: dieser, diese, dieses',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'dieser هو النموذج. كل أداة إشارة أخرى تأخذ النهايات نفسها. في Genitiv يصبح dieses/dieser، وهي صيغة أقل شيوعاً في الكلام لكنها قياسية.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['dieser', 'diese', 'dieses', 'diese'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['diesen', 'diese', 'dieses', 'diese'] },
        { label: 'Dativ', cells: ['diesem', 'dieser', 'diesem', 'diesen'] },
        { label: 'Genitiv', cells: ['dieses', 'dieser', 'dieses', 'dieser'] },
      ],
    },
    {
      id: 'demonstrative-jener',
      title: 'jener: ذاك / تلك',
      de: 'Demonstrativartikel: jener, jene, jenes',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'jener يتبع dieser تماماً في النهاية. دلالته: البعيد عن المتكلم، أو المرجع في الماضي. أسلوبه رسمي/أدبي، وفي الكلام اليومي يُستبدل غالباً بـder da أو dieser.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['jener', 'jene', 'jenes', 'jene'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['jenen', 'jene', 'jenes', 'jene'] },
        { label: 'Dativ', cells: ['jenem', 'jener', 'jenem', 'jenen'] },
        { label: 'Genitiv', cells: ['jenes', 'jener', 'jenes', 'jener'] },
      ],
    },
    {
      id: 'demonstrative-derselbe',
      title: 'derselbe: الشيء نفسه بعينه',
      de: 'Demonstrativartikel: derselbe, dieselbe, dasselbe',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'derselbe يؤكد أن المرجع هو الشخص أو الشيء نفسه، لا مجرد شيء من النوع نفسه. لاحظ dasselbe في المحايد: der + selbe تندمجان، وكذلك die + selbe ← dieselbe. والجمع dieselben/denselben يعود على جمع.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['derselbe', 'dieselbe', 'dasselbe', 'dieselben'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['denselben', 'dieselbe', 'dasselbe', 'dieselben'],
        },
        {
          label: 'Dativ',
          cells: ['demselben', 'derselben', 'demselben', 'denselben'],
        },
        {
          label: 'Genitiv',
          cells: ['desselben', 'derselben', 'desselben', 'derselben'],
        },
      ],
    },
    {
      id: 'demonstrative-derjenige',
      title: 'derjenige: ذاك الذي…',
      de: 'Demonstrativartikel: derjenige, diejenige, dasjenige',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'derjenige يسبق عادةً جملة موصولة: derjenige, der… (ذاك الذي…). صيغه رسمية وأقل شيوعاً في الكلام اليومي، لكنها دقيقة في الكتابة. النهاية في آخر الكلمة، لا في وسطها.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['derjenige', 'diejenige', 'dasjenige', 'diejenigen'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['denjenigen', 'diejenige', 'dasjenige', 'diejenigen'],
        },
        {
          label: 'Dativ',
          cells: ['demjenigen', 'derjenigen', 'demjenigen', 'denjenigen'],
        },
        {
          label: 'Genitiv',
          cells: ['desjenigen', 'derjenigen', 'desjenigen', 'derjenigen'],
        },
      ],
    },
    {
      id: 'demonstrative-solcher',
      title: 'solcher: من هذا النوع',
      de: 'Demonstrativartikel: solcher, solche, solches',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'solcher يسير غالباً على نهايات der/dieser، لكن Genitiv المفرد المذكر والمحايد منه يغلب فيه solchen (وأحياناً solches)، ويعني «مثل هذا/من هذا النوع». قبل ein يبقى solch بلا نهاية: solch ein Mann، solch eine Frau. وفي الكلام اليومي يُستبدل غالباً بـso ein.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['solcher', 'solche', 'solches', 'solche'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['solchen', 'solche', 'solches', 'solche'] },
        { label: 'Dativ', cells: ['solchem', 'solcher', 'solchem', 'solchen'] },
        { label: 'Genitiv', cells: ['solches', 'solcher', 'solches', 'solcher'] },
      ],
    },
  ],
  examples: [
    {
      de: 'Dieser Film ist neu.',
      ar: 'هذا الفيلم جديد.',
      focus: 'Film مذكر فاعل، فالنهاية -er.',
    },
    {
      de: 'Ich kenne diesen Film.',
      ar: 'أعرف هذا الفيلم.',
      focus: 'المفعول المباشر المذكر يأخذ -en.',
    },
    {
      de: 'Mit diesem Film habe ich angefangen.',
      ar: 'بهذا الفيلم بدأت.',
      focus: 'mit يطلب Dativ، والمذكر diesem.',
    },
    {
      de: 'Jene Jahre waren schwer.',
      ar: 'تلك السنوات كانت صعبة.',
      focus: 'jene للجمع، وأسلوبها أدبي/رسمي.',
    },
    {
      de: 'Wir lesen dasselbe Buch.',
      ar: 'نقرأ الكتاب نفسه.',
      focus: 'Buch محايد في Akkusativ، فالصيغة dasselbe.',
    },
    {
      de: 'Derjenige, der zuerst kommt, bekommt den Platz.',
      ar: 'ذاك الذي يأتي أولاً يحصل على المقعد.',
      focus: 'derjenige يمهد للموصول der؛ الأول أداة إشارة والثاني ضمير موصول.',
    },
    {
      de: 'Solche Fehler passieren oft.',
      ar: 'مثل هذه الأخطاء تحدث كثيراً.',
      focus: 'solche للجمع، بمعنى «من هذا النوع».',
    },
    {
      de: 'Dieses Buch hier ist neu; jenes dort ist alt.',
      ar: 'هذا الكتاب هنا جديد؛ ذاك هناك قديم.',
      focus: 'هنا/هناك يوضحان القرب والبعد اللذين تحملهما dieser/jener.',
    },
  ],
  contrasts: [
    {
      other: 'dieser / jener',
      diff: 'dieser للقريب أو الحاضر، jener للبعيد أو الماضي، وأسلوبه أدبي. في الكلام اليومي يفضّل المتحدث dieser أو der da.',
      example: {
        de: 'Dieses Buch hier ist neu; jenes dort ist alt.',
        ar: 'هذا الكتاب هنا جديد؛ ذاك هناك قديم.',
        focus: 'المسافة المكانية تترجم إلى اختيار الأداة.',
      },
    },
    {
      other: 'derselbe / der gleiche',
      diff: 'derselbe يعني الشخص أو الشيء نفسه بعينه. der gleiche يعني من النوع نفسه أو مساوياً له، وقد يكون نسخة أخرى. الفرق دقيق لكنه معياري.',
      example: {
        de: 'Ich fahre dasselbe Auto wie gestern. / Ich fahre das gleiche Auto wie du.',
        ar: 'أقود السيارة نفسها التي قدتها أمس. / أقود سيارة من النوع نفسه الذي تقوده.',
        focus: 'الهوية الفردية مقابل التماثل النوعي.',
      },
    },
    {
      other: 'dieser / der',
      diff: 'der تحدد المعروف فقط، وdieser تضيف إشارة صريحة: هذا الذي أراه أو أشير إليه. كلاهما يأخذ نهايات der-words.',
      example: {
        de: 'Der Film ist gut. / Dieser Film ist gut.',
        ar: 'الفيلم جيد. / هذا الفيلم جيد.',
        focus: 'الإشارة الصريحة تقرب المرجع إلى الحاضر.',
      },
    },
    {
      other: 'solcher / so ein',
      diff: 'solcher تسبق الاسم مباشرة، وso ein تركيب أكثر شيوعاً في الكلام: so ein Mann. قبل ein يبقى solch بلا نهاية: solch ein Mann.',
      example: {
        de: 'Solche Fragen sind schwer. / So eine Frage ist schwer.',
        ar: 'مثل هذه الأسئلة صعبة. / سؤال كهذا صعب.',
        focus: 'solcher + اسم، أو so + ein + اسم؛ المعنى واحد والأسلوب مختلف.',
      },
    },
    {
      other: 'dieser Film / dieser',
      diff: 'مع الاسم أداة إشارة، ووحدها ضمير إشاري. الضمير يأخذ الحالة من وظيفته، وقد يكون dessen/deren في Genitiv بدلاً من dieses/dieser.',
      example: {
        de: 'Dieser Film ist neu. / Dieser ist neu.',
        ar: 'هذا الفيلم جديد. / هذا جديد.',
        focus: 'الاسم بعدها يحدد أنها أداة، وغيابه يحدد أنها ضمير.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Diese Film ist gut.',
      right: 'Dieser Film ist gut.',
      why: 'Film مذكر فاعل، والنهاية -er.',
    },
    {
      wrong: 'Ich kenne diese Film.',
      right: 'Ich kenne diesen Film.',
      why: 'المفعول المباشر المذكر يأخذ -en.',
    },
    {
      wrong: 'Das ist derselbe Buch.',
      right: 'Das ist dasselbe Buch.',
      why: 'Buch محايد، والصيغة المحايدة dasselbe.',
    },
    {
      wrong: 'Mit dieser Mann arbeite ich.',
      right: 'Mit diesem Mann arbeite ich.',
      why: 'mit يطلب Dativ، والمذكر diesem.',
    },
    {
      wrong: 'Ich kenne derjenige Mann.',
      right: 'Ich kenne denjenigen Mann.',
      why: 'المفعول المباشر المذكر يأخذ denjenigen، والنهاية في آخر الكلمة لا في وسطها.',
    },
  ],
  pronoun: {
    kind: 'demonstrative',
    title: 'الضمائر الإشارية',
    reason:
      'Dieser وحدها ضمير إشاري، وكذلك derselbe/diejenige. الفرق بين الأداة والضمير في وجود الاسم بعدها، والتفاصيل في عائلة الإشارة.',
  },
}
