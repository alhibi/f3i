import type { Preposition } from '../lib/prepTypes'
import { c, g, k, m, s } from './prepHelpers'

/** Prepositions that always govern the accusative. */
export const AKKUSATIV_PREPOSITIONS: Preposition[] = [
  {
    id: 'durch',
    lemma: 'durch',
    group: 'akk',
    level: 'A2',
    gloss: 'عبر شيء، أو بوسيلة وسبب',
    caseNote:
      'durch يحكم Akkusativ دائمًا. يبدأ من داخل شيء ويعبره، أو يذكر وسيلة أو سببًا، أو فاعلًا في المبني للمجهول حين يُقدَّم كوسيلة أو وسيط غالبًا.',
    note: 'durch ليست «من خلال» فقط: في المبني للمجهول تُذكر بها الوسيلة أو السبب أو الوسيط، بينما von هي الأصل مع الشخص الفاعل. الحد ليس قاطعًا: قد يأتي الشخص مع durch إذا صُوِّر وسيطًا أو وسيلة.',
    senses: [
      s(
        'local',
        'المرور من داخل شيء إلى الجهة الأخرى',
        'Bewegung durch das Innere von etwas hindurch',
        'Wir laufen durch den Wald.',
        'نمشي عبر الغابة.',
        {
          label: 'العبور فوق شيء',
          de: 'Wir gehen über die Brücke.',
          ar: 'نعبر الجسر إلى الجهة الأخرى.',
        },
      ),
      s(
        'causal',
        'سبب أو وسيلة تؤدي إلى نتيجة',
        'Ursache oder Mittel, das zu einer Folge führt',
        'Durch den Regen kam es zu Verspätungen.',
        'بسبب المطر حدثت تأخيرات.',
      ),
      s(
        'other',
        'فاعل أو وسيلة في المبني للمجهول',
        'Urheber oder Mittel im Passiv',
        'Das Haus wurde durch einen Sturm beschädigt.',
        'تضرر البيت بفعل عاصفة.',
        {
          label: 'فاعل شخصي',
          de: 'Das Haus wurde von den Nachbarn renoviert.',
          ar: 'جدّد الجيران البيت.',
        },
      ),
    ],
    government: [
      g('فعل', 'verursacht werden durch + Akk', 'يُسبَّب بواسطة'),
      g('اسم', 'der Weg durch + Akk', 'الطريق عبر'),
      g('صفة', 'bekannt durch + Akk', 'معروف بـ'),
    ],
    contrasts: [
      c(
        'über',
        'durch تعبر داخل شيء، وüber تعبر فوقه أو من فوقه. durch den Tunnel ≠ über die Brücke.',
      ),
      c(
        'von',
        'في المبني للمجهول: von هي الأصل للشخص الفاعل، وdurch للوسيلة أو السبب أو الوسيط. قد يرد الشخص مع durch حين يُعرَض بوصفه وسيطًا، فلا تجعل القاعدة مطلقة.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe durch die Brücke.',
        'Ich gehe über die Brücke.',
        'الجسر يُعبر فوقه، لا من خلاله. durch تحتاج مجرى أو فتحة يعبر منها الشيء.',
      ),
    ],
    contractions: [k('durchs', 'durch + das')],
  },
  {
    id: 'fuer',
    lemma: 'für',
    group: 'akk',
    level: 'A1',
    gloss: 'لغرض أو مستفيد، أو مدة مقصودة',
    caseNote:
      'für يحكم Akkusativ دائمًا. يحدد المستفيد أو الغرض أو المقابل أو المدة المخططة، وليس مجرد «لـ» في العربية.',
    note: 'für + مدة تعني مدة مخططة، بينما seit + مدة تعني مدة بدأت في الماضي وما زالت.',
    senses: [
      s(
        'final',
        'لأجل شخص أو غرض',
        'Nutzen, Empfänger oder Zweck',
        'Das Geschenk ist für meine Schwester.',
        'الهدية لأختي.',
      ),
      s(
        'temporal',
        'مدة مقصودة أو مقابل زمني',
        'geplante Dauer oder Zeitraum',
        'Ich fahre für zwei Wochen nach Berlin.',
        'أسافر إلى برلين لأسبوعين.',
      ),
      s(
        'other',
        'من وجهة نظر شخص',
        'Sichtweise oder Bewertung',
        'Für mich ist das keine Lösung.',
        'بالنسبة لي هذا ليس حلًا.',
        {
          label: 'رأي رسمي',
          de: 'Meiner Meinung nach ist das keine Lösung.',
          ar: 'في رأيي هذا ليس حلًا.',
        },
      ),
    ],
    government: [
      g('فعل', 'sich interessieren für + Akk', 'يهتم بـ'),
      g('فعل', 'sich entscheiden für + Akk', 'يختار'),
      g('اسم', 'der Grund für + Akk', 'سبب لـ'),
      g('صفة', 'gut für + Akk', 'جيد لـ'),
    ],
    contrasts: [
      c(
        'zu',
        'für للغرض أو المستفيد، وzu للاتجاه إلى شخص أو جهة أو حدث.',
      ),
      c(
        'seit',
        'für + مدة تخطّط مدة قادمة، وseit + مدة تصف مدة مستمرة بدأت في الماضي.',
      ),
      c(
        'um',
        'für يحدد المستفيد أو الغرض، وum تحدد المحيط أو الوقت أو موضوع الاهتمام.',
      ),
    ],
    mistakes: [
      m(
        'Ich interessiere mich auf Musik.',
        'Ich interessiere mich für Musik.',
        'الفعل sich interessieren يفرض für + Akkusativ، لا auf.',
      ),
    ],
    contractions: [k('fürs', 'für + das')],
  },
  {
    id: 'gegen',
    lemma: 'gegen',
    group: 'akk',
    level: 'A2',
    gloss: 'ضد، أو نحو شيء، أو حوالي',
    caseNote:
      'gegen يحكم Akkusativ دائمًا. يدل على المعارضة أو الاصطدام أو الاتجاه نحو شيء، وقد يقارب وقتًا أو يعبّر عن علاج.',
    senses: [
      s(
        'other',
        'معارضة أو موقف مضاد',
        'Opposition oder Gegenposition',
        'Die Mehrheit stimmte gegen den Vorschlag.',
        'صوّتت الأغلبية ضد الاقتراح.',
        {
          label: 'الموقف المؤيد',
          de: 'Die Minderheit stimmte für den Vorschlag.',
          ar: 'صوّتت الأقلية لصالح الاقتراح.',
        },
      ),
      s(
        'local',
        'حركة تصطدم بشيء أو تتجه نحوه',
        'Bewegung, die auf etwas trifft',
        'Er stößt gegen die Tür.',
        'يصطدم بالباب.',
        {
          label: 'طرق على الباب',
          de: 'Er klopft an die Tür.',
          ar: 'يطرق الباب.',
        },
      ),
      s(
        'temporal',
        'وقت تقريبي',
        'ungefähre Zeit',
        'Gegen acht Uhr kommt der Bus.',
        'حوالي الثامنة يأتي الباص.',
        {
          label: 'وقت لاحق',
          de: 'Gegen Abend wird es kühl.',
          ar: 'نحو المساء يصبح الجو باردًا.',
        },
      ),
      s(
        'other',
        'علاج أو وقاية من شيء',
        'Mittel gegen etwas',
        'Diese Tabletten helfen gegen Kopfschmerzen.',
        'هذه الأقراص تساعد ضد الصداع.',
        {
          label: 'دواء ضد شيء',
          de: 'ein Mittel gegen Kopfschmerzen',
          ar: 'دواء ضد الصداع',
        },
      ),
    ],
    government: [
      g('فعل', 'sich wehren gegen + Akk', 'يدافع عن نفسه ضد'),
      g('فعل', 'protestieren gegen + Akk', 'يحتج على'),
      g('صفة', 'allergisch gegen + Akk', 'لديه حساسية من'),
    ],
    contrasts: [
      c(
        'wider',
        'gegen هي الحرف اليومي للمعارضة، وwider أسلوبية/رسمية وقد تعني «خلافًا لـ».',
      ),
      c(
        'um',
        'gegen + وقت تعني حوالي، وum + وقت تعني الساعة تمامًا: gegen acht ≈ نحو الثامنة، um acht = الثامنة.',
      ),
      c(
        'für',
        'gegen وfür متقابلان في التصويت والموقف.',
      ),
    ],
    mistakes: [
      m(
        'Ich bin gegen dem Plan.',
        'Ich bin gegen den Plan.',
        'gegen يحكم Akkusativ دائمًا، حتى لو كان المعنى «ضد».',
      ),
    ],
  },
  {
    id: 'ohne',
    lemma: 'ohne',
    group: 'akk',
    level: 'A1',
    gloss: 'بلا شيء أو دون شروط',
    caseNote:
      'ohne يحكم Akkusativ دائمًا. ينفي وجود شيء أو مرافق أو وسيلة، ويأتي غالبًا بلا أداة عندما يكون الاسم غير محدد.',
    senses: [
      s(
        'other',
        'غياب شيء أو شخص',
        'Abwesenheit von etwas oder jemandem',
        'Ich trinke Kaffee ohne Zucker.',
        'أشرب القهوة بدون سكر.',
        {
          label: 'وجود الشيء',
          de: 'Ich trinke Kaffee mit Zucker.',
          ar: 'أشرب القهوة بالسكر.',
        },
      ),
      s(
        'modal',
        'دون وسيلة أو مشكلة أو شرط',
        'ohne Mittel, Problem oder Bedingung',
        'Sie hat die Prüfung ohne Probleme bestanden.',
        'اجتازت الامتحان دون مشاكل.',
      ),
    ],
    government: [
      g('فعل', 'ohne etwas auskommen', 'يستغني عن شيء'),
      g('اسم', 'ein Leben ohne + Akk', 'حياة بلا'),
      g('فعل', 'ohne zu + Infinitiv', 'دون أن يفعل'),
    ],
    contrasts: [
      c(
        'mit',
        'ohne نفي لـmit: بلا شيء مقابل مع شيء.',
      ),
      c(
        'außer',
        'ohne يعني غياب شيء كليًا، وaußer يعني استثناءه من مجموعة.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe ohne meinem Bruder.',
        'Ich gehe ohne meinen Bruder.',
        'ohne يفرض Akkusativ: meinen Bruder، لا meinem.',
      ),
    ],
  },
  {
    id: 'um',
    lemma: 'um',
    group: 'akk',
    level: 'A1',
    gloss: 'حول، أو في الساعة، أو بشأن',
    caseNote:
      'um يحكم Akkusativ دائمًا. يدل على المحيط أو الساعة أو موضوع الاهتمام، وله تركيب غرضي منفصل هو um ... zu + Infinitiv.',
    note: 'um + الساعة يحدد الوقت بدقة، بينما gegen + الساعة تقريب. وum ... zu ليست حرف جر بل ربط غرضي.',
    senses: [
      s(
        'local',
        'حول شيء أو في محيطه',
        'Kreis oder Umgebung um etwas',
        'Die Kinder sitzen um den Tisch.',
        'الأطفال يجلسون حول الطاولة.',
        {
          label: 'عند الطاولة',
          de: 'Die Kinder sitzen am Tisch.',
          ar: 'الأطفال يجلسون عند الطاولة.',
        },
      ),
      s(
        'temporal',
        'الساعة المحددة',
        'genaue Uhrzeit',
        'Der Kurs beginnt um neun Uhr.',
        'تبدأ الدورة الساعة التاسعة.',
        {
          label: 'يوم محدد',
          de: 'Der Kurs beginnt am Montag.',
          ar: 'تبدأ الدورة يوم الاثنين.',
        },
      ),
      s(
        'other',
        'موضوع الاهتمام أو الغرض',
        'Thema, Ziel oder Zweck',
        'Es geht um deine Zukunft.',
        'الأمر يتعلق بمستقبلك.',
      ),
    ],
    government: [
      g('فعل', 'sich kümmern um + Akk', 'يهتم بـ'),
      g('فعل', 'bitten um + Akk', 'يطلب'),
      g('اسم', 'die Sorge um + Akk', 'القلق على'),
      g('فعل', 'es geht um + Akk', 'الأمر يتعلق بـ'),
    ],
    contrasts: [
      c(
        'für',
        'um يحدد المحيط أو الموضوع أو الساعة، وfür المستفيد أو الغرض.',
      ),
      c(
        'gegen',
        'um ثمانية = الثامنة تمامًا، وgegen acht = نحو الثامنة.',
      ),
      c(
        'an',
        'um للوقت المحدد بالساعة، وan لليوم والتاريخ.',
      ),
    ],
    mistakes: [
      m(
        'Ich kümmere mich für meine Eltern.',
        'Ich kümmere mich um meine Eltern.',
        'sich kümmern يفرض um + Akkusativ، وليس für.',
      ),
    ],
    contractions: [k('ums', 'um + das')],
  },
  {
    id: 'bis',
    lemma: 'bis',
    group: 'akk',
    level: 'A2',
    gloss: 'حتى نقطة أو حدّ',
    caseNote:
      'bis يحكم Akkusativ غالبًا، ويأتي كثيرًا مع اسم بلا أداة (bis Montag). مع zu يليه Dativ (bis zum Bahnhof)، ومع auf يليه Akkusativ (bis auf den letzten Platz). وفي التركيب bis auf يعني «باستثناء».',
    note: 'bis ليست «إلى» مطلقًا: تحدد نهاية مدى أو زمن، بينما nach وzu تحددان وجهة.',
    senses: [
      s(
        'temporal',
        'إلى نهاية زمنية',
        'Endpunkt eines Zeitraums',
        'Ich arbeite bis 17 Uhr.',
        'أعمل حتى الخامسة.',
        {
          label: 'بداية بدل نهاية',
          de: 'Ab 17 Uhr habe ich frei.',
          ar: 'من الخامسة عندي عطلة.',
        },
      ),
      s(
        'local',
        'إلى نهاية مسافة',
        'räumlicher Endpunkt einer Strecke',
        'Der Zug fährt bis Hamburg.',
        'القطار يسير حتى هامبورغ.',
        {
          label: 'وجهة نهائية',
          de: 'Der Zug fährt nach Hamburg.',
          ar: 'القطار يسير إلى هامبورغ.',
        },
      ),
      s(
        'other',
        'استثناء في تركيب bis auf',
        'Ausnahme in der Wendung bis auf',
        'Bis auf Anna sind alle da.',
        'باستثناء آنا الجميع حاضر.',
      ),
    ],
    government: [
      g('تركيب', 'bis + Akk', 'حتى'),
      g('تركيب', 'bis zu + Dat', 'حتى حدود'),
      g('تركيب', 'bis auf + Akk', 'باستثناء'),
    ],
    contrasts: [
      c(
        'seit',
        'bis تحدّ نهاية، وseit بداية ممتدة حتى الآن.',
      ),
      c(
        'nach',
        'bis تحدد المدى، وnach وجهة الوصول. bis Hamburg ≠ nach Hamburg.',
      ),
      c(
        'zu',
        'bis zu + Dat تعني «حتى حدود»، وzu + Dat تعني «إلى» جهة أو شخص.',
      ),
    ],
    mistakes: [
      m(
        'Ich warte bis den Montag.',
        'Ich warte bis Montag.',
        'bis مع الزمن يأتي غالبًا بلا أداة؛ لا نضع den قبل Montag. وإذا أضفت حرف جر: bis zum Montag.',
      ),
    ],
  },
  {
    id: 'entlang',
    lemma: 'entlang',
    group: 'akk',
    level: 'B1',
    gloss: 'على طول خط أو طريق',
    caseNote:
      'entlang يأخذ Akkusativ عندما يأتي بعد الاسم (den Fluss entlang)، ويأخذ Genitiv في الأسلوب الرسمي عندما يتقدم عليه (entlang des Weges).',
    note: 'الاستعمال الشائع في الكلام: الاسم + entlang. الاستعمال الرسمي: entlang + Genitiv. لا تخلط بينهما في الجملة نفسها.',
    senses: [
      s(
        'local',
        'الحركة موازية لخط أو طريق',
        'Bewegung parallel zu einer Linie',
        'Wir gehen den Fluss entlang.',
        'نمشي على طول النهر.',
        {
          label: 'المرور عبر',
          de: 'Wir gehen durch den Park.',
          ar: 'نمشي عبر الحديقة.',
        },
      ),
      s(
        'local',
        'امتداد ساكن على طول شيء',
        'ruhige Ausdehnung parallel zu etwas',
        'Entlang des Weges stehen Bäume.',
        'على طول الطريق أشجار.',
      ),
    ],
    government: [
      g('تركيب', 'den Weg entlang', 'على طول الطريق'),
      g('تركيب', 'entlang des Weges', 'على طول الطريق، رسمي'),
      g('تركيب', 'entlang der Grenze', 'على طول الحدود'),
    ],
    contrasts: [
      c(
        'längs',
        'längs مرادف رسمي أقرب إلى الكتابة، وentlang أكثر شيوعًا في الكلام.',
      ),
      c(
        'durch',
        'entlang موازاة الخط، وdurch عبور من الداخل إلى الجهة الأخرى.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe entlang den Fluss.',
        'Ich gehe den Fluss entlang.',
        'في الاستعمال القياسي يأتي entlang بعد الاسم المنصوب: den Fluss entlang.',
      ),
    ],
  },
  {
    id: 'wider',
    lemma: 'wider',
    group: 'akk',
    level: 'B2',
    gloss: 'ضدّ أو خلافًا لـ، بأسلوب رسمي',
    caseNote:
      'wider يحكم Akkusativ: wider den Willen. حرف رسمي/أدبي، ويظهر في تراكيب ثابتة مثل wider Erwarten وwider Willen. لا تخلطه بـwieder (مرة أخرى).',
    note: 'wider ≠ wieder: الأول حرف جر بمعنى «ضد»، والثاني ظرف بمعنى «مرة أخرى». فرق الحرف يغيّر المعنى كليًا.',
    senses: [
      s(
        'other',
        'معارضة أو خلافًا لـ',
        'Gegenposition oder Widerspruch',
        'Wider den Willen seiner Eltern zog er weg.',
        'خلافًا لرغبة والديه انتقل.',
        {
          label: 'ضد في الكلام اليومي',
          de: 'Gegen den Willen seiner Eltern zog er weg.',
          ar: 'ضد رغبة والديه انتقل.',
        },
      ),
      s(
        'other',
        'عكس التوقعات',
        'entgegen einer Erwartung',
        'Wider Erwarten verlief die Prüfung gut.',
        'خلافًا للتوقعات سار الامتحان جيدًا.',
        {
          label: 'كما كان متوقعًا',
          de: 'Wie erwartet verlief die Prüfung gut.',
          ar: 'كما كان متوقعًا سار الامتحان جيدًا.',
        },
      ),
    ],
    government: [
      g('تركيب', 'wider + Akk', 'ضدّ، رسمي'),
      g('تركيب', 'wider den Willen', 'خلافًا للإرادة'),
      g('تركيب', 'wider Erwarten', 'خلافًا للتوقعات'),
    ],
    contrasts: [
      c(
        'gegen',
        'gegen هي الحرف اليومي للمعارضة، وwider أسلوبية/رسمية وقد تعني «خلافًا لـ».',
      ),
      c(
        'wieder',
        'wider حرف جر بمعنى ضد، وwieder ظرف بمعنى مرة أخرى. لا تخلط الكتابة.',
      ),
      c(
        'trotz',
        'trotz + Genitiv تعني «رغم»، وwider + Akkusativ تعني «ضد/خلافًا لـ».',
      ),
    ],
    mistakes: [
      m(
        'Wider dem Willen seiner Eltern zog er weg.',
        'Wider den Willen seiner Eltern zog er weg.',
        'wider يفرض Akkusativ: den Willen.',
      ),
      m(
        'Wieder den Willen seiner Eltern zog er weg.',
        'Wider den Willen seiner Eltern zog er weg.',
        'wieder تعني «مرة أخرى»، أما «ضد/خلافًا» فتكتب wider.',
      ),
    ],
  },
]
