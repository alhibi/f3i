import type { PronounCategory } from '../lib/pronounTypes'

export const INDEFINITE_PRONOUN: PronounCategory = {
  id: 'indefinite',
  de: 'Indefinitpronomen',
  ar: 'الضمائر النكرة',
  short: 'نكرة',
  level: 'A2',
  gloss: 'شخص ما، شيء ما، لا أحد، كل شيء… ضمير لا يحدد هوية دقيقة.',
  job: 'يشير إلى شخص أو شيء غير محدد، أو إلى كمية/شمول. بعضه قابل للتصريف (jemand, jeder)، وبعضه ثابت الشكل (etwas, nichts, man). هو ليس أداة نكرة قبل اسم؛ أداة النكرة ein تبقى في باب أدوات التحديد.',
  core: 'man للعموم، jemand/niemand للأشخاص، etwas/nichts للأشياء، jeder/alle للشمول.',
  intro:
    'النكرة في الألمانية ليست كلمة واحدة. man يعمّم الفاعل، jemand يترك الهوية مفتوحة، etwas يترك الشيء مفتوحاً، nichts ينفي وجوده، jeder يوزّع الشمول على الأفراد. لا تخلط بين ein كأداة نكرة قبل اسم، وeiner كضمير منفصل بمعنى «واحد من…».',
  caseLogic:
    'jemand/niemand تتصرّف غالبًا: jemanden في Akkusativ، jemandem في Dativ، jemandes في Genitiv. ويجيز المعيار الشكل بلا نهاية (jemand/niemand) في Akkusativ وDativ أيضًا، خصوصًا في Akkusativ. jeder/jede/jedes تتصرّف بحسب الجنس والحالة. etwas/nichts لا تأخذان نهايات إعرابية. man نفسها في Nominativ فقط؛ وإذا احتجت مفعولاً عاماً استخدم einen/einem، أو jemanden/jemandem لشخص غير محدد. alles يأخذ allem في Dativ.',
  agreement:
    'man مفرد دائماً ويأخذ فعل الثالث المفرد، حتى لو كان المعنى جمعاً؛ وصيغ المفعول العام einen/einem لا تغيّر ذلك. jemand/niemand مفردان. jeder مفرد ويطابق جنس الاسم. alle/beide/viele/einige جمع، وأفعالها جمع. etwas/nichts مفردان محايدان.',
  position:
    'تقع في موضع الاسم: الفاعل أو المفعول. man نفسها لا تقع بعد حرف جر؛ للمعنى العام بعد حرف الجر استخدم einem (mit einem)، ولشخص غير محدد jemandem (mit jemandem). etwas/nichts تصلح بعد حروف الجر: mit etwas، ohne etwas.',
  determinerBoundary:
    'ein/eine قبل الاسم أداة نكرة؛ einer/eine/eines وحده ضمير. kein/keine قبل الاسم أداة نفي؛ keiner/keine/keines وحده ضمير. نهايات ein-words وجدولها في قسم الأدوات والمحددات.',
  forms: [
    'man',
    'jemand',
    'jemanden',
    'jemandem',
    'jemandes',
    'niemand',
    'niemanden',
    'niemandem',
    'niemandes',
    'etwas',
    'nichts',
    'alles',
    'allem',
    'jeder',
    'jede',
    'jedes',
    'jeden',
    'jedem',
    'alle',
    'allen',
    'aller',
    'beide',
    'beiden',
    'beider',
    'viele',
    'vielen',
    'vieler',
    'einige',
    'einigen',
    'einiger',
    'einer',
    'einen',
    'einem',
    'eines',
  ],
  tables: [
    {
      id: 'indefinite-common',
      title: 'الضمائر النكرة الشائعة',
      de: 'man, jemand, etwas, nichts',
      columns: ['الضمير', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
      note:
        'man نفسها في Nominativ فقط؛ لا نقول *mich man أو *mit man. للمفعول العام: einen/einem (Ich habe einen gesehen / mit einem). etwas/nichts لا تأخذان نهايات إعرابية، لكنهما تظهران بعد حروف الجر: mit etwas، ohne etwas. Genitiv jemandes/niemandes نادر. ويجيز Duden في Akkusativ وDativ الشكل بلا نهاية أيضًا: Ich habe niemand gesehen. alles في Dativ يتحول إلى allem.',
      rows: [
        {
          label: 'العموم',
          labelDe: 'man',
          cells: ['man', '—', '—', '—'],
          key: true,
        },
        {
          label: 'العموم (بدل المفعول)',
          labelDe: 'man → einen/einem',
          cells: ['—', 'einen', 'einem', '—'],
        },
        {
          label: 'شخص ما',
          labelDe: 'jemand',
          cells: ['jemand', 'jemanden', 'jemandem', 'jemandes'],
        },
        {
          label: 'لا أحد',
          labelDe: 'niemand',
          cells: ['niemand', 'niemanden', 'niemandem', 'niemandes'],
        },
        {
          label: 'شيء ما',
          labelDe: 'etwas',
          cells: ['etwas', 'etwas', 'etwas', '—'],
        },
        {
          label: 'لا شيء',
          labelDe: 'nichts',
          cells: ['nichts', 'nichts', 'nichts', '—'],
        },
        {
          label: 'كل شيء',
          labelDe: 'alles',
          cells: ['alles', 'alles', 'allem', '—'],
        },
      ],
    },
    {
      id: 'indefinite-jeder',
      title: 'jeder: كل فرد على حدة',
      de: 'jeder, jede, jedes',
      columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
      note:
        'jeder مفرد فقط، ويوزّع الشمول على الأفراد. لا جمع له في هذا الاستخدام؛ للجمع نستخدم alle. النهاية تتبع جنس الاسم: jeder Mann، jede Frau، jedes Kind.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['jeder', 'jede', 'jedes', '—'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['jeden', 'jede', 'jedes', '—'] },
        { label: 'Dativ', cells: ['jedem', 'jeder', 'jedem', '—'] },
        { label: 'Genitiv', cells: ['jedes', 'jeder', 'jedes', '—'] },
      ],
    },
    {
      id: 'indefinite-plural',
      title: 'alle / beide / viele: كلمات الجمع',
      de: 'alle, beide, viele, einige',
      columns: ['الحالة', 'alle', 'beide', 'viele', 'einige'],
      note:
        'هذه الصيغ تعمل ضمائر أو أدوات تحديد نكرة بحسب وجود الاسم بعدها. alle تعني الجميع، beide الاثنين، viele الكثيرين، einige بعضهم. wenige تتبع viele في النهاية.',
      rows: [
        {
          label: 'Nominativ',
          cells: ['alle', 'beide', 'viele', 'einige'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['alle', 'beide', 'viele', 'einige'] },
        { label: 'Dativ', cells: ['allen', 'beiden', 'vielen', 'einigen'] },
        { label: 'Genitiv', cells: ['aller', 'beider', 'vieler', 'einiger'] },
      ],
    },
  ],
  examples: [
    {
      de: 'Man kann hier gut essen.',
      ar: 'يمكن للمرء أن يأكل جيداً هنا.',
      focus: 'man فاعل عام مفرد؛ الفعل kann مفرد، والمعنى لا يخص شخصاً واحداً.',
    },
    {
      de: 'Jemand hat angerufen.',
      ar: 'شخص ما اتصل.',
      focus: 'jemand فاعل في Nominativ، والهوية مفتوحة.',
    },
    {
      de: 'Ich habe niemanden gesehen.',
      ar: 'لم أر أحداً.',
      focus: 'niemanden مفعول مباشر بعد sehen؛ Akkusativ.',
    },
    {
      de: 'Etwas stimmt nicht.',
      ar: 'هناك شيء ما غير صحيح.',
      focus: 'etwas فاعل محايد ثابت الشكل، لا نهاية له.',
    },
    {
      de: 'Nichts ist unmöglich.',
      ar: 'لا شيء مستحيل.',
      focus: 'nichts فاعل ثابت الشكل، والفعل ist مفرد.',
    },
    {
      de: 'Jeder kennt die Regel.',
      ar: 'كل شخص يعرف القاعدة.',
      focus: 'jeder مفرد مذكر في Nominativ؛ الفعل kennt مفرد.',
    },
    {
      de: 'Viele kommen später.',
      ar: 'كثيرون سيأتون لاحقاً.',
      focus: 'viele جمع؛ الفعل kommen جمع.',
    },
    {
      de: 'Einer von uns muss gehen.',
      ar: 'يجب أن يذهب واحد منا.',
      focus: 'einer ضمير نكرة منفصل مذكر في Nominativ؛ ليس أداة قبل اسم.',
    },
    {
      de: 'Beide kommen später.',
      ar: 'سيأتيان لاحقاً.',
      focus: 'beide جمع/مثنى، والفعل kommen جمع.',
    },
    {
      de: 'Einige warten draußen.',
      ar: 'بعضهم ينتظر في الخارج.',
      focus: 'einige جمع غير محدد، والفعل warten جمع.',
    },
  ],
  contrasts: [
    {
      other: 'man / du / Sie',
      diff: 'man يعمّم ولا يخاطب أحداً بعينه. du يخاطب مفرداً غير رسمي، وSie يخاطب رسمياً. لا تستبدل man بـSie في قاعدة عامة؛ سيغيّر ذلك الدرجة والمسافة.',
      example: {
        de: 'Man soll hier nicht rauchen. / Sie sollen hier nicht rauchen.',
        ar: 'لا ينبغي للمرء التدخين هنا. / لا ينبغي لكم التدخين هنا.',
        focus: 'قاعدة عامة مقابل مخاطبة أشخاص محددين.',
      },
    },
    {
      other: 'jemand / irgendwer',
      diff: 'jemand هو الصيغة المحايدة الشائعة لـ«شخص ما». irgendwer أكثر عفوية، وirgendjemand يزيد الإبهام والتوكيد على عدم التعيين. كلها تترك الهوية مفتوحة.',
      example: {
        de: 'Jemand hat geklopft. / Irgendwer hat geklopft.',
        ar: 'شخص ما طرق. / شخص ما طرق.',
        focus: 'المعنى متقارب، والدرجة الأسلوبية مختلفة.',
      },
    },
    {
      other: 'etwas / was',
      diff: 'etwas ضمير نكرة في جملة خبرية. was استفهامية أو موصولة. في المعيار المكتوب نستخدم etwas؛ was العامية شائعة في الخبر، لكنها ليست الخيار الرسمي.',
      example: {
        de: 'Ich habe etwas gesehen. / Was hast du gesehen?',
        ar: 'رأيت شيئاً. / ماذا رأيت؟',
        focus: 'خبر غير محدد مقابل سؤال.',
      },
    },
    {
      other: 'ein / einer',
      diff: 'ein قبل الاسم أداة نكرة، وeiner وحده ضمير بمعنى «واحد/أحدهم». Einer منفصل، لا يسبق اسماً.',
      example: {
        de: 'Ein Mann wartet. / Einer wartet.',
        ar: 'رجل ينتظر. / أحدهم ينتظر.',
        focus: 'أداة + اسم مقابل ضمير منفصل.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Ich habe man gesehen.',
      right: 'Ich habe jemanden gesehen.',
      why: 'man فاعل عام في Nominativ فقط. للمفعول العام نستخدم einen، ولشخص غير محدد jemanden.',
    },
    {
      wrong: 'Ich habe niemandem gesehen.',
      right: 'Ich habe niemanden gesehen.',
      why:
        'sehen يطلب Akkusativ، فيأتي niemanden لا niemandem. الشكل بلا نهاية (niemand) يجيزه Duden أيضًا في Akkusativ، لكن niemandem خطأ هنا لأنه Dativ.',
    },
    {
      wrong: 'Man können hier essen.',
      right: 'Man kann hier essen.',
      why: 'man مفرد دائماً، والفعل يأخذ صيغة الثالث المفرد.',
    },
    {
      wrong: 'Etwas Leute kommen.',
      right: 'Einige Leute kommen.',
      why: 'etwas لا تستخدم أداة جمع قبل اسم. للجمع نستخدم einige/viele/wenige.',
    },
    {
      wrong: 'Jeder Leute kennen die Regel.',
      right: 'Alle Leute kennen die Regel.',
      why: 'jeder مفرد ولا يسبق جمعاً. للجمع نستخدم alle.',
    },
    {
      wrong: 'Mit man kann das machen.',
      right: 'Mit einem kann man das machen.',
      why: 'man نفسها لا تقع بعد حرف جر. للمعنى العام بعد حرف الجر نستخدم einem؛ ولشخص غير محدد jemandem (Mit jemandem kann man das machen).',
    },
  ],
  related: [
    { kind: 'impersonal', reason: 'man هو الضمير العام الأكثر استخداماً في الإحالة غير الشخصية.' },
    { kind: 'interrogative', reason: 'wer/was يسألان عن الهوية التي تتركها النكرة مفتوحة.' },
    { kind: 'personal', reason: 'einer/keiner يقفان وحدهما حيث يقف الضمير الشخصي.' },
  ],
  articleLink:
    'ein/eine وkein/keine قبل الاسم أدوات تحديد ونفي. نهايات ein-words والفرق بينها وبين einer/keiner في قسم الأدوات والمحددات.',
}

export const RECIPROCAL_PRONOUN: PronounCategory = {
  id: 'reciprocal',
  de: 'Reziprokpronomen',
  ar: 'الضمائر المتبادلة',
  short: 'متبادلة',
  level: 'B1',
  gloss: 'بعضهم ببعض، كل منهم الآخر… ضمير يوزّع الفعل بين طرفين.',
  job: 'يدل على أن الفاعل الجمعي يمارس الفعل على أفراده بالتبادل: كل طرف فاعل وموضوع في الوقت نفسه. einander ثابت الشكل، وغالباً يتحد مع حرف الجر في كلمة واحدة: miteinander، füreinander؛ ohne يبقى منفصلاً.',
  core: 'einander لا يتصرف؛ حرف الجر يتحد معه، والفاعل يجب أن يكون جمعاً أو طرفين.',
  intro:
    'التبادل ليس مجرد انعكاس. في «هم يغسلون أنفسهم» قد يغسل كل واحد نفسه، وفي «هم يغسلون بعضهم» كل واحد يغسل الآخر. sich قد تحمل المعنيين، أما einander فتصرّح بالتبادل وتزيل الالتباس.',
  caseLogic:
    'einander لا يأخذ نهايات حالة. الحالة كلها في حرف الجر الذي يتحد معه: mit + einander = miteinander، für + einander = füreinander، von + einander = voneinander. إذا لم يوجد حرف جر، يبقى einander كما هو.',
  agreement:
    'يحتاج فاعلاً جمعاً أو طرفين صريحين على الأقل: wir، ihr، sie، die beiden. الفاعل المفرد لا يتبادل وحده؛ وإذا ذُكر الطرف الآخر صار الفاعل مركباً.',
  position:
    'يقع بعد الفعل المصرّف أو في نهاية المجموعة الفعلية. في الجملة التابعة يبقى قريباً من الفعل. معظم حروف الجر تندمج مع einander: miteinander، füreinander. ohne يبقى منفصلاً: ohne einander. لا تفصل ما هو مركب.',
  forms: [
    'einander',
    'miteinander',
    'voneinander',
    'füreinander',
    'aufeinander',
    'gegeneinander',
    'nebeneinander',
    'ohne einander',
  ],
  tables: [
    {
      id: 'reciprocal-patterns',
      title: 'einander مع حروف الجر',
      de: 'einander + Präposition',
      wrap: true,
      columns: ['الصيغة', 'المعنى', 'مثال'],
      note:
        'معظم حروف الجر تتحد مع einander في كلمة واحدة: miteinander، voneinander، füreinander. ohne يبقى منفصلاً: ohne einander. بعض التراكيب تغيّر المعنى بحسب الفعل: aufeinander warten (ينتظر بعضهم بعضاً)، aufeinander folgen (يتتابع).',
      rows: [
        {
          label: 'einander',
          cells: ['بعضهم / بعضاً', 'Sie helfen einander.'],
          key: true,
        },
        {
          label: 'miteinander',
          cells: ['مع بعضهم', 'Wir sprechen miteinander.'],
        },
        {
          label: 'voneinander',
          cells: ['من بعضهم / عن بعضهم', 'Sie lernen voneinander.'],
        },
        {
          label: 'füreinander',
          cells: ['لأجل بعضهم', 'Sie sorgen füreinander.'],
        },
        {
          label: 'aufeinander',
          cells: ['على بعضهم / بعد بعضهم', 'Sie warten aufeinander.'],
        },
        {
          label: 'gegeneinander',
          cells: ['ضد بعضهم', 'Sie spielen gegeneinander.'],
        },
        {
          label: 'nebeneinander',
          cells: ['جنباً إلى جنب', 'Sie sitzen nebeneinander.'],
        },
        {
          label: 'ohne einander',
          cells: ['بدون بعضهم', 'Sie können nicht ohne einander leben.'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Sie helfen einander.',
      ar: 'يساعدون بعضهم بعضاً.',
      focus: 'einander تبادل صريح؛ كل طرف يقدم المساعدة ويتلقاها.',
    },
    {
      de: 'Wir sprechen miteinander.',
      ar: 'نتحدث مع بعضنا.',
      focus: 'mit + einander اندمجا في miteinander؛ لا نقول mit einander في المعيار.',
    },
    {
      de: 'Die beiden vertrauen einander.',
      ar: 'يثق كل منهما بالآخر.',
      focus: 'فاعل مثنى؛ التبادل بين طرفين.',
    },
    {
      de: 'Sie haben sich füreinander entschieden.',
      ar: 'اختار كل منهما الآخر.',
      focus: 'sich انعكاسي، وfüreinander يوضح أن الاختيار متبادل.',
    },
    {
      de: 'Sie sehen sich jeden Tag.',
      ar: 'يرى كل منهما الآخر كل يوم.',
      focus: 'sich هنا متبادلة بحسب السياق، لا انعكاسية بمعنى «نفسه».',
    },
    {
      de: 'Die Ereignisse folgen aufeinander.',
      ar: 'تتتابع الأحداث.',
      focus: 'aufeinander مع folgen تعني التتابع، لا الجلوس فوق بعضهم.',
    },
  ],
  contrasts: [
    {
      other: 'sich / einander',
      diff: 'sich في الجمع قد تكون انعكاسية (كل واحد على نفسه) أو متبادلة (كل واحد على الآخر). einander تخصص التبادل وتزيل الالتباس.',
      example: {
        de: 'Sie waschen sich. / Sie waschen einander.',
        ar: 'يغسلون أنفسهم أو بعضهم. / يغسل كل منهم الآخر.',
        focus: 'sich تحتمل المعنيين؛ einander قاطعة.',
      },
    },
    {
      other: 'einander / gegenseitig',
      diff: 'einander ضمير، وgegenseitig صفة/ظرف بمعنى «متبادل». gegenseitig يصف العلاقة، ولا يحل محل المفعول بنفس الطريقة.',
      example: {
        de: 'Sie helfen einander. / Die Hilfe ist gegenseitig.',
        ar: 'يساعدون بعضهم. / المساعدة متبادلة.',
        focus: 'الأول مفعول متبادل، والثاني وصف للعلاقة.',
      },
    },
    {
      other: 'miteinander / mit sich',
      diff: 'miteinander = مع بعضهم. mit sich = مع نفسه/نفسها. الأول يحتاج طرفين، والثاني يعود على فاعل مفرد.',
      example: {
        de: 'Sie sprechen miteinander. / Er spricht mit sich.',
        ar: 'يتحدثون مع بعضهم. / يتحدث مع نفسه.',
        focus: 'تعدد الأطراف مقابل انعكاس على الفاعل.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Sie helfen sich einander.',
      right: 'Sie helfen einander. / Sie helfen sich.',
      why: 'لا نجمع ضميرين متبادلين في المفعول نفسه. اختر einander للتوضيح أو sich للانعكاس/التبادل.',
    },
    {
      wrong: 'Wir sprechen mit einander.',
      right: 'Wir sprechen miteinander.',
      why: 'المعيار يدمج حرف الجر مع einander: miteinander. الصيغة المفصولة أسلوب قديم/شعري.',
    },
    {
      wrong: 'Sie lieben einander sich.',
      right: 'Sie lieben einander.',
      why: 'einander وحدها تكفي للمعنى المتبادل؛ لا نضيف sich بعدها.',
    },
    {
      wrong: 'Er hilft einander.',
      right: 'Sie helfen einander.',
      why: 'einander تحتاج طرفين أو فاعلاً جمعاً؛ الفاعل المفرد لا يتبادل وحده.',
    },
  ],
  related: [
    { kind: 'reflexive', reason: 'sich وeinander يتداخلان في الجمع، والفرق في التوضيح.' },
    { kind: 'personal', reason: 'الفاعل الجمعي هو شرط التبادل.' },
    { kind: 'indefinite', reason: 'alle/beide تسبق غالباً فعلاً متبادلاً.' },
  ],
}

export const IMPERSONAL_PRONOUN: PronounCategory = {
  id: 'impersonal',
  de: 'Unpersönliche Referenz',
  ar: 'الإحالة غير الشخصية',
  short: 'غير شخصية',
  level: 'B1',
  gloss: 'es، man، Sie… عندما لا يكون الفاعل شخصاً محدداً، أو عندما نخاطب رسمياً.',
  job: 'تغطي هذه العائلة ثلاث أدوات مختلفة: es ينوب عن فاعل أو يشير إلى محتوى، man يعمّم الفاعل، وSie تخاطب شخصاً أو أشخاصاً بدرجة رسمية. تجتمع هنا لأنها تعيد ترتيب من يقوم بالفعل ومن يُخاطب.',
  core: 'es ينوب أو يشير، man يعمّم، Sie يخاطب رسمياً بصيغة الجمع.',
  intro:
    'ليست كل جملة ألمانية لها فاعل شخصي واضح. es قد تملأ مكان الفاعل للطقس أو الوقت أو الوجود، أو تمهد لجملة. man تجعل الفاعل «المرء» عموماً. Sie الرسمية تخاطبك أنت أو أنتم، لكنها تستعير صيغة الجمع الغائب. هذه ليست تفاصيل تجميلية؛ إنها تحدد من المسؤول عن الفعل ومن المخاطب.',
  caseLogic:
    'es قد تكون Nominativ (Es regnet) أو Akkusativ (Ich habe es gelesen). man نفسها في Nominativ فقط، وللمفعول العام einen/einem. Sie الرسمية تتصرّف كضمير شخصي: Sie (Nom/Akk)، Ihnen (Dat)، Ihrer (Gen)، وIhr صيغة الملكية الرسمية. es في es gibt ليست فاعلاً بالمعنى الدلالي، لكنها تملأ موضع الفاعل، والاسم بعدها في Akkusativ.',
  agreement:
    'es وman مفردان دائماً: Es regnet، Man kann. Sie الرسمية تأخذ فعل الجمع دائماً، حتى عند مخاطبة شخص واحد: Kommen Sie? أما sie الصغيرة فتعني هي أو هم/هن، وتأخذ الفعل بحسب العدد.',
  position:
    'es قد تتقدم أو تتأخر: Es regnet heute / Heute regnet es. man لا تتغير. Sie الرسمية تبقى كبيرة في أي موضع، ولا تختصر إلى du في السياق الرسمي. في السؤال تتقدم Sie: Können Sie…؟',
  forms: ['es', 'man', 'Sie', 'Ihnen', 'Ihr', 'Ihre', 'Ihrer', 'Ihres'],
  tables: [
    {
      id: 'impersonal-es',
      title: 'وظائف es',
      de: 'Funktionen von es',
      wrap: true,
      columns: ['الوظيفة', 'النمط', 'مثال', 'الترجمة'],
      note:
        'es ليست دائماً «هو/هي» لشيء محايد. في الطقس والوجود والمبني للمجهول تكون فاعلاً صورياً. في التمهيد تشير إلى جملة أو مصدر لاحق. مع أفعال مثل finden يظهر es عادةً قبل جملة dass: Ich finde es gut, dass …؛ وحذفه أسلوب غير رسمي. حدد الوظيفة أولاً، ثم ترجم.',
      rows: [
        {
          label: 'ضمير محايد',
          cells: ['يعود على اسم أو محتوى', 'Das Buch ist neu. Ich habe es gekauft.', 'اشتريته.'],
          key: true,
        },
        {
          label: 'فاعل صوري',
          cells: ['طقس / وقت / جو', 'Es regnet. Es ist kalt.', 'تمطر. الجو بارد.'],
        },
        {
          label: 'وجود',
          cells: ['es gibt + Akkusativ', 'Es gibt einen Park.', 'هناك حديقة.'],
        },
        {
          label: 'تمهيد',
          cells: ['جملة أو مصدر لاحق', 'Ich finde es gut, dass du kommst.', 'أجد أنه من الجيد أن تأتي.'],
        },
        {
          label: 'مبني للمجهول',
          cells: ['فاعل غير شخصي', 'Es wird viel gearbeitet.', 'يُعمل كثيراً.'],
        },
        {
          label: 'تعبير ثابت',
          cells: ['es geht / es handelt sich um', 'Es geht mir gut.', 'أنا بخير.'],
        },
      ],
    },
    {
      id: 'impersonal-address',
      title: 'man أم du أم ihr أم Sie؟',
      de: 'man und Anrede',
      wrap: true,
      columns: ['الصيغة', 'الوظيفة', 'التصريف', 'مثال'],
      note:
        'man تعمّم ولا تخاطب. du/ihr تخاطبان غير رسمي، وSie تخاطب رسمياً. Sie الرسمية تصلح لمفرد أو جمع، لكن الفعل يبقى جمعاً.',
      rows: [
        {
          label: 'العموم',
          labelDe: 'man',
          cells: ['فاعل عام', 'الثالث المفرد', 'Man kann hier parken.'],
          key: true,
        },
        {
          label: 'مفرد غير رسمي',
          labelDe: 'du',
          cells: ['مخاطب واحد', 'الثاني المفرد', 'Kannst du mir helfen?'],
        },
        {
          label: 'جمع غير رسمي',
          labelDe: 'ihr',
          cells: ['مخاطبون', 'الثاني الجمع', 'Könnt ihr mir helfen?'],
        },
        {
          label: 'رسمي',
          labelDe: 'Sie',
          cells: ['مخاطب أو مخاطبون', 'الثالث الجمع شكلاً', 'Können Sie mir helfen?'],
          key: true,
        },
      ],
    },
    {
      id: 'impersonal-sie',
      title: 'صيغة المخاطبة الرسمية Sie',
      de: 'Höflichkeitsform Sie',
      wrap: true,
      columns: ['الحالة', 'الصيغة', 'مثال'],
      note:
        'Sie الرسمية تُكتب كبيرة دائماً. الملكية الرسمية Ihr/Ihre/Ihres، وDativ Ihnen. لا تخلط بين Ihnen (لكم رسمياً) وihnen (لهم/لهن).',
      rows: [
        {
          label: 'Nominativ',
          cells: ['Sie', 'Sie kommen morgen.'],
          key: true,
        },
        { label: 'Akkusativ', cells: ['Sie', 'Ich sehe Sie.'] },
        { label: 'Dativ', cells: ['Ihnen', 'Ich helfe Ihnen.'] },
        {
          label: 'Genitiv',
          cells: ['Ihrer', 'Wir gedenken Ihrer.'],
        },
        {
          label: 'الملكية',
          cells: ['Ihr / Ihre / Ihres', 'Ihre Tasche steht dort.'],
        },
      ],
    },
  ],
  examples: [
    {
      de: 'Es regnet seit heute Morgen.',
      ar: 'تمطر منذ صباح اليوم.',
      focus: 'es فاعل صوري للطقس، لا يعود على اسم.',
    },
    {
      de: 'Das Buch ist neu. Ich habe es gelesen.',
      ar: 'الكتاب جديد. قرأته.',
      focus: 'es ضمير محايد يعود على Buch؛ مفعول مباشر.',
    },
    {
      de: 'Ich finde es wichtig, jeden Tag zu üben.',
      ar: 'أجد أنه من المهم أن أتمرن كل يوم.',
      focus: 'es تمهيد للمصدر jeden Tag zu üben؛ لا تُترجم «إياه».',
    },
    {
      de: 'Es wird hier viel gelacht.',
      ar: 'يُضحك كثيراً هنا.',
      focus: 'es في المبني للمجهول غير الشخصي؛ لا فاعل محدد.',
    },
    {
      de: 'Man soll nicht rauchen.',
      ar: 'لا ينبغي للمرء أن يدخن.',
      focus: 'man فاعل عام مفرد؛ الفعل soll مفرد.',
    },
    {
      de: 'Können Sie das bitte wiederholen?',
      ar: 'هل يمكنكم إعادة ذلك من فضلكم؟',
      focus: 'Sie رسمية + فعل جمع؛ تصلح لمفرد أو جمع.',
    },
    {
      de: 'Wie geht es Ihnen?',
      ar: 'كيف حالكم؟',
      focus: 'Ihnen Dativ رسمي؛ es في es geht تعبير ثابت.',
    },
    {
      de: 'Ihre Tasche steht dort.',
      ar: 'حقيبتكم هناك.',
      focus: 'Ihr/Ihre ملكية رسمية؛ الحرف I كبير للتمييز عن ihr.',
    },
  ],
  contrasts: [
    {
      other: 'es / das',
      diff: 'es ضمير محايد غير مشدّد، وقد يكون فاعلاً صورياً. das إشاري ويمكن أن يشير إلى جملة كاملة ويُشدَّد. في «Ich weiß es» و«Das weiß ich» يتقاربان، لكن das أكثر إشارة وتوكيداً.',
      example: {
        de: 'Ich weiß es. / Das weiß ich.',
        ar: 'أعرفه. / أعرف ذلك.',
        focus: 'es يعود على معلومة؛ das يشير إليها بتوكيد.',
      },
    },
    {
      other: 'man / Sie',
      diff: 'man قاعدة عامة لا تخاطب أحداً. Sie مخاطبة مباشرة رسمية. استبدال man بـSie يحوّل الحكم العام إلى التزام على المخاطب.',
      example: {
        de: 'Man darf hier nicht rauchen. / Sie dürfen hier nicht rauchen.',
        ar: 'لا يُسمح للمرء بالتدخين هنا. / لا يُسمح لكم بالتدخين هنا.',
        focus: 'عموم مقابل مخاطبة محددة.',
      },
    },
    {
      other: 'Sie / sie',
      diff: 'Sie الكبيرة مخاطبة رسمية بفعل جمع. sie الصغيرة هي/هم/هن. الحرف الأول قد يغيّر المرسل إليه تماماً.',
      example: {
        de: 'Kommen Sie? / Kommen sie?',
        ar: 'هل تحضرون؟ / هل يحضرون؟',
        focus: 'الرسمي مقابل الغائب الجمعي.',
      },
    },
    {
      other: 'es (ضمير) / es (صوري)',
      diff: 'ضمير es له مرجع اسمي ويمكن استبداله بالاسم. es الصوري لا يعود على شيء، ولا يمكن حذفه في بعض التراكيب. الاختبار: هل يوجد اسم سابق يعود عليه es؟',
      example: {
        de: 'Ich habe es gelesen. / Es regnet.',
        ar: 'قرأته. / تمطر.',
        focus: 'مرجع اسمي مقابل فاعل صوري.',
      },
    },
  ],
  mistakes: [
    {
      wrong: 'Es handelt sich ein Problem.',
      right: 'Es handelt sich um ein Problem.',
      why:
        'sich handeln تعبير ثابت يطلب um + Akkusativ. حذف um يترك الفعل بلا حرف الجر الذي يكمله.',
    },
    {
      wrong: 'Es gibt ein Park.',
      right: 'Es gibt einen Park.',
      why: 'es gibt يطلب Akkusativ؛ Park مذكر ← einen.',
    },
    {
      wrong: 'Man können hier parken.',
      right: 'Man kann hier parken.',
      why: 'man مفرد دائماً، والفعل الثالث المفرد.',
    },
    {
      wrong: 'Kannst Sie mir helfen?',
      right: 'Können Sie mir helfen?',
      why: 'Sie الرسمية تأخذ فعل الجمع können، لا kannst.',
    },
    {
      wrong: 'Wie geht es dich?',
      right: 'Wie geht es dir?',
      why: 'es geht + Dativ؛ dir لا dich.',
    },
    {
      wrong: 'Ich habe man gesehen.',
      right: 'Ich habe jemanden gesehen.',
      why: 'man نفسها لا تصلح مفعولاً؛ للمعنى العام استخدم einen، ولشخص غير محدد jemanden في Akkusativ.',
    },
  ],
  related: [
    { kind: 'personal', reason: 'es وSie لهما صيغ شخصية كاملة، وman بديل عام.' },
    { kind: 'indefinite', reason: 'man/jemand/niemand تتقاطع في العموم وعدم التحديد.' },
    { kind: 'reflexive', reason: 'الجمل غير الشخصية قد تحتاج sich، مثل es handelt sich um.' },
  ],
}
