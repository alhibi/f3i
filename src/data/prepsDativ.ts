import type { Preposition } from '../lib/prepTypes'
import { c, g, k, m, s } from './prepHelpers'

/** Core prepositions that govern the dative; register variants are noted per entry. */
export const DATIV_PREPOSITIONS: Preposition[] = [
  {
    id: 'aus',
    lemma: 'aus',
    group: 'dat',
    level: 'A1',
    gloss: 'من داخل، أو مصنوعًا من، أو بدافع',
    caseNote:
      'aus يحكم Dativ دائمًا. يحدد الأصل أو المادة أو الدافع الداخلي، ويختلف عن von الذي يحدد نقطة انطلاق أو مصدرًا شخصيًا.',
    note: 'aus للداخل والأصل والمادة، وvon لنقطة الانطلاق أو الشخص. كلاهما «من» في العربية، لكن العلاقة مختلفة.',
    senses: [
      s(
        'local',
        'الأصل أو المكان الذي خرج منه الشيء',
        'Herkunft oder Quelle',
        'Ich komme aus Damaskus.',
        'أنا من دمشق.',
        {
          label: 'من نقطة أو نشاط',
          de: 'Ich komme von der Arbeit.',
          ar: 'أعود من العمل.',
        },
      ),
      s(
        'other',
        'المادة التي صُنع منها شيء',
        'Material oder Bestandteil',
        'Der Tisch ist aus Holz.',
        'الطاولة مصنوعة من الخشب.',
      ),
      s(
        'causal',
        'دافع داخلي أو شعور',
        'inneres Motiv oder Gefühl',
        'Aus Neugier öffnete sie den Brief.',
        'فتحت الرسالة بدافع الفضول.',
      ),
    ],
    government: [
      g('فعل', 'aus etwas werden', 'يصبح شيئًا أو يحدث لـ'),
      g('اسم', 'die Herkunft aus + Dat', 'الأصل من'),
      g('فعل', 'aus Erfahrung wissen', 'يعرف من الخبرة'),
    ],
    contrasts: [
      c(
        'von',
        'aus للأصل أو الداخل أو المادة، وvon لنقطة انطلاق أو مصدر شخصي. aus Syrien ≠ von Syrien في سياق الأصل.',
      ),
      c(
        'wegen',
        'aus يفسّر دافعًا داخليًا، وwegen سببًا خارجيًا. aus Neugier ≠ wegen der Neugier.',
      ),
      c(
        'ab',
        'aus يحدد الأصل أو الخروج من داخل، وab نقطة بداية في جدول أو مدى.',
      ),
    ],
    mistakes: [
      m(
        'Ich bin von Deutschland.',
        'Ich bin aus Deutschland.',
        'الأصل الجغرافي يأخذ aus + Dativ. قد تأتي von في سياق آخر مثل «من جهة ألمانيا»، لكنها ليست صيغة الأصل المعتادة.',
      ),
    ],
  },
  {
    id: 'bei',
    lemma: 'bei',
    group: 'dat',
    level: 'A1',
    gloss: 'عند شخص، أو في ظرف معيّن',
    caseNote:
      'bei يحكم Dativ دائمًا. يدل على القرب من شخص أو مكان عمل، أو على ظرف مصاحب. لا يعني الاتجاه إلى الشخص؛ للاتجاه نستخدم zu.',
    note: 'bei = وجود عند شخص أو في ظرفه؛ zu = ذهاب إليه. Ich bin beim Arzt ≠ Ich gehe zum Arzt.',
    senses: [
      s(
        'local',
        'وجود عند شخص أو في مكان عمل',
        'Nähe zu einer Person oder einem Arbeitsort',
        'Ich wohne bei meinen Eltern.',
        'أسكن عند والديّ.',
        {
          label: 'اتجاه إلى الشخص',
          de: 'Ich fahre zu meinen Eltern.',
          ar: 'أذهب إلى والديّ.',
        },
      ),
      s(
        'other',
        'ظرف أو شرط أو تزامن',
        'Umstand, Bedingung oder Gleichzeitigkeit',
        'Bei Regen bleiben wir drinnen.',
        'عند نزول المطر نبقى في الداخل.',
      ),
    ],
    government: [
      g('فعل', 'sich beschweren bei + Dat', 'يشتكي إلى'),
      g('فعل', 'sich entschuldigen bei + Dat', 'يعتذر إلى'),
      g('فعل', 'helfen bei + Dat', 'يساعد في'),
    ],
    contrasts: [
      c(
        'zu',
        'bei للموقع عند الشخص، وzu للاتجاه إليه. bei meiner Oma = عند جدتي، zu meiner Oma = إلى جدتي.',
      ),
      c(
        'mit',
        'bei يصف المكان أو الظرف، وmit يصف المصاحبة أو الوسيلة.',
      ),
      c(
        'an',
        'bei للقرب من شخص/مؤسسة، وan للملاصقة بحد أو سطح.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe bei meiner Oma.',
        'Ich gehe zu meiner Oma.',
        'الذهاب إلى شخص يحتاج zu + Dativ؛ bei تصف أنك عنده بالفعل.',
      ),
    ],
    contractions: [k('beim', 'bei + dem')],
  },
  {
    id: 'mit',
    lemma: 'mit',
    group: 'dat',
    level: 'A1',
    gloss: 'بـ، أو مع شخص، أو بأسلوب',
    caseNote:
      'mit يحكم Dativ دائمًا. يحدد الأداة أو المصاحبة أو الأسلوب أو الحالة، لكنه لا يحدد الاتجاه ولا السبب وحده.',
    senses: [
      s(
        'modal',
        'أداة أو وسيلة للفعل',
        'Mittel oder Werkzeug',
        'Ich schreibe mit einem Stift.',
        'أكتب بقلم.',
        {
          label: 'بلا أداة',
          de: 'Ich schreibe ohne Stift.',
          ar: 'أكتب بدون قلم.',
        },
      ),
      s(
        'other',
        'مصاحبة شخص أو شيء',
        'Begleitung oder gemeinsame Handlung',
        'Ich gehe mit meiner Freundin ins Kino.',
        'أذهب مع صديقتي إلى السينما.',
        {
          label: 'إلى شخص',
          de: 'Ich gehe zu meiner Freundin.',
          ar: 'أذهب إلى صديقتي.',
        },
      ),
      s(
        'modal',
        'أسلوب أو حالة أو عمر',
        'Art und Weise, Zustand oder Alter',
        'Mit Geduld lernt man schneller.',
        'بالصبر يتعلم المرء أسرع.',
      ),
    ],
    government: [
      g('فعل', 'sich beschäftigen mit + Dat', 'ينشغل بـ'),
      g('فعل', 'sprechen mit + Dat', 'يتحدث مع'),
      g('صفة', 'zufrieden mit + Dat', 'راضٍ عن'),
      g('صفة', 'verheiratet mit + Dat', 'متزوج من'),
    ],
    contrasts: [
      c(
        'durch',
        'mit يذكر الأداة أو المصاحبة، وdurch يذكر وسيلة أو عملية تؤدي إلى نتيجة.',
      ),
      c(
        'bei',
        'mit للمصاحبة، وbei للموقع عند شخص أو ظرف.',
      ),
      c(
        'zu',
        'mit = مع شخص، وzu = إليه. Ich gehe mit ihm ≠ Ich gehe zu ihm.',
      ),
    ],
    mistakes: [
      m(
        'Ich fahre mit den Bus.',
        'Ich fahre mit dem Bus.',
        'mit يفرض Dativ: dem Bus، لا den Bus.',
      ),
    ],
  },
  {
    id: 'nach',
    lemma: 'nach',
    group: 'dat',
    level: 'A1',
    gloss: 'إلى مدينة، أو بعد، أو وفقًا لـ',
    caseNote:
      'nach يحكم Dativ دائمًا. يستخدم للاتجاه إلى المدن والبلدان بلا أداة ولعبارة nach Hause، وللزمن «بعد»، وللرأي أو القاعدة.',
    note: 'nach للاتجاه إلى مدينة/بلد بلا أداة، وzu لشخص أو مؤسسة، وin للبلد الذي يأخذ أداة.',
    senses: [
      s(
        'local',
        'اتجاه إلى مدينة أو بلد أو البيت',
        'Ziel bei geografischen Namen und in der Wendung „nach Hause“',
        'Ich fahre nach Berlin.',
        'أسافر إلى برلين.',
        {
          label: 'إلى شخص',
          de: 'Ich fahre zu meinem Freund.',
          ar: 'أذهب إلى صديقي.',
        },
      ),
      s(
        'temporal',
        'بعد حدث أو فترة',
        'Zeitpunkt nach einem Ereignis',
        'Nach dem Frühstück gehen wir los.',
        'بعد الفطور ننطلق.',
        {
          label: 'قبل الحدث',
          de: 'Vor dem Frühstück gehen wir los.',
          ar: 'قبل الفطور ننطلق.',
        },
      ),
      s(
        'other',
        'وفقًا لرأي أو قاعدة',
        'Richtlinie oder Reihenfolge',
        'Meiner Meinung nach ist das falsch.',
        'في رأيي هذا خطأ.',
      ),
    ],
    government: [
      g('فعل', 'sich sehnen nach + Dat', 'يتوق إلى'),
      g('فعل', 'fragen nach + Dat', 'يسأل عن'),
      g('فعل', 'streben nach + Dat', 'يسعى إلى'),
    ],
    contrasts: [
      c(
        'zu',
        'nach للمدن والبلدان والبيت، وzu للأشخاص والمؤسسات والمواعيد.',
      ),
      c(
        'in',
        'nach + مدينة بلا أداة، وin + Akkusativ للدخول إلى مكان مغلق أو بلد بأداة.',
      ),
      c(
        'hinter',
        'nach للزمن أو الاتجاه، وhinter للمكان الخلفي. بعد ≠ خلف.',
      ),
      c(
        'aus',
        'nach يدل على الوجهة، وaus على المصدر: nach Berlin ≠ aus Berlin.',
      ),
    ],
    mistakes: [
      m(
        'Ich fahre nach dem Arzt.',
        'Ich fahre zum Arzt.',
        'للاتجاه إلى شخص أو مؤسسة نستخدم zu + Dativ، لا nach. لكن nach تأتي مع الأشخاص في معانٍ أخرى مثل fragen nach أو rufen nach، فلا تجعل المنع مطلقًا.',
      ),
    ],
  },
  {
    id: 'seit',
    lemma: 'seit',
    group: 'dat',
    level: 'A2',
    gloss: 'منذ نقطة بداية ما زالت مستمرة',
    caseNote:
      'seit يحكم Dativ دائمًا. يحدد بداية في الماضي ممتدة إلى الحاضر، ويأتي مع مدة أو نقطة زمنية أو حدث.',
    note: 'seit = منذ وما زال؛ vor = قبل مدة منتهية. لا تخلط بينهما عند وصف مدة السكن أو العمل.',
    senses: [
      s(
        'temporal',
        'مدة بدأت في الماضي وما زالت',
        'Beginn in der Vergangenheit, der andauert',
        'Ich lerne seit drei Jahren Deutsch.',
        'أتعلم الألمانية منذ ثلاث سنوات.',
        {
          label: 'نقطة بداية منتهية',
          de: 'Vor drei Jahren habe ich angefangen.',
          ar: 'بدأت قبل ثلاث سنوات.',
        },
      ),
      s(
        'temporal',
        'منذ حدث معيّن',
        'seit einem Ereignis',
        'Seit dem Unfall arbeitet er nicht mehr.',
        'منذ الحادث لم يعد يعمل.',
      ),
    ],
    government: [
      g('تركيب', 'seit + Dat', 'منذ'),
      g('تركيب', 'seit wann?', 'منذ متى؟'),
      g('تركيب', 'seit Kurzem', 'منذ وقت قصير'),
    ],
    contrasts: [
      c(
        'vor',
        'vor + مدة = قبل مدة، وseit + مدة = منذ تلك المدة وما زالت.',
      ),
      c(
        'ab',
        'seit تبدأ في الماضي وتمتد حتى الحاضر، وab تحدد نقطة بداية قد تكون ماضية أو مستقبلية.',
      ),
      c(
        'während',
        'seit تصف البداية المستمرة، وwährend تصف فترة متزامنة.',
      ),
    ],
    mistakes: [
      m(
        'Ich wohne hier vor drei Jahren.',
        'Ich wohne hier seit drei Jahren.',
        'المدة المستمرة حتى الآن تأخذ seit. vor ثلاث سنوات تعني أن الفعل وقع قبلها، لا أنه مستمر.',
      ),
    ],
  },
  {
    id: 'von',
    lemma: 'von',
    group: 'dat',
    level: 'A1',
    gloss: 'من نقطة أو شخص، أو ملكية، أو فاعل',
    caseNote:
      'von يحكم Dativ دائمًا. يحدد نقطة الانطلاق أو المصدر أو الملكية أو الفاعل في المبني للمجهول. ليس مجرد «من».',
    senses: [
      s(
        'local',
        'نقطة انطلاق أو مصدر',
        'Ausgangspunkt oder Quelle',
        'Ich komme gerade von der Arbeit.',
        'أتيت للتو من العمل.',
        {
          label: 'من داخل مكان',
          de: 'Ich komme aus dem Büro.',
          ar: 'أخرج من المكتب.',
        },
      ),
      s(
        'other',
        'ملكية أو جزء من مجموعة',
        'Zugehörigkeit oder Teil einer Gruppe',
        'Das ist das Auto von meinem Vater.',
        'هذه سيارة والدي.',
      ),
      s(
        'other',
        'الفاعل في المبني للمجهول',
        'Urheber im Passiv',
        'Der Roman wurde von Kafka geschrieben.',
        'كتب كافكا الرواية.',
        {
          label: 'وسيلة لا شخص',
          de: 'Der Text wurde durch ein Programm übersetzt.',
          ar: 'تُرجم النص ببرنامج.',
        },
      ),
    ],
    government: [
      g('فعل', 'abhängen von + Dat', 'يعتمد على'),
      g('فعل', 'träumen von + Dat', 'يحلم بـ'),
      g('صفة', 'abhängig von + Dat', 'معتمد على'),
      g('صفة', 'überzeugt von + Dat', 'مقتنع بـ'),
    ],
    contrasts: [
      c(
        'aus',
        'von لنقطة انطلاق أو مصدر، وaus للأصل أو الداخل أو المادة.',
      ),
      c(
        'durch',
        'von هي الأصل للفاعل الشخصي في المبني للمجهول، وdurch للوسيلة أو السبب أو الوسيط.',
      ),
      c(
        'ab',
        'von يحدد مصدرًا أو نقطة، وab بداية جدول أو مدى.',
      ),
    ],
    mistakes: [
      m(
        'Ich träume über dich.',
        'Ich träume von dir.',
        'الفعل träumen يفرض von + Dativ عند ذكر من تحلم به؛ über لا تصلح هنا.',
      ),
    ],
    contractions: [k('vom', 'von + dem')],
  },
  {
    id: 'zu',
    lemma: 'zu',
    group: 'dat',
    level: 'A1',
    gloss: 'إلى شخص أو جهة، أو إلى نتيجة',
    caseNote:
      'zu يحكم Dativ دائمًا. يحدد الاتجاه إلى شخص أو موعد أو مؤسسة، أو النتيجة التي يصل إليها شيء، وله اختصارا zum وzur.',
    note: 'zu للاتجاه إلى شخص/جهة، وnach لمدينة أو بلد، وin للدخول إلى مكان مغلق. zu Hause موقع، وnach Hause اتجاه.',
    senses: [
      s(
        'local',
        'اتجاه إلى شخص أو موعد أو مؤسسة',
        'Ziel bei Personen, Terminen und Institutionen',
        'Ich gehe zum Arzt.',
        'أذهب إلى الطبيب.',
        {
          label: 'إلى مدينة',
          de: 'Ich fahre nach Berlin.',
          ar: 'أسافر إلى برلين.',
        },
      ),
      s(
        'final',
        'نتيجة أو غرض أو تحوّل',
        'Ergebnis, Zweck oder Umwandlung',
        'Das führt zu Problemen.',
        'هذا يؤدي إلى مشاكل.',
      ),
      s(
        'local',
        'في البيت: تركيب ثابت للموقع',
        'feste Wendung für den Aufenthaltsort',
        'Ich bin zu Hause.',
        'أنا في البيت.',
        {
          label: 'اتجاه إلى البيت',
          de: 'Ich gehe nach Hause.',
          ar: 'أذهب إلى البيت.',
        },
      ),
    ],
    government: [
      g('فعل', 'gehören zu + Dat', 'ينتمي إلى'),
      g('فعل', 'passen zu + Dat', 'يناسب'),
      g('فعل', 'führen zu + Dat', 'يؤدي إلى'),
      g('صفة', 'freundlich zu + Dat', 'ودود مع'),
    ],
    contrasts: [
      c(
        'nach',
        'zu للأشخاص والمؤسسات، وnach للمدن والبلدان والبيت.',
      ),
      c(
        'in',
        'zu للاتجاه إلى جهة، وin للدخول إلى داخل مكان. zum Kino ≠ ins Kino.',
      ),
      c(
        'bei',
        'zu للاتجاه، وbei للموقع عند الشخص.',
      ),
    ],
    mistakes: [
      m(
        'Ich bin nach Hause.',
        'Ich bin zu Hause.',
        'الموقع في البيت يأخذ zu Hause؛ nach Hause للاتجاه إلى البيت.',
      ),
    ],
    contractions: [k('zum', 'zu + dem'), k('zur', 'zu + der')],
  },
  {
    id: 'gegenueber',
    lemma: 'gegenüber',
    group: 'dat',
    level: 'A2',
    gloss: 'مقابل شيء، أو تجاه شخص',
    caseNote:
      'gegenüber يحكم Dativ دائمًا. يحدد الموقع المقابل أو الموقف تجاه شخص، ويجوز أن يتقدم الاسم أو يتأخر عنه.',
    senses: [
      s(
        'local',
        'في الجهة المقابلة',
        'Lage auf der gegenüberliegenden Seite',
        'Die Post ist gegenüber dem Rathaus.',
        'البريد مقابل البلدية.',
        {
          label: 'أمام على الجهة نفسها',
          de: 'Die Post ist vor dem Rathaus.',
          ar: 'البريد أمام البلدية.',
        },
      ),
      s(
        'other',
        'موقف أو سلوك تجاه شخص',
        'Haltung oder Verhalten gegenüber jemandem',
        'Sie ist ihren Kollegen gegenüber sehr offen.',
        'هي منفتحة جدًا تجاه زملائها.',
      ),
    ],
    government: [
      g('تركيب', 'gegenüber + Dat', 'مقابل أو تجاه'),
      g('تركيب', 'jemandem gegenüber', 'تجاه شخص'),
      g('صفة', 'freundlich gegenüber + Dat', 'ودود تجاه'),
    ],
    contrasts: [
      c(
        'vor',
        'vor أمام على الجهة نفسها، وgegenüber في الجهة المقابلة.',
      ),
      c(
        'an',
        'an ملاصق أو عند الحد، وgegenüber على الجهة الأخرى.',
      ),
    ],
    mistakes: [
      m(
        'Die Post ist gegenüber der Bahnhof.',
        'Die Post ist gegenüber dem Bahnhof.',
        'gegenüber يفرض Dativ: dem Bahnhof.',
      ),
    ],
  },
  {
    id: 'ab',
    lemma: 'ab',
    group: 'dat',
    level: 'A2',
    gloss: 'من نقطة بداية، خاصة في الجدول',
    caseNote:
      'ab يحكم Dativ عادةً: ab dem nächsten Monat. وقد يأتي Akkusativ في تعبيرات زمنية بلا أداة مع صفة: ab kommenden Montag. يحدد بداية أو حدًّا أدنى.',
    note: 'ab يحدد نقطة بداية، وقد يرد للماضي أو المستقبل؛ seit يربط بداية ماضية باستمرار الحالة إلى الحاضر.',
    senses: [
      s(
        'temporal',
        'بداية زمنية في المستقبل أو الجدول',
        'Beginn in der Zukunft oder im Zeitplan',
        'Ab Montag gilt der neue Fahrplan.',
        'من الاثنين يسري الجدول الجديد.',
        {
          label: 'منذ بداية ما زالت مستمرة',
          de: 'Seit Montag gilt der neue Fahrplan.',
          ar: 'الجدول الجديد سارٍ منذ الاثنين.',
        },
      ),
      s(
        'local',
        'نقطة بداية لمسافة أو عرض',
        'Ausgangspunkt einer Strecke oder eines Angebots',
        'Ab hier fährt der Bus.',
        'من هنا ينطلق الباص.',
      ),
    ],
    government: [
      g('تركيب', 'ab + Dat', 'من'),
      g('تركيب', 'ab 18 Jahren', 'من سن 18'),
      g('تركيب', 'ab und zu', 'من وقت لآخر'),
    ],
    contrasts: [
      c(
        'seit',
        'ab تحدد نقطة بداية قد تكون ماضية أو مستقبلية، وseit تربط نقطة ماضية بالاستمرار إلى الحاضر.',
      ),
      c(
        'von',
        'ab نقطة بداية في جدول أو مدى، وvon مصدر أو نقطة انطلاق.',
      ),
      c(
        'bis',
        'ab بداية، وbis نهاية. ab Montag ... bis Freitag.',
      ),
    ],
    mistakes: [
      m(
        'Ich wohne ab drei Jahren hier.',
        'Ich wohne seit drei Jahren hier.',
        'المدة المستمرة منذ الماضي تأخذ seit. أما ab فيحدد نقطة بداية، وقد تكون ماضية أو مستقبلية.',
      ),
    ],
  },
  {
    id: 'ausser',
    lemma: 'außer',
    group: 'dat',
    level: 'A2',
    gloss: 'باستثناء، أو بالإضافة إلى',
    caseNote:
      'außer يحكم Dativ في الاستعمال العادي: außer mir. يحدد استثناءً من مجموعة أو إضافة إليها، ويأتي في تراكيب ثابتة مثل außer Betrieb. وفي عبارات قديمة محدودة يرد Genitiv، مثل außer Landes، فلا تعمّم القاعدة على هذه العبارة.',
    senses: [
      s(
        'other',
        'استثناء من مجموعة',
        'Ausnahme aus einer Gruppe',
        'Alle außer mir waren einverstanden.',
        'الجميع باستثنائي كانوا موافقين.',
        {
          label: 'بديل شائع للاستثناء',
          de: 'Alle bis auf mich waren einverstanden.',
          ar: 'الجميع باستثنائي كانوا موافقين.',
        },
      ),
      s(
        'other',
        'إضافة إلى شيء آخر',
        'zusätzlich zu etwas',
        'Außer Deutsch spricht sie auch Arabisch.',
        'إلى جانب الألمانية تتحدث العربية.',
      ),
    ],
    government: [
      g('تركيب', 'außer + Dat', 'باستثناء'),
      g('تركيب', 'außer Betrieb sein', 'خارج الخدمة'),
      g('تركيب', 'außer Atem sein', 'يلهث'),
    ],
    contrasts: [
      c(
        'bis auf',
        'außer استثناء مباشر، وbis auf بديل شائع وأقرب إلى الكلام.',
      ),
      c(
        'ohne',
        'außer يستثني من مجموعة، وohne ينفي وجود شيء كليًا.',
      ),
      c(
        'neben',
        'außer بالإضافة بمعنى «علاوة على»، وneben بالإضافة المكانية أو المقارنة.',
      ),
    ],
    mistakes: [
      m(
        'Alle außer ich waren einverstanden.',
        'Alle außer mir waren einverstanden.',
        'außer يفرض Dativ: mir.',
      ),
    ],
  },
  {
    id: 'dank',
    lemma: 'dank',
    group: 'dat',
    level: 'B1',
    gloss: 'بفضل سبب أفاد أو أتاح نتيجة',
    caseNote:
      'dank يحكم Dativ غالبًا: dank dem Wetter. ويأتي مع Genitiv أيضًا: dank des Wetters، ويغلب Genitiv في الكتابة الرسمية عند وجود أداة تعريف. لا تختَر الحالة من المعنى وحده.',
    note: 'dank ليست «شكرًا»: هي حرف جر بمعنى «بفضل»، والاسم Dank يعني الشكر. مع الضمائر يغلب Dativ: dank dir. لا تستخدمها لكل سبب؛ غالبًا يقدّم السبب كشيء أفاد أو مكّن.',
    senses: [
      s(
        'causal',
        'سبب مفيد أتاح نتيجة',
        'günstige Ursache, die etwas ermöglicht',
        'Dank dem neuen Gesetz haben wir mehr Zeit.',
        'بفضل القانون الجديد لدينا وقت أطول.',
        {
          label: 'صيغة Genitiv',
          de: 'Dank des neuen Gesetzes haben wir mehr Zeit.',
          ar: 'بفضل القانون الجديد لدينا وقت أطول.',
        },
      ),
      s(
        'causal',
        'سبب ساخر أو غير متوقع',
        'ironische oder unerwartete Ursache',
        'Dank seinem schlechten Zeitmanagement verpasste er den Zug.',
        'بفضل إدارته السيئة للوقت فوّت القطار.',
      ),
    ],
    government: [
      g('تركيب', 'dank + Dat', 'بفضل، الأكثر شيوعًا'),
      g('تركيب', 'dank + Gen', 'بفضل، صيغة كتابية/رسمية'),
      g('اسم', 'der Dank für + Akk', 'الشكر على'),
    ],
    contrasts: [
      c(
        'wegen',
        'wegen يذكر السبب بلا تقييم غالبًا، وdank يقدّم السبب كشيء أفاد أو مكّن. لا تصلح dank لكل سبب.',
      ),
      c(
        'aufgrund',
        'aufgrund رسمي وحياد، وdank يضيف تقييمًا إيجابيًا غالبًا. كلاهما يذكر السبب لا النتيجة.',
      ),
    ],
    mistakes: [
      m(
        'Dank das neue Gesetz haben wir mehr Zeit.',
        'Dank dem neuen Gesetz haben wir mehr Zeit.',
        'dank يفرض Dativ هنا: dem Gesetz. صيغة Genitiv (des Gesetzes) صحيحة أيضًا في الأسلوب الكتابي.',
      ),
    ],
  },
  {
    id: 'laut',
    lemma: 'laut',
    group: 'dat',
    level: 'B1',
    gloss: 'وفقًا لمصدر أو قول أو نص',
    caseNote:
      'laut يحكم Dativ عادة: laut dem Bericht، ويأتي كثيرًا بلا أداة: laut Bericht. ويُستعمل Genitiv أيضًا: laut des Berichts، خاصة في الأسلوب الرسمي.',
    note: 'laut هنا حرف جر، لا صفة بمعنى «صاخب». الحرف يذكر مصدرًا أو قولًا منقولًا، لا مجرد رأي شخصي.',
    senses: [
      s(
        'other',
        'وفقًا لمصدر مكتوب أو مسموع',
        'Quelle oder Bericht',
        'Laut dem Wetterbericht regnet es morgen.',
        'وفقًا لتقرير الطقس ستمطر غدًا.',
        {
          label: 'صيغة Genitiv',
          de: 'Laut des Wetterberichts regnet es morgen.',
          ar: 'وفقًا لتقرير الطقس ستمطر غدًا.',
        },
      ),
      s(
        'other',
        'وفقًا لقول شخص',
        'Aussage einer Person',
        'Laut Anna ist das Konzert ausverkauft.',
        'بحسب آنا الحفل بيعت تذاكره.',
      ),
      s(
        'other',
        'وفقًا لقانون أو نص',
        'Gesetz oder Vorschrift',
        'Laut Gesetz ist das verboten.',
        'وفقًا للقانون هذا ممنوع.',
      ),
    ],
    government: [
      g('تركيب', 'laut + Dat', 'وفقًا لـ، الأكثر شيوعًا'),
      g('تركيب', 'laut + Gen', 'وفقًا لـ، صيغة رسمية'),
      g('تركيب', 'laut Bericht', 'وفقًا للتقرير، بلا أداة'),
    ],
    contrasts: [
      c(
        'gemäß',
        'laut ينقل مصدرًا أو قولًا، وgemäß يؤكد المطابقة بقاعدة أو عقد.',
      ),
      c(
        'zufolge',
        'laut يأتي غالبًا قبل الاسم، وzufolge بعده؛ وكلاهما يذكر مصدرًا.',
      ),
      c(
        'nach',
        'nach + Dativ تعني «وفقًا لـ» في الرأي أو القاعدة، وlaut تذكر مصدرًا صريحًا.',
      ),
    ],
    mistakes: [
      m(
        'Laut den Bericht regnet es morgen.',
        'Laut dem Bericht regnet es morgen.',
        'laut يفرض Dativ: dem Bericht. صيغة Genitiv (des Berichts) ممكنة رسميًا، لكنها ليست الصيغة اليومية.',
      ),
    ],
  },
  {
    id: 'gemaess',
    lemma: 'gemäß',
    group: 'dat',
    level: 'B2',
    gloss: 'وفقًا لـ، امتثالًا لقاعدة أو عقد',
    caseNote:
      'gemäß يحكم Dativ: gemäß dem Vertrag. حرف رسمي/إداري، ويجوز أن يتأخر بعد الاسم: dem Vertrag gemäß. الداتيف هو القياسي، وGenitiv يظهر لكنه غير قياسي.',
    note: 'gemäß أكثر رسمية من laut، ويؤكد المطابقة لا مجرد نقل المصدر. يكثر في العقود واللوائح.',
    senses: [
      s(
        'other',
        'مطابقة عقد أو قاعدة',
        'Übereinstimmung mit Vertrag oder Regel',
        'Gemäß dem Vertrag müssen wir bis Freitag liefern.',
        'وفقًا للعقد يجب أن نسلّم بحلول الجمعة.',
        {
          label: 'مصدر منقول',
          de: 'Laut dem Vertrag müssen wir bis Freitag liefern.',
          ar: 'وفقًا للعقد يجب أن نسلّم بحلول الجمعة.',
        },
      ),
      s(
        'other',
        'مطابقة تعليمات أو توقعات',
        'Entsprechung zu Anweisungen oder Erwartungen',
        'Gemäß den Anweisungen bleibt die Tür geschlossen.',
        'وفقًا للتعليمات يبقى الباب مغلقًا.',
      ),
    ],
    government: [
      g('تركيب', 'gemäß + Dat', 'وفقًا لـ، رسمي'),
      g('تركيب', 'gemäß dem Vertrag', 'وفقًا للعقد'),
      g('تركيب', 'gemäß den Vorschriften', 'وفقًا للوائح'),
      g('تركيب', 'dem Vertrag gemäß', 'وفقًا للعقد، بعد الاسم'),
    ],
    contrasts: [
      c(
        'laut',
        'laut ينقل مصدرًا، وgemäß يؤكد المطابقة بقاعدة أو عقد.',
      ),
      c(
        'nach',
        'nach أوسع وأقل رسمية، وgemäß أكثر رسمية وارتباطًا بالعقود واللوائح.',
      ),
      c(
        'zufolge',
        'zufolge تنقل ما ورد في مصدر، وgemäß تطلب الالتزام بقاعدة.',
      ),
    ],
    mistakes: [
      m(
        'Gemäß den Vertrag müssen wir liefern.',
        'Gemäß dem Vertrag müssen wir liefern.',
        'gemäß يفرض Dativ: dem Vertrag.',
      ),
    ],
  },
  {
    id: 'zufolge',
    lemma: 'zufolge',
    group: 'dat',
    level: 'B2',
    gloss: 'وفقًا لما ورد في تقرير أو رواية',
    caseNote:
      'zufolge يحكم Dativ: dem Bericht zufolge. يأتي عادة بعد الاسم (postposition). في القانون والسويسرية قد يتقدم مع Genitiv: zufolge des Berichts، لكن الداتيف هو القياسي.',
    note: 'zufolge يشير إلى مصدر أو رواية منقولة، ويأتي غالبًا بعد الاسم؛ لا تنسَ علامة الداتيف قبلها.',
    senses: [
      s(
        'other',
        'وفقًا لتقرير أو مصدر',
        'Quelle oder Bericht',
        'Dem Bericht zufolge ist die Straße gesperrt.',
        'وفقًا للتقرير الطريق مغلق.',
        {
          label: 'الترتيب مع laut',
          de: 'Laut dem Bericht ist die Straße gesperrt.',
          ar: 'وفقًا للتقرير الطريق مغلق.',
        },
      ),
      s(
        'other',
        'وفقًا لشائعة أو رواية',
        'Gerücht oder Darstellung',
        'Gerüchten zufolge wird der Minister zurücktreten.',
        'وفقًا للشائعات سيستقيل الوزير.',
      ),
    ],
    government: [
      g('تركيب', 'dem Bericht zufolge', 'وفقًا للتقرير'),
      g('تركيب', 'zufolge + Gen', 'وفقًا لـ، قانوني/سويسري'),
      g('تركيب', 'Gerüchten zufolge', 'وفقًا للشائعات'),
    ],
    contrasts: [
      c(
        'laut',
        'laut يأتي غالبًا قبل الاسم، وzufolge بعده؛ كلاهما يذكر مصدرًا.',
      ),
      c(
        'gemäß',
        'zufolge تنقل خبرًا أو رواية، وgemäß تطلب مطابقة قاعدة أو عقد.',
      ),
      c(
        'nach',
        'nach + Dativ تصلح للرأي والقاعدة، وzufolge للمصدر المنقول.',
      ),
    ],
    mistakes: [
      m(
        'Der Bericht zufolge ist die Straße gesperrt.',
        'Dem Bericht zufolge ist die Straße gesperrt.',
        'zufolge هنا بعد الاسم، والاسم قبله في Dativ: dem Bericht.',
      ),
    ],
  },
]
