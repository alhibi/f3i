import type {
  EncyclopediaDomain,
  EncyclopediaEntry,
  EncyclopediaLevel,
  EncyclopediaRegister,
} from '../lib/encyclopediaTypes'

/**
 * Compact rows for the error layer. The fields are:
 * id | correct German | Arabic meaning | function | situations (;) | register |
 * tone | level | domains (;) | grammar | fixed | wrong form | right form |
 * why | example 1 DE | example 1 AR | example 2 DE | example 2 AR |
 * dialogue A DE | dialogue A AR | dialogue B DE | dialogue B AR | tags.
 */
const ROWS: string[] = [
  'error-alter-sein|Ich bin 25 Jahre alt.|عمري ٢٥ سنة.|تصحيح خطأ نقل «عندي ٢٥ سنة» إلى الألمانية|تقديم العمر;تعريف بالنفس|neutral|ودّية، توضيحية|A1|everyday;language|العمر يُعبّر عنه بـ sein + alt، لا بـ haben|تبقى Jahre جمعًا، وalt صفة بعد العمر|Ich habe 25 Jahre.|Ich bin 25 Jahre alt.|العربية تستخدم «لديّ/عمري»، لكن الألمانية تستخدم sein مع العمر.|Ich bin 25 Jahre alt und komme aus Marokko.|عمري ٢٥ سنة وأنا من المغرب.|Mein Bruder ist erst 18.|أخي عمره ١٨ فقط.|Wie alt bist du?|كم عمرك؟|Ich bin 25.|عمري ٢٥.|Und deine Schwester?|وأختك؟|Sie ist 22.|عمرها ٢٢.|عمر;sein;خطأ',
  'error-beruf-artikel|Ich bin Student.|أنا طالب.|ترك أداة التنكير مع المهنة والجنسية بعد sein|تعريف بالمهنة;مقابلة;بطاقة|neutral|رسمية قليلًا|A1|work;language|بعد sein مع المهنة/الجنسية/الدين تُحذف أداة التنكير عادة|لا تُحذف الأداة إذا وُصفت المهنة بصفة: Ich bin ein guter Student.|Ich bin ein Student.|Ich bin Student.|الألمانية تتعامل مع المهنة كحالة أو هوية، لا كشيء معدود في هذا التركيب.|Ich bin Student an der Universität zu Köln.|أنا طالب في جامعة كولونيا.|Sie ist Ärztin.|هي طبيبة.|Was machst du beruflich?|ماذا تعمل؟|Ich bin Lehrerin.|أنا معلمة.|Seit wann?|منذ متى؟|Seit drei Jahren.|منذ ثلاث سنوات.|مهنة;أداة;خطأ',
  'error-hunger-haben|Ich habe Hunger.|أنا جائع.|استخدام haben مع الجوع بدل sein|الجوع;المطعم;تأخير|neutral|يومية|A1|food;language|Hunger/Durst haben تعبير ثابت؛ لا تُستعمل sein|Hunger مفردة بلا أداة في هذا التعبير|Ich bin Hunger.|Ich habe Hunger.|الألمانية تقول «أملك جوعًا» لا «أنا جوع».|Ich habe großen Hunger, gehen wir essen?|أنا جائع جدًا، هل نأكل؟|Ich auch, aber erst in zehn Minuten.|أنا أيضًا، لكن بعد عشر دقائق.|Hast du Durst?|هل أنت عطشان؟|Ja, ich habe Durst.|نعم، أنا عطشان.|جوع;haben;خطأ',
  'error-kalt-mir|Mir ist kalt.|أشعر بالبرد.|استخدام Dativ مع الإحساس بالبرد بدل sein|الطقس;الغرفة;ملابس|neutral|يومية|A1|weather;language|الإحساس الجسدي بالبرودة: mir ist kalt؛ ich bin kalt تعني شخصًا باردًا عاطفيًا|تبقى kalt بلا تصريف في هذا التركيب|Ich bin kalt.|Mir ist kalt.|الفرق بين الإحساس الجسدي ووصف الشخصية.|Mir ist kalt, kannst du das Fenster schließen?|أشعر بالبرد، هل يمكنك إغلاق النافذة؟|Klar, ich mache es zu.|بالتأكيد، سأغلقها.|Ist dir auch kalt?|هل تشعر بالبرد أيضًا؟|Nein, mir ist warm.|لا، أشعر بالدفء.|برد;Dativ;خطأ',
  'error-langweilig-mir|Mir ist langweilig.|أشعر بالملل.|الخلط بين «أنا أشعر بالملل» و«أنا شخص ممل»|وقت فراغ;انتظار;محاضرة|neutral|خفيفة|A2|feelings;language|الإحساس: mir ist langweilig؛ وصف الشخص: ich bin langweilig|langweilig لا تتصرف هنا|Ich bin langweilig.|Mir ist langweilig.|«Ich bin langweilig» تعني أنني ممل للآخرين، لا أنني أشعر بالملل.|Mir ist langweilig, hast du eine Idee?|أشعر بالملل، هل لديك فكرة؟|Wir könnten spazieren gehen.|يمكننا الذهاب في نزهة.|Das klingt gut.|يبدو جيدًا.|Ist dir langweilig?|هل تشعر بالملل؟|Ein bisschen.|قليلًا.|ملل;Dativ;خطأ',
  'error-nach-hause|Ich gehe nach Hause.|أذهب إلى المنزل.|الخلط بين الاتجاه nach Hause والموقع zu Hause|العودة;نهاية العمل;هاتف|neutral|يومية|A1|home;language|nach Hause للاتجاه؛ zu Hause للموقع|لا تُبدّل nach بـ zu في الاتجاه|Ich gehe zu Hause.|Ich gehe nach Hause.|«zu Hause» تعني «في المنزل»، لا «إلى المنزل».|Ich gehe jetzt nach Hause, bis morgen.|سأذهب الآن إلى المنزل، أراك غدًا.|Alles klar, komm gut heim.|حسنًا، عُد بسلام.|Wo bist du?|أين أنت؟|Ich bin zu Hause.|أنا في المنزل.|بيت;اتجاه;خطأ',
  'error-bei-der-arbeit|Ich bin bei der Arbeit.|أنا في العمل.|استبدال «في العمل» بـ bei der Arbeit بدل in der Arbeit|مكالمة;زيارة;دوام|neutral|عملية|A2|work;language|bei der Arbeit أو auf der Arbeit تعني في مكان العمل؛ in der Arbeit أقل طبيعية لهذا المعنى|bei der Arbeit ثابتة غالبًا|Ich bin in der Arbeit.|Ich bin bei der Arbeit.|«in der Arbeit» قد تُفهم حرفيًا داخل العمل نفسه، لكن العبارة اليومية هي bei/auf der Arbeit.|Ich bin bei der Arbeit und kann nicht ans Telefon.|أنا في العمل ولا أستطيع الرد على الهاتف.|Kein Problem, ich rufe später an.|لا مشكلة، سأتصل لاحقًا.|Kannst du heute kommen?|هل يمكنك المجيء اليوم؟|Erst nach der Arbeit.|فقط بعد العمل.|عمل;مكان;خطأ',
  'error-warten-auf|Ich warte auf den Bus.|أنتظر الحافلة.|استخدام für مع warten بدل auf|محطة;تأخير;موعد|neutral|يومية|A2|transport;language|warten + auf + Akkusativ|لا تقل warten für|Ich warte für den Bus.|Ich warte auf den Bus.|warten تأخذ auf + Akkusativ مع الشيء المنتظر.|Ich warte schon zehn Minuten auf den Bus.|أنتظر الحافلة منذ عشر دقائق.|Der kommt gleich.|ستأتي حالًا.|Worauf wartest du?|ماذا تنتظر؟|Auf den Zug nach Hamburg.|قطار هامبورغ.|انتظار;حرف جر;خطأ',
  'error-freuen-ueber|Ich freue mich über das Geschenk.|أفرح بالهدية.|استخدام für مع الفرح بشيء حصل|هدية;خبر;نجاح|neutral|دافئة|A2|feelings;language|sich freuen über + Akkusativ للشيء الحاصل؛ auf + Akkusativ لما هو قادم|لا تستخدم für للفرح بالشيء|Ich freue mich für das Geschenk.|Ich freue mich über das Geschenk.|über تعبّر عن الفرح بما حصل، وauf عمّا سيحدث.|Ich freue mich sehr über das Geschenk.|أفرح كثيرًا بالهدية.|Das freut mich auch.|هذا يفرحني أيضًا.|Wir freuen uns über die Blumen.|نفرح بالزهور.|Das ist aber nett.|هذا لطيف حقًا.|فرح;حرف جر;خطأ',
  'error-interessieren-fuer|Ich interessiere mich für Politik.|أهتم بالسياسة.|استخدام an مع sich interessieren بدل für|دراسة;هواية;نقاش|neutral|توضيحية|A2|language;opinion|sich interessieren für + Akkusativ|لا تقل sich interessieren an|Ich interessiere mich an Politik.|Ich interessiere mich für Politik.|الفعل الانعكاسي يفرض für + Akkusativ.|Ich interessiere mich für deutsche Geschichte.|أهتم بالتاريخ الألماني.|Das wusste ich nicht.|لم أكن أعرف ذلك.|Wofür interessierst du dich?|بماذا تهتم؟|Für Musik und Politik.|بالموسيقى والسياسة.|اهتمام;حرف جر;خطأ',
  'error-erinnern-an|Ich erinnere mich an den Termin.|أتذكر الموعد.|استخدام von مع sich erinnern بدل an|موعد;ذاكرة;محادثة|neutral|توضيحية|B1|language;time|sich erinnern an + Akkusativ|لا تقل sich erinnern von|Ich erinnere mich von dem Termin.|Ich erinnere mich an den Termin.|الفعل الانعكاسي يتطلب an + Akkusativ.|Erinnerst du dich an unseren ersten Tag?|هل تتذكر يومنا الأول؟|Natürlich, das war in Berlin.|بالطبع، كان ذلك في برلين.|Ich habe den Termin fast vergessen.|كدت أنسى الموعد.|Gut, dass du dich erinnerst.|جيد أنك تتذكر.|تذكر;حرف جر;خطأ',
  'error-mich-gefragt|Er hat mich gefragt.|سألني.|استخدام Dativ مع fragen بدل Akkusativ|استفسار;عمل;خدمة|neutral|توضيحية|A2|language;questions|fragen + Akkusativ (الشخص المسؤول)|لا تقل mir gefragt|Er hat mir gefragt.|Er hat mich gefragt.|الشخص الذي يُسأل مفعول مباشر، لا غير مباشر.|Der Beamte hat mich nach meinem Namen gefragt.|سألني الموظف عن اسمي.|Er hat mich gestern nach meiner Adresse gefragt.|سألني أمس عن عنواني.|Und was hast du geantwortet?|وماذا أجبت؟|سؤال;حالة;خطأ',
  'error-ihm-geholfen|Ich habe ihm geholfen.|ساعدته.|استخدام Akkusativ مع helfen بدل Dativ|مساعدة;عمل;جار|neutral|توضيحية|A2|language;social|helfen + Dativ|لا تقل ihn geholfen|Ich habe ihn geholfen.|Ich habe ihm geholfen.|helfen من الأفعال التي تأخذ Dativ.|Ich habe meinem Nachbarn beim Umzug geholfen.|ساعدت جاري في الانتقال.|Ich habe ihm mit den Koffern geholfen.|ساعدته في حمل الحقائب.|Das war nett von dir.|كان ذلك لطيفًا منك.|مساعدة;Dativ;خطأ',
  'error-keinen-kaffee|Ich mag keinen Kaffee.|لا أحب القهوة.|استخدام nicht بدل keinen مع اسم نكرة في النفي|مقهى;طلب;تفضيل|neutral|ودّية|A2|food;language|نفي الاسم النكرة: kein/keinen بحسب الحالة والجنس|لا تقل ich mag nicht Kaffee|Ich mag nicht Kaffee.|Ich mag keinen Kaffee.|«nicht» تنفي الفعل أو الجملة، لكن الاسم النكرة يُنفى بـ kein.|Ich mag keinen Kaffee, aber Tee trinke ich gern.|لا أحب القهوة، لكنني أحب الشاي.|Dann bringe ich dir einen Tee.|إذن سأحضر لك شايًا.|Möchtest du einen Espresso?|هل تريد إسبريسو؟|Nein danke, ich mag keinen Kaffee.|لا شكرًا، لا أحب القهوة.|نفي;kaffee;خطأ',
  'error-verstehe-nicht|Ich verstehe das nicht.|لا أفهم ذلك.|وضع nicht قبل الفعل بدل بعده في الجملة الرئيسية|درس;خدمة;محادثة|neutral|توضيحية|A1|language;questions|في الجملة الرئيسية يأتي nicht بعد الفعل المصرّف وبعد المفعولات الضميرية|لا تضع nicht قبل الفعل المصرّف|Ich nicht verstehe das.|Ich verstehe das nicht.|ترتيب الجملة الألمانية يضع الفعل المصرّف في الموضع الثاني، والنفي بعده.|Ich verstehe die Aufgabe nicht.|لا أفهم المهمة.|Ich verstehe den letzten Satz nicht.|لا أفهم الجملة الأخيرة.|Soll ich ihn noch einmal erklären?|هل أشرحه مرة أخرى؟|فهم;ترتيب;خطأ',
  'error-handy-vergessen|Ich habe mein Handy vergessen.|نسيت هاتفي.|وضع المفعول بعد Partizip بدل داخل الجملة|نسيان;سفر;عمل|neutral|توضيحية|A2|language;everyday|في التام التامي يأتي المفعول قبل Partizip في الترتيب المحايد|الترتيب المرن ممكن في الكلام، لكن الصيغة الافتراضية هي ما يلي|Ich habe vergessen mein Handy.|Ich habe mein Handy vergessen.|الألمانية تضع معمولات الفعل قبل الجزء الثاني/Partizip في الترتيب المحايد.|Ich habe mein Handy zu Hause vergessen.|نسيت هاتفي في المنزل.|Kein Problem, wir fahren zurück.|لا مشكلة، سنعود.|Hast du alles?|هل لديك كل شيء؟|Ja, außer meinem Handy.|نعم، ما عدا هاتفي.|نسيان;ترتيب;خطأ',
  'error-zeit-zu-kommen|Ich habe keine Zeit zu kommen.|ليس لدي وقت للمجيء.|إدخال für قبل zu + مصدر|موعد;عمل;اعتذار|neutral|توضيحية|A2|language;time|keine Zeit haben + zu + Infinitiv، بلا für|لا تقل für zu kommen|Ich habe keine Zeit für zu kommen.|Ich habe keine Zeit zu kommen.|zu + Infinitiv يحل محل «لـ» في هذا التركيب، ولا تحتاج für.|Ich habe morgen keine Zeit zu kommen.|ليس لدي وقت للمجيء غدًا.|Dann verschieben wir es.|إذن نؤجله.|Ich habe am Freitag keine Zeit zu kommen.|ليس لدي وقت للمجيء يوم الجمعة.|Dann verschieben wir es.|إذن نؤجله.|وقت;مصدر;خطأ',
  'error-gefaellt-mir|Das gefällt mir.|يعجبني ذلك.|عكس ترتيب gefallen: الشيء فاعل، الشخص Dativ|تسوق;هدية;رأي|neutral|توضيحية|A2|shopping;language|gefallen + Dativ (الشخص) + Nominativ (الشيء)|لا تقل ich gefalle das|Ich gefalle das.|Das gefällt mir.|الشيء هو الفاعل، والشخص المتأثر في حالة Dativ.|Die Wohnung gefällt mir sehr.|تعجبني الشقة كثيرًا.|Mir auch, besonders die Küche.|تعجبني أيضًا، خصوصًا المطبخ.|Wie findest du das Sofa?|كيف تجد الأريكة؟|Es gefällt mir, aber es ist teuer.|تعجبني، لكنها غالية.|إعجاب;Dativ;خطأ',
  'error-sport-treiben|Ich treibe Sport.|أمارس الرياضة.|استخدام spielen مع Sport بدل treiben/machen|رياضة;صحة;وقت فراغ|neutral|يومية|A2|leisure;health|Sport treiben أو Sport machen؛ spielen تُستعمل مع لعبة محددة|لا تقل Sport spielen في هذا المعنى العام|Ich spiele Sport.|Ich treibe Sport.|«Sport» نشاط عام يُمارس، لا لعبة تُلعب.|Ich treibe dreimal pro Woche Sport.|أمارس الرياضة ثلاث مرات أسبوعيًا.|Was machst du?|ماذا تمارس؟|Ich gehe schwimmen.|أذهب للسباحة.|Dann ist das dein Sport.|إذن هذه هي رياضتك.|رياضة;تلازم;خطأ',
  'error-duschen|Ich dusche mich.|أستحم.|استخدام machen مع Dusche بدل الفعل duschen|منزل;صباح;فندق|neutral|يومية|A1|home;health|sich duschen فعل انعكاسي؛ Dusche اسم مؤنث|لا تقل ich mache eine Dusche|Ich mache eine Dusche.|Ich dusche mich.|الألمانية تفضّل الفعل duschen على تركيب «أخذ دش».|Ich dusche mich jeden Morgen.|أستحم كل صباح.|Ich dusche mich zuerst, dann frühstücke ich.|أستحم أولًا ثم أفطر.|Gut, ich warte in der Küche.|حسنًا، سأنتظر في المطبخ.|استحمام;فعل;خطأ',
  'error-nach-hause-gegangen|Ich bin nach Hause gegangen.|ذهبت إلى المنزل.|استخدام haben مع أفعال الحركة التي تأخذ sein|عودة;مساء;سفر|neutral|توضيحية|A2|language;home|الأفعال التي تعبّر عن انتقال من مكان إلى آخر تأخذ sein في التام|gehen تأخذ sein: ich bin gegangen|Ich habe nach Hause gegangen.|Ich bin nach Hause gegangen.|الفعل gehen يكوّن التام مع sein، لا haben.|Ich bin müde nach Hause gegangen.|ذهبت إلى المنزل وأنا متعب.|Ich bin nach Hause gegangen.|ذهبت إلى المنزل.|Das war eine lange Schicht.|كانت وردية طويلة.|حركة;sein;خطأ',
  'error-zu-hause-geblieben|Ich bin zu Hause geblieben.|بقيت في المنزل.|استخدام haben مع bleiben بدل sein|عطلة;مرض;طقس|neutral|توضيحية|A2|language;home|bleiben يكوّن التام مع sein: ich bin geblieben|لا تقل ich habe geblieben|Ich habe zu Hause geblieben.|Ich bin zu Hause geblieben.|bleiben من أفعال الحركة/الحالة التي تأخذ sein.|Ich bin am Wochenende zu Hause geblieben.|بقيت في المنزل في عطلة نهاية الأسبوع.|Ich bin am Wochenende zu Hause geblieben, weil ich krank war.|بقيت في المنزل في عطلة نهاية الأسبوع لأنني كنت مريضًا.|Dann hast du dich hoffentlich erholt.|إذن أتمنى أنك تعافيت.|البقاء;sein;خطأ',
  'error-weil-verb|Ich kann nicht kommen, weil ich keine Zeit habe.|لا أستطيع المجيء لأنني لا أملك وقتًا.|وضع الفعل في الموضع الثاني بعد weil بدل نهاية الجملة|اعتذار;عمل;موعد|neutral|توضيحية|A2|language;time|weil + Nebensatz: الفعل المصرّف في النهاية|لا تضع الفعل بعد weil مباشرة|Ich kann nicht kommen, weil ich habe keine Zeit.|Ich kann nicht kommen, weil ich keine Zeit habe.|الجملة التابعة بعد weil تنقل الفعل المصرّف إلى النهاية.|Ich kann nicht kommen, weil ich noch arbeiten muss.|لا أستطيع المجيء لأنني ما زلت مضطرًا للعمل.|Ich kann nicht kommen, weil ich keine Zeit habe.|لا أستطيع المجيء لأنني لا أملك وقتًا.|Dann ein andermal.|إذن في مرة أخرى.|سبب;ترتيب;خطأ',
  'error-obwohl-verb|Obwohl es regnet, gehe ich spazieren.|رغم أن المطر ينزل، أذهب في نزهة.|الخلط بين ترتيب الجملة بعد obwohl وترتيب الجملة الرئيسية|طقس;نزهة;عناد|neutral|توضيحية|B1|language;weather|obwohl + Nebensatz (الفعل آخرًا)، ثم Hauptsatz (الفعل ثانيًا)|لا تبدأ الجملة الرئيسية بعد obwohl بترتيب الجملة التابعة|Obwohl es regnet, ich gehe spazieren.|Obwohl es regnet, gehe ich spazieren.|الجملة التابعة تنتهي بالفعل، لذلك تحتل الجملة الرئيسية الموضع الأول بعدها فيأتي الفعل ثانيًا.|Obwohl es regnet, gehe ich jeden Tag spazieren.|رغم المطر، أذهب في نزهة كل يوم.|Obwohl es regnet, gehe ich spazieren.|رغم أن المطر ينزل، أذهب في نزهة.|Du bist wirklich konsequent.|أنت حقًا مثابر.|تنازل;ترتيب;خطأ',
  'error-schweiz|Ich fahre in die Schweiz.|أسافر إلى سويسرا.|استخدام nach مع دولة تحتاج أداة تعريف|سفر;حدود;عطلة|neutral|توضيحية|A2|travel;language|الدول التي لها أداة (die Schweiz, die Türkei, die USA, der Iran) تأخذ in + Akkusativ|لا تقل nach Schweiz|Ich fahre nach der Schweiz.|Ich fahre in die Schweiz.|بعض أسماء الدول تأخذ أداة تعريف، لذلك تُستعمل in بدل nach.|Ich fahre nächste Woche in die Schweiz.|أسافر إلى سويسرا الأسبوع القادم.|Ich fahre in die Schweiz.|أسافر إلى سويسرا.|Mit dem Zug?|بالقطار؟|سفر;حرف جر;خطأ',
]

const seen = new Set<string>()

function parse(row: string): EncyclopediaEntry {
  const fields = row.split('|')
  // The source rows allow a varying amount of evidence: one or two examples,
  // then two to four dialogue turns. Everything after the fixed header is
  // paired, and the last field is always the tag list.
  if (![21, 23, 25, 27].includes(fields.length)) {
    throw new Error(`error row ${fields[0]}: unexpected field count ${fields.length}`)
  }
  const [
    id,
    de,
    ar,
    fn,
    situations,
    register,
    tone,
    level,
    domains,
    grammar,
    fixed,
    wrong,
    right,
    why,
  ] = fields
  const tags = fields[fields.length - 1]
  const body = fields.slice(14, -1)
  const exampleCount = body.length === 6 ? 1 : 2
  const examples = Array.from({ length: exampleCount }, (_, index) => ({
    de: body[index * 2],
    ar: body[index * 2 + 1],
  }))
  const dialogueBody = body.slice(exampleCount * 2)
  if (dialogueBody.length % 2 !== 0 || dialogueBody.length < 4) {
    throw new Error(`error row ${id}: incomplete dialogue`)
  }
  const dialogue = Array.from(
    { length: dialogueBody.length / 2 },
    (_, index) => ({
      speaker: index % 2 === 0 ? 'A' : 'B',
      de: dialogueBody[index * 2],
      ar: dialogueBody[index * 2 + 1],
    }),
  )
  if (seen.has(id)) throw new Error(`duplicate error id: ${id}`)
  seen.add(id)
  return {
    id,
    type: 'error',
    de,
    ar,
    function: fn,
    situations: situations.split(';'),
    register: register as EncyclopediaRegister,
    tone,
    level: level as EncyclopediaLevel,
    domains: domains.split(';') as EncyclopediaDomain[],
    grammar,
    fixed,
    variants: [],
    examples,
    dialogue,
    mistake: { wrong, right, why },
    tags: tags.split(';'),
  }
}

export const ERROR_ENTRIES: EncyclopediaEntry[] = ROWS.map(parse)
