import type { Adverb } from '../lib/adverbTypes'
import { c, m, s, t } from './adverbHelpers'

/** Sentence adverbs: the speaker's stance toward the whole proposition. */
export const SATZ_ADVERBIEN: Adverb[] = [
  {
    id: 'eigentlich',
    lemma: 'eigentlich',
    group: 'sentence',
    level: 'B1',
    wordClass: 'adjective-adverb',
    gloss: 'في الأصل أو في الحقيقة، أو «بالمناسبة» للتخفيف',
    semantic:
      'تعيد الشيء إلى حقيقته أو أصله، أو تخفف سؤالًا وملاحظة. قد تفيد «في الواقع» مع تحفظ.',
    syntax:
      'صفة تُستعمل ظرف جملة: die eigentliche Frage / Eigentlich wollte ich kommen. تتصرف قبل الاسم، ويمكن أن تعمل جسيم تخفيف في السؤال.',
    position:
      'في Vorfeld: Eigentlich wollte ich kommen. أو في Mittelfeld: Was machst du eigentlich?',
    scope:
      'نطاقها الجملة: تحفّظ أو مفاجأة أو سؤال مؤدب. ليست تصحيحًا حادًا مثل tatsächlich.',
    cohesion:
      'eigentlich تطرح توقعات سابقة أو تخفف السؤال. في المحادثة قد تقترب من الجسيم، لكنها تحتفظ بمعنى «في الأصل».',
    note: 'في «Was machst du eigentlich?» لا تضيف معلومة، بل تخفف السؤال وتجعله ودودًا؛ هنا تقترب من وظيفة الجسيم.',
    senses: [
      s(
        'في الأصل أو في الواقع',
        'ursprünglich, eigentlich',
        'Eigentlich wollte ich kommen, aber ich bin krank.',
        'في الأصل كنت أنوي المجيء، لكنني مريض.',
      ),
      s(
        'بالمناسبة، لتخفيف سؤال',
        'im Grunde, nebenbei gefragt',
        'Was machst du eigentlich gerade?',
        'ماذا تفعل بالمناسبة الآن؟',
      ),
      s(
        'في الحقيقة، تصحيح لطيف',
        'genau genommen',
        'Eigentlich hast du recht.',
        'في الحقيقة أنت محق.',
      ),
    ],
    structures: [
      t('eigentlich + Verb', 'في الأصل، مع الفعل المصرّف.'),
      t('eigentlich nicht', 'في الحقيقة لا ...'),
      t('was ... eigentlich', 'ماذا ... بالمناسبة، لتخفيف السؤال.'),
      t('eigentlich schon', 'في الأصل نعم، مع تحفظ.'),
    ],
    contrasts: [
      c(
        'tatsächlich',
        'tatsächlich تؤكد الواقع خلافًا للتوقع، وeigentlich تخفف أو تعيد إلى الأصل.',
      ),
      c(
        'überhaupt',
        'überhaupt تعني «أصلًا أو إجمالًا»، وeigentlich أقرب إلى «في الأصل/بالمناسبة».',
      ),
    ],
    mistakes: [
      m(
        'Eigentlich ich habe keine Zeit.',
        'Eigentlich habe ich keine Zeit.',
        'eigentlich في Vorfeld يستدعي الفعل المصرّف في الموضع الثاني قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'wahrscheinlich',
    lemma: 'wahrscheinlich',
    group: 'sentence',
    level: 'A2',
    wordClass: 'adjective-adverb',
    gloss: 'على الأرجح أو محتمل',
    semantic:
      'تعبّر عن احتمال مرتفع من غير يقين، وتؤطر المعلومة كلها.',
    syntax:
      'صفة تُستعمل ظرف جملة: die wahrscheinliche Lösung / Wahrscheinlich regnet es. تتصرف قبل الاسم، وتبقى بلا تصريف حين تؤطر الجملة.',
    position:
      'في Vorfeld: Wahrscheinlich kommt sie später. أو في Mittelfeld: Sie kommt wahrscheinlich später.',
    scope:
      'نطاقها الجملة أو المعلومة، لا الفعل وحده. سلم الاحتمال: vielleicht < vermutlich < wahrscheinlich.',
    cohesion:
      'wahrscheinlich تحدد درجة ثقة المتكلم، لا حقيقة الحدث. في النصوص التحليلية قد تحتاج مصدرًا أو دليلًا.',
    note: 'höchstwahrscheinlich ترفع الاحتمال إلى «على الأرجح للغاية».',
    senses: [
      s(
        'على الأرجح',
        'aller Wahrscheinlichkeit nach',
        'Wahrscheinlich regnet es morgen.',
        'على الأرجح ستمطر غدًا.',
      ),
      s(
        'محتمل أن، في التقدير',
        'vermutlich',
        'Das ist wahrscheinlich der beste Weg.',
        'هذا على الأرجح أفضل طريق.',
      ),
    ],
    structures: [
      t('wahrscheinlich + Verb', 'على الأرجح، مع الفعل المصرّف.'),
      t('wahrscheinlich nicht', 'على الأرجح لا ...'),
      t('höchstwahrscheinlich', 'على الأرجح للغاية.'),
      t('wahrscheinlich schon', 'على الأرجح نعم.'),
    ],
    contrasts: [
      c(
        'vermutlich',
        'vermutlich مبنية على استنتاج أو تخمين، وwahrscheinlich أعلى احتمالًا.',
      ),
      c(
        'vielleicht',
        'vielleicht احتمال أضعف وغير محسوم، وwahrscheinlich أقرب إلى «غالبًا».',
      ),
    ],
    mistakes: [
      m(
        'Wahrscheinlich ich komme.',
        'Wahrscheinlich komme ich.',
        'ظرف الجملة في Vorfeld يقلب الترتيب: الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'leider',
    lemma: 'leider',
    group: 'sentence',
    level: 'A1',
    wordClass: 'adverb',
    gloss: 'للأسف',
    semantic:
      'تعبّر عن أسف المتكلم تجاه المعلومة، وتؤطر الجملة عاطفيًا.',
    syntax:
      'ظرف جملة أصلي لا يُقارن. لا يوصف به اسم، ولا يتصرف.',
    position:
      'في Vorfeld: Leider kann ich nicht kommen. أو في Mittelfeld: Ich kann leider nicht kommen.',
    scope:
      'الموقف من المعلومة كلها، لا من فعل واحد. قد تخفف الرفض أو الخبر السيئ.',
    cohesion:
      'leider تضيف موقف المتكلم إلى الخبر، لا تربط سببًا بنتيجة. قد تمهد لاعتذار أو رفض مؤدب.',
    note: 'bedauerlicherweise أكثر رسمية، وleider هي اليومية.',
    senses: [
      s(
        'للأسف',
        'bedauerlicherweise',
        'Leider habe ich keine Zeit.',
        'للأسف ليس لدي وقت.',
      ),
      s(
        'للأسف، لتخفيف خبر سيئ',
        'unglücklicherweise',
        'Der Zug ist leider ausgefallen.',
        'للأسف أُلغي القطار.',
      ),
    ],
    structures: [
      t('leider + Verb', 'للأسف، مع الفعل المصرّف.'),
      t('leider nicht', 'للأسف لا ...'),
      t('aber leider', 'لكن للأسف.'),
      t('leider Gottes', 'للأسف الشديد، في الكلام العامي.'),
    ],
    contrasts: [
      c(
        'bedauerlicherweise',
        'bedauerlicherweise رسمية وكتابية، وleider يومية.',
      ),
      c(
        'schade',
        'schade تعليق مستقل («يا للأسف»)، وleider ظرف داخل الجملة.',
      ),
    ],
    mistakes: [
      m(
        'Leider ich kann nicht.',
        'Leider kann ich nicht.',
        'leider في Vorfeld يقلب الترتيب: الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
  {
    id: 'angeblich',
    lemma: 'angeblich',
    group: 'sentence',
    level: 'B1',
    wordClass: 'adjective-adverb',
    gloss: 'زعمًا أو بحسب الادعاء',
    semantic:
      'تنسب المعلومة إلى مصدر خارجي مع تشكيك ضمني، أو تفيد «المزعوم».',
    syntax:
      'صفة تُستعمل ظرف جملة إبلاغي: die angebliche Lösung / Angeblich ist der Plan geheim. تتصرف قبل الاسم، وتفصل المتكلم عن مسؤولية المعلومة.',
    position:
      'في Vorfeld: Angeblich ist der Plan geheim. أو في Mittelfeld: Der Plan ist angeblich geheim.',
    scope:
      'نطاقها المعلومة كلها. تضيف مسافة وتشكيكًا، ولا تعني «ظاهريًا» بالضرورة.',
    cohesion:
      'angeblich تنقل كلام الآخرين دون تبنّيه. في النصوص الإخبارية تميّز الادعاء عن الحقيقة المؤكدة.',
    note: 'لا تخلط angeblich (ادعاء شخص) مع scheinbar (يبدو كذلك وغالبًا ليس كذلك) أو offenbar (كما تدل الأدلة).',
    senses: [
      s(
        'زعمًا أو بحسب الادعاء',
        'wie behauptet wird',
        'Angeblich hat er das Geld zurückgezahlt.',
        'يُقال إنه أعاد المال.',
      ),
      s(
        'بحسب ما يقال',
        'wie es heißt',
        'Sie ist angeblich sehr reich.',
        'يُقال إنها غنية جدًا.',
      ),
    ],
    structures: [
      t('angeblich + Verb', 'زعمًا، مع الفعل المصرّف.'),
      t('angeblich nicht', 'زعمًا لا ...'),
      t('angeblich ja', 'زعمًا نعم.'),
      t('angeblich sollen', 'يُقال إن ...، مع الفعل المساعد sollen في نقل الكلام.'),
    ],
    contrasts: [
      c(
        'scheinbar',
        'scheinbar تعني «ظاهريًا/كما يبدو» وغالبًا تفيد «ليس كذلك»، وangeblich مصدرها ادعاء شخص.',
      ),
      c(
        'offenbar',
        'offenbar تعني «كما تدل الأدلة/كما يبدو»، وangeblich تنقل ادعاءً قد يكون غير صحيح.',
      ),
    ],
    mistakes: [
      m(
        'Angeblich ich habe es vergessen.',
        'Angeblich habe ich es vergessen.',
        'بعد angeblich في Vorfeld يأتي الفعل المصرّف قبل الفاعل.',
      ),
    ],
  },
]
