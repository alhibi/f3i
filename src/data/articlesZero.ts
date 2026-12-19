import type { ArticleCategory } from '../lib/articleTypes'

export const ZERO_ARTICLE: ArticleCategory = {
  id: 'zero',
  de: 'Nullartikel',
  ar: 'حذف الأداة',
  short: 'بلا أداة',
  level: 'A2',
  gloss: 'لا أداة: الاسم يقف بلا أداة حين يكون جنساً أو كمية غير محددة أو اسماً علماً أو تعبيراً ثابتاً.',
  job: 'حذف الأداة ليس فراغاً. معناه «جنس الشيء» أو «كمية غير محددة» أو اسم علم. والصفتان بعده تأخذان النهاية القوية، لأن لا أداة تحمل علامة الجنس والعدد.',
  core: 'إذا لم توجد أداة، حملت الصفة علامة الجنس والعدد. وإذا لم توجد صفة، بقي الاسم وحده يحمل المعنى. لا تخلط بين حذف الأداة وحذف الاسم: الأول باب نحوي، والثاني ضمير.',
  intro:
    'المتعلم يبحث عن أداة لكل اسم، لكن الألمانية تترك بعض الأسماء بلا أداة عن قصد. الجمع غير المحدد، والمواد، والمهن، واللغات، والأعلام، وتعبيرات مثل zu Fuß وHunger haben: كلها بلا أداة. وحذف الأداة يغيّر المعنى أحياناً: Kaffee trinken ليس einen Kaffee trinken.',
  caseLogic:
    'الحالة تظهر على الصفة إن وجدت: guter Wein (Nominativ)، guten Wein (Akkusativ)، gutem Wein (Dativ)، guten Weines (Genitiv). وإذا لم توجد صفة، تظهر الحالة في الاسم نفسه حيث يمكن: Kindern (Dativ جمع)، Mannes (Genitiv).',
  agreement:
    'لا أداة تحمل الجنس، فالصفة هي التي تحمله في Nominativ وAkkusativ: guter Wein، gutes Bier، gute Milch. في الجمع تأخذ الصفة -e: gute Weine. هذا هو التصريف القوي، وسببه غياب الأداة.',
  position:
    'حيث كانت الأداة: لا شيء قبل الاسم، والصفة إن وجدت تأخذ النهاية القوية. لا تضع ein أو der في هذه المواضع، ولا تحذف الاسم نفسه.',
  use:
    'الجمع غير المحدد (Ich kaufe Äpfel)، والمواد والمفرد غير المعدود (Kaffee، Zeit، Geld)، والمهن والجنسيات والديانات كمحمول (Sie ist Ärztin)، واللغات (Deutsch)، والأسماء المجردة (Liebe، Angst)، والأعلام والبلدان المحايدة (Anna، Deutschland)، والتعبيرات الثابتة (zu Fuß، Hunger haben).',
  forms: [
    'Äpfel',
    'Kaffee',
    'Zeit',
    'Geld',
    'Ärztin',
    'Lehrer',
    'Deutscher',
    'Deutsch',
    'Angst',
    'Liebe',
    'Deutschland',
    'Schweiz',
    'zu Fuß',
    'nach Hause',
    'Hunger',
  ],
  tables: [
    {
      id: 'zero-contexts',
      title: 'متى تسقط الأداة؟',
      de: 'Nullartikel: Kontexte',
      columns: ['السياق', 'بأداة', 'بلا أداة', 'المعنى'],
      note:
        'السؤال ليس «هل أحذف الأداة؟» بل «هل الاسم جنس أو كمية غير محددة؟». إذا كان فرداً معروفاً، عادت الأداة. وإذا كان جمعاً غير محدد، اختفت.',
      rows: [
        {
          label: 'جمع غير محدد',
          cells: ['die Äpfel', 'Ich kaufe Äpfel.', 'بعض التفاح، لا كله.'],
          key: true,
        },
        {
          label: 'مادة / غير معدود',
          cells: ['der Kaffee', 'Ich trinke Kaffee.', 'المادة نفسها، لا فنجان معين.'],
        },
        {
          label: 'مهنة / دور',
          cells: ['der Lehrer', 'Sie ist Lehrerin.', 'المهنة كمحمول، لا شخص معروف.'],
        },
        {
          label: 'لغة',
          cells: ['das Deutsche', 'Sie spricht Deutsch.', 'اسم اللغة معرفاً، لا مهارة محددة.'],
        },
        {
          label: 'اسم مجرد',
          cells: ['die Liebe', 'Liebe ist Geduld.', 'المفهوم العام.'],
        },
        {
          label: 'اسم علم',
          cells: ['der Peter', 'Peter kommt.', 'الاسم نفسه يعرّف صاحبه.'],
        },
        {
          label: 'تعبير ثابت',
          cells: ['der Fuß', 'Ich gehe zu Fuß.', 'العبارة محفوظة بلا أداة.'],
        },
      ],
    },
    {
      id: 'zero-professions',
      title: 'المهن والجنسيات واللغات',
      de: 'Berufe, Nationalitäten, Sprachen',
      columns: ['السياق', 'الجملة', 'لماذا بلا أداة؟', 'الترجمة'],
      note:
        'المهنة والجنسية بعد sein/werden/als تأتي بلا أداة لأنها تصف دوراً لا فرداً معروفاً. أما اللغة فاسم بلا أداة في الاستعمال العادي. وإذا أضفت صفة، عادت الأداة أو ظهرت النهاية القوية: Sie ist eine gute Ärztin (بأداة وصفة) / Sie spricht gutes Deutsch (بلا أداة وصفة).',
      rows: [
        {
          label: 'مهنة',
          cells: ['Sie ist Ärztin.', 'محمول يصف المهنة.', 'هي طبيبة.'],
          key: true,
        },
        {
          label: 'مهنة',
          cells: ['Er ist Lehrer.', 'نفس القاعدة مع المذكر.', 'هو أستاذ.'],
        },
        {
          label: 'جنسية (اسم)',
          cells: [
            'Er ist Deutscher.',
            'اسم جنسية في المحمول، بلا أداة.',
            'هو ألماني.',
          ],
        },
        {
          label: 'جنسية (صفة)',
          cells: ['Er ist deutsch.', 'صفة لا اسم، فلا أداة أصلاً.', 'هو ألماني.'],
        },
        {
          label: 'لغة',
          cells: ['Sie spricht Deutsch.', 'اسم لغة بلا أداة.', 'هي تتحدث الألمانية.'],
        },
        {
          label: 'لغة + صفة',
          cells: [
            'Sie spricht gutes Deutsch.',
            'لا أداة، فالصفة تأخذ النهاية القوية.',
            'هي تتحدث الألمانية جيداً.',
          ],
        },
        {
          label: 'بعد als',
          cells: ['Er arbeitet als Lehrer.', 'als + مهنة بلا أداة.', 'يعمل أستاذاً.'],
        },
      ],
    },
    {
      id: 'zero-names',
      title: 'الأعلام والبلدان',
      de: 'Namen und Länder',
      columns: ['النوع', 'بلا أداة', 'بأداة', 'القاعدة'],
      note:
        'معظم البلدان والمدن محايدة وتستغني عن الأداة، ويُستخدم معها nach للاتجاه وin للمكان. البلدان المؤنثة والجمع والمذكّرة تحتاج أداة، ومعها in + الحالة، لا nach.',
      rows: [
        {
          label: 'أشخاص',
          cells: ['Anna kommt.', 'der junge Goethe', 'الأداة تعود عند التحديد بصفة أو لقب.'],
          key: true,
        },
        {
          label: 'بلدان محايدة',
          cells: ['Deutschland', 'das moderne Deutschland', 'بلا أداة عادةً؛ تأتي مع صفة.'],
        },
        {
          label: 'مدن',
          cells: ['Berlin', 'das Berlin der 1920er Jahre', 'بلا أداة عادةً.'],
        },
        {
          label: 'بلدان مؤنثة',
          cells: ['—', 'die Schweiz / in der Schweiz', 'مؤنثة، تأخذ الأداة دائماً.'],
        },
        {
          label: 'بلدان جمع',
          cells: ['—', 'die USA / in den USA', 'جمع، تأخذ الأداة دائماً.'],
        },
        {
          label: 'بلدان مذكرة',
          cells: ['—', 'der Iran / im Iran', 'مذكرة، تأخذ الأداة دائماً.'],
        },
      ],
    },
    {
      id: 'zero-fixed',
      title: 'تعبيرات ثابتة بلا أداة',
      de: 'Feste Ausdrücke',
      columns: ['التعبير', 'المعنى', 'ملاحظة'],
      note:
        'هذه العبارات تُحفظ كوحدة، لا كأداة محذوفة. إدخال أداة عليها يغيّر التعبير أو يجعله حرفياً غريباً: zu Fuß، لا mit dem Fuß بمعنى السير.',
      rows: [
        {
          label: 'zu Fuß',
          cells: ['سيراً على الأقدام', 'الاتجاه والوسيلة معاً.'],
          key: true,
        },
        { label: 'nach Hause', cells: ['إلى البيت', 'اتجاه.'] },
        { label: 'zu Hause', cells: ['في البيت', 'مكان.'] },
        { label: 'Rad fahren', cells: ['يركب الدراجة', 'نشاط، لا مركبة معينة.'] },
        { label: 'Sport machen', cells: ['يمارس الرياضة', 'نشاط عام.'] },
        { label: 'Klavier spielen', cells: ['يعزف البيانو', 'آلة موسيقية.'] },
        { label: 'Hunger haben', cells: ['يجوع', 'تعبير ثابت.'] },
        { label: 'Angst haben', cells: ['يخاف', 'تعبير ثابت.'] },
        { label: 'auf Deutsch', cells: ['بالألمانية', 'لغة بعد auf.'] },
        { label: 'ohne Grund', cells: ['بلا سبب', 'حرف جر + اسم بلا أداة.'] },
      ],
    },
    {
      id: 'zero-meaning',
      title: 'الأداة تغيّر المعنى',
      de: 'Artikel oder kein Artikel',
      columns: ['السياق', 'بلا أداة', 'بأداة', 'الفرق'],
      note:
        'حذف الأداة ليس أسلوباً محايداً دائماً. قد ينقل الاسم من المادة إلى الكمية، ومن المهنة إلى التقييم، ومن الشعور إلى حالة محددة. لذلك راجع المعنى قبل أن تحذف.',
      rows: [
        {
          label: 'مادة / كمية',
          cells: ['Kaffee trinken', 'einen Kaffee trinken', 'المادة مقابل فنجان واحد.'],
          key: true,
        },
        {
          label: 'طعام / شيء معين',
          cells: ['Fisch mögen', 'den Fisch mögen', 'الطعام مقابل سمكة معروفة.'],
        },
        {
          label: 'وقت / الوقت الكافي',
          cells: ['Zeit haben', 'die Zeit haben', 'وقت متاح مقابل الوقت الكافي أو المحدد.'],
        },
        {
          label: 'مهنة / تقييم',
          cells: ['Lehrer sein', 'ein Lehrer sein', 'المهنة مقابل فرد أو تقييم.'],
        },
        {
          label: 'شعور / خوف محدد',
          cells: ['Angst haben', 'eine Angst haben', 'الشعور مقابل خوف بعينه.'],
        },
        {
          label: 'جنس / فرد',
          cells: ['Hunde sind Haustiere.', 'Der Hund ist ein Haustier.', 'الجمع العام مقابل النوع كله.'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Ich kaufe Äpfel.',
      ar: 'أشتري تفاحاً.',
      focus: 'جمع غير محدد بلا أداة؛ لا نقول ein Äpfel ولا die Äpfel إن لم يكن معروفاً.',
    },
    {
      de: 'Ich trinke morgens Kaffee.',
      ar: 'أشرب القهوة صباحاً.',
      focus: 'مادة غير معدودة؛ الأداة تغيّرها إلى كمية: einen Kaffee.',
    },
    {
      de: 'Sie ist Ärztin.',
      ar: 'هي طبيبة.',
      focus: 'مهنة كمحمول بعد sein، بلا أداة.',
    },
    {
      de: 'Er ist Deutscher und spricht Englisch.',
      ar: 'هو ألماني ويتحدث الإنجليزية.',
      focus: 'جنسية كلقب، ولغة كلغة؛ كلتاهما بلا أداة.',
    },
    {
      de: 'Sie spricht gutes Deutsch.',
      ar: 'هي تتحدث الألمانية جيداً.',
      focus: 'لا أداة، فالصفة gutes تأخذ النهاية القوية.',
    },
    {
      de: 'Zeit ist Geld.',
      ar: 'الوقت مال.',
      focus: 'اسمان مجردان في حكمة عامة، بلا أداة.',
    },
    {
      de: 'Anna wohnt in Deutschland.',
      ar: 'آنا تسكن في ألمانيا.',
      focus: 'اسم علم وبلد محايد بلا أداة.',
    },
    {
      de: 'Wir fahren in die Schweiz.',
      ar: 'نسافر إلى سويسرا.',
      focus: 'استثناء: البلد مؤنث، فيأخذ die بعد in للاتجاه.',
    },
    {
      de: 'Ich gehe zu Fuß.',
      ar: 'أذهب سيراً.',
      focus: 'تعبير ثابت بلا أداة؛ لا نقول mit dem Fuß.',
    },
    {
      de: 'Ich habe Hunger.',
      ar: 'أنا جائع.',
      focus: 'تعبير ثابت؛ لا تدخل الأداة عليه في الاستعمال العادي.'
    },
    {
      de: 'Ich möchte einen Kaffee.',
      ar: 'أريد فنجان قهوة.',
      focus: 'الأداة هنا تعني فنجاناً واحداً، لا المادة.',
    },
  ],
  contrasts: [
    {
      other: 'Kaffee / einen Kaffee',
      diff: 'بلا أداة تعني المادة أو النشاط. مع ein تعني كمية واحدة، وغالباً فنجاناً. الترجمة العربية قد تفرّق بـ«قهوة» و«فنجان قهوة».',
      example: {
        de: 'Ich trinke Kaffee. / Ich trinke einen Kaffee.',
        ar: 'أشرب قهوة. / أشرب فنجان قهوة.',
        focus: 'المادة مقابل الكمية.',
      },
    },
    {
      other: 'Lehrer sein / ein Lehrer sein',
      diff: 'بلا أداة: المهنة. مع أداة: فرد من الفئة، أو تقييم، أو تقديم شخص. كلاهما صحيح، لكن المقام يختلف.',
      example: {
        de: 'Er ist Lehrer. / Er ist ein guter Lehrer.',
        ar: 'هو أستاذ. / هو أستاذ جيد.',
        focus: 'الأولى مهنة، والثانية تقييم بصفة.',
      },
    },
    {
      other: 'nach Deutschland / in die Schweiz',
      diff: 'البلدان المحايدة بلا أداة تأخذ nach للاتجاه. البلدان المؤنثة والجمع والمذكرة تأخذ in + Akkusativ، ولا تأخذ nach.',
      example: {
        de: 'Ich fahre nach Deutschland. / Ich fahre in die Schweiz.',
        ar: 'أسافر إلى ألمانيا. / أسافر إلى سويسرا.',
        focus: 'الفرق ليس في الاتجاه، بل في جنس البلد.',
      },
    },
    {
      other: 'Angst haben / die Angst',
      diff: 'Angst haben تعبير ثابت بلا أداة يعني «يخاف». die Angst اسم معرف أو جنس مجرد: Die Angst war groß. لا تخلط التعبير بالاسم.',
      example: {
        de: 'Ich habe Angst. / Die Angst war groß.',
        ar: 'أنا خائف. / كان الخوف كبيراً.',
        focus: 'تعبير فعلي مقابل اسم فاعل.',
      },
    },
    {
      other: 'Äpfel / keine Äpfel',
      diff: 'الجمع بلا أداة يثبت وجود بعض التفاح. ولا ينفيه إلا kein: keine Äpfel. لا تستخدم nicht وحدها لنفي الاسم.',
      example: {
        de: 'Ich habe Äpfel. / Ich habe keine Äpfel.',
        ar: 'لدي تفاح. / ليست لدي تفاحات.',
        focus: 'الإثبات بلا أداة، والنفي بأداة.',
      },
    },
    {
      other: 'Hunde sind Haustiere / Der Hund ist ein Haustier',
      diff: 'الجمع بلا أداة يعمّم بلا تحديد. والمفرد المعرّف يمثل النوع كله. والمعرّف بأداة نكرة يمثل أي فرد.',
      example: {
        de: 'Hunde sind Haustiere. / Der Hund ist ein Haustier. / Ein Hund ist ein Haustier.',
        ar: 'الكلاب حيوانات أليفة. / الكلب حيوان أليف. / كلب حيوان أليف.',
        focus: 'ثلاث درجات من التعميم، بثلاث أدوات مختلفة.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich trinke einen Wasser.',
      right: 'Ich trinke Wasser.',
      why: 'Wasser مادة غير معدودة، فلا تأخذ ein عادةً. ويمكن: ein Glas Wasser.',
    },
    {
      wrong: 'Ich fahre nach der Schweiz.',
      right: 'Ich fahre in die Schweiz.',
      why: 'Schweiz مؤنث، والبلدان المؤنثة تأخذ in + Akkusativ: in die Schweiz، لا nach.',
    },
    {
      wrong: 'Ich fahre mit dem Fuß.',
      right: 'Ich gehe zu Fuß.',
      why: 'التعبير الثابت zu Fuß لا يُبنى بحرف جر وأداة.',
    },
    {
      wrong: 'Ich gehe zu Hause.',
      right: 'Ich gehe nach Hause.',
      why: 'nach Hause للاتجاه، وzu Hause للمكان. الجملة الأولى تعني «أذهب في البيت»، وهي غير صحيحة هنا.',
    },
    {
      wrong: 'Ich habe ein Hunger.',
      right: 'Ich habe Hunger.',
      why: 'Hunger في هذا التعبير غير معدود وبلا أداة.',
    },
  ],
  pronoun: {
    kind: 'indefinite',
    title: 'ضمائر النكرة',
    reason:
      'حذف الأداة لا يحذف الاسم. إذا اختفى الاسم صار الكلام ضميراً: Ich habe keine. / Ich nehme welche. التفاصيل في عائلة النكرة.',
  },
}
