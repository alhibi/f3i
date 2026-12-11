/**
 * Bridges from an encyclopedia headword to the grammar tab that owns the same
 * word. The two pages answer different questions: the encyclopedia shows how
 * the expression behaves in a situation, and the tab shows the article, the
 * cases, the conjugation or the position. Each diff says which question the
 * other page answers, so neither page has to copy the other.
 */
export type BridgeTab =
  | 'noun'
  | 'adjective'
  | 'verb'
  | 'preposition'
  | 'adverb'
  | 'conjunction'

export type EntryBridge = {
  tab: BridgeTab
  id: string
  diff: string
}

export const ENTRY_BRIDGES: Record<string, EntryBridge> = {
  'fixed-entschuldigung': {
    tab: 'noun',
    id: 'entschuldigung',
    diff: '«Entschuldigung!» لفظ اعتذار أو لفت انتباه جاهز، وصفحة الاسم تشرح «die Entschuldigung» وجمعها Entschuldigungen.',
  },
  'fixed-gesundheit': {
    tab: 'noun',
    id: 'gesundheit',
    diff: 'بعد العطسة تحية اجتماعية ثابتة، والاسم «die Gesundheit» يعني الصحة نفسها ولا يُجمع.',
  },
  'fixed-mahlzeit': {
    tab: 'noun',
    id: 'mahlzeit',
    diff: 'تحية منتصف النهار في العمل، والاسم «die Mahlzeit» يعني وجبة طعام وجمعه Mahlzeiten.',
  },
  'fixed-oder': {
    tab: 'conjunction',
    id: 'oder',
    diff: '«Oder?» سؤال ذيلي يعني «أليس كذلك؟»، أما oder كأداة ربط فتعرض خيارين ويبقى الفعل ثانيًا.',
  },
  'word-wohnung': {
    tab: 'noun',
    id: 'wohnung',
    diff: 'الموسوعة تعرض الشقة كموضوع سكن وعقد، وصفحة الاسم تعطي «die Wohnung» وجمعها Wohnungen والحالات الأربع.',
  },
  'word-zimmer': {
    tab: 'noun',
    id: 'zimmer',
    diff: 'الغرفة كمكان في السكن أو الفندق، والاسم «das Zimmer» لا يتغير في الجمع: die Zimmer.',
  },
  'word-kueche': {
    tab: 'noun',
    id: 'kueche',
    diff: 'المطبخ غرفةً أو مطبخ بلد، والاسم «die Küche» مؤنث وجمعه Küchen.',
  },
  'word-bad': {
    tab: 'noun',
    id: 'bad',
    diff: 'الحمام غرفةً، والاسم «das Bad» محايد وجمعه Bäder؛ أما الاستحمام نفسه فـdas Baden.',
  },
  'word-kuendigung': {
    tab: 'noun',
    id: 'kuendigung',
    diff: 'إنهاء العقد كإجراء، والاسم «die Kündigung» مؤنث وجمعه Kündigungen.',
  },
  'word-schrank': {
    tab: 'noun',
    id: 'schrank',
    diff: 'الخزانة كقطعة أثاث، والاسم «der Schrank» مذكر وجمعه Schränke.',
  },
  'word-tisch': {
    tab: 'noun',
    id: 'tisch',
    diff: 'الطاولة كقطعة أثاث، والاسم «der Tisch» مذكر وجمعه Tische.',
  },
  'word-stuhl': {
    tab: 'noun',
    id: 'stuhl',
    diff: 'الكرسي، والاسم «der Stuhl» مذكر وجمعه Stühle.',
  },
  'word-kuehlschrank': {
    tab: 'noun',
    id: 'kuehlschrank',
    diff: 'الثلاجة كجهاز، والاسم «der Kühlschrank» مذكر وجمعه Kühlschränke.',
  },
  'word-einkauf': {
    tab: 'noun',
    id: 'einkauf',
    diff: 'التسوق كفعل أو حصيلة، والاسم «der Einkauf» مذكر وجمعه Einkäufe.',
  },
  'word-rechnung': {
    tab: 'noun',
    id: 'rechnung',
    diff: 'الفاتورة كمبلغ مطلوب، والاسم «die Rechnung» مؤنث وجمعه Rechnungen.',
  },
  'word-kaffee': {
    tab: 'noun',
    id: 'kaffee',
    diff: 'القهوة كمشروب، والاسم «der Kaffee» مذكر؛ والجمع Kaffees للأنواع أو الأكواب.',
  },
  'word-brot': {
    tab: 'noun',
    id: 'brot',
    diff: 'الخبز كطعام، والاسم «das Brot» محايد وجمعه Brote.',
  },
  'word-apotheke': {
    tab: 'noun',
    id: 'apotheke',
    diff: 'الصيدلية كمكان، والاسم «die Apotheke» مؤنث وجمعه Apotheken.',
  },
  'word-geld': {
    tab: 'noun',
    id: 'geld',
    diff: 'المال كوسيلة دفع، والاسم «das Geld» محايد ويُجمع Gelder في السياقات المالية.',
  },
  'word-bank': {
    tab: 'noun',
    id: 'bank',
    diff: 'البنك مؤسسة مالية، والاسم «die Bank» مؤنث وجمعه Banken؛ ومعنى المقعد له جمع Bänke.',
  },
  'word-konto': {
    tab: 'noun',
    id: 'konto',
    diff: 'الحساب البنكي، والاسم «das Konto» محايد وجمعه Konten.',
  },
  'word-versicherung': {
    tab: 'noun',
    id: 'versicherung',
    diff: 'التأمين كشركة أو وثيقة، والاسم «die Versicherung» مؤنث وجمعه Versicherungen.',
  },
  'word-telefon': {
    tab: 'noun',
    id: 'telefon',
    diff: 'الهاتف كجهاز، والاسم «das Telefon» محايد وجمعه Telefone.',
  },
  'word-bahnhof': {
    tab: 'noun',
    id: 'bahnhof',
    diff: 'محطة القطار كمكان، والاسم «der Bahnhof» مذكر وجمعه Bahnhöfe.',
  },
  'word-zug': {
    tab: 'noun',
    id: 'zug',
    diff: 'القطار كوسيلة سفر، والاسم «der Zug» مذكر وجمعه Züge.',
  },
  'word-fahrkarte': {
    tab: 'noun',
    id: 'fahrkarte',
    diff: 'تذكرة النقل، والاسم «die Fahrkarte» مؤنث وجمعه Fahrkarten.',
  },
  'word-verspaetung': {
    tab: 'noun',
    id: 'verspaetung',
    diff: 'التأخير كحال، والاسم «die Verspätung» مؤنث وجمعه Verspätungen.',
  },
  'word-bus': {
    tab: 'noun',
    id: 'bus',
    diff: 'الباص كوسيلة نقل، والاسم «der Bus» مذكر وجمعه Busse.',
  },
  'word-auto': {
    tab: 'noun',
    id: 'auto',
    diff: 'السيارة كمركبة، والاسم «das Auto» محايد وجمعه Autos.',
  },
  'word-arbeit': {
    tab: 'noun',
    id: 'arbeit',
    diff: 'العمل كوظيفة أو جهد، والاسم «die Arbeit» مؤنث وجمعه Arbeiten.',
  },
  'word-beruf': {
    tab: 'noun',
    id: 'beruf',
    diff: 'المهنة كتخصص، والاسم «der Beruf» مذكر وجمعه Berufe.',
  },
  'word-bewerbung': {
    tab: 'noun',
    id: 'bewerbung',
    diff: 'طلب التوظيف كإجراء، والاسم «die Bewerbung» مؤنث وجمعه Bewerbungen.',
  },
  'word-vertrag': {
    tab: 'noun',
    id: 'vertrag',
    diff: 'العقد كاتفاق ملزم، والاسم «der Vertrag» مذكر وجمعه Verträge.',
  },
  'word-gehalt': {
    tab: 'noun',
    id: 'gehalt',
    diff: 'الراتب الشهري، والاسم «das Gehalt» محايد وجمعه Gehälter.',
  },
  'word-besprechung': {
    tab: 'noun',
    id: 'besprechung',
    diff: 'اجتماع العمل، والاسم «die Besprechung» مؤنث وجمعه Besprechungen.',
  },
  'word-aufgabe': {
    tab: 'noun',
    id: 'aufgabe',
    diff: 'المهمة أو التمرين، والاسم «die Aufgabe» مؤنث وجمعه Aufgaben.',
  },
  'word-frist': {
    tab: 'noun',
    id: 'frist',
    diff: 'المهلة النهائية، والاسم «die Frist» مؤنث وجمعه Fristen.',
  },
  'word-abteilung': {
    tab: 'noun',
    id: 'abteilung',
    diff: 'القسم داخل الشركة، والاسم «die Abteilung» مؤنث وجمعه Abteilungen.',
  },
  'word-ausbildung': {
    tab: 'noun',
    id: 'ausbildung',
    diff: 'التدريب المهني، والاسم «die Ausbildung» مؤنث وجمعه Ausbildungen.',
  },
  'word-familie': {
    tab: 'noun',
    id: 'familie',
    diff: 'العائلة، والاسم «die Familie» مؤنث وجمعه Familien.',
  },
  'word-freund': {
    tab: 'noun',
    id: 'freund',
    diff: 'الصديق أو الشريك، والاسم «der Freund» مذكر وجمعه Freunde.',
  },
  'word-nachbar': {
    tab: 'noun',
    id: 'nachbar',
    diff: 'الجار، والاسم «der Nachbar» مذكر وجمعه Nachbarn.',
  },
  'word-verabredung': {
    tab: 'noun',
    id: 'verabredung',
    diff: 'لقاء شخصي متفق عليه، والاسم «die Verabredung» مؤنث؛ أما Termin فموعد رسمي أو عمل.',
  },
  'word-treffen': {
    tab: 'verb',
    id: 'treffen',
    diff: '«das Treffen» اسم اللقاء، أما صفحة الفعل treffen فتصرّف «يلتقي» وتعطي الماضي traf.',
  },
  'word-einladung': {
    tab: 'noun',
    id: 'einladung',
    diff: 'الدعوة، والاسم «die Einladung» مؤنث وجمعه Einladungen.',
  },
  'word-entschuldigung': {
    tab: 'noun',
    id: 'entschuldigung',
    diff: 'الاعتذار كاسم، وصفحة الاسم تعطي «die Entschuldigung» وجمعها Entschuldigungen.',
  },
  'word-streit': {
    tab: 'noun',
    id: 'streit',
    diff: 'الخلاف، والاسم «der Streit» مذكر، وجمعه Streitigkeiten في سياق الخلافات.',
  },
  'word-gefuehl': {
    tab: 'noun',
    id: 'gefuehl',
    diff: 'الشعور، والاسم «das Gefühl» محايد وجمعه Gefühle.',
  },
  'word-vertrauen': {
    tab: 'noun',
    id: 'vertrauen',
    diff: 'الثقة، والاسم «das Vertrauen» محايد ولا يُجمع عادة.',
  },
  'word-hilfe': {
    tab: 'noun',
    id: 'hilfe',
    diff: 'المساعدة، والاسم «die Hilfe» مؤنث وجمعه Hilfen.',
  },
  'word-stadt': {
    tab: 'noun',
    id: 'stadt',
    diff: 'المدينة، والاسم «die Stadt» مؤنث وجمعه Städte.',
  },
  'word-museum': {
    tab: 'noun',
    id: 'museum',
    diff: 'المتحف، والاسم «das Museum» محايد وجمعه Museen.',
  },
  'word-konzert': {
    tab: 'noun',
    id: 'konzert',
    diff: 'الحفل الموسيقي، والاسم «das Konzert» محايد وجمعه Konzerte.',
  },
  'word-ausstellung': {
    tab: 'noun',
    id: 'ausstellung',
    diff: 'المعرض، والاسم «die Ausstellung» مؤنث وجمعه Ausstellungen.',
  },
  'word-wetter': {
    tab: 'noun',
    id: 'wetter',
    diff: 'الطقس، والاسم «das Wetter» محايد ولا يُجمع.',
  },
  'word-kleidung': {
    tab: 'noun',
    id: 'kleidung',
    diff: 'الملابس، والاسم «die Kleidung» مؤنث ولا يُجمع عادة.',
  },
  'word-zeitung': {
    tab: 'noun',
    id: 'zeitung',
    diff: 'الصحيفة، والاسم «die Zeitung» مؤنث وجمعه Zeitungen.',
  },
  'word-termin': {
    tab: 'noun',
    id: 'termin',
    diff: 'الموعد الرسمي أو المهني، والاسم «der Termin» مذكر وجمعه Termine؛ وVerabredung أقرب إلى لقاء شخصي.',
  },
  'layer-handy': {
    tab: 'noun',
    id: 'handy',
    diff: 'الهاتف المحمول، والاسم «das Handy» محايد وجمعه Handys.',
  },
  'tag-rezept': {
    tab: 'noun',
    id: 'rezept',
    diff: 'الوصفة الطبية أو وصفة الطبخ، والاسم «das Rezept» محايد وجمعه Rezepte.',
  },
  'tag-kollege': {
    tab: 'noun',
    id: 'kollege',
    diff: 'الزميل، والاسم «der Kollege» مذكر من الأسماء الضعيفة وجمعه Kollegen.',
  },
  'word-erledigen': {
    tab: 'verb',
    id: 'erledigen',
    diff: 'في الموسوعة مهمة تُنجز في موقف، وصفحة الفعل تعطي erledigen + Akkusativ والماضي erledigte.',
  },
  'word-vereinbaren': {
    tab: 'verb',
    id: 'vereinbaren',
    diff: 'الاتفاق على ترتيب، وصفحة الفعل تعطي vereinbaren + Akkusativ أو mit + Dativ.',
  },
  'word-absagen': {
    tab: 'verb',
    id: 'absagen',
    diff: 'إلغاء موعد، وصفحة الفعل تعطي absagen + Akkusativ واسم المفعول abgesagt.',
  },
  'word-beantragen': {
    tab: 'verb',
    id: 'beantragen',
    diff: 'تقديم طلب رسمي، وصفحة الفعل تعطي beantragen + Akkusativ والماضي beantragte بلا ge-.',
  },
  'word-ausfuellen': {
    tab: 'verb',
    id: 'ausfüllen',
    diff: 'تعبئة نموذج، وصفحة الفعل تعطي ausfüllen + Akkusativ والبادئة المنفصلة aus.',
  },
  'word-abholen': {
    tab: 'verb',
    id: 'abholen',
    diff: 'استلام شيء أو شخص، وصفحة الفعل تعطي abholen + Akkusativ واسم المفعول abgeholt.',
  },
  'word-reparieren': {
    tab: 'verb',
    id: 'reparieren',
    diff: 'إصلاح شيء، وصفحة الفعل تعطي reparieren + Akkusativ ونهاياته المنتظمة.',
  },
  'word-anbieten': {
    tab: 'verb',
    id: 'anbieten',
    diff: 'عرض شيء على أحد، وصفحة الفعل تعطي anbieten + Dativ + Akkusativ والبادئة an.',
  },
  'word-empfehlen': {
    tab: 'verb',
    id: 'empfehlen',
    diff: 'التوصية بشيء، وصفحة الفعل تعطي empfehlen + Dativ + Akkusativ وتغيير e إلى ie.',
  },
  'word-zusagen': {
    tab: 'verb',
    id: 'zusagen',
    diff: 'قبول عرض أو دعوة، وصفحة الفعل تعطي zusagen + Dativ والبادئة zu.',
  },
  'word-informieren': {
    tab: 'verb',
    id: 'informieren',
    diff: 'إبلاغ شخص، وصفحة الفعل تعطي informieren + Akkusativ + über + Akkusativ.',
  },
  'word-erklaeren': {
    tab: 'verb',
    id: 'erklären',
    diff: 'شرح شيء لشخص، وصفحة الفعل تعطي erklären + Dativ + Akkusativ.',
  },
  'word-verstehen': {
    tab: 'verb',
    id: 'verstehen',
    diff: 'فهم، وصفحة الفعل تعطي verstehen + Akkusativ والماضي verstand.',
  },
  'word-meinen': {
    tab: 'verb',
    id: 'meinen',
    diff: 'الرأي أو المقصود، وصفحة الفعل تعطي meinen + Akkusativ وسؤال Was meinen Sie damit?',
  },
  'word-stimmen': {
    tab: 'verb',
    id: 'stimmen',
    diff: 'المطابقة أو الصحة، وصفحة الفعل تعطي es stimmt وstimmen für أو gegen.',
  },
  'word-klappen': {
    tab: 'verb',
    id: 'klappen',
    diff: 'النجاح أو العمل بسلاسة، وصفحة الفعل تعطي es klappt بلا مفعول.',
  },
  'word-dauern': {
    tab: 'verb',
    id: 'dauern',
    diff: 'استمرار الوقت، وصفحة الفعل تعطي dauern مع مدة: Es dauert zehn Minuten.',
  },
  'word-kosten': {
    tab: 'verb',
    id: 'kosten',
    diff: 'تكلفة، وصفحة الفعل تعطي kosten + Akkusativ: Das kostet zehn Euro.',
  },
  'word-wechseln': {
    tab: 'verb',
    id: 'wechseln',
    diff: 'تغيير شيء أو تبديله، وصفحة الفعل تعطي wechseln + Akkusativ.',
  },
  'word-anmelden': {
    tab: 'verb',
    id: 'anmelden',
    diff: 'التسجيل في خدمة، وصفحة الفعل تعطي sich anmelden für + Akkusativ أو bei + Dativ.',
  },
  'word-kuendigen': {
    tab: 'verb',
    id: 'kündigen',
    diff: 'إنهاء عقد أو وظيفة، وصفحة الفعل تعطي kündigen + Akkusativ أو bei + Dativ.',
  },
  'layer-bekommen': {
    tab: 'verb',
    id: 'bekommen',
    diff: 'الحصول على شيء، وصفحة الفعل تعطي bekommen + Akkusativ واسم المفعول bekommen بلا ge-.',
  },
  'vb-aufraeumen': {
    tab: 'verb',
    id: 'aufräumen',
    diff: 'ترتيب المكان، وصفحة الفعل تعطي aufräumen + Akkusativ والبادئة auf.',
  },
  'vb-putzen': {
    tab: 'verb',
    id: 'putzen',
    diff: 'تنظيف، وصفحة الفعل تعطي putzen + Akkusativ وتصريفه المنتظم.',
  },
  'vb-herunterladen': {
    tab: 'verb',
    id: 'herunterladen',
    diff: 'تنزيل ملف، وصفحة الفعل تعطي herunterladen + Akkusativ والبادئة herunter.',
  },
  'vb-unterschreiben': {
    tab: 'verb',
    id: 'unterschreiben',
    diff: 'توقيع وثيقة، وصفحة الفعل تعطي unterschreiben + Akkusativ وبادئة غير منفصلة.',
  },
  'vb-verlaengern': {
    tab: 'verb',
    id: 'verlängern',
    diff: 'تمديد مدة، وصفحة الفعل تعطي verlängern + Akkusativ وبادئة غير منفصلة.',
  },
  'vb-umsteigen': {
    tab: 'verb',
    id: 'umsteigen',
    diff: 'تبديل وسيلة النقل، وصفحة الفعل تعطي umsteigen في + Akkusativ والبادئة um.',
  },
  'vb-einsteigen': {
    tab: 'verb',
    id: 'einsteigen',
    diff: 'الصعود إلى وسيلة نقل، وصفحة الفعل تعطي einsteigen في + Akkusativ والبادئة ein.',
  },
  'vb-aussteigen': {
    tab: 'verb',
    id: 'aussteigen',
    diff: 'النزول من وسيلة نقل، وصفحة الفعل تعطي aussteigen aus + Dativ والبادئة aus.',
  },
  'vb-parken': {
    tab: 'verb',
    id: 'parken',
    diff: 'ركن السيارة، وصفحة الفعل تعطي parken في مكان محدد وتصريفه المنتظم.',
  },
  'vb-sich-bewerben': {
    tab: 'verb',
    id: 'bewerben',
    diff: 'التقديم على وظيفة، وصفحة الفعل تعطي sich bewerben um + Akkusativ أو bei + Dativ.',
  },
  'vb-sich-abmelden': {
    tab: 'verb',
    id: 'abmelden',
    diff: 'إلغاء تسجيل، وصفحة الفعل تعطي sich abmelden von + Dativ والبادئة ab.',
  },
  'vb-sich-umziehen': {
    tab: 'verb',
    id: 'umziehen',
    diff: 'تغيير الملابس أو الانتقال، وصفحة الفعل تفرّق بين sich umziehen للملابس وumziehen للسكن.',
  },
  'vb-sich-beeilen': {
    tab: 'verb',
    id: 'beeilen',
    diff: 'الإسراع، وصفحة الفعل تعطي sich beeilen وتصريفه الانعكاسي مع haben.',
  },
  'word-wichtig': {
    tab: 'adjective',
    id: 'wichtig',
    diff: 'wichtig هنا صفة في موقف حقيقي، وصفحة الصفة تضيف المقارنة wichtiger وwichtigsten وجداول التصريف.',
  },
  'word-moeglich': {
    tab: 'adjective',
    id: 'möglich',
    diff: 'möglich تعني «ممكن أو متاح»، وصفحة الصفة تعطي mögliche والمقارنة möglicher.',
  },
  'word-noetig': {
    tab: 'adjective',
    id: 'nötig',
    diff: 'nötig تعني «ضروري»، وصفحة الصفة تعطي nötige وnötiger وam nötigsten.',
  },
  'word-teuer': {
    tab: 'adjective',
    id: 'teuer',
    diff: 'teuer في الموسوعة عن السعر، وصفحة الصفة تشرح سقوط e: teure وteurer وam teuersten.',
  },
  'word-puenktlich': {
    tab: 'adjective',
    id: 'pünktlich',
    diff: 'pünktlich عن الالتزام بالوقت، وصفحة الصفة تعطي pünktliche وpünktlicher وam pünktlichsten.',
  },
  'word-zuverlaessig': {
    tab: 'adjective',
    id: 'zuverlässig',
    diff: 'zuverlässig تعني «يمكن الاعتماد عليه»، وصفحة الصفة تعطي zuverlässige والتصريف.',
  },
  'word-freundlich': {
    tab: 'adjective',
    id: 'freundlich',
    diff: 'freundlich في الموسوعة نبرة تعامل، وصفحة الصفة تعطي freundliche وfreundlicher.',
  },
  'word-hoeflich': {
    tab: 'adjective',
    id: 'höflich',
    diff: 'höflich عن الأدب في الموقف، وصفحة الصفة تعطي höfliche وhöflicher.',
  },
  'word-peinlich': {
    tab: 'adjective',
    id: 'peinlich',
    diff: 'peinlich تعني «محرج» لا «مؤلم»، وصفحة الصفة تشرح المعنى والتصريف peinliche.',
  },
  'word-anstrengend': {
    tab: 'adjective',
    id: 'anstrengend',
    diff: 'anstrengend تصف الجهد الذي يستنزف، وصفحة الصفة تعطي anstrengende والتصريف.',
  },
  'word-entspannt': {
    tab: 'adjective',
    id: 'entspannt',
    diff: 'entspannt تعني «هادئ أو مرتاح»، وصفحة الصفة تعطي entspannte ودرجاته.',
  },
  'word-zufrieden': {
    tab: 'adjective',
    id: 'zufrieden',
    diff: 'zufrieden عن الرضا، وصفحة الصفة تعطي zufriedene وzufriedener وam zufriedensten.',
  },
  'layer-ruhig': {
    tab: 'adjective',
    id: 'ruhig',
    diff: 'ruhig تعني «هادئ»، وصفحة الصفة تعطي ruhige وruhiger والفرق عن still.',
  },
  'layer-dick': {
    tab: 'adjective',
    id: 'dick',
    diff: 'dick تعني «سميك أو بدين»، وصفحة الصفة تعطي dicke وdicker وتنبّه إلى حساسية الوصف.',
  },
  'adj-sauber': {
    tab: 'adjective',
    id: 'sauber',
    diff: 'sauber تعني «نظيف»، وصفحة الصفة تعطي saubere وsauberer والفرق عن rein.',
  },
  'adj-schmutzig': {
    tab: 'adjective',
    id: 'schmutzig',
    diff: 'schmutzig تعني «قذر»، وصفحة الصفة تعطي schmutzige والتصريف.',
  },
  'adj-laut': {
    tab: 'adjective',
    id: 'laut',
    diff: 'laut تعني «صاخب أو عالي الصوت»، وصفحة الصفة تعطي laute وlauter.',
  },
  'adj-leise': {
    tab: 'adjective',
    id: 'leise',
    diff: 'leise تعني «منخفض الصوت»، وصفحة الصفة تعطي leisere وam leisesten.',
  },
  'adj-hell': {
    tab: 'adjective',
    id: 'hell',
    diff: 'hell تعني «مضيء أو فاتح»، وصفحة الصفة تعطي helle وheller.',
  },
  'adj-dunkel': {
    tab: 'adjective',
    id: 'dunkel',
    diff: 'dunkel تعني «مظلم أو غامق»، وصفحة الصفة تشرح سقوط e: dunkle وdunkler.',
  },
  'adj-warm': {
    tab: 'adjective',
    id: 'warm',
    diff: 'warm تعني «دافئ»، وصفحة الصفة تعطي warme وwärmer.',
  },
  'adj-kalt': {
    tab: 'adjective',
    id: 'kalt',
    diff: 'kalt تعني «بارد»، وصفحة الصفة تعطي kalte وkälter.',
  },
  'adj-trocken': {
    tab: 'adjective',
    id: 'trocken',
    diff: 'trocken تعني «جاف»، وصفحة الصفة تعطي trockene وtrockener.',
  },
  'adj-scharf': {
    tab: 'adjective',
    id: 'scharf',
    diff: 'scharf تعني «حار أو حاد»، وصفحة الصفة تعطي scharfe وschärfer.',
  },
  'adj-suess': {
    tab: 'adjective',
    id: 'süß',
    diff: 'süß تعني «حلو» وأيضًا «لطيف»، وصفحة الصفة تعطي süße وsüßer.',
  },
  'adj-salzig': {
    tab: 'adjective',
    id: 'salzig',
    diff: 'salzig تعني «مالح»، وصفحة الصفة تعطي salzige وsalziger.',
  },
  'adj-bitter': {
    tab: 'adjective',
    id: 'bitter',
    diff: 'bitter تعني «مرّ»، وصفحة الصفة تعطي bittere وbitterer.',
  },
  'adj-sauer': {
    tab: 'adjective',
    id: 'sauer',
    diff: 'sauer تعني «حامض» و«متضايق» عاميًا، وصفحة الصفة تعطي saure وsaurer.',
  },
  'adj-frisch': {
    tab: 'adjective',
    id: 'frisch',
    diff: 'frisch تعني «طازج أو حديث»، وصفحة الصفة تعطي frische وfrischer.',
  },
  'adj-muede': {
    tab: 'adjective',
    id: 'müde',
    diff: 'müde تعني «متعب»، وصفحة الصفة تعطي müde وmüder.',
  },
  'adj-gelassen': {
    tab: 'adjective',
    id: 'gelassen',
    diff: 'gelassen تعني «رابط الجأش»، وصفحة الصفة تعطي gelassene وgelassener.',
  },
  'adj-traurig': {
    tab: 'adjective',
    id: 'traurig',
    diff: 'traurig تعني «حزين»، وصفحة الصفة تعطي traurige وtrauriger.',
  },
  'adj-gluecklich': {
    tab: 'adjective',
    id: 'glücklich',
    diff: 'glücklich تعني «سعيد أو محظوظ»، وصفحة الصفة تعطي glückliche وglücklicher.',
  },
  'adj-bequem': {
    tab: 'adjective',
    id: 'bequem',
    diff: 'bequem تعني «مريح»، وصفحة الصفة تعطي bequeme وbequemer.',
  },
  'adj-ehrlich': {
    tab: 'adjective',
    id: 'ehrlich',
    diff: 'ehrlich تعني «صادق»، وصفحة الصفة تعطي ehrliche وehrlicher.',
  },
  'adj-geduldig': {
    tab: 'adjective',
    id: 'geduldig',
    diff: 'geduldig تعني «صبور»، وصفحة الصفة تعطي geduldige وgeduldiger.',
  },
  'adj-fleissig': {
    tab: 'adjective',
    id: 'fleißig',
    diff: 'fleißig تعني «مجتهد»، وصفحة الصفة تعطي fleißige وfleißiger.',
  },
  'adj-faul': {
    tab: 'adjective',
    id: 'faul',
    diff: 'faul تعني «كسول» وللطعام «فاسد»، وصفحة الصفة تعطي faule وfauler.',
  },
  'adj-mutig': {
    tab: 'adjective',
    id: 'mutig',
    diff: 'mutig تعني «شجاع»، وصفحة الصفة تعطي mutige وmutiger.',
  },
  'adj-neugierig': {
    tab: 'adjective',
    id: 'neugierig',
    diff: 'neugierig تعني «فضولي أو متشوق»، وصفحة الصفة تعطي neugierige وneugieriger.',
  },
  'word-ungefaehr': {
    tab: 'adverb',
    id: 'ungefaehr',
    diff: 'ungefähr تقدير عددي، وصفحة الظرف تشرح موضعه وفرقه عن etwa.',
  },
  'word-sofort': {
    tab: 'adverb',
    id: 'sofort',
    diff: 'sofort تعني «فورًا»، وصفحة الظرف تعطي موضعه في الجملة.',
  },
  'word-trotzdem': {
    tab: 'adverb',
    id: 'trotzdem',
    diff: 'trotzdem تفتح نتيجة معاكسة، وصفحة الظرف تشرح الترابط وموضع الفعل بعدها.',
  },
  'word-eigentlich': {
    tab: 'adverb',
    id: 'eigentlich',
    diff: 'eigentlich تعني «في الأصل أو في الحقيقة»، وصفحة الظرف تشرح وظيفتها في تلطيف السؤال.',
  },
  'word-allerdings': {
    tab: 'adverb',
    id: 'allerdings',
    diff: 'allerdings تعني «لكن أو مع ذلك»، وصفحة الظرف تشرح نبرتها وموقعها.',
  },
  'word-wahrscheinlich': {
    tab: 'adverb',
    id: 'wahrscheinlich',
    diff: 'wahrscheinlich تعني «على الأرجح»، وصفحة الظرف تشرح درجة اليقين وموقعها.',
  },
  'layer-bald': {
    tab: 'adverb',
    id: 'bald',
    diff: 'bald تعني «قريبًا»، وصفحة الظرف تعطي الدرجات bald وeher وam ehesten.',
  },
  'layer-etwa': {
    tab: 'adverb',
    id: 'etwa',
    diff: 'etwa تعني «حوالي» أو «مثلًا»، وصفحة الظرف تفرّق بين المعنيين وتشرح الموقع.',
  },
  'layer-doch': {
    tab: 'conjunction',
    id: 'doch',
    diff: 'doch في الموسوعة أداة تأكيد أو جواب، وصفحة الربط تشرح نوعها وترتيب الفعل بعدها.',
  },
  'layer-also': {
    tab: 'conjunction',
    id: 'also',
    diff: 'also في الموسوعة تعني «إذن أو هكذا»، وصفحة الربط تشرح أنها ظرف رابط يقدّم الفعل.',
  },
}
