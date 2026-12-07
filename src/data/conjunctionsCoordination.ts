import type { Conjunction } from '../lib/conjunctionTypes'

export const COORDINATING_CONJUNCTIONS: Conjunction[] = [
  {
    id: 'und',
    lemma: 'und',
    kind: 'coordinating',
    relation: 'additive',
    level: 'A1',
    gloss: 'و: ضمّ محايد بلا ترتيب ولا سبب',
    job: 'تجمع كلمتين أو مجموعتين أو جملتين مستقلتين في وحدة واحدة، من غير أن تُخضع إحداهما للأخرى.',
    logic: 'علاقة إضافة: المعطى الثاني يُضاف إلى الأول، لا ينفيه ولا يفسّره ولا يقيّده.',
    order: 'لا تشغل موقعًا داخل الجملة (Position 0)؛ الفعل المصرّف يبقى في الموضع الثاني في كل جملة.',
    punctuation: 'لا فاصلة بين كلمتين أو مجموعتين. بين جملتين رئيسيتين، الفاصلة قبل und جائزة وليست لازمة.',
    examples: [
      {
        de: 'Ich koche, und mein Bruder deckt den Tisch.',
        ar: 'أطبخ، وأخي يجهّز الطاولة.',
        order: 'الفعل ثانٍ في الجملتين',
      },
      {
        de: 'Wir kaufen Brot und Käse.',
        ar: 'نشتري خبزًا وجبنًا.',
        order: 'ربط كلمتين بلا فعل',
      },
    ],
    contrasts: [
      {
        other: 'außerdem',
        diff: 'außerdem ظرف ربط يشغل Vorfeld فينقلب الترتيب بعده، أما und فلا تشغل موقعًا ولا تغيّر ترتيب الفعل.',
        example: {
          de: 'Er ist klug, außerdem ist er fleißig.',
          ar: 'هو ذكي، بالإضافة إلى ذلك هو مجتهد.',
          order: 'بعد außerdem: الفعل ثانٍ',
        },
      },
      {
        other: 'sowohl … als auch',
        diff: 'sowohl … als auch تؤكد أن الطرفين على قدم المساواة، بينما und عطف محايد لا يسلّط الضوء على أحدهما.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich koche, und deckt mein Bruder den Tisch.',
        right: 'Ich koche, und mein Bruder deckt den Tisch.',
        why: 'und لا تسبب انقلابًا. الفاعل يأتي قبل الفعل، لأن الجملة الثانية رئيسية عادية.',
      },
    ],
  },
  {
    id: 'oder',
    lemma: 'oder',
    kind: 'coordinating',
    relation: 'alternative',
    level: 'A1',
    gloss: 'أو: بديل مفتوح',
    job: 'تعرض بديلًا أو أكثر، وقد تكون بين كلمتين أو بين جملتين كاملتين.',
    logic: 'علاقة تخيير: أحد الطرفين، أو احتمال مفتوح لا يشترط الحصر.',
    order: 'Position 0، والفعل المصرّف يبقى ثانيًا في كل جملة. لا تنقل الفعل إلى النهاية.',
    punctuation: 'الفاصلة قبل oder بين جملتين كاملتين جائزة وليست لازمة، ولا فاصلة بين كلمتين أو مجموعتين.',
    examples: [
      {
        de: 'Wir gehen ins Kino, oder wir bleiben zu Hause.',
        ar: 'نذهب إلى السينما، أو نبقى في البيت.',
        order: 'الفعل ثانٍ في الجملتين',
      },
      {
        de: 'Möchtest du Tee oder Kaffee?',
        ar: 'أتريد شايًا أم قهوة؟',
        order: 'ربط كلمتين في سؤال',
      },
    ],
    contrasts: [
      {
        other: 'entweder … oder',
        diff: 'entweder … oder تُبرز أن الاختيار حصري بين بديلين، أما oder وحدها فقد تترك الباب مفتوحًا لاحتمالات أخرى.',
        example: {
          de: 'Entweder wir fahren mit dem Zug, oder wir bleiben über Nacht.',
          ar: 'إما أن نسافر بالقطار أو نبقى ليلًا.',
          order: 'الفعل ثانٍ بعد كل نصف',
        },
      },
      {
        other: 'sonst',
        diff: 'sonst تعني «وإلا» وتقدّم نتيجة تحذيرية، أما oder فتعرض بديلًا لا نتيجة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe weder Zeit oder Geld.',
        right: 'Ich habe weder Zeit noch Geld.',
        why: 'نفي الطرفين معًا يحتاج weder … noch، لأن oder بعد النفي قد تُفهم كاختيار لا كنفي مزدوج.',
      },
    ],
  },
  {
    id: 'aber',
    lemma: 'aber',
    kind: 'coordinating',
    relation: 'adversative',
    level: 'A1',
    gloss: 'لكن: استدراك عام',
    job: 'تربط جملتين متكافئتين، وتُدخل تعارضًا أو تقييدًا على ما سبق.',
    logic: 'علاقة استدراك: الثاني يقيّد الأول أو يخالفه، من غير أن يلغيه بالكامل.',
    order: 'Position 0، والفعل المصرّف يبقى ثانيًا: ..., aber ich habe keine Zeit. لا تُرسل الفعل إلى النهاية.',
    punctuation: 'تُكتب فاصلة قبل aber الاستدراكية بين الجملتين، وكذلك بين صفتين متعارضتين مثل klein, aber stark.',
    examples: [
      {
        de: 'Ich möchte kommen, aber ich habe keine Zeit.',
        ar: 'أريد أن آتي، لكن ليس لدي وقت.',
        order: 'بعد aber: الفعل ثانٍ',
      },
      {
        de: 'Sie ist klein, aber sehr stark.',
        ar: 'هي صغيرة، لكنها قوية جدًا.',
        order: 'ربط خبرين بلا فعل جديد',
      },
    ],
    contrasts: [
      {
        other: 'sondern',
        diff: 'sondern تصحيح بعد نفي صريح: تلغي الأول وتضع البديل الصحيح. aber استدراك عام لا يشترط نفيًا.',
      },
      {
        other: 'allerdings',
        diff: 'allerdings ظرف ربط يمكن أن يبقى في الوسط بعد الفعل، أما aber فتبقى عند حدود الجملة ولا تنتقل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er ist nicht Lehrer, aber Arzt.',
        right: 'Er ist nicht Lehrer, sondern Arzt.',
        why: 'بعد نفي الهوية يأتي التصحيح بـ sondern، لأن الثاني ليس استدراكًا عامًا بل بديل عن الأول.',
      },
    ],
  },
  {
    id: 'sondern',
    lemma: 'sondern',
    kind: 'coordinating',
    relation: 'adversative',
    level: 'A2',
    gloss: 'بل: تصحيح بعد نفي',
    job: 'تصحّح معلومة سابقة منفية، وتضع البديل الصحيح مكانها.',
    logic: 'استدراك تصحيحي: النفي يلغي الأول، وsondern يثبت الثاني بدلًا منه.',
    order: 'Position 0، والفعل ثانٍ عند ربط الجمل. لا تبدأ بها جملة من غير نفي سابق.',
    punctuation: 'فاصلة قبلها عند ربط الجملتين، وتُكتب عادةً أيضًا بين الكلمتين المصحَّحتين: nicht Lehrer, sondern Arzt. ويسبقها نفي صريح مثل nicht أو kein أو nie، أو نفي ضمني واضح.',
    examples: [
      {
        de: 'Er ist nicht Lehrer, sondern Arzt.',
        ar: 'هو ليس مدرّسًا، بل طبيب.',
        order: 'بعد sondern: الفعل ثانٍ',
      },
      {
        de: 'Wir fahren nicht ans Meer, sondern in die Berge.',
        ar: 'لا نسافر إلى البحر، بل إلى الجبال.',
        order: 'تصحيح مجموعة منفية',
      },
    ],
    contrasts: [
      {
        other: 'aber',
        diff: 'aber تستدرك من غير نفي، أما sondern فتشترط نفيًا سابقًا وتصحّح به البديل.',
      },
      {
        other: 'nicht nur … sondern auch',
        diff: 'في nicht nur … sondern auch لا يُلغى الأول بل يُضاف إليه الثاني؛ sondern هنا ليست تصحيحًا بل توسيعًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das ist nicht rot, aber blau.',
        right: 'Das ist nicht rot, sondern blau.',
        why: 'اللون الثاني بديل عن الأول المنفي، لا استدراك عام، لذلك تحتاج sondern.',
      },
    ],
  },
  {
    id: 'denn',
    lemma: 'denn',
    kind: 'coordinating',
    relation: 'causal',
    level: 'A2',
    gloss: 'لأنّ: سبب في جملة مستقلة',
    job: 'تضيف سببًا للجملة السابقة في جملة ثانية مستقلة، من غير أن تجعل السبب جملة تابعة.',
    logic: 'سبب مباشر، لكن المتكلم يقدّمه كتفسير مستقل لا كتبعية نحوية للجملة الأولى.',
    order: 'Position 0، والفعل المصرّف يبقى ثانيًا: ..., denn ich bin krank. لا تصلح بعدها صيغة weil.',
    punctuation: 'فاصلة قبل denn وجوبًا بين الجملتين. وقد تأتي في بداية جملة تفسيرية بعد نقطة.',
    examples: [
      {
        de: 'Ich bleibe heute zu Hause, denn ich bin krank.',
        ar: 'أبقى في البيت اليوم، لأنني مريض.',
        order: 'بعد denn: الفعل ثانٍ',
      },
      {
        de: 'Wir nehmen den Bus, denn das Auto ist in der Werkstatt.',
        ar: 'نأخذ الحافلة، لأن السيارة في الورشة.',
        order: 'جملة مستقلة ثانية',
      },
    ],
    contrasts: [
      {
        other: 'weil',
        diff: 'weil تابعة تُرسل الفعل إلى النهاية، وdenn عاطفة تُبقي الفعل ثانيًا. المعنى قريب والتركيب مختلف.',
        example: {
          de: 'Er bleibt im Bett, weil er Fieber hat.',
          ar: 'يبقى في السرير لأن لديه حمى.',
          order: 'بعد weil: الفعل في النهاية',
        },
      },
      {
        other: 'deshalb',
        diff: 'deshalb تعبّر عن النتيجة لا السبب، وتشغل Vorfeld فيأتي الفعل بعدها ثانيًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich bleibe zu Hause, denn ich krank bin.',
        right: 'Ich bleibe zu Hause, denn ich bin krank.',
        why: 'denn لا تفرض ترتيب الجملة التابعة. الفعل يبقى في الموضع الثاني بعد الفاعل.',
      },
    ],
    note: 'denn لها أيضًا استعمال جسيمي في السؤال: Was ist denn los? وهناك استعمال أدبي قديم بمعنى «من» في المقارنة: besser denn je. لكنه ليس أداة الربط اليومية.',
  },
  {
    id: 'doch',
    lemma: 'doch',
    kind: 'coordinating',
    relation: 'adversative',
    level: 'B1',
    gloss: 'لكن: استدراك هادئ أو تصحيح توقّع',
    job: 'تربط جملتين متكافئتين، وتُدخل استدراكًا هادئًا أو تصحيحًا لافتراض سابق.',
    logic: 'استدراك: الثاني يقيّد الأول من غير أن يلغيه، وغالبًا يخالف توقعًا أو حكمًا سابقًا.',
    order: 'Position 0 والفعل ثانٍ عند ربط الجمل. وقد تكون جسيمًا داخل الجملة، مثل Komm doch!',
    punctuation: 'فاصلة قبلها بين الجملتين. لا فاصلة إذا كانت جسيمًا داخل الجملة.',
    examples: [
      {
        de: 'Ich habe es versucht, doch es hat nicht geklappt.',
        ar: 'حاولت، لكنها لم تنجح.',
        order: 'بعد doch: الفعل ثانٍ',
      },
      {
        de: 'Das Hotel war teuer, doch die Aussicht war es wert.',
        ar: 'كان الفندق غاليًا، لكن الإطلالة كانت تستحق.',
        order: 'استدراك بين جملتين',
      },
    ],
    contrasts: [
      {
        other: 'aber',
        diff: 'doch أخف وأكثر أدبية، وقد تكون جسيمًا في وسط الجملة؛ aber محايدة تقريبًا ولا تخرج عن وظيفة الربط.',
      },
      {
        other: 'jedoch',
        diff: 'jedoch ظرف ربط ينتقل إلى الوسط بعد الفعل، أما doch فتبقى في Position 0 عند ربط الجمل.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe es versucht, doch es nicht geklappt hat.',
        right: 'Ich habe es versucht, doch es hat nicht geklappt.',
        why: 'doch العاطفة لا تنقل الفعل إلى النهاية؛ الفعل المصرّف يبقى ثانيًا في الجملة.',
      },
    ],
    note: 'doch جسيم شائع في الكلام: Komm doch mit! هنا لا تربط جملتين، بل تلطّف الدعوة أو تصحّح توقعًا.',
  },
]
