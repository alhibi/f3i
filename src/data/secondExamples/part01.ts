/**
 * Second examples, batch 01: opening, keeping in touch, checking and
 * reformulating (Redemittel). Each sentence adds a new situation or addressee
 * to the first example on the entry page.
 */
import type { ExamplePair } from './types'

export const PART_01: Record<string, ExamplePair> = {
  'red-open-01': {
    de: 'Entschuldigung, darf ich Sie kurz etwas fragen? Ich finde Gleis sieben nicht.',
    ar: 'عفوًا، هل يمكنني أن أسألك شيئًا سريعًا؟ لا أجد الرصيف السابع.',
  },
  'red-open-02': {
    de: 'Hallo, ich hoffe, ich störe nicht – ich wollte nur schnell ein Paket abholen.',
    ar: 'مرحبًا، أرجو ألا أكون قد قطعت عليك شيئًا – أردت فقط استلام طرد سريعًا.',
  },
  'red-open-03': {
    de: 'Sind Sie von hier? Ich suche nämlich die Ausländerbehörde und mein Handy hat keinen Empfang.',
    ar: 'هل أنت من هنا؟ لأني أبحث عن دائرة الأجانب وهاتفي بلا شبكة.',
  },
  'red-open-04': {
    de: 'Wir kennen uns noch nicht, oder? Darf ich mich zu Ihnen setzen?',
    ar: 'لا أظن أننا تعرّفنا بعد، أليس كذلك؟ هل تسمح لي بالجلوس معكم؟',
  },
  'red-open-05': {
    de: 'Stört es Sie, wenn ich mich dazusetze? Alle anderen Tische sind draußen belegt.',
    ar: 'هل يزعجك أن أجلس معك؟ كل الطاولات الأخرى مشغولة في الخارج.',
  },
  'red-open-06': {
    de: 'Ich wollte mich kurz vorstellen: Ich leite das Projektteam und bin Ihre Ansprechpartnerin für alle Fragen.',
    ar: 'أردت أن أعرّف بنفسي سريعًا: أترأس فريق المشروع وأنا جهة الاتصال لديكم في كل الأسئلة.',
  },
  'red-open-07': {
    de: 'Verzeihung, ich habe Ihren Namen nicht mitbekommen – können Sie ihn mir noch einmal nennen?',
    ar: 'المعذرة، لم أسمع اسمك جيدًا – هل يمكنك أن تذكره لي مرة أخرى؟',
  },
  'red-open-08': {
    de: 'Ich habe schon viel von Ihnen gehört – schön, Sie endlich kennenzulernen. Ihr Kollege hat mir von Ihrer Arbeit erzählt.',
    ar: 'سمعت عنك كثيرًا – من الجميل أن أتعرف عليك أخيرًا. زميلك حدّثني عن عملك.',
  },
  'red-open-09': {
    de: 'Bevor ich es vergesse: Bringen Sie bitte morgen die unterschriebenen Unterlagen mit.',
    ar: 'قبل أن أنسى: أحضر غدًا المستندات الموقعة من فضلك.',
  },
  'red-open-10': {
    de: 'Kennen Sie jemanden hier? Ich bin zum ersten Mal da – ist die Gruppe schon vollständig?',
    ar: 'هل تعرف أحدًا هنا؟ إنها أول مرة أحضر فيها – هل اكتمل العدد؟',
  },
  'red-talk-02': {
    de: 'Lange nicht gesehen! Wie läuft’s bei dir? Du siehst aus, als hättest du gute Neuigkeiten.',
    ar: 'لم نتقابل منذ زمن! كيف تسير أمورك؟ تبدو وكأن لديك أخبارًا سارة.',
  },
  'red-talk-03': {
    de: 'Was macht eigentlich deine Arbeit? Du wolltest doch eine eigene Werkstatt eröffnen.',
    ar: 'كيف تسير أمور عملك في الحقيقة؟ ألم تكن تريد افتتاح ورشة خاصة بك؟',
  },
  'red-talk-04': {
    de: 'Bist du immer noch bei derselben Firma? Ich habe gehört, dass sie umzieht.',
    ar: 'هل ما زلت في الشركة نفسها؟ سمعت أنها ستنتقل إلى مكان آخر.',
  },
  'red-talk-05': {
    de: 'Wie kommst du inzwischen mit der Pflege deines Vaters zurecht?',
    ar: 'كيف تتعامل مع رعاية والدك في الوقت الحالي؟',
  },
  'red-talk-06': {
    de: 'Wir sollten uns mal wieder treffen – vielleicht nächsten Monat, wenn du aus dem Urlaub zurück bist.',
    ar: 'يجب أن نلتقي مرة أخرى – ربما الشهر القادم عندما تعود من العطلة.',
  },
  'red-talk-07': {
    de: 'Hast du am Samstag schon etwas vor? Wir gehen ins Konzert und hätten noch eine Karte übrig.',
    ar: 'هل لديك شيء مخطط له يوم السبت؟ سنذهب إلى حفل موسيقي وبقيت لدينا تذكرة إضافية.',
  },
  'red-talk-08': {
    de: 'Ich melde mich die Tage bei dir – ich muss erst mit meiner Schwester sprechen.',
    ar: 'سأتواصل معك خلال الأيام القادمة – عليّ أولًا أن أتحدث مع أختي.',
  },
  'red-talk-09': {
    de: 'Richte deiner Familie bitte einen Gruß von mir aus – wir sehen uns im Sommer.',
    ar: 'بلّغ عائلتك تحياتي من فضلك – سنلتقي في الصيف.',
  },
  'red-talk-10': {
    de: 'Bis dahin – und pass auf dich auf. Melde dich, wenn du angekommen bist.',
    ar: 'إلى ذلك الحين – واعتنِ بنفسك. أخبرني عندما تصل.',
  },
  'red-check-01': {
    de: 'Habe ich das richtig verstanden, dass ich den Bericht erst am Montag abgeben muss?',
    ar: 'هل فهمت بشكل صحيح أن عليّ تسليم التقرير يوم الاثنين فقط؟',
  },
  'red-check-02': {
    de: 'Ich habe das nicht ganz mitbekommen – könnten Sie es noch einmal sagen? Der Zug war gerade so laut.',
    ar: 'لم أسمع ذلك كاملًا – هل يمكنك قوله مرة أخرى؟ كان القطار صاخبًا جدًا في تلك اللحظة.',
  },
  'red-check-03': {
    de: 'Wie meinen Sie das genau? Soll ich den Termin absagen oder nur verschieben?',
    ar: 'كيف تقصد ذلك بالضبط؟ هل عليّ إلغاء الموعد أم تأجيله فقط؟',
  },
  'red-check-04': {
    de: 'Könnten Sie das noch einmal anders formulieren? Die zweite Regel ist mir noch unklar.',
    ar: 'هل يمكنك صياغة ذلك بطريقة أخرى مرة أخرى؟ القاعدة الثانية ما زالت غير واضحة لي.',
  },
  'red-check-05': {
    de: 'Geht es dabei um eine Beschwerde oder um eine allgemeine Frage?',
    ar: 'هل الأمر يتعلق بشكوى أم بسؤال عام؟',
  },
  'red-check-06': {
    de: 'Das heißt also, ich muss die Wohnung vor Freitag räumen?',
    ar: 'هذا يعني إذن أن عليّ إخلاء الشقة قبل الجمعة؟',
  },
  'red-check-07': {
    de: 'Kannst du mir ein Beispiel dafür geben, wie viel Trinkgeld hier üblich ist?',
    ar: 'هل يمكنك أن تعطيني مثالًا على مقدار البقشيش المعتاد هنا؟',
  },
  'red-check-08': {
    de: 'Was genau ist damit gemeint – mit der Frist von zwei Wochen?',
    ar: 'ما المقصود بالضبط – بالمهلة التي مدتها أسبوعان؟',
  },
  'red-check-09': {
    de: 'Ich bin mir nicht sicher, ob wir dasselbe meinen. Für mich bedeutet „pünktlich“ fünf Minuten vorher, nicht genau zur Minute.',
    ar: 'لست متأكدًا من أننا نقصد الشيء نفسه. بالنسبة لي تعني «في الموعد» الوصول قبل خمس دقائق، لا في الدقيقة ذاتها.',
  },
  'red-check-10': {
    de: 'Kann ich kurz zusammenfassen, was ich verstanden habe? Sie liefern bis Ende Mai und wir zahlen in zwei Raten.',
    ar: 'هل يمكنني أن ألخص سريعًا ما فهمته؟ أنتم تسلّمون حتى نهاية مايو ونحن ندفع على قسطين.',
  },
  'red-repeat-01': {
    de: 'Könnten Sie das bitte wiederholen? Der Name war etwas zu schnell für mich.',
    ar: 'هل يمكنك تكرار ذلك من فضلك؟ كان الاسم سريعًا عليّ بعض الشيء.',
  },
  'red-repeat-02': {
    de: 'Würden Sie bitte etwas langsamer sprechen? Mein Deutsch ist noch nicht sicher genug für dieses Tempo.',
    ar: 'هل يمكنك التحدث ببطء أكثر قليلًا من فضلك؟ ألمانيتي ليست قوية بما يكفي لهذه السرعة بعد.',
  },
  'red-repeat-03': {
    de: 'Wie schreibt man das? Ich muss den Namen auf dem Formular eintragen.',
    ar: 'كيف يُكتب ذلك؟ عليّ كتابة الاسم في النموذج.',
  },
  'red-repeat-04': {
    de: 'Ich habe den Namen nicht verstanden – können Sie ihn bitte buchstabieren? Ich schreibe gerade ein Protokoll.',
    ar: 'لم أفهم الاسم – هل يمكنك تهجئته من فضلك؟ أكتب محضرًا الآن.',
  },
  'red-repeat-05': {
    de: 'Könnten Sie das bitte in einfacheren Worten sagen? Ich bin neu in diesem Bereich.',
    ar: 'هل يمكنك قول ذلك بكلمات أبسط من فضلك؟ أنا جديد في هذا المجال.',
  },
  'red-repeat-06': {
    de: 'Was bedeutet dieses Wort in diesem Zusammenhang? Hier steht „vorbehaltlich“, und ich bin unsicher.',
    ar: 'ماذا تعني هذه الكلمة في هذا السياق؟ مكتوب هنا «vorbehaltlich» وأنا غير متأكد.',
  },
  'red-repeat-07': {
    de: 'Ich kenne das Wort nicht – können Sie es mir erklären? Es kommt in dem Brief von der Versicherung vor.',
    ar: 'لا أعرف هذه الكلمة – هل يمكنك شرحها لي؟ لقد وردت في خطاب التأمين.',
  },
  'red-repeat-08': {
    de: 'Den letzten Teil habe ich nicht verstanden – können Sie ihn wiederholen? Ab der Nummer mit den Gebühren habe ich den Faden verloren.',
    ar: 'لم أفهم الجزء الأخير – هل يمكنك تكراره؟ منذ الرقم الخاص بالرسوم فقدت التسلسل.',
  },
  'red-repeat-09': {
    de: 'Könnten Sie bitte etwas deutlicher sprechen? Ich sitze weiter hinten im Saal.',
    ar: 'هل يمكنك التحدث بوضوح أكبر قليلًا من فضلك؟ أنا جالس في الخلف في القاعة.',
  },
  'red-repeat-10': {
    de: 'Mein Deutsch ist noch nicht so gut – könnten Sie langsam sprechen? Ich verstehe die Hälfte, aber nicht alles.',
    ar: 'ألمانيتي ليست جيدة بعد – هل يمكنك التحدث ببطء؟ أفهم النصف، لكن ليس كل شيء.',
  },
  'red-reform-01': {
    de: 'Anders gesagt: Das Angebot lohnt sich nur, wenn wir mehr Kunden gewinnen.',
    ar: 'بصيغة أخرى: العرض لا يستحق إلا إذا كسبنا عملاء أكثر.',
  },
  'red-reform-02': {
    de: 'Ich versuche es noch einmal anders: Die App speichert Ihre Daten nur auf dem Gerät, nicht im Internet.',
    ar: 'سأحاول مرة أخرى بطريقة مختلفة: التطبيق يحفظ بياناتك على الجهاز فقط، لا على الإنترنت.',
  },
  'red-reform-03': {
    de: 'Was ich sagen will, ist: Wir brauchen nicht mehr Regeln, sondern weniger Bürokratie.',
    ar: 'ما أريد قوله هو: لا نحتاج قواعد أكثر، بل بيروقراطية أقل.',
  },
  'red-reform-04': {
    de: 'Ich meine damit nicht, dass das Projekt gescheitert ist, sondern dass wir einen neuen Plan brauchen.',
    ar: 'لا أقصد بذلك أن المشروع فشل، بل أننا نحتاج خطة جديدة.',
  },
  'red-reform-05': {
    de: 'Um es präziser zu sagen: Die Frist beträgt drei Werktage, nicht drei Wochen.',
    ar: 'لأقولها بدقة أكبر: المهلة ثلاثة أيام عمل، لا ثلاثة أسابيع.',
  },
  'red-reform-06': {
    de: 'Vielleicht habe ich mich missverständlich ausgedrückt – ich wollte damit niemanden kritisieren.',
    ar: 'ربما عبرت عن نفسي بشكل يسهل سوء فهمه – لم أرد بذلك انتقاد أحد.',
  },
  'red-reform-07': {
    de: 'Ich formuliere das mal so: Wir machen erst die Prüfung, dann entscheiden wir über den Urlaub.',
    ar: 'سأصيغها بهذه الطريقة: نجري الاختبار أولًا، ثم نقرر بشأن العطلة.',
  },
  'red-reform-08': {
    de: 'Kurz gesagt: Das Hotel ist gut, aber zu teuer.',
    ar: 'باختصار: الفندق جيد، لكنه غالٍ جدًا.',
  },
  'red-reform-09': {
    de: 'Damit meine ich folgendes: Die Rechnung muss bis zum 15. Mai bezahlt werden.',
    ar: 'أقصد بذلك ما يلي: يجب دفع الفاتورة حتى الخامس عشر من مايو.',
  },
  'red-reform-10': {
    de: 'Lass mich das an einem Beispiel erklären: Wenn du den Bus verpasst, nimmst du einfach die nächste Linie.',
    ar: 'دعني أشرح ذلك بمثال: إذا فاتك الباص، فببساطة خذ الخط التالي.',
  },
  'red-time-01': {
    de: 'Moment, lassen Sie mich kurz nachdenken – ich will Ihnen eine genaue Zahl nennen.',
    ar: 'لحظة، دعني أفكر قليلًا – أريد أن أعطيك رقمًا دقيقًا.',
  },
  'red-time-02': {
    de: 'Das ist eine gute Frage – da muss ich kurz überlegen. Ich frage lieber im Team nach.',
    ar: 'هذا سؤال جيد – يجب أن أفكر قليلًا. أفضّل أن أسأل في الفريق.',
  },
  'red-time-03': {
    de: 'Warten Sie kurz, ich schaue nach, ob wir das Medikament auf Lager haben.',
    ar: 'انتظر لحظة، سأتحقق إن كان الدواء متوفرًا لدينا.',
  },
  'red-time-04': {
    de: 'Ich muss das erst prüfen – die Zahlen im Vertrag stimmen nicht mit meinen Notizen überein.',
    ar: 'يجب أن أتحقق من ذلك أولًا – الأرقام في العقد لا تتطابق مع ملاحظاتي.',
  },
  'red-time-05': {
    de: 'Lass mich kurz sortieren, was du gesagt hast: Erst der Umzug, dann die neue Stelle, und alles in einem Monat?',
    ar: 'دعني أرتب قليلًا ما قلته: أولًا الانتقال، ثم الوظيفة الجديدة، وكل ذلك في شهر واحد؟',
  },
  'red-time-06': {
    de: 'Wie soll ich das sagen? Ich glaube, wir passen als Team einfach nicht zusammen.',
    ar: 'كيف أقول هذا؟ أعتقد أننا ببساطة لا نتناسب كفريق.',
  },
  'red-time-07': {
    de: 'Ich drücke es mal vorsichtig aus: Die letzte Änderung hat den Text nicht besser gemacht.',
    ar: 'سأعبر عنها بحذر: التعديل الأخير لم يجعل النص أفضل.',
  },
  'red-time-08': {
    de: 'Das kann ich Ihnen nicht sofort beantworten – ich schicke Ihnen die genauen Angaben heute Nachmittag per E-Mail.',
    ar: 'لا يمكنني الإجابة على ذلك فورًا – سأرسل لك التفاصيل الدقيقة بعد ظهر اليوم بالبريد الإلكتروني.',
  },
}
