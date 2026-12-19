import type { Adverb } from '../lib/adverbTypes'
import { c, grade, m, s, t } from './adverbHelpers'

/** Frequency adverbs: how often, from absolute immer/nie to gradable oft/selten. */
export const HAEUFIGKEIT_ADVERBIEN: Adverb[] = [
  {
    id: 'oft',
    lemma: 'oft',
    group: 'frequency',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'كثيرًا أو مرارًا',
    semantic:
      'تحدد تكرار الحدث بدرجة عالية، من غير تحديد عدد. تجيب عن «wie oft؟».',
    syntax:
      'ظرف تكرار أصلي قابل للدرجات: oft – öfter/häufiger – am häufigsten.',
    position:
      'في Mittelfeld: Ich gehe oft ins Kino. أو في Vorfeld: Oft komme ich zu spät.',
    scope:
      'تكرار فعلي أو عادة. ليست viel للكمية، ولا immer للاستمرار الكامل.',
    note: 'öfter شائعة في الكلام، وhäufiger أكثر رسمية. التفضيل القياسي am häufigsten، و«am öftesten» غير قياسي.',
    senses: [
      s(
        'مرارًا أو في كثير من المرات',
        'viele Male',
        'Sie ruft oft an.',
        'تتصل كثيرًا.',
      ),
      s(
        'غالبًا في التعميم',
        'in vielen Fällen',
        'Das passiert oft.',
        'هذا يحدث كثيرًا.',
      ),
    ],
    gradation: grade(
      'oft',
      'öfter',
      'am häufigsten',
      'am häufigsten هي الصيغة القياسية؛ و«am öftesten» غير قياسية.',
    ),
    structures: [
      t('oft + Verb', 'كثيرًا، مع الفعل المصرّف.'),
      t('wie oft?', 'كم مرة؟'),
      t('öfter als', 'أكثر تكرارًا من.'),
      t('am häufigsten', 'الأكثر تكرارًا.'),
      t('oft genug', 'بما يكفي من المرات.'),
    ],
    contrasts: [
      c(
        'häufig',
        'häufig أكثر رسمية وتركز على الكثافة، وoft محايدة ويومية.',
      ),
      c(
        'viel',
        'viel تخص الكمية، وoft التكرار. «viel lernen» تعني دراسة كثيرة، و«oft lernen» دراسة متكررة.',
      ),
    ],
    mistakes: [
      m(
        'Oft ich gehe ins Kino.',
        'Oft gehe ich ins Kino.',
        'بعد الظرف في Vorfeld يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'immer',
    lemma: 'immer',
    group: 'frequency',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'دائمًا أو طوال الوقت',
    semantic:
      'تحدد استمرارًا أو تكرارًا كاملًا بلا استثناء. وقد تعني «أكثر فأكثر» مع المقارنة.',
    syntax:
      'ظرف تكرار أصلي مطلق، لا يُقارن. يدخل في تراكيب immer noch وimmer wieder.',
    position:
      'في Mittelfeld: Er kommt immer zu spät. أو في Vorfeld: Immer kommt er zu spät.',
    scope:
      'كل المرات أو طوال الوقت. مع الصفة المقارنة تعني «أكثر فأكثر» (immer besser).',
    note: 'immer لا تستثني «manchmal». إذا أردت الغالبية لا الشمول، استخدم meistens.',
    senses: [
      s(
        'دائمًا أو في كل مرة',
        'jedes Mal',
        'Sie ist immer freundlich.',
        'هي دائمًا لطيفة.',
      ),
      s(
        'طوال الوقت',
        'die ganze Zeit',
        'Ich denke immer an dich.',
        'أفكر فيك طوال الوقت.',
      ),
      s(
        'أكثر فأكثر (immer + Komparativ)',
        'zunehmend',
        'Es wird immer kälter.',
        'الطقس يصبح أبرد فأبرد.',
      ),
    ],
    structures: [
      t('immer + Verb', 'دائمًا، مع الفعل المصرّف.'),
      t('immer + Komparativ', 'أكثر فأكثر مع المقارنة.'),
      t('immer noch', 'ما زال حتى الآن.'),
      t('immer wieder', 'مرارًا وتكرارًا.'),
      t('nicht immer', 'ليس دائمًا.'),
    ],
    contrasts: [
      c(
        'stets',
        'stets فصيحة ومؤكدة، وimmer محايدة ويومية.',
      ),
      c(
        'ständig',
        'ständig قد تحمل انزعاجًا («باستمرار مزعج»)، وimmer محايدة.',
      ),
    ],
    mistakes: [
      m(
        'Er kommt immer zu spät, aber manchmal pünktlich.',
        'Er kommt meistens zu spät, aber manchmal pünktlich.',
        'immer لا تستثني «manchmal». للغالبية نستخدم meistens.',
      ),
    ],
  },
  {
    id: 'manchmal',
    lemma: 'manchmal',
    group: 'frequency',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'أحيانًا',
    semantic:
      'تحدد تكرارًا متقطعًا غير منتظم، بلا نسبة محددة.',
    syntax:
      'ظرف تكرار أصلي لا يُقارن. يتضاد مع immer وnie.',
    position:
      'في Mittelfeld: Ich gehe manchmal schwimmen. أو في Vorfeld: Manchmal vergesse ich es.',
    scope:
      'بعض المرات، لا كلها ولا واحدة. قد تتكرر في الجملة للتوزيع: manchmal ... manchmal.',
    note: 'manchmal أكثر شيوعًا من gelegentlich في الكلام اليومي.',
    senses: [
      s(
        'أحيانًا',
        'zuweilen, ab und zu',
        'Manchmal koche ich selbst.',
        'أحيانًا أطبخ بنفسي.',
      ),
      s(
        'تارة وتارة',
        'bald so, bald anders',
        'Manchmal ist er ruhig, manchmal laut.',
        'أحيانًا يكون هادئًا وأحيانًا عالي الصوت.',
      ),
    ],
    structures: [
      t('manchmal + Verb', 'أحيانًا، مع الفعل المصرّف.'),
      t('manchmal ... manchmal ...', 'تارة ... وتارة ...'),
      t('nur manchmal', 'أحيانًا فقط.'),
      t('manchmal auch', 'أحيانًا أيضًا.'),
    ],
    contrasts: [
      c(
        'gelegentlich',
        'gelegentlich أكثر رسمية وتعني «من حين لآخر»، وmanchmal يومية وأوسع.',
      ),
      c(
        'ab und zu',
        'ab und zu كلامية وتعني «بين الحين والآخر»، وmanchmal لا تحدد الإيقاع.',
      ),
    ],
    mistakes: [
      m(
        'Manchmal ich trinke Kaffee.',
        'Manchmal trinke ich Kaffee.',
        'إذا بدأت الجملة بالظرف، يأتي الفعل المصرّف في الموضع الثاني قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'selten',
    lemma: 'selten',
    group: 'frequency',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'نادرًا',
    semantic:
      'تحدد تكرارًا منخفضًا، أقل من المعتاد. تجيب عن «wie oft؟» بدرجة قليلة.',
    syntax:
      'ظرف تكرار أصلي قابل للدرجات: selten – seltener – am seltensten.',
    position:
      'في Mittelfeld: Er kommt selten. أو في Vorfeld: Selten habe ich so etwas gesehen.',
    scope:
      'قلة التكرار، لا قلة الكمية. مع «so etwas sieht man selten» تحكم الجملة كلها.',
    note: 'selten ليست «kaum»: الأولى تكرار، والثانية درجة أو نفي.',
    senses: [
      s(
        'نادرًا',
        'nicht häufig',
        'Sie isst selten Fleisch.',
        'نادرًا ما تأكل لحمًا.',
      ),
      s(
        'نادرًا ما يحدث',
        'kommt kaum vor',
        'So etwas sieht man selten.',
        'مثل هذا يُرى نادرًا.',
      ),
    ],
    gradation: grade(
      'selten',
      'seltener',
      'am seltensten',
      'المقارنة قياسية وتصلح للظرف.',
    ),
    structures: [
      t('selten + Verb', 'نادرًا، مع الفعل المصرّف.'),
      t('seltener als', 'أقل تكرارًا من.'),
      t('am seltensten', 'الأقل تكرارًا.'),
      t('nur selten', 'نادرًا فقط.'),
      t('selten genug', 'نادر بما يكفي.'),
    ],
    contrasts: [
      c(
        'kaum',
        'kaum درجة أو نفي («بالكاد»)، وselten تكرار. «kaum essen» ليست «selten essen».',
      ),
      c(
        'wenige',
        'wenige تخص العدد، وselten تخص التكرار.',
      ),
    ],
    mistakes: [
      m(
        'Er kommt selten nie.',
        'Er kommt fast nie.',
        'selten وnie متناقضان. للتقريب نستخدم fast nie.',
      ),
    ],
  },
  {
    id: 'nie',
    lemma: 'nie',
    group: 'frequency',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'أبدًا أو ولا مرة',
    semantic:
      'تنفي التكرار كليًا في أي وقت. تحمل النفي في داخلها.',
    syntax:
      'ظرف تكرار أصلي مطلق، لا يُقارن. لا يحتاج nicht إضافية.',
    position:
      'في Mittelfeld: Ich war nie dort. أو في Vorfeld: Nie habe ich das gesagt.',
    scope:
      'نفي تام للتكرار. لا تجمع عادةً مع nicht آخر في الجملة نفسها.',
    note: 'nie ليست ظرف زمان فقط؛ إنها تجيب عن «كم مرة؟» بالنفي المطلق.',
    senses: [
      s(
        'ولا مرة',
        'kein einziges Mal',
        'Ich habe ihn nie getroffen.',
        'لم أقابله ولا مرة.',
      ),
      s(
        'أبدًا مع المضارع',
        'zu keinem Zeitpunkt',
        'Das mache ich nie.',
        'لا أفعل ذلك أبدًا.',
      ),
    ],
    structures: [
      t('nie + Verb', 'أبدًا، مع الفعل المصرّف.'),
      t('nie wieder', 'لن يتكرر ذلك مرة أخرى / أبدًا.'),
      t('noch nie', 'لم يحدث قط حتى الآن.'),
      t('fast nie', 'تقريبًا أبدًا.'),
      t('nie mehr', 'لن يتكرر أبدًا.'),
    ],
    contrasts: [
      c(
        'niemals',
        'niemals أكثر تأكيدًا وفصاحة، وnie يومية.',
      ),
      c(
        'nicht',
        'nicht نفي عام، وnie نفي التكرار. «Ich komme nicht» ليست «Ich komme nie».',
      ),
    ],
    mistakes: [
      m(
        'Ich habe nicht nie Zeit.',
        'Ich habe nie Zeit.',
        'nie تنفي وحدها، فلا نضيف nicht قبلها.',
      ),
    ],
  },
]
