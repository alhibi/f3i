import type { ArticleCategory } from '../lib/articleTypes'

export const INTERROGATIVE_ARTICLE: ArticleCategory = {
  id: 'interrogative',
  de: 'Interrogativartikel',
  ar: 'أداة الاستفهام',
  short: 'استفهام',
  level: 'A1',
  gloss: 'welcher؟ أي واحد من مجموعة معروفة، وwas für ein؟ أي نوع من الأشياء.',
  job: 'تسبق الاسم في السؤال. welcher تختار فرداً داخل مجموعة معروفة، وwas für ein تسأل عن النوع أو الصفة. كلتاهما تحمل الجنس والعدد والحالة، لكن على طريقة مختلفة.',
  core: 'welcher تأخذ نهايات der-words كاملة. was für ein تترك was für ثابتة وتصرّف ein وحدها؛ وفي الجمع يسقط ein تماماً: Was für Kinder?',
  intro:
    'السؤال بأداة ليس سؤالاً عن الاسم فقط. welcher Zug؟ يعني أن هناك قطارات معروفة وأريد تحديد واحد منها. Was für ein Zug؟ يعني أنني لا أعرف نوع القطار وأسأل عن صفته. اختيار الأداة يحدد نوع المعلومة المطلوبة.',
  caseLogic:
    'Welcher Zug (فاعل)، Welchen Zug (مفعول مباشر)، Mit welchem Zug (بعد حرف جر Dativ)، Welches Zuges (مضاف إليه، نادر). في was für ein يتصرف ein: was für einen، was für einem، was für eines. في الجمع لا ein، فتبقى الحالة على الاسم أو الصفة.',
  agreement:
    'welcher يتبع جنس الاسم وعدده: welcher Mann، welche Frau، welches Kind، welche Kinder. was für ein: ein/eine/ein بحسب الاسم المفرد، ولا ein في الجمع. الجمع قد يأخذ صفة قوية: Was für gute Bücher?',
  position:
    'في بداية السؤال أو بعد حرف الجر: Mit welchem Bus? / Was für ein Buch? ويمكن فصل was für: Was ist das für ein Buch? الفعل في السؤال يبقى في الموضع الثاني بعد العبارة الاسمية.',
  use:
    'الاختيار من مجموعة (Welcher Film?), السؤال عن النوع (Was für ein Film?), التعجب (Was für ein Tag!), والسؤال عن الصفة (Was für eine Farbe?). welcher لا تُستخدم ضميراً موصولاً في الكلام اليومي عادةً؛ ذلك باب آخر.',
  forms: [
    'welcher',
    'welche',
    'welches',
    'welchen',
    'welchem',
    'was für ein',
    'was für eine',
    'was für einen',
    'was für einem',
    'was für',
  ],
  tables: [
    {
      id: 'interrogative-welcher',
      title: 'welcher: أي واحد؟',
      de: 'Interrogativartikel: welcher, welche, welches',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'النهايات هي نهايات der نفسها. Genitiv welches/welcher قياسي لكنه نادر في الكلام. welcher هنا أداة قبل اسم؛ إذا وقفت وحدها صارت ضمير استفهام.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['welcher', 'welche', 'welches', 'welche'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['welchen', 'welche', 'welches', 'welche'],
        },
        {
          label: 'Dativ',
          cells: ['welchem', 'welcher', 'welchem', 'welchen'],
        },
        {
          label: 'Genitiv',
          cells: ['welches', 'welcher', 'welches', 'welcher'],
        },
      ],
    },
    {
      id: 'interrogative-was-fuer',
      title: 'was für ein: أي نوع؟',
      de: 'Interrogativartikel: was für ein',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'was für ثابتة، وein وحدها تتغير. في الجمع لا يوجد ein، لذلك تختفي الخانة: Was für Kinder? / Mit was für Kindern? والصفة إن وجدت تأخذ النهاية القوية: Was für gute Bücher?',
      rows: [
        {
          label: 'Nominativ',
          cells: [
            'was für ein',
            'was für eine',
            'was für ein',
            'was für —',
          ],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: [
            'was für einen',
            'was für eine',
            'was für ein',
            'was für —',
          ],
        },
        {
          label: 'Dativ',
          cells: [
            'was für einem',
            'was für einer',
            'was für einem',
            'was für —',
          ],
        },
        {
          label: 'Genitiv',
          cells: [
            'was für eines',
            'was für einer',
            'was für eines',
            'was für —',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Welcher Film läuft heute?',
      ar: 'أي فيلم يُعرض اليوم؟',
      focus: 'Film مذكر فاعل، فالنهاية -er.',
    },
    {
      de: 'Welchen Film möchtest du sehen?',
      ar: 'أي فيلم تريد أن ترى؟',
      focus: 'المفعول المباشر المذكر يأخذ -en.',
    },
    {
      de: 'Mit welchem Zug fährst du?',
      ar: 'بأي قطار تسافر؟',
      focus: 'mit يطلب Dativ، والمذكر welchem.',
    },
    {
      de: 'Was für ein Buch liest du?',
      ar: 'أي نوع من الكتب تقرأ؟',
      focus: 'السؤال عن النوع، لا عن فرد معروف؛ Buch محايد.',
    },
    {
      de: 'Was für eine Farbe magst du?',
      ar: 'أي لون تحب؟',
      focus: 'Farbe مؤنث، فـein تصبح eine.',
    },
    {
      de: 'Was für Kinder sind das?',
      ar: 'أي أطفال هؤلاء؟',
      focus: 'الجمع بلا ein؛ السؤال عن النوع مباشرة.',
    },
    {
      de: 'Was ist das für ein Gerät?',
      ar: 'ما هذا الجهاز؟',
      focus: 'صيغة مفصولة: was في بداية السؤال، وfür ein بعد الفعل.',
    },
    {
      de: 'Welches Buch nimmst du?',
      ar: 'أي كتاب تأخذ؟',
      focus: 'Buch محايد في Akkusativ، والصيغة welches.',
    },
  ],
  contrasts: [
    {
      other: 'welcher / was für ein',
      diff: 'welcher يسأل عن فرد داخل مجموعة معروفة: أي واحد؟ was für ein يسأل عن النوع أو الصفة: أي نوع؟ الجواب المتوقع مختلف.',
      example: {
        de: 'Welchen Wein möchtest du? / Was für einen Wein möchtest du?',
        ar: 'أي نبيذ تريد؟ / أي نوع من النبيذ تريد؟',
        focus: 'الأولى تختار من قائمة، والثانية تسأل عن الصفة.',
      },
    },
    {
      other: 'welcher / wer',
      diff: 'welcher لا تقف وحدها كأداة؛ تحتاج اسماً. wer ضمير استفهام مستقل يسأل عن شخص بلا اسم بعده، وتأتي صيغه wen/wem/wessen.',
      example: {
        de: 'Welcher Mann kommt? / Wer kommt?',
        ar: 'أي رجل يأتي؟ / من يأتي؟',
        focus: 'الاسم موجود في الأولى ومحذوف في الثانية.',
      },
    },
    {
      other: 'was für ein / so ein',
      diff: 'was für ein سؤال، وso ein تعجب أو وصف. كلاهما يصرّف ein، لكن الأول يطلب معلومة والثاني يعبّر عن انطباع.',
      example: {
        de: 'Was für ein Tag ist das? / So ein Tag!',
        ar: 'أي يوم هذا؟ / يا له من يوم!',
        focus: 'نفس التركيب تقريباً، ووظيفة مختلفة.',
      },
    },
    {
      other: 'welcher Film / welcher',
      diff: 'مع الاسم أداة استفهام، ووحدها ضمير استفهام. الضمير لا يسبق اسماً، ويأخذ الحالة من وظيفته: Welcher ist deiner? / Welchen nimmst du?',
      example: {
        de: 'Welcher Film ist neu? / Welcher ist neu?',
        ar: 'أي فيلم جديد؟ / أي واحد جديد؟',
        focus: 'الاسم بعدها يحدد أنها أداة، وغيابه يحدد أنها ضمير.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Welche Film läuft heute?',
      right: 'Welcher Film läuft heute?',
      why: 'Film مذكر فاعل، فالنهاية -er.',
    },
    {
      wrong: 'Mit welcher Zug fährst du?',
      right: 'Mit welchem Zug fährst du?',
      why: 'mit يطلب Dativ، والمذكر welchem.',
    },
    {
      wrong: 'Was für ein Kinder sind das?',
      right: 'Was für Kinder sind das?',
      why: 'الجمع لا يأخذ ein؛ تبقى was für وحدها.',
    },
    {
      wrong: 'Welchen Film ist gut?',
      right: 'Welcher Film ist gut?',
      why: 'Film فاعل في Nominativ، لا مفعول.',
    },
    {
      wrong: 'Was für eine Buch liest du?',
      right: 'Was für ein Buch liest du?',
      why: 'Buch محايد، فالصيغة ein لا eine.',
    },
  ],
  pronoun: {
    kind: 'interrogative',
    title: 'الضمائر الاستفهامية',
    reason:
      'Welcher وحدها ضمير استفهام، وwas für einer/eins كذلك. جداولها في عائلة الاستفهام، مع wer/was.',
  },
}

export const QUANTIFIER_ARTICLE: ArticleCategory = {
  id: 'quantifier',
  de: 'Quantifizierende Artikelwörter',
  ar: 'أدوات الكمية',
  short: 'كمية',
  level: 'A2',
  gloss: 'jeder، alle، beide، einige، mehrere: تحدد كمية أو توزيعاً قبل الاسم.',
  job: 'تحدد كمياً غير دقيق: كل فرد على حدة، أو الجميع، أو الاثنين، أو بعضاً، أو عدة. وهي تحمل الحالة مثل أي أداة، وتصبح شبه صفة إذا سبقها تعريف: die vielen Leute.',
  core: 'jeder للمفرد فقط، وbeide/mehrere للجمع؛ einige تأتي للجمع وللمفرد غير المعدود (einige Zeit، einiges Geld)، وmanche للجمع والمفرد (mancher Mann، manches Kind). alle للجمع في الأصل، لكنها تلزم المفرد مع اسم غير معدود أو مجرد في تراكيب فصيحة: aller Wein، alle Geduld. كلها تأخذ نهايات der-words عندما تسبق الاسم، وتأخذ النهاية الضعيفة إذا سبقها تعريف.',
  intro:
    'أدوات الكمية ليست كلها من النوع نفسه. jeder توزّع على الأفراد وتلزم المفرد: jeder Tag. alle تجمع الجمع: alle Tage. beide تختص بالاثنين، وeinige/mehrere لا تحدد عدداً دقيقاً. اختيار المفرد أو الجمع هو أول قرار، ويأتي قبل الإعراب.',
  caseLogic:
    'jeder: jeden/jedem/jedes. alle: alle/allen/aller. beide: beide/beiden/beider. einige/mehrere/viele/wenige: einige/einigen/einiger. الحالة من وظيفة العبارة الاسمية في الجملة، لا من الكلمة نفسها.',
  agreement:
    'jeder مفرد دائماً، ويأخذ جنس الاسم: jeder Mann/jede Frau/jedes Kind. alle وbeide جمعان في الاستعمال العادي، ويجوز أن يسبقهما تعريف فيصبحا شبه صفة: die beiden Kinder، all die Leute (all بلا نهاية قبل التعريف). einige وmanche تأتيان أيضاً للمفرد: einige Zeit، manches Mal، mancher Mann. وتلزم alle المفرد مع غير المعدود: aller Wein. أما einige/mehrere فلا تأتي بعد تعريف بالمعنى نفسه.',
  position:
    'قبل الاسم: jeder Student. ومع الصفة: jeder gute Student (نهاية ضعيفة). بعد تعريف: die beiden kleinen Kinder، وفي هذه الحالة تعمل beide شبه صفة لا أداة.',
  use:
    'التوزيع (jeder)، الشمول (alle)، الاثنان (beide)، بعض (einige)، عدة (mehrere)، الكثرة (viele)، القلة (wenige). viel/wenig للمفرد غير المعدود، وviele/wenige للجمع المعدود.',
  forms: [
    'jeder',
    'jede',
    'jedes',
    'jeden',
    'jedem',
    'alle',
    'allen',
    'aller',
    'beide',
    'beiden',
    'beider',
    'einige',
    'einigen',
    'einiger',
    'einigem',
    'einiges',
    'mehrere',
    'mehreren',
    'mehrerer',
    'viele',
    'vielen',
    'vieler',
    'wenige',
    'wenigen',
    'weniger',
    'manche',
    'manchen',
    'mancher',
    'manchem',
    'manches',
  ],
  tables: [
    {
      id: 'quantifier-jeder',
      title: 'jeder: كل فرد على حدة',
      de: 'jeder, jede, jedes',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'jeder مفرد فقط، ولا جمع له في هذه الوظيفة. الجمع يحتاج alle. لاحظ Genitiv jedes/jeder/jedes. مع الصفة تأخذ الصفة النهاية الضعيفة: jeder gute Tag، فيبدو الجمع بين أداة قوية ونهاية ضعيفة.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['jeder', 'jede', 'jedes', '—'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['jeden', 'jede', 'jedes', '—'] },
        { label: 'Dativ', cells: ['jedem', 'jeder', 'jedem', '—'] },
        { label: 'Genitiv', cells: ['jedes', 'jeder', 'jedes', '—'] },
      ],
    },
    {
      id: 'quantifier-alle-beide',
      title: 'alle وbeide: الجمع في الاستعمال العادي',
      de: 'alle und beide',
      columns: ['الحالة', 'alle', 'beide', 'مثال'],
      note:
        'alle وbeide جمعان في الاستعمال العادي. Dativ allen/beiden، وGenitiv aller/beider. مع تعريف قبلهما تصبحان شبه صفة: die beiden Kinder، all die Leute (all بلا نهاية قبل أداة التعريف). وتأتي alle مع مفرد غير معدود في تراكيب فصيحة: aller Wein، alle Geduld.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['alle', 'beide', 'Alle Kinder spielen.'],
          key: true,
        },
        {
          label: 'Akkusativ',
          cells: ['alle', 'beide', 'Ich kenne alle Kinder.'],
        },
        {
          label: 'Dativ',
          cells: ['allen', 'beiden', 'Ich spreche mit beiden Kindern.'],
        },
        {
          label: 'Genitiv',
          cells: ['aller', 'beider', 'die Meinung aller Beteiligten'],
        },
      ],
    },
    {
      id: 'quantifier-einige',
      title: 'einige، mehrere، viele، wenige، manche',
      de: 'einige, mehrere, viele, wenige, manche',
      columns: ['الأداة', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
      note:
        'هذا الجدول يعرض الجمع. بعض هذه الأدوات يأتي أيضاً للمفرد: einige مع غير المعدود (einige Zeit، einiges Geld)، وmanche مع المفرد المعدود (mancher Mann، manches Kind) — وصيغ مفرد manch- في الصفوف الثلاثة الأخيرة. والفرق دلالي: einige «بعض» غير محدد، mehrere «عدة» يفهم منه أكثر من اثنين، viele «كثير»، wenige «قليل». manche تفيد «بعض لا كل» وغالباً توحي بتقابل.',
      rows: [
        {
          label: 'بعض',
          labelDe: 'einige',
          cells: ['einige', 'einige', 'einigen', 'einiger'],
          key: true,
        },
        {
          label: 'عدة',
          labelDe: 'mehrere',
          cells: ['mehrere', 'mehrere', 'mehreren', 'mehrerer'],
        },
        {
          label: 'كثير',
          labelDe: 'viele',
          cells: ['viele', 'viele', 'vielen', 'vieler'],
        },
        {
          label: 'قليل',
          labelDe: 'wenige',
          cells: ['wenige', 'wenige', 'wenigen', 'weniger'],
        },
        {
          label: 'بعض (متقابلة)',
          labelDe: 'manche',
          cells: ['manche', 'manche', 'manchen', 'mancher'],
        },
        {
          label: 'manch (مفرد مذكر)',
          labelDe: 'mancher',
          cells: ['mancher', 'manchen', 'manchem', 'manches'],
        },
        {
          label: 'manch (مفرد مؤنث)',
          labelDe: 'manche',
          cells: ['manche', 'manche', 'mancher', 'mancher'],
        },
        {
          label: 'manch (مفرد محايد)',
          labelDe: 'manches',
          cells: ['manches', 'manches', 'manchem', 'manches'],
        },
      ],
    },
    {
      id: 'quantifier-viel-wenig',
      title: 'viel وwenig: المفرد والجمع',
      de: 'viel oder viele, wenig oder wenige',
      columns: ['الكلمة', 'مع المفرد غير المعدود', 'مع الجمع'],
      note:
        'viel وwenig بلا نهاية مع المفرد غير المعدود: viel Zeit، wenig Geld. ومع الجمع المعدود تأخذ النهاية: viele Leute، wenige Freunde. بعد أداة تعريف تصبحان صفتين ضعيفتين: das viele Geld، die vielen Leute.',
      rows: [
        {
          label: 'كثير',
          cells: ['viel Zeit', 'viele Leute'],
          key: true,
        },
        {
          label: 'قليل',
          cells: ['wenig Geld', 'wenige Freunde'],
        },
        {
          label: 'بعد أداة تعريف',
          cells: ['das viele Geld', 'die vielen Leute'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Jeder Student hat ein Buch.',
      ar: 'كل طالب لديه كتاب.',
      focus: 'jeder + مفرد مذكر في Nominativ، والصفة/الاسم مفردان.',
    },
    {
      de: 'Ich kenne jeden Studenten.',
      ar: 'أعرف كل طالب.',
      focus: 'المفعول المباشر jeden، والاسم الضعيف Studenten.',
    },
    {
      de: 'Alle Kinder spielen draußen.',
      ar: 'كل الأطفال يلعبون في الخارج.',
      focus: 'alle + جمع، والفعل جمع.',
    },
    {
      de: 'Ich kenne alle Kinder.',
      ar: 'أعرف كل الأطفال.',
      focus: 'الجمع في Akkusativ يبقى alle.',
    },
    {
      de: 'Beide Hände waren kalt.',
      ar: 'كانت كلتا اليدين باردتين.',
      focus: 'beide + جمع، والفعل waren.',
    },
    {
      de: 'Wir haben beide Filme gesehen.',
      ar: 'شاهدنا الفيلمين كليهما.',
      focus: 'beide في Akkusativ جمع، والاسم بعده جمع.',
    },
    {
      de: 'Einige Leute warten schon.',
      ar: 'بعض الناس ينتظرون بالفعل.',
      focus: 'einige + جمع، بلا تعريف سابق.',
    },
    {
      de: 'Mehrere Versuche waren nötig.',
      ar: 'كانت هناك حاجة إلى عدة محاولات.',
      focus: 'mehrere تفيد أكثر من اثنين، وتأخذ نهاية الجمع.',
    },
    {
      de: 'Die beiden kleinen Kinder schlafen.',
      ar: 'الطفلان الصغيران نائمان.',
      focus: 'beide بعد die تصبح شبه صفة، والصفة بعدها ضعيفة.',
    },
    {
      de: 'Ich habe viel Zeit, aber wenige Freunde.',
      ar: 'لدي وقت كثير، لكن أصدقائي قليلون.',
      focus: 'viel مع غير المعدود، وwenige مع الجمع.',
    },
  ],
  contrasts: [
    {
      other: 'jeder / alle',
      diff: 'jeder توزّع على الأفراد وتأخذ المفرد، وalle تجمع الجمع. المعنى قد يتقارب، لكن البنية تختلف: jeder Tag (كل يوم على حدة) / alle Tage (كل الأيام مجتمعة).',
      example: {
        de: 'Jeder Tag ist anders. / Alle Tage sind anders.',
        ar: 'كل يوم مختلف. / كل الأيام مختلفة.',
        focus: 'المفرد مع jeder، والجمع مع alle.',
      },
    },
    {
      other: 'alle / alles',
      diff: 'alle جمع للأشخاص أو الأشياء، وalles ضمير محايد مفرد يعني «كل شيء». لا يسبق alles اسماً في هذه الوظيفة.',
      example: {
        de: 'Alle kommen. / Alles ist bereit.',
        ar: 'الجميع قادمون. / كل شيء جاهز.',
        focus: 'alle + فعل جمع، وalles + فعل مفرد محايد.',
      },
    },
    {
      other: 'beide / die beiden',
      diff: 'beide وحدها أداة كمية، وdie beiden تركيب معرفة يؤكد الاثنين المعروفين. كلاهما صحيح، لكن الثاني أكثر تحديداً.',
      example: {
        de: 'Beide Kinder kommen. / Die beiden Kinder kommen.',
        ar: 'الطفلان يأتيان كلاهما. / الطفلان المعروفان يأتيان.',
        focus: 'التعريف يضيف معرفة سابقة، لا عدداً جديداً.',
      },
    },
    {
      other: 'einige / mehrere',
      diff: 'einige «بعض» قد تكون اثنين أو أكثر، وmehrere «عدة» تفيد عادةً أكثر من اثنين. الفرق في الدرجة لا في الإعراب.',
      example: {
        de: 'Einige Gäste sind da. / Mehrere Gäste sind da.',
        ar: 'بعض الضيوف هنا. / عدة ضيوف هنا.',
        focus: 'كلتاهما جمع، والفرق في الكمية المتوقعة.',
      },
    },
    {
      other: 'viel / viele',
      diff: 'viel مع المفرد غير المعدود (Zeit، Geld، Wasser)، وviele مع الجمع المعدود (Leute، Bücher). لا تستخدم viele Zeit.',
      example: {
        de: 'Viel Zeit, viele Bücher.',
        ar: 'وقت كثير، كتب كثيرة.',
        focus: 'المفرد غير المعدود مقابل الجمع المعدود.',
      },
    },
    {
      other: 'manche / einige',
      diff: 'einige محايدة تعني «بعض». manche تضيف غالباً تقابلاً: بعض لا كل، وقد توحي بانتقاد أو استثناء.',
      example: {
        de: 'Manche Leute glauben das. / Einige Leute glauben das.',
        ar: 'بعض الناس (لا كلهم) يصدقون ذلك. / بعض الناس يصدقون ذلك.',
        focus: 'المعنى قريب، والنبرة مختلفة.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Jeder Kinder spielen draußen.',
      right: 'Alle Kinder spielen draußen.',
      why: 'jeder مفرد فقط. للجمع استخدم alle، أو قل Jedes Kind spielt.',
    },
    {
      wrong: 'Alle Kind spielt.',
      right: 'Alle Kinder spielen.',
      why: 'مع الاسم المعدود تأتي alle مع الجمع ويطابقه الفعل؛ أما غير المعدود فيأتي مفردًا في تراكيب فصيحة: aller Wein، alle Geduld.',
    },
    {
      wrong: 'Beide Hand war kalt.',
      right: 'Beide Hände waren kalt.',
      why: 'beide للجمع فقط؛ الاسم والفعل جمعان.',
    },
    {
      wrong: 'Viel Leute kommen.',
      right: 'Viele Leute kommen.',
      why: 'Leute جمع معدود، فيأخذ viele لا viel.',
    },
    {
      wrong: 'Ich habe wenige Zeit.',
      right: 'Ich habe wenig Zeit.',
      why: 'Zeit غير معدود، فيأخذ wenig بلا نهاية.',
    },
  ],
  pronoun: {
    kind: 'indefinite',
    title: 'ضمائر النكرة',
    reason:
      'jeder/alle/beide/einige تعمل وحدها ضميراً: Jeder weiß es. / Alle kommen. / Ich nehme beide. الفرق في وجود الاسم بعدها، والتفاصيل في عائلة النكرة.',
  },
}
