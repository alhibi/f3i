import type { EncyclopediaEntry } from '../lib/encyclopediaTypes'

/**
 * Six entries where the encyclopedia was thin: the shop notice that ends a
 * return, drizzle, the idiom for heavy rain, a hiking trail, a performance
 * and sharing a message. Each dialogue actually uses its headword, so the
 * entry cannot be swapped with any other phrase from the same situation.
 */
export const EXTRA_ENTRIES: EncyclopediaEntry[] = [
  {
    id: 'fixed-umtausch-ausgeschlossen',
    type: 'fixed',
    de: 'Umtausch ausgeschlossen',
    ar: 'لا يُسمح بالاستبدال',
    function:
      'تنبيه مكتوب قبل الشراء أو بعده بأن القطعة لا تُستبدل ولا تُرد، وغالبًا يظهر مع التخفيضات.',
    situations: ['شراء قطعة مخفّضة', 'قراءة الإيصال بعد الشراء'],
    register: 'formal',
    tone: 'حاسم ومحايد، بلا اعتذار',
    level: 'A2',
    domains: ['shopping', 'clothing'],
    grammar:
      'عبارة اسمية بلا فعل: Umtausch فاعل مرفوع في صيغة مختصرة، وausgeschlossen اسم مفعول في آخرها. تُكتب على لوحة أو إيصال، لا تُنطق كجملة حوارية كاملة.',
    fixed:
      'تبقى العبارة كاملة بهذا الترتيب. «Kein Umtausch» مفهومة لكنها أقل رسمية، و«Umtausch nicht möglich» صيغة لوحة لا نص قانوني.',
    variants: [
      {
        form: 'Kein Umtausch möglich',
        note: 'أكثر مباشرة، شائعة على اللوحات الصغيرة.',
      },
    ],
    examples: [
      {
        de: 'Auf dem Kassenbon steht: Umtausch ausgeschlossen.',
        ar: 'على الإيصال مكتوب: لا يُسمح بالاستبدال.',
      },
      {
        de: 'Bei reduzierter Ware ist der Umtausch oft ausgeschlossen.',
        ar: 'في البضاعة المخفّضة يكون الاستبدال ممنوعًا غالبًا.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Ist diese Jacke reduziert?',
        ar: 'هل هذه السترة مخفّضة؟',
      },
      {
        speaker: 'B',
        de: 'Ja, und deshalb steht hier: Umtausch ausgeschlossen.',
        ar: 'نعم، ولهذا مكتوب هنا: لا يُسمح بالاستبدال.',
      },
    ],
    tags: ['استبدال', 'ملابس', 'شراء', 'إيصال'],
  },
  {
    id: 'word-nieselregen',
    type: 'word',
    de: 'der Nieselregen',
    ar: 'رذاذ مطر خفيف',
    function:
      'يصف مطرًا ناعمًا متواصلًا يبلّل ببطء ولا يمنع الخروج، بخلاف المطر الغزير.',
    situations: ['طقس خريفي', 'انتظار الباص', 'وصف يوم رمادي'],
    register: 'neutral',
    tone: 'وصفي وهادئ',
    level: 'A2',
    domains: ['weather', 'nature'],
    grammar:
      'مذكر: der Nieselregen، des Nieselregens. الجمع نادر. الفعل غير شخصي: es nieselt، وليس «ich niesele».',
    fixed:
      'Nieselregen اسم مركّب من Niesel + Regen؛ لا يُفصل. للحديث عن الشدة استخدم «leichter Regen» أو «Sprühregen» الإقليمية.',
    variants: [
      {
        form: 'es nieselt',
        note: 'الفعل غير الشخصي: «إنها تُمطر رذاذًا خفيفًا».',
      },
    ],
    examples: [
      {
        de: 'Bei Nieselregen brauche ich keinen Schirm.',
        ar: 'في الرذاذ الخفيف لا أحتاج مظلة.',
      },
      {
        de: 'Im Nieselregen wirkt die Stadt grau und still.',
        ar: 'تحت الرذاذ تبدو المدينة رمادية وهادئة.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Regnet es stark? Soll ich einen Schirm mitnehmen?',
        ar: 'هل تمطر بغزارة؟ هل آخذ مظلة؟',
      },
      {
        speaker: 'B',
        de: 'Nein, nur Nieselregen. Eine Jacke reicht.',
        ar: 'لا، مجرد رذاذ خفيف. سترة تكفي.',
      },
    ],
    tags: ['طقس', 'مطر', 'خريف'],
  },
  {
    id: 'idiom-bindfaeden',
    type: 'idiom',
    de: 'Es regnet Bindfäden',
    ar: 'إنها تمطر بغزارة',
    literal: 'المطر ينزل مثل الخيوط',
    function:
      'مبالغة ودّية عن مطر غزير مستمر، تُقال عند تأجيل خطة أو التعليق على الطقس.',
    situations: ['تعطّل نزهة', 'حديث قصير عن الطقس'],
    register: 'colloquial',
    tone: 'خفيف ومازح',
    level: 'B1',
    domains: ['weather', 'everyday'],
    grammar:
      'جملة كاملة: es فاعل صوري، regnet فعل، Bindfäden جمع منصوب. تُستعمل في الحاضر غالبًا، ولا تُحوّل إلى فاعل شخصي.',
    fixed:
      'تبقى Bindfäden جمعًا: لا يُقال «ein Bindfaden regnet». لا تُستعمل لوصف الرذاذ الخفيف.',
    variants: [
      {
        form: 'Es schüttet wie aus Eimern',
        note: 'صورة أقوى وأكثرية في الكلام اليومي.',
      },
    ],
    examples: [
      {
        de: 'Es regnet Bindfäden, wir bleiben heute drinnen.',
        ar: 'إنها تمطر بغزارة، سنبقى في الداخل اليوم.',
      },
      {
        de: 'Wir warten lieber, es regnet Bindfäden.',
        ar: 'نفضّل الانتظار، فالمطر غزير.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Kommst du mit dem Fahrrad?',
        ar: 'هل ستأتي بالدراجة؟',
      },
      {
        speaker: 'B',
        de: 'Bei dem Wetter? Es regnet Bindfäden!',
        ar: 'في هذا الطقس؟ إنها تمطر بغزارة!',
      },
    ],
    tags: ['طقس', 'مطر', 'تعبير اصطلاحي'],
  },
  {
    id: 'word-wanderweg',
    type: 'word',
    de: 'der Wanderweg',
    ar: 'مسار مشي',
    function:
      'طريق مُعلَّم للمشي في الطبيعة أو بين القرى، يظهر على الخرائط واللوحات.',
    situations: ['رحلة في الطبيعة', 'قراءة خريطة', 'سؤال عن طريق'],
    register: 'neutral',
    tone: 'عملي ووصفي',
    level: 'A2',
    domains: ['nature', 'leisure', 'travel'],
    grammar:
      'مذكر: der Wanderweg، des Wanderwegs، الجمع die Wanderwege. يأتي غالبًا مع folgen + Dativ و markiert.',
    fixed:
      'Wanderweg طريق مُعدّ للمشي؛ «Spazierweg» أقصر وداخل المدينة، و«Fußweg» مجرد ممر للمشاة.',
    variants: [
      {
        form: 'der Wanderpfad',
        note: 'مسار أضيق وأكثر وعورة، أقل تخطيطًا.',
      },
    ],
    examples: [
      {
        de: 'Der Wanderweg ist gut markiert.',
        ar: 'المسار معلَّم جيدًا.',
      },
      {
        de: 'Wir haben den Wanderweg am Fluss verlassen.',
        ar: 'تركنا مسار المشي عند النهر.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Wie kommen wir am schnellsten zum See?',
        ar: 'كيف نصل إلى البحيرة بأسرع طريق؟',
      },
      {
        speaker: 'B',
        de: 'Folgen Sie dem Wanderweg bis zur Brücke.',
        ar: 'اتبع مسار المشي حتى الجسر.',
      },
    ],
    tags: ['طبيعة', 'مشي', 'سفر'],
  },
  {
    id: 'word-auffuehrung',
    type: 'word',
    de: 'die Aufführung',
    ar: 'عرض مسرحي أو موسيقي',
    function:
      'تشير إلى حدث فني يُقدَّم أمام جمهور في وقت محدد: مسرحية، أوبرا، حفل راقص.',
    situations: ['حجز تذاكر مسرح', 'برنامج ثقافي', 'لقاء بعد العرض'],
    register: 'neutral',
    tone: 'ثقافي ورسمي قليلًا',
    level: 'B1',
    domains: ['culture', 'leisure'],
    grammar:
      'مؤنث: die Aufführung، الجمع die Aufführungen. من الفعل aufführen؛ تُستعمل مع beginnen و besuchen و nach der Aufführung.',
    fixed:
      'Aufführung للعرض الحي أمام جمهور؛ «Vorstellung» مرادف قريب، و«Ausstellung» معرض لا عرض.',
    variants: [
      {
        form: 'die Vorstellung',
        note: 'مرادف شائع في المسرح، وأكثر استعمالًا في حجز التذاكر.',
      },
    ],
    examples: [
      {
        de: 'Die Aufführung beginnt um acht Uhr.',
        ar: 'يبدأ العرض في الثامنة.',
      },
      {
        de: 'Nach der Aufführung gab es langen Applaus.',
        ar: 'بعد العرض كان تصفيق طويل.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Wann beginnt die Aufführung heute Abend?',
        ar: 'متى يبدأ عرض الليلة؟',
      },
      {
        speaker: 'B',
        de: 'Um acht. Der Einlass ist ab halb acht.',
        ar: 'في الثامنة. والدخول من السابعة والنصف.',
      },
    ],
    tags: ['مسرح', 'ثقافة', 'عرض'],
  },
  {
    id: 'koll-nachricht-teilen',
    type: 'collocation',
    de: 'eine Nachricht teilen',
    ar: 'يشارك رسالة أو خبرًا',
    function:
      'إعادة نشر محتوى رقمي إلى جمهور آخر: خبر، منشور أو رسالة في تطبيق.',
    situations: ['وسائل التواصل', 'مجموعة محادثة', 'مشاركة خبر مهم'],
    register: 'neutral',
    tone: 'رقمي ومباشر',
    level: 'B1',
    domains: ['media', 'internet'],
    grammar:
      'Akkusativ: eine Nachricht. teilen فعل منتظم: teilt, hat geteilt. تُستعمل مع mit + Dativ للجمهور: mit der Gruppe teilen.',
    fixed:
      'الشريك هو teilen. «eine Nachricht senden» إرسال شخصي، و«posten» نشر على منصة، و«weiterleiten» إعادة توجيه في محادثة.',
    variants: [
      {
        form: 'einen Beitrag teilen',
        note: 'منشور على منصة اجتماعية، لا رسالة خاصة.',
      },
    ],
    examples: [
      {
        de: 'Bitte teile die Nachricht nicht weiter.',
        ar: 'من فضلك لا تشارك الرسالة مرة أخرى.',
      },
      {
        de: 'Er hat die Nachricht in der Gruppe geteilt.',
        ar: 'شارك الرسالة في المجموعة.',
      },
    ],
    dialogue: [
      {
        speaker: 'A',
        de: 'Hast du die Nachricht über den Streik gesehen?',
        ar: 'هل رأيت خبر الإضراب؟',
      },
      {
        speaker: 'B',
        de: 'Ja, ich habe sie geteilt. Sie ist wichtig.',
        ar: 'نعم، شاركته. إنه مهم.',
      },
    ],
    tags: ['إعلام', 'إنترنت', 'مشاركة'],
  },
]
