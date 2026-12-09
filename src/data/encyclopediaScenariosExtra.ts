import type { EncyclopediaScenario } from '../lib/encyclopediaTypes'

/**
 * Three situations the first thirty-seven scenes did not cover: a mobile
 * contract, a home internet outage, and exchanging clothing. Each is written
 * to be spoken at a counter or on the phone, with the questions that prevent
 * a second visit.
 */
export const EXTRA_SCENARIOS: EncyclopediaScenario[] = [
  {
    id: 'scene-handyvertrag',
    title: 'عقد هاتف محمول',
    titleDe: 'Einen Handyvertrag im Laden abschließen',
    domain: 'phone',
    level: 'B1',
    goal: 'فهم السعر والمدة والبيانات، والسؤال عن الإلغاء قبل التوقيع لا بعده.',
    situation:
      'تدخل متجر اتصالات لتبديل شريحتك بعقد شهري. الموظف يعرض باقات، وأنت تريد مقارنة واضحة من دون أن تُلزم نفسك بعقد طويل.',
    register: 'رسمي ومهذب؛ Sie مع الموظف',
    lines: [
      {
        speaker: 'A',
        de: 'Guten Tag, ich interessiere mich für einen Vertrag mit etwa 20 Gigabyte.',
        ar: 'مرحبًا، أهتم بعقد ببيانات نحو عشرين جيجابايت.',
      },
      {
        speaker: 'B',
        de: 'Gerne. Der Vertrag kostet 25 Euro im Monat, die ersten drei Monate sind günstiger.',
        ar: 'بكل سرور. العقد بـ25 يورو شهريًا، والأشهر الثلاثة الأولى أرخص.',
      },
      {
        speaker: 'A',
        de: 'Wie lange läuft der Vertrag und wie ist die Kündigungsfrist?',
        ar: 'كم مدة العقد وما مهلة الإلغاء؟',
      },
      {
        speaker: 'B',
        de: 'Er läuft 24 Monate. Er verlängert sich nur, wenn Sie nicht rechtzeitig kündigen.',
        ar: 'مدته 24 شهرًا. ويتجدد فقط إن لم تُلغِ في الوقت المحدد.',
      },
      {
        speaker: 'A',
        de: 'Gibt es eine Variante ohne Mindestlaufzeit?',
        ar: 'هل توجد صيغة بلا مدة التزام دنيا؟',
      },
      {
        speaker: 'B',
        de: 'Ja, aber die kostet fünf Euro mehr und hat weniger Datenvolumen.',
        ar: 'نعم، لكنها أغلى بخمسة يورو وببيانات أقل.',
      },
      {
        speaker: 'A',
        de: 'Kann ich meine alte Nummer mitnehmen?',
        ar: 'هل يمكنني نقل رقمي القديم؟',
      },
      {
        speaker: 'B',
        de: 'Das geht, Sie brauchen dafür die Freigabe Ihres alten Anbieters.',
        ar: 'يمكن ذلك، وتحتاج إلى إذن من مزوّدك القديم.',
      },
      {
        speaker: 'A',
        de: 'Gut. Schicken Sie mir bitte die Vertragsbedingungen vorab per E-Mail.',
        ar: 'جيد. أرسل لي شروط العقد مسبقًا بالبريد الإلكتروني، من فضلك.',
      },
      {
        speaker: 'B',
        de: 'Mache ich. Lesen Sie sie in Ruhe, bevor Sie unterschreiben.',
        ar: 'سأفعل. اقرأها بهدوء قبل أن توقّع.',
      },
    ],
    keyPhrases: [
      {
        de: 'Ich interessiere mich für einen Vertrag mit …',
        ar: 'أهتم بعقد بمواصفات …',
        note: 'بداية مهذبة تترك مجالًا للمقارنة.',
      },
      {
        de: 'Wie lange läuft der Vertrag?',
        ar: 'كم مدة العقد؟',
        note: 'اسأل عن المدة قبل السعر الإجمالي.',
      },
      {
        de: 'Wie ist die Kündigungsfrist?',
        ar: 'ما مهلة الإلغاء؟',
        note: 'المهلة ليست تاريخ نهاية العقد.',
      },
      {
        de: 'Gibt es eine Variante ohne Mindestlaufzeit?',
        ar: 'هل توجد صيغة بلا مدة التزام؟',
        note: 'سؤال يفتح بديلًا مرنًا غالبًا.',
      },
      {
        de: 'Kann ich meine alte Nummer mitnehmen?',
        ar: 'هل يمكنني نقل رقمي القديم؟',
        note: 'تحتاج إذن المزوّد السابق، لا مجرد طلب.',
      },
      {
        de: 'Schicken Sie mir die Bedingungen vorab.',
        ar: 'أرسل لي الشروط مسبقًا.',
        note: 'لا توقّع على جهاز الموظف مباشرة.',
      },
    ],
    after: [
      'السعر الشهري وحده لا يكفي: اسأل عن السعر بعد نهاية العرض وبعد انتهاء العقد.',
      '«Mindestlaufzeit» هي المدة الدنيا؛ «Kündigungsfrist» مهلة الإلغاء، وقد تختلف عن نهاية العقد.',
      'نقل الرقم «Rufnummernmitnahme» يحتاج إذنًا من المزوّد القديم؛ اطلبه مبكرًا.',
    ],
  },
  {
    id: 'scene-internet-ausfall',
    title: 'انقطاع الإنترنت في المنزل',
    titleDe: 'Den Internetausfall melden und einen Termin bekommen',
    domain: 'internet',
    level: 'B1',
    goal: 'وصف العطل بدقة، وتجربة خطوات بسيطة قبل طلب فني، وتثبيت موعد الزيارة.',
    situation:
      'انقطع الإنترنت منذ أمس. تتصل بمزوّد الخدمة، وتريد أن تثبت أنه ليس خطأك، وأن تحصل على موعد فني واضح.',
    register: 'رسمي ومباشر؛ Sie مع خدمة العملاء',
    lines: [
      {
        speaker: 'A',
        de: 'Guten Tag, ich habe seit gestern Abend kein Internet mehr.',
        ar: 'مرحبًا، لا يوجد لدي إنترنت منذ مساء أمس.',
      },
      {
        speaker: 'B',
        de: 'Leuchtet die Power-Lampe am Router?',
        ar: 'هل يضيء مصباح الطاقة في الراوتر؟',
      },
      {
        speaker: 'A',
        de: 'Ja, aber die Internet-Lampe ist rot und blinkt.',
        ar: 'نعم، لكن مصباح الإنترنت أحمر ويومض.',
      },
      {
        speaker: 'B',
        de: 'Haben Sie den Router schon neu gestartet?',
        ar: 'هل أعدت تشغيل الراوتر؟',
      },
      {
        speaker: 'A',
        de: 'Ja, ich habe ihn zehn Minuten vom Strom genommen.',
        ar: 'نعم، فصلته عن الكهرباء عشر دقائق.',
      },
      {
        speaker: 'B',
        de: 'Dann liegt es wahrscheinlich an der Leitung. Wir schicken einen Techniker.',
        ar: 'إذن السبب على الأرجح في الخط. سنرسل فنيًا.',
      },
      {
        speaker: 'A',
        de: 'Wann kann er kommen? Ich bin nachmittags zu Hause.',
        ar: 'متى يمكنه المجيء؟ أكون في المنزل بعد الظهر.',
      },
      {
        speaker: 'B',
        de: 'Der Termin ist übermorgen zwischen 14 und 18 Uhr.',
        ar: 'الموعد بعد غد بين الثانية والسادسة مساءً.',
      },
      {
        speaker: 'A',
        de: 'Bekomme ich eine Bestätigung und eine Gutschrift für die Ausfalltage?',
        ar: 'هل أحصل على تأكيد وتعويض عن أيام الانقطاع؟',
      },
      {
        speaker: 'B',
        de: 'Die Bestätigung kommt per E-Mail. Die Gutschrift prüfen wir, sobald die Störung behoben ist.',
        ar: 'يصل التأكيد بالبريد الإلكتروني. وسنراجع التعويض بعد إصلاح العطل.',
      },
    ],
    keyPhrases: [
      {
        de: 'Ich habe seit … kein Internet.',
        ar: 'لا يوجد لدي إنترنت منذ …',
        note: 'حدد البداية بدقة؛ يساعد في تشخيص العطل.',
      },
      {
        de: 'Die Internet-Lampe ist rot.',
        ar: 'مصباح الإنترنت أحمر.',
        note: 'وصف بسيط يوفّر دقائق على الهاتف.',
      },
      {
        de: 'Ich habe den Router neu gestartet.',
        ar: 'أعدت تشغيل الراوتر.',
        note: 'اذكر أنك فصلته عن الكهرباء، لا مجرد الضغط على زر.',
      },
      {
        de: 'Liegt es an der Leitung?',
        ar: 'هل السبب في الخط؟',
        note: 'سؤال يحدد المسؤولية قبل طلب الفني.',
      },
      {
        de: 'Wann kann der Techniker kommen?',
        ar: 'متى يمكن للفني المجيء؟',
        note: 'اقترح نطاقًا زمنيًا يناسبك.',
      },
      {
        de: 'Bekomme ich eine Gutschrift?',
        ar: 'هل أحصل على تعويض؟',
        note: 'اطلبها صراحةً؛ لا تُمنح تلقائيًا في كل الحالات.',
      },
    ],
    after: [
      'سجّل رقم التذكرة «Störungsticket» ووقت الاتصال؛ ستحتاجه في المتابعة.',
      'جرّب راوترًا أو كابلًا آخر إن أمكن؛ هذا يستبعد العطل الداخلي سريعًا.',
      'زيارة الفني تحتاج حضور شخص بالغ في المنزل، ووقت الانتظار قد يكون أربع ساعات.',
    ],
  },
  {
    id: 'scene-umtausch-groesse',
    title: 'تبديل ملابس بمقاس آخر',
    titleDe: 'Eine Jacke umtauschen und die richtige Größe finden',
    domain: 'clothing',
    level: 'A2',
    goal: 'تبديل قطعة بمقاس أكبر، وفهم شرط الإرجاع، والسؤال عن التوفر قبل الوقوف في الطابور.',
    situation:
      'اشتريت سترة أمس، لكن المقاس ضيق. تعود إلى المتجر بالقطعة والفاتورة، وتريد تبديلها لا استرداد المبلغ.',
    register: 'مهذب وعملي؛ Sie مع البائعة',
    lines: [
      {
        speaker: 'A',
        de: 'Guten Tag, ich möchte diese Jacke umtauschen.',
        ar: 'مرحبًا، أريد تبديل هذه السترة.',
      },
      {
        speaker: 'B',
        de: 'Haben Sie den Kassenbon dabei?',
        ar: 'هل معك إيصال الشراء؟',
      },
      {
        speaker: 'A',
        de: 'Ja, hier. Die Jacke ist leider eine Nummer zu klein.',
        ar: 'نعم، ها هو. السترة أصغر بمقاس للأسف.',
      },
      {
        speaker: 'B',
        de: 'Kein Problem. Möchten Sie dieselbe Farbe in einer Nummer größer?',
        ar: 'لا مشكلة. أتريد اللون نفسه بمقاس أكبر؟',
      },
      {
        speaker: 'A',
        de: 'Ja, bitte. Ist sie noch vorrätig?',
        ar: 'نعم، من فضلك. هل ما زالت متوفرة؟',
      },
      {
        speaker: 'B',
        de: 'In Schwarz ja, in Blau nur noch in Ihrer alten Größe.',
        ar: 'بالأسود نعم، أما الأزرق فبقي بمقاسك القديم فقط.',
      },
      {
        speaker: 'A',
        de: 'Dann nehme ich die schwarze. Sind die Etiketten noch dran?',
        ar: 'إذن آخذ السوداء. هل الملصقات ما زالت عليها؟',
      },
      {
        speaker: 'B',
        de: 'Ja, alles ist noch dran. Umtausch ist innerhalb von 30 Tagen möglich.',
        ar: 'نعم، كل شيء ما زال عليها. التبديل ممكن خلال 30 يومًا.',
      },
      {
        speaker: 'A',
        de: 'Perfekt. Bekomme ich einen neuen Kassenbon?',
        ar: 'رائع. هل أحصل على إيصال جديد؟',
      },
      {
        speaker: 'B',
        de: 'Ja, den drucke ich Ihnen gleich aus.',
        ar: 'نعم، سأطبعه لك الآن.',
      },
    ],
    keyPhrases: [
      {
        de: 'Ich möchte das umtauschen.',
        ar: 'أريد تبديل هذا.',
        note: 'umtauschen تبديل قطعة، لا استرداد نقدي بالضرورة.',
      },
      {
        de: 'Haben Sie den Kassenbon?',
        ar: 'هل معك إيصال الشراء؟',
        note: 'بدون الإيصال قد يرفض المتجر التبديل.',
      },
      {
        de: 'Eine Nummer größer, bitte.',
        ar: 'مقاس أكبر، من فضلك.',
        note: '«eine Nummer» مقاس واحد، لا سنتيمترات.',
      },
      {
        de: 'Ist sie noch vorrätig?',
        ar: 'هل ما زالت متوفرة؟',
        note: 'اسأل قبل الانتظار في الطابور.',
      },
      {
        de: 'Sind die Etiketten noch dran?',
        ar: 'هل الملصقات ما زالت عليها؟',
        note: 'الملصقات شرط شائع للتبديل.',
      },
      {
        de: 'Innerhalb von 30 Tagen',
        ar: 'خلال ثلاثين يومًا',
        note: 'المهلة تبدأ من الشراء غالبًا، لا من أول ارتداء.',
      },
    ],
    after: [
      'خذ الإيصال والملصقات معك؛ كثير من المتاجر ترفض التبديل بدونهما.',
      '«Umtausch» تبديل، و«Rückgabe» إرجاع؛ اسأل عن الفرق إن أردت استرداد المبلغ.',
      'الأسعار المخفّضة غالبًا لا تُبدّل؛ تحقق من اللوحة قبل الشراء.',
    ],
  },
]
