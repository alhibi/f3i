import type { PronounCategory } from '../lib/pronounTypes'

export const DEMONSTRATIVE_PRONOUN: PronounCategory = {
  id: 'demonstrative',
  de: 'Demonstrativpronomen',
  ar: 'الضمائر الإشارية',
  short: 'إشارية',
  level: 'A2',
  gloss: 'هذا، ذاك، نفسه… ضمير يوجّه النظر إلى مرجع معيّن.',
  job: 'يشير إلى شخص أو شيء حاضر في السياق، أو يعيد ذكره بتركيز. قد يقف وحده (Der ist neu) أو يسبق اسماً كأداة إشارة (Dieser Mann). الوظيفة الإشارية لا تغيّر التصريف، لكنها تغيّر العلاقة بالاسم.',
  core: 'أداة الإشارة تحدد اسماً، والضمير الإشاري يحل محله؛ كلاهما يأخذ جنس وعدد المرجع وحالته.',
  intro:
    'الإشارة في الألمانية ليست كلمة واحدة. der/die/das هي أداة التعريف نفسها حين تسبق اسماً، وتصبح ضميراً إشارياً حين تقف وحدها. dieser يصرّح بالإشارة، jener يبعدها (وأسلوبه أدبي)، derselbe يؤكد الهوية، derjenige يمهد لجملة موصولة، solcher يعني «مثل هذا».',
  caseLogic:
    'الحالة تأتي من وظيفة الضمير: der فاعل، den مفعول مباشر، dem مفعول غير مباشر، dessen/deren مضاف إليه. إذا سبق الضمير اسم، فالحالة تتبع وظيفة الاسم في الجملة، والنهاية تتبع جنسه وعدده.',
  agreement:
    'الجنس والعدد يتبعان الاسم المشار إليه: der Mann، die Frau، das Kind، die Kinder. هذا صحيح سواء كان الضمير منفصلاً أو أداة. الجمع dative هو denen، وليس den؛ وهذا فرق مهم عن أداة التعريف.',
  position:
    'الضمير الإشاري المنفصل يقع في موضع الاسم: Der ist neu. / Ich nehme den. / Mit dem arbeite ich. أداة الإشارة تسبق الاسم مباشرة: dieser Mann. لا تجمع بين الأداة والضمير المنفصل في البنية نفسها.',
  determinerBoundary:
    'der/dieser/jener قبل الاسم أداة تحديد، ووحدها ضمير. قواعد أدوات الإشارة قبل الاسم وحدودها مع أداة التعريف موضحة في قسم الأدوات والمحددات؛ هنا الضمائر المنفصلة.',
  forms: [
    'der',
    'die',
    'das',
    'den',
    'dem',
    'denen',
    'dessen',
    'deren',
    'dieser',
    'diese',
    'dieses',
    'diesen',
    'diesem',
    'jener',
    'jene',
    'jenes',
    'denselben',
    'derselbe',
    'dieselbe',
    'dasselbe',
    'derjenige',
    'diejenige',
    'dasjenige',
    'solcher',
    'solche',
    'solches',
  ],
  tables: [
    {
      id: 'demonstrative-der',
      title: 'der / die / das كضمير إشاري',
      de: 'Demonstrativpronomen der/die/das',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'هذه الصيغ تشبه أداة التعريف، لكنها تقف وحدها. الفرق الحاسم: Dativ جمع denen، وGenitiv dessen/deren. derer تظهر في تركيب إشارة إلى جملة تالية: die Zahl derer, die kommen.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['der', 'die', 'das', 'die'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['den', 'die', 'das', 'die'] },
        { label: 'Dativ', cells: ['dem', 'der', 'dem', 'denen'] },
        { label: 'Genitiv', cells: ['dessen', 'deren', 'dessen', 'deren'] },
      ],
    },
    {
      id: 'demonstrative-dieser',
      title: 'dieser: هذا / هؤلاء',
      de: 'dieser, diese, dieses',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'dieser يتبع نهايات أداة التعريف. يستخدم أداةً قبل الاسم (dieser Mann) وضميراً منفصلاً (Dieser ist neu).',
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
      id: 'demonstrative-derselbe',
      title: 'derselbe: نفس الشيء بعينه',
      de: 'derselbe, dieselbe, dasselbe',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'derselbe يؤكد أن المرجع هو الشخص/الشيء نفسه، لا مجرد شيء من النوع نفسه. jener يتبع dieser في النهاية، وderjenige يتبع der مع زيادة -jenige.',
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
      de: 'derjenige, diejenige, dasjenige',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'derjenige يمهد غالباً لجملة موصولة: derjenige, der… (ذاك الذي…). صيغه الرسمية أقل شيوعاً في الكلام اليومي. solcher يسير غالباً على نهايات der/dieser، لكن Genitiv المفرد المذكر والمحايد منه يغلب فيه solchen (وأحياناً solches)، وكثيراً ما يتحول إلى so ein.',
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
  ],
  examples: [
    {
      de: 'Der hier ist mir zu teuer.',
      ar: 'هذا الذي هنا غالٍ جدًا بالنسبة لي.',
      focus: 'der ضمير إشاري منفصل مذكر في Nominativ؛ ليس أداة قبل اسم.',
    },
    {
      de: 'Das weiß ich schon.',
      ar: 'أعرف ذلك بالفعل.',
      focus: 'das يشير إلى فكرة/جملة سابقة؛ منفصل ومؤكد.',
    },
    {
      de: 'Diese Jacke gefällt mir; jene ist zu eng.',
      ar: 'تعجبني هذه الجاكيت؛ تلك ضيقة جداً.',
      focus: 'diese أداة قبل Jacke؛ jene ضمير منفصل يعود على جاكيت أخرى.',
    },
    {
      de: 'Dasselbe Buch habe ich gestern gelesen.',
      ar: 'قرأت الكتاب نفسه أمس.',
      focus: 'dasselbe يؤكد الهوية نفسها؛ أداة قبل Buch محايد.',
    },
    {
      de: 'Derselbe Fehler passiert mir oft.',
      ar: 'نفس الخطأ يحدث لي كثيراً.',
      focus: 'derselbe مذكر Nom. لأنه يصف Fehler؛ ليست نفس صيغة dasselbe.',
    },
    {
      de: 'Die da sind meine Freunde.',
      ar: 'أولئك أصدقائي.',
      focus: 'die جمع إشاري منفصل؛ يشير إلى أشخاص حاضرين أو معروفين.',
    },
    {
      de: 'Den kenne ich.',
      ar: 'أعرفه.',
      focus: 'den ضمير إشاري مذكر في Akkusativ؛ الاسم محذوف.',
    },
    {
      de: 'Der Film ist gut, aber der da ist besser.',
      ar: 'الفيلم جيد، لكن ذاك أفضل.',
      focus: 'der الأولى أداة، والثانية ضمير منفصل. الشكل نفسه والوظيفة مختلفة.',
    },
    {
      de: 'Derjenige, der zuerst kommt, bekommt den Platz.',
      ar: 'ذاك الذي يأتي أولاً يحصل على المقعد.',
      focus: 'derjenige يشير إلى شخص ويمهد لجملة موصولة؛ der بعدها موصول فاعل.',
    },
    {
      de: 'Solche Fragen sind schwer.',
      ar: 'مثل هذه الأسئلة صعبة.',
      focus: 'solche أداة إشارة قبل Fragen؛ الشكل يتبع جمع Fragen.',
    },
  ],
  contrasts: [
    {
      other: 'der Mann / der',
      diff: 'مع الاسم: der Mann (أداة تعريف). وحده: Der ist neu (ضمير إشاري). الأداة لا تحل محل الاسم، والضمير لا يسبق اسماً.',
      example: {
        de: 'Der Mann ist neu. / Der ist neu.',
        ar: 'الرجل جديد. / هذا جديد.',
        focus: 'الفرق ليس في النهاية، بل في وجود الاسم بعدها.',
      },
    },
    {
      other: 'dieser / jener',
      diff: 'dieser يشير إلى القريب أو الحاضر، jener إلى البعيد، وأسلوبه أدبي/رسمي. في الكلام اليومي كثيراً ما يُستبدل jener بـder da أو dieser.',
      example: {
        de: 'Dieses Buch hier ist neu; jenes dort ist alt.',
        ar: 'هذا الكتاب هنا جديد؛ ذاك هناك قديم.',
        focus: 'هنا/هناك يوضحان القرب والبعد.',
      },
    },
    {
      other: 'derselbe / der gleiche',
      diff: 'derselbe = الشخص/الشيء نفسه بعينه. der gleiche = من النوع نفسه أو مساوٍ له، وقد يكون نسخة أخرى. في الكلام اليومي يختلط الاستخدام، لكن المعيار يحتفظ بالفرق.',
      example: {
        de: 'Ich fahre dasselbe Auto wie gestern. / Ich fahre das gleiche Auto wie du.',
        ar: 'أقود السيارة نفسها التي قدتها أمس. / أقود سيارة من النوع نفسه الذي تقوده.',
        focus: 'الهوية الفردية مقابل التماثل النوعي.',
      },
    },
    {
      other: 'das / es',
      diff: 'das إشاري ويمكن أن يشير إلى جملة كاملة ويُشدَّد. es ضمير محايد غير مشدّد، يعود غالباً على اسم محايد أو على محتوى سابق. التداخل موجود، لكن الإشارة والتشديد يرجّحان das.',
      example: {
        de: 'Das ist wichtig. / Ich weiß es.',
        ar: 'ذلك مهم. / أعرفه.',
        focus: 'das يشير إلى الأمر كله؛ es يعود على معلومة أو اسم محايد.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich nehme der hier.',
      right: 'Ich nehme den hier.',
      why: 'الضمير مفعول مباشر بعد nehmen، فيأخذ Akkusativ مذكر den.',
    },
    {
      wrong: 'Diese Film ist gut.',
      right: 'Dieser Film ist gut.',
      why: 'Film مذكر، والصفة/الأداة الإشارية في Nominativ مذكر تأخذ -er: dieser.',
    },
    {
      wrong: 'Das ist derselbe Buch.',
      right: 'Das ist dasselbe Buch.',
      why: 'Buch محايد، والضمير الإشاري يجب أن يطابقه: dasselbe لا derselbe.',
    },
    {
      wrong: 'Ich kenne der Mann.',
      right: 'Ich kenne den Mann.',
      why: 'هنا der أداة تعريف قبل اسم مفعول مباشر، فتأخذ Akkusativ den.',
    },
    {
      wrong: 'Der Mann, der ich sehe, ist mein Nachbar.',
      right: 'Der Mann, den ich sehe, ist mein Nachbar.',
      why: 'داخل الجملة الموصولة الضمير مفعول مباشر، فيأخذ den. هذه حاله الموصولة لا الإشارية.',
    },
  ],
  related: [
    { kind: 'relative', reason: 'der/die/das نفسها تعمل ضميراً موصولاً داخل الجملة الموصولة.' },
    { kind: 'personal', reason: 'es وdas يتداخلان في الإشارة إلى المحتوى السابق.' },
    { kind: 'possessive', reason: 'كلاهما يواجه الحد بين الأداة قبل الاسم والضمير المنفصل.' },
  ],
  articleLink:
    'أدوات الإشارة قبل الاسم (dieser Mann, der Mann) تأخذ نهايات أداة التعريف. جدول أداة التعريف المرجعي في قسم الأدوات والمحددات؛ هنا الضمائر الإشارية المنفصلة.',
}

export const RELATIVE_PRONOUN: PronounCategory = {
  id: 'relative',
  de: 'Relativpronomen',
  ar: 'الضمائر الموصولة',
  short: 'موصولة',
  level: 'B1',
  gloss: 'الذي، التي، الذين… ضمير يفتح جملة موصولة ويعود على اسم قبلها.',
  job: 'يربط الجملة الموصولة بالاسم الذي يعود عليه (Bezugswort)، ويعمل داخل الجملة الموصولة كفاعل أو مفعول أو مضاف إليه. هو في الوقت نفسه أداة ربط وضمير.',
  core: 'الجنس والعدد من الاسم الذي يعود عليه الضمير؛ والحالة من وظيفته داخل الجملة الموصولة.',
  intro:
    'هذه القاعدة هي مفتاح الباب كله: لا تأخذ حالة الضمير الموصول من حالة الاسم في الجملة الرئيسية. خذ الجنس والعدد من الاسم، ثم انظر إلى الجملة الموصولة وحدها واسأل: ما وظيفة الضمير فيها؟ الفاعل der، المفعول المباشر den، المفعول غير المباشر dem، والمضاف إليه dessen/deren.',
  caseLogic:
    'حدد الوظيفة داخل الجملة الموصولة: إذا كان الضمير فاعلاً، فهو Nominativ؛ إذا كان مفعولاً مباشراً، فهو Akkusativ؛ إذا كان مفعولاً غير مباشر أو بعد حرف جر Dativ، فهو Dativ؛ وإذا كان يدل على ملكية شيء بعده، فهو Genitiv (dessen/deren). حالة الاسم الذي يعود عليه الضمير في الجملة الرئيسية لا تنتقل إليه.',
  agreement:
    'الجنس والعدد من الاسم الذي يعود عليه الضمير: der Mann ← der/dessen، die Frau ← die/deren، das Kind ← das/dessen، die Kinder ← die/deren. هذا الاختيار لا يتأثر بجنس الشيء المملوك في dessen/deren: der Mann, dessen Frau… / die Frau, deren Mann…',
  position:
    'الضمير الموصول أول الجملة الموصولة، أو بعد حرف الجر: mit dem، in der، über das. الفعل المصرّف في نهاية الجملة الموصولة، وتُفصل الجملة بفاصلة. الضمير لا يسبق الاسم الذي يعود عليه؛ الاسم في الرئيسية والضمير في الموصولة.',
  determinerBoundary:
    'der/die/das هي أداة تعريف وأيضاً ضمير موصول. الشكل متشابه، لكن الأداة تسبق اسماً في جملة، والموصول يفتح جملة موصولة ويعود على اسم سابق. جداول الأداة في قسم الأدوات والمحددات.',
  forms: [
    'der',
    'die',
    'das',
    'den',
    'dem',
    'denen',
    'dessen',
    'deren',
    'welcher',
    'welche',
    'welches',
    'welchen',
    'welchem',
    'wer',
    'wen',
    'wem',
    'wessen',
    'was',
  ],
  tables: [
    {
      id: 'relative-der',
      title: 'الضمير الموصول der / die / das',
      de: 'Relativpronomen der/die/das',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'Dativ جمع denen وGenitiv dessen/deren هما الفرقان الأساسيان عن أداة التعريف. dessen للمذكر والمحايد، وderen للمؤنث والجمع، بحسب الاسم الذي يعود عليه الضمير لا بحسب الشيء المملوك. derer ليست الضمير الموصول داخل الجملة، بل إشارة إلى جملة موصولة تالية: die Zahl derer, die kommen.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['der', 'die', 'das', 'die'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['den', 'die', 'das', 'die'] },
        { label: 'Dativ', cells: ['dem', 'der', 'dem', 'denen'] },
        { label: 'Genitiv', cells: ['dessen', 'deren', 'dessen', 'deren'] },
      ],
    },
    {
      id: 'relative-welcher',
      title: 'welcher: صيغة موصولة بديلة',
      de: 'Relativpronomen welcher',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'welcher بديل أدبي/رسمي لـder، وقد يتجنبه المتحدث لتكرار der. لا تُستخدم صيغة Genitiv من welcher كضمير موصول؛ استخدم dessen/deren.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['welcher', 'welche', 'welches', 'welche'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['welchen', 'welche', 'welches', 'welche'] },
        { label: 'Dativ', cells: ['welchem', 'welcher', 'welchem', 'welchen'] },
      ],
    },
    {
      id: 'relative-wer-was',
      title: 'wer / was: الجملة الموصولة الحرة',
      de: 'freie Relativpronomen',
      columns: ['الضمير', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
      note:
        'wer وwas يفتحان جملة موصولة بلا اسم سابق، والجملة كلها تقوم بوظيفة الاسم: Wer viel liest, lernt viel. was شائع بعد alles, nichts, etwas, das، أو عندما يعود على جملة كاملة. was لا يأخذ Dativ.',
      rows: [
        {
          label: 'شخص',
          labelDe: 'wer',
          cells: ['wer', 'wen', 'wem', 'wessen'],
          key: true,
        },
        {
          label: 'شيء / جملة',
          labelDe: 'was',
          cells: ['was', 'was', '—', 'wessen'],
        },
      ],
    },
    {
      id: 'relative-decisions',
      title: 'قراران قبل اختيار الصيغة',
      de: 'Genus und Numerus vs. Kasus',
      wrap: true,
      columns: ['السؤال', 'من أين الجواب؟', 'مثال'],
      rows: [
        {
          label: 'أي جنس وعدد؟',
          cells: ['من الاسم الذي يعود عليه الضمير', 'die Frau ← die'],
          key: true,
        },
        {
          label: 'أي حالة؟',
          cells: ['من وظيفة الضمير داخل الجملة الموصولة', 'Ich helfe der Frau ← der'],
        },
        {
          label: 'النتيجة',
          cells: ['اجمع القرارين', 'die Frau, der ich helfe'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich kenne den Mann, der dort steht.',
      ar: 'أعرف الرجل الذي يقف هناك.',
      focus: 'الاسم den Mann في Akkusativ في الرئيسية، لكن الضمير der في Nominativ لأنه فاعل الجملة الموصولة.',
    },
    {
      de: 'Der Mann, den ich gestern getroffen habe, heißt Ali.',
      ar: 'الرجل الذي التقيت به أمس اسمه علي.',
      focus: 'الاسم في Nominativ، والضمير den في Akkusativ لأنه مفعول getroffen داخل الموصولة.',
    },
    {
      de: 'Die Frau, der ich geholfen habe, ist meine Nachbarin.',
      ar: 'المرأة التي ساعدتها جارتي.',
      focus: 'helfen يطلب Dativ، لذلك der للمؤنث المفرد. الجنس من Frau، والحالة من الفعل.',
    },
    {
      de: 'Das Kind, dessen Vater Arzt ist, spielt im Garten.',
      ar: 'الطفل الذي والده طبيب يلعب في الحديقة.',
      focus: 'dessen للمحايد المفرد، ويعني «الذي والده…». الشيء المملوك (Vater) مذكر، لكن الاختيار جاء من Kind.',
    },
    {
      de: 'Die Kinder, deren Eltern arbeiten, sind bei der Oma.',
      ar: 'الأطفال الذين يعمل والداهم موجودون عند الجدة.',
      focus: 'deren للجمع؛ لو كان المرجع مفرداً مذكراً لكان dessen.',
    },
    {
      de: 'Die Stadt, in der ich lebe, ist klein.',
      ar: 'المدينة التي أعيش فيها صغيرة.',
      focus: 'حرف الجر in + Dativ، والضمير der للمؤنث المفرد.',
    },
    {
      de: 'Was er sagt, stimmt.',
      ar: 'ما يقوله صحيح.',
      focus: 'was يفتح جملة موصولة حرة، والجملة كلها فاعل.',
    },
    {
      de: 'Wer viel liest, lernt viel.',
      ar: 'من يقرأ كثيراً يتعلم كثيراً.',
      focus: 'wer موصول حر بمعنى «من»، والجملة كلها فاعل.',
    },
    {
      de: 'Das Buch, das ich empfehle, ist neu.',
      ar: 'الكتاب الذي أنصح به جديد.',
      focus: 'das للمحايد المفرد؛ الجنس من Buch، والحالة من مفعول empfehlen.',
    },
    {
      de: 'Das ist der Kollege, welcher gestern angerufen hat.',
      ar: 'هذا الزميل الذي اتصل أمس.',
      focus: 'welcher بديل رسمي/أدبي لـder في الموصولة؛ Nominativ لأنه فاعل.',
    },
  ],
  contrasts: [
    {
      other: 'der Mann / der …',
      diff: 'der قبل الاسم أداة تعريف. der بعد فاصلة ويفتح جملة موصولة ضمير موصول. الشكل واحد، والوظيفة مختلفة تماماً.',
      example: {
        de: 'Der Mann, der dort steht, ist mein Lehrer.',
        ar: 'الرجل الذي يقف هناك أستاذي.',
        focus: 'der الأولى أداة؛ der الثانية موصول فاعل.',
      },
    },
    {
      other: 'dessen / sein',
      diff: 'dessen/deren يحملان معنى الملكية داخل الموصولة، لكنهما لا يتغيران بحسب الشيء المملوك. sein/ihr ضمائر ملكية عادية تتبع الشيء المملوك.',
      example: {
        de: 'Der Mann, dessen Auto neu ist… / Sein Auto ist neu.',
        ar: 'الرجل الذي سيارته جديدة… / سيارته جديدة.',
        focus: 'dessen ثابت للمذكر/المحايد؛ sein يتغير مع الاسم المملوك.',
      },
    },
    {
      other: 'was / das',
      diff: 'das يمكن أن يكون اسماً موصولاً قبله، وwas يعود على جملة أو على كلمة مثل alles/nichts/etwas. في «Das, was er sagt» das اسم إشارة، وwas موصول.',
      example: {
        de: 'Das, was er sagt, stimmt. / Was er sagt, stimmt.',
        ar: 'ما يقوله صحيح. / ما يقوله صحيح.',
        focus: 'das الأول اسم إشارة، وwas موصول في الحالتين.',
      },
    },
    {
      other: 'derer / deren',
      diff: 'deren ضمير موصول Genitiv للمؤنث والجمع، ويسبق اسماً مملوكاً. derer إشارة Genitiv جمع إلى جملة موصولة تالية، وليست الضمير داخل الجملة.',
      example: {
        de: 'Die Zahl derer, die kommen, steigt. / Die Kinder, deren Eltern kommen…',
        ar: 'عدد الذين يأتون يرتفع. / الأطفال الذين يأتي والداهم…',
        focus: 'derer تشير إلى مجموعة ثم تفتح الموصولة؛ deren تعود على الأطفال وتملك ما بعدها.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Der Mann, der ich sehe, ist mein Nachbar.',
      right: 'Der Mann, den ich sehe, ist mein Nachbar.',
      why: 'داخل الموصولة الضمير مفعول مباشر، فيأخذ Akkusativ den. حالة den Mann في الرئيسية لا تحدد الحالة.',
    },
    {
      wrong: 'Die Frau, dessen Auto neu ist, kommt.',
      right: 'Die Frau, deren Auto neu ist, kommt.',
      why: 'الجنس والعدد من Frau: مؤنث مفرد ← deren، لا dessen.',
    },
    {
      wrong: 'Das Kind, deren Vater Arzt ist, spielt.',
      right: 'Das Kind, dessen Vater Arzt ist, spielt.',
      why: 'Kind محايد مفرد ← dessen. جنس Vater لا يغيّر الاختيار.',
    },
    {
      wrong: 'Das ist der Mann, wessen Auto ich kenne.',
      right: 'Das ist der Mann, dessen Auto ich kenne.',
      why: 'في الموصولة نستخدم dessen/deren، لا wessen. wessen استفهامية/موصولة حرة في تركيب آخر.',
    },
    {
      wrong: 'Der Mann, dem ich sehe, ist mein Nachbar.',
      right: 'Der Mann, den ich sehe, ist mein Nachbar.',
      why: 'sehen يطلب Akkusativ، وليس Dativ. dem تصلح مع helfen أو بعد حرف جر Dativ.',
    },
  ],
  related: [
    { kind: 'demonstrative', reason: 'der/die/das تعمل إشارية في الرئيسية وموصولة في التابعة.' },
    { kind: 'interrogative', reason: 'wer/was/wessen تظهر في الموصولة الحرة والأسئلة.' },
    { kind: 'personal', reason: 'الضمير الموصول يحل محل اسم، لكنه لا يأخذ شخصه من الفعل.' },
  ],
  articleLink:
    'der/die/das كأداة تعريف لها الجدول الكامل في قسم الأدوات والمحددات. هنا نستخدمها ضميراً موصولاً، والحالة تأتي من داخل الجملة الموصولة.',
}

export const INTERROGATIVE_PRONOUN: PronounCategory = {
  id: 'interrogative',
  de: 'Interrogativpronomen',
  ar: 'الضمائر الاستفهامية',
  short: 'استفهامية',
  level: 'A1',
  gloss: 'من؟ ماذا؟ أيّ؟ أي نوع؟… ضمير يفتح سؤالاً.',
  job: 'يسأل عن شخص أو شيء أو اختيار من مجموعة أو نوع. wer/was يسألان سؤالاً مفتوحاً، welcher يختار من مجموعة معروفة، was für ein يسأل عن النوع/الصنف. الضمير الاستفهامي قد يقف وحده أو يسبق اسماً كأداة استفهام.',
  core: 'wer/was للهوية المفتوحة، welcher للاختيار، was für ein للنوع.',
  intro:
    'كلها تُترجم إلى «من/ماذا/أي»، لكنها لا تتبادل. wer وwas لا يعرفان جنساً ولا عدداً؛ welcher وwas für ein يطابقان الاسم الذي يسألان عنه. والحالة تتغير بحسب وظيفة السؤال: من فعل؟ من رأى؟ لمن أعطى؟',
  caseLogic:
    'wer: Nominativ wer، Akkusativ wen، Dativ wem، Genitiv wessen. was: Nominativ/Akkusativ was، ولا Dativ له؛ Genitiv wessen. welcher: الحالة من وظيفته، والجنس/العدد من الاسم المذكور أو المفهوم. was für ein: ein يتصرف بحسب حالة الاسم وجنسه.',
  agreement:
    'wer/was لا يطابقان شيئاً؛ السؤال مفتوح. welcher يطابق الاسم: welcher Mann، welche Frau، welches Kind، welche Kinder. was für ein يطابق الاسم بعد ein: was für ein Mann، was für eine Frau، was für ein Kind.',
  position:
    'الضمير الاستفهامي أول السؤال عادةً. إذا كان مع حرف جر، يتقدم الحرف: Mit wem…؟ / Für wen…؟ ومع was تندمج بعض حروف الجر: womit، worüber، woran. لا تضع الضمير في نهاية السؤال.',
  determinerBoundary:
    'welcher وwas für ein قبل الاسم أداتا استفهام. welcher وحده ضمير، وكذلك was für einer/eins، بينما يبقى was für ein أداة قبل الاسم. الفرق بين الأداة والضمير موضح في قسم الأدوات والمحددات؛ هنا الضمائر الاستفهامية.',
  forms: [
    'wer',
    'wen',
    'wem',
    'wessen',
    'was',
    'welcher',
    'welche',
    'welches',
    'welchen',
    'welchem',
    'was für ein',
    'was für eine',
    'was für einen',
    'was für einem',
    'was für einer',
    'was für eins',
  ],
  tables: [
    {
      id: 'interrogative-wer-was',
      title: 'wer / was',
      de: 'wer und was',
      columns: ['الضمير', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
      note:
        'wer للسؤال عن الأشخاص (وأحياناً عن كائنات مُشخَّصة)، وwas عن الأشياء والأفكار والجمل. was لا يملك صيغة Dativ؛ مع حروف الجر نستخدم تراكيب مثل womit، worüber، woran.',
      rows: [
        {
          label: 'شخص',
          labelDe: 'wer',
          cells: ['wer', 'wen', 'wem', 'wessen'],
          key: true,
        },
        {
          label: 'شيء',
          labelDe: 'was',
          cells: ['was', 'was', '—', 'wessen'],
        },
      ],
    },
    {
      id: 'interrogative-welcher',
      title: 'welcher: أيّ…؟',
      de: 'welcher, welche, welches',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'welcher يختار من مجموعة معروفة. قبل الاسم أداة استفهام، ووحده ضمير: Welchen Film? / Welchen meinst du? النهاية تتبع الاسم المسؤول عنه.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['welcher', 'welche', 'welches', 'welche'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['welchen', 'welche', 'welches', 'welche'] },
        { label: 'Dativ', cells: ['welchem', 'welcher', 'welchem', 'welchen'] },
        { label: 'Genitiv', cells: ['welches', 'welcher', 'welches', 'welcher'] },
      ],
    },
    {
      id: 'interrogative-was-fuer',
      title: 'was für ein: أي نوع…؟',
      de: 'was für ein',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'ein يتصرف بعد was für بحسب جنس الاسم وحالته. في الجمع لا يظهر ein: Was für Bücher liest du? هذه الصيغ أدوات قبل الاسم. وإذا وقف التركيب وحده صار was für einer/eins ضميراً: Was für einer ist das?',
      rows: [
        {
          label: 'Nominativ',
          cells: ['was für ein', 'was für eine', 'was für ein', 'was für'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['was für einen', 'was für eine', 'was für ein', 'was für'],
        },
        {
          label: 'Dativ',
          cells: ['was für einem', 'was für einer', 'was für einem', 'was für'],
        },
        {
          label: 'Genitiv',
          cells: ['was für eines', 'was für einer', 'was für eines', 'was für'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Wer hat das gesagt?',
      ar: 'من قال ذلك؟',
      focus: 'wer فاعل في Nominativ؛ السؤال عن شخص.',
    },
    {
      de: 'Wen hast du gesehen?',
      ar: 'من رأيت؟',
      focus: 'wen مفعول مباشر بعد sehen؛ Akkusativ.',
    },
    {
      de: 'Wem hast du geholfen?',
      ar: 'من ساعدت؟',
      focus: 'helfen يطلب Dativ، لذلك wem لا wen.',
    },
    {
      de: 'Wessen Buch ist das?',
      ar: 'كتابُ مَن هذا؟',
      focus: 'wessen Genitiv يسأل عن المالك؛ يتبعه الاسم المملوك.',
    },
    {
      de: 'Was machst du heute?',
      ar: 'ماذا تفعل اليوم؟',
      focus: 'was مفعول مباشر؛ لا جنس ولا عدد.',
    },
    {
      de: 'Welchen Film möchtest du sehen?',
      ar: 'أي فيلم تريد مشاهدته؟',
      focus: 'Film مذكر مفعول مباشر ← welchen.',
    },
    {
      de: 'Welcher von beiden ist deiner?',
      ar: 'أيّهما لك؟',
      focus: 'welcher ضمير منفصل مذكر في Nominativ؛ من بين اثنين.',
    },
    {
      de: 'Was für ein Auto fährst du?',
      ar: 'أي نوع من السيارات تقود؟',
      focus: 'was für ein أداة استفهام عن النوع؛ Auto محايد في Akkusativ، وein لا يتغير.',
    },
  ],
  contrasts: [
    {
      other: 'wer / welcher',
      diff: 'wer سؤال مفتوح عن هوية شخص. welcher اختيار من مجموعة محددة أو معروفة. الجواب عن wer اسم جديد؛ الجواب عن welcher أحد أفراد المجموعة.',
      example: {
        de: 'Wer kommt? / Welcher Student kommt?',
        ar: 'من يأتي؟ / أي طالب يأتي؟',
        focus: 'الأول مفتوح، والثاني يختار من طلاب معروفين.',
      },
    },
    {
      other: 'was / was für ein',
      diff: 'was يسأل عن الشيء نفسه أو عن محتوى. was für ein يسأل عن النوع/الصنف. الأول لا يطابق جنساً، والثاني يطابق الاسم.',
      example: {
        de: 'Was ist das? / Was für ein Gerät ist das?',
        ar: 'ما هذا؟ / أي نوع من الأجهزة هذا؟',
        focus: 'هوية الشيء مقابل نوعه.',
      },
    },
    {
      other: 'wessen / dessen, deren',
      diff: 'wessen استفهامية تسأل «لمن؟». dessen/deren موصولة تحمل الملكية داخل جملة موصولة. wessen تفتح سؤالاً، وdessen/deren تعودان على مرجع سابق.',
      example: {
        de: 'Wessen Auto ist das? / Der Mann, dessen Auto das ist…',
        ar: 'سيارة مَن هذه؟ / الرجل الذي سيارته هذه…',
        focus: 'سؤال عن المالك مقابل ربط ملكية بمرجع.',
      },
    },
    {
      other: 'welcher / der',
      diff: 'welcher استفهامية أو موصولة بديلة، وder أداة/موصول أساسي. في السؤال لا نستخدم der وحدها بمعنى «أي؟».',
      example: {
        de: 'Welcher Film? / Der Film, den ich sah…',
        ar: 'أي فيلم؟ / الفيلم الذي رأيته…',
        focus: 'اختيار في السؤال، وربط في الموصولة.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Wer hast du gesehen?',
      right: 'Wen hast du gesehen?',
      why: 'الضمير مفعول مباشر بعد sehen، فيأخذ Akkusativ wen.',
    },
    {
      wrong: 'Wessen hast du gesehen?',
      right: 'Wen hast du gesehen?',
      why: 'wessen يسأل عن الملكية، ولا يصلح مفعولاً مباشراً لـsehen.',
    },
    {
      wrong: 'Welcher Film hast du gesehen?',
      right: 'Welchen Film hast du gesehen?',
      why: 'Film مذكر مفعول مباشر ← welchen. النهاية تتبع وظيفة الاسم في السؤال.',
    },
    {
      wrong: 'Wem Buch ist das?',
      right: 'Wessen Buch ist das?',
      why: 'السؤال عن المالك يحتاج Genitiv wessen، لا Dativ wem.',
    },
  ],
  related: [
    { kind: 'relative', reason: 'wer/was تفتحان موصولة حرة، وwessen تشبه dessen/deren.' },
    { kind: 'indefinite', reason: 'الجواب قد يكون jemand/etwas، والسؤال يحدد نوعه.' },
    { kind: 'demonstrative', reason: 'welcher يشارك أدوات الإشارة في الاختيار من مجموعة.' },
  ],
  articleLink:
    'welcher وwas für ein قبل الاسم أداتا استفهام؛ الفرق بين الأداة والضمير في قسم الأدوات والمحددات. هنا الضمائر الاستفهامية.',
}
