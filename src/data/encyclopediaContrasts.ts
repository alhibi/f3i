import type {
  EncyclopediaDomain,
  EncyclopediaEntry,
  EncyclopediaLevel,
  EncyclopediaRegister,
} from '../lib/encyclopediaTypes'

/**
 * Compact rows for the contrast layer. The fields are:
 * id | pair | Arabic distinction | function | situations (;) | register |
 * tone | level | domains (;) | grammar | fixed | example 1 DE | example 1 AR |
 * example 2 DE | example 2 AR | dialogue A DE | dialogue A AR | dialogue B DE |
 * dialogue B AR | contrast 1 | difference 1 | contrast 2 | difference 2 | tags.
 *
 * A pipe is data, never punctuation inside a field.
 */
const ROWS: string[] = [
  'kennen-wissen|kennen / wissen|العربية تجمع «يعرف»؛ kennen معرفة شخص أو مكان أو شيء مألوف، وwissen معرفة معلومة أو حقيقة|اختيار الفعل بحسب نوع المعرفة: شخص أم معلومة|تعريف بالناس;معلومات وحقائق;امتحان|neutral|هادئة، توضيحية|A2|language;questions|kennen + Akkusativ؛ wissen + dass/ob/wer/wie أو باسم|لا تقل ich weiß dich؛ الصواب ich kenne dich|Ich kenne den neuen Nachbarn noch nicht.|ما زلت لا أعرف الجار الجديد.|Ich weiß, dass er aus Köln kommt.|أعرف أنه من كولونيا.|Kennen Sie den Mann dort?|أتعرف هذا الرجل هناك؟|Ja, er arbeitet bei uns.|نعم، يعمل معنا.|können|können يعني القدرة أو الإمكانية، لا المعرفة|erkennen|erkennen يعني التمييز أو التعرف على شيء بعد رؤيته|معرفة;أفعال;فرق',
  'sagen-sprechen-reden|sagen / sprechen / reden|sagen ينقل قولًا محددًا، sprechen يتحدث لغة أو يتكلم في موقف، reden يتكلم باستفاضة أو في موضوع|اختيار الفعل المناسب لبنية الكلام|نقل كلام;محادثة;نقاش|neutral|توضيحية، مباشرة|A2|language;social|sagen + Akkusativ أو dass؛ sprechen über + Akkusativ / mit + Dativ؛ reden über + Akkusativ|sagen لا يحتاج حرف جر للمحتوى، بخلاف sprechen/reden عن الموضوع|Er sagt, dass er später kommt.|يقول إنه سيأتي لاحقًا.|Wir sprechen über den neuen Plan.|نتحدث عن الخطة الجديدة.|Kannst du mir sagen, wo der Bahnhof ist?|هل يمكنك أن تخبرني أين المحطة؟|Ich rede lieber kurz mit dir darüber.|أفضل أن أتحدث معك باختصار عن ذلك.|erzählen|erzählen يحكي قصة أو حدثًا بتفاصيله|sprechen|يستخدم أيضًا للغة: Ich spreche Deutsch|كلام;أفعال;فرق',
  'sehen-schauen-gucken|sehen / schauen / gucken|sehen رؤية تلقائية، schauen نظر موجّه، gucken مرادف عامي لـ schauen في كثير من اللهجات|التمييز بين الرؤية والنظر المتعمد|ملاحظة شيء;مشاهدة;تحذير|neutral|عامية gucken أخف|A2|language;everyday|sehen + Akkusativ؛ schauen/gucken + auf + Akkusativ أو nach + Dativ|gucken ليس رسميًا في المراسلات الرسمية|Ich sehe den Bus kommen.|أرى الحافلة قادمة.|Schau mal auf die Uhr!|انظر إلى الساعة!|Guckst du bitte, ob die Tür zu ist?|هل تنظر من فضلك إن كان الباب مغلقًا؟|Ja, ich gucke gleich.|نعم، سأنظر حالًا.|blicken|blicken أكثر أدبية وتعني توجيه النظر|anschauen|anschauen يحتاج مفعولًا مباشرًا غالبًا|رؤية;نظر;فرق',
  'lernen-studieren|lernen / studieren|lernen تعلّم مهارة أو مادة، studieren دراسة جامعية أو بحثية|اختيار الفعل في سياق التعليم|مدرسة;جامعة;دورة|neutral|توضيحية|A2|study;language|lernen + Akkusativ؛ studieren + Fach أو an + Dativ|لا تقل ich studiere Deutsch في المدرسة؛ الأصح ich lerne Deutsch|Ich lerne seit einem Jahr Deutsch.|أتعلم الألمانية منذ عام.|Sie studiert Medizin in Heidelberg.|تدرس الطب في هايدلبرغ.|Was studierst du?|ماذا تدرس؟|BWL, aber ich lerne gerade auch Spanisch.|إدارة الأعمال، لكنني أتعلم الإسبانية أيضًا.|ausbilden|ausbilden تدريب مهني منظم|üben|üben تمرين متكرر على مهارة|تعلم;دراسة;فرق',
  'wohnen-leben|wohnen / leben|wohnen السكن في مكان، leben الحياة كتجربة أو وجود|التمييز بين محل السكن وأسلوب الحياة|عنوان;سيرة;انتقال|neutral|هادئة|A2|housing;social|wohnen + in + Dativ؛ leben + in + Dativ|leben أوسع، لكن لا يعني السكن وحده|Ich wohne in einer kleinen Wohnung.|أسكن في شقة صغيرة.|Sie lebt seit zehn Jahren in Berlin.|تعيش في برلين منذ عشر سنوات.|Wo wohnen Sie jetzt?|أين تسكن الآن؟|In Neukölln, aber ich lebe gern in Berlin.|في نويكولن، لكنني أحب الحياة في برلين.|bleiben|bleiben البقاء في مكان، لا الحياة نفسها|sich aufhalten|sich aufhalten إقامة مؤقتة أكثر رسمية|سكن;حياة;فرق',
  'bleiben-stehen|bleiben / stehen|bleiben البقاء في حالة أو مكان، stehen الوقوف أو الثبات في موضع|التمييز بين الاستمرار والوقوف|انتظار;تغيير حالة;تعليمات|neutral|توضيحية|A2|language;everyday|bleiben + Ortsangabe/Adjektiv؛ stehen + Ortsangabe|bleiben يركز على عدم المغادرة، stehen على الوضعية|Bleib bitte noch kurz hier.|ابقَ هنا قليلًا من فضلك.|Der Bus steht schon am Bahnhof.|الحافلة واقفة عند المحطة.|Warum stehst du noch?|لماذا ما زلت واقفًا؟|Ich bleibe, bis der Arzt kommt.|سأبقى حتى يأتي الطبيب.|warten|warten انتظار فعل، وليس مجرد البقاء|sich befinden|sich befinden موقع رسمي|بقاء;وقوف;فرق',
  'fahren-gehen|fahren / gehen|fahren الانتقال بمركبة أو على دراجة، gehen الانتقال سيرًا أو الذهاب عمومًا|اختيار فعل الحركة بحسب الوسيلة|طريق العمل;رحلة;دعوة|neutral|عملية|A2|transport;everyday|fahren + Akkusativ/zu + Dativ؛ gehen + zu + Dativ/nach|لا تقل ich fahre zu Fuß؛ الأصح ich gehe zu Fuß|Ich fahre mit dem Fahrrad zur Arbeit.|أذهب إلى العمل بالدراجة.|Wir gehen zu Fuß zum Markt.|نذهب سيرًا إلى السوق.|Fahren Sie oder gehen Sie?|هل تذهبون بالمركبة أم سيرًا؟|Ich gehe, es sind nur zehn Minuten.|سأمشي، المسافة عشر دقائق فقط.|reisen|reisen السفر لمسافة أو مدة|laufen|laufen الجري أو السير في الاستعمال اليومي|حركة;وسيلة;فرق',
  'bringen-nehmen|bringen / nehmen|bringen إحضار شيء إلى الشخص، nehmen أخذ شيء من مكانه|التمييز بين الإحضار والأخذ|طلبات;مطعم;مساعدة|neutral|توضيحية|A2|language;services|bringen + Dativ + Akkusativ؛ nehmen + Akkusativ|الاتجاه يحدد الفعل؛ bringen نحو المستفيد وnehmen نحو المتكلم أو بعيدًا|Kannst du mir bitte ein Glas Wasser bringen?|هل يمكنك أن تحضر لي كأس ماء؟|Ich nehme den Bus um acht.|آخذ الحافلة في الثامنة.|Bringst du den Kuchen mit?|هل تحضر الكعكة معك؟|Ja, ich nehme sie aus dem Kühlschrank.|نعم، سآخذها من الثلاجة.|holen|holen يعني الذهاب لإحضار شيء ثم العودة به|mitnehmen|mitnehmen يعني أخذه معه|إحضار;أخذ;فرق',
  'suchen-finden|suchen / finden|suchen البحث عن شيء مفقود، finden العثور عليه أو اعتباره|التمييز بين عملية البحث ونتيجتها|مفاتيح مفقودة;بحث عن عمل;رأي|neutral|توضيحية|A1|everyday;questions|suchen + Akkusativ؛ finden + Akkusativ|finden لا تعني البحث؛ لا تقل ich finde nach dem Schlüssel|Ich suche meine Schlüssel.|أبحث عن مفاتيحي.|Hast du sie gefunden?|هل وجدتها؟|Ich suche meine Schlüssel und finde sie nicht.|أبحث عن مفاتيحي ولا أجدها.|Hast du schon in der Jackentasche gesucht?|هل بحثت بالفعل في جيب المعطف؟|sich bemühen|sich bemühen يعني بذل جهد، لا البحث الحرفي|entdecken|entdecken اكتشاف شيء جديد|بحث;عثور;فرق',
  'fragen-bitten|fragen / bitten|fragen سؤال للحصول على معلومة، bitten طلب فعل أو معروف بلطف|التمييز بين السؤال والطلب|استفسار;طلب مساعدة;مطعم|neutral|مهذبة|A2|questions;services|fragen + Akkusativ + nach + Dativ؛ bitten + Akkusativ + um + Akkusativ|bitten تحتاج um للشيء المطلوب، وfragen nach للمعلومة|Ich frage den Beamten nach dem Formular.|أسأل الموظف عن النموذج.|Ich bitte dich um Hilfe.|أطلب منك المساعدة.|Darf ich dich etwas fragen?|هل يمكنني أن أسألك شيئًا؟|Klar, und wenn du Hilfe brauchst, kannst du mich bitten.|بالتأكيد، وإذا احتجت مساعدة يمكنك أن تطلب مني.|sich erkundigen|sich erkundigen يستفسر رسميًا|auffordern|auffordern يطلب بحزم أو أمر|سؤال;طلب;فرق',
  'bezahlen-zahlen|bezahlen / zahlen|zahlen دفع مبلغ، bezahlen دفع ثمن شيء محدد أو فاتورة|اختيار الفعل في المطعم والفاتورة|مطعم;فاتورة;متجر|neutral|عملية|A2|money;services|zahlen + Akkusativ/bar/mit Karte؛ bezahlen + Akkusativ|كلاهما ممكن، لكن bezahlen يركز على الشيء المدفوع|Ich möchte bitte die Rechnung bezahlen.|أريد دفع الفاتورة من فضلك.|Ich zahle mit Karte.|أدفع بالبطاقة.|Können wir getrennt zahlen?|هل يمكننا الدفع منفصلين؟|Ja, jeder bezahlt seinen Teil.|نعم، كل واحد يدفع حصته.|begleichen|begleichen رسمية للفاتورة المستحقة|abrechnen|abrechnen تسوية حساب مشترك|دفع;فاتورة;فرق',
  'kaufen-einkaufen|kaufen / einkaufen|kaufen شراء شيء محدد، einkaufen التسوق عمومًا أو شراء المؤن|التمييز بين شراء منتج والتسوق|سوبرماركت;هدية;ملابس|neutral|يومية|A2|shopping;everyday|kaufen + Akkusativ؛ einkaufen فعل لازم غالبًا أو einkaufen gehen|einkaufen لا تحتاج غالبًا مفعولًا مباشرًا|Ich kaufe ein neues Handy.|أشتري هاتفًا جديدًا.|Wir gehen samstags einkaufen.|نذهب للتسوق أيام السبت.|Was hast du gekauft?|ماذا اشتريت؟|Nur Brot und Milch; ich musste schnell einkaufen.|خبزًا وحليبًا فقط؛ كان عليّ التسوق بسرعة.|besorgen|besorgen توفير شيء يحتاج إليه|erwerben|erwerben تملك رسمي أو تجاري|شراء;تسوق;فرق',
  'schicken-senden|schicken / senden|schicken إرسال شيء، senden إرسال رسمي أو بثّ|اختيار الفعل في البريد والمراسلات والبث|بريد;بريد إلكتروني;بث|neutral|رسمية senden أعلى|A2|phone;services|schicken + Dativ + Akkusativ؛ senden + Dativ + Akkusativ|senden أشيع في السياقات الرسمية والإعلامية|Ich schicke dir die Fotos per WhatsApp.|سأرسل لك الصور عبر واتساب.|Der Sender sendet die Nachricht um acht.|تبث القناة الخبر في الثامنة.|Kannst du mir das Dokument senden?|هل يمكنك إرسال المستند إليّ؟|Ja, ich schicke es heute noch.|نعم، سأرسله اليوم.|überweisen|überweisen تحويل مبلغ مصرفيًا|weiterleiten|weiterleiten إعادة توجيه رسالة|إرسال;بريد;فرق',
  'erklaeren-erzaehlen|erklären / erzählen|erklären يشرح سببًا أو طريقة، erzählen يحكي حدثًا أو قصة|التمييز بين الشرح والحكي|درس;قصة;مشكلة|neutral|توضيحية|A2|language;study|erklären + Dativ + Akkusativ؛ erzählen + Dativ + Akkusativ/von + Dativ|erklären يجيب عن كيف/لماذا، erzählen عن ماذا حدث|Kannst du mir die Regel erklären?|هل يمكنك أن تشرح لي القاعدة؟|Er hat uns die Geschichte seiner Reise erzählt.|حكى لنا قصة رحلته.|Warum ist das passiert?|لماذا حدث ذلك؟|Das kann ich dir nicht erklären, aber ich kann erzählen, was ich gesehen habe.|لا أستطيع شرح ذلك لك، لكن يمكنني أن أحكي ما رأيته.|schildern|schildern وصف تفصيلي أكثر رسمية|beschreiben|beschreiben وصف شكل أو تفاصيل|شرح;حكي;فرق',
  'meinen-denken-glauben|meinen / denken / glauben|meinen رأي أو قصد، denken تفكير أو اعتقاد ذهني، glauben تصديق أو ظن مع احتمال|التمييز بين الرأي والتفكير والاعتقاد|نقاش;شك;رأي|neutral|توضيحية|A2|opinion;language|meinen + Akkusativ/dass؛ denken + an + Akkusativ/dass؛ glauben + Dativ/dass|glauben أخف يقينًا من wissen، وmeinen يخص الرأي|Ich meine, wir sollten warten.|أرى أننا ينبغي أن ننتظر.|Ich denke oft an meine Familie.|أفكر كثيرًا في عائلتي.|Glaubst du, dass er kommt?|أتظن أنه سيأتي؟|Ich weiß es nicht, aber ich glaube ja.|لا أعرف، لكنني أظن ذلك.|finden|finden يعني رأيًا أيضًا: Ich finde das gut|vermuten|vermuten تخمين مبني على دلائل|رأي;تفكير;فرق',
  'verstehen-begreifen|verstehen / begreifen|verstehen فهم معنى أو لغة، begreifen استيعاب أعمق أو إدراك حقيقة|التمييز بين الفهم والاستيعاب|درس;مشكلة;لحظة وعي|neutral|توضيحية|B1|language;feelings|verstehen + Akkusativ؛ begreifen + Akkusativ|begreifen أقل شيوعًا وأقوى في الإدراك|Ich verstehe die Aufgabe nicht.|لا أفهم المهمة.|Jetzt begreife ich, warum er so reagiert hat.|الآن أستوعب لماذا تصرف هكذا.|Hast du das wirklich verstanden?|هل فهمت ذلك حقًا؟|Ja, erst jetzt begreife ich es.|نعم، الآن فقط أستوعبه.|nachvollziehen|nachvollziehen تفهم دوافع شخص|kapieren|kapieren عامية بمعنى الفهم|فهم;إدراك;فرق',
  'aendern-veraendern|ändern / verändern|ändern تغيير شيء محدد أو تعديله، verändern تغييرًا أعمق في الطابع أو الوضع|التمييز بين التعديل والتحول|موعد;خطة;شخصية|neutral|توضيحية|B1|language;work|ändern + Akkusativ؛ verändern + Akkusativ (أو sich)|verändern أوسع وأعمق غالبًا، لكن السياق يحسم|Wir müssen den Termin ändern.|علينا تغيير الموعد.|Die Stadt hat sich in zehn Jahren stark verändert.|تغيرت المدينة كثيرًا في عشر سنوات.|Kannst du das ändern?|هل يمكنك تغيير ذلك؟|Ja, aber das verändert den ganzen Plan.|نعم، لكن ذلك سيغيّر الخطة كلها.|korrigieren|korrigieren تصحيح خطأ|anpassen|anpassen تكييف شيء ليتناسب|تغيير;تحول;فرق',
  'lustig-froehlich|lustig / fröhlich|lustig مضحك يثير الضحك، fröhlich مبتهج مزاجه سعيد|التمييز بين المضحك والسعيد|مزاح;حفلة;وصف شخص|neutral|ودّية|A2|feelings;social|lustig وfröhlich صفتان؛ تصريفهما كصفات|لا تصف شخصًا مبتهجًا بأنه lustig إن أردت «سعيد» فقط|Der Film war wirklich lustig.|كان الفيلم مضحكًا فعلًا.|Sie ist heute sehr fröhlich.|هي مبتهجة جدًا اليوم.|Warum lachst du?|لماذا تضحك؟|Weil die Geschichte lustig ist.|لأن القصة مضحكة.|komisch|komisch قد تعني غريبًا أو مضحكًا بحسب النبرة|gut gelaunt|gut gelaunt وصف مباشر للمزاج السعيد|مضحك;سعيد;فرق',
  'muede-erschoepft|müde / erschöpft|müde متعب أو نعسان، erschöpft منهك من جهد كبير|التمييز بين التعب العادي والإنهاك|نهاية يوم;سفر;عمل شاق|neutral|توضيحية|B1|health;feelings|müde وerschöpft صفتان؛ erschöpft أقوى|erschöpft لا تعني نعسانًا بالضرورة|Ich bin müde, ich gehe früh ins Bett.|أنا متعب، سأذهب إلى النوم مبكرًا.|Nach der Schicht war sie völlig erschöpft.|بعد الوردية كانت منهكة تمامًا.|Nur müde oder wirklich erschöpft?|متعب فقط أم منهك حقًا؟|Erschöpft; ich brauche ein paar Tage Pause.|منهك؛ أحتاج بضعة أيام راحة.|schlapp|schlapp عامية للتعب الجسدي|ausgelaugt|ausgelaugt إنهاك عاطفي أو جسدي شديد|تعب;إنهاك;فرق',
  'klein-gering|klein / gering|klein صغير الحجم، gering قليل المقدار أو الدرجة|التمييز بين الحجم والكمية|وصف شيء;احتمال;فرق سعر|neutral|توضيحية|B1|language;money|klein + Nomen (حجم)؛ gering + Nomen مجرد (مقدار)|مع الاحتمال والفرص يشيع gering أكثر، وklein صحيحة أيضًا|Das Zimmer ist klein, aber gemütlich.|الغرفة صغيرة لكنها مريحة.|Die Chance auf Regen ist gering.|احتمال المطر ضعيف.|Ist der Unterschied groß?|هل الفرق كبير؟|Nein, nur ein geringer Unterschied.|لا، فرق ضئيل فقط.|niedrig|niedrig منخفض في المستوى أو الرقم|wenig|wenig قليل في العدد أو الكمية|صغير;قليل;فرق',
  'gross-hoch|groß / hoch|groß كبير الحجم أو المكانة، hoch مرتفع أو عالٍ في القياس|التمييز بين الكبر والارتفاع|مبنى;سعر;مكانة|neutral|توضيحية|A2|city;language|groß وhoch صفتان؛ hoch تصريف شاذ: höher/am höchsten|لا تقل ein hoher Mann للحجم؛ الأصح ein großer Mann|Berlin ist eine große Stadt.|برلين مدينة كبيرة.|Der Fernsehturm ist sehr hoch.|برج التلفزيون مرتفع جدًا.|Wie hoch ist die Miete?|كم الإيجار؟|Ziemlich hoch, aber die Wohnung ist groß.|مرتفع نوعًا ما، لكن الشقة كبيرة.|lang|lang للطول الأفقي أو المدة|tief|tief للعمق|كبير;مرتفع;فرق',
  'bald-demnachst|bald / demnächst|bald قريبًا في وقت غير محدد، demnächst قريبًا في سياق منظم أو إعلان|التمييز بين القريب العادي والقريب الرسمي|وعد;إعلان;موعد|neutral|رسمية demnächst أعلى|B1|time;work|bald ظرف زمني؛ demnächst ظرف أكثر رسمية|demnächst لا تعني بالضرورة «خلال أيام»؛ قد تكون أسابيع|Wir sehen uns bald wieder.|سنلتقي قريبًا من جديد.|Demnächst eröffnet hier ein neues Café.|قريبًا يفتتح مقهى جديد هنا.|Wann kommt der Bus?|متى تأتي الحافلة؟|Bald, in fünf Minuten.|قريبًا، بعد خمس دقائق.|in Kürze|in Kürze رسمية بمعنى قريبًا جدًا|später|später لاحقًا، دون قرب زمني|قريبًا;رسمي;فرق',
  'jetzt-gerade|jetzt / gerade|jetzt الآن في هذه اللحظة أو المرحلة، gerade الآن تحديدًا أو منذ لحظات|التمييز بين الآن العام واللحظة الدقيقة|مكالمة;وصول;انشغال|neutral|توضيحية|A2|time;phone|jetzt وgerade ظرفان؛ gerade يمكن أن يعني «منذ لحظة» أيضًا|gerade لا تعني دائمًا «الآن»؛ قد تعني «قبل قليل»|Ich bin jetzt zu Hause.|أنا في البيت الآن.|Er ist gerade zur Tür hereingekommen.|لقد دخل للتو من الباب.|Kannst du sprechen?|هل يمكنك الكلام؟|Gerade nicht, ich bin im Meeting.|ليس الآن، أنا في اجتماع.|sofort|sofort فورًا دون تأجيل|aktuell|aktuell حاليًا في سياق الأخبار|الآن;لحظة;فرق',
  'noch-schon|noch / schon|noch ما زال أو إضافة أخرى، schon بالفعل أو منذ وقت|التمييز بين الاستمرار والسبق|انتظار;إنجاز;زمن|neutral|توضيحية|A1|time;language|noch وschon ظرفان؛ موقعهما يغيّر النبرة|noch لا تعني «أيضًا» دائمًا؛ schon لا تعني «جميل» دائمًا|Ich warte noch auf eine Antwort.|ما زلت أنتظر ردًا.|Ich habe schon eine Antwort bekommen.|لقد تلقيت ردًا بالفعل.|Bist du fertig?|هل انتهيت؟|Noch nicht, aber schon fast.|ليس بعد، لكن تقريبًا.|bereits|bereits مرادف رسمي لـ schon|erst|erst فقط/لم يحدث إلا الآن|زمن;استمرار;فرق',
  'erst-nur|erst / nur|erst يعني «لم يحدث إلا الآن» أو «فقط في مرحلة أولى»، nur يعني «فقط» دون دلالة زمنية|التمييز بين «للتو/أولًا» و«فقط»|عمر;مرحلة;كمية|neutral|توضيحية|B1|time;language|erst وnur حرفان/ظرفان؛ موقعهما قبل العنصر المحدد|erst يمكن أن يعني «فقط» أيضًا، لكن مع توقع مرحلة لاحقة|Ich bin erst seit einer Woche hier.|أنا هنا منذ أسبوع فقط.|Ich habe nur zehn Euro dabei.|معي عشرة يورو فقط.|Ist er schon fertig?|هل انتهى؟|Nein, er hat erst angefangen.|لا، لقد بدأ للتو.|lediglich|lediglich رسمية بمعنى فقط|bloß|bloß عامية بمعنى فقط|زمن;تحديد;فرق',
  'aber-sondern|aber / sondern|aber استدراك عام، sondern تصحيح لنفي سابق: ليس هذا بل ذاك|التمييز بين الاستدراك والتصحيح|نقاش;تصحيح معلومة;وصف|neutral|توضيحية|A2|language;opinion|aber لا تغيّر ترتيب الفعل؛ sondern تربط عنصرًا منفيًا بعنصر بديل|sondern لا تُستعمل إلا بعد نفي صريح أو ضمني|Das Zimmer ist klein, aber gemütlich.|الغرفة صغيرة لكنها مريحة.|Er wohnt nicht in Berlin, sondern in Potsdam.|هو لا يسكن في برلين بل في بوتسدام.|Bist du müde?|هل أنت متعب؟|Nein, aber ich habe Hunger.|لا، لكنني جائع.|jedoch|jedoch أكثر رسمية من aber|vielmehr|vielmehr تصحيح بلاغي أقوى|ربط;استدراك;فرق',
  'weil-denn|weil / denn|weil يربط سببًا بجملة تابعة وينقل الفعل إلى النهاية، denn يربط جملتين مستقلتين بترتيب عادي|اختيار أداة السبب بحسب التركيب|تفسير;اعتذار;نقاش|neutral|توضيحية|A2|language;conflict|weil + Nebensatz (الفعل آخرًا)؛ denn + Hauptsatz (الفعل ثانيًا)|توضع الفاصلة قبل weil/denn؛ لا تخلط ترتيب الفعل|Ich komme später, weil ich noch arbeiten muss.|سأتأخر لأنني ما زلت مضطرًا للعمل.|Ich komme später, denn ich muss noch arbeiten.|سأتأخر، إذ ما زلت مضطرًا للعمل.|Warum bist du müde?|لماذا أنت متعب؟|Weil ich schlecht geschlafen habe.|لأنني نمت بشكل سيئ.|denn|denn لا يمكن أن تبدأ جملة تابعة بمفردها في هذا المعنى|deshalb|deshalb تعبير عن النتيجة لا السبب|سبب;ربط;فرق',
]

const seen = new Set<string>()

function parse(row: string): EncyclopediaEntry {
  const fields = row.split('|')
  if (fields.length !== 24) {
    throw new Error(`contrast row ${fields[0]}: expected 24 fields, got ${fields.length}`)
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
    ex1de,
    ex1ar,
    ex2de,
    ex2ar,
    d1de,
    d1ar,
    d2de,
    d2ar,
    c1,
    c1diff,
    c2,
    c2diff,
    tags,
  ] = fields
  if (seen.has(id)) throw new Error(`duplicate contrast id: ${id}`)
  seen.add(id)
  return {
    id,
    type: 'contrast',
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
    examples: [
      { de: ex1de, ar: ex1ar },
      { de: ex2de, ar: ex2ar },
    ],
    dialogue: [
      { speaker: 'A', de: d1de, ar: d1ar },
      { speaker: 'B', de: d2de, ar: d2ar },
    ],
    contrasts: [
      { other: c1, diff: c1diff },
      { other: c2, diff: c2diff },
    ],
    tags: tags.split(';'),
  }
}

export const CONTRAST_ENTRIES: EncyclopediaEntry[] = ROWS.map(parse)
