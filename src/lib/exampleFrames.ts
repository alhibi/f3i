import type { Verb } from './types'
import { PERSONS, conjugate } from './grammar'
import { arabicForm } from './arabic'

type Frame = {
  /** German object/complement after the finite verb, without subject or reflexive pronoun. */
  de: string
  /** Arabic object/complement after the Arabic verb. */
  ar: string
  /**
   * A fixed German subject for verbs that do not take a person as subject in a
   * natural example ("das betrifft alle", "die Zeit vergeht"). The example is
   * then built in the third person singular for every cell, so it illustrates
   * the tense rather than the pronoun.
   */
  subject?: string
  /** Arabic rendering of `subject`; Arabic needs it only when it is explicit. */
  arSubject?: string
  /** `arSubject` is feminine, so the Arabic verb takes its feminine form. */
  arSubjectFeminine?: boolean
  /** Add a German reflexive pronoun (accusative or dative). */
  reflexive?: 'acc' | 'dat'
  /** Add the Arabic reflexive pronoun (نفسي…); only where Arabic actually uses it. */
  arReflexive?: boolean
  /** Arabic predicate adjective; agrees with the subject (متعب، جالس، موثوق…). */
  arAdj?: string
  /** Infinitive used instead of the participle in perfect/plusquam (Ersatzinfinitiv). */
  modal?: string
  /** Separate the Arabic complement with إلى (for müssen + infinitive). */
  arTo?: boolean
}

const FRAMES: Record<string, Frame> = {
  sein: { de: 'müde', ar: '', arAdj: 'متعب' },
  haben: { de: 'einen Termin', ar: 'موعد' },
  werden: { de: 'müde', ar: '', arAdj: 'متعب' },
  können: { de: 'gut Deutsch sprechen', ar: 'التحدث بالألمانية جيدًا', modal: 'können' },
  // "früher" fits both the present and the past unreal forms; "morgen früh"
  // would contradict the unreal past ("hätte ... morgen früh ...").
  müssen: { de: 'früher aufstehen', ar: 'الاستيقاظ مبكرًا', modal: 'müssen', arTo: true },
  sagen: { de: 'die Wahrheit', ar: 'الحقيقة' },
  machen: { de: 'das am Wochenende', ar: 'ذلك في نهاية الأسبوع' },
  geben: { de: 'dem Kind den Schlüssel', ar: 'الطفل المفتاح' },
  kommen: { de: 'nach Hause', ar: 'إلى المنزل' },
  sollen: { de: 'mehr Wasser trinken', ar: 'شرب ماء أكثر', modal: 'sollen' },
  wollen: { de: 'in Deutschland studieren', ar: 'الدراسة في ألمانيا', modal: 'wollen' },
  gehen: { de: 'zum Bahnhof', ar: 'إلى محطة القطار' },
  wissen: { de: 'die Antwort', ar: 'الجواب' },
  sehen: { de: 'den Bus', ar: 'الباص' },
  lassen: { de: 'die Tür offen', ar: 'الباب مفتوحًا' },
  stehen: { de: 'an der Haltestelle', ar: 'عند المحطة' },
  finden: { de: 'den Schlüssel', ar: 'المفتاح' },
  bleiben: { de: 'sitzen', ar: '', arAdj: 'جالس' },
  liegen: { de: 'im Bett', ar: 'في السرير' },
  heißen: { de: 'Anna', ar: 'آنا' },
  denken: { de: 'an die Familie', ar: 'في العائلة' },
  nehmen: { de: 'das Medikament', ar: 'الدواء' },
  tun: { de: 'etwas für dich', ar: 'شيئًا من أجلك' },
  dürfen: { de: 'hier parken', ar: 'بالوقوف هنا', modal: 'dürfen' },
  // «أعتقد بالخير» is not idiomatic for "glauben an das Gute"; use the
  // transitive "das glauben" that matches the Arabic spec «يعتقد».
  glauben: { de: 'das', ar: 'ذلك' },
  halten: { de: 'die Hand des Kindes', ar: 'يد الطفل' },
  nennen: { de: 'das Kind Anna', ar: 'الطفل آنا' },
  mögen: { de: 'diese Stadt', ar: 'هذه المدينة' },
  zeigen: { de: 'den Weg', ar: 'الطريق' },
  führen: { de: 'ein kleines Café', ar: 'مقهى صغيرًا' },
  sprechen: { de: 'etwas langsamer', ar: 'ببطء أكثر' },
  bringen: { de: 'die Rechnung', ar: 'الفاتورة' },
  leben: { de: 'in Berlin', ar: 'في برلين' },
  fahren: { de: 'nach Hamburg', ar: 'إلى هامبورغ' },
  meinen: { de: 'das', ar: 'ذلك' },
  fragen: { de: 'am Empfang', ar: 'عند الاستقبال' },
  kennen: { de: 'einen guten Arzt', ar: 'طبيبًا جيدًا' },
  stellen: { de: 'die Tasche hierhin', ar: 'الحقيبة هنا' },
  spielen: { de: 'im Hof', ar: 'في الفناء' },
  arbeiten: { de: 'in dieser Firma', ar: 'في هذه الشركة' },
  brauchen: { de: 'einen Termin', ar: 'موعد' },
  folgen: { de: 'dem Weg', ar: 'الطريق' },
  lernen: { de: 'Deutsch', ar: 'الألمانية' },
  bestehen: { de: 'die Prüfung', ar: 'الامتحان' },
  verstehen: { de: 'die Frage', ar: 'السؤال' },
  setzen: { de: 'auf den Stuhl', ar: 'على الكرسي', reflexive: 'acc' },
  bekommen: { de: 'eine Einladung', ar: 'دعوة' },
  beginnen: { de: 'um neun Uhr', ar: 'في الساعة التاسعة' },
  erzählen: { de: 'vom Tag', ar: 'عن اليوم' },
  versuchen: { de: 'mehr Deutsch zu sprechen', ar: 'التحدث بالألمانية أكثر' },
  schreiben: { de: 'eine E-Mail', ar: 'بريدًا إلكترونيًا' },
  laufen: { de: 'zum Supermarkt', ar: 'إلى السوبرماركت' },
  erklären: { de: 'das Formular', ar: 'الاستمارة' },
  entsprechen: { de: 'den Anforderungen', ar: 'المتطلبات' },
  sitzen: { de: 'im Zug', ar: 'في القطار' },
  ziehen: { de: 'den Wagen', ar: 'العربة' },
  scheinen: { de: 'müde', ar: '', arAdj: 'متعب' },
  fallen: { de: 'vom Fahrrad', ar: 'من الدراجة' },
  gehören: { de: 'zur Familie', ar: 'إلى العائلة' },
  erhalten: { de: 'eine Bestätigung', ar: 'تأكيدًا' },
  treffen: { de: 'einen Freund', ar: 'صديقًا' },
  suchen: { de: 'eine Wohnung', ar: 'شقة' },
  legen: { de: 'das Dokument auf den Tisch', ar: 'المستند على الطاولة' },
  vorstellen: { de: '', ar: '', reflexive: 'acc', arReflexive: true },
  handeln: { de: 'in dieser Situation', ar: 'في هذا الموقف' },
  erreichen: { de: 'das Ziel', ar: 'الهدف' },
  tragen: { de: 'einen Mantel', ar: 'معطفًا' },
  schaffen: { de: 'das', ar: 'ذلك' },
  lesen: { de: 'einen Roman', ar: 'رواية' },
  verlieren: { de: 'den Schlüssel', ar: 'المفتاح' },
  darstellen: { de: 'die Kosten', ar: 'التكاليف' },
  erkennen: { de: 'das Bild', ar: 'الصورة' },
  entwickeln: { de: 'eine neue App', ar: 'تطبيقًا جديدًا' },
  reden: { de: 'über den Termin', ar: 'عن الموعد' },
  aussehen: { de: 'müde', ar: '', arAdj: 'متعب' },
  erscheinen: { de: 'pünktlich', ar: 'في الموعد' },
  bilden: { de: 'eine Gruppe', ar: 'مجموعة' },
  anfangen: { de: 'mit der Arbeit', ar: 'بالعمل' },
  erwarten: { de: 'den Gast', ar: 'الضيف' },
  wohnen: { de: 'in einer kleinen Wohnung', ar: 'في شقة صغيرة' },
  warten: { de: 'auf den Bus', ar: 'الباص' },
  helfen: { de: 'dem Nachbarn', ar: 'الجار' },
  gewinnen: { de: 'den Wettbewerb', ar: 'المسابقة' },
  schließen: { de: 'das Geschäft', ar: 'المتجر' },
  fühlen: { de: 'besser', ar: 'بتحسن', reflexive: 'acc' },
  bieten: { de: 'viele Möglichkeiten', ar: 'فرصًا كثيرة' },
  interessieren: { de: 'für Kunst', ar: 'بالفن', reflexive: 'acc' },
  erinnern: { de: 'an den Termin', ar: 'الموعد', reflexive: 'acc' },
  anbieten: { de: 'etwas', ar: 'شيئًا' },
  studieren: { de: 'Informatik', ar: 'المعلوماتية' },
  verbinden: { de: 'die beiden Städte', ar: 'المدينتين' },
  ansehen: { de: 'das Formular', ar: 'الاستمارة', reflexive: 'dat' },
  fehlen: { de: 'im Büro', ar: 'عن المكتب' },
  vergleichen: { de: 'die Preise', ar: 'الأسعار' },
  beantragen: { de: 'einen Pass', ar: 'للحصول على جواز سفر' },
  anmelden: { de: 'beim Bürgeramt', ar: 'في مكتب المواطنين', reflexive: 'acc', arReflexive: true },
  kündigen: { de: 'den Vertrag', ar: 'العقد' },
  vereinbaren: { de: 'einen Termin', ar: '' },
  unterschreiben: { de: 'den Vertrag', ar: 'العقد' },
  ausfüllen: { de: 'das Formular', ar: 'الاستمارة' },
  einreichen: { de: 'die Unterlagen', ar: '' },
  verlängern: { de: 'den Vertrag', ar: 'العقد' },
  bestätigen: { de: 'den Termin', ar: 'الموعد' },
  empfehlen: { de: 'das Restaurant', ar: 'بالمطعم' },
  entscheiden: { de: 'für diese Wohnung', ar: 'بشأن هذه الشقة', reflexive: 'acc' },
  umziehen: { de: 'nach Berlin', ar: 'إلى برلين' },
  vergessen: { de: 'den Termin', ar: 'الموعد' },
  wiederholen: { de: 'die Frage', ar: 'السؤال' },
  übersetzen: { de: 'den Text', ar: 'النص' },
  kaufen: { de: 'ein neues Handy', ar: 'هاتفًا جديدًا' },
  verkaufen: { de: 'das Auto', ar: 'السيارة' },
  bezahlen: { de: 'die Rechnung', ar: 'الفاتورة' },
  frühstücken: { de: 'um acht Uhr', ar: 'في الثامنة' },
  essen: { de: 'ein Sandwich', ar: 'شطيرة' },
  trinken: { de: 'einen Kaffee', ar: 'قهوة' },
  kochen: { de: 'eine Suppe', ar: 'حساءً' },
  schwimmen: { de: 'im See', ar: 'في البحيرة' },
  singen: { de: 'ein Lied', ar: 'أغنية' },
  tanzen: { de: 'mit Freunden', ar: 'مع الأصدقاء' },
  lachen: { de: 'laut', ar: 'بصوت عالٍ' },
  schlafen: { de: 'acht Stunden', ar: 'ثماني ساعات' },
  aufstehen: { de: 'um sechs Uhr', ar: 'في السادسة' },
  einschlafen: { de: 'schnell', ar: 'بسرعة' },
  anziehen: { de: 'die Jacke', ar: 'السترة' },
  ausziehen: { de: 'die Schuhe', ar: 'الحذاء' },
  putzen: { de: 'die Wohnung', ar: 'الشقة' },
  waschen: { de: 'die Wäsche', ar: 'الغسيل' },
  reparieren: { de: 'das Fahrrad', ar: 'الدراجة' },
  bauen: { de: 'ein Haus', ar: 'منزلًا' },
  schneiden: { de: 'das Brot', ar: 'الخبز' },
  öffnen: { de: 'das Fenster', ar: 'النافذة' },
  schicken: { de: 'ein Paket', ar: 'طردًا' },
  holen: { de: 'die Kinder', ar: 'الأطفال' },
  abholen: { de: 'das Paket', ar: 'الطرد' },
  besuchen: { de: 'die Großeltern', ar: 'الأجداد' },
  einladen: { de: 'die Freunde', ar: 'الأصدقاء' },
  zumachen: { de: 'das Fenster', ar: 'النافذة' },
  einkaufen: { de: 'im Supermarkt', ar: 'في السوبرماركت' },
  bestellen: { de: 'eine Pizza', ar: 'بيتزا' },
  liefern: { de: 'das Paket', ar: 'الطرد' },
  probieren: { de: 'den Kuchen', ar: 'الكعكة' },
  reservieren: { de: 'einen Tisch', ar: 'طاولة' },
  fliegen: { de: 'nach Berlin', ar: 'إلى برلين' },
  reisen: { de: 'nach Italien', ar: 'إلى إيطاليا' },
  spazieren: { de: 'im Park', ar: 'في المنتزه' },
  rennen: { de: 'schnell', ar: 'بسرعة' },
  einsteigen: { de: 'in den Bus', ar: 'الباص' },
  aussteigen: { de: 'an der Haltestelle', ar: 'عند المحطة' },
  umsteigen: { de: 'in den Zug', ar: 'وسيلة النقل إلى القطار' },
  ankommen: { de: 'in Berlin', ar: 'إلى برلين' },
  abfahren: { de: 'um acht Uhr', ar: 'في الثامنة' },
  zurückkommen: { de: 'nach Hause', ar: 'إلى المنزل' },
  parken: { de: 'das Auto vor dem Haus', ar: 'السيارة أمام المنزل' },
  verdienen: { de: 'genug Geld', ar: 'مالًا كافيًا' },
  sparen: { de: 'für den Urlaub', ar: 'للعطلة' },
  ausgeben: { de: 'viel Geld', ar: 'الكثير من المال' },
  bewerben: { de: 'um die Stelle', ar: 'للوظيفة', reflexive: 'acc' },
  einstellen: { de: 'neue Mitarbeiter', ar: 'موظفين جدد' },
  entlassen: { de: 'einen Mitarbeiter', ar: 'موظفًا' },
  leiten: { de: 'das Team', ar: 'الفريق' },
  organisieren: { de: 'das Treffen', ar: 'اللقاء' },
  planen: { de: 'die Reise', ar: 'الرحلة' },
  buchen: { de: 'ein Hotel', ar: 'فندقًا' },
  antworten: { de: 'auf die Frage', ar: 'على السؤال' },
  rufen: { de: 'ein Taxi', ar: 'سيارة أجرة' },
  anrufen: { de: 'die Mutter', ar: 'بالأم' },
  hören: { de: 'Musik', ar: 'الموسيقى' },
  zuhören: { de: 'dem Lehrer', ar: 'المعلّم' },
  hoffen: { de: 'auf gutes Wetter', ar: 'أن يكون الطقس جيدًا' },
  wünschen: { de: 'ein Fahrrad', ar: 'دراجة', reflexive: 'dat' },
  entschuldigen: { de: 'für die Verspätung', ar: 'عن التأخير', reflexive: 'acc' },
  begrüßen: { de: 'die Gäste', ar: 'بالضيوف' },
  danken: { de: 'dem Arzt', ar: 'الطبيب' },
  versprechen: { de: 'dem Kind ein Geschenk', ar: 'الطفل هدية' },
  erlauben: { de: 'dem Kind das Spielen', ar: 'للطفل باللعب' },
  informieren: { de: 'über den Termin', ar: 'عن الموعد', reflexive: 'acc' },
  freuen: { de: 'auf den Urlaub', ar: 'بالعطلة', reflexive: 'acc' },
  ärgern: { de: 'über den Lärm', ar: 'من الضجيج', reflexive: 'acc' },
  sorgen: { de: 'für die Familie', ar: 'بالعائلة' },
  kümmern: { de: 'um die Eltern', ar: 'بالوالدين', reflexive: 'acc' },
  beeilen: { de: '', ar: '', reflexive: 'acc' },
  erholen: { de: 'im Urlaub', ar: 'في العطلة', reflexive: 'acc' },
  leiden: { de: 'unter dem Stress', ar: 'من التوتر' },
  atmen: { de: 'tief', ar: 'بعمق' },
  lieben: { de: 'die Familie', ar: 'العائلة' },
  heiraten: { de: 'die Partnerin', ar: 'الشريكة' },
  kennenlernen: { de: 'neue Leute', ar: 'أشخاص جدد' },
  vertrauen: { de: 'dem Freund', ar: 'بالصديق' },
  speichern: { de: 'die Datei', ar: 'الملف' },
  löschen: { de: 'die Nachricht', ar: 'الرسالة' },
  tippen: { de: 'den Text', ar: 'النص' },
  drücken: { de: 'den Knopf', ar: 'الزر' },
  // Everyday verbs added in the core expansion. Fixed subjects keep verbs
  // such as dauern and kosten in their natural third-person frame.
  zahlen: { de: 'die Rechnung', ar: 'الفاتورة' },
  aufhören: { de: 'mit der Arbeit', ar: 'عن العمل' },
  dauern: { subject: 'der Film', arSubject: 'الفيلم', de: 'zwei Stunden', ar: 'ساعتين' },
  kosten: { subject: 'das Ticket', arSubject: 'التذكرة', arSubjectFeminine: true, de: 'zwanzig Euro', ar: 'عشرين يورو' },
  weinen: { de: '', ar: '' },
  backen: { de: 'einen Kuchen', ar: 'كعكة' },
  mitnehmen: { de: 'den Regenschirm', ar: 'المظلة' },
  mitbringen: { de: 'einen Kuchen', ar: 'كعكة' },
  stattfinden: { subject: 'das Konzert', arSubject: 'الحفل', de: 'am Freitag', ar: 'يوم الجمعة' },
  teilnehmen: { de: 'am Kurs', ar: 'الدورة' },
  verbieten: { de: 'das Rauchen', ar: 'التدخين' },
  sterben: { subject: 'der alte Mann', arSubject: 'الرجل العجوز', de: '', ar: '' },
  funktionieren: { subject: 'das Gerät', arSubject: 'الجهاز', de: 'wieder', ar: 'مرة أخرى' },
  klappen: { subject: 'der Umzug', arSubject: 'الانتقال', de: '', ar: '' },
  stimmen: { subject: 'die Rechnung', arSubject: 'الفاتورة', arSubjectFeminine: true, de: '', ar: '' },
  wechseln: { de: 'den Job', ar: 'الوظيفة' },
  absagen: { de: 'den Termin', ar: 'الموعد' },
  zusagen: { de: '', ar: '' },
  erledigen: { de: 'die Aufgabe', ar: 'المهمة' },
  vorbereiten: { de: 'das Essen', ar: 'الطعام' },
  nachdenken: { de: 'über den Plan', ar: 'الخطة' },
  aufpassen: { de: 'auf die Kinder', ar: 'الأطفال' },
  mitmachen: { de: 'beim Projekt', ar: 'المشروع' },
  wegwerfen: { de: 'die alten Sachen', ar: 'الأشياء القديمة' },
  aufräumen: { de: 'das Zimmer', ar: 'الغرفة' },
  überweisen: { de: 'das Geld', ar: 'المال' },
  // The Arabic spec carries no object tail, so the frame names the object the
  // entry's own example uses: «das Auto abmelden» = «ألغى تسجيل السيارة».
  abmelden: { de: 'das Auto', ar: 'تسجيل السيارة' },
  zurückrufen: { de: 'den Kunden', ar: 'بالعميل' },
  klicken: { de: 'auf den Link', ar: 'على الرابط' },
  herunterladen: { de: 'die App', ar: 'التطبيق' },
  verhandeln: { de: 'über den Vertrag', ar: 'بشأن العقد' },
  verzichten: { de: 'auf das Auto', ar: 'عن السيارة' },
  vermeiden: { de: 'den Stress', ar: 'التوتر' },
  verursachen: { de: 'ein Problem', ar: 'مشكلة' },
  ermöglichen: { de: 'neue Chancen', ar: 'فرصًا جديدة' },
  berücksichtigen: { de: 'die Kosten', ar: 'التكاليف' },
  beeinflussen: { de: 'die Entscheidung', ar: 'القرار' },
  zunehmen: { de: '', ar: '' },
  abnehmen: { de: '', ar: '' },
  // Seven verbs have no natural person-as-subject example: "ich betreffe alle",
  // "ich entstehe ein Problem" and "ich gelte für alle" are not German. Each
  // frame names a fixed subject, so all six person cells show the same correct
  // sentence — it illustrates the tense, not the pronoun. werden stays without
  // a frame on purpose: its K II is its own würde, and a bare predicate after
  // it would be an incomplete clause ("Ich würde müde").
  bedeuten: {
    de: 'eine große Veränderung',
    ar: 'تغييرًا كبيرًا',
    subject: 'das',
    arSubject: 'هذا',
  },
  betreffen: {
    de: 'alle im Team',
    ar: 'كل من في الفريق',
    subject: 'das',
    arSubject: 'هذا',
  },
  entstehen: {
    de: 'schnell',
    ar: 'بسرعة',
    subject: 'das Problem',
    arSubject: 'المشكلة',
    arSubjectFeminine: true,
  },
  erfordern: {
    de: 'viel Geduld',
    ar: 'الكثير من الصبر',
    subject: 'das',
    arSubject: 'هذا',
  },
  ergeben: {
    de: 'ein klares Ergebnis',
    ar: 'نتيجة واضحة',
    subject: 'das',
    arSubject: 'هذا',
  },
  // The Arabic layer renders gelten as يُعتبر, so the frame uses the
  // "gelten als" sense rather than "für alle gelten".
  gelten: {
    de: 'als zuverlässig',
    ar: 'موثوقًا به',
    subject: 'das',
    arSubject: 'هذا',
  },
  vergehen: {
    de: 'schnell',
    ar: 'سريعًا',
    subject: 'die Zeit',
    arSubject: 'الوقت',
  },
  voraussetzen: { de: 'gute Kenntnisse', ar: 'معرفة جيدة' },
  gewährleisten: { de: 'eine sichere Lieferung', ar: 'توصيلًا آمنًا' },
  sicherstellen: { de: 'eine schnelle Lieferung', ar: 'توصيلًا سريعًا' },
  verwirklichen: { de: 'einen alten Traum', ar: 'حلمًا قديمًا' },
  widersprechen: { de: 'der Entscheidung', ar: 'القرار' },
  zurückgreifen: { de: 'auf alte Werkzeuge', ar: 'أدوات قديمة' },
  auseinandersetzen: { de: 'mit dem Thema', ar: 'هذا الموضوع', reflexive: 'acc' },
  hinweisen: { de: 'auf den Termin', ar: 'الموعد' },
  beitragen: { de: 'zum Erfolg', ar: 'نجاح المشروع' },
  // auswirken needs a non-human subject ("Der Stress wirkt sich auf die
  // Gesundheit aus"); a person subject would make every cell ungrammatical.
  auswirken: {
    de: 'auf die Gesundheit',
    ar: 'الصحة',
    reflexive: 'acc',
    subject: 'der Stress',
    arSubject: 'التوتر',
  },
  veranlassen: { de: 'ihn zu einer Änderung', ar: 'إجراء تغيير' },
  bewältigen: { de: 'die schwierige Aufgabe', ar: 'المهمة الصعبة' },
  // Contracts and rules contain something; a person as subject ("ich
  // beinhalte viele Informationen") is not idiomatic, so use a fixed subject.
  beinhalten: { subject: 'der Vertrag', arSubject: 'العقد', de: 'eine Probezeit', ar: 'فترة تجربة' },
  erzielen: { de: 'gute Ergebnisse', ar: 'نتائج جيدة' },
  übernehmen: { de: 'die Verantwortung', ar: 'المسؤولية' },
  überzeugen: { de: 'den Kunden', ar: 'العميل' },
  begründen: { de: 'seine Entscheidung', ar: 'قراره' },
  hervorheben: { de: 'die Vorteile', ar: 'المزايا' },
  einschätzen: { de: 'die Lage', ar: 'الوضع' },
  verweisen: { de: 'auf den Termin', ar: 'الموعد' },
  ausüben: { de: 'einen Beruf', ar: 'مهنةً' },
  ermitteln: { de: 'die Ursache', ar: 'السبب' },
  hervorrufen: { de: 'einen Streit', ar: 'خلافًا' },
  beanstanden: { de: 'die Rechnung', ar: 'الفاتورة' },
}

const ACC = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich']
const DAT = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich']
const AR_REF = ['نفسي', 'نفسك', 'نفسه', 'أنفسنا', 'أنفسكم', 'أنفسهم']
const PARTICIPLES = new Set(['gekonnt', 'gemusst', 'gedurft', 'gesollt', 'gewollt', 'gemocht'])

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function lowercaseFirst(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1)
}

/**
 * Place a fixed subject inside the Arabic predicate without breaking the
 * construction the form already encodes:
 *   لقد عنى        → لقد عنى هذا …        (the perfect particle keeps the verb first)
 *   لكان يخصّ      → لكان هذا يخصّ …      (the unreal auxiliary takes its subject)
 *   يعني / نشأ     → هذا يعني … / المشكلة نشأت …
 */
function arabicWithSubject(
  form: string,
  subject: string,
  tail: string[],
): string {
  const words = form.split(' ').filter(Boolean)
  const first = words[0] ?? ''
  if (first === 'لقد') {
    const [particle, verb, ...rest] = words
    return [particle, verb, subject, ...rest, ...tail].filter(Boolean).join(' ')
  }
  if (/^لك(?:ان|ن)/.test(first)) {
    const [auxiliary, ...rest] = words
    return [auxiliary, subject, ...rest, ...tail].filter(Boolean).join(' ')
  }
  return [subject, ...words, ...tail].filter(Boolean).join(' ')
}

function subjectFor(person: number): string {
  return capitalize(conjugateSubject(person))
}

function conjugateSubject(person: number): string {
  return PERSONS[person].de.split('/')[0]
}

/**
 * A one-word Konjunktiv II of a weak verb (ich sagte, ich machte) is
 * indistinguishable from the indicative preterite, and the same is true of
 * some strong forms. Every unreal example therefore carries an explicit
 * unreal protasis, so the German cannot be read as a real past statement and
 * the Arabic apodosis is not left without the condition it belongs to.
 *
 * "Wenn es möglich wäre, sagte ich die Wahrheit." and, for the past tenses,
 * "Wenn es möglich gewesen wäre, hätte ich die Wahrheit gesagt."
 */
const UNREAL_PRESENT = 'Wenn es möglich wäre'
const UNREAL_PAST = 'Wenn es möglich gewesen wäre'
const UNREAL_PRESENT_AR = 'لو كان ذلك ممكنًا،'

function isUnrealPast(tenseId: string): boolean {
  return tenseId === 'k2.plusquamperfekt' || tenseId === 'k2.futur2'
}

function adjectiveFor(base: string, person: number): string {
  return `${base}${person >= 3 ? 'ين' : 'ًا'}`
}

/**
 * The German finite form of a fixed-subject frame: third person singular of the
 * requested tense. Null when the tense is unknown, so a broken sentence is
 * never emitted.
 */
function fixedSubjectForm(verb: Verb, tenseId: string): string | null {
  for (const mood of conjugate(verb).moods) {
    const tense = mood.tenses.find((item) => item.id === tenseId)
    if (tense) return tense.forms[2] ?? null
  }
  return null
}

/**
 * gefallen + Dativ needs a different dative object for each subject: the
 * dative is the person who is pleased. These pairs keep the roles straight
 * (Ich gefalle dir = أنا أُعجبك, Du gefällst mir = أنت تُعجبني).
 */
const GEFALLEN_PRESENT: Array<{ de: string; ar: string }> = [
  { de: 'Ich gefalle dir.', ar: 'أنا أُعجبك.' },
  { de: 'Du gefällst mir.', ar: 'أنت تُعجبني.' },
  { de: 'Er gefällt mir.', ar: 'هو يُعجبني.' },
  { de: 'Wir gefallen ihm.', ar: 'نحن نُعجبه.' },
  { de: 'Ihr gefallt uns.', ar: 'أنتم تُعجبوننا.' },
  { de: 'Sie gefallen mir.', ar: 'هم يُعجبونني / حضرتك تُعجبني.' },
]

export function matchingExample(
  verb: Verb,
  tenseId: string,
  person: number,
  form: string,
): { de: string; ar: string } | null {
  if (verb.inf === 'gefallen' && tenseId === 'ind.praesens') {
    return GEFALLEN_PRESENT[person] ?? null
  }
  const frame = FRAMES[verb.inf]
  if (!frame) return null
  // "werden" is its own würde; a bare predicate after it would be an
  // incomplete clause ("Ich würde müde"). The curated example is shown.
  if (tenseId.startsWith('k2.') && verb.inf === 'werden') return null

  const unreal = tenseId.startsWith('k2.')
  const fixedSubject = frame.subject
  const sourceForm = fixedSubject ? fixedSubjectForm(verb, tenseId) : form
  if (!sourceForm) return null
  // A fixed subject is third person singular, so its pronoun-shaped material
  // (reflexive, predicate adjective, Arabic agreement) uses that cell.
  const agreement = fixedSubject ? 2 : person

  const tokens = sourceForm.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return null
  const head = tokens[0]
  const tailTokens = tokens.slice(1)

  // The conjugation may already contain the reflexive pronoun. Normalize it
  // into the example body so it appears exactly once and in German word order.
  const reflexive = frame.reflexive
    ? frame.reflexive === 'dat'
      ? DAT[agreement]
      : ACC[agreement]
    : ''
  if (reflexive && tailTokens[0] === reflexive) tailTokens.shift()

  let frameDe = frame.de
  if (frame.modal && tailTokens.length > 0) {
    const participle = tailTokens.findIndex((token) => PARTICIPLES.has(token))
    if (participle >= 0) {
      // Modal + infinitive takes an Ersatzinfinitiv. In Futur II, the
      // auxiliary haben precedes the modal infinitive in the final cluster.
      if (tailTokens[participle + 1] === 'haben') {
        tailTokens.splice(participle, 2, frame.modal)
        frameDe = frame.de.replace(/(\S+)$/, 'haben $1')
      } else {
        tailTokens[participle] = frame.modal
      }
    }
  }

  const tail = tailTokens.join(' ')
  const body = [reflexive, frameDe].filter(Boolean).join(' ')
  const rest = [body, tail].filter(Boolean).join(' ')

  // Konjunktiv II: the protasis precedes the clause, so the finite verb keeps
  // second position and the subject moves behind it (inversion). A fixed
  // subject stays lowercase there: "Wenn es möglich wäre, beträfe das alle."
  const deSubject = fixedSubject
    ? unreal
      ? lowercaseFirst(fixedSubject)
      : capitalize(fixedSubject)
    : unreal
      ? conjugateSubject(person)
      : subjectFor(person)
  const de = unreal
    ? `${isUnrealPast(tenseId) ? UNREAL_PAST : UNREAL_PRESENT}, ${head} ${deSubject}${rest ? ` ${rest}` : ''}.`
    : `${deSubject} ${head}${rest ? ` ${rest}` : ''}.`

  // The Arabic verb agrees with the subject, not with the selected person, when
  // the frame supplies one. Feminine subjects take the second alternative form.
  const arAlternatives = arabicForm(verb, tenseId, agreement).split(' / ')
  const arForm =
    (fixedSubject && frame.arSubjectFeminine
      ? arAlternatives[1] ?? arAlternatives[0]
      : arAlternatives[0]) ?? ''
  const arReflexive = frame.reflexive && frame.arReflexive ? AR_REF[agreement] : ''
  let arBody = frame.arAdj ? adjectiveFor(frame.arAdj, agreement) : frame.ar
  if (frame.arTo && /ضطر/.test(arForm)) arBody = `إلى ${arBody}`
  const arClause = fixedSubject && frame.arSubject
    ? arabicWithSubject(arForm, frame.arSubject, [arReflexive, arBody])
    : [arForm, arReflexive, arBody].filter(Boolean).join(' ')
  const ar = unreal ? `${UNREAL_PRESENT_AR} ${arClause}.` : `${arClause}.`

  return { de, ar }
}
