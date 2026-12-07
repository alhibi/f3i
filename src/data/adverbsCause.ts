import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/** Causal connectives: the cause is in the previous clause, the result follows. */
export const GRUND_ADVERBIEN: Adverb[] = [
  {
    id: 'deshalb',
    lemma: 'deshalb',
    group: 'cause',
    level: 'A2',
    wordClass: 'adverb',
    gloss: 'لهذا أو لذلك، لإعلان النتيجة',
    semantic:
      'تربط نتيجة بما سبق. السبب مذكور قبلها، وهي تعلن أن الجملة التالية نتيجة له.',
    syntax:
      'ظرف ربط سببي (Konjunktionaladverb)، يشغل Vorfeld ويستدعي الفعل المصرّف في الموضع الثاني.',
    position:
      'في Vorfeld: Ich war krank, deshalb bin ich zu Hause. أو في Mittelfeld: Ich bin deshalb zu Hause.',
    scope:
      'تربط الجملة السابقة بالنتيجة. ليست أداة ربط تابعة مثل weil، ولا حرف عطف مثل denn.',
    cohesion:
      'deshalb تعلن النتيجة بعد سبب. ويمكن أن تعود على جملة سبب مع weil، لكن موضع الفعل في الرئيسية يظل محكومًا بالترتيب الألماني.',
    note: 'deshalb وdeswegen وdarum متقاربة جدًا. deshalb محايدة، وdeswegen أكثر شيوعًا في الكلام.',
    senses: [
      s(
        'لهذا السبب أو نتيجةً لذلك',
        'aus diesem Grund',
        'Es regnet, deshalb bleiben wir drinnen.',
        'إنها تمطر، لذلك نبقى في الداخل.',
      ),
      s(
        'لذلك في الاستنتاج',
        'folglich',
        'Er hat nicht gelernt; deshalb ist er durchgefallen.',
        'لم يدرس؛ لذلك رسب.',
      ),
    ],
    structures: [
      t('deshalb + Verb + Subjekt', 'deshalb ثم الفعل المصرّف ثم الفاعل.'),
      t('deshalb nicht', 'لهذا لا ...، مع النفي.'),
      t('genau deshalb', 'لهذا السبب بالضبط.'),
      t('deshalb ja', 'لهذا بالتحديد، في التأكيد.'),
    ],
    contrasts: [
      c(
        'weil',
        'weil أداة ربط تابعة تنهي الفعل (weil es regnet)، وdeshalb ظرف يبدأ النتيجة ويقلب الترتيب.',
      ),
      c(
        'deswegen',
        'deswegen قريبة جدًا، وأكثر شيوعًا في الكلام؛ deshalb محايدة وتصلح للكتابة.',
      ),
      c(
        'daher',
        'daher أكثر رسمية وتشير إلى نتيجة مستنتجة أو تالية، وdeshalb مباشرة وحيادية.',
      ),
    ],
    mistakes: [
      m(
        'Es regnet, deshalb wir bleiben drinnen.',
        'Es regnet, deshalb bleiben wir drinnen.',
        'عندما تشغل deshalb الموضع الأول في الجملة الرئيسية، يأتي الفعل المصرّف بعدها مباشرة.',
      ),
    ],
  },
  {
    id: 'daher',
    lemma: 'daher',
    group: 'cause',
    level: 'B1',
    wordClass: 'adverb',
    gloss: 'من ثم أو لهذا، لنتيجة مستنتجة',
    semantic:
      'تربط نتيجة أو استنتاجًا بما سبق، بنبرة أكثر رسمية. وقد تعني «من هناك» مكانيًا.',
    syntax:
      'ظرف ربط، يشغل Vorfeld ويأتي الفعل بعده. ليس حرف جر ولا أداة ربط تابعة.',
    position:
      'في Vorfeld شائع: Er war krank; daher kam er nicht. وفي Mittelfeld ممكن.',
    scope:
      'نتيجة مستنتجة أو تالية، وغالبًا منطقية. أقل عاطفة من deshalb.',
    cohesion:
      'daher تناسب النصوص التحليلية والاستنتاج. لا تخلطها بـda السببية التي تبدأ جملة تابعة وتنهي الفعل.',
    note: 'von daher تعني «من هذه الناحية/لهذا السبب» في الكلام اليومي.',
    senses: [
      s(
        'لهذا أو من ثم',
        'aus diesem Grund, folglich',
        'Die Preise steigen; daher kaufen viele später.',
        'الأسعار ترتفع؛ من ثم يؤجل كثيرون الشراء.',
      ),
      s(
        'من هناك (مكاني)',
        'von dort',
        'Der Wind kommt von daher.',
        'الريح تأتي من هناك.',
      ),
    ],
    structures: [
      t('daher + Verb', 'من ثم، مع الفعل المصرّف.'),
      t('von daher', 'من هذه الناحية، أو لهذا السبب.'),
      t('daher kommen', 'يأتي من هناك.'),
      t('daher rühren', 'ينشأ من ذلك.'),
    ],
    contrasts: [
      c(
        'deshalb',
        'deshalb سببية مباشرة وشائعة، وdaher أقرب إلى الاستنتاج الرسمي.',
      ),
      c(
        'darum',
        'darum كلامية وتعني «لهذا السبب»، وdaher أكثر رسمية.',
      ),
      c(
        'da',
        'da السببية أداة ربط تابعة (da es regnet, ...)، وdaher ظرف ربط يبدأ النتيجة.',
      ),
    ],
    mistakes: [
      m(
        'Daher es regnet, bleiben wir zu Hause.',
        'Es regnet; daher bleiben wir zu Hause.',
        'daher ليست أداة ربط تابعة. لا تبدأ جملة تابعة بالفعل في النهاية.',
      ),
    ],
  },
  {
    id: 'folglich',
    lemma: 'folglich',
    group: 'cause',
    level: 'B2',
    wordClass: 'adverb',
    gloss: 'وبالتالي، نتيجةً لذلك',
    semantic:
      'تعلن نتيجة منطقية تنتج عن المقدمات، بنبرة رسمية وأكاديمية.',
    syntax:
      'ظرف ربط، يشغل Vorfeld ويأتي الفعل بعده. لا يصنع جملة تابعة.',
    position:
      'في Vorfeld: Die Kosten steigen; folglich muss gespart werden. وفي Mittelfeld ممكن.',
    scope:
      'نتيجة استنتاجية أو رسمية. أقل شيوعًا في الكلام اليومي من deshalb.',
    cohesion:
      'folglich مناسبة للنصوص الأكاديمية والتحليلية حيث تُبنى النتيجة على مقدمات. في الكلام اليومي أفضل deshalb أو deswegen.',
    note: 'daraus folgt تركيب شائع في الاستدلال، ويعني «من ذلك يتبع».',
    senses: [
      s(
        'وبالتالي',
        'daraus ergibt sich',
        'Der Antrag ist unvollständig; folglich wird er abgelehnt.',
        'الطلب غير مكتمل؛ وبالتالي سيُرفض.',
      ),
      s(
        'نتيجةً لما سبق',
        'als Konsequenz',
        'Die Zahlen sinken; folglich ändern wir die Strategie.',
        'الأرقام تنخفض؛ من ثم نغيّر الاستراتيجية.',
      ),
    ],
    structures: [
      t('folglich + Verb', 'وبالتالي، مع الفعل المصرّف.'),
      t('folglich nicht', 'وبالتالي لا ...، مع النفي.'),
      t('daraus folgt', 'من ذلك يتبع، في الاستدلال.'),
    ],
    contrasts: [
      c(
        'deshalb',
        'deshalb محايدة ويومية، وfolglich منطقية ورسمية.',
      ),
      c(
        'also',
        'also استنتاجية أيضًا لكنها أكثر كلامية، وfolglich كتابية.',
      ),
    ],
    mistakes: [
      m(
        'Folglich, dass er krank war, blieb er zu Hause.',
        'Er war krank; folglich blieb er zu Hause.',
        'folglich ظرف ربط، لا أداة ربط تابعة تدخل عليها dass.',
      ),
    ],
  },
]
