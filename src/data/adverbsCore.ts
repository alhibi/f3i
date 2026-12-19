import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/**
 * The A1 time and place core that was missing from the adverb shelf, plus the
 * degree and sentence words a beginner needs in the first month. These are not
 * rare adverbs: they are the words that make a diary, a plan and a request
 * possible.
 */
export const CORE_ADVERBS: Adverb[] = [
  {
    id: 'heute',
    lemma: 'heute',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'في هذا اليوم',
    semantic:
      'تحدد اليوم الذي يجري فيه الكلام، لا لحظة الساعة. قد تشير إلى اليوم كله أو إلى ما بقي منه.',
    syntax:
      'ظرف زمان أصلي لا يتصرف ولا يُقارن. يعدّل الفعل أو الجملة، ويقف في Vorfeld أو Mittelfeld.',
    position:
      'في البداية: Heute arbeite ich. أو بعد الفعل: Ich arbeite heute. التقديم يبرز اليوم مقابل يوم آخر.',
    scope:
      'تشمل اليوم الحالي كاملًا، وقد تتسع إلى «هذه الأيام» مع المقارنة: heute im Vergleich zu früher.',
    note: 'heute تعني هذا اليوم. لمعنى «هذه الأيام» نستخدم heutzutage، وللمساء اليوم نفسه heute Abend.',
    senses: [
      s(
        'اليوم الحالي',
        'an diesem Tag',
        'Heute habe ich frei.',
        'اليوم عندي عطلة.',
      ),
      s(
        'الزمن الحاضر',
        'in der heutigen Zeit',
        'Heute reist man schneller als früher.',
        'يسافر الناس اليوم أسرع من قبل.',
        {
          label: 'heutzutage: هذه الأيام',
          de: 'Heutzutage arbeitet fast jeder am Computer.',
          ar: 'هذه الأيام يعمل الجميع تقريبًا على الحاسوب.',
        },
      ),
    ],
    structures: [
      t('heute + Verb', 'الظرف في موضعه المعتاد مع الفعل المصرّف.'),
      t('heute Morgen / heute Abend', 'صباح اليوم أو مساء اليوم نفسه.'),
      t('ab heute', 'من اليوم فصاعدًا.'),
      t('bis heute', 'حتى اليوم.'),
    ],
    contrasts: [
      c(
        'gestern',
        'gestern للماضي القريب، وheute للحاضر. لا تستخدم heute مع زمن ماضٍ محدد.',
      ),
      c(
        'heutzutage',
        'heute تحدد هذا اليوم، وheutzutage تصف العصر الحاضر عمومًا.',
      ),
    ],
    mistakes: [
      m(
        'Heute ich arbeite zu Hause.',
        'Heute arbeite ich zu Hause.',
        'إذا بدأت الجملة بالظرف، يأتي الفعل المصرّف في الموضع الثاني قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'gestern',
    lemma: 'gestern',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'أمس، في اليوم السابق.',
    semantic:
      'تحدد اليوم الذي سبق يوم الكلام مباشرة. لا تحتاج تحديدًا إضافيًا إذا كان السياق واضحًا.',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يظهر غالبًا مع الماضي أو Perfekt: gestern war, gestern habe ich gemacht.',
    position:
      'في Vorfeld: Gestern war ich krank. أو في Mittelfeld: Ich war gestern krank. التقديم يبرز المقارنة مع اليوم.',
    scope:
      'تشمل اليوم السابق كاملًا، وقد تخص فترة منه مع gestern Abend أو gestern Morgen.',
    note: 'لا تخلط gestern (أمس) مع vorgestern (أول أمس)، ولا مع letzten Tag في سياق غير محدد.',
    senses: [
      s(
        'أمس',
        'am Tag vor heute',
        'Gestern war ich beim Arzt.',
        'كنت عند الطبيب أمس.',
      ),
      s(
        'أمس القريب في السرد',
        'in der jüngsten Vergangenheit',
        'Gestern hat sie mir noch zugesagt.',
        'أمس فقط وعدتني بالموافقة.',
      ),
    ],
    structures: [
      t('gestern + Verb', 'مع الماضي أو Perfekt في الجملة.'),
      t('gestern Abend / gestern Morgen', 'مساء أمس أو صباح أمس.'),
      t('seit gestern', 'منذ أمس.'),
      t('bis gestern', 'حتى أمس.'),
    ],
    contrasts: [
      c(
        'vorgestern',
        'vorgestern تعني أول أمس، أي قبل يومين. gestern يوم واحد فقط إلى الوراء.',
      ),
      c(
        'heute',
        'heute للحاضر وgestern للماضي القريب. تغيير الظرف يغيّر الزمن المطلوب في الجملة.',
      ),
    ],
    mistakes: [
      m(
        'Gestern ich habe gearbeitet.',
        'Gestern habe ich gearbeitet.',
        'بعد gestern في بداية الجملة يأتي الفعل المساعد المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'morgen',
    lemma: 'morgen',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'في اليوم القادم',
    semantic:
      'تحدد اليوم الذي يلي يوم الكلام. الظرف morgen صغير الحرف، أما der Morgen فهو الصباح.',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يستخدم مع المستقبل أو المضارع الذي يحمل معنى المستقبل.',
    position:
      'في Vorfeld: Morgen fahre ich nach Berlin. أو في Mittelfeld: Ich fahre morgen nach Berlin.',
    scope:
      'تشمل اليوم التالي كاملًا. مع morgen früh أو morgen Abend تضيق إلى فترة منه.',
    note: 'morgen (غدًا) تختلف عن der Morgen (الصباح). الحرف الأول الصغير إشارة إلى الظرف.',
    senses: [
      s(
        'غدًا',
        'am Tag nach heute',
        'Morgen beginnt der Kurs um neun.',
        'تبدأ الدورة غدًا في التاسعة.',
      ),
      s(
        'المستقبل القريب',
        'in naher Zukunft',
        'Morgen sieht die Welt schon anders aus.',
        'غدًا سيبدو العالم مختلفًا بالفعل.',
      ),
    ],
    structures: [
      t('morgen + Verb', 'مع المضارع أو المستقبل.'),
      t('morgen früh / morgen Abend', 'صباح الغد أو مساء الغد.'),
      t('ab morgen', 'من الغد فصاعدًا.'),
      t('bis morgen', 'إلى الغد، في الوداع.'),
    ],
    contrasts: [
      c(
        'heute',
        'heute لليوم الحالي، وmorgen لليوم التالي. لا تخلط بينهما في المواعيد.',
      ),
      c(
        'der Morgen',
        'der Morgen اسم يعني الصباح، وmorgen ظرف يعني غدًا. الحرف الأول هو الفرق.',
      ),
    ],
    mistakes: [
      m(
        'Morgen ich muss früh aufstehen.',
        'Morgen muss ich früh aufstehen.',
        'بعد الظرف في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'dann',
    lemma: 'dann',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'ثم، بعد ذلك، في تلك الحالة',
    semantic:
      'ترتب حدثًا بعد آخر في الزمن أو في المنطق. قد تعني «بعد ذلك» أو «إذن» في جواب شرط.',
    syntax:
      'ظرف أصلي لا يُقارن. يربط الجمل والخطوات، ويستعمل في جواب الشرط: Wenn …, dann …',
    position:
      'في Vorfeld: Dann gehen wir. أو في Mittelfeld: Wir gehen dann. في جواب الشرط يقع بعد الفاصلة مباشرة.',
    scope:
      'قد تحدد خطوة زمنية تالية، أو نتيجة منطقية لشرط. السياق يحدد أيهما.',
    note: 'dann ترتيب أو نتيجة، وdanach تعني «بعد ذلك» زمنيًا صرفًا. لا تستخدم dann بمعنى «ثم» فقط.',
    senses: [
      s(
        'بعد ذلك في التسلسل',
        'im nächsten Schritt',
        'Wir essen zuerst, dann gehen wir spazieren.',
        'نأكل أولًا، ثم نذهب في نزهة.',
      ),
      s(
        'إذن في جواب الشرط',
        'in diesem Fall',
        'Wenn du Zeit hast, dann komm vorbei.',
        'إن كان لديك وقت، فمرّ عليّ.',
      ),
    ],
    structures: [
      t('dann + Verb', 'في بداية الخطوة التالية.'),
      t('und dann', 'ثم بعد ذلك، في السرد.'),
      t('wenn …, dann …', 'جواب الشرط: إن حدث كذا، إذن …'),
      t('erst …, dann …', 'أولًا … ثم …، لترتيب الخطوات.'),
    ],
    contrasts: [
      c(
        'danach',
        'danach زمنية بحتة: بعد ذلك الحدث. dann قد تضيف نتيجة أو قرارًا، لا مجرد زمن.',
      ),
      c(
        'also',
        'also تقدم نتيجة أو استنتاجًا، وdann تقدم خطوة أو جواب شرط. النبرة مختلفة.',
      ),
    ],
    mistakes: [
      m(
        'Dann wir fahren nach Hause.',
        'Dann fahren wir nach Hause.',
        'بعد dann في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'danach',
    lemma: 'danach',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'بعد ذلك الحدث',
    semantic:
      'تشير إلى فترة تلي حدثًا مذكورًا في السياق. لا تعني «بعد الآن» بل «بعد ذلك».',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يحتاج مرجعًا سابقًا: بعد أي شيء؟ الجملة السابقة تقدمه.',
    position:
      'في Vorfeld: Danach fahren wir weiter. أو في Mittelfeld: Wir fahren danach weiter.',
    scope:
      'تشمل ما يأتي بعد الحدث المرجعي مباشرة أو بعده بقليل. ليست «بعد ذلك بيوم» إلا إذا ذُكر.',
    note: 'danach تحتاج حدثًا سابقًا. إن لم يكن واضحًا، استخدم بعدها عبارة مثل nach dem Essen.',
    senses: [
      s(
        'بعد ذلك',
        'nach diesem Ereignis',
        'Wir essen zuerst; danach gehen wir spazieren.',
        'نأكل أولًا؛ بعد ذلك نذهب في نزهة.',
      ),
      s(
        'بعد ذلك في السرد',
        'im weiteren Verlauf',
        'Danach wurde alles ruhiger.',
        'بعد ذلك أصبح كل شيء أهدأ.',
      ),
    ],
    structures: [
      t('danach + Verb', 'بعد الحدث المذكور.'),
      t('gleich danach', 'بعد ذلك مباشرة.'),
      t('kurz danach', 'بعد ذلك بقليل.'),
      t('danach nicht mehr', 'لم يعد بعد ذلك.'),
    ],
    contrasts: [
      c(
        'dann',
        'dann قد تعني خطوة أو نتيجة، وdanach زمنية صريحة بعد حدث سابق.',
      ),
      c(
        'nachher',
        'nachher تعني «بعد قليل» من الآن، وdanach تحتاج حدثًا مرجعيًا.',
      ),
    ],
    mistakes: [
      m(
        'Danach ich bin nach Hause gegangen.',
        'Danach bin ich nach Hause gegangen.',
        'بعد danach في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'frueher',
    lemma: 'früher',
    group: 'time',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'سابقًا، أو في وقت أبكر',
    semantic:
      'تقارن زمنين: الماضي البعيد مقابل الآن، أو وقتًا أبكر من وقت مذكور. المعنيان يتشاركان صيغة المقارنة.',
    syntax:
      'ظرف زمان أصلي، وهو صيغة مقارنة من früh. لا نضيف له درجة أخرى في الاستخدام العادي.',
    position:
      'في Vorfeld: Früher war alles anders. أو في Mittelfeld: Ich komme früher. الموضع يحدد المعنى.',
    scope:
      'مع الماضي تعني «في الماضي»، ومع موعد تعني «قبل الموعد». السياق هو الفاصل.',
    note: 'früher للماضي أو للأبكر. للمقارنة الصريحة: früher als …، وللماضي: früher einmal.',
    senses: [
      s(
        'في الماضي',
        'in der Vergangenheit',
        'Früher wohnten wir in einer kleinen Wohnung.',
        'سابقًا كنا نسكن في شقة صغيرة.',
      ),
      s(
        'في وقت أبكر',
        'zu einem früheren Zeitpunkt',
        'Komm bitte zehn Minuten früher.',
        'تعال قبل الموعد بعشر دقائق، من فضلك.',
      ),
    ],
    structures: [
      t('früher + Verb', 'في الماضي، مع زمن ماضٍ.'),
      t('früher als', 'في وقت أبكر من …'),
      t('früher einmal', 'في وقت ما في الماضي.'),
      t('früher oder später', 'عاجلًا أو آجلًا.'),
    ],
    contrasts: [
      c(
        'später',
        'später عكس früher في الزمن: لاحقًا أو بعد الموعد.',
      ),
      c(
        'damals',
        'damals تشير إلى فترة ماضية محددة، وfrüher إلى الماضي عمومًا.',
      ),
    ],
    mistakes: [
      m(
        'Früher ich habe in Berlin gewohnt.',
        'Früher habe ich in Berlin gewohnt.',
        'بعد الظرف في أول الجملة يأتي الفعل المساعد قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'spaeter',
    lemma: 'später',
    group: 'time',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'لاحقًا، أو في وقت متأخر',
    semantic:
      'تشير إلى وقت بعد الآن أو بعد وقت مذكور. وقد تعني «متأخرًا» في اليوم أو الموعد.',
    syntax:
      'ظرف زمان أصلي، صيغة مقارنة من spät. لا يحتاج درجة إضافية في الاستخدام اليومي.',
    position:
      'في Vorfeld: Später rufe ich dich an. أو في Mittelfeld: Ich rufe dich später an.',
    scope:
      'قد تعني بعد قليل، أو بعد حدث آخر، أو في ساعة متأخرة. السياق يحدد المدى.',
    note: 'später للمستقبل أو للتأخير، وnachher لاحقًا في اليوم نفسه غالبًا.',
    senses: [
      s(
        'لاحقًا',
        'zu einem späteren Zeitpunkt',
        'Später rufe ich dich zurück.',
        'سأعاود الاتصال بك لاحقًا.',
      ),
      s(
        'متأخرًا',
        'nach der erwarteten Zeit',
        'Der Zug kam zwanzig Minuten später.',
        'وصل القطار متأخرًا عشرين دقيقة.',
      ),
    ],
    structures: [
      t('später + Verb', 'لاحقًا، مع الفعل المصرّف.'),
      t('später als', 'في وقت متأخر عن …'),
      t('bis später', 'إلى وقت لاحق، في الوداع.'),
      t('früher oder später', 'عاجلًا أو آجلًا.'),
    ],
    contrasts: [
      c(
        'früher',
        'früher للماضي أو للأبكر، وspäter للمستقبل أو للتأخير.',
      ),
      c(
        'nachher',
        'nachher أقرب إلى «بعد قليل» في اليوم نفسه، وspäter أوسع.',
      ),
    ],
    mistakes: [
      m(
        'Später ich komme vorbei.',
        'Später komme ich vorbei.',
        'بعد الظرف في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'sofort',
    lemma: 'sofort',
    group: 'time',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'فورًا، من دون انتظار',
    semantic:
      'تحدد أن الحدث يقع في اللحظة نفسها، بلا فاصل زمني ملحوظ. أقوى من gleich.',
    syntax:
      'ظرف زمان أصلي لا يُقارن. يعدّل الفعل أو الجملة، ويأتي غالبًا بعد الفعل المصرّف.',
    position:
      'في Mittelfeld شائع: Ich komme sofort. وفي Vorfeld: Sofort rufe ich die Polizei، للتشديد.',
    scope:
      'تشمل اللحظة الحالية أو أول فرصة ممكنة. في الأوامر تعني «الآن، بلا تأخير».',
    note: 'sofort أسرع من gleich. gleich قد تعني «بعد قليل»، أما sofort فلا تنتظر.',
    senses: [
      s(
        'فورًا',
        'ohne Verzögerung',
        'Ruf bitte sofort den Arzt an.',
        'اتصل بالطبيب فورًا، من فضلك.',
      ),
      s(
        'في الحال عند الطلب',
        'unmittelbar auf eine Aufforderung',
        'Ich erledige das sofort.',
        'سأنجز ذلك في الحال.',
      ),
    ],
    structures: [
      t('sofort + Verb', 'فورًا، مع الفعل المصرّف.'),
      t('sofort nach', 'فورًا بعد …'),
      t('ab sofort', 'اعتبارًا من الآن.'),
      t('nicht sofort', 'ليس فورًا، بعد تفكير أو انتظار.'),
    ],
    contrasts: [
      c(
        'gleich',
        'gleich قد تعني بعد قليل، وsofort تعني بلا فاصل تقريبًا.',
      ),
      c(
        'sobald',
        'sobald أداة ربط بمعنى «حالما»، وsofort ظرف بمعنى «فورًا».',
      ),
    ],
    mistakes: [
      m(
        'Sofort ich komme.',
        'Sofort komme ich.',
        'بعد sofort في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'links',
    lemma: 'links',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'على اليسار أو إلى اليسار',
    semantic:
      'تحدد الجهة اليسرى من موقع المتكلم أو من نقطة مرجعية. قد تكون موقعًا أو اتجاهًا.',
    syntax:
      'ظرف مكان أصلي لا يُقارن. يأخذ عبارة إضافة مع von: links von der Tür.',
    position:
      'بعد الفعل: Die Apotheke ist links. وفي Vorfeld: Links sehen Sie den Bahnhof.',
    scope:
      'تشمل الجهة اليسرى القريبة، أو الاتجاه إلى اليسار مع أفعال الحركة: nach links gehen.',
    note: 'links موقع، وnach links اتجاه. لا تقل zu links في الألمانية المعيارية.',
    senses: [
      s(
        'على اليسار',
        'auf der linken Seite',
        'Die Apotheke ist links.',
        'الصيدلية على اليسار.',
      ),
      s(
        'إلى اليسار',
        'in Richtung links',
        'Biegen Sie hier links ab.',
        'انعطف هنا إلى اليسار.',
      ),
    ],
    structures: [
      t('links sein / liegen', 'يقع على اليسار.'),
      t('nach links', 'إلى جهة اليسار، مع الحركة.'),
      t('links von + Dativ', 'على يسار شيء ما.'),
      t('von links', 'من جهة اليسار.'),
    ],
    contrasts: [
      c(
        'rechts',
        'rechts الجهة المقابلة. لا تخلط بينهما في وصف الطريق.',
      ),
      c(
        'linke Seite',
        'links ظرف، وlinke Seite عبارة اسمية تصف الجهة نفسها.',
      ),
    ],
    mistakes: [
      m(
        'Die Apotheke ist in links.',
        'Die Apotheke ist links.',
        'links ظرف مكان مستقل، ولا يحتاج حرف جر قبله في هذا التركيب.',
      ),
    ],
  },
  {
    id: 'rechts',
    lemma: 'rechts',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'على اليمين أو إلى اليمين',
    semantic:
      'تحدد الجهة اليمنى من موقع المتكلم أو من نقطة مرجعية. تصلح للموقع والاتجاه.',
    syntax:
      'ظرف مكان أصلي لا يُقارن. يأخذ عبارة إضافة مع von: rechts von der Kirche.',
    position:
      'بعد الفعل: Das Büro ist rechts. وفي Vorfeld: Rechts ist der Eingang.',
    scope:
      'تشمل الجهة اليمنى القريبة، أو الاتجاه إلى اليمين مع أفعال الحركة: nach rechts.',
    note: 'rechts موقع، وnach rechts اتجاه. في السياسة تعني «يميني»، لكن السياق يوضح.',
    senses: [
      s(
        'على اليمين',
        'auf der rechten Seite',
        'Das Büro ist rechts.',
        'المكتب على اليمين.',
      ),
      s(
        'إلى اليمين',
        'in Richtung rechts',
        'Gehen Sie nach rechts.',
        'اذهب إلى اليمين.',
      ),
    ],
    structures: [
      t('rechts sein / liegen', 'يقع على اليمين.'),
      t('nach rechts', 'إلى جهة اليمين، مع الحركة.'),
      t('rechts von + Dativ', 'على يمين شيء ما.'),
      t('von rechts', 'من جهة اليمين.'),
    ],
    contrasts: [
      c(
        'links',
        'links الجهة المقابلة، والاختيار بينهما يحدد المسار.',
      ),
      c(
        'rechte Seite',
        'rechts ظرف، وrechte Seite عبارة اسمية للجهة نفسها.',
      ),
    ],
    mistakes: [
      m(
        'Das Büro ist in rechts.',
        'Das Büro ist rechts.',
        'rechts ظرف مكان مستقل، ولا يحتاج حرف جر قبله في هذا التركيب.',
      ),
    ],
  },
  {
    id: 'zu',
    lemma: 'zu',
    group: 'degree',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'أكثر من اللازم',
    semantic:
      'تضع درجة الصفة أو الظرف فوق الحد المقبول. ليست «جدًا» بل «زيادة عن المطلوب».',
    syntax:
      'ظرف درجة أصلي. يسبق الصفة أو الظرف مباشرة: zu teuer, zu schnell. ولا يعدّل الاسم وحده.',
    position:
      'قبل الصفة أو الظرف: Das ist zu teuer. وفي Vorfeld: Zu spät komme ich nicht.',
    scope:
      'تعدّل الكلمة التي بعدها فقط. مع الفعل تحتاج صفة أو ظرفًا: zu viel arbeiten.',
    note: 'zu + صفة = أكثر من اللازم. sehr + صفة = درجة عالية محايدة. لا تخلط بينهما.',
    senses: [
      s(
        'أكثر من اللازم',
        'über das angemessene Maß hinaus',
        'Der Kaffee ist zu heiß.',
        'القهوة ساخنة أكثر من اللازم.',
      ),
      s(
        'زيادة في الكمية',
        'in übermäßiger Menge',
        'Du arbeitest zu viel.',
        'تعمل أكثر من اللازم.',
      ),
    ],
    structures: [
      t('zu + Adjektiv', 'صفة فوق الحد المقبول.'),
      t('zu viel / zu wenig', 'كمية زائدة أو ناقصة.'),
      t('zu spät / zu früh', 'متأخر أو مبكر أكثر من اللازم.'),
      t('nicht zu + Adjektiv', 'ليس أكثر من اللازم، في النصيحة.'),
    ],
    contrasts: [
      c(
        'sehr',
        'sehr درجة عالية محايدة، وzu تتجاوز الحد وتدل على مشكلة.',
      ),
      c(
        'genug',
        'genug يعني «كافٍ»، وzu يعني «أكثر من الكافي». الاتجاهان متعاكسان.',
      ),
    ],
    mistakes: [
      m(
        'Das ist sehr teuer, ich kann es nicht kaufen.',
        'Das ist zu teuer, ich kann es nicht kaufen.',
        'السياق هنا ليس مجرد سعر مرتفع، بل سعر يتجاوز القدرة؛ لذلك zu أدق من sehr.',
      ),
    ],
  },
  {
    id: 'genug',
    lemma: 'genug',
    group: 'degree',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بما يكفي، أو كافٍ',
    semantic:
      'تحدد أن الكمية بلغت الحد المطلوب، لا أكثر. قد تأتي بعد الاسم أو الصفة.',
    syntax:
      'ظرف كمية أصلي لا يُقارن. يأتي بعد الصفة أو الاسم: gut genug, Geld genug.',
    position:
      'بعد الصفة: Das ist gut genug. وبعد الاسم: Wir haben Zeit genug. وفي Vorfeld أقل شيوعًا.',
    scope:
      'تشمل الكمية أو الدرجة اللازمة لهدف. ليست «كثيرًا»، بل «إلى الحد الكافي».',
    note: 'genug بعد الاسم، وgenug قبل الاسم في تراكيب محددة: genug Zeit. الشائع في الكلام: Zeit genug / genug Zeit بحسب النبرة.',
    senses: [
      s(
        'كمية كافية',
        'in ausreichender Menge',
        'Wir haben genug Wasser für die Reise.',
        'لدينا ماء كافٍ للرحلة.',
      ),
      s(
        'درجة كافية',
        'ausreichend für einen Zweck',
        'Das ist gut genug.',
        'هذا جيد بما يكفي.',
      ),
    ],
    structures: [
      t('genug + Nomen', 'كمية كافية من شيء.'),
      t('Adjektiv + genug', 'درجة كافية من صفة.'),
      t('genug haben', 'لديه ما يكفي.'),
      t('nicht genug', 'غير كافٍ.'),
    ],
    contrasts: [
      c(
        'zu viel',
        'zu viel زيادة عن الحاجة، وgenug بلوغ الحاجة بلا زيادة.',
      ),
      c(
        'sehr',
        'sehr ترفع الدرجة، وgenug تثبت بلوغ الحد الكافي.',
      ),
    ],
    mistakes: [
      m(
        'Ich habe genug von Zeit.',
        'Ich habe genug Zeit.',
        'genug يحدد الكمية بنفسه، ولا يحتاج von قبل الاسم.',
      ),
    ],
  },
  {
    id: 'etwa',
    lemma: 'etwa',
    group: 'degree',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'حوالي، أو هل …؟ في السؤال',
    semantic:
      'تخفف التقدير العددي، أو تفتح سؤالًا متوقعًا للإجابة بنعم أو لا. المعنيان منفصلان.',
    syntax:
      'ظرف أصلي لا يُقارن. مع الأرقام يعني «حوالي»، وفي السؤال يعني «هل ... حقًا؟» أو «أتُراك ...؟» بدهشة.',
    position:
      'قبل الرقم: etwa zehn Leute. وفي السؤال بعد الفعل أو قبله: Kommen Sie etwa morgen?',
    scope:
      'مع العدد تشمل تقديرًا تقريبيًا، وفي السؤال تضيف دهشة أو توقعًا. النبرة تحدد.',
    note: 'etwa في السؤال ليست «حوالي». لا تترجمها تقديرًا عندما تفتح سؤالًا.',
    senses: [
      s(
        'حوالي',
        'ungefähr, schätzungsweise',
        'Es waren etwa zehn Leute da.',
        'كان هناك حوالي عشرة أشخاص.',
        {
          label: 'ungefähr: تقدير محايد',
          de: 'Es waren ungefähr zehn Leute da.',
          ar: 'كان هناك حوالي عشرة أشخاص.',
        },
      ),
      s(
        'هل ... حقًا؟ (في سؤال مندهش)',
        'in einer überraschten Frage',
        'Kommst du etwa zu spät?',
        'هل ستتأخر حقًا؟',
      ),
    ],
    structures: [
      t('etwa + Zahl', 'تقدير عددي تقريبي.'),
      t('etwa + Zeitangabe', 'وقت تقريبي.'),
      t('etwa in Fragen', 'سؤال بدهشة أو توقع.'),
      t('nicht etwa', 'ليس الأمر كذلك، في النفي المشدد.'),
    ],
    contrasts: [
      c(
        'ungefähr',
        'ungefähr تقدير محايد، وetwa في السؤال تضيف دهشة أو توقعًا.',
      ),
      c(
        'circa',
        'circa رسمية أكثر وتكثر مع الأرقام والتواريخ، وetwa أوسع في الكلام.',
      ),
    ],
    mistakes: [
      m(
        'Etwa zehn Leute waren da, oder?',
        'Ungefähr zehn Leute waren da, oder?',
        'في التقدير العددي المحايد ungefähr أوضح؛ etwa هنا قد تُفهم سؤالًا مندهشًا.',
      ),
    ],
  },
  {
    id: 'ungefaehr',
    lemma: 'ungefähr',
    group: 'degree',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'تقريبًا، بشكل تقديري',
    semantic:
      'تخفف دقة رقم أو وقت أو كمية. تفيد أن المتكلم لا يضمن القيمة بالضبط.',
    syntax:
      'ظرف أصلي لا يُقارن. يسبق الرقم أو الوقت أو الكمية: ungefähr zehn, ungefähr um drei.',
    position:
      'قبل القيمة: ungefähr zehn Minuten. وفي Vorfeld: Ungefähr zehn Leute kamen.',
    scope:
      'تشمل القيمة التي بعدها. لا تصلح لوصف شعور أو صفة مجردة بلا قيمة.',
    note: 'ungefähr وetwa متقاربان في التقدير، لكن etwa قد تفتح سؤالًا مندهشًا.',
    senses: [
      s(
        'تقريبًا في العدد',
        'schätzungsweise, nicht genau',
        'Wir brauchen ungefähr zehn Minuten.',
        'نحتاج حوالي عشر دقائق.',
      ),
      s(
        'تقريبًا في الوصف',
        'annähernd',
        'Das Ergebnis ist ungefähr richtig.',
        'النتيجة صحيحة تقريبًا.',
      ),
    ],
    structures: [
      t('ungefähr + Zahl', 'تقدير رقمي.'),
      t('ungefähr + Zeit', 'تقدير زمني.'),
      t('ungefähr so', 'تقريبًا هكذا.'),
      t('nicht ungefähr', 'ليس تقديرًا، بل بالضبط.'),
    ],
    contrasts: [
      c(
        'genau',
        'genau تعني بالضبط، وungefähr تعني تقديرًا. لا تجمعهما في الجملة نفسها.',
      ),
      c(
        'etwa',
        'etwa أوسع وقد تسأل بدهشة، وungefähr تقدير محايد.',
      ),
    ],
    mistakes: [
      m(
        'Ich komme ungefähr genau um drei.',
        'Ich komme ungefähr um drei.',
        'ungefähr وgenau متضادان في الدقة، فلا يجتمعان في التقدير نفسه.',
      ),
    ],
  },
  {
    id: 'mehr',
    lemma: 'mehr',
    group: 'degree',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'أكثر، أو مزيدًا',
    semantic:
      'تزيد الكمية أو الدرجة على ما ذُكر. صيغة مقارنة من viel، وتعمل ظرفًا وكمية.',
    syntax:
      'ظرف كمية أصلي، صيغة مقارنة. يأتي قبل الصفة أو الاسم أو وحده: mehr Zeit, mehr arbeiten.',
    position:
      'قبل الاسم: mehr Wasser. وقبل الصفة: mehr müde? الأفضل «müder». وفي Vorfeld: Mehr kann ich nicht tun.',
    scope:
      'تزيد على مقدار سابق. مع nicht تعني «لم يبقَ أكثر» أو «لا أكثر».',
    note: 'mehr صيغة مقارنة، ولا تُجمع. للمقارنة الصريحة: mehr als …',
    senses: [
      s(
        'كمية أكبر',
        'eine größere Menge',
        'Ich brauche mehr Zeit.',
        'أحتاج وقتًا أكثر.',
      ),
      s(
        'درجة أو مدى أبعد',
        'in größerem Maß',
        'Mehr kann ich nicht tun.',
        'لا أستطيع فعل المزيد.',
      ),
    ],
    structures: [
      t('mehr + Nomen', 'كمية أكبر من شيء.'),
      t('mehr als', 'أكثر من …'),
      t('nicht mehr', 'لم يعد، أو لا أكثر.'),
      t('immer mehr', 'أكثر فأكثر.'),
    ],
    contrasts: [
      c(
        'viel',
        'viel كمية كبيرة، وmehr مقارنة: أكثر من كمية أخرى.',
      ),
      c(
        'weniger',
        'weniger عكس mehr: كمية أصغر.',
      ),
    ],
    mistakes: [
      m(
        'Ich habe mehr Zeit als du hast mehr.',
        'Ich habe mehr Zeit als du.',
        'بعد als نذكر الطرف الثاني فقط، بلا تكرار mehr.',
      ),
    ],
  },
  {
    id: 'allein',
    lemma: 'allein',
    group: 'manner',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'وحيدًا، أو فقط',
    semantic:
      'تصف من يفعل شيئًا بلا رفيق، أو تحدّد الشيء وحده بمعنى «فقط». المعنيان يتشاركان الاستقلال.',
    syntax:
      'ظرف أصلي لا يُقارن. قد يأتي بعد الفعل بمعنى «وحيدًا»، أو قبل الاسم بمعنى «فقط».',
    position:
      'بعد الفعل: Ich wohne allein. وقبل العبارة: Allein der Preis entscheidet.',
    scope:
      'مع الأشخاص تعني «بلا رفيق أو صحبة»، ومع الأشياء تعني «فقط هذا». السياق يحدد.',
    note: 'allein للمكان أو الحال، وselbst للتأكيد «بنفسه». لا تخلط بينهما.',
    senses: [
      s(
        'وحيدًا',
        'ohne Begleitung',
        'Sie lebt allein in Hamburg.',
        'تعيش وحدها في هامبورغ.',
      ),
      s(
        'فقط',
        'nur, ausschließlich',
        'Allein der Gedanke macht mich nervös.',
        'مجرد التفكير يجعلني متوترًا.',
      ),
    ],
    structures: [
      t('allein leben / wohnen', 'يعيش أو يسكن وحده.'),
      t('allein sein', 'يكون وحيدًا.'),
      t('allein + Nomen', 'فقط هذا الشيء.'),
      t('nicht allein', 'ليس وحده، أو ليس فقط.'),
    ],
    contrasts: [
      c(
        'selbst',
        'selbst تؤكد أن الشخص نفسه فعلها، وallein تصف غياب الرفيق.',
      ),
      c(
        'einsam',
        'einsam صفة تعني الشعور بالوحدة، وallein وصف محايد لغياب الآخرين.',
      ),
    ],
    mistakes: [
      m(
        'Ich wohne alleine mit meinem Hund.',
        'Ich wohne allein mit meinem Hund.',
        'allein ظرف قياسي. الصيغة alleine شائعة في الكلام، لكن المعيار allein.',
      ),
    ],
  },
  {
    id: 'umsonst',
    lemma: 'umsonst',
    group: 'manner',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'مجانًا، أو بلا فائدة',
    semantic:
      'تعني أن الشيء بلا ثمن، أو أن الجهد لم يحقق نتيجة. المعنيان يختلفان تمامًا.',
    syntax:
      'ظرف أصلي لا يُقارن. يعدّل الفعل أو الجملة، ويحتاج سياقًا يفصل المعنيين.',
    position:
      'بعد الفعل: Der Eintritt ist umsonst. أو في Vorfeld: Umsonst habe ich nicht gewartet.',
    scope:
      'مع الأشياء والخدمات تعني «مجانًا»، ومع الجهد تعني «بلا نتيجة». النبرة تحدد.',
    note: 'umsonst للمجاني أو للجهد الضائع. kostenlos تعني «مجانًا» فقط، بلا غموض.',
    senses: [
      s(
        'مجانًا',
        'ohne Bezahlung',
        'Der Eintritt ist heute umsonst.',
        'الدخول مجاني اليوم.',
      ),
      s(
        'بلا فائدة',
        'vergeblich',
        'Ich habe umsonst gewartet.',
        'انتظرت بلا فائدة.',
      ),
    ],
    structures: [
      t('umsonst sein', 'يكون مجانيًا.'),
      t('umsonst warten', 'ينتظر بلا نتيجة.'),
      t('nicht umsonst', 'ليس عبثًا، لسبب وجيه.'),
      t('etwas umsonst bekommen', 'يحصل على شيء مجانًا.'),
    ],
    contrasts: [
      c(
        'kostenlos',
        'kostenlos تعني مجانًا فقط، وumsonst قد تعني الجهد الضائع أيضًا.',
      ),
      c(
        'vergebens',
        'vergebens للجهد الضائع فقط، وumsonst أوسع وتحتمل المعنيين.',
      ),
    ],
    mistakes: [
      m(
        'Die Beratung ist vergebens.',
        'Die Beratung ist kostenlos.',
        'vergebens تعني «بلا فائدة»، لا «مجانًا». للخدمة المجانية kostenlos أو umsonst.',
      ),
    ],
  },
  {
    id: 'natuerlich',
    lemma: 'natürlich',
    group: 'sentence',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'بالطبع، أو بشكل طبيعي',
    semantic:
      'تؤكد أن الأمر متوقع أو بديهي، أو تصف شيئًا يحدث بحسب الطبيعة لا بالتصنع.',
    syntax:
      'ظرف جملة أصلي لا يُقارن. يعدّل الجملة كلها في معنى التأكيد، أو الفعل في معنى الطبيعة.',
    position:
      'في Vorfeld: Natürlich komme ich. أو في Mittelfeld: Ich komme natürlich. التقديم يزيد التأكيد.',
    scope:
      'قد تشمل الجملة كلها (بالطبع) أو طريقة الحدث (بشكل طبيعي). النبرة تحدد.',
    cohesion:
      'تربط الجواب بتوقع سابق: المتكلم يقول إن النتيجة بديهية من المعطيات، فلا تضيف معلومة جديدة بل تؤكدها.',
    note: 'natürlich في الجواب قد تبدو ساخرة إذا شددت. في الرفض المؤدب: natürlich nicht.',
    senses: [
      s(
        'بالطبع',
        'selbstverständlich',
        'Natürlich helfe ich dir.',
        'بالطبع سأساعدك.',
      ),
      s(
        'بشكل طبيعي',
        'auf natürliche Weise',
        'Diese Pflanzen wachsen hier natürlich.',
        'تنمو هذه النباتات هنا بشكل طبيعي.',
      ),
    ],
    structures: [
      t('natürlich + Verb', 'تأكيد بديهية الجملة.'),
      t('natürlich nicht', 'بالطبع لا، في الرفض.'),
      t('ganz natürlich', 'طبيعي تمامًا.'),
      t('natürlich auch', 'وكذلك بالطبع، في الإضافة.'),
    ],
    contrasts: [
      c(
        'selbstverständlich',
        'selbstverständlich رسمية أكثر وتؤكد الالتزام، وnatürlich أخف وأكثر يومية.',
      ),
      c(
        'sicher',
        'sicher تعني «بالتأكيد» بثقة، وnatürlich تضيف أن الأمر بديهي.',
      ),
    ],
    mistakes: [
      m(
        'Natürlich ich komme.',
        'Natürlich komme ich.',
        'بعد الظرف في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'hoffentlich',
    lemma: 'hoffentlich',
    group: 'sentence',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'آمل أن، أو كما نأمل',
    semantic:
      'تعلن رغبة المتكلم في نتيجة، من دون أن يؤكدها. تفيد الترجي لا اليقين.',
    syntax:
      'ظرف جملة أصلي لا يُقارن. يعدّل الجملة كلها، ويأتي غالبًا في أولها.',
    position:
      'في Vorfeld شائع: Hoffentlich kommt der Bus bald. أو في Mittelfeld: Der Bus kommt hoffentlich bald.',
    scope:
      'تشمل الجملة كلها. لا تصلح لتأكيد حقيقة، بل لتمني نتيجة.',
    cohesion:
      'تربط الجملة برغبة المتكلم أو بانتظار سابق: المتكلم يعرف النتيجة غير مؤكدة، فيعلن أمله فيها.',
    note: 'hoffentlich تعلن الأمل، وich hoffe أنا أرجو. الأولى ظرف، والثانية فعل.',
    senses: [
      s(
        'كما آمل',
        'wie ich hoffe',
        'Hoffentlich ist der Zug pünktlich.',
        'آمل أن يكون القطار في الموعد.',
      ),
      s(
        'في التمني المستقبلي',
        'in einem Wunsch für die Zukunft',
        'Hoffentlich sehen wir uns bald wieder.',
        'آمل أن نلتقي مرة أخرى قريبًا.',
      ),
    ],
    structures: [
      t('hoffentlich + Verb', 'أمل في نتيجة.'),
      t('hoffentlich nicht', 'آمل ألا يحدث.'),
      t('hoffentlich bald', 'آمل أن يكون قريبًا.'),
      t('hoffentlich nicht zu spät', 'آمل ألا يكون متأخرًا جدًا.'),
    ],
    contrasts: [
      c(
        'vielleicht',
        'vielleicht احتمال محايد، وhoffentlich رغبة صريحة في النتيجة.',
      ),
      c(
        'sicherlich',
        'sicherlich شبه يقين، وhoffentlich أمل بلا ضمان.',
      ),
    ],
    mistakes: [
      m(
        'Hoffentlich ich habe Zeit.',
        'Hoffentlich habe ich Zeit.',
        'بعد hoffentlich في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'vielleicht',
    lemma: 'vielleicht',
    group: 'sentence',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'ربما، أو يا للعجب',
    semantic:
      'تخفف اليقين إلى احتمال، أو تعبّر عن دهشة في السؤال والتعجب. النبرة تفصل.',
    syntax:
      'ظرف جملة أصلي لا يُقارن. يعدّل الجملة كلها، ويأتي في أولها أو وسطها.',
    position:
      'في Vorfeld: Vielleicht kommt sie später. أو في Mittelfeld: Sie kommt vielleicht später.',
    scope:
      'تشمل احتمال الجملة كلها. في التعجب تحمل دهشة لا احتمالًا.',
    cohesion:
      'تربط الجملة باحتمال لم يُحسم بعد: المتكلم يترك الباب مفتوحًا لنتيجة أخرى، أو يعبر عن مفاجأة.',
    note: 'vielleicht في السؤال قد تعني «هل ربما»، وفي التعجب «يا للعجب». لا تترجمها «ربما» دائمًا.',
    senses: [
      s(
        'ربما',
        'möglicherweise',
        'Vielleicht regnet es morgen.',
        'ربما تمطر غدًا.',
      ),
      s(
        'يا للعجب في التعجب',
        'in einem überraschten Ausruf',
        'Das ist vielleicht ein schöner Garten!',
        'يا لجمال هذه الحديقة!',
      ),
    ],
    structures: [
      t('vielleicht + Verb', 'احتمال في الجملة.'),
      t('vielleicht auch nicht', 'ربما لا، في التردد.'),
      t('vielleicht sogar', 'ربما حتى …'),
      t('na vielleicht', 'يا للعجب، في التعجب الساخر.'),
    ],
    contrasts: [
      c(
        'eventuell',
        'eventuell رسمية أكثر وتكثر في المواعيد والاحتمالات العملية، وvielleicht أخف.',
      ),
      c(
        'hoffentlich',
        'hoffentlich رغبة، وvielleicht احتمال محايد بلا رغبة.',
      ),
    ],
    mistakes: [
      m(
        'Vielleicht ich komme später.',
        'Vielleicht komme ich später.',
        'بعد vielleicht في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'sicherlich',
    lemma: 'sicherlich',
    group: 'sentence',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'بالتأكيد، أو على نحو مؤكد',
    semantic:
      'تؤكد الجملة بدرجة عالية، مع ترك باب ضيق لاستثناء. أقوى من wahrscheinlich.',
    syntax:
      'ظرف جملة أصلي لا يُقارن. يعدّل الجملة كلها، ويأتي في أولها أو وسطها.',
    position:
      'في Vorfeld: Sicherlich kommt sie zu spät. أو في Mittelfeld: Sie kommt sicherlich zu spät.',
    scope:
      'تشمل يقين المتكلم من الجملة. لا تصلح لوصف طريقة فعل مادي.',
    cohesion:
      'تربط الجملة بتقدير المتكلم: هو يقدم حكمًا شبه مؤكد، ويقوّي موقفه أمام احتمال معارض.',
    note: 'sicherlich أقوى من wahrscheinlich وأضعف من sicher في بعض الاستخدام. في الكلام اليومي كثيرًا ما تكفي sicher.',
    senses: [
      s(
        'بالتأكيد',
        'mit hoher Gewissheit',
        'Sicherlich hat er den Termin vergessen.',
        'بالتأكيد نسي الموعد.',
      ),
      s(
        'من المؤكد في الرد',
        'zustimmend, gewiss',
        'Sicherlich, das können wir machen.',
        'بالتأكيد، يمكننا فعل ذلك.',
      ),
    ],
    structures: [
      t('sicherlich + Verb', 'تأكيد شبه يقيني.'),
      t('sicherlich nicht', 'بالتأكيد لا.'),
      t('sicherlich auch', 'بالتأكيد أيضًا.'),
      t('sicherlich bald', 'بالتأكيد قريبًا.'),
    ],
    contrasts: [
      c(
        'wahrscheinlich',
        'wahrscheinlich ترجّح بلا يقين، وsicherlich تعلن يقينًا شبه كامل.',
      ),
      c(
        'sicher',
        'sicher قد تكون صفة أو ظرفًا، وsicherlich ظرف جملة للتأكيد.',
      ),
    ],
    mistakes: [
      m(
        'Sicherlich ich habe recht.',
        'Sicherlich habe ich recht.',
        'بعد sicherlich في أول الجملة يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
]
