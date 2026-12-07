import type { Conjunction } from '../lib/conjunctionTypes'

export const DOUBLE_CONJUNCTIONS: Conjunction[] = [
  {
    id: 'entweder-oder',
    lemma: 'entweder … oder',
    kind: 'double',
    relation: 'alternative',
    level: 'A2',
    gloss: 'إما… أو: تخيير حصري',
    job: 'تطرح بديلين حصريين، وتجعل الاختيار بينهما صريحًا في الوحدة الأولى والثانية.',
    logic: 'علاقة تخيير حصري: أحد الطرفين، لا كلاهما معًا.',
    order: 'كل نصف في موضعه: entweder يفتح الوحدة الأولى، وoder يفتح الثانية. في الجمل، الفعل المصرّف ثانٍ بعد كل نصف.',
    punctuation: 'الفاصلة قبل oder جائزة وليست لازمة بين جملتين رئيسيتين مستقلتين؛ ولا فاصلة بين كلمتين أو مجموعتين.',
    pattern: 'entweder + [الوحدة الأولى] + oder + [الوحدة الثانية]',
    parts: ['entweder', 'oder'],
    examples: [
      {
        de: 'Entweder du kommst mit, oder du bleibst hier.',
        ar: 'إما أن تأتي معنا، أو تبقى هنا.',
        order: 'الفعل ثانٍ بعد كل نصف',
      },
      {
        de: 'Wir können entweder heute oder morgen fahren.',
        ar: 'يمكننا السفر إما اليوم أو غدًا.',
        order: 'نصفان داخل الجملة نفسها',
      },
    ],
    contrasts: [
      {
        other: 'oder',
        diff: 'oder وحدها تعرض بديلًا مفتوحًا؛ entweder … oder تؤكد أن الاختيار بين الطرفين المذكورين وحدهما.',
      },
      {
        other: 'sowohl … als auch',
        diff: 'sowohl … als auch تجمع الطرفين، أما entweder … oder فتفرّق بينهما.',
      },
    ],
    mistakes: [
      {
        wrong: 'Entweder du kommst mit, oder bleibst du hier.',
        right: 'Entweder du kommst mit, oder du bleibst hier.',
        why: 'oder لا تسبب انقلابًا في الجملة التابعة لها؛ الفاعل يبقى قبل الفعل.',
      },
    ],
    note: 'قد تُحذف entweder في الكلام السريع، لكن إبقاءها يمنع التباس البديل المفتوح.',
  },
  {
    id: 'weder-noch',
    lemma: 'weder … noch',
    kind: 'double',
    relation: 'additive',
    level: 'A2',
    gloss: 'لا… ولا: نفي مزدوج',
    job: 'تنفي طرفين معًا، وتصل بينهما بعلاقة إضافة سلبية.',
    logic: 'علاقة نفي مزدوج: لا الأول ولا الثاني. النفي موزّع على الطرفين.',
    order: 'weder في بداية الوحدة الأولى وnoch في بداية الثانية. الفعل ثانٍ في الجمل. وإذا كان الطرفان فاعلين مفردين، يجوز إفراد الفعل أو جمعه.',
    punctuation: 'لا فاصلة بين الكلمات أو المجموعات. وبين جملتين رئيسيتين مستقلتين الفاصلة قبل noch جائزة وليست لازمة.',
    pattern: 'weder + [الوحدة الأولى] + noch + [الوحدة الثانية]',
    parts: ['weder', 'noch'],
    examples: [
      {
        de: 'Ich habe weder Zeit noch Geld.',
        ar: 'ليس لدي وقت ولا مال.',
        order: 'نفي مفعولين، الفعل ثانٍ',
      },
      {
        de: 'Weder er noch sie war zu Hause.',
        ar: 'لم يكن هو ولا هي في البيت.',
        order: 'فاعلان منفيان، الفعل ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'nicht … oder',
        diff: 'nicht … oder تلتبس بين النفي والاختيار؛ weder … noch تنفي الطرفين معًا بوضوح.',
      },
      {
        other: 'sowohl … als auch',
        diff: 'sowohl … als auch هي النقيض الإيجابي: تثبت الطرفين بدل نفيهما.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe nicht weder Zeit noch Geld.',
        right: 'Ich habe weder Zeit noch Geld.',
        why: 'weder تحمل النفي في داخلها، فلا نضيف nicht قبلها. الجمع بين النفيين غير معياري.',
      },
    ],
    note: 'إذا كان الطرفان فاعلين مفردين، يجوز: Weder Peter noch Paul war/waren da. الإفراد هو المفضّل أسلوبيًا، والجمع شائع أيضًا.',
  },
  {
    id: 'sowohl-als-auch',
    lemma: 'sowohl … als auch',
    kind: 'double',
    relation: 'additive',
    level: 'B1',
    gloss: 'كلاهما معًا: إضافة مؤكدة',
    job: 'تؤكد إضافة طرفين على قدم المساواة، من غير ترجيح أحدهما.',
    logic: 'علاقة إضافة مؤكدة: الأول والثاني معًا، وكلاهما مشمول.',
    order: 'sowohl يفتح الوحدة الأولى وals auch الثانية. لا تغيّر ترتيب الفعل في الجملة الرئيسية.',
    punctuation: 'لا فاصلة بين الطرفين إذا كانا كلمتين أو مجموعتين. وبين جملتين رئيسيتين مستقلتين الفاصلة جائزة وليست لازمة.',
    pattern: 'sowohl + [الطرف الأول] + als auch + [الطرف الثاني]',
    parts: ['sowohl', 'als auch'],
    examples: [
      {
        de: 'Sowohl die Eltern als auch die Kinder waren begeistert.',
        ar: 'كان الآباء والأطفال متحمسين على حد سواء.',
        order: 'فاعل مركب، الفعل ثانٍ',
      },
      {
        de: 'Sie spricht sowohl Deutsch als auch Arabisch.',
        ar: 'تتحدث الألمانية والعربية على حد سواء.',
        order: 'مفعولان متساويان',
      },
    ],
    contrasts: [
      {
        other: 'und',
        diff: 'und عطف محايد؛ sowohl … als auch توكيد للمساواة والشمول.',
      },
      {
        other: 'nicht nur … sondern auch',
        diff: 'sowohl … als auch تضع الطرفين على قدم المساواة؛ nicht nur … sondern auch تسلّط الضوء على الثاني وتصعّد.',
      },
    ],
    mistakes: [
      {
        wrong: 'Sowohl die Eltern als auch die Kinder war begeistert.',
        right: 'Sowohl die Eltern als auch die Kinder waren begeistert.',
        why: 'الطرفان هنا جمعان (die Eltern / die Kinder)، فالفعل يأتي جمعًا. مع طرفين مفردين يُفضَّل الإفراد أسلوبيًا، والجمع جائز.',
      },
    ],
    note: 'يجوز sowohl … als auch وكذلك sowohl … wie auch؛ الأولى أكثر شيوعًا.',
  },
  {
    id: 'nicht-nur-sondern-auch',
    lemma: 'nicht nur … sondern auch',
    kind: 'double',
    relation: 'additive',
    level: 'B1',
    gloss: 'ليس فقط… بل أيضًا: إضافة تصاعدية',
    job: 'تضيف طرفًا ثانيًا أهم أو مفاجئًا بعد نفي الاقتصار على الأول.',
    logic: 'علاقة إضافة تصاعدية: ليس الأول فقط، بل الثاني أيضًا.',
    order: 'nicht nur يفتح الوحدة الأولى وsondern auch الثانية. عند ربط الجمل، sondern في Position 0 والفعل ثانٍ.',
    punctuation: 'فاصلة قبل sondern عند ربط الجمل، وتُكتب عادةً أيضًا في هذا التركيب بين الكلمات. ولا فاصلة داخل الطرف الواحد.',
    pattern: 'nicht nur + [الأول] + sondern auch + [الثاني]',
    parts: ['nicht nur', 'sondern auch'],
    examples: [
      {
        de: 'Er spricht nicht nur Deutsch, sondern auch Arabisch.',
        ar: 'يتحدث ليس الألمانية فقط، بل العربية أيضًا.',
        order: 'الفعل ثانٍ، ثم sondern auch',
      },
      {
        de: 'Nicht nur die Schüler, sondern auch die Lehrer freuten sich.',
        ar: 'لم يفرح الطلاب فقط، بل المعلمون أيضًا.',
        order: 'فاعلان، الفعل ثانٍ',
      },
    ],
    contrasts: [
      {
        other: 'sowohl … als auch',
        diff: 'sowohl … als auch إضافة متساوية؛ nicht nur … sondern auch تصعيد يرجّح الثاني.',
      },
      {
        other: 'aber',
        diff: 'sondern يأتي بعد نفي أو اقتصار؛ aber استدراك عام لا يشترط نفيًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er spricht nicht nur Deutsch, aber auch Arabisch.',
        right: 'Er spricht nicht nur Deutsch, sondern auch Arabisch.',
        why: 'بعد nicht nur يأتي sondern auch لا aber auch، لأن الثاني امتداد للأول لا استدراك عليه.',
      },
    ],
    note: 'يمكن أن تقع nicht nur قبل الفاعل أو المفعول بحسب ما تريد إبرازه: Nicht nur die Schüler, sondern auch die Lehrer freuten sich. والأوضح عادةً أن تفتح الوحدة الأولى.',
  },
  {
    id: 'je-desto',
    lemma: 'je … desto',
    kind: 'double',
    relation: 'comparative',
    level: 'B2',
    gloss: 'كلما… كلما: تناسب متوازٍ',
    job: 'تربط زيادة في جملة بزيادة موازية في جملة أخرى.',
    logic: 'علاقة تناسب: بقدر ما يزيد الأول، يزيد الثاني أو ينقص.',
    order: 'je في بداية الجملة التابعة والفعل في نهايتها؛ desto في بداية الرئيسية والفعل ثانٍ بعد الصفة المقارنة: Je mehr ich lerne, desto besser verstehe ich.',
    punctuation: 'فاصلة بين الجملتين دائمًا. ولا فاصلة داخل كل شق بين je/desto والصفة.',
    pattern: 'je + [صفة مقارنة] + ... + الفعل، desto + [صفة مقارنة] + الفعل + ...',
    parts: ['je', 'desto'],
    examples: [
      {
        de: 'Je mehr ich übe, desto sicherer werde ich.',
        ar: 'كلما تمرنت أكثر، ازددت ثقة.',
        order: 'je: الفعل في النهاية، desto: الفعل ثانٍ',
      },
      {
        de: 'Je länger wir warten, desto teurer wird es.',
        ar: 'كلما انتظرنا أطول، صار الثمن أغلى.',
        order: 'شقان: تابعة ثم رئيسية',
      },
    ],
    contrasts: [
      {
        other: 'umso',
        diff: 'umso بديل لـdesto بالمعنى نفسه: Je mehr, umso besser. الفرق أسلوبي لا نحوي.',
      },
      {
        other: 'je … je',
        diff: 'je … je تظهر في بعض اللهجات والأساليب غير الرسمية، لكن je … desto هي الصيغة المعيارية.',
      },
    ],
    mistakes: [
      {
        wrong: 'Je mehr ich lerne, desto ich besser verstehe.',
        right: 'Je mehr ich lerne, desto besser verstehe ich.',
        why: 'بعد desto + الصفة المقارنة يأتي الفعل المصرّف مباشرة (الموضع الثاني في الرئيسية).',
      },
    ],
    note: 'je هنا ليست حرف الجر بمعنى «لكل» (je Person). التركيب المزدوج يوزّع المقارنة على جملتين.',
  },
  {
    id: 'zwar-aber',
    lemma: 'zwar … aber',
    kind: 'double',
    relation: 'adversative',
    level: 'B1',
    gloss: 'صحيح أنّ… لكن: إقرار ثم استدراك',
    job: 'تقرّ بصحة الأول ثم تقيّده أو تعارضه بالثاني.',
    logic: 'علاقة تنازل واستدراك: نعم الأول، لكن الثاني يحدّ منه أو يخالفه.',
    order: 'zwar يفتح الجملة الأولى أو يأتي بعد الفعل، وaber في Position 0 مع فعل ثانٍ في الجملة الثانية.',
    punctuation: 'فاصلة قبل aber بين الجملتين.',
    pattern: 'zwar + [الجملة الأولى] + aber + [الجملة الثانية]',
    parts: ['zwar', 'aber'],
    examples: [
      {
        de: 'Zwar ist das Auto teuer, aber es ist sehr sicher.',
        ar: 'السيارة غالية، لكنها آمنة جدًا.',
        order: 'zwar أولًا، aber والفعل ثانٍ',
      },
      {
        de: 'Er ist zwar jung, aber sehr erfahren.',
        ar: 'هو شاب، لكنه ذو خبرة كبيرة.',
        order: 'zwar في الوسط، aber في الثانية',
      },
    ],
    contrasts: [
      {
        other: 'obwohl',
        diff: 'obwohl تابعة تُخضع الفعل؛ zwar … aber جملتان متكافئتان لا تبعية بينهما.',
      },
      {
        other: 'einerseits … andererseits',
        diff: 'einerseits … andererseits توازن بين وجهين؛ zwar … aber تقرّ ثم تستدرك.',
      },
    ],
    mistakes: [
      {
        wrong: 'Zwar das Auto ist teuer, aber es ist sicher.',
        right: 'Zwar ist das Auto teuer, aber es ist sicher.',
        why: 'إذا وقع zwar في Vorfeld، يأتي الفعل المصرّف بعده مباشرة. لا تترك الفاعل قبل الفعل.',
      },
    ],
    note: 'zwar يمكن أن يبقى في الوسط: Das Auto ist zwar teuer, aber sicher. عندها لا يشغل Vorfeld ولا يسبب انقلابًا.',
  },
  {
    id: 'einerseits-andererseits',
    lemma: 'einerseits … andererseits',
    kind: 'double',
    relation: 'adversative',
    level: 'B1',
    gloss: 'من جهة… ومن جهة أخرى: تقابل وجهين',
    job: 'تعرض وجهين أو تقييمين متقابلين للموضوع نفسه.',
    logic: 'علاقة تقابل وتعدد زوايا: من جهة… ومن جهة أخرى.',
    order: 'كلاهما ظرفا ربط: يحتلان Vorfeld فيأتي الفعل ثانيًا، أو يبقيان في الوسط. لا يفرضان ترتيبًا تابعًا.',
    punctuation: 'فاصلة بين الجملتين. وإذا وقع الظرفان في الوسط، لا فاصلة إضافية.',
    pattern: 'einerseits + [الجملة الأولى] + andererseits + [الجملة الثانية]',
    parts: ['einerseits', 'andererseits'],
    examples: [
      {
        de: 'Einerseits ist das Angebot günstig, andererseits ist die Qualität schlecht.',
        ar: 'من جهة، العرض رخيص، ومن جهة أخرى، الجودة سيئة.',
        order: 'كلاهما في Vorfeld، الفعل ثانٍ',
      },
      {
        de: 'Sie ist einerseits streng, andererseits sehr gerecht.',
        ar: 'هي من جهة صارمة، ومن جهة أخرى عادلة جدًا.',
        order: 'ظرفان في وسط الجملة',
      },
    ],
    contrasts: [
      {
        other: 'zwar … aber',
        diff: 'zwar … aber تقرّ ثم تستدرك؛ einerseits … andererseits تعرض وجهين متوازيين بلا ترجيح.',
      },
      {
        other: 'teils … teils',
        diff: 'teils … teils تقسّم الحالات أو الأجزاء؛ einerseits … andererseits تقابل تقييمين.',
      },
    ],
    mistakes: [
      {
        wrong: 'Einerseits ist das Angebot günstig, andererseits die Qualität ist schlecht.',
        right: 'Einerseits ist das Angebot günstig, andererseits ist die Qualität schlecht.',
        why: 'andererseits في Vorfeld يليه الفعل المصرّف مباشرة.',
      },
    ],
    note: 'هذان النصفان ظرفا ربط لا أداة ربط بالمعنى الضيق. لذلك يدخلان في مقارنة Konjunktion/Konjunktionaladverb، لكنهما يعملان كزوج.',
  },
]
