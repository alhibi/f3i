import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/** Place adverbs: location, direction and scope, without governing a case. */
export const ORT_ADVERBIEN: Adverb[] = [
  {
    id: 'hier',
    lemma: 'hier',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'هنا، في هذا المكان أو هذه النقطة',
    semantic:
      'تشير إلى مكان المتكلم أو مكان حاضر في السياق. وقد تعني «في هذه النقطة» في النقاش.',
    syntax:
      'ظرف مكان أصلي، لا يتصرف ولا يوصف به اسم. لا يحكم حالة، ولا يحتاج حرف جر بنفسه.',
    position:
      'في Vorfeld: Hier wohne ich. أو في Mittelfeld: Ich wohne hier. بعد الفعل مباشرة شائع.',
    scope:
      'المكان الحرفي أو السياقي (هنا في النص أو الموضوع). للاتجاه نحتاج hierher، وللانطلاق von hier.',
    note: 'hier موقع، وhierher اتجاه. الفعل يحدد أيهما تحتاج.',
    senses: [
      s(
        'هنا، مكان المتكلم',
        'an diesem Ort',
        'Hier ist mein Platz.',
        'هنا مكاني.',
      ),
      s(
        'في هذه النقطة أو السياق',
        'an dieser Stelle im Gespräch',
        'Hier muss ich widersprechen.',
        'هنا يجب أن أعترض.',
      ),
    ],
    structures: [
      t('hier + Verb', 'هنا، مع الفعل المصرّف.'),
      t('von hier', 'من هنا.'),
      t('hierher', 'إلى هنا، للاتجاه.'),
      t('hier und da', 'هنا وهناك، أحيانًا.'),
    ],
    contrasts: [
      c(
        'da',
        'da تشير إلى مكان حاضر أو قريب في السياق، بينما hier أقرب إلى المتكلم.',
      ),
      c(
        'dort',
        'dort تعني «هناك البعيد»، وhier تعني «هنا». كلاهما موقع لا اتجاه.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe nach hier.',
        'Ich gehe hierher.',
        'hierher هي الاتجاه إلى هنا. hier موقع، ولا نقول «nach hier».',
      ),
    ],
  },
  {
    id: 'dort',
    lemma: 'dort',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'هناك، في ذلك المكان',
    semantic:
      'تشير إلى مكان بعيد عن المتكلم أو إلى نقطة مشار إليها في السياق.',
    syntax:
      'ظرف مكان أصلي لا يُقارن. يتضاد مع hier، ولا يحكم حالة.',
    position:
      'في Vorfeld: Dort arbeitet mein Bruder. أو في Mittelfeld: Ich war dort.',
    scope:
      'مكان حرفي أو نقطة في النص. للاتجاه نستخدم dorthin، وللانطلاق von dort.',
    note: 'dort أصرح في البعد من da؛ وda قد تشير إلى شيء حاضر أو قريب.',
    senses: [
      s(
        'هناك البعيد',
        'an jenem Ort',
        'Dort steht ein altes Haus.',
        'هناك يقف بيت قديم.',
      ),
      s(
        'هناك، في تلك النقطة',
        'an jener Stelle, in jenem Punkt',
        'Dort liegt das Problem.',
        'هناك تكمن المشكلة.',
      ),
    ],
    structures: [
      t('dort + Verb', 'هناك، مع الفعل المصرّف.'),
      t('dorthin', 'إلى هناك، للاتجاه.'),
      t('von dort', 'من هناك.'),
      t('dort, wo ...', 'هناك حيث ...، لتحديد المكان.'),
    ],
    contrasts: [
      c(
        'da',
        'da تشير إلى مكان حاضر أو قريب في السياق، وdort أصرح في البعد.',
      ),
      c(
        'dahin',
        'dahin اتجاه «إلى هناك»، وdort موقع. الفعل يحدد أيهما تحتاج.',
      ),
    ],
    mistakes: [
      m(
        'Ich fahre nach dort.',
        'Ich fahre dorthin.',
        'dorthin هي الاتجاه إلى هناك. dort موقع، ولا نقول «nach dort».',
      ),
    ],
  },
  {
    id: 'oben',
    lemma: 'oben',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'في الأعلى',
    semantic:
      'تحدد موضعًا أعلى من نقطة مرجعية، داخل مبنى أو على مستوى أعلى، وقد تعني «سابقًا في النص».',
    syntax:
      'ظرف مكان أصلي لا يُقارن. يستعمل أيضًا في تراكيب نصية مثل wie oben erwähnt.',
    position:
      'في Mittelfeld شائع: Die Bücher stehen oben. أو في Vorfeld: Oben wohnt meine Tante.',
    scope:
      'مكان حسي أو موضع في نص أو صفحة. مع الاتجاه nach oben، ومع الانطلاق von oben.',
    note: 'oben لا تحكم حالة؛ لا نقول «oben dem Tisch».',
    senses: [
      s(
        'في الطابق الأعلى أو أعلى',
        'im oberen Bereich',
        'Die Kinder spielen oben.',
        'الأطفال يلعبون في الأعلى.',
      ),
      s(
        'سابقًا في النص',
        'weiter vorn im Text',
        'Wie oben erwähnt, ist der Termin verschoben.',
        'كما ذُكر أعلاه، الموعد مؤجل.',
      ),
    ],
    structures: [
      t('oben + Verb', 'في الأعلى، مع الفعل المصرّف.'),
      t('nach oben', 'إلى الأعلى، للاتجاه.'),
      t('von oben', 'من الأعلى.'),
      t('weiter oben', 'أعلى قليلًا، أو سابقًا في النص.'),
    ],
    contrasts: [
      c(
        'oberhalb',
        'oberhalb تحدد مستوى أعلى من مرجع مذكور وتحتاج إليه (oberhalb des Dorfes)، بينما oben مطلقة.',
      ),
      c(
        'über',
        'über تحدد علوًا فوق شيء أو موضوعًا، وoben موقع عام لا يحتاج مرجعًا.',
      ),
    ],
    mistakes: [
      m(
        'Das Buch liegt oben dem Tisch.',
        'Das Buch liegt oben auf dem Tisch.',
        'oben لا تحكم حالة بنفسها. يلزمها حرف جر مثل auf + Dativ.',
      ),
    ],
  },
  {
    id: 'unten',
    lemma: 'unten',
    group: 'place',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'في الأسفل',
    semantic:
      'تحدد موضعًا أدنى من نقطة مرجعية، أو أسفل النص أو القائمة. تقابل oben.',
    syntax:
      'ظرف مكان أصلي لا يُقارن. لا يحكم حالة، ويحتاج حرف جر عند ذكر المرجع.',
    position:
      'في Mittelfeld: Die Küche ist unten. أو في Vorfeld: Unten ist die Küche.',
    scope:
      'مكان حسي أو أسفل نص. مع الاتجاه nach unten، ومع الانطلاق von unten.',
    note: 'unten موقع، وnach unten اتجاه. لا تخلطها بـunterhalb التي تحتاج مرجعًا.',
    senses: [
      s(
        'في الطابق السفلي',
        'im unteren Bereich',
        'Die Küche ist unten.',
        'المطبخ في الأسفل.',
      ),
      s(
        'أسفل النص أو الصفحة',
        'weiter hinten im Text',
        'Die Anmerkung steht unten.',
        'الحاشية في الأسفل.',
      ),
    ],
    structures: [
      t('unten + Verb', 'في الأسفل، مع الفعل المصرّف.'),
      t('nach unten', 'إلى الأسفل، للاتجاه.'),
      t('von unten', 'من الأسفل.'),
      t('weiter unten', 'أسفل قليلًا، أو لاحقًا في النص.'),
    ],
    contrasts: [
      c(
        'unterhalb',
        'unterhalb تحدد مستوى أدنى من مرجع مذكور وتحتاج إليه، بينما unten مطلقة.',
      ),
      c(
        'darunter',
        'darunter تعني «تحته» أو «بينها»، وunten موقع عام.',
      ),
    ],
    mistakes: [
      m(
        'Ich gehe zu unten.',
        'Ich gehe nach unten.',
        'للاتجاه إلى الأسفل نستخدم nach unten. unten موقع لا اتجاه.',
      ),
    ],
  },
  {
    id: 'ueberall',
    lemma: 'überall',
    group: 'place',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'في كل مكان',
    semantic:
      'تشير إلى شمول المكان أو انتشار الشيء في كل الأماكن، وقد تتسع مجازًا إلى كل المجالات.',
    syntax:
      'ظرف مكان أصلي لا يُقارن. يدل على كمية مكانية شاملة، لا على مكان واحد.',
    position:
      'في Mittelfeld شائع: Ich habe überall gesucht. أو في Vorfeld: Überall lagen Blätter.',
    scope:
      'كل مكان ممكن أو كل المجالات. للاتجاه نستخدم überallhin.',
    note: 'überall موقع، وüberallhin اتجاه. الفعل يحدد الصيغة.',
    senses: [
      s(
        'في كل مكان',
        'an allen Orten',
        'Überall war Schnee.',
        'كان الثلج في كل مكان.',
      ),
      s(
        'عند الجميع أو في كل المجالات',
        'allgemein verbreitet',
        'Der Film ist überall bekannt.',
        'الفيلم معروف في كل مكان.',
      ),
    ],
    structures: [
      t('überall + Verb', 'في كل مكان، مع الفعل المصرّف.'),
      t('überall, wo ...', 'في كل مكان حيث ...'),
      t('von überall', 'من كل مكان.'),
      t('fast überall', 'في كل مكان تقريبًا.'),
    ],
    contrasts: [
      c(
        'allerorts',
        'allerorts فصيحة وكتابية بمعنى «في كل الأماكن»، وüberall أكثر شيوعًا ويومية.',
      ),
      c(
        'überallhin',
        'überallhin اتجاه «إلى كل مكان»، وüberall موقع.',
      ),
    ],
    mistakes: [
      m(
        'Ich fahre nach überall.',
        'Ich fahre überallhin.',
        'überall موقع، وüberallhin اتجاه. لا نقول «nach überall» مع أفعال الحركة.',
      ),
    ],
  },
]
