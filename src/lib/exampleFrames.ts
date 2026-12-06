import type { Verb } from './types'
import { PERSONS } from './grammar'
import { arabicForm } from './arabic'

type Frame = {
  /** German object/complement after the finite verb, without subject or reflexive pronoun. */
  de: string
  /** Arabic object/complement after the Arabic verb. */
  ar: string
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
  müssen: { de: 'morgen früh aufstehen', ar: 'الاستيقاظ مبكرًا غدًا', modal: 'müssen', arTo: true },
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
  glauben: { de: 'an das Gute', ar: 'بالخير' },
  halten: { de: 'an der Haltestelle', ar: 'عند المحطة' },
  nennen: { de: 'das Kind', ar: 'الطفل' },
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
  gelten: { de: 'als zuverlässig', ar: '', arAdj: 'موثوق' },
  stellen: { de: 'die Tasche hierhin', ar: 'الحقيبة هنا' },
  spielen: { de: 'im Hof', ar: 'في الفناء' },
  arbeiten: { de: 'in dieser Firma', ar: 'في هذه الشركة' },
  brauchen: { de: 'einen Termin', ar: 'موعدًا' },
  folgen: { de: 'dem Weg', ar: 'الطريق' },
  lernen: { de: 'Deutsch', ar: 'الألمانية' },
  bestehen: { de: 'die Prüfung', ar: 'الامتحان' },
  verstehen: { de: 'die Frage', ar: 'السؤال' },
  setzen: { de: 'auf den Stuhl', ar: 'على الكرسي', reflexive: 'acc' },
  bekommen: { de: 'Besuch', ar: 'زوار' },
  beginnen: { de: 'um neun Uhr', ar: 'في الساعة التاسعة' },
  erzählen: { de: 'vom Tag', ar: 'عن اليوم' },
  versuchen: { de: 'mehr Deutsch zu sprechen', ar: 'التحدث بالألمانية أكثر' },
  schreiben: { de: 'eine E-Mail', ar: 'بريدًا إلكترونيًا' },
  laufen: { de: 'im Park', ar: 'في الحديقة' },
  erklären: { de: 'das Formular', ar: 'الاستمارة' },
  entsprechen: { de: 'den Vorschriften', ar: 'اللوائح' },
  sitzen: { de: 'im Zug', ar: 'في القطار' },
  ziehen: { de: 'den Wagen', ar: 'العربة' },
  scheinen: { de: 'müde zu sein', ar: '', arAdj: 'متعب' },
  fallen: { de: 'hin', ar: 'على الأرض' },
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
  schließen: { de: 'um acht Uhr', ar: 'في الثامنة' },
  fühlen: { de: 'besser', ar: 'بتحسن', reflexive: 'acc' },
  bieten: { de: 'viele Möglichkeiten', ar: 'فرصًا كثيرة' },
  interessieren: { de: 'für Kunst', ar: 'بالفن', reflexive: 'acc' },
  erinnern: { de: 'an den Termin', ar: 'الموعد', reflexive: 'acc' },
  anbieten: { de: 'etwas', ar: 'شيئًا' },
  studieren: { de: 'Informatik', ar: 'المعلوماتية' },
  verbinden: { de: 'die beiden Städte', ar: 'المدينتين' },
  ansehen: { de: 'das Formular', ar: 'الاستمارة', reflexive: 'dat' },
  fehlen: { de: 'im Büro', ar: 'عن المكتب' },
  bedeuten: { de: 'etwas', ar: 'شيئًا' },
  vergleichen: { de: 'die Preise', ar: 'الأسعار' },
  beantragen: { de: 'einen Pass', ar: 'للحصول على جواز سفر' },
  anmelden: { de: 'beim Bürgeramt', ar: 'في مكتب المواطنين', reflexive: 'acc', arReflexive: true },
  kündigen: { de: 'den Vertrag', ar: 'العقد' },
  vereinbaren: { de: 'einen Termin', ar: 'مع الطبيب' },
  unterschreiben: { de: 'den Vertrag', ar: 'العقد' },
  ausfüllen: { de: 'das Formular', ar: 'الاستمارة' },
  einreichen: { de: 'die Unterlagen', ar: 'جديدة' },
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
  spazieren: { de: 'im Park', ar: 'في الحديقة' },
  rennen: { de: 'schnell', ar: 'بسرعة' },
  einsteigen: { de: 'in den Bus', ar: 'إلى الباص' },
  aussteigen: { de: 'an der Haltestelle', ar: 'عند المحطة' },
  umsteigen: { de: 'in den Zug', ar: 'إلى القطار' },
  ankommen: { de: 'in Berlin', ar: 'إلى برلين' },
  abfahren: { de: 'um acht Uhr', ar: 'في الثامنة' },
  zurückkommen: { de: 'nach Hause', ar: 'إلى المنزل' },
  parken: { de: 'das Auto vor dem Haus', ar: 'السيارة أمام المنزل' },
  verdienen: { de: 'genug Geld', ar: 'مالًا كافيًا' },
  sparen: { de: 'für den Urlaub', ar: 'للعطلة' },
  ausgeben: { de: 'viel Geld', ar: 'الكثير من المال' },
  bewerben: { de: 'um die Stelle', ar: 'على الوظيفة', reflexive: 'acc' },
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
  hoffen: { de: 'auf gutes Wetter', ar: 'في طقس جيد' },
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
  kennenlernen: { de: 'neue Leute', ar: 'أشخاصًا جدد' },
  vertrauen: { de: 'dem Freund', ar: 'بالصديق' },
  speichern: { de: 'die Datei', ar: 'الملف' },
  löschen: { de: 'die Nachricht', ar: 'الرسالة' },
  tippen: { de: 'den Text', ar: 'النص' },
  drücken: { de: 'den Knopf', ar: 'الزر' },
  klicken: { de: 'auf den Link', ar: 'على الرابط' },
  herunterladen: { de: 'die App', ar: 'التطبيق' },
  verhandeln: { de: 'über den Vertrag', ar: 'بشأن العقد' },
  verzichten: { de: 'auf das Auto', ar: 'عن السيارة' },
  vermeiden: { de: 'den Stress', ar: 'التوتر' },
  verursachen: { de: 'ein Problem', ar: 'مشكلة' },
  ermöglichen: { de: 'neue Chancen', ar: 'فرصًا جديدة' },
  erfordern: { de: 'mehr Zeit', ar: 'وقتًا أكثر' },
  berücksichtigen: { de: 'die Kosten', ar: 'التكاليف' },
  beeinflussen: { de: 'die Entscheidung', ar: 'القرار' },
  zunehmen: { de: '', ar: '' },
  abnehmen: { de: '', ar: '' },
}

const ACC = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich']
const DAT = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich']
const AR_REF = ['نفسي', 'نفسك', 'نفسه', 'أنفسنا', 'أنفسكم', 'أنفسهم']
const PARTICIPLES = new Set(['gekonnt', 'gemusst', 'gedurft', 'gesollt', 'gewollt', 'gemocht'])

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function subjectFor(person: number): string {
  const de = PERSONS[person].de.split('/')[0]
  return capitalize(de)
}

function arabicFirst(value: string): string {
  return value.split(' / ')[0]
}

function adjectiveFor(base: string, person: number): string {
  return `${base}${person >= 3 ? 'ين' : 'ًا'}`
}

export function matchingExample(
  verb: Verb,
  tenseId: string,
  person: number,
  form: string,
): { de: string; ar: string } | null {
  const frame = FRAMES[verb.inf]
  if (!frame) return null

  const tokens = form.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return null
  const head = tokens[0]
  const tailTokens = tokens.slice(1)

  if (frame.modal && tailTokens.length > 0) {
    const last = tailTokens[tailTokens.length - 1]
    if (PARTICIPLES.has(last)) {
      tailTokens[tailTokens.length - 1] = frame.modal
    }
  }

  const tail = tailTokens.join(' ')
  const reflexive = frame.reflexive
    ? frame.reflexive === 'dat'
      ? DAT[person]
      : ACC[person]
    : ''
  const body = [reflexive, frame.de].filter(Boolean).join(' ')
  const de = `${subjectFor(person)} ${head}${body ? ` ${body}` : ''}${tail ? ` ${tail}` : ''}.`

  const arForm = arabicFirst(arabicForm(verb, tenseId, person))
  const arReflexive = frame.reflexive && frame.arReflexive ? AR_REF[person] : ''
  let arBody = frame.arAdj ? adjectiveFor(frame.arAdj, person) : frame.ar
  if (frame.arTo && /اضطر/.test(arForm)) arBody = `إلى ${arBody}`
  const ar = [arForm, arReflexive, arBody].filter(Boolean).join(' ') + '.'

  return { de, ar }
}
