import type { Adverb } from '../lib/adverbTypes'
import { c, grade, m, s, t } from './adverbHelpers'

/** Manner adverbs, including the adjective-adverb boundary. */
export const ART_ADVERBIEN: Adverb[] = [
  {
    id: 'gern',
    lemma: 'gern',
    group: 'manner',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'بسرور أو بحب، للتعبير عن الميل',
    semantic:
      'تعبّر عن ميل المتكلم أو رضاه تجاه فعل. ليست «بسهولة» ولا «كثيرًا»، بل «أحب أن».',
    syntax:
      'ظرف طريقة أصلي، غير قابل للوصف الاسمي. له درجات شاذة: gern – lieber – am liebsten.',
    position:
      'في Mittelfeld بعد الفعل والضمائر: Ich trinke gern Tee. ويمكن أن تفتح الجملة لتركيز الميل: Gern trinke ich Tee.',
    scope:
      'تعدّل الفعل أو الجملة: «أحب أن أفعل». مع gern haben تعني «يحب شخصًا» لا «يفعل شيئًا بسرور».',
    note: 'gern صيغة مختصرة شائعة، وgerne بديل مكافئ. لا توجد صيغة «am gernsten».',
    senses: [
      s(
        'بحب أو بسرور',
        'mit Freude, freiwillig',
        'Ich lese gern.',
        'أقرأ بحب.',
      ),
      s(
        'تفضيل بين شيئين',
        'bevorzugt, lieber',
        'Ich mag Tee gern, aber Kaffee trinke ich lieber.',
        'أحب الشاي، لكنني أفضّل القهوة.',
      ),
      s(
        'محبة شخص (gern haben)',
        'jemanden mögen',
        'Ich habe sie gern.',
        'أنا أحبها وأعتز بها.',
      ),
    ],
    gradation: grade(
      'gern',
      'lieber',
      'am liebsten',
      'الصيغ شاذة: لا نقول «gerner» ولا «am gernsten».',
    ),
    structures: [
      t('gern + Verb', 'بحب، مع الفعل المصرّف.'),
      t('lieber ... als', 'أفضّل ... على ...'),
      t('am liebsten', 'أكثر شيء أحبه.'),
      t('jemanden gern haben', 'يحب شخصًا ويعتز به.'),
      t('gern geschehen', 'على الرحب والسعة، ردًا على شكر.'),
    ],
    contrasts: [
      c(
        'gerne',
        'gerne صيغة بديلة شائعة، والمعنى واحد؛ gern أكثر إيجازًا في الكلام اليومي.',
      ),
      c(
        'mit Vergnügen',
        'mit Vergnügen أجود وأكثر رسمية في الردود، وgern محايدة ويومية.',
      ),
    ],
    mistakes: [
      m(
        'Ich gern trinke Tee.',
        'Ich trinke gern Tee.',
        'gern لا تقف قبل الفعل المصرّف في الجملة الرئيسية. موقعها المعتاد في Mittelfeld بعد الفعل.',
      ),
    ],
  },
  {
    id: 'schnell',
    lemma: 'schnell',
    group: 'manner',
    level: 'A1',
    wordClass: 'adjective-adverb',
    gloss: 'بسرعة، أو فورًا',
    semantic:
      'تحدد سرعة الفعل أو قصر مدته. أصلها صفة، وتعمل ظرفًا بلا تصريف.',
    syntax:
      'صفة تُستعمل ظرفًا: schnell fahren / die schnelle Fahrt / Die Fahrt ist schnell. تتصرف فقط عندما تصف اسمًا.',
    position:
      'في Mittelfeld: Sie fährt schnell. في Vorfeld ممكن مع تركيز: Schnell fuhr er weg.',
    scope:
      'تعدّل الفعل (بسرعة) أو صفة (schnell wachsend). قد تفيد «فورًا» في سياق زمني.',
    note: 'هذه هي الحالة التي يختلط فيها الظرف بالصفة: الألمانية لا تضيف -ly، بل تترك الصفة بلا تصريف.',
    senses: [
      s(
        'بسرعة',
        'mit hoher Geschwindigkeit',
        'Der Zug fährt schnell.',
        'القطار يسير بسرعة.',
      ),
      s(
        'فورًا أو بسرعة في الاستجابة',
        'rasch, ohne Verzögerung',
        'Komm schnell!',
        'تعال بسرعة!',
      ),
    ],
    gradation: grade(
      'schnell',
      'schneller',
      'am schnellsten',
      'المقارنة قياسية، وتصلح للوصف والظرف معًا.',
    ),
    structures: [
      t('schnell + Verb', 'بسرعة، مع الفعل المصرّف.'),
      t('so schnell wie möglich', 'بأسرع ما يمكن.'),
      t('schneller als', 'أسرع من.'),
      t('am schnellsten', 'الأسرع.'),
    ],
    contrasts: [
      c(
        'rasch',
        'rasch فصيحة وأقرب إلى «سريعًا» في الأسلوب الكتابي، وschnell محايدة ويومية.',
      ),
      c(
        'bald',
        'bald قرب زمني، وschnell سرعة. «Komm schnell» تعني «تعال بسرعة»، و«Komm bald» تعني «تعال قريبًا».',
      ),
    ],
    mistakes: [
      m(
        'Sie fährt schnelle.',
        'Sie fährt schnell.',
        'الصفة في الوظيفة الظرفية تبقى بلا تصريف. التصريف يظهر فقط قبل الاسم: die schnelle Fahrt.',
      ),
    ],
  },
  {
    id: 'so',
    lemma: 'so',
    group: 'manner',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'هكذا، بهذه الطريقة، أو إلى هذا الحد',
    semantic:
      'تشير إلى طريقة أو درجة، غالبًا مع إشارة إلى ما سبق أو ما يلي. قد تدخل في تركيب نتيجة.',
    syntax:
      'ظرف طريقة ودرجة أصلي لا يُقارن. يعدّل الصفة أو الظرف أو الفعل، ويدخل في so ... dass.',
    position:
      'قبل الصفة أو الظرف الذي تعدّله: so schnell. في Vorfeld: So habe ich das nicht gemeint.',
    scope:
      'الطريقة (so machen)، أو الدرجة (so groß)، أو الربط (so ..., dass ...).',
    note: 'so ليست أداة ربط سببية مثل also؛ هي تشير إلى طريقة أو درجة، وقد تمهد لنتيجة.',
    senses: [
      s(
        'بهذه الطريقة',
        'auf diese Weise',
        'Mach es so.',
        'افعلها هكذا.',
      ),
      s(
        'إلى هذا الحد',
        'in diesem Maße',
        'So groß war ich noch nie.',
        'لم أكن بهذا الطول من قبل.',
      ),
      s(
        'إلى درجة تؤدي إلى نتيجة',
        'in einem Maße, das eine Folge hat',
        'Es war so kalt, dass wir zu Hause blieben.',
        'كان الجو باردًا إلى درجة أننا بقينا في البيت.',
      ),
    ],
    structures: [
      t('so + Adjektiv/Adverb', 'بهذه الدرجة، قبل الصفة أو الظرف.'),
      t('so ... wie', 'بقدر ... مثل، في المقارنة المساوية.'),
      t('so ... dass', 'إلى درجة أن ...، في تركيب النتيجة.'),
      t('so oder so', 'على كل حال، في كلتا الحالتين.'),
      t('so etwas', 'شيء كهذا.'),
    ],
    contrasts: [
      c(
        'solch',
        'solch تصف الاسم أو ترافقه (solche Bücher)، بينما so تعدّل الصفة أو الفعل.',
      ),
      c(
        'also',
        'also ظرف نتيجة واستنتاج («إذن»)، وso تشير إلى الطريقة أو الدرجة.',
      ),
    ],
    mistakes: [
      m(
        'So ich habe es gemacht.',
        'So habe ich es gemacht.',
        'so في Vorfeld تستهلك الموضع الأول، فيأتي الفعل المصرّف بعده مباشرة قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'anders',
    lemma: 'anders',
    group: 'manner',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بطريقة مختلفة',
    semantic:
      'تحدد اختلاف الطريقة أو الحال أو الرأي عن شيء آخر، وتحتاج غالبًا إلى مرجع أو إلى als.',
    syntax:
      'ظرف طريقة أصلي لا يُقارن. يدخل في تركيب anders als، ولا يحتاج wie.',
    position:
      'في Mittelfeld: Ich sehe das anders. أو في Vorfeld: Anders kann ich es nicht erklären.',
    scope:
      'الطريقة أو الرأي أو الحال. مع anders als تقارن طرفين صريحين.',
    note: 'anders ليست «مختلف» الوصفية فقط؛ قد تعمل ظرفًا بمعنى «بطريقة مختلفة».',
    senses: [
      s(
        'بطريقة مختلفة',
        'auf eine andere Weise',
        'Du musst das anders machen.',
        'عليك أن تفعلها بطريقة مختلفة.',
      ),
      s(
        'برأي مختلف',
        'anderer Meinung',
        'Ich sehe das anders.',
        'أرى الأمر بشكل مختلف.',
      ),
    ],
    structures: [
      t('anders + Verb', 'بطريقة مختلفة، مع الفعل المصرّف.'),
      t('anders als', 'مختلف عن، في المقارنة.'),
      t('anderswo', 'في مكان آخر.'),
      t('nicht anders können', 'لا يستطيع إلا أن يفعل ذلك.'),
    ],
    contrasts: [
      c(
        'sonst',
        'sonst تعني «في غير ذلك الحال» أو «عدا ذلك»، وanders تقارن الطريقة أو الرأي بمرجع.',
      ),
      c(
        'unterschiedlich',
        'unterschiedlich تعني «متفاوت» بين أشياء متعددة، وanders تعني «مختلف عن» مرجع محدد.',
      ),
    ],
    mistakes: [
      m(
        'Das ist anders als wie gestern.',
        'Das ist anders als gestern.',
        'anders als لا تحتاج wie. ازدواج als/wie خطأ شائع في المقارنة.',
      ),
    ],
  },
  {
    id: 'zusammen',
    lemma: 'zusammen',
    group: 'manner',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'معًا، في مكان واحد أو بعمل مشترك',
    semantic:
      'تحدد اجتماع طرفين أو أكثر في مكان أو عمل أو علاقة. قد تكون جزءًا من فعل منفصل.',
    syntax:
      'ظرف طريقة أصلي لا يُقارن. تدخل في أفعال منفصلة مثل zusammenarbeiten وzusammenleben.',
    position:
      'في Mittelfeld: Wir arbeiten zusammen. في Vorfeld: Zusammen schaffen wir es.',
    scope:
      'الاجتماع الحسي أو التعاون أو العلاقة. مع الأفعال المنفصلة تعود إلى نهاية الجملة.',
    note: 'zusammen تؤكد الاجتماع، وgemeinsam تؤكد الملكية أو العمل المشترك بنبرة أكثر رسمية.',
    senses: [
      s(
        'معًا في مكان',
        'an einem Ort vereint',
        'Wir wohnen zusammen.',
        'نسكن معًا.',
      ),
      s(
        'بالتعاون',
        'gemeinsam',
        'Wir haben das zusammen geschafft.',
        'أنجزنا ذلك معًا.',
      ),
    ],
    structures: [
      t('zusammen + Verb', 'معًا، مع الفعل المصرّف.'),
      t('zusammen mit + Dat', 'مع ... معًا، أو بالاشتراك مع ...، لإضافة الطرف الآخر.'),
      t('zusammenarbeiten', 'يعمل معًا، فعل منفصل.'),
      t('zusammen sein', 'يكونان معًا، في علاقة أو مكان.'),
    ],
    contrasts: [
      c(
        'gemeinsam',
        'gemeinsam أكثر رسمية وتصف الملكية أو العمل المشترك، وzusammen أكثر يومية.',
      ),
      c(
        'miteinander',
        'miteinander تؤكد التبادل بين الطرفين، وzusammen تجمعهم في مكان أو عمل.',
      ),
    ],
    mistakes: [
      m(
        'Ich arbeite zusammen.',
        'Ich arbeite mit ihm zusammen.',
        'zusammen تحتاج طرفًا آخر صريحًا أو مفهومًا. مع الفعل المنفصل تبقى zusammen في نهاية الجملة.',
      ),
    ],
  },
]
