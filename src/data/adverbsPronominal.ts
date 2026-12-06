import type { Adverb } from '../lib/adverbTypes'
import { c, m, pro, s, t } from './adverbHelpers'

/** Pronominal adverbs: da(r)- and wo(r)- forms that point to things or clauses. */
export const PRONOMINAL_ADVERBIEN: Adverb[] = [
  {
    id: 'damit',
    lemma: 'damit',
    group: 'pronominal',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'به أو بذلك، أو «كي» كأداة ربط',
    semantic:
      'ضمير ظرفي يشير إلى شيء أو وسيلة سبق ذكرها، أو أداة ربط غرضية بمعنى «كي».',
    syntax:
      'ضمير ظرفي (da + mit)، أو أداة ربط تابعة (damit + Nebensatz مع الفعل في نهاية الجملة). السياق يحدد.',
    position:
      'كضمير: Mittelfeld أو Vorfeld (Ich arbeite damit / Damit arbeite ich). كأداة ربط: تبدأ الجملة التابعة وتنهي الفعل.',
    scope:
      'الإشارة إلى شيء أو وسيلة، أو الغرض في جملة تابعة. ليست «مع شخص»؛ لتلك الحالة mit ihm/ihr.',
    note: 'التمييز الحاسم: «Ich arbeite damit» (به) مقابل «Ich arbeite, damit du frei hast» (كي).',
    cohesion:
      'damit كأداة ربط تعلن الغرض. لا تخلطها بالضمير الظرفي في الجملة نفسها. مثال: Ich lerne, damit ich die Prüfung bestehe.',
    pronominal: pro(
      'به أو بذلك (شيء أو وسيلة)',
      'معه أو معها (mit ihm/ihr)',
      'Ich schreibe mit dem Stift. Ich schreibe damit.',
      'أكتب بالقلم. أكتب به.',
      'إذا كان المرجع شخصًا نستخدم mit ihm/ihr. مع الأشياء والمصطلحات نستخدم damit.',
    ),
    senses: [
      s(
        'به أو بذلك، لشيء أو وسيلة',
        'mit diesem Gegenstand',
        'Ich öffne die Dose damit.',
        'أفتح العلبة به.',
      ),
      s(
        'كي أو لكي (غرض)',
        'zu dem Zweck, dass',
        'Ich spreche langsam, damit du mich verstehst.',
        'أتحدث ببطء كي تفهمني.',
      ),
      s(
        'وبذلك، إشارة إلى جملة سابقة',
        'auf diese Weise',
        'Er hat gelogen; damit hat er alles verloren.',
        'لقد كذب؛ وبذلك خسر كل شيء.',
      ),
    ],
    structures: [
      t('damit + Verb (pronominal)', 'به أو بذلك، مع الفعل المصرّف.'),
      t('damit + Nebensatz (final)', 'كي ...، مع الفعل في نهاية الجملة.'),
      t('damit umgehen', 'يتعامل معه أو يتعامل به.'),
      t('damit anfangen', 'يبدأ به.'),
    ],
    contrasts: [
      c(
        'mit ihm',
        'mit ihm/ihr للأشخاص، وdamit للأشياء والمعاني. لكن إذا كان المرجع شيئًا مذكرًا واضحًا قد يظهر mit ihm في الكلام.',
      ),
      c(
        'um ... zu',
        'um ... zu عندما يتحد الفاعلان، وdamit عندما يختلف الفاعلان أو عند الحاجة إلى توضيح.',
      ),
    ],
    mistakes: [
      m(
        'Ich spreche langsam, damit du verstehst mich.',
        'Ich spreche langsam, damit du mich verstehst.',
        'damit أداة ربط تابعة، فالفعل المصرّف يذهب إلى نهاية الجملة.',
      ),
    ],
  },
  {
    id: 'darauf',
    lemma: 'darauf',
    group: 'pronominal',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'عليه أو إليه أو على ذلك',
    semantic:
      'ضمير ظرفي يشير إلى شيء أو حدث أو جملة، وغالبًا يرتبط بفعل أو صفة تحكم auf.',
    syntax:
      'ضمير ظرفي (da + auf). يشير إلى شيء أو حدث أو جملة، لا إلى شخص. مع المرجع المذكر الواضح قد يظهر auf ihn في الكلام، لكن darauf هو الأصل مع الأشياء.',
    position:
      'في Mittelfeld شائع: Ich warte darauf. وفي Vorfeld للتأكيد: Darauf habe ich gewartet.',
    scope:
      'الإشارة إلى شيء أو حدث أو جملة. قد تسبق جملة تابعة: Ich freue mich darauf, dass ...',
    note: 'الفعل هو الذي يفرض الحرف: warten auf, sich freuen auf, sich verlassen auf. لذلك يتغير الضمير الظرفي مع الفعل.',
    pronominal: pro(
      'عليه أو على ذلك (شيء أو حدث)',
      'عليه أو عليها (auf ihn/sie)',
      'Ich warte auf den Bus. Ich warte darauf.',
      'أنتظر الباص. أنتظر ذلك.',
      'مع الأشخاص: Ich warte auf ihn. مع الأشياء والأحداث: darauf.',
    ),
    senses: [
      s(
        'عليه أو على ذلك',
        'auf diese Sache',
        'Ich warte darauf.',
        'أنتظر ذلك.',
      ),
      s(
        'إليه أو نحوه، للتطلع',
        'auf dieses Ereignis',
        'Ich freue mich darauf.',
        'أتطلع إليه.',
      ),
      s(
        'على ذلك، كأساس',
        'auf dieser Grundlage',
        'Darauf beruht die Entscheidung.',
        'على ذلك يقوم القرار.',
      ),
    ],
    structures: [
      t('darauf warten', 'ينتظر ذلك.'),
      t('sich freuen auf + Akk / darauf', 'يتطلع إلى شيء.'),
      t('darauf hinweisen', 'يشير إلى ذلك.'),
      t('darauf kommt es an', 'على ذلك يتوقف الأمر.'),
    ],
    contrasts: [
      c(
        'auf ihn',
        'auf ihn/auf sie للأشخاص، وdarauf للأشياء والأحداث. لكن مع مرجع مذكر واضح قد يظهر auf ihn بحسب السياق.',
      ),
      c(
        'daran',
        'daran مع denken وglauben وarbeiten، وdarauf مع warten وhoffen وsich freuen. الفعل يحدد الحرف.',
      ),
    ],
    mistakes: [
      m(
        'Ich freue mich auf es.',
        'Ich freue mich darauf.',
        'الأشياء والأحداث تُشار إليها بالضمير الظرفي darauf، لا بـ«auf es».',
      ),
    ],
  },
  {
    id: 'womit',
    lemma: 'womit',
    group: 'pronominal',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بماذا أو بم، لأداة أو وسيلة',
    semantic:
      'تسأل عن وسيلة أو أداة أو سبب، وتشير إلى شيء لا شخص.',
    syntax:
      'ضمير ظرفي استفهامي (wo + mit). يقابل damit في الإجابة.',
    position:
      'في Vorfeld في السؤال: Womit schreibst du? وقد تبدأ جملة تابعة: Ich weiß nicht, womit er arbeitet.',
    scope:
      'الأداة أو الوسيلة أو السبب. مع الأشخاص نستخدم mit wem.',
    note: 'womit تسأل عن الشيء نفسه؛ mit wem عن الشخص الذي تشاركه الفعل.',
    pronominal: pro(
      'بماذا (أداة أو وسيلة)',
      'مع من (mit wem)',
      'Womit schreibst du? — Mit einem Stift.',
      'بماذا تكتب؟ — بقلم.',
      'إذا كان السؤال عن شخص: Mit wem sprichst du?',
    ),
    senses: [
      s(
        'بماذا، للأداة',
        'mit welchem Gegenstand',
        'Womit schreibst du?',
        'بماذا تكتب؟',
      ),
      s(
        'بماذا، للوسيلة أو السبب',
        'durch welche Mittel',
        'Womit hast du das verdient?',
        'بماذا استحققت هذا؟',
      ),
    ],
    structures: [
      t('womit + Verb', 'بماذا، في السؤال المباشر.'),
      t('womit ich ...', 'بما أنا ...، في الجملة التابعة.'),
      t('womit anfangen', 'بماذا يبدأ.'),
      t('womit zusammenhängt', 'بماذا يرتبط.'),
    ],
    contrasts: [
      c(
        'mit wem',
        'mit wem تسأل عن شخص، وwomit عن شيء أو وسيلة.',
      ),
      c(
        'wodurch',
        'wodurch تسأل عن الوسيلة أو السبب («بماذا/بسبب ماذا»)، وwomit أكثر عن الأداة.',
      ),
    ],
    mistakes: [
      m(
        'Mit wem schreibst du den Brief? — Mit einem Stift.',
        'Womit schreibst du den Brief? — Mit einem Stift.',
        'الجواب «بقلم» يفضح السؤال: السؤال عن الأداة يحتاج womit. mit wem يسأل عن الشخص الذي تكتب معه.',
      ),
    ],
  },
  {
    id: 'worueber',
    lemma: 'worüber',
    group: 'pronominal',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'عن ماذا أو حول ماذا، لموضوع أو شيء',
    semantic:
      'تسأل عن موضوع أو محتوى أو سبب، وتشير إلى شيء أو جملة لا شخص.',
    syntax:
      'ضمير ظرفي استفهامي (wo + r + über). يقابل darüber في الإجابة.',
    position:
      'في Vorfeld: Worüber sprichst du? أو وسط الجملة: Ich weiß nicht, worüber er spricht.',
    scope:
      'الموضوع أو المحتوى. مع الأشخاص نستخدم über wen.',
    note: 'worüber تفتح موضوعًا؛ über wen تسأل عن شخص. لا تخلط بينهما في الامتحان.',
    pronominal: pro(
      'عن ماذا (موضوع أو شيء)',
      'عن من (über wen)',
      'Worüber sprichst du? — Über das Buch.',
      'عن ماذا تتحدث؟ — عن الكتاب.',
      'إذا كان السؤال عن شخص: Über wen sprichst du?',
    ),
    senses: [
      s(
        'عن ماذا، لموضوع الحديث',
        'über welches Thema',
        'Worüber sprichst du?',
        'عن ماذا تتحدث؟',
      ),
      s(
        'حول ماذا، لموضوع كتاب أو بحث',
        'mit welchem Inhalt',
        'Worüber handelt das Buch?',
        'عمّ يتناول الكتاب؟',
      ),
      s(
        'بسبب ماذا، لموقف',
        'über welche Sache',
        'Worüber ärgerst du dich?',
        'بسبب ماذا أنت غاضب؟',
      ),
    ],
    structures: [
      t('worüber sprechen', 'يتحدث عن ماذا.'),
      t('sich worüber ärgern', 'بسبب ماذا يغضب.'),
      t('worüber nachdenken', 'يفكر في ماذا.'),
      t('worüber schreiben', 'يكتب عن ماذا.'),
    ],
    contrasts: [
      c(
        'über wen',
        'über wen تسأل عن شخص، وworüber عن موضوع أو شيء.',
      ),
      c(
        'wovon',
        'wovon تسأل عن مصدر أو محتوى («عن ماذا/من أين»)، وworüber عن موضوع الحديث.',
      ),
    ],
    mistakes: [
      m(
        'Über wen sprichst du das Buch?',
        'Worüber sprichst du? / Über welches Buch sprichst du?',
        'السؤال عن موضوع (الكتاب) يحتاج worüber أو über welches Buch. «über wen» للأشخاص.',
      ),
    ],
  },
]
