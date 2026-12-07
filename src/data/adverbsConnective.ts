import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/** Text connectives: they relate a sentence to the sentence before it. */
export const VERKNUEPFUNG_ADVERBIEN: Adverb[] = [
  {
    id: 'trotzdem',
    lemma: 'trotzdem',
    group: 'connective',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'رغم ذلك أو مع ذلك',
    semantic:
      'تعلن تنازلًا: النتيجة تحدث خلافًا لظرف مانع سبق ذكره.',
    syntax:
      'ظرف ربط تنازلي، يشغل Vorfeld ويأتي الفعل بعده. ليس أداة ربط تابعة مثل obwohl.',
    position:
      'في Vorfeld: Es regnet; trotzdem gehen wir. أو في Mittelfeld: Wir gehen trotzdem.',
    scope:
      'تربط الجملة بما قبلها وتؤكد المفارقة. لا تعمل داخل العبارة الاسمية كصفة.',
    cohesion:
      'trotzdem تعني «رغم ذلك». obwohl تبدأ جملة تابعة، وtrotzdem ظرف في الجملة الرئيسية؛ ويمكن الجمع بينهما مع مراعاة ترتيب الفعل.',
    note: 'dennoch أقرب إلى «مع ذلك» الفصيحة، وtrotzdem أكثر يومية.',
    senses: [
      s(
        'رغم ذلك',
        'dennoch',
        'Es war kalt; trotzdem schwammen wir.',
        'كان الجو باردًا؛ رغم ذلك سبحنا.',
      ),
      s(
        'مع ذلك في تأكيد المفارقة',
        'trotz dieses Umstands',
        'Er ist müde, arbeitet aber trotzdem weiter.',
        'هو متعب، ومع ذلك يواصل العمل.',
      ),
    ],
    structures: [
      t('trotzdem + Verb', 'رغم ذلك، مع الفعل المصرّف.'),
      t('trotzdem nicht', 'رغم ذلك لا ...'),
      t('aber trotzdem', 'لكن رغم ذلك، في التأكيد.'),
      t('trotzdem noch', 'ورغم ذلك ما زال ...'),
    ],
    contrasts: [
      c(
        'obwohl',
        'obwohl أداة ربط تابعة (obwohl es regnet, ...)، وtrotzdem ظرف يبدأ النتيجة.',
      ),
      c(
        'dennoch',
        'dennoch فصيحة ومؤكدة، وtrotzdem يومية.',
      ),
      c(
        'trotz',
        'trotz حرف جر يتبعه اسم في Genitiv/Dativ، وtrotzdem ظرف يربط جملة بجملة.',
      ),
    ],
    mistakes: [
      m(
        'Es regnet, trotzdem wir gehen.',
        'Es regnet, trotzdem gehen wir.',
        'عندما تقع trotzdem في أول الجملة الرئيسية، يأتي الفعل المصرّف بعدها. ويمكن القول أيضًا: Obwohl es regnet, gehen wir trotzdem.',
      ),
    ],
  },
  {
    id: 'ausserdem',
    lemma: 'außerdem',
    group: 'connective',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'بالإضافة إلى ذلك',
    semantic:
      'تضيف معلومة جديدة إلى ما سبق، غالبًا حجة أو سببًا إضافيًا.',
    syntax:
      'ظرف ربط إضافي، يشغل Vorfeld ويأتي الفعل بعده. ليس حرف عطف مثل und.',
    position:
      'في Vorfeld شائع: Außerdem ist es zu teuer. أو في Mittelfeld: Es ist außerdem zu teuer.',
    scope:
      'تضيف على مستوى الخطاب، لا داخل العبارة الاسمية. تضيف جملة أو حجة كاملة.',
    cohesion:
      'außerdem تعني «إضافة». لا تحتاج und قبلها، وقد تأتي بعد جملة منتهية. ترتيبها: außerdem + فعل + فاعل.',
    note: 'überdies فصيحة، وzudem أكثر رسمية قليلًا، وaußerdem أوسع في الكلام.',
    senses: [
      s(
        'بالإضافة إلى ذلك',
        'zudem',
        'Das Hotel ist teuer; außerdem ist es weit weg.',
        'الفندق غالٍ؛ بالإضافة إلى ذلك هو بعيد.',
      ),
      s(
        'علاوة على ذلك، كحجة إضافية',
        'überdies',
        'Außerdem habe ich keine Zeit.',
        'علاوة على ذلك، ليس لدي وقت.',
      ),
    ],
    structures: [
      t('außerdem + Verb', 'بالإضافة إلى ذلك، مع الفعل المصرّف.'),
      t('außerdem noch', 'وأيضًا بعد ذلك.'),
      t('und außerdem', 'وأيضًا، مع ربط صريح.'),
    ],
    contrasts: [
      c(
        'zusätzlich',
        'zusätzlich تعني «إضافي» وقد تصف اسمًا أو فعلًا، وaußerdem تربط جملة بجملة.',
      ),
      c(
        'darüber hinaus',
        'darüber hinaus فصيحة ورسمية، وaußerdem يومية.',
      ),
    ],
    mistakes: [
      m(
        'Außerdem, dass ich müde bin, habe ich keine Zeit.',
        'Außerdem bin ich müde und habe keine Zeit.',
        'außerdem لا تدخل جملة تابعة بـdass. إنها ظرف ربط يبدأ جملة مستقلة.',
      ),
    ],
  },
  {
    id: 'allerdings',
    lemma: 'allerdings',
    group: 'connective',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'لكن أو غير أن، وقد تؤكد «بالفعل»',
    semantic:
      'تقيّد ما سبق أو تضيف تحفظًا، وقد تؤكد معلومة بمعنى «بالفعل/حقًا».',
    syntax:
      'ظرف ربط تقييدي، يشغل Vorfeld ويأتي الفعل بعده. ليس حرف عطف مثل aber.',
    position:
      'في Vorfeld: Allerdings ist es teuer. أو في Mittelfeld: Es ist allerdings teuer.',
    scope:
      'تقييد على مستوى الجملة. قد تكون تنازلية («لكن») أو مؤكدة («بالفعل»).',
    cohesion:
      'allerdings تخفف الحكم أو تعارضه، وهي بديل أنيق لـaber في الكتابة الرسمية. لا تجمعها مع aber في الوظيفة نفسها.',
    note: 'في الكلام قد تعني «بالفعل» مع نبرة تأكيد: Das ist allerdings ein Problem.',
    senses: [
      s(
        'لكن أو غير أن',
        'jedoch',
        'Das Angebot ist gut; allerdings ist es teuer.',
        'العرض جيد؛ غير أنه غالٍ.',
      ),
      s(
        'بالفعل أو حقًا (تأكيد)',
        'wirklich, tatsächlich',
        'Das ist allerdings ein Problem.',
        'هذا بالفعل مشكلة.',
      ),
    ],
    structures: [
      t('allerdings + Verb', 'لكن، مع الفعل المصرّف.'),
      t('allerdings nicht', 'لكن ليس ...'),
      t('ja allerdings', 'بالفعل، في التأكيد.'),
      t('allerdings schon', 'لكن بالفعل، في التأكيد.'),
    ],
    contrasts: [
      c(
        'aber',
        'aber حرف عطف تنسيقي لا يستهلك Vorfeld، وallerdings ظرف يبدأ الجملة ويقلب الترتيب.',
      ),
      c(
        'jedoch',
        'jedoch فصيحة وكتابية، وallerdings أوسع في الكلام.',
      ),
    ],
    mistakes: [
      m(
        'Es ist billig, allerdings aber nicht gut.',
        'Es ist billig, allerdings nicht gut.',
        'allerdings وaber تؤديان وظيفة تقييدية متشابهة هنا، وجمعهما زائد.',
      ),
    ],
  },
  {
    id: 'sonst',
    lemma: 'sonst',
    group: 'connective',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'وإلا، أو عدا ذلك، أو عادةً',
    semantic:
      'تعلن نتيجة بديلة إذا لم يتحقق الشرط، أو تعني «في غير ذلك الحال/عادةً».',
    syntax:
      'ظرف ربط شرطي وتقييدي، يشغل Vorfeld ويأتي الفعل بعده. ليس أداة ربط تابعة.',
    position:
      'في Vorfeld: Beeil dich, sonst verpassen wir den Zug. أو في Mittelfeld: Was machst du sonst?',
    scope:
      'شرط سلبي («وإلا»)، أو حال بديل («عدا ذلك»)، أو عادة («عادةً»).',
    cohesion:
      'sonst تربط جملتين بعلاقة «إن لم يحدث الأول، يحدث الثاني». لا تخلطها بـoder حرف العطف.',
    note: 'sonst يمكن أن تعني «عادةً» أيضًا: Sonst trinke ich Kaffee, heute Tee.',
    senses: [
      s(
        'وإلا',
        'andernfalls',
        'Beeil dich, sonst verpassen wir den Zug.',
        'أسرع، وإلا فاتنا القطار.',
      ),
      s(
        'عدا ذلك أو غير ذلك',
        'ansonsten',
        'Hast du sonst noch Fragen?',
        'هل لديك أسئلة أخرى غير ذلك؟',
      ),
      s(
        'عادةً أو في العادة',
        'gewöhnlich',
        'Sonst trinke ich Kaffee, heute Tee.',
        'عادةً أشرب القهوة، اليوم شايًا.',
      ),
    ],
    structures: [
      t('sonst + Verb', 'وإلا، مع الفعل المصرّف.'),
      t('sonst noch', 'غير ذلك أيضًا، في السؤال.'),
      t('sonst nichts', 'لا شيء غير ذلك.'),
      t('wie sonst', 'كما في العادة.'),
      t('sonst was', 'أي شيء آخر، في الكلام العامي.'),
    ],
    contrasts: [
      c(
        'ansonsten',
        'ansonsten فصيحة ورسمية، وsonst يومية.',
      ),
      c(
        'oder',
        'oder حرف عطف («أو»)، وsonst تربط نتيجة بديلة («وإلا»).',
      ),
    ],
    mistakes: [
      m(
        'Sonst ich gehe nach Hause.',
        'Sonst gehe ich nach Hause.',
        'بعد sonst في Vorfeld يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
]
