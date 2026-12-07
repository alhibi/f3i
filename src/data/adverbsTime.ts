import type { Adverb } from '../lib/adverbTypes'
import { c, grade, m, s, t } from './adverbHelpers'

/** Time adverbs: where an event sits on the timeline, and what moving it foregrounds. */
export const ZEIT_ADVERBIEN: Adverb[] = [
  {
    id: 'jetzt',
    lemma: 'jetzt',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'في هذه اللحظة أو في هذه المرحلة',
    semantic:
      'تحدد لحظة الكلام أو المرحلة الحالية. قد تضيق إلى «هذه الثانية» أو تتسع إلى «هذه الأيام».',
    syntax:
      'ظرف زمان أصلي، لا يتصرف ولا يوصف به اسم. يعدّل الفعل أو الجملة، وليس الاسم.',
    position:
      'في Vorfeld أو Mittelfeld: Jetzt arbeite ich / Ich arbeite jetzt. في البداية تبرز التضاد مع زمن آخر.',
    scope:
      'قد تقتصر على اللحظة (jetzt gerade) أو تشمل مرحلة (jetzt im Winter). مع الماضي تفيد «حينها» بحسب السياق.',
    note: 'jetzt ليست مرادفًا دقيقًا لـnun: nun غالبًا تحمل انتقالًا أو نتيجة، وjetzt تحدد الحاضر.',
    senses: [
      s(
        'اللحظة الحالية',
        'in diesem Augenblick',
        'Jetzt kann ich nicht sprechen.',
        'لا أستطيع الكلام الآن.',
      ),
      s(
        'المرحلة الحالية',
        'gegenwärtig, in dieser Zeit',
        'Jetzt wohne ich allein.',
        'أسكن وحدي في هذه المرحلة.',
        {
          label: 'nun: الآن مع انتقال أو نتيجة',
          de: 'Nun müssen wir handeln.',
          ar: 'الآن علينا أن نتحرك.',
        },
      ),
    ],
    structures: [
      t('jetzt + Verb', 'الظرف مع الفعل المصرّف في موضعه المعتاد.'),
      t('jetzt gerade', 'في هذه اللحظة بالذات، بتشديد أكبر.'),
      t('von jetzt auf gleich', 'فجأة ومن دون إنذار.'),
      t('bis jetzt', 'حتى الآن.'),
    ],
    contrasts: [
      c(
        'nun',
        'nun أكثر ارتباطًا بالانتقال والنتيجة في السرد، بينما jetzt محايد ويشير إلى اللحظة أو المرحلة.',
      ),
      c(
        'gerade',
        'gerade تعني «الآن بالذات» أو «قبل لحظات»، أما jetzt فتحدد الحاضر على نحو أوسع.',
      ),
    ],
    mistakes: [
      m(
        'Jetzt bin ich in Berlin angekommen.',
        'Gerade bin ich in Berlin angekommen.',
        'الجملة صحيحة نحويًا، لكن jetzt تعني «الآن/أخيرًا» لا «قبل لحظات». لمعنى «للتو» نستخدم gerade أو eben.',
      ),
    ],
  },
  {
    id: 'bald',
    lemma: 'bald',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'بعد فترة قصيرة أو قريبًا',
    semantic:
      'تحدد زمنًا قريبًا في المستقبل. المدى نسبي: قد يعني دقائق أو أسابيع بحسب السياق.',
    syntax:
      'ظرف زمان أصلي قابل للدرجات: bald – eher – am ehesten. لكن eher تعني أيضًا «بالأحرى»، فالسياق يفصل.',
    position:
      'في Vorfeld أو Mittelfeld: Bald kommt der Bus / Der Bus kommt bald. في البداية تبرز قرب الحدث أو انتظاره.',
    scope:
      'قرب زمني غير محدد بدقة. مع «so bald wie möglich» تصبح أقرب إلى «في أقرب وقت».',
    note: 'لا تخلط bald (قريبًا) مع schnell (بسرعة) ولا مع gleich (بعد قليل جدًا/حالًا).',
    senses: [
      s(
        'قريبًا في المستقبل',
        'in naher Zukunft',
        'Der Zug kommt bald.',
        'القطار سيصل قريبًا.',
      ),
      s(
        'بعد قليل من الآن',
        'in kurzer Zeit',
        'Ich bin bald zurück.',
        'سأعود بعد قليل.',
      ),
      s(
        'ما يقارب (مع مدة أو عدد)',
        'beinahe, fast',
        'Es ist bald zehn Jahre her.',
        'مرّت قرابة عشر سنوات.',
      ),
    ],
    gradation: grade(
      'bald',
      'eher',
      'am ehesten',
      'eher تعني «في وقت أبكر» أو «بالأحرى»، وam ehesten قد تعني «الأرجح» أو «الأقرب زمنيًا» بحسب السياق.',
    ),
    structures: [
      t('bald + Verb', 'قريبًا، مع الفعل المصرّف.'),
      t('so bald wie möglich', 'في أقرب وقت ممكن.'),
      t('bald ... bald ...', 'تارة ... وتارة ...'),
      t('bis bald', 'إلى لقاء قريب.'),
    ],
    contrasts: [
      c(
        'gleich',
        'gleich أقرب زمنيًا وغالبًا تفيد نية فورية، بينما bald مفتوحة على مدى أطول.',
      ),
      c(
        'demnächst',
        'demnächst أكثر رسمية وتعني «في الأيام القادمة»، وbald أوسع وأكثر يومية.',
      ),
    ],
    mistakes: [
      m(
        'Bald ich bin zurück.',
        'Bald bin ich zurück.',
        'إذا بدأت الجملة بالظرف، يأتي الفعل المصرّف في الموضع الثاني قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'gerade',
    lemma: 'gerade',
    group: 'time',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'الآن بالذات، أو قبل لحظات، أو بالضبط',
    semantic:
      'تشير إلى تطابق زمني دقيق: في هذه اللحظة، أو حدث وقع للتو. وقد تعني «بالضبط/تمامًا».',
    syntax:
      'ظرف أصلي غير قابل للدرجات. يدخل في تراكيب مع eben وals، ويستعمل مع nicht بمعنى «ليس بالضبط».',
    position:
      'غالبًا في Mittelfeld بعد الفعل المساعد والضمائر: Ich bin gerade angekommen. في Vorfeld: Gerade ist er gekommen، وهي أقل شيوعًا.',
    scope:
      'مع المضارع تعني «الآن بالذات»، ومع الماضي «للتو»، ومع nicht «ليس بالضبط». ليست مجرد «الآن».',
    note: 'الفرق بين gerade وeben دقيق: كلاهما يفيد «للتو»، لكن eben قد تعني أيضًا «هكذا هو الأمر» بحسم.',
    senses: [
      s(
        'الآن بالذات',
        'genau in diesem Moment',
        'Ich bin gerade beschäftigt.',
        'أنا مشغول الآن بالذات.',
      ),
      s(
        'للتو',
        'vor einem Augenblick',
        'Sie ist gerade gegangen.',
        'لقد ذهبت للتو.',
      ),
      s(
        'بالضبط/تمامًا',
        'genau, passend',
        'Das ist gerade richtig.',
        'هذا مناسب تمامًا.',
        {
          label: 'eben: قبول أو حسم',
          de: 'Das ist eben richtig.',
          ar: 'هذا صحيح، وهكذا هو الأمر.',
        },
      ),
    ],
    structures: [
      t('gerade eben', 'قبل لحظات، بتأكيد أقوى.'),
      t('gerade als', 'في اللحظة التي، مع جملة تابعة.'),
      t('nicht gerade', 'ليس بالضبط، أو ليس على وجه الخصوص.'),
      t('gerade noch', 'بالكاد، أو في الوقت المناسب تمامًا.'),
    ],
    contrasts: [
      c(
        'eben',
        'eben تعني «قبل لحظات» أو «هكذا هو الأمر» بحسم، وgerade أدق في التزامن اللحظي.',
      ),
      c(
        'soeben',
        'soeben فصيحة ورسمية للحدث الذي وقع للتو، وتكثر مع الماضي؛ gerade أوسع وأكثر يومية.',
      ),
    ],
    mistakes: [
      m(
        'Ich gerade bin fertig.',
        'Ich bin gerade fertig.',
        'الظرف لا يقف بين الفاعل والفعل المصرّف في الجملة الرئيسية. الفعل المصرّف يبقى في الموضع الثاني.',
      ),
    ],
  },
  {
    id: 'damals',
    lemma: 'damals',
    group: 'time',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'في ذلك الوقت الماضي',
    semantic:
      'تشير إلى فترة ماضية محددة يعرفها السياق، لا إلى لحظة الكلام. تتضاد مع heute.',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يحتاج مرجعًا زمنيًا في السياق أو في الجملة السابقة.',
    position:
      'في Vorfeld شائع: Damals war alles anders. أو في Mittelfeld: Ich war damals jung.',
    scope:
      'تشير عادةً إلى فترة ماضية، وقد تخص مناسبة محددة؛ قد تكون سنة أو حقبة. لا تصلح للمستقبل ولا للحاضر.',
    note: 'damals تحتاج سياقًا يحدد الفترة. إن لم يكن المرجع واضحًا، أضف «damals, als ...».',
    senses: [
      s(
        'في تلك الفترة الماضية',
        'in jener Zeit',
        'Damals gab es kein Internet.',
        'في ذلك الوقت لم يكن هناك إنترنت.',
      ),
      s(
        'في تلك المناسبة المذكورة',
        'bei jener Gelegenheit',
        'Damals im Sommer habe ich sie kennengelernt.',
        'في ذلك الصيف تعرّفت عليها.',
      ),
    ],
    structures: [
      t('damals + Verb', 'في ذلك الوقت، مع الفعل المصرّف.'),
      t('damals, als ...', 'حينها عندما ...، لتحديد الفترة.'),
      t('von damals', 'من ذلك الوقت.'),
      t('bis damals', 'حتى ذلك الوقت.'),
    ],
    contrasts: [
      c(
        'früher',
        'früher تعني «في الماضي عمومًا» أو «سابقًا»، بينما damals تشير إلى فترة محددة يعرفها السياق.',
      ),
      c(
        'heute',
        'heute للحاضر، وdamals للماضي المحدد. لا تستخدم damals للإشارة إلى المستقبل.',
      ),
    ],
    mistakes: [
      m(
        'Damals werde ich nach Berlin fahren.',
        'Damals bin ich nach Berlin gefahren.',
        'damals للماضي، لا للمستقبل. مع المستقبل نستخدم dann أو später.',
      ),
    ],
  },
  {
    id: 'inzwischen',
    lemma: 'inzwischen',
    group: 'time',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'في هذه الأثناء، أو بحلول الآن',
    semantic:
      'تربط فترتين: أثناء حدوث شيء آخر، أو تغيّرًا وقع بين الماضي والحاضر.',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يربط جملتين زمنيًا، وغالبًا يحمل تضادًا مع الحالة السابقة.',
    position:
      'في Vorfeld شائع: Inzwischen hat sich viel verändert. أو في Mittelfeld: Ich habe inzwischen gelernt, Geduld zu haben.',
    scope:
      'قد تعني «في الأثناء» (خلال حدث آخر) أو «منذ ذلك الحين حتى الآن» (تغيّر الحال).',
    note: 'inzwischen لا تحتاج «während»؛ يمكن أن تفتح الجملة وحدها.',
    senses: [
      s(
        'في أثناء ذلك',
        'währenddessen',
        'Ich koche; inzwischen deckt er den Tisch.',
        'أنا أطبخ؛ وفي الأثناء يجهّز الطاولة.',
      ),
      s(
        'منذ ذلك الحين حتى الآن',
        'mittlerweile',
        'Inzwischen wohnt sie in Hamburg.',
        'بحلول الآن تسكن في هامبورغ.',
      ),
    ],
    structures: [
      t('inzwischen + Verb', 'في الأثناء أو بحلول الآن.'),
      t('inzwischen ... geworden', 'تغيّر الحال حتى الآن.'),
      t('inzwischen nicht mehr', 'لم يعد ... الآن.'),
    ],
    contrasts: [
      c(
        'währenddessen',
        'währenddessen تؤكد التزامن مع حدث آخر، بينما inzwischen قد تعني التزامن أو التغيّر حتى الآن.',
      ),
      c(
        'mittlerweile',
        'mittlerweile أقرب إلى «بحلول الآن» وتغيّر الحال، وinzwischen أوسع.',
      ),
    ],
    mistakes: [
      m(
        'Inzwischen bin ich gestern angekommen.',
        'Inzwischen bin ich angekommen.',
        'inzwischen تغطي مدى حتى الآن، فلا تجتمع مع ظرف ماضٍ محدد مثل gestern.',
      ),
    ],
  },
]
