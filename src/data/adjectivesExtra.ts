import type { Adjective } from '../lib/adjectiveTypes'

/**
 * Eight adjectives the first shelf lacked: five for character and three for
 * how a day or a task feels. The bank nouns are chosen so the generated
 * sentences stay plausible, not merely grammatical.
 */
export const EXTRA_ADJECTIVES: Adjective[] = [
  {
    id: 'ehrlich',
    ar: 'صادق',
    level: 'A2',
    theme: 'character',
    comp: 'ehrlicher',
    sup: 'ehrlichsten',
    arAgree: { m: 'صادق', f: 'صادقة', p: 'صادقون' },
    compAr: 'أصدق',
    nouns: {
      m: ['kollege', 'freund', 'kunde'],
      f: ['antwort', 'meinung', 'nachricht'],
      n: ['kind', 'ergebnis', 'gespraech'],
    },
    pairs: [
      { a: 'Seine Antwort', b: 'eine Ausrede', ar: 'إجابته أصدق من عذر.' },
      { a: 'Mein Kollege', b: 'ich', ar: 'زميلي أصدق مني.' },
    ],
    note: 'تصف الشخص والكلام معًا: «eine ehrliche Antwort» إجابة صريحة لا مجاملة.',
  },
  {
    id: 'geduldig',
    ar: 'صبور',
    level: 'B1',
    theme: 'character',
    comp: 'geduldiger',
    sup: 'geduldigsten',
    arAgree: { m: 'صبور', f: 'صبورة', p: 'صبورون' },
    compAr: 'أكثر صبرًا',
    nouns: {
      m: ['lehrer', 'arzt', 'vater'],
      f: ['katze', 'schildkroete', 'lehrerin'],
      n: ['kind', 'tier', 'team'],
    },
    pairs: [
      { a: 'Die Katze', b: 'der Hund', ar: 'القطة أكثر صبرًا من الكلب.' },
      { a: 'Meine Lehrerin', b: 'ich', ar: 'معلمتي أكثر صبرًا مني.' },
    ],
    note: 'المعنى إيجابي دائمًا في الألمانية؛ لا تعني «بطيء الفهم».',
  },
  {
    id: 'zuverlässig',
    ar: 'موثوق',
    level: 'B2',
    theme: 'character',
    comp: 'zuverlässiger',
    sup: 'zuverlässigsten',
    arAgree: { m: 'موثوق', f: 'موثوقة', p: 'موثوقون' },
    compAr: 'أكثر موثوقية',
    nouns: {
      m: ['kollege', 'kunde', 'computer'],
      f: ['verbindung', 'lieferung', 'antwort'],
      n: ['system', 'auto', 'team'],
    },
    pairs: [
      { a: 'Dieser Computer', b: 'mein alter', ar: 'هذا الحاسوب أكثر موثوقية من القديم.' },
      { a: 'Die neue Verbindung', b: 'die alte', ar: 'الوصلة الجديدة أكثر موثوقية من القديمة.' },
    ],
    note: 'تُستعمل للأشخاص والأجهزة والوعود: من يفي بما وعد به.',
  },
  {
    id: 'mutig',
    ar: 'شجاع',
    level: 'B1',
    theme: 'character',
    comp: 'mutiger',
    sup: 'mutigsten',
    arAgree: { m: 'شجاع', f: 'شجاعة', p: 'شجعان' },
    compAr: 'أكثر شجاعة',
    nouns: {
      m: ['kollege', 'freund', 'schritt'],
      f: ['antwort', 'idee', 'frage'],
      n: ['kind', 'team', 'herz'],
    },
    pairs: [
      { a: 'Seine Frage', b: 'meine', ar: 'سؤاله أكثر شجاعة من سؤالي.' },
      { a: 'Mein Bruder', b: 'ich', ar: 'أخي أكثر شجاعة مني.' },
    ],
    note: 'الشجاعة هنا موقف أو قرار، لا قوة جسدية.',
  },
  {
    id: 'neugierig',
    ar: 'فضولي',
    level: 'B1',
    theme: 'character',
    comp: 'neugieriger',
    sup: 'neugierigsten',
    arAgree: { m: 'فضولي', f: 'فضولية', p: 'فضوليون' },
    compAr: 'أكثر فضولًا',
    nouns: {
      m: ['hund', 'kollege', 'vogel'],
      f: ['katze', 'frage', 'stimme'],
      n: ['kind', 'maedchen', 'tier'],
    },
    pairs: [
      { a: 'Die Katze', b: 'der Hund', ar: 'القطة أكثر فضولًا من الكلب.' },
      { a: 'Mein Kind', b: 'ich', ar: 'طفلي أكثر فضولًا مني.' },
    ],
    note: 'إيجابية عند الأطفال والحيوانات، وقد تكون انتقادًا لطيفًا عند الكبار: «Du bist aber neugierig!»',
  },
  {
    id: 'spannend',
    ar: 'مشوّق',
    level: 'A2',
    theme: 'evaluation',
    comp: 'spannender',
    sup: 'spannendsten',
    arAgree: { m: 'مشوّق', f: 'مشوّقة', p: 'مشوّقون' },
    compAr: 'أكثر تشويقًا',
    nouns: {
      m: ['film', 'tag', 'test'],
      f: ['geschichte', 'nachricht', 'reise'],
      n: ['buch', 'video', 'projekt'],
    },
    pairs: [
      { a: 'Der Film', b: 'das Buch', ar: 'الفيلم أكثر تشويقًا من الكتاب.' },
      { a: 'Diese Geschichte', b: 'die erste', ar: 'هذه القصة أكثر تشويقًا من الأولى.' },
    ],
    note: 'تصف ما يجذب الانتباه ويجعلك تنتظر ما سيحدث، لا ما يخيف.',
  },
  {
    id: 'langweilig',
    ar: 'ممل',
    level: 'A2',
    theme: 'evaluation',
    comp: 'langweiliger',
    sup: 'langweiligsten',
    arAgree: { m: 'ممل', f: 'مملة', p: 'مملون' },
    compAr: 'أكثر مللًا',
    nouns: {
      m: ['film', 'tag', 'test'],
      f: ['geschichte', 'aufgabe', 'reise'],
      n: ['buch', 'video', 'projekt'],
    },
    pairs: [
      { a: 'Der Film', b: 'das Buch', ar: 'الفيلم أكثر مللًا من الكتاب.' },
      { a: 'Dieser Tag', b: 'gestern', ar: 'هذا اليوم أكثر مللًا من أمس.' },
    ],
    note: 'لا تقل «Ich bin langweilig» عن نفسك إذا شعرت بالملل؛ الصحيح «Mir ist langweilig».',
  },
  {
    id: 'stressig',
    ar: 'مرهِق',
    level: 'B1',
    theme: 'evaluation',
    comp: 'stressiger',
    sup: 'stressigsten',
    arAgree: { m: 'مرهِق', f: 'مرهقة', p: 'مرهقون' },
    compAr: 'أكثر إرهاقًا',
    nouns: {
      m: ['tag', 'job', 'termin'],
      f: ['arbeit', 'woche', 'reise'],
      n: ['projekt', 'jahr', 'leben'],
    },
    pairs: [
      { a: 'Diese Woche', b: 'die letzte', ar: 'هذا الأسبوع أكثر إرهاقًا من الماضي.' },
      { a: 'Mein Job', b: 'deiner', ar: 'عملي أكثر إرهاقًا من عملك.' },
    ],
    note: 'تصف الموقف لا الشخص وحده؛ الشخص المتوتر غالبًا «gestresst».',
  },
]
