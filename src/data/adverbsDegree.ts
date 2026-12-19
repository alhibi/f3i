import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/** Degree adverbs: intensity, focus and approximation. */
export const GRAD_ADVERBIEN: Adverb[] = [
  {
    id: 'sehr',
    lemma: 'sehr',
    group: 'degree',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'جدًا أو كثيرًا',
    semantic:
      'ترفع درجة صفة أو ظرف أو فعل، من غير مقارنة. تجيب عن «إلى أي حد؟».',
    syntax:
      'ظرف درجة أصلي لا يُقارن. يعدّل الصفات والظروف، وبعض الأفعال مثل sich freuen وbedauern.',
    position:
      'قبل الصفة أو الظرف: sehr gut. بعد الفعل: Ich freue mich sehr. لا تبدأ الجملة عادةً.',
    scope:
      'شدة الصفة أو الفعل، لا كمية الاسم. مع الاسم نستخدم viel.',
    note: 'يمكن أن تعدّل sehr أفعالًا مثل mögen وsich freuen: Ich mag das sehr. موضع الظرف والفعل يتبع ترتيب الجملة.',
    senses: [
      s(
        'جدًا مع الصفة',
        'in hohem Maße',
        'Das ist sehr wichtig.',
        'هذا مهم جدًا.',
      ),
      s(
        'كثيرًا مع الفعل',
        'stark, intensiv',
        'Ich freue mich sehr.',
        'أنا سعيد جدًا.',
      ),
    ],
    structures: [
      t('sehr + Adjektiv', 'جدًا، قبل الصفة.'),
      t('sehr + Adverb', 'جدًا، قبل الظرف.'),
      t('sehr + Verb (freuen, bedauern)', 'كثيرًا، مع أفعال المشاعر.'),
      t('zu sehr', 'أكثر من اللازم.'),
    ],
    contrasts: [
      c(
        'viel',
        'viel مع الاسم والمقارنة (viel Zeit, viel besser)، وsehr مع الصفة أو الظرف.',
      ),
      c(
        'zu',
        'zu تعني «أكثر من اللازم» وغالبًا سلبية، وsehr درجة عالية محايدة.',
      ),
    ],
    mistakes: [
      m(
        'Ich habe sehr Zeit.',
        'Ich habe viel Zeit.',
        'sehr لا تعدّل الاسم. للكمية نستخدم viel.',
      ),
    ],
  },
  {
    id: 'besonders',
    lemma: 'besonders',
    group: 'degree',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بشكل خاص أو على وجه الخصوص',
    semantic:
      'تبرز عنصرًا أو ترفع درجته فوق غيره. قد تعني «على وجه الخصوص» أو «بشكل خاص».',
    syntax:
      'ظرف درجة وتركيز، لا يُقارن. يعدّل صفة أو عبارة جار ومجرور.',
    position:
      'قبل العنصر المبرز: besonders im Winter. وفي Vorfeld مع العنصر المبرز: Besonders die Kinder freuen sich.',
    scope:
      'تبرز عنصرًا داخل مجموعة أو ترفع درجة. ليست «فقط»، بل «خاصةً».',
    note: 'الفرق بين besonders وvor allem: الأولى قد ترفع الدرجة، والثانية تقدم عنصرًا في قائمة.',
    senses: [
      s(
        'بشكل خاص أو درجة أعلى',
        'in besonderem Maße',
        'Das gefällt mir besonders.',
        'هذا يعجبني بشكل خاص.',
      ),
      s(
        'على وجه الخصوص',
        'vor allem',
        'Besonders im Winter ist es hier ruhig.',
        'خاصةً في الشتاء يكون المكان هادئًا هنا.',
      ),
    ],
    structures: [
      t('besonders + Adjektiv', 'بشكل خاص، قبل الصفة.'),
      t('besonders + Präpositionalphrase', 'خاصةً في ...، لإبراز ظرف.'),
      t('nicht besonders', 'ليس بذاك، بتخفيف.'),
      t('besonders gern', 'بحب خاص، أكثر من غيره.'),
    ],
    contrasts: [
      c(
        'vor allem',
        'vor allem تبرز العنصر الأول في قائمة أو أولوية، وbesonders قد ترفع الدرجة أيضًا.',
      ),
      c(
        'insbesondere',
        'insbesondere فصيحة ورسمية، وbesonders أوسع وأكثر يومية.',
      ),
    ],
    mistakes: [
      m(
        'Das ist besonders besser als das andere.',
        'Das ist deutlich besser als das andere.',
        'besonders لا تقوّي المقارنة مباشرة. لتقوية المقارنة نستخدم deutlich أو viel مع besser als.',
      ),
    ],
  },
  {
    id: 'kaum',
    lemma: 'kaum',
    group: 'degree',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بالكاد أو تقريبًا لا',
    semantic:
      'تنفي القدرة أو الكمية بصعوبة، أو تفيد «بالكاد». وقد تعني «بمجرد أن» في تركيب زمني.',
    syntax:
      'ظرف درجة أصلي لا يُقارن، ويحمل نفيًا داخليًا. يدخل في تركيب kaum ... als.',
    position:
      'قبل الفعل أو الصفة: Ich kann kaum stehen. في Vorfeld: Kaum war er da, ging sie.',
    scope:
      'تقريب النفي: «بالكاد». مع kaum ... als تعني «بمجرد أن». ليست مجرد «قليلًا».',
    note: 'kaum تحمل النفي، فلا نضيف nicht. وهي أقوى من «ein bisschen» وأضعف من «gar nicht».',
    senses: [
      s(
        'بالكاد',
        'fast nicht',
        'Ich kann kaum stehen.',
        'بالكاد أستطيع الوقوف.',
      ),
      s(
        'بمجرد أن (kaum ... als)',
        'sobald',
        'Kaum war er eingeschlafen, als das Telefon klingelte.',
        'بمجرد أن نام، رنّ الهاتف.',
      ),
    ],
    structures: [
      t('kaum + Verb', 'بالكاد، مع الفعل المصرّف.'),
      t('kaum ... als', 'بمجرد أن ...، في التركيب الزمني.'),
      t('kaum noch', 'بالكاد الآن، أو لم يعد إلا بالكاد.'),
      t('kaum zu glauben', 'يصعب تصديقه.'),
    ],
    contrasts: [
      c(
        'fast',
        'fast تقريب إيجابي («تقريبًا»)، وkaum نفي («بالكاد»). «fast geschlafen» ليست «kaum geschlafen».',
      ),
      c(
        'selten',
        'selten تكرار، وkaum درجة أو نفي. «selten essen» ليست «kaum essen».',
      ),
    ],
    mistakes: [
      m(
        'Ich kann kaum nicht stehen.',
        'Ich kann kaum stehen.',
        'kaum تحمل النفي في داخلها، فلا نضيف nicht.',
      ),
    ],
  },
  {
    id: 'fast',
    lemma: 'fast',
    group: 'degree',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'تقريبًا أو يكاد',
    semantic:
      'تحدد اقترابًا من حد أو حالة، مع بقاء جزء صغير. ليست نفيًا.',
    syntax:
      'ظرف درجة أصلي لا يُقارن. يعدّل الأعداد والصفات والكميات.',
    position:
      'قبل الكلمة التي تعدّلها: fast fertig. في Mittelfeld: Ich habe fast alles.',
    scope:
      'تقريب الكمية أو الحالة. مع fast nie تعني «تقريبًا أبدًا»، ومع fast alles «تقريبًا كل شيء».',
    note: 'fast ليست «kaum»: الأولى تقول إنك قريب جدًا، والثانية تقول إنك بالكاد تستطيع.',
    senses: [
      s(
        'تقريبًا',
        'beinahe',
        'Ich bin fast fertig.',
        'أنا تقريبًا جاهز.',
      ),
      s(
        'ما يقارب، مع العدد',
        'ungefähr',
        'Fast hundert Leute kamen.',
        'حضر ما يقارب مئة شخص.',
      ),
    ],
    structures: [
      t('fast + Adjektiv', 'تقريبًا، قبل الصفة.'),
      t('fast + Zahl', 'ما يقارب، قبل العدد.'),
      t('fast nie', 'تقريبًا أبدًا.'),
      t('fast alles', 'تقريبًا كل شيء.'),
    ],
    contrasts: [
      c(
        'beinahe',
        'beinahe أقرب إلى «كاد» وغالبًا مع حدث غير مرغوب، وfast محايدة.',
      ),
      c(
        'kaum',
        'kaum نفي أو بالكاد، وfast تقريب إيجابي.',
      ),
    ],
    mistakes: [
      m(
        'Fast ich habe alles verstanden.',
        'Ich habe fast alles verstanden.',
        'fast تقف قبل العنصر الذي تقرّبه، لا قبل الفاعل. ومع صيغة الشرط يمكن أن تفتح الجملة: Fast hätte ich es vergessen.',
      ),
    ],
  },
]
