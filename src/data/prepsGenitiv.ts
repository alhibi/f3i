import type { Preposition } from '../lib/prepTypes'
import { c, g, m, s } from './prepHelpers'

/** Prepositions that govern the genitive, mostly formal or written. */
export const GENITIV_PREPOSITIONS: Preposition[] = [
  {
    id: 'waehrend',
    lemma: 'während',
    group: 'gen',
    level: 'A2',
    gloss: 'خلال فترة متزامنة',
    caseNote:
      'während يحكم Genitiv في الأسلوب القياسي: während des Unterrichts. في الكلام قد يأتي مع Dativ، لكن الكتابة الرسمية تفضّل Genitiv.',
    note: 'während حرف جر + اسم، لكنه يعمل أيضًا أداة ربط بمعنى «في حين أن»: während ich koche. الاستعمالان مختلفان.',
    senses: [
      s(
        'temporal',
        'خلال فترة يحدث فيها شيء آخر',
        'Zeitraum, in dem etwas gleichzeitig geschieht',
        'Während des Unterrichts darf man nicht telefonieren.',
        'خلال الدرس لا يجوز استخدام الهاتف.',
        {
          label: 'بعد انتهاء الفترة',
          de: 'Nach dem Unterricht gehen wir Kaffee trinken.',
          ar: 'بعد الدرس نذهب لشرب القهوة.',
        },
      ),
      s(
        'concessive',
        'أداة ربط بمعنى «بينما» تُقابل حالتين',
        'als Konjunktion: Gleichzeitigkeit mit Gegensatz',
        'Während ich koche, deckt er den Tisch.',
        'بينما أطبخ، يجهّز هو الطاولة.',
        {
          label: 'حرف جر + اسم',
          de: 'Während des Kochens deckte er den Tisch.',
          ar: 'خلال الطبخ جهّز الطاولة.',
        },
      ),
    ],
    government: [
      g('تركيب', 'während + Gen', 'خلال'),
      g('تركيب', 'während + Dat', 'خلال، في الكلام'),
    ],
    contrasts: [
      c(
        'seit',
        'während لفترة متزامنة، وseit لنقطة بداية ممتدة حتى الآن.',
      ),
      c(
        'bei',
        'während يؤكد امتداد الفترة، وbei يربط الحدث بظرفه أو بحدث متزامن.',
      ),
    ],
    mistakes: [
      m(
        'Während dem Unterricht darf man nicht telefonieren.',
        'Während des Unterrichts darf man nicht telefonieren.',
        'الأسلوب القياسي يفرض Genitiv: des Unterrichts. الداتيف مقبول في الكلام لكنه ليس الصيغة الرسمية.',
      ),
    ],
  },
  {
    id: 'wegen',
    lemma: 'wegen',
    group: 'gen',
    level: 'A2',
    gloss: 'بسبب شيء أو شخص',
    caseNote:
      'wegen يحكم Genitiv في الأسلوب القياسي: wegen des Regens. في الكلام الشائع يأتي مع Dativ: wegen dem Regen، وهذا مقبول اجتماعيًا لكنه أقل رسمية.',
    note: 'wegen يذكر السبب، وtrotz يذكر ما حدث رغم السبب. لا تخلط بين «بسبب» و«رغم».',
    senses: [
      s(
        'causal',
        'سبب يؤدي إلى نتيجة',
        'Ursache oder Grund',
        'Wegen des Sturms fällt der Zug aus.',
        'بسبب العاصفة يُلغى القطار.',
        {
          label: 'رغم السبب نفسه',
          de: 'Trotz des Sturms fährt der Zug.',
          ar: 'رغم العاصفة يسير القطار.',
        },
      ),
      s(
        'other',
        'في السياق القانوني: بسبب تهمة أو مخالفة',
        'im rechtlichen Kontext: wegen einer Straftat',
        'Er wurde wegen Betrugs angeklagt.',
        'اتُّهم بالاحتيال.',
        {
          label: 'سبب عادي',
          de: 'Wegen des Verdachts ermittelt die Polizei.',
          ar: 'بسبب الاشتباه تحقق الشرطة.',
        },
      ),
    ],
    government: [
      g('تركيب', 'wegen + Gen', 'بسبب'),
      g('تركيب', 'wegen + Dat', 'بسبب، في الكلام'),
    ],
    contrasts: [
      c(
        'trotz',
        'wegen = بسبب، وtrotz = رغم. النتيجة المتوقعة تنقلب بينهما.',
      ),
      c(
        'aufgrund',
        'wegen محايد وشائع، وaufgrund رسمي/كتابي أكثر.',
      ),
      c(
        'aus',
        'wegen سبب خارجي، وaus دافع داخلي أو شعور.',
      ),
    ],
    mistakes: [
      m(
        'Wegen der Regen fällt der Zug aus.',
        'Wegen des Regens fällt der Zug aus.',
        'der Regen مذكر، ومضاف إليه المفرد des Regens. der Regen هنا خطأ في الحالة.',
      ),
    ],
  },
  {
    id: 'trotz',
    lemma: 'trotz',
    group: 'gen',
    level: 'A2',
    gloss: 'رغم شيء أو تحدٍّ',
    caseNote:
      'trotz يحكم Genitiv في الأسلوب القياسي: trotz des Regens. في الكلام قد يأتي مع Dativ: trotz dem Regen. معناه تنازلي: النتيجة تحدث خلافًا للمتوقع.',
    senses: [
      s(
        'concessive',
        'رغم وجود ما كان يمنع النتيجة',
        'Gegensatz zu einer erwarteten Folge',
        'Trotz des Regens gingen wir spazieren.',
        'رغم المطر خرجنا للتنزه.',
        {
          label: 'السبب بدل التنازل',
          de: 'Wegen des Regens blieben wir zu Hause.',
          ar: 'بسبب المطر بقينا في البيت.',
        },
      ),
      s(
        'concessive',
        'في التركيب الثابت trotz allem: رغم كل شيء',
        'feste Wendung: trotz allem = dennoch',
        'Trotz allem hat die Reise gut geklappt.',
        'رغم كل شيء، سارت الرحلة على نحو جيد.',
        {
          label: 'اسم صريح بعد trotz',
          de: 'Trotz der Verspätung erreichten wir den Zug.',
          ar: 'رغم التأخير لحقنا بالقطار.',
        },
      ),
    ],
    government: [
      g('تركيب', 'trotz + Gen', 'رغم'),
      g('تركيب', 'trotz + Dat', 'رغم، في الكلام'),
      g('تركيب', 'trotz allem', 'رغم كل شيء'),
    ],
    contrasts: [
      c(
        'wegen',
        'trotz = رغم، وwegen = بسبب. لا تصلح إحداهما مكان الأخرى.',
      ),
      c(
        'obwohl',
        'trotz + اسم، وobwohl + جملة كاملة: trotz des Regens / obwohl es regnete.',
      ),
    ],
    mistakes: [
      m(
        'Trotz dem Regen gingen wir spazieren.',
        'Trotz des Regens gingen wir spazieren.',
        'الصيغة القياسية Genitiv: des Regens. الداتيف شائع في الكلام لكنه أقل رسمية.',
      ),
    ],
  },
  {
    id: 'statt',
    lemma: 'statt',
    group: 'gen',
    level: 'A2',
    gloss: 'بدلًا من شيء أو بدلًا من أن',
    caseNote:
      'statt يحكم Genitiv: statt des Autos. في الكلام قد يأتي مع Dativ. وفي تركيب statt ... zu + Infinitiv يعني «بدلًا من أن يفعل».',
    note: 'statt وanstatt متقاربان، وanstelle von بديل رسمي. الفرق الأكبر بين statt + اسم وstatt ... zu + مصدر.',
    senses: [
      s(
        'other',
        'بديل يحلّ محل شيء',
        'Ersatz für etwas',
        'Statt eines Autos kauften sie Fahrräder.',
        'بدلًا من سيارة اشتروا دراجات.',
        {
          label: 'استثناء لا بديل',
          de: 'Außer einem Auto besitzen sie nichts.',
          ar: 'لا يملكون شيئًا باستثناء سيارة.',
        },
      ),
      s(
        'other',
        'بدلًا من القيام بفعل',
        'anstelle einer Handlung',
        'Statt zu schlafen, lernte er.',
        'بدلًا من النوم، درس.',
      ),
    ],
    government: [
      g('تركيب', 'statt + Gen', 'بدلًا من'),
      g('تركيب', 'statt + Dat', 'بدلًا من، في الكلام'),
      g('تركيب', 'statt ... zu + Infinitiv', 'بدلًا من أن'),
    ],
    contrasts: [
      c(
        'außer',
        'statt يستبدل شيئًا بشيء، وaußer يستثني من مجموعة.',
      ),
      c(
        'anstelle von',
        'anstelle von بديل رسمي أكثر، ويأتي غالبًا مع Dativ بعد von.',
      ),
    ],
    mistakes: [
      m(
        'Statt dem Auto kauften sie Fahrräder.',
        'Statt des Autos kauften sie Fahrräder.',
        'statt يفرض Genitiv في الأسلوب القياسي: des Autos.',
      ),
    ],
  },
  {
    id: 'innerhalb',
    lemma: 'innerhalb',
    group: 'gen',
    level: 'B1',
    gloss: 'داخل حدّ، أو خلال مدة',
    caseNote:
      'innerhalb يحكم Genitiv: innerhalb der Stadt. يدل على داخل حدود مكانية أو على مدة لا تُتجاوز. في الكلام يكثر innerhalb von + Dativ.',
    senses: [
      s(
        'temporal',
        'خلال مدة محددة لا تُتجاوز',
        'Zeitraum, der nicht überschritten wird',
        'Innerhalb einer Woche bekommen Sie eine Antwort.',
        'خلال أسبوع تصلكم إجابة.',
      ),
      s(
        'local',
        'داخل حدود مكانية',
        'Bereich innerhalb einer Grenze',
        'Innerhalb der Stadt gilt Tempo 30.',
        'داخل المدينة الحد الأقصى 30.',
        {
          label: 'خارج الحدود',
          de: 'Außerhalb der Stadt gilt Tempo 100.',
          ar: 'خارج المدينة الحد 100.',
        },
      ),
    ],
    government: [
      g('تركيب', 'innerhalb + Gen', 'داخل أو خلال'),
      g('تركيب', 'innerhalb von + Dat', 'خلال، في الكلام'),
    ],
    contrasts: [
      c(
        'außerhalb',
        'innerhalb داخل الحد، وaußerhalb خارجه.',
      ),
      c(
        'in',
        'in يعبّر عن الوجود داخل شيء، وinnerhalb يحدد النطاق المسموح بدقة.',
      ),
    ],
    mistakes: [
      m(
        'Innerhalb dem Gebäude ist es ruhig.',
        'Innerhalb des Gebäudes ist es ruhig.',
        'innerhalb يفرض Genitiv: des Gebäudes.',
      ),
    ],
  },
  {
    id: 'ausserhalb',
    lemma: 'außerhalb',
    group: 'gen',
    level: 'B1',
    gloss: 'خارج حدّ مكاني أو زمني',
    caseNote:
      'außerhalb يحكم Genitiv: außerhalb der Stadt. يدل على خارج حدود مكانية أو زمنية. في الكلام يكثر außerhalb von + Dativ.',
    note: 'außerhalb = خارج نطاق؛ außer = باستثناء. لا تخلط بينهما.',
    senses: [
      s(
        'local',
        'خارج حدود مكانية',
        'jenseits einer räumlichen Grenze',
        'Außerhalb der Stadt ist es ruhiger.',
        'خارج المدينة أهدأ.',
      ),
      s(
        'temporal',
        'خارج فترة زمنية محددة',
        'jenseits eines zeitlichen Rahmens',
        'Außerhalb der Öffnungszeiten ist niemand da.',
        'خارج ساعات العمل لا أحد موجود.',
      ),
    ],
    government: [
      g('تركيب', 'außerhalb + Gen', 'خارج'),
      g('تركيب', 'außerhalb von + Dat', 'خارج، في الكلام'),
    ],
    contrasts: [
      c(
        'aus',
        'aus تعني الخروج من داخل، وaußerhalb تعني الوجود خارج الحد.',
      ),
      c(
        'außer',
        'außerhalb مكان أو نطاق، وaußer استثناء.',
      ),
    ],
    mistakes: [
      m(
        'Außerhalb dem Haus ist es kalt.',
        'Außerhalb des Hauses ist es kalt.',
        'außerhalb يفرض Genitiv: des Hauses.',
      ),
    ],
  },
  {
    id: 'aufgrund',
    lemma: 'aufgrund',
    group: 'gen',
    level: 'B1',
    gloss: 'بسبب، أو استنادًا إلى',
    caseNote:
      'aufgrund يحكم Genitiv: aufgrund des Wetters. حرف رسمي/كتابي يذكر السبب أو الأساس، ويأتي في الكلام مع aufgrund von + Dativ.',
    senses: [
      s(
        'causal',
        'سبب رسمي أو أساس لقرار',
        'Ursache oder Grund, besonders schriftlich',
        'Aufgrund der Ergebnisse wurde der Plan geändert.',
        'بسبب النتائج غُيّرت الخطة.',
        {
          label: 'سبب محايد',
          de: 'Wegen der Ergebnisse wurde der Plan geändert.',
          ar: 'بسبب النتائج غُيّرت الخطة.',
        },
      ),
      s(
        'modal',
        'استنادًا إلى أساس أو مستند، لا سبب مباشر فقط',
        'auf der Grundlage von etwas',
        'Aufgrund des Gutachtens entschied das Gericht.',
        'استنادًا إلى تقرير الخبراء قررت المحكمة.',
        {
          label: 'سبب مباشر',
          de: 'Aufgrund des Regens wurde das Spiel abgesagt.',
          ar: 'بسبب المطر أُلغيت المباراة.',
        },
      ),
    ],
    government: [
      g('تركيب', 'aufgrund + Gen', 'بسبب أو استنادًا إلى'),
      g('تركيب', 'aufgrund von + Dat', 'بسبب، في الكلام'),
    ],
    contrasts: [
      c(
        'wegen',
        'aufgrund أكثر رسمية وكتابية، وwegen أكثر حيادًا وشيوعًا.',
      ),
      c(
        'angesichts',
        'aufgrund يذكر السبب المباشر، وangesichts يذكر الموقف الذي يواجهه المتكلم.',
      ),
    ],
    mistakes: [
      m(
        'Aufgrund dem Wetter fiel das Fest aus.',
        'Aufgrund des Wetters fiel das Fest aus.',
        'aufgrund يفرض Genitiv: des Wetters.',
      ),
    ],
  },
  {
    id: 'angesichts',
    lemma: 'angesichts',
    group: 'gen',
    level: 'B2',
    gloss: 'في ضوء موقف أو واقع',
    caseNote:
      'angesichts يحكم Genitiv: angesichts der Lage. يعني «في ضوء» أو «إزاء» موقف يفرض ردًا، وهو رسمي.',
    senses: [
      s(
        'causal',
        'في ضوء موقف يستدعي قرارًا',
        'im Hinblick auf eine Situation, die eine Reaktion verlangt',
        'Angesichts der Lage bleiben die Grenzen zu.',
        'في ضوء الوضع تبقى الحدود مغلقة.',
        {
          label: 'سبب مباشر',
          de: 'Wegen der Lage bleiben die Grenzen zu.',
          ar: 'بسبب الوضع تبقى الحدود مغلقة.',
        },
      ),
      s(
        'local',
        'المعنى الحرفي: على مرأى من شيء أو في مواجهته',
        'wörtlich: in Sichtweite von etwas',
        'Angesichts der Küste verlangsamte das Schiff.',
        'على مرأى من الساحل، أبطأت السفينة.',
        {
          label: 'في ضوء موقف',
          de: 'Angesichts der Krise tagte der Bundestag.',
          ar: 'في ضوء الأزمة اجتمع البرلمان.',
        },
      ),
    ],
    government: [
      g('تركيب', 'angesichts + Gen', 'في ضوء'),
      g('تركيب', 'angesichts der Tatsache, dass', 'في ضوء حقيقة أن'),
    ],
    contrasts: [
      c(
        'wegen',
        'angesichts يصف الموقف الذي يواجهه المتكلم، وwegen يذكر السبب المباشر.',
      ),
      c(
        'trotz',
        'angesichts = في ضوء، وtrotz = رغم. الأولى تمهّد للنتيجة، والثانية تعاكسها.',
      ),
    ],
    mistakes: [
      m(
        'Angesichts dem Problem reagierte niemand.',
        'Angesichts des Problems reagierte niemand.',
        'angesichts يفرض Genitiv: des Problems.',
      ),
    ],
  },
  {
    id: 'hinsichtlich',
    lemma: 'hinsichtlich',
    group: 'gen',
    level: 'B2',
    gloss: 'بخصوص جانب أو مسألة',
    caseNote:
      'hinsichtlich يحكم Genitiv: hinsichtlich der Kosten. يعني «بخصوص» أو «فيما يتعلق بـ»، ويستخدم في الأسلوب الرسمي والكتابي.',
    senses: [
      s(
        'other',
        'بخصوص جانب معيّن من موضوع',
        'Bezug auf einen bestimmten Aspekt',
        'Hinsichtlich der Kosten gibt es noch Fragen.',
        'بخصوص التكاليف لا تزال هناك أسئلة.',
        {
          label: 'سبب مباشر',
          de: 'Wegen der Kosten gibt es noch Fragen.',
          ar: 'بسبب التكاليف لا تزال هناك أسئلة.',
        },
      ),
      s(
        'other',
        'في المراسلات الرسمية: بالإشارة إلى خطاب أو طلب',
        'in der Amtssprache: mit Bezug auf ein Schreiben',
        'Hinsichtlich Ihrer Anfrage teilen wir Ihnen Folgendes mit.',
        'بخصوص استفساركم نخبركم بما يلي.',
        {
          label: 'جانب من موضوع',
          de: 'Hinsichtlich der Qualität gibt es keine Beschwerden.',
          ar: 'فيما يتعلق بالجودة لا توجد شكاوى.',
        },
      ),
    ],
    government: [
      g('تركيب', 'hinsichtlich + Gen', 'بخصوص'),
      g('تركيب', 'hinsichtlich der Frage', 'بخصوص المسألة'),
    ],
    contrasts: [
      c(
        'bezüglich',
        'hinsichtlich وbezüglich متقاربان جدًا؛ كلاهما رسمي ومع Genitiv.',
      ),
      c(
        'wegen',
        'hinsichtlich يحدد الجانب، وwegen يذكر السبب.',
      ),
    ],
    mistakes: [
      m(
        'Hinsichtlich dem Plan gibt es Fragen.',
        'Hinsichtlich des Plans gibt es Fragen.',
        'hinsichtlich يفرض Genitiv: des Plans.',
      ),
    ],
  },
  {
    id: 'mangels',
    lemma: 'mangels',
    group: 'gen',
    level: 'B2',
    gloss: 'لعدم وجود شيء',
    caseNote:
      'mangels يحكم Genitiv: mangels konkreter Beweise. يعني «لعدم وجود» أو «نظرًا لنقص»، ويستخدم في الأسلوب الرسمي. غالبًا يأتي بلا أداة.',
    note: 'mangels يذكر غياب ما يلزم، وwegen يذكر سببًا موجودًا. لا تخلط بين «لعدم» و«بسبب».',
    senses: [
      s(
        'causal',
        'لعدم وجود ما يلزم',
        'wegen Fehlens von etwas',
        'Mangels konkreter Beweise wurde das Verfahren eingestellt.',
        'لعدم وجود أدلة ملموسة أُوقف الإجراء.',
        {
          label: 'سبب موجود',
          de: 'Wegen der Beweise wurde das Verfahren fortgesetzt.',
          ar: 'بسبب الأدلة استُمر الإجراء.',
        },
      ),
      s(
        'other',
        'في التركيب القانوني mangels Masse: لعدم كفاية الأموال',
        'feste Wendung im Insolvenzrecht: mangels Masse',
        'Das Insolvenzverfahren wurde mangels Masse eingestellt.',
        'أُوقف إجراء الإفلاس لعدم وجود أموال كافية.',
        {
          label: 'نقص أدلة',
          de: 'Mangels Beweisen wurde der Fall geschlossen.',
          ar: 'لعدم وجود أدلة أُغلق الملف.',
        },
      ),
    ],
    government: [
      g('تركيب', 'mangels + Gen', 'لعدم وجود'),
      g('تركيب', 'mangels Alternativen', 'لعدم وجود بدائل'),
    ],
    contrasts: [
      c(
        'wegen',
        'mangels يذكر نقص شيء، وwegen يذكر سببًا أو شيئًا موجودًا.',
      ),
      c(
        'ohne',
        'ohne يصف غياب شيء في الجملة، وmangels يعلن النقص سببًا رسميًا.',
      ),
    ],
    mistakes: [
      m(
        'Mangels dem nötigen Geld wurde das Projekt gestoppt.',
        'Mangels des nötigen Geldes wurde das Projekt gestoppt.',
        'mangels يفرض Genitiv: des Geldes.',
      ),
    ],
  },
  {
    id: 'anstatt',
    lemma: 'anstatt',
    group: 'gen',
    level: 'B1',
    gloss: 'بدلًا من شيء أو فعل',
    caseNote:
      'anstatt يحكم Genitiv في الأسلوب القياسي: anstatt des Autos. في الكلام قد يأتي مع Dativ: anstatt dem Auto. وله تركيب anstatt ... zu + Infinitiv.',
    note: 'anstatt وstatt متقاربان في المعنى، لكن anstatt أكثر رسمية. ويمكن أن يكون أداة ربط: anstatt dass er lernt, spielt er. لا تخلط بين البدل والاستثناء (außer).',
    senses: [
      s(
        'other',
        'بديل عن شيء',
        'Ersatz für etwas',
        'Anstatt eines Autos kauften sie Fahrräder.',
        'بدلًا من سيارة اشتروا دراجات.',
        {
          label: 'المرادف الأقل رسمية',
          de: 'Statt eines Autos nahmen sie den Zug.',
          ar: 'بدلًا من سيارة أخذوا القطار.',
        },
      ),
      s(
        'other',
        'بدلًا من فعل',
        'anstelle einer Handlung',
        'Anstatt zu schlafen, lernte er.',
        'بدلًا من أن ينام، درس.',
      ),
    ],
    government: [
      g('تركيب', 'anstatt + Gen', 'بدلًا من'),
      g('تركيب', 'anstatt + Dat', 'بدلًا من، في الكلام'),
      g('تركيب', 'anstatt ... zu + Infinitiv', 'بدلًا من أن'),
    ],
    contrasts: [
      c(
        'statt',
        'statt وanstatt متقاربان في المعنى، وanstatt أكثر رسمية.',
      ),
      c(
        'außer',
        'anstatt تستبدل شيئًا بشيء، وaußer تستثني من مجموعة.',
      ),
      c(
        'anstelle von',
        'anstelle von بديل رسمي، ويأتي مع Dativ بعد von.',
      ),
    ],
    mistakes: [
      m(
        'Anstatt das Auto kauften sie Fahrräder.',
        'Anstatt des Autos kauften sie Fahrräder.',
        'anstatt يفرض Genitiv في الأسلوب القياسي: des Autos. الداتيف (dem Auto) شائع في الكلام.',
      ),
    ],
  },
]
