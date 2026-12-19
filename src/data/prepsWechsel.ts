import type { Preposition } from '../lib/prepTypes'
import { c, e, g, k, m, s } from './prepHelpers'

/** The nine two-way prepositions. The question decides the case. */
export const WECHSEL_PREPOSITIONS: Preposition[] = [
  {
    id: 'in',
    lemma: 'in',
    group: 'wechsel',
    level: 'A1',
    gloss: 'داخل حيّز، أو حركة إلى داخله',
    caseNote:
      'in يحكم Dativ إذا كان السؤال Wo؟ (وجود داخل حيّز)، وAkkusativ إذا كان Wohin؟ (حركة إلى الداخل). الاختصاران im وins يحملان الحالة معهما.',
    note: 'im ليس مرادفًا لـam: im للشهر أو داخل مكان مغلق، وam لليوم أو التاريخ أو الملاصقة.',
    wechsel: {
      wo: e('Ich bin im Kino.', 'أنا داخل السينما.'),
      wohin: e('Ich gehe ins Kino.', 'أذهب إلى السينما.'),
    },
    senses: [
      s(
        'local',
        'وجود داخل حيّز أو مجال',
        'Lage innerhalb eines Raums oder Bereichs',
        'Wir treffen uns in der Bibliothek.',
        'نتقابل داخل المكتبة.',
        {
          label: 'اتجاه إلى الداخل',
          de: 'Wir gehen in die Bibliothek.',
          ar: 'نذهب إلى المكتبة.',
        },
      ),
      s(
        'temporal',
        'بعد مدة، أو خلال فترة',
        'Zeitpunkt nach einer Zeitspanne oder innerhalb eines Zeitraums',
        'In zwanzig Minuten beginnt der Film.',
        'يبدأ الفيلم بعد عشرين دقيقة.',
      ),
      s(
        'other',
        'في حالة أو وضع معيّن',
        'Zustand oder Rahmen',
        'Sie ist in Gefahr.',
        'هي في خطر.',
      ),
    ],
    government: [
      g('فعل', 'sich verlieben in + Akk', 'يقع في حبّ شخص'),
      g('فعل', 'sich irren in + Dat', 'يخطئ في'),
      g('اسم', 'der Einblick in + Akk', 'نظرة داخلية أو فهم لـ'),
    ],
    contrasts: [
      c(
        'an',
        'in للداخل أو المجال، وan للملاصقة السطحية أو الحد. قد تصح الجملة بالاثنين، لكن العلاقة تختلف.',
      ),
      c(
        'zu',
        'in للدخول إلى مكان مغلق، وzu للذهاب إلى شخص أو جهة أو حدث. in die Schule ليست بالضرورة zur Schule.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe in der Schule, um am Unterricht teilzunehmen.',
        'Ich gehe in die Schule, um am Unterricht teilzunehmen.',
        'إذا كان المقصود الذهاب إلى المدرسة فالوجهة تأخذ Akkusativ. أما in der Schule فتعني داخل المدرسة ويمكن أن تصح مع حركة داخلها.',
      ),
    ],
    contractions: [k('im', 'in + dem'), k('ins', 'in + das')],
  },
  {
    id: 'an',
    lemma: 'an',
    group: 'wechsel',
    level: 'A1',
    gloss: 'ملاصقة سطح أو حد، أو حركة إليه',
    caseNote:
      'an يحكم Dativ للموقع الملاصق (جدار، حافة، شاشة)، وAkkusativ للحركة إلى ذلك الموضع. am = an + dem، وans = an + das.',
    note: 'an لا تعني «على» دائمًا: قد تكون عند حدّ، أو على سطح رأسي، أو في تاريخ.',
    wechsel: {
      wo: e('Das Bild hängt an der Wand.', 'الصورة معلقة على الحائط.'),
      wohin: e('Ich hänge das Bild an die Wand.', 'أعلّق الصورة على الحائط.'),
    },
    senses: [
      s(
        'local',
        'ملاصقة سطح أو حد',
        'Kontakt mit einer Fläche oder Grenze',
        'Das Bild hängt an der Wand.',
        'الصورة معلقة على الحائط.',
        {
          label: 'حركة إلى الموضع',
          de: 'Ich hänge das Bild an die Wand.',
          ar: 'أعلّق الصورة على الحائط.',
        },
      ),
      s(
        'temporal',
        'يوم أو تاريخ أو جزء من اليوم',
        'Tag, Datum oder Tageszeit',
        'Am Montag habe ich frei.',
        'يوم الاثنين عندي عطلة.',
      ),
      s(
        'other',
        'ارتباط ذهني أو عاطفي',
        'gedankliche oder emotionale Verbindung',
        'Ich denke oft an dich.',
        'أفكر فيك كثيرًا.',
        {
          label: 'تأمّل في الموضوع',
          de: 'Ich denke über dich nach.',
          ar: 'أفكر فيك بعمق.',
        },
      ),
    ],
    government: [
      g('فعل', 'denken an + Akk', 'يفكر في'),
      g('فعل', 'teilnehmen an + Dat', 'يشارك في'),
      g('اسم', 'das Interesse an + Dat', 'الاهتمام بـ'),
    ],
    contrasts: [
      c(
        'auf',
        'an للملاصقة الرأسية أو الحد، وauf للسطح الأفقي الذي يحمل الشيء. الصورة على الجدار: an، والكتاب على الطاولة: auf.',
      ),
      c(
        'am / im',
        'am لليوم والتاريخ وبعض أجزاء اليوم، وim للشهر أو داخل حيّز مغلق.',
      ),
    ],
    mistakes: [
      m(
        'Das Bild hängt auf der Wand.',
        'Das Bild hängt an der Wand.',
        'an للجدار والملاصقة الرأسية؛ auf للسطح الأفقي الذي يستقرّ عليه الشيء.',
      ),
    ],
    contractions: [k('am', 'an + dem'), k('ans', 'an + das')],
  },
  {
    id: 'auf',
    lemma: 'auf',
    group: 'wechsel',
    level: 'A1',
    gloss: 'على سطح، أو تطلّع وانتظار',
    caseNote:
      'auf يحكم Dativ للموقع على سطح يحمل الشيء، وAkkusativ للحركة إلى السطح. aufs = auf + das.',
    note: 'auf ليست «على» فقط: مع sich freuen تعني التطلع إلى شيء قادم، ومع warten تعني انتظار.',
    wechsel: {
      wo: e('Der Schlüssel liegt auf dem Tisch.', 'المفتاح على الطاولة.'),
      wohin: e(
        'Ich lege den Schlüssel auf den Tisch.',
        'أضع المفتاح على الطاولة.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع على سطح يحمل الشيء',
        'Lage auf einer tragenden Oberfläche',
        'Der Schlüssel liegt auf dem Tisch.',
        'المفتاح على الطاولة.',
        {
          label: 'حركة إلى السطح',
          de: 'Ich lege den Schlüssel auf den Tisch.',
          ar: 'أضع المفتاح على الطاولة.',
        },
      ),
      s(
        'other',
        'تطلّع إلى شيء قادم',
        'Erwartung an ein kommendes Ereignis',
        'Ich freue mich auf das Wochenende.',
        'أتطلع إلى نهاية الأسبوع.',
        {
          label: 'فرح بما حصل',
          de: 'Ich freue mich über das Geschenk.',
          ar: 'أفرح بالهدية التي وصلت.',
        },
      ),
      s(
        'modal',
        'طريقة أو لغة أو شرط',
        'Art und Weise, Sprache oder Bedingung',
        'Das Buch ist auf Deutsch.',
        'الكتاب بالألمانية.',
      ),
    ],
    government: [
      g('فعل', 'warten auf + Akk', 'ينتظر'),
      g('فعل', 'sich freuen auf + Akk', 'يتطلع إلى'),
      g('صفة', 'stolz auf + Akk', 'فخور بـ'),
    ],
    contrasts: [
      c(
        'an',
        'auf لسطح أفقي يحمل الشيء، وan لملاصقة رأسية أو حد. الكتاب auf dem Tisch، والصورة an der Wand.',
      ),
      c(
        'über',
        'auf لملامسة السطح، وüber لموقع أعلى دون لمس أو لعبور فوق شيء.',
      ),
    ],
    mistakes: [
      m(
        'Ich freue mich für das Wochenende.',
        'Ich freue mich auf das Wochenende.',
        'auf مع sich freuen تعني التطلع إلى شيء قادم؛ für لا تصلح هنا.',
      ),
    ],
    contractions: [k('aufs', 'auf + das')],
  },
  {
    id: 'ueber',
    lemma: 'über',
    group: 'wechsel',
    level: 'A1',
    gloss: 'فوق أو عابرًا، أو عن موضوع',
    caseNote:
      'über يحكم Dativ للموقع أعلى دون لمس، وAkkusativ للعبور فوق شيء أو الحركة التي تتجاوزه. مع الأفعال قد يبتعد المعنى عن المكان كليًا.',
    note: 'über ليست «فوق» فقط: sprechen über = يتحدث عن، وüber hundert = أكثر من مئة.',
    wechsel: {
      wo: e('Die Lampe hängt über dem Tisch.', 'المصباح معلق فوق الطاولة.'),
      wohin: e('Wir gehen über die Brücke.', 'نعبر فوق الجسر.'),
    },
    senses: [
      s(
        'local',
        'موقع أعلى، أو عبور فوق شيء',
        'Lage oberhalb oder Bewegung über etwas hinweg',
        'Die Lampe hängt über dem Tisch.',
        'المصباح معلق فوق الطاولة.',
        {
          label: 'عبور إلى الجهة الأخرى',
          de: 'Wir gehen über die Brücke.',
          ar: 'نعبر الجسر إلى الجهة الأخرى.',
        },
      ),
      s(
        'other',
        'موضوع حديث أو تفكير',
        'Thema eines Gesprächs oder Nachdenkens',
        'Wir sprechen über den Plan.',
        'نتحدث عن الخطة.',
        {
          label: 'الحديث مع شخص، لا عنه',
          de: 'Wir sprechen mit dem Chef.',
          ar: 'نتحدث مع المدير.',
        },
      ),
      s(
        'other',
        'أكثر من قيمة أو عدد',
        'mehr als ein Wert oder eine Menge',
        'Über hundert Leute kamen.',
        'حضر أكثر من مئة شخص.',
      ),
    ],
    government: [
      g('فعل', 'sprechen über + Akk', 'يتحدث عن'),
      g('فعل', 'sich ärgern über + Akk', 'يغضب من'),
      g('فعل', 'verfügen über + Akk', 'يتصرف في أو يملك'),
    ],
    contrasts: [
      c(
        'auf',
        'über لموقع أعلى دون لمس أو لعبور فوق شيء، وauf لملامسة سطح يحمل الشيء.',
      ),
      c(
        'mehr als',
        'über + عدد تعني أكثر من، لكن mehr als تركيبة مقارنة وليست حرف جر.',
      ),
    ],
    mistakes: [
      m(
        'Ich ärgere mich auf den Lärm.',
        'Ich ärgere mich über den Lärm.',
        'الفعل sich ärgern يفرض über + Akkusativ، ولا يختار المتكلم الحرف بحسب الترجمة.',
      ),
    ],
  },
  {
    id: 'unter',
    lemma: 'unter',
    group: 'wechsel',
    level: 'A1',
    gloss: 'تحت، أو بين مجموعة، أو أقل من',
    caseNote:
      'unter يحكم Dativ للموقع الأدنى، وAkkusativ للحركة إلى موضع أدنى. في تراكيب مثل unter sechs Jahren وunter Druck يبقى Dativ غالبًا.',
    wechsel: {
      wo: e('Die Katze schläft unter dem Bett.', 'القطة نائمة تحت السرير.'),
      wohin: e(
        'Die Katze kriecht unter das Bett.',
        'تزحف القطة إلى تحت السرير.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع أدنى من شيء',
        'Lage unterhalb von etwas',
        'Die Katze schläft unter dem Bett.',
        'القطة نائمة تحت السرير.',
        {
          label: 'حركة إلى الأسفل',
          de: 'Die Katze kriecht unter das Bett.',
          ar: 'تزحف القطة إلى تحت السرير.',
        },
      ),
      s(
        'other',
        'بين مجموعة أو ضمن شرط',
        'Teil einer Gruppe oder einer Bedingung',
        'Unter Freunden kann man offen sprechen.',
        'بين الأصدقاء يمكن التحدث بصراحة.',
        {
          label: 'بين طرفين محددين',
          de: 'Zwischen den beiden herrscht Schweigen.',
          ar: 'بينهما صمت.',
        },
      ),
      s(
        'other',
        'أقل من قيمة أو سنّ',
        'weniger als ein Wert oder Alter',
        'Kinder unter sechs Jahren zahlen nichts.',
        'الأطفال دون السادسة لا يدفعون.',
      ),
    ],
    government: [
      g('فعل', 'leiden unter + Dat', 'يعاني من'),
      g('فعل', 'verstehen unter + Dat', 'يفهم بـ'),
      g('فعل', 'unter Druck stehen', 'يكون تحت الضغط'),
    ],
    contrasts: [
      c(
        'zwischen',
        'unter يشير إلى مجموعة أو شرط أو مستوى أدنى، وzwischen إلى العلاقة بين طرفين أو أكثر محددين.',
      ),
      c(
        'unten',
        'unter حرف جر يحتاج اسماً، وunten ظرف مكان مستقل: unten im Haus، لا unter im Haus.',
      ),
    ],
    mistakes: [
      m(
        'Die Katze schläft unter das Bett.',
        'Die Katze schläft unter dem Bett.',
        'النوم موقع لا اتجاه؛ لذلك Dativ: unter dem Bett. مع kriechen (حركة) تصبح unter das Bett.',
      ),
    ],
  },
  {
    id: 'vor',
    lemma: 'vor',
    group: 'wechsel',
    level: 'A1',
    gloss: 'أمام، أو قبل، أو من شدّة',
    caseNote:
      'vor يحكم Dativ للموقع الأمامي، وAkkusativ للحركة إلى الأمام. في الزمن يعني «قبل» أو «منذ مدة»، وفي السبب يعني «من شدّة».',
    wechsel: {
      wo: e('Das Fahrrad steht vor dem Haus.', 'الدراجة أمام البيت.'),
      wohin: e(
        'Ich stelle das Fahrrad vor das Haus.',
        'أضع الدراجة أمام البيت.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع أمام شيء',
        'Lage an der Vorderseite von etwas',
        'Das Fahrrad steht vor dem Haus.',
        'الدراجة أمام البيت.',
        {
          label: 'حركة إلى الأمام',
          de: 'Ich stelle das Fahrrad vor das Haus.',
          ar: 'أضع الدراجة أمام البيت.',
        },
      ),
      s(
        'temporal',
        'قبل حدث، أو منذ مدة',
        'Zeitpunkt vor einem Ereignis oder Zeitraum in der Vergangenheit',
        'Vor zwei Jahren habe ich in Berlin gelebt.',
        'قبل عامين عشت في برلين.',
      ),
      s(
        'causal',
        'سبب داخلي قوي: من شدّة شعور',
        'starke innere Ursache',
        'Sie weint vor Freude.',
        'تبكي من الفرح.',
      ),
    ],
    government: [
      g('فعل', 'Angst haben vor + Dat', 'يخاف من'),
      g('فعل', 'warnen vor + Dat', 'يحذر من'),
      g('فعل', 'sich schützen vor + Dat', 'يحمي نفسه من'),
    ],
    contrasts: [
      c(
        'für',
        'vor للموقع الأمامي أو الزمن السابق، وfür للغرض أو المستفيد. vor dem Essen ≠ für das Essen.',
      ),
      c(
        'seit',
        'vor + مدة تعني «قبل مدة» في الماضي، وseit + نقطة تعني «منذ» وما زال مستمرًا.',
      ),
      c(
        'hinter',
        'vor عكس hinter في المكان؛ ولا تخلط vor (قبل) مع nach (بعد) في الزمن.',
      ),
    ],
    mistakes: [
      m(
        'Ich habe Angst für Hunde.',
        'Ich habe Angst vor Hunden.',
        'التركيب الثابت هو Angst haben vor + Dativ، وليس für.',
      ),
    ],
  },
  {
    id: 'hinter',
    lemma: 'hinter',
    group: 'wechsel',
    level: 'B1',
    gloss: 'خلف، أو دعمًا لشيء',
    caseNote:
      'hinter يحكم Dativ للموقع الخلفي، وAkkusativ للحركة إلى الخلف. مجازيًا يعني الدعم أو سببًا خفيًا.',
    wechsel: {
      wo: e(
        'Der Parkplatz liegt hinter dem Gebäude.',
        'موقف السيارات خلف المبنى.',
      ),
      wohin: e(
        'Ich stelle das Auto hinter das Gebäude.',
        'أضع السيارة خلف المبنى.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع خلف شيء',
        'Lage an der Rückseite von etwas',
        'Der Parkplatz liegt hinter dem Gebäude.',
        'موقف السيارات خلف المبنى.',
        {
          label: 'حركة إلى الخلف',
          de: 'Ich stelle das Auto hinter das Gebäude.',
          ar: 'أضع السيارة خلف المبنى.',
        },
      ),
      s(
        'other',
        'دعم معنوي لشخص أو موقف',
        'Unterstützung für eine Person oder Sache',
        'Die ganze Mannschaft steht hinter dem Trainer.',
        'الفريق كله يدعم المدرب.',
      ),
      s(
        'other',
        'سبب خفي أو فاعل غير ظاهر',
        'verborgene Ursache oder unsichtbarer Urheber',
        'Hinter dem Angriff steckt eine politische Gruppe.',
        'وراء الهجوم تقف مجموعة سياسية.',
        {
          label: 'سبب مباشر',
          de: 'Wegen des Angriffs wurde die Stadt geschlossen.',
          ar: 'بسبب الهجوم أُغلقت المدينة.',
        },
      ),
    ],
    government: [
      g('فعل', 'stehen hinter + Dat', 'يدعم'),
      g('فعل', 'sich verstecken hinter + Dat', 'يتخفى خلف'),
    ],
    contrasts: [
      c(
        'nach',
        'hinter للمكان الخلفي، وnach للزمن «بعد» أو للاتجاه إلى مدينة. لا تقل nach mir بمعنى خلفي.',
      ),
      c(
        'vor',
        'hinter عكس vor في المكان: خلف مقابل أمام.',
      ),
    ],
    mistakes: [
      m(
        'Er steht nach mir.',
        'Er steht hinter mir.',
        'nach لا تعني «خلف» في المكان؛ hinter هي الحرف الصحيح.',
      ),
    ],
  },
  {
    id: 'neben',
    lemma: 'neben',
    group: 'wechsel',
    level: 'B1',
    gloss: 'بجانب، أو إلى جانب ذلك',
    caseNote:
      'neben يحكم Dativ للموقع الجانبي، وAkkusativ للحركة إلى الجانب. مجازيًا يعني «إلى جانب» بمعنى بالإضافة.',
    wechsel: {
      wo: e('Die Apotheke ist neben der Bank.', 'الصيدلية بجانب البنك.'),
      wohin: e(
        'Ich stelle den Stuhl neben den Tisch.',
        'أضع الكرسي بجانب الطاولة.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع بجانب شيء',
        'Lage an der Seite von etwas',
        'Die Apotheke ist neben der Bank.',
        'الصيدلية بجانب البنك.',
        {
          label: 'حركة إلى الجانب',
          de: 'Ich stelle den Stuhl neben den Tisch.',
          ar: 'أضع الكرسي بجانب الطاولة.',
        },
      ),
      s(
        'other',
        'بالإضافة إلى، أو في المقارنة',
        'Zusatz oder Vergleich',
        'Neben dem Beruf studiert sie noch.',
        'إلى جانب العمل تدرس أيضًا.',
      ),
    ],
    government: [
      g('فعل', 'wohnen neben + Dat', 'يسكن بجانب'),
      g('فعل', 'sich setzen neben + Akk', 'يجلس بجانب'),
      g('اسم', 'der Platz neben + Dat', 'المكان بجانب'),
    ],
    contrasts: [
      c(
        'bei',
        'neben للجانب المكاني، وbei للقرب من شخص أو مكان عمل. neben mir ≠ bei mir.',
      ),
      c(
        'zwischen',
        'neben لطرف واحد إلى الجانب، وzwischen لموقع بين طرفين.',
      ),
    ],
    mistakes: [
      m(
        'Ich setze mich neben dem Tisch.',
        'Ich setze mich neben den Tisch.',
        'sich setzen حركة إلى موضع جديد، فتأخذ Akkusativ: den Tisch.',
      ),
    ],
  },
  {
    id: 'zwischen',
    lemma: 'zwischen',
    group: 'wechsel',
    level: 'B1',
    gloss: 'بين طرفين، أو بين خيارين',
    caseNote:
      'zwischen يحكم Dativ للموقع بين طرفين، وAkkusativ للحركة إلى ما بينهما. مع جمع الجر تأخذ الصفة -en، ويأخذ الاسم -n إن لم يكن جمعُه منتهيًا بـ -n أو -s: zwischen den beiden Tischen، zwischen den Autos.',
    wechsel: {
      wo: e(
        'Die Bank ist zwischen dem Supermarkt und der Apotheke.',
        'البنك بين السوبرماركت والصيدلية.',
      ),
      wohin: e(
        'Ich stelle den Stuhl zwischen die beiden Tische.',
        'أضع الكرسي بين الطاولتين.',
      ),
    },
    senses: [
      s(
        'local',
        'موقع بين طرفين',
        'Lage zwischen zwei Bezugspunkten',
        'Die Bank ist zwischen dem Supermarkt und der Apotheke.',
        'البنك بين السوبرماركت والصيدلية.',
        {
          label: 'حركة إلى ما بينهما',
          de: 'Ich stelle den Stuhl zwischen die beiden Tische.',
          ar: 'أضع الكرسي بين الطاولتين.',
        },
      ),
      s(
        'other',
        'اختيار أو علاقة بين بديلين',
        'Wahl oder Beziehung zwischen Alternativen',
        'Ich schwanke zwischen zwei Möglichkeiten.',
        'أتردد بين خيارين.',
      ),
    ],
    government: [
      g('فعل', 'sich entscheiden zwischen + Dat', 'يختار بين'),
      g('فعل', 'unterscheiden zwischen + Dat', 'يفرّق بين'),
      g('اسم', 'der Unterschied zwischen + Dat', 'الفرق بين'),
    ],
    contrasts: [
      c(
        'unter',
        'zwischen بين طرفين أو أكثر محددين، وunter ضمن مجموعة أو شرط أو مستوى أدنى.',
      ),
      c(
        'neben',
        'neben إلى جانب طرف واحد، وzwischen بين طرفين على الأقل.',
      ),
    ],
    mistakes: [
      m(
        'Der Unterschied unter den beiden ist groß.',
        'Der Unterschied zwischen den beiden ist groß.',
        'الفرق بين طرفين يفرض zwischen + Dativ؛ unter تعني «بين مجموعة» بمعنى مختلف.',
      ),
    ],
  },
]
