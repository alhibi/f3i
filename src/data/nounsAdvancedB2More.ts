import type { Noun } from '../lib/nounTypes'

/**
 * Twelve more B2 nouns for study, work, public life and administration:
 * image, performance, examination, negotiation, selection, concept, field,
 * condition, consequence, framework, permission, means and achievement.
 * Every noun carries four case examples, and every sense is illustrated.
 */
export const ADVANCED_B2_NOUNS_MORE: Noun[] = [
  {
    id: 'vorstellung',
    lemma: 'Vorstellung',
    article: 'die',
    gender: 'f',
    plural: 'Vorstellungen',
    genitive: 'Vorstellung',
    declension: 'strong',
    level: 'B2',
    domain: 'culture',
    countability: 'count',
    ar: 'تصوّر / عرض',
    note: 'غالبًا: eine Vorstellung von + Dativ. وفي المسرح والسينما: eine Vorstellung geben/besuchen. والجمع Vorstellungen.',
    senses: [
      {
        ar: 'فكرة أو تصوّر ذهني',
        de: 'Bild oder Idee, die man sich von etwas macht',
      },
      {
        ar: 'عرض أو أداء فني',
        de: 'Darbietung auf einer Bühne oder im Kino',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Meine Vorstellung von einem guten Arbeitsplatz hat sich verändert.',
        ar: 'تغيّر تصوّري لمكان العمل الجيد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Theatergruppe zeigt am Freitag eine neue Vorstellung.',
        ar: 'تقدّم الفرقة المسرحية يوم الجمعة عرضًا جديدًا.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Vorstellung von Erfolg bin ich nicht einverstanden.',
        ar: 'لا أوافق على هذا التصوّر للنجاح.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Beginn der Vorstellung verspätet sich um zehn Minuten.',
        ar: 'يتأخر بدء العرض عشر دقائق.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Vorstellung von etwas haben', ar: 'لديه تصوّر عن شيء' },
      { de: 'eine Vorstellung geben', ar: 'يقدّم عرضًا' },
      { de: 'eine Vorstellung besuchen', ar: 'يحضر عرضًا' },
      { de: 'falsche Vorstellungen', ar: 'تصوّرات خاطئة' },
    ],
    derivations: [
      { de: 'sich vorstellen', ar: 'يتخيّل / يقدّم نفسه', kind: 'فعل' },
      { de: 'vorstellbar', ar: 'ممكن التصوّر', kind: 'صفة' },
      { de: 'die Vorstellungskraft', ar: 'قوة الخيال', kind: 'اسم مركب' },
      { de: 'das Vorstellungsgespräch', ar: 'مقابلة العمل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Meinung',
        diff: 'Meinung رأي يُقال أو يُكتب، وVorstellung صورة ذهنية قد لا يُعبَّر عنها.',
      },
      {
        other: 'die Aufführung',
        diff: 'Aufführung عرض مسرحي أو حفلة فعلية، وVorstellung يمكن أن تعني العرض نفسه أو التصوّر الذهني.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe eine falsche Vorstellung über diesen Beruf.',
        right: 'Ich habe eine falsche Vorstellung von diesem Beruf.',
        why: 'التركيب الثابت: eine Vorstellung von + Dativ.',
      },
    ],
  },
  {
    id: 'untersuchung',
    lemma: 'Untersuchung',
    article: 'die',
    gender: 'f',
    plural: 'Untersuchungen',
    genitive: 'Untersuchung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'count',
    ar: 'فحص / دراسة',
    note: 'الاسم من untersuchen. الفحص الطبي: sich einer Untersuchung unterziehen؛ الدراسة العلمية: eine Untersuchung durchführen.',
    senses: [
      {
        ar: 'فحص طبي أو علمي',
        de: 'genaue Prüfung von Körper, Stoffen oder Vorgängen',
      },
      {
        ar: 'دراسة بحثية أو تحقيق رسمي',
        de: 'wissenschaftliche Studie oder systematische Aufklärung eines Falls',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die ärztliche Untersuchung dauert etwa zwanzig Minuten.',
        ar: 'يستغرق الفحص الطبي نحو عشرين دقيقة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Universität veröffentlicht eine neue Untersuchung zur Luftqualität.',
        ar: 'تنشر الجامعة دراسة جديدة عن جودة الهواء.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Bei der Untersuchung stellte der Arzt keine Auffälligkeiten fest.',
        ar: 'لم يجد الطبيب أي ملاحظات غير طبيعية أثناء الفحص.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Ergebnisse der Untersuchung werden im Herbst vorgestellt.',
        ar: 'تُعرض نتائج الدراسة في الخريف.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Untersuchung durchführen', ar: 'يجري فحصًا أو دراسة' },
      { de: 'sich einer Untersuchung unterziehen', ar: 'يخضع لفحص' },
      { de: 'eine Untersuchung einleiten', ar: 'يبدأ تحقيقًا' },
      { de: 'wissenschaftliche Untersuchungen', ar: 'دراسات علمية' },
    ],
    derivations: [
      { de: 'untersuchen', ar: 'يفحص / يدرس', kind: 'فعل' },
      { de: 'der Untersuchungsbericht', ar: 'تقرير الفحص', kind: 'اسم مركب' },
      { de: 'die Vorsorgeuntersuchung', ar: 'فحص وقائي', kind: 'اسم مركب' },
      { de: 'die Reihenuntersuchung', ar: 'فحص شامل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Prüfung',
        diff: 'Prüfung امتحان أو اختبار معرفة، وUntersuchung فحص منهجي لجسم أو ظاهرة.',
      },
      {
        other: 'die Analyse',
        diff: 'Analyse تحليل لعناصر شيء، وUntersuchung عملية الفحص أو الدراسة كلها.',
      },
    ],
    mistakes: [
      {
        wrong: 'Der Arzt macht eine Untersuchung bei mir.',
        right: 'Der Arzt führt eine Untersuchung bei mir durch.',
        why: 'الأفعال الشائعة: eine Untersuchung durchführen أو jemanden untersuchen، لا machen.',
      },
    ],
  },
  {
    id: 'verhandlung',
    lemma: 'Verhandlung',
    article: 'die',
    gender: 'f',
    plural: 'Verhandlungen',
    genitive: 'Verhandlung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'مفاوضة / جلسة محكمة',
    note: 'في المفاوضات تُستعمل غالبًا بالجمع: Verhandlungen führen. وفي القانون: die Verhandlung vor Gericht = جلسة المحكمة.',
    senses: [
      {
        ar: 'مفاوضة بين أطراف للوصول إلى اتفاق',
        de: 'Gespräch zwischen Parteien mit dem Ziel einer Einigung',
      },
      {
        ar: 'جلسة محكمة',
        de: 'gerichtlicher Termin zur Verhandlung eines Falls',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Verhandlung zwischen den Parteien dauerte bis Mitternacht.',
        ar: 'استمرت المفاوضة بين الطرفين حتى منتصف الليل.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Das Gericht hat die Verhandlung auf nächste Woche verschoben.',
        ar: 'أجّلت المحكمة الجلسة إلى الأسبوع المقبل.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'In der Verhandlung geht es vor allem um den Preis.',
        ar: 'يتعلق الأمر في المفاوضة بالدرجة الأولى بالسعر.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Erfolg der Verhandlung hängt vom guten Willen beider Seiten ab.',
        ar: 'يتوقف نجاح المفاوضة على حسن نية الطرفين.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine Verhandlung führen', ar: 'يجري مفاوضة' },
      { de: 'in Verhandlungen treten', ar: 'يدخل في مفاوضات' },
      { de: 'die Verhandlung eröffnen', ar: 'يفتتح الجلسة أو المفاوضة' },
      { de: 'eine Verhandlung verschieben', ar: 'يؤجّل جلسة' },
    ],
    derivations: [
      { de: 'verhandeln', ar: 'يتفاوض', kind: 'فعل' },
      { de: 'der Verhandlungstisch', ar: 'طاولة المفاوضات', kind: 'اسم مركب' },
      { de: 'die Verhandlungsrunde', ar: 'جولة مفاوضات', kind: 'اسم مركب' },
      { de: 'die Gerichtsverhandlung', ar: 'جلسة المحكمة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Gespräch',
        diff: 'Gespräch حديث عام قد لا يهدف إلى نتيجة ملزمة، وVerhandlung مفاوضة رسمية للوصول إلى اتفاق.',
      },
      {
        other: 'der Prozess',
        diff: 'Prozess الدعوى أو المحاكمة كاملة، وVerhandlung الجلسة الواحدة منها أو المفاوضة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wir machen eine Verhandlung mit der Firma.',
        right: 'Wir führen Verhandlungen mit der Firma.',
        why: 'التركيب الشائع: Verhandlungen führen (بالجمع غالبًا في المفاوضات)، لا machen.',
      },
    ],
  },
  {
    id: 'auswahl',
    lemma: 'Auswahl',
    article: 'die',
    gender: 'f',
    plural: 'Auswahlen',
    genitive: 'Auswahl',
    declension: 'strong',
    level: 'B2',
    domain: 'everyday',
    countability: 'both',
    ar: 'اختيار / تشكيلة',
    note: 'غالبًا: eine große Auswahl an + Dativ. والجمع Auswahlen قليل الاستعمال.',
    senses: [
      {
        ar: 'عملية الاختيار أو الانتقاء',
        de: 'das Auswählen aus mehreren Möglichkeiten',
      },
      {
        ar: 'تشكيلة أو مجموعة مختارة',
        de: 'ausgewählte Menge oder Zusammenstellung von Waren',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Auswahl des richtigen Kurses fällt mir schwer.',
        ar: 'يصعب عليّ اختيار الدورة المناسبة.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Das Geschäft bietet eine große Auswahl an frischem Obst.',
        ar: 'يقدّم المتجر تشكيلة واسعة من الفاكهة الطازجة.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'In dieser Auswahl fehlen leider die günstigen Modelle.',
        ar: 'تنقص هذه التشكيلة للأسف الطرازات الرخيصة.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Kriterien der Auswahl werden vorher bekannt gegeben.',
        ar: 'تُعلن معايير الاختيار مسبقًا.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'eine große Auswahl anbieten', ar: 'يقدّم تشكيلة واسعة' },
      { de: 'eine Auswahl treffen', ar: 'يقوم باختيار' },
      { de: 'die Auswahl fällt schwer', ar: 'يصعب الاختيار' },
      { de: 'eine Auswahl aus + Dativ', ar: 'تشكيلة من' },
    ],
    derivations: [
      { de: 'auswählen', ar: 'يختار', kind: 'فعل' },
      { de: 'ausgewählt', ar: 'مختار', kind: 'صفة (اسم مفعول)' },
      { de: 'die Vorauswahl', ar: 'الاختيار الأولي', kind: 'اسم مركب' },
      { de: 'die Auswahlmöglichkeit', ar: 'خيار متاح للاختيار', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Wahl',
        diff: 'Wahl اختيار بين بدائل أو انتخاب سياسي، وAuswahl عملية الانتقاء أو التشكيلة المنتقاة.',
      },
      {
        other: 'das Angebot',
        diff: 'Angebot عرض تجاري أو ما يقدّمه متجر، وAuswahl الجانب المنتقى من المعروض.',
      },
    ],
    mistakes: [
      {
        wrong: 'Das Geschäft hat viele Auswahl.',
        right: 'Das Geschäft hat eine große Auswahl.',
        why: 'Auswahl تُستعمل هنا مفردة مع eine große Auswahl an + Dativ.',
      },
    ],
  },
  {
    id: 'begriff',
    lemma: 'Begriff',
    article: 'der',
    gender: 'm',
    plural: 'Begriffe',
    genitive: 'Begriffs',
    declension: 'strong',
    level: 'B2',
    domain: 'culture',
    countability: 'count',
    ar: 'مفهوم / مصطلح',
    note: 'يعني «مفهومًا» أو «مصطلحًا». والتعبير الشائع: etwas auf den Begriff bringen = يصوغ شيئًا في عبارة دقيقة. والصفة begrifflich = مفاهيمي.',
    senses: [
      {
        ar: 'مفهوم أو فكرة مجردة',
        de: 'allgemeine Vorstellung oder gedankliches Konzept',
      },
      {
        ar: 'مصطلح أو لفظ اصطلاحي',
        de: 'fachsprachliches Wort mit festgelegter Bedeutung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Begriff der Freiheit wird in jedem Land anders verstanden.',
        ar: 'يُفهم مفهوم الحرية فهمًا مختلفًا في كل بلد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Lehrer erklärte den Begriff „Nachhaltigkeit“ mit einem Beispiel.',
        ar: 'شرح المعلّم مصطلح «الاستدامة» بمثال.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit diesem Begriff kann ich wenig anfangen.',
        ar: 'لا أستوعب هذا المفهوم جيدًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die genaue Bedeutung des Begriffs steht im Glossar.',
        ar: 'المعنى الدقيق للمصطلح مذكور في المسرد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'ein Begriff aus + Dativ', ar: 'مصطلح من مجال ما' },
      { de: 'einen Begriff erklären', ar: 'يشرح مصطلحًا أو مفهومًا' },
      { de: 'ein klarer Begriff', ar: 'مفهوم واضح' },
      { de: 'im engeren Sinne des Begriffs', ar: 'بالمعنى الضيّق للمصطلح' },
    ],
    derivations: [
      { de: 'begreifen', ar: 'يفهم / يدرك', kind: 'فعل (جذر مشترك)' },
      { de: 'begrifflich', ar: 'مفاهيمي', kind: 'صفة' },
      { de: 'die Begriffserklärung', ar: 'شرح المصطلح', kind: 'اسم مركب' },
      { de: 'der Sammelbegriff', ar: 'مصطلح جامع', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Wort',
        diff: 'Wort كلمة مفردة، وBegriff معنى أو فكرة يقابلها لفظ اصطلاحي.',
      },
      {
        other: 'die Vorstellung',
        diff: 'Vorstellung صورة ذهنية شخصية، وBegriff مفهوم محدد يتشاركه المتحدثون.',
      },
    ],
    mistakes: [
      {
        wrong: 'Im Deutschen gibt es viele Begriffe über dieses Thema.',
        right: 'Im Deutschen gibt es viele Begriffe für dieses Thema.',
        why: 'نقول ein Begriff für etwas، لا über etwas.',
      },
    ],
  },
  {
    id: 'bereich',
    lemma: 'Bereich',
    article: 'der',
    gender: 'm',
    plural: 'Bereiche',
    genitive: 'Bereichs',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'مجال / منطقة',
    note: 'يُستعمل للمجال الوظيفي والعلمي (im Bereich Marketing) وللمنطقة المكانية (ein abgesperrter Bereich). الجمع Bereiche.',
    senses: [
      {
        ar: 'مجال أو قطاع من النشاط',
        de: 'fachliches oder wirtschaftliches Gebiet',
      },
      {
        ar: 'منطقة أو نطاق مكاني',
        de: 'räumlich abgegrenzter Teil eines Ortes',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der Bereich Gesundheit wächst schneller als andere Branchen.',
        ar: 'قطاع الصحة ينمو أسرع من قطاعات أخرى.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Behörde sperrte den Bereich um den Bahnhof für Bauarbeiten.',
        ar: 'أغلقت السلطة المنطقة المحيطة بالمحطة لأعمال البناء.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'In diesem Bereich fehlen erfahrene Fachkräfte.',
        ar: 'يفتقر هذا المجال إلى مختصين ذوي خبرة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Grenzen des Bereichs sind auf der Karte eingezeichnet.',
        ar: 'حدود المنطقة مرسومة على الخريطة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'in einem Bereich arbeiten', ar: 'يعمل في مجال' },
      { de: 'der öffentliche Bereich', ar: 'القطاع العام' },
      { de: 'ein abgegrenzter Bereich', ar: 'منطقة محددة' },
      { de: 'alle Bereiche betreffen', ar: 'يشمل كل المجالات' },
    ],
    derivations: [
      { de: 'bereichsübergreifend', ar: 'عابر للمجالات', kind: 'صفة' },
      { de: 'der Fachbereich', ar: 'القسم التخصصي / مجال التخصص', kind: 'اسم مركب' },
      { de: 'der Arbeitsbereich', ar: 'مجال العمل', kind: 'اسم مركب' },
      { de: 'der Wohnbereich', ar: 'منطقة السكن', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Gebiet',
        diff: 'Gebiet منطقة جغرافية أو مجال معرفي واسع، وBereich جزء محدد من نشاط أو مكان.',
      },
      {
        other: 'die Branche',
        diff: 'Branche قطاع اقتصادي محدد، وBereich أوسع: قد يكون قطاعًا أو منطقة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich arbeite in dem Bereich von Marketing.',
        right: 'Ich arbeite im Bereich Marketing.',
        why: 'نقول im Bereich + اسم المجال مباشرة، دون von.',
      },
    ],
  },
  {
    id: 'bedingung',
    lemma: 'Bedingung',
    article: 'die',
    gender: 'f',
    plural: 'Bedingungen',
    genitive: 'Bedingung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'count',
    ar: 'شرط / ظرف',
    note: 'المفرد Bedingung شرط، والجمع Bedingungen شروط أو ظروف. التركيبان: unter der Bedingung, dass … وunter diesen Bedingungen.',
    senses: [
      {
        ar: 'شرط لازم في اتفاق أو عرض',
        de: 'Festlegung, die erfüllt sein muss, damit etwas gilt',
      },
      {
        ar: 'ظرف أو حالة محيطة، غالبًا بالجمع',
        de: 'Umstand, unter dem etwas geschieht (meist im Plural)',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Eine wichtige Bedingung für den Vertrag ist die pünktliche Zahlung.',
        ar: 'من الشروط المهمة للعقد الدفع في الموعد.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Bank stellte klare Bedingungen für den Kredit.',
        ar: 'وضع البنك شروطًا واضحة للقرض.',
        sense: 1,
      },
      {
        kasus: 'dat',
        de: 'Unter diesen Bedingungen kann das Projekt nicht beginnen.',
        ar: 'في ظل هذه الظروف لا يمكن أن يبدأ المشروع.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Auswirkungen der Bedingungen auf die Umwelt sind noch unklar.',
        ar: 'آثار هذه الظروف على البيئة لا تزال غير واضحة.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Bedingung erfüllen', ar: 'يستوفي شرطًا' },
      { de: 'eine Bedingung stellen', ar: 'يضع شرطًا' },
      { de: 'unter der Bedingung, dass …', ar: 'بشرط أن …' },
      { de: 'unter diesen Bedingungen', ar: 'في ظل هذه الظروف' },
    ],
    derivations: [
      { de: 'bedingt', ar: 'مشروط / نسبي', kind: 'صفة' },
      { de: 'bedingungslos', ar: 'بلا شروط', kind: 'صفة' },
      { de: 'die Rahmenbedingung', ar: 'الظرف الإطاري', kind: 'اسم مركب' },
      { de: 'die Arbeitsbedingung', ar: 'ظرف العمل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Voraussetzung',
        diff: 'Voraussetzung شرط مسبق لا يبدأ الشيء بدونه، وBedingung شرط يُتفق عليه أو ظرف قائم.',
      },
      {
        other: 'die Lage',
        diff: 'Lage وضع راهن عام، وBedingungen ظروف محددة تحيط بفعل أو قرار.',
      },
    ],
    mistakes: [
      {
        wrong: 'Unter diese Bedingungen unterschreibe ich nicht.',
        right: 'Unter diesen Bedingungen unterschreibe ich nicht.',
        why: 'التركيب الثابت: unter diesen Bedingungen (Dativ جمع)، لا unter diese.',
      },
    ],
  },
  {
    id: 'folge',
    lemma: 'Folge',
    article: 'die',
    gender: 'f',
    plural: 'Folgen',
    genitive: 'Folge',
    declension: 'strong',
    level: 'B2',
    domain: 'culture',
    countability: 'count',
    ar: 'نتيجة / حلقة',
    note: 'التركيبان المهمّان: etwas zur Folge haben = يكون نتيجته، وals Folge + Genitiv = نتيجةً لـ. والجمع Folgen يعني أيضًا «حلقات».',
    senses: [
      {
        ar: 'نتيجة أو أثر مترتب على شيء',
        de: 'das, was sich aus einem Ereignis oder Verhalten ergibt',
      },
      {
        ar: 'حلقة من مسلسل',
        de: 'einzelner Teil einer Serie oder Sendung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Folge des starken Regens war ein langer Stau auf der Autobahn.',
        ar: 'كانت نتيجة المطر الغزير ازدحامًا طويلًا على الطريق السريع.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die neue Folge der Serie läuft am Sonntagabend.',
        ar: 'تُعرض الحلقة الجديدة من المسلسل مساء الأحد.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Folge des Fehlers hatte niemand gerechnet.',
        ar: 'لم يتوقع أحد هذه النتيجة المترتبة على الخطأ.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Der Titel der letzten Folge wurde noch nicht bekannt gegeben.',
        ar: 'لم يُعلن عنوان الحلقة الأخيرة بعد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'als Folge + Genitiv', ar: 'نتيجةً لـ' },
      { de: 'etwas zur Folge haben', ar: 'يكون نتيجته' },
      { de: 'eine Folge sehen', ar: 'يشاهد حلقة' },
      { de: 'schwere Folgen', ar: 'تبعات خطيرة' },
    ],
    derivations: [
      { de: 'folgen', ar: 'يتبع', kind: 'فعل (جذر مشترك)' },
      { de: 'folglich', ar: 'وبالتالي', kind: 'ظرف' },
      { de: 'die Folgekosten', ar: 'التكاليف اللاحقة', kind: 'اسم مركب' },
      { de: 'die Reihenfolge', ar: 'التسلسل / الترتيب', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Konsequenz',
        diff: 'Konsequenz نتيجة منطقية أو موقف متسق، وFolge أثر واقعي قد يكون سلبيًا.',
      },
      {
        other: 'die Wirkung',
        diff: 'Wirkung مفعول مباشر، وFolge ما يترتب عليه لاحقًا.',
      },
    ],
    mistakes: [
      {
        wrong: 'Der Unfall hatte eine ernste Folge für den Fahrer.',
        right: 'Der Unfall hatte ernste Folgen für den Fahrer.',
        why: 'في معنى «التبعات» يُستعمل الجمع Folgen غالبًا.',
      },
    ],
  },
  {
    id: 'rahmen',
    lemma: 'Rahmen',
    article: 'der',
    gender: 'm',
    plural: 'Rahmen',
    genitive: 'Rahmens',
    declension: 'strong',
    level: 'B2',
    domain: 'everyday',
    countability: 'both',
    ar: 'إطار / نطاق',
    note: 'المعنى المجازي الشائع: im Rahmen + Genitiv = في إطار. الجمع والمفرد بالصيغة نفسها: der Rahmen, die Rahmen.',
    senses: [
      {
        ar: 'إطار مادي يحيط بشيء',
        de: 'feste Umrandung um ein Bild, eine Tür oder ein Möbelstück',
      },
      {
        ar: 'نطاق أو حدود ما يُسمح به',
        de: 'festgelegter Spielraum oder Grenzen eines Vorhabens',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Der goldene Rahmen der Urkunde hängt über dem Schreibtisch.',
        ar: 'إطار الشهادة الذهبي معلّق فوق المكتب.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Regierung legte den rechtlichen Rahmen für das neue Verfahren fest.',
        ar: 'حدّدت الحكومة الإطار القانوني للإجراء الجديد.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Im Rahmen des Projekts besuchen die Schüler ein Museum.',
        ar: 'في إطار المشروع يزور التلاميذ متحفًا.',
        sense: 2,
      },
      {
        kasus: 'gen',
        de: 'Die Ecken des Rahmens sind mit kleinen Schnitzereien verziert.',
        ar: 'زوايا الإطار مزخرفة بنقوش صغيرة.',
        sense: 1,
      },
    ],
    collocations: [
      { de: 'im Rahmen + Genitiv', ar: 'في إطار' },
      { de: 'einen Rahmen festlegen', ar: 'يحدّد إطارًا' },
      { de: 'einen Rahmen bilden', ar: 'يشكّل إطارًا' },
      { de: 'in einem festen Rahmen', ar: 'في نطاق ثابت' },
    ],
    derivations: [
      { de: 'einrahmen', ar: 'يؤطّر', kind: 'فعل' },
      { de: 'der Bilderrahmen', ar: 'إطار الصورة', kind: 'اسم مركب' },
      { de: 'der Zeitrahmen', ar: 'الإطار الزمني', kind: 'اسم مركب' },
      { de: 'der Handlungsrahmen', ar: 'إطار العمل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'der Rand',
        diff: 'Rand حافة أو طرف، وRahmen الإطار المحيط أو النطاق.',
      },
      {
        other: 'die Grenze',
        diff: 'Grenze حدّ فاصل، وRahmen إطار مرجعي يحدد المسموح به.',
      },
    ],
    mistakes: [
      {
        wrong: 'Im Rahmen meiner Arbeit ich lerne viel.',
        right: 'Im Rahmen meiner Arbeit lerne ich viel.',
        why: 'عبارة im Rahmen + Genitiv تتصدّر الجملة، والفعل المصرّف يأتي بعدها مباشرة ثم الفاعل.',
      },
    ],
  },
  {
    id: 'genehmigung',
    lemma: 'Genehmigung',
    article: 'die',
    gender: 'f',
    plural: 'Genehmigungen',
    genitive: 'Genehmigung',
    declension: 'strong',
    level: 'B2',
    domain: 'work',
    countability: 'count',
    ar: 'موافقة / تصريح',
    note: 'من الفعل genehmigen. الفرق العملي: die Erlaubnis إذن، وdie Genehmigung موافقة رسمية موثّقة تصدر عن جهة مختصة.',
    senses: [
      {
        ar: 'موافقة أو إذن رسمي',
        de: 'offizielle Zustimmung einer zuständigen Stelle',
      },
      {
        ar: 'وثيقة أو تصريح مكتوب',
        de: 'Schriftstück, das eine offizielle Zustimmung bestätigt',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Genehmigung des Antrags dauert in der Regel zwei Wochen.',
        ar: 'تستغرق الموافقة على الطلب أسبوعين عادةً.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Sie müssen die Genehmigung vor Beginn der Arbeiten vorlegen.',
        ar: 'عليك تقديم التصريح قبل بدء الأعمال.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit der Genehmigung des Umzugs durch den Vermieter ist alles geklärt.',
        ar: 'بالموافقة على الانتقال من المؤجر صار كل شيء واضحًا.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Gültigkeit der Genehmigung endet im Dezember.',
        ar: 'تنتهي صلاحية التصريح في كانون الأول.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Genehmigung beantragen', ar: 'يطلب تصريحًا' },
      { de: 'eine Genehmigung erteilen', ar: 'يمنح تصريحًا أو موافقة' },
      { de: 'ohne Genehmigung', ar: 'بلا تصريح' },
      { de: 'die Genehmigung vorlegen', ar: 'يقدّم التصريح' },
    ],
    derivations: [
      { de: 'genehmigen', ar: 'يوافق على / يجيز', kind: 'فعل' },
      { de: 'genehmigungspflichtig', ar: 'يستلزم تصريحًا', kind: 'صفة' },
      { de: 'die Baugenehmigung', ar: 'رخصة البناء', kind: 'اسم مركب' },
      { de: 'die Betriebsgenehmigung', ar: 'رخصة التشغيل', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Erlaubnis',
        diff: 'Erlaubnis إذن غالبًا شخصي أو عام، وGenehmigung موافقة رسمية على طلب.',
      },
      {
        other: 'die Zustimmung',
        diff: 'Zustimmung موافقة رأي أو اتفاق، وGenehmigung تصريح من جهة مختصة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich brauche eine Genehmigung von die Stadt.',
        right: 'Ich brauche eine Genehmigung der Stadt.',
        why: 'نقول die Genehmigung der Stadt (Genitiv) أو von der Stadt (Dativ).',
      },
    ],
  },
  {
    id: 'mittel',
    lemma: 'Mittel',
    article: 'das',
    gender: 'n',
    plural: 'Mittel',
    genitive: 'Mittels',
    declension: 'strong',
    level: 'B2',
    domain: 'everyday',
    countability: 'count',
    ar: 'وسيلة / دواء / أموال',
    note: 'المفرد والجمع بالصيغة نفسها: das Mittel, die Mittel. التعبيران المهمّان: mit allen Mitteln وöffentliche Mittel.',
    senses: [
      {
        ar: 'وسيلة أو أداة لتحقيق غرض',
        de: 'Methode oder Werkzeug, mit dem man ein Ziel erreicht',
      },
      {
        ar: 'دواء أو علاج',
        de: 'Arznei oder Heilmittel gegen eine Krankheit',
      },
      {
        ar: 'موارد مالية، غالبًا بالجمع',
        de: 'Geld oder finanzielle Ressourcen (meist im Plural)',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Das Gespräch ist das beste Mittel gegen Missverständnisse.',
        ar: 'الحوار أفضل وسيلة ضد سوء الفهم.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Der Arzt verschrieb mir ein wirksames Mittel gegen die Schmerzen.',
        ar: 'وصف لي الطبيب دواءً فعّالًا ضد الألم.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit allen Mitteln versuchte er, das Problem zu lösen.',
        ar: 'حاول بكل الوسائل حلّ المشكلة.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Verwendung öffentlicher Mittel muss genau dokumentiert werden.',
        ar: 'يجب توثيق استخدام الأموال العامة بدقة.',
        sense: 3,
      },
    ],
    collocations: [
      { de: 'ein Mittel gegen + Akkusativ', ar: 'دواء أو وسيلة ضد' },
      { de: 'mit allen Mitteln', ar: 'بكل الوسائل' },
      { de: 'öffentliche Mittel', ar: 'أموال عامة' },
      { de: 'ein Mittel einsetzen', ar: 'يستخدم وسيلة' },
    ],
    derivations: [
      { de: 'das Hilfsmittel', ar: 'وسيلة مساعدة', kind: 'اسم مركب' },
      { de: 'das Arzneimittel', ar: 'دواء', kind: 'اسم مركب' },
      { de: 'das Lebensmittel', ar: 'مادة غذائية', kind: 'اسم مركب' },
      { de: 'die Finanzmittel', ar: 'الأموال المالية', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'die Methode',
        diff: 'Methode طريقة منظمة، وMittel ما يُستعمل لتحقيق الغرض سواء أداة أو دواء أو مال.',
      },
      {
        other: 'das Medikament',
        diff: 'Medikament دواء بمعناه الطبي المباشر، وMittel أوسع: وسيلة أو دواء أو مال.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich nehme ein Mittel für meine Kopfschmerzen.',
        right: 'Ich nehme ein Mittel gegen meine Kopfschmerzen.',
        why: 'نقول ein Mittel gegen + Akkusativ، لا für.',
      },
    ],
  },
  {
    id: 'leistung',
    lemma: 'Leistung',
    article: 'die',
    gender: 'f',
    plural: 'Leistungen',
    genitive: 'Leistung',
    declension: 'strong',
    level: 'B2',
    domain: 'social',
    countability: 'both',
    ar: 'أداء / خدمة',
    note: 'تأتي للفرد والرياضة (gute Leistungen) وللخدمات والمنافع (Leistungen der Versicherung). والفعل leisten = يؤدّي أو يقدّم.',
    senses: [
      {
        ar: 'أداء أو إنجاز',
        de: 'Ergebnis von Arbeit, Sport oder geistiger Anstrengung',
      },
      {
        ar: 'خدمة أو منفعة تقدّمها جهة أو تأمين',
        de: 'Dienst oder Geldleistung einer Institution, etwa einer Versicherung',
      },
    ],
    examples: [
      {
        kasus: 'nom',
        de: 'Die Leistung der Mannschaft hat die Fans begeistert.',
        ar: 'أداء الفريق أثار حماس المشجعين.',
        sense: 1,
      },
      {
        kasus: 'akk',
        de: 'Die Krankenkasse gewährt die Leistung nur nach ärztlicher Verordnung.',
        ar: 'تمنح شركة التأمين الصحي هذه المنفعة فقط بوصفة طبية.',
        sense: 2,
      },
      {
        kasus: 'dat',
        de: 'Mit dieser Leistung ist der Trainer sehr zufrieden.',
        ar: 'المدرّب راضٍ جدًا بهذا الأداء.',
        sense: 1,
      },
      {
        kasus: 'gen',
        de: 'Die Höhe der Leistung richtet sich nach dem Vertrag.',
        ar: 'يتحدد مقدار المنفعة وفق العقد.',
        sense: 2,
      },
    ],
    collocations: [
      { de: 'eine Leistung erbringen', ar: 'يقدّم أداءً أو خدمة' },
      { de: 'gute Leistungen zeigen', ar: 'يقدّم أداءً جيدًا' },
      { de: 'die Leistung anerkennen', ar: 'يعترف بالأداء' },
      { de: 'soziale Leistungen', ar: 'منافع اجتماعية' },
    ],
    derivations: [
      { de: 'leisten', ar: 'يؤدّي / ينجز', kind: 'فعل (جذر مشترك)' },
      { de: 'leistungsfähig', ar: 'قادر على الأداء / فعّال', kind: 'صفة' },
      { de: 'die Leistungsfähigkeit', ar: 'القدرة على الأداء', kind: 'اسم مركب' },
      { de: 'die Dienstleistung', ar: 'خدمة', kind: 'اسم مركب' },
    ],
    confusions: [
      {
        other: 'das Ergebnis',
        diff: 'Ergebnis نتيجة نهائية، وLeistung الأداء أو الجهد الذي أدّى إليها أو الخدمة المقدمة.',
      },
      {
        other: 'die Aufgabe',
        diff: 'Aufgabe مهمة مطلوبة، وLeistung ما يقدّمه الشخص أو الجهة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Die Firma gibt viele Leistungen für ihre Kunden.',
        right: 'Die Firma bietet viele Leistungen für ihre Kunden.',
        why: 'مع «الخدمات» يُستعمل bieten أو erbringen، لا geben.',
      },
    ],
  },
]
