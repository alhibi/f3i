import type { PronounCategory } from '../lib/pronounTypes'

export const PERSONAL_PRONOUN: PronounCategory = {
  id: 'personal',
  de: 'Personalpronomen',
  ar: 'الضمائر الشخصية',
  short: 'شخصية',
  level: 'A1',
  gloss: 'أنا، أنت، هو، هي… الضمير الذي يقوم بالفعل أو يقع عليه.',
  job: 'يمثل المتكلم أو المخاطب أو شخصاً/شيئاً تحدثنا عنه، ويحل محل الاسم في الجملة. الشخص والعدد يحددان الصيغة، والحالة تحددها وظيفته: فاعل، مفعول مباشر، مفعول غير مباشر، أو مضاف إليه. كثير من الأفعال وحروف الجر تطلب Dativ.',
  core: 'الشخص والعدد يختاران الصف، والحالة تختار العمود.',
  intro:
    'الضمير الشخصي هو أكثر الضمائر حركةً في الجملة. لا يكفي أن تعرف أنه يعني «هو» أو «أنا»؛ عليك أن تسأل: ما وظيفته هنا؟ الفاعل يبقى في Nominativ، والمفعول المباشر يذهب إلى Akkusativ، وكثير من الأفعال وحروف الجر تطلب Dativ، وقليل من التراكيب الرسمية تطلب Genitiv.',
  caseLogic:
    'الحالة تأتي من خارج الضمير: من الفعل أو حرف الجر أو موقع الضمير في الجملة. helfen وdanken وgehören وأفعال Dativ أخرى تطلب Dativ؛ sehen وlieben وbrauchen تطلب Akkusativ؛ für وohne وgegen تطلب Akkusativ؛ mit وnach وaus تطلب Dativ. لا تحفظ الضمير بمعزل عن الفعل.',
  agreement:
    'المتكلم والمخاطب لا يتغيران بحسب جنس المتكلم: ich وdu صيغتان محايدتان. الجنس يظهر في الغائب المفرد: er (مذكر)، sie (مؤنث)، es (محايد). الجمع sie يخدم «هم/هن»، وSie الرسمية تخدم مفرداً أو جمعاً.',
  position:
    'يقع الضمير في موضع الاسم الذي يحل محله: قبل الفعل المصرّف أو بعده، أو بعد حرف الجر. الضمير الشخصي لا يسبق اسماً ولا يحدده؛ إن سبق اسماً فهو ليس ضميراً شخصياً.',
  forms: [
    'ich',
    'mich',
    'mir',
    'meiner',
    'du',
    'dich',
    'dir',
    'deiner',
    'er',
    'ihn',
    'ihm',
    'seiner',
    'sie',
    'ihr',
    'ihrer',
    'es',
    'wir',
    'uns',
    'unser',
    'ihr',
    'euch',
    'euer',
    'sie',
    'ihnen',
    'Sie',
    'Ihnen',
    'Ihrer',
  ],
  tables: [
    {
      id: 'personal-cases',
      title: 'الضمائر الشخصية في الحالات الأربع',
      de: 'Personalpronomen: Nominativ bis Genitiv',
      columns: ['الشخص', 'Nom.', 'Akk.', 'Dat.', 'Gen.'],
      note:
        'العمود Gen. رسمي/أدبي وقليل الاستخدام: يظهر مع أفعال أو حروف جر تطلب Genitiv، مثل gedenken. في الكلام اليومي تُستبدل غالباً بتركيب آخر. لاحظ أن unser وeuer في Genitiv بلا نهاية.',
      rows: [
        {
          label: 'أنا',
          labelDe: 'ich',
          cells: ['ich', 'mich', 'mir', 'meiner'],
          key: true,
        },
        {
          label: 'أنت',
          labelDe: 'du',
          cells: ['du', 'dich', 'dir', 'deiner'],
        },
        {
          label: 'هو',
          labelDe: 'er',
          cells: ['er', 'ihn', 'ihm', 'seiner'],
        },
        {
          label: 'هي',
          labelDe: 'sie',
          cells: ['sie', 'sie', 'ihr', 'ihrer'],
        },
        {
          label: 'محايد',
          labelDe: 'es',
          cells: ['es', 'es', 'ihm', 'seiner'],
        },
        {
          label: 'نحن',
          labelDe: 'wir',
          cells: ['wir', 'uns', 'uns', 'unser'],
        },
        {
          label: 'أنتم',
          labelDe: 'ihr',
          cells: ['ihr', 'euch', 'euch', 'euer'],
        },
        {
          label: 'هم / هن',
          labelDe: 'sie',
          cells: ['sie', 'sie', 'ihnen', 'ihrer'],
        },
        {
          label: 'أنتم الرسمي',
          labelDe: 'Sie',
          cells: ['Sie', 'Sie', 'Ihnen', 'Ihrer'],
          key: true,
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich sehe ihn, aber er sieht mich nicht.',
      ar: 'أراه، لكنه لا يراني.',
      focus: 'ich وer فاعلان في Nominativ؛ ihn وmich مفعولان مباشران في Akkusativ.',
    },
    {
      de: 'Kannst du mir helfen?',
      ar: 'هل يمكنك مساعدتي؟',
      focus: 'helfen يطلب Dativ، لذلك mir لا mich.',
    },
    {
      de: 'Ich gebe ihr das Buch.',
      ar: 'أعطيها الكتاب.',
      focus: 'ihr هنا Dativ للغائبة المفردة، وليست ضمير ملكية.',
    },
    {
      de: 'Meine Großmutter ist gestorben. Wir gedenken ihrer.',
      ar: 'توفيت جدتي. نتذكرها.',
      focus: 'gedenken يطلب Genitiv؛ ihrer تعود على المؤنث المفرد. التركيب رسمي.',
    },
    {
      de: 'Sie kommt heute später.',
      ar: 'ستأتي متأخرة اليوم.',
      focus: 'في بداية الجملة تُكتب Sie كبيرة للغائبة المفردة وللمخاطبة الرسمية؛ لكن الفعل المفرد kommt يكشف أنها هنا الغائبة المفردة، لأن المخاطبة الرسمية تأخذ kommen.',
    },
    {
      de: 'Sie kommen heute später.',
      ar: 'سيأتون متأخرين اليوم.',
      focus: 'في بداية الجملة تُكتب Sie كبيرة للغائب الجمع وللمخاطبة الرسمية؛ السياق وحده يحدد المقصود هنا.',
    },
    {
      de: 'Kommen Sie morgen?',
      ar: 'هل تحضرون غداً؟',
      focus: 'Sie كبيرة = مخاطبة رسمية؛ الفعل kommen بصيغة الجمع، وتصلح لمفرد أو جمع.',
    },
    {
      de: 'Das Buch ist neu. Ich habe es gestern gekauft.',
      ar: 'الكتاب جديد. اشتريته أمس.',
      focus: 'es ضمير شخصي محايد يعود على das Buch؛ ليس فاعلاً صورياً هنا.',
    },
  ],
  contrasts: [
    {
      other: 'ich / mich / mir',
      diff: 'الكلمة نفسها يتغير شكلها بحسب الوظيفة، لا بحسب مزاج المتكلم. ich فاعل، mich مفعول مباشر، mir مفعول غير مباشر أو بعد حرف جر Dativ.',
      example: {
        de: 'Ich sehe dich. Hilfst du mir?',
        ar: 'أراك. هل تساعدني؟',
        focus: 'dich بعد sehen في Akkusativ؛ mir بعد helfen في Dativ.',
      },
    },
    {
      other: 'sie / Sie',
      diff: 'في وسط الجملة تُكتب sie للغائبة أو الغائبين، وSie للمخاطبة الرسمية. أما في أول الجملة فتُكتب كلتاهما كبيرة، وقد يلزم السياق للتمييز.',
      example: {
        de: 'Sie kommt. / Sie kommen. / Kommen Sie?',
        ar: 'ستأتي. / سيأتون. / هل تحضرون؟',
        focus: 'الفعل يميز الغائبة المفردة؛ وفي بداية الجملة يميز السياق بين الغائبين والمخاطبة الرسمية.',
      },
    },
    {
      other: 'es / es (الضمير الصوري)',
      diff: 'es قد يعود على اسم محايد، وقد يكون فاعلاً صورياً لا يعود على شيء، كما في الطقس وes gibt. السياق وحده يحدد الوظيفة.',
      example: {
        de: 'Das Buch? Ich habe es gelesen. / Es regnet.',
        ar: 'الكتاب؟ قرأته. / تمطر.',
        focus: 'في الأول es مفعول يعود على كتاب؛ في الثاني فاعل صوري للطقس.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich helfe dich.',
      right: 'Ich helfe dir.',
      why: 'helfen من أفعال Dativ، فالمفعول غير المباشر يأخذ dir لا dich.',
    },
    {
      wrong: 'Das ist für ich.',
      right: 'Das ist für mich.',
      why: 'für يطلب Akkusativ، والضمير بعد حرف الجر يأخذ حالة الحرف.',
    },
    {
      wrong: 'Kann ich Sie helfen?',
      right: 'Kann ich Ihnen helfen?',
      why: 'helfen يطلب Dativ؛ في المخاطبة الرسمية يكون الضمير Ihnen لا Sie.',
    },
    {
      wrong: 'Wir gedenken sie.',
      right: 'Wir gedenken ihrer.',
      why: 'gedenken يطلب Genitiv. التركيب رسمي، لكنه يظهر في النصوص والخطب.',
    },
    {
      wrong: 'Gestern habe Ich dich gesehen.',
      right: 'Gestern habe ich dich gesehen.',
      why: 'ich تُكتب صغيرة إلا في أول الجملة. الكبر في وسط الجملة خطأ إملائي، ولا يعطي صيغة رسمية.',
    },
  ],
  related: [
    { kind: 'reflexive', reason: 'الضمير الانعكاسي يعود على الفاعل نفسه.' },
    { kind: 'possessive', reason: 'من صيغ الملكية تعرف مالك الشيء، لا مجرد شخصه.' },
    { kind: 'impersonal', reason: 'es وman وSie توسّع وظائف الشخص والمرجع.' },
  ],
}

export const POSSESSIVE_PRONOUN: PronounCategory = {
  id: 'possessive',
  de: 'Possessivpronomen',
  ar: 'الضمائر الملكية',
  short: 'ملكية',
  level: 'A1',
  gloss: 'ملكي، ملكك، ملكه… ضمير يحدد المالك ويقف وحده.',
  job: 'يدل على المالك (أنا، أنت، هو…) وعلى الشيء المملوك في الوقت نفسه. حين يقف وحده يحل محل الاسم كاملاً: «هذا كتابي» بدل «هذا كتاب أنا». وحين يسبق اسماً يصبح أداة تحديد، لا ضميراً منفصلاً.',
  core: 'الجذر يقول من المالك، والنهاية تقول جنس الشيء المملوك وعدده وحالته.',
  intro:
    'في الألمانية شيئان متجاوران ويختلفان: Possessivartikel قبل الاسم (mein Bruder) وPossessivpronomen وحده (meiner). الأول يحدد الاسم، والثاني يحل محله. النهاية في الحالتين تتبع الشيء المملوك، لا المالك: mein Vater وmeine Mutter وmein Kind.',
  caseLogic:
    'حالة الضمير الملكي تأتي من وظيفته في الجملة: meiner فاعل، meinen مفعول مباشر، meinem مفعول غير مباشر، meines مضاف إليه. النهاية ليست حالة المالك.',
  agreement:
    'جنس الشيء المملوك وعدده يحددان النهاية: مذكر meiner/meinen/meinem/meines؛ محايد mein(e)s؛ مؤنث meine/meine/meiner/meiner؛ جمع meine/meine/meinen/meiner. المالك يحدد الجذر فقط: mein، dein، sein، ihr، unser، euer، ihr، Ihr.',
  position:
    'الضمير المنفصل يقف وحده ولا يتبعه اسم. إذا تبعه اسم فهو أداة ملكية (Possessivartikel) وتأخذ نهايات ein-words. لا تخلط بين «هذا كتابي» (Das ist mein Buch) و«هذا لي/كتابي» (Das ist meins / meines).',
  determinerBoundary:
    'هذه الصفحة تملك الضمير المنفصل. أداة الملكية قبل الاسم ونهايات ein-words تبقى في قسم الأدوات والمحددات، حتى لا يتكرر الجدول نفسه في مكانين.',
  forms: [
    'mein',
    'meine',
    'meinen',
    'meinem',
    'meiner',
    'meines',
    'meins',
    'dein',
    'deine',
    'deinen',
    'deinem',
    'deiner',
    'deines',
    'deins',
    'sein',
    'seine',
    'seinen',
    'seinem',
    'seiner',
    'seines',
    'seins',
    'ihr',
    'ihre',
    'ihren',
    'ihrem',
    'ihrer',
    'ihres',
    'ihrs',
    'unser',
    'unsere',
    'unseren',
    'unserem',
    'unserer',
    'unseres',
    'unsers',
    'euer',
    'eure',
    'euren',
    'eurem',
    'eurer',
    'euerer',
    'eures',
    'eueres',
    'Ihr',
    'Ihre',
    'Ihren',
    'Ihrem',
    'Ihrer',
    'Ihres',
  ],
  tables: [
    {
      id: 'possessive-standalone',
      title: 'الضمير الملكي المنفصل',
      de: 'Possessivpronomen ohne Nomen',
      columns: ['الحالة', 'مذكر', 'محايد', 'مؤنث', 'جمع'],
      note:
        'المثال كله على الجذر mein-. المحايد يقبل meins (شائع) وmeines (كامل/رسمي أكثر) في Nom. وAkk. صيغ Gen. نادرة في الكلام اليومي. الجذور الأخرى تأخذ النهايات نفسها.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['meiner', 'mein(e)s', 'meine', 'meine'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['meinen', 'mein(e)s', 'meine', 'meine'],
        },
        {
          label: 'Dativ',
          cells: ['meinem', 'meinem', 'meiner', 'meinen'],
        },
        {
          label: 'Genitiv',
          cells: ['meines', 'meines', 'meiner', 'meiner'],
        },
      ],
    },
    {
      id: 'possessive-stems',
      title: 'جذور الملكية: من المالك؟',
      de: 'Possessivstämme',
      columns: ['المالك', 'الضمير', 'الجذر', 'منفصل (مذكر Nom.)', 'المعنى'],
      note:
        'euer تفقد e قبل النهاية: eure, euren, eurem, eurer, eures. ويجوز unser/unsre. الصيغة المنفصلة القياسية لـeuer هي euerer، والشائع اليوم eurer. Sie الرسمية تحافظ على كبر I في Ihr/Ihnen.',
      rows: [
        { label: 'أنا', cells: ['ich', 'mein', 'meiner', 'ملكي'] },
        { label: 'أنت', cells: ['du', 'dein', 'deiner', 'ملكك'] },
        { label: 'هو', cells: ['er', 'sein', 'seiner', 'ملكه'] },
        { label: 'هي', cells: ['sie', 'ihr', 'ihrer', 'ملكها'] },
        {
          label: 'شيء (محايد)',
          cells: ['es', 'sein', 'seiner', 'ملكه (لشيء)'],
        },
        { label: 'نحن', cells: ['wir', 'unser', 'unserer', 'ملكنا'] },
        { label: 'أنتم', cells: ['ihr', 'euer', 'euerer (eurer)', 'ملككم'] },
        { label: 'هم/هن', cells: ['sie', 'ihr', 'ihrer', 'ملكهم'] },
        {
          label: 'أنتم الرسمي',
          cells: ['Sie', 'Ihr', 'Ihrer', 'ملككم (رسمي)'],
          key: true,
        },
      ],
    },
    {
      id: 'possessive-boundary',
      title: 'أداة تحدد، أم ضمير يقف وحده؟',
      de: 'Artikel oder Pronomen?',
      wrap: true,
      columns: ['البنية', 'مثال', 'الوظيفة'],
      note:
        'هذا جدول فروق لا جدول تصريف كامل. جداول أداة الملكية ونهايات ein-words في قسم الأدوات والمحددات.',
      rows: [
        {
          label: 'أداة + اسم',
          cells: ['mein Bruder', 'تحدد الاسم، والاسم يحدد الجنس'],
          key: true,
        },
        {
          label: 'ضمير منفصل',
          cells: ['meiner', 'يحل محل الاسم كاملاً'],
        },
        {
          label: 'أداة + اسم',
          cells: ['meine Jacke', 'النهاية -e لأن الاسم مؤنث'],
        },
        {
          label: 'ضمير منفصل',
          cells: ['meine', 'يحل محل اسم مؤنث مفرد في هذا السياق؛ وقد يدل على الجمع أيضًا'],
        },
        {
          label: 'أداة + اسم',
          cells: ['mein Buch', 'لا نهاية في Nom. المحايد'],
        },
        {
          label: 'ضمير منفصل',
          cells: ['meins / meines', 'ضمير محايد منفصل'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Das ist mein Bruder.',
      ar: 'هذا أخي.',
      focus: 'mein أداة ملكية قبل اسم مذكر في Nominativ؛ ليست ضميراً منفصلاً.',
    },
    {
      de: 'Das ist meiner.',
      ar: 'هذا لي.',
      focus: 'meiner ضمير منفصل مذكر في Nominativ؛ الاسم غير مذكور.',
    },
    {
      de: 'Meine Jacke ist neu, deine ist alt.',
      ar: 'معطفي جديد، ومعطفك قديم.',
      focus: 'meine أداة قبل Jacke؛ deine ضمير منفصل يحل محل Jacke.',
    },
    {
      de: 'Ich habe mein Buch vergessen. Hast du deins?',
      ar: 'نسيت كتابي. هل معك كتابك؟',
      focus: 'deins ضمير محايد منفصل؛ لا يعيد Buch حرفياً لكنه يشير إليه.',
    },
    {
      de: 'Das ist das Auto meines Bruders.',
      ar: 'هذه سيارة أخي.',
      focus: 'meines أداة ملكية في Genitiv قبل Bruders؛ الملكية هنا ليست ضميراً منفصلاً.',
    },
    {
      de: 'Unser Haus ist kleiner als eures.',
      ar: 'بيتنا أصغر من بيتكم.',
      focus: 'eures ضمير منفصل محايد في Nominativ، والجذر euer فقد e.',
    },
    {
      de: 'Eure Mutter wartet draußen.',
      ar: 'أمكم تنتظر في الخارج.',
      focus: 'euer + -e للمؤنث تصبح eure؛ لا نقول euer Mutter.',
    },
  ],
  contrasts: [
    {
      other: 'mein / meiner / meins',
      diff: 'mein قبل اسم مذكر أو محايد في Nominativ؛ meiner ضمير منفصل مذكر؛ meins ضمير منفصل محايد شائع. الشكل يتبع الشيء المملوك، والمعنى يتبع المالك.',
      example: {
        de: 'Dein Hund ist alt; meiner ist noch älter. Dein Buch ist neu; meins ist das Neueste.',
        ar: 'كلبك عجوز، وكلبي أكبر منه سنًّا. كتابك جديد، وكتابي هو الأحدث.',
        focus:
          'الجذر mein- يعود على المتكلم في الجملتين، والاسم المملوك (Hund مذكر / Buch محايد) يغيّر النهاية والضمير.',
      },
    },
    {
      other: 'sein / ihr / Ihr',
      diff: 'sein = ملكه (هو أو شيء محايد)، ihr = ملكها أو ملكهم/هن، Ihr = ملككم الرسمي. السياق والجنس يمنعان الالتباس.',
      example: {
        de: 'Sein Auto ist rot, ihr Auto ist blau, Ihr Auto steht dort.',
        ar: 'سيارته حمراء، وسيارتها/سيارتهم زرقاء، وسيارتكم الرسمية هناك.',
        focus: 'الجذر وحده لا يكفي؛ المرجع والموقف يحددان الملكية.',
      },
    },
    {
      other: 'mein (أداة) / meiner (ضمير)',
      diff: 'الأول لا يقف وحده، والثاني لا يتبعه اسم. إذا تبعه اسم فأنت في باب أدوات التحديد، لا في باب الضمائر المنفصلة.',
      example: {
        de: 'Mein Bruder kommt. Meiner kommt auch.',
        ar: 'أخي يأتي. وأخي أيضاً يأتي.',
        focus: 'الأول أداة + اسم؛ الثاني ضمير منفصل.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Das ist meinen Bruder.',
      right: 'Das ist mein Bruder.',
      why: 'وظيفة الخبر هنا Nominativ، والاسم مذكر؛ meinen حالة Akkusativ ولا تصلح هنا.',
    },
    {
      wrong: 'Ich helfe meinen Bruder.',
      right: 'Ich helfe meinem Bruder.',
      why: 'helfen يطلب Dativ؛ النهاية -em للمذكر في Dativ.',
    },
    {
      wrong: 'Euer Mutter kommt.',
      right: 'Eure Mutter kommt.',
      why: 'euer قبل اسم مؤنث تفقد e وتأخذ -e: eure. الشكل euer يبقى للمذكر/المحايد.',
    },
    {
      wrong: 'Das ist meins Bruder.',
      right: 'Das ist mein Bruder.',
      why: 'meins ضمير منفصل لا يسبق اسماً. قبل الاسم نستخدم mein.',
    },
  ],
  related: [
    { kind: 'personal', reason: 'من صيغة الشخص تعرف جذر الملكية.' },
    { kind: 'demonstrative', reason: 'أدوات الإشارة تشبه أدوات الملكية في الحد بين الأداة والضمير.' },
    { kind: 'interrogative', reason: 'wessen يسأل عن المالك، وwelcher يختار من مجموعة.' },
  ],
  articleLink:
    'أداة الملكية قبل الاسم (mein Bruder) ونهايات ein-words في قسم الأدوات والمحددات. هنا الضمير المنفصل فقط، بلا جدول أداة مكرر.',
}

export const REFLEXIVE_PRONOUN: PronounCategory = {
  id: 'reflexive',
  de: 'Reflexivpronomen',
  ar: 'الضمائر الانعكاسية',
  short: 'انعكاسية',
  level: 'A2',
  gloss: 'نفسي، نفسك، نفسه… ضمير يعود على فاعل الجملة.',
  job: 'يجعل المفعول يعود على الفاعل نفسه، أو يرتبط بفعل انعكاسي لا يكتمل معناه بدونه. لا يوجد ضمير انعكاسي في Nominativ؛ لأن الفاعل هو مصدر الفعل، والانعكاس يظهر في المفعول.',
  core: 'الفاعل هو المرجع؛ والضمير يأخذ Akkusativ إن كان المفعول المباشر، وDativ إن كان المفعول غير المباشر.',
  intro:
    'الضمير الانعكاسي يشبه المرآة: من يقوم بالفعل هو من يقع عليه. لكن المرآة قد تكون مباشرة (Ich wasche mich) أو غير مباشرة (Ich wasche mir die Hände). الفرق بين mich وmir ليس أسلوباً؛ إنه فرق بين مفعولين.',
  caseLogic:
    'اختر Akkusativ إذا كان الفعل يحتاج مفعولاً مباشراً يعود على الفاعل: sich waschen, sich freuen, sich erinnern. اختر Dativ إذا كان هناك مفعول مباشر آخر: Ich wasche mir die Hände، Ich sehe mir den Film an. لا تخلط بين Dativ الانعكاسي وDativ المفعول العادي في أفعال مثل helfen وdanken.',
  agreement:
    'الصيغة تتبع الشخص والعدد: mich/dich/sich/uns/euch/sich. الغائب المفرد والجمع والمخاطب الرسمي يشتركون في sich؛ لذلك لا يظهر جنس الفاعل في الضمير نفسه.',
  position:
    'يقع عادةً بعد الفعل المصرّف أو بعد الضمير الفاعل، ويمكن أن يتقدم في الجملة التابعة. مع الفعل الانعكاسي يبقى الضمير قريباً من الفعل، ولا يسبق اسماً.',
  forms: [
    'mich',
    'mir',
    'dich',
    'dir',
    'sich',
    'uns',
    'euch',
    'sich',
    'mich',
    'dich',
    'sich',
  ],
  tables: [
    {
      id: 'reflexive-cases',
      title: 'الضمير الانعكاسي: Akkusativ وDativ',
      de: 'Reflexivpronomen',
      columns: ['الشخص', 'Akkusativ', 'Dativ'],
      note:
        'لا يوجد صف Nominativ. sich يخدم الغائب المفرد والجمع والمخاطب الرسمي. في الجمع قد يحمل sich معنى متبادلاً أيضاً، لكن einander أوضح.',
      rows: [
        {
          label: 'أنا',
          labelDe: 'ich',
          cells: ['mich', 'mir'],
          key: true,
        },
        { label: 'أنت', labelDe: 'du', cells: ['dich', 'dir'] },
        { label: 'هو / هي / محايد', labelDe: 'er/sie/es', cells: ['sich', 'sich'] },
        { label: 'نحن', labelDe: 'wir', cells: ['uns', 'uns'] },
        { label: 'أنتم', labelDe: 'ihr', cells: ['euch', 'euch'] },
        { label: 'هم / هن', labelDe: 'sie', cells: ['sich', 'sich'] },
        { label: 'أنتم الرسمي', labelDe: 'Sie', cells: ['sich', 'sich'] },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich wasche mich.',
      ar: 'أغسل نفسي.',
      focus: 'mich مفعول مباشر يعود على ich؛ Akkusativ.',
    },
    {
      de: 'Ich wasche mir die Hände.',
      ar: 'أغسل يديّ.',
      focus: 'die Hände مفعول مباشر، لذا يأخذ الضمير الانعكاسي Dativ: mir.',
    },
    {
      de: 'Er freut sich auf den Urlaub.',
      ar: 'يتطلع إلى العطلة.',
      focus: 'sich جزء من الفعل الانعكاسي sich freuen؛ لا يعني «نفسه» حرفياً في الترجمة.',
    },
    {
      de: 'Wir treffen uns um acht.',
      ar: 'نلتقي في الثامنة.',
      focus: 'uns يعود على wir. قد يكون لقاءً مشتركاً، والسياق يوضح.',
    },
    {
      de: 'Setzen Sie sich, bitte.',
      ar: 'تفضلوا بالجلوس، من فضلكم.',
      focus: 'المخاطبة الرسمية تأخذ sich، لا dich.',
    },
    {
      de: 'Sie sprechen miteinander.',
      ar: 'يتحدثون مع بعضهم.',
      focus: 'miteinander ضمير متبادل، لا انعكاسي؛ كل طرف يتحدث مع الآخر.',
    },
  ],
  contrasts: [
    {
      other: 'mich / mir',
      diff: 'mich مفعول مباشر، وmir مفعول غير مباشر. مع أعضاء الجسم نستخدم غالباً mir + أداة التعريف: Ich wasche mir die Hände. وIch wasche meine Hände صحيحة أيضاً، لكن التركيب الأول أكثر طبيعية هنا.',
      example: {
        de: 'Ich wasche mich. / Ich wasche mir das Gesicht.',
        ar: 'أغسل نفسي. / أغسل وجهي.',
        focus: 'الأول انعكاس مباشر؛ الثاني انعكاس غير مباشر مع عضو.',
      },
    },
    {
      other: 'sich / ihn',
      diff: 'sich يعود على الفاعل؛ ihn يعود على شخص آخر. الفعل نفسه قد يغيّر المعنى تماماً: Er sieht sich (يرى نفسه) / Er sieht ihn (يراه).',
      example: {
        de: 'Er sieht sich im Spiegel. Er sieht ihn im Spiegel.',
        ar: 'يرى نفسه في المرآة. يراه في المرآة.',
        focus: 'sich مرآة الفاعل؛ ihn شخص آخر.',
      },
    },
    {
      other: 'sich / einander',
      diff: 'sich في الجمع قد يكون انعكاسياً أو متبادلاً، وقد يلتبس المعنى. einander يصرّح بالتبادل: كل طرف يفعل بالآخر.',
      example: {
        de: 'Sie waschen sich. / Sie waschen einander.',
        ar: 'يغسلون أنفسهم/بعضهم. / يغسل كل منهم الآخر.',
        focus: 'sich يحتمل المعنيين؛ einander يزيل الالتباس.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich wasche mir.',
      right: 'Ich wasche mich.',
      why: 'waschen يحتاج مفعولاً مباشراً هنا؛ mir وحدها لا تكمل الفعل. mir تصلح عندما يوجد مفعول مباشر آخر: Ich wasche mir die Hände.',
    },
    {
      wrong: 'Ich wasche mich die Hände.',
      right: 'Ich wasche mir die Hände.',
      why: 'die Hände هي المفعول المباشر، فيأخذ الضمير الانعكاسي Dativ: mir.',
    },
    {
      wrong: 'Er freut ihn auf den Urlaub.',
      right: 'Er freut sich auf den Urlaub.',
      why: 'sich freuen فعل انعكاسي؛ ihn يحول المعنى إلى شخص آخر.',
    },
    {
      wrong: 'Setzen Sie dich.',
      right: 'Setzen Sie sich.',
      why: 'مع المخاطبة الرسمية Sie يكون الضمير الانعكاسي sich دائماً.',
    },
  ],
  related: [
    { kind: 'personal', reason: 'الضمير الانعكاسي مشتق من صيغ الشخص نفسها.' },
    { kind: 'reciprocal', reason: 'sich الجمع قد يكون متبادلاً، وeinander يوضحه.' },
    { kind: 'possessive', reason: 'مع أعضاء الجسم نستخدم غالباً mir + أداة التعريف بدل ضمير الملكية.' },
  ],
}
