<div align="center">

# f3i

**مرجع عربي تفاعلي للألمانية اليومية — من الفعل إلى الموسوعة.**

[![الموقع](https://img.shields.io/badge/live_site-de.freebuff.site-1F6F5C?style=for-the-badge)](https://de.freebuff.site)
[![CI](https://github.com/alhibi/f3i/actions/workflows/ci.yml/badge.svg)](https://github.com/alhibi/f3i/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r187-000000?logo=three.js&logoColor=white)](https://threejs.org)
[![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8)](https://de.freebuff.site)
[![RTL](https://img.shields.io/badge/UI-Arabic_RTL-2E7D32)](https://de.freebuff.site)

[الموقع](https://de.freebuff.site) · [الموسوعة](https://de.freebuff.site/#/encyclopedia) · [الأدوات والمحددات](https://de.freebuff.site/#/articles) · [الضمائر](https://de.freebuff.site/#/pronouns) · [أدوات الربط](https://de.freebuff.site/#/conjunctions) · [الظروف](https://de.freebuff.site/#/adverbs) · [حروف الجر](https://de.freebuff.site/#/prepositions) · [المحفوظات](https://de.freebuff.site/#/saved) · [المصادر](https://de.freebuff.site/#/sources)

</div>

> **English:** f3i is an Arabic-first, offline-ready German reference PWA: 240 verbs with full conjugation and two examples each, 116 adjectives with full declension tables, 140 nouns, eight determiner families with 25 tables, nine pronoun families with 23 tables, 42 prepositions, 60 adverbs, 54 conjunctions, a World tab whose first chapter is an atlas of 196 countries with their German names, articles, Arabic names and respelled pronunciation, and a 2,641-entry living encyclopedia of idioms, collocations, fixed phrases, communication patterns, street language, synonyms, antonyms, acronyms, lexicon, contrasts and errors, plus 148 real-life scenarios — with translated examples, pronunciation, search, grammar guides, cross-tab bridges, ten saveable content types, and a warm RTL interface. It opens with a 4.8-second real-time title sequence rendered in WebGL2.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/verbs.png" width="280" alt="خريطة الأفعال في f3i"><br><sub>خريطة الأفعال — الحضور يقود إلى المعنى</sub></td>
    <td align="center"><img src="docs/screenshots/adverbs.png" width="280" alt="فهرس الظروف في f3i"><br><sub>الظروف — تسع مجموعات ووظائف واضحة</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/prepositions.png" width="280" alt="حروف الجر في f3i"><br><sub>حروف الجر — الحالة والإعراب والاندماج</sub></td>
    <td align="center"><img src="docs/screenshots/adverb-gern.png" width="280" alt="صفحة gern في f3i"><br><sub>gern — lieber — am liebsten</sub></td>
  </tr>
</table>

## لمحة سريعة

| | |
|---|---|
| **الواجهة** | عربية RTL أولًا، خطوط ثمانية، لوحة ورقية دافئة، وتنقل سفلي قوسي **Arc Dial**، وتجربة مصممة للهاتف من 320px |
| **المحتوى** | 240 فعلًا · 116 صفة · 140 اسمًا · 8 عائلات أدوات · 9 عائلات ضمائر · 42 حرف جر · 60 ظرفًا · 54 أداة ربط · 2,641 مدخلًا في الموسوعة · 148 موقفًا · تبويب العالم: 196 دولة |
| **التصريف** | 20,862 صيغة مولّدة عبر 14 زمنًا/صيغة وستة ضمائر |
| **البحث** | محرّك واحد لكل الأقسام: عربي وألماني، ترتيب بالصلة (العنوان ثم المعنى ثم المثال)، وتوحيد ä/ae وö/oe وü/ue وß/ss، والشرطة والمسافة (`E-Mail`/`email`)، وأداة التعريف العربية (`الموعد`/`موعد`/`بالموعد`)، وصيغ الهمزة (`مسؤول`/`مسئول`)، والبحث بالتصريف (`ging`/`gegangen`/`geht` تصل إلى `gehen`) |
| **التخزين** | محفوظات محلية لعشرة أنواع: الأفعال والأسماء والصفات والأدوات والضمائر والحروف والظروف والربط والموسوعة والمواقف، مع ترحيل محفوظات الأفعال القديمة |
| **الإنترنت** | PWA مع precache كامل؛ تثبيت من Chrome واختصارات للتبويبات، وتعمل دون إنترنت، وتعيد التحميل تلقائياً عند تفعيل تحديث جديد |
| **المقدمة** | مقدمة سينمائية 4.8 ثانية بـ WebGL2 وGSAP: حروف صغيرة تهبط، تقفز، تطير مثل الطيور، ثم تندمج وتنفتح على الواجهة نفسها |

## المقدمة

تفتح الصفحة الرئيسية على مشهد عنوان حقيقي بالزمن الحقيقي، لا فيديو ولا صورة متحركة: حروف `f3i` صغيرة بحبر داكن على ورقة كريمية (لا تتجاوز 25% من عرض الشاشة و18% من ارتفاعها)، تهبط حرفًا بعد حرف، ثم تقفز قفزتين خفيفتين تنطلقان من اليسار إلى اليمين، ثم تقلع الثلاثة إلى حلقة طيران ثلاثية الأبعاد يلعبون فيها مثل طيور صغيرة — انطلاق وتباطؤ، ودوران منظم بقانون واحد وميل في المنعطفات، وظل ينزاح ويتسع ويخف مع الارتفاع — قبل أن ينحنوا معًا إلى المركز ويتحولوا إلى ضوء لحظة الاصطدام، فتتفتح فتحة عضوية من حقل البحث على الواجهة الفعلية (DOM حقيقي)، بينما تطير نقطة `i` النحاسية في قوس إلى نقطة شعار `f3i.` وتستقر عليها ثم تبرد إلى أحمر الشعار، وتنسحب الطبقة ثلاثية الأبعاد.

| الزمن | الحركة |
|---|---|
| 0 – 900ms | الهبوط: `f` عند 0ms ثم `3` عند +90ms ثم `i` عند +190ms، كل واحد يهبط كقطعة حبر صلبة، يلمس الورق مرة واحدة ويرتد ارتدادًا صغيرًا، ونقطة `i` النحاسية تتخلف عنه؛ يُرسم خط الأساس النحاسي بين 500 و830ms وتظهر العبارة «مرجع الألمانية اليومية» عند 620ms؛ والكاميرا تدفع ببطء وتنخفض 2.2° نحو العنوان |
| 900 – 1500ms | القفزات: قفزتان لكل حرف خلال 600ms (تتابع 0/40/80ms)؛ `f` ينطلق يسارًا، `3` يقفز عاليًا في مكانه تقريبًا، `i` ينطلق يمينًا وأعلى. كل قفزة يسبقها استعداد للارتداد العكسي ثم ميل ودوران مع الحركة الأفقية، وكل هبوط يترك ميلًا صغيرًا لأسفل ويكتب موجة ضغط على الورق؛ والثلاثة يهبطون في مواضعهم الأصلية معًا بسرعة صفر عند 1500ms لتختفي العبارة قبل الإقلاع، والكاميرا تقترب وتنخفض خط العدسة |
| 1500 – 3360ms | لعب الطيور: الحروف الثلاثة تقلع إلى حلقة طيران ثلاثية الأبعاد مغلقة مشتركة (دورتان كاملتان في 1860ms) تتقاطع فوق بعضها وتحته وحوله مثل طيور صغيرة تلعب: انطلاق سريع وتباطؤ ناعم، ودوران منظم بقانون توافقي واحد (ميل إلى 31.5°، ورفع/خفض للأنف، ودوران أفقي) ضمن حدود ثابتة، ونقطة `i` تطفو عكس الصعود، وتمدّد خفيف مع السرعة، وظل على الورق ينزاح يمينًا ويتسع ويخف مع الارتفاع؛ والكاميرا تتراجع عند الإقلاع ثم تدور يمينًا 7° وترتفع 5° مع تتبع مركز الحروف؛ وتنتهي الحلقة في تحويم ثابت بسرعة صفر عند 3360ms |
| 3360 – 3600ms | الاندماج: شهيق قصير ثم انحناء ثلاثي متسارع (240ms) إلى مركز الإطار مع تصغير 14%، والورق يعبر إلى المسرح الداكن في 105ms، وفي آخر نحو 80ms يتحول الجسم والنقطة إلى تيار جمرّي دافئ وتتلاشى الأجسام كلها معًا عند 3600ms؛ والكاميرا تشهق 65ms ثم تندفع نحو مركز الاصطدام بميل بسيط |
| 3600 – 3860ms | الاصطدام: نواة ماسية صغيرة بيضاء-ذهبية، شرارات، وموجة صدمة خفيفة؛ والكاميرا ترتد مرة واحدة (0.20 وحدة) وتتأرجح ميلًا ثم تستقر |
| 3860 – 4800ms | الفتحة والتسليم: ينزلق مركز الفتحة من مركز الإطار إلى حقل البحث الحقيقي خلال 3880–4020ms، وتظهر الفتحة عند 3920ms وتتسع من حقل البحث خلال 780ms حتى تغطي الشاشة عند 4700ms؛ ونقطة شعار `f3i.` تبقى محتجزة خلف ختم عضوي صغير طوال الفتحة، ونقطة `i` النحاسية — آخر ما يصل — تطير من مركز الاصطدام في قوس وتستقر على نقطة الشعار عند 4590ms، فينطبق الختم على النقطة وتبرد النحاسة إلى أحمر الشعار وتتلاشى قبل 4740ms؛ ولا يبقى بعدها إلا خبو إطار الفتحة حتى 4780ms، والكاميرا تعود إلى وضعها المحايد بحلول 4760ms، ثم تُزال الطبقة عند 4800ms |

- **WebGL2 + Three.js** بـ `ShaderMaterial` مخصص: حبر مطبوع على ورق كريمي، وحواف نحاسية للوجه الجانبي والمشطوف بإضاءة ثلاثية ثابتة في فضاء الكاميرا (رئيسية دافئة، مالئة ناعمة، خلفية دافئة، وانعكاس ورق) وانعكاسات استوديو تتحرك مع الدوران، ونقطة `i` نحاسية منفصلة تطفو وتتخلف عن ساقها، وظل تلامس ينزاح ويتسع ويخف مع الارتفاع وموجات ضغط عند كل هبوط، ثم جسم معدني دافئ وبلوم انتقائي في عالم الاصطدام.
- **إخراج محكم بقواعد** (`direction.ts`): ست لقطات كاميرا متصلة بلا قطع (تثبيت، قفزات، تراجع ثم دوران حول الطيور، شهيق واندفاع، ارتداد الاصطدام، عودة إلى الوضع المحايد) تنتهي سرعة كل مفاتيحها إلى الصفر عند النبضات؛ والمشغّل يتبع مركز الحروف بوزن محدود، والحروف تبقى داخل إطار آمن على 320px و390px وسطح المكتب؛ والدوران محكوم بحدود ثابتة (استعداد ضد القفزة، ميل ودوران مع الحركة، هبوط بميل صغير، وقانون توافقي واحد للطيران). التفاصيل في [docs/startup.md](docs/startup.md).
- **وحدة مسرح واحدة**: كل الحركات بعد الهبوط (القفزات، حلقة الطيران، الانحناء نحو المركز، الظلال والموجات) تُقاس بوحدة `stage` مشتقة من حجم الشاشة، فيحافظ المشهد على شكله نفسه من 320px إلى سطح المكتب.
- **بداية بلا فراغ**: ورق CSS مطابق يُرسم من أول إطار قبل تحميل مقدمة WebGL، ثم يستلم المشهد الكانفاس دون وميض؛ والواجهة لا تظهر خلفه أبدًا قبل الفتحة.
- **تسليم إلى الصفحة** (`handoff.ts`): الفتحة لا تُولد تحت الاصطدام؛ مركزها ينزلق إلى حقل البحث الحقيقي (يُقاس من DOM مع احتياطي ثابت)، ونقطة `f3i.` تُحتجز خلف ختم عضوي صغير، ونقطة `i` النحاسية تطير في قوس من مركز الاصطدام إلى نقطة الشعار وتستقر عليها ثم تبرد إلى أحمر الشعار وتتلاشى، فلا يبقى في النهاية إلا الصفحة كما هي. نصف قطر الغطاء مشتق من أبعد زاوية على أضعف قيمة للحافة العضوية، فتملأ الفتحة الشاشة عند 4700ms على أي نسبة أبعاد.
- **صوت اختياري للاصطدام**: طرققة خشبية وورقية مُولّدة بـ Web Audio بعد أول لمسة أو ضغطة مفتاح، مع تلميح صغير «اضغط للصوت» يظهر بعد الإشعال ويختفي عند فتح الصوت أو بدء المشهد الداكن؛ لا صوت قبل تفاعل المستخدم، ولا تعطّل الحركة إن مُنع الصوت.
- **GSAP 3** هو مصدر الحقيقة الزمني: كل الحركات على خط زمني واحد، والرسم يقرأ حالة واحدة كل إطار.
- **حروف مبنية وقت البناء** من خط Thmanyah Sans Medium المستضاف محليًا عبر Fontkit، فلا يعتمد المشهد على خطوط المتصفح.
- **أداء وتكيّف**: DPR متكيف، تراجع في الجودة عند بطء الإطارات، معالجة فقدان السياق، وتنظيف كامل لموارد GPU بعد النهاية.
- **احترام الحركة المخففة**: عند `prefers-reduced-motion` تُعرض علامة ثابتة بدل المشهد، ثم تدخل الواجهة.
- **احتياط آمن**: إن غاب WebGL2 أو فشل التهيئة، تُكشف الواجهة مباشرة دون تعطيل التطبيق.

### التحكم بالمقدمة

| الرابط | الأثر |
|---|---|
| `/` | المقدمة مرة واحدة في الجلسة (مفتاح `f3i:intro:v1`) |
| `/?intro=1` | إعادة المقدمة حتى لو شوهدت في الجلسة |
| `/?intro=0` | تجاوز المقدمة |
| `/?introDebug=1` | مختبر الزمن: شريط تمرير، زر تشغيل/إيقاف، إحصاءات الجودة، ونقاط الفحص الـ14 |
| `/?introDebug=1&hud=0` | المختبر دون لوحة المعلومات (للقطات) |

في وضع المختبر يتاح `window.__f3iIntro` مع `seek(ms)` و`play()` و`pause()` و`stats()` و`snapshot()`؛ ونقاط الفحص هي 0، 600، 900، 1150، 1480، 1800، 2400، 3000، 3340، 3440، 3560، 3600، 4300، 4800ms. التفاصيل الكاملة في [docs/startup.md](docs/startup.md).

## ما داخل f3i

### الأفعال
240 فعلًا يوميًا، بتصريف كامل لكل الأزمنة والضمائر، مع ترجمة عربية لكل صيغة، ونطق. ولكل فعل مثالان: الثاني بضمير أو زمن أو استعمال مختلف. تبلغ الصيغ المولّدة 20,862 صيغة، وتشمل المستويات A1 إلى B2. ويمكن تصفية الأفعال بالمنفصل والانعكاسي، وكل `rektion` يحمل حروفه إلى صفحة الحرف، و45 فعلًا تحمل ملاحظة استخدام ألماني عملي.

### الصفات
116 صفة مع المقارنة والتفضيل، و2,552 مثالًا مولّدًا، و227 اسمًا مستخدمًا في السياق. وصفحة الصفة صارت تعرض الجداول الثلاثة كاملة (قوي، ضعيف، مختلط) بقيم الصفة نفسها، لا بالنهايات المجردة، ثم قاعدة الإشارة الواحدة، مع رابط إلى دليل الأدوات. تُضيف الجداول اسـmit gutem Wein وfür einen guten Plan إلى الجنس والعدد، ويُصنّف المستوى والموضوع في الفهرس.

### الأسماء
140 اسمًا في أربعة ميادين (اليومي 63، العمل 27، الاجتماعي 28، الثقافة 22)، مع الجنس والجمع وحالات الإعراب، و560 مثالًا، و318 معنى، و420 تلازمًا و420 اشتقاقًا. أُضيفت نواة الأسبوع الأول (Wasser، Kaffee، Haus، Familie، Zeit، Wetter…) وأسماء A2–B2 (Buch، Krankenhaus، Versicherung، Herausforderung…)، وأصبح B2 ممثّلًا بأربعة مداخل. ولكل اسم نمط جمع مرئي (‑e، ‑er، ‑n، ‑en، Umlaut…) وتصفية بالمستوى، ورابط إلى ثلاثة مواقف من مجاله.

### الضمائر
تسع عائلات في 23 جدولًا: الشخصية، الملكية، الانعكاسية، الإشارية، الموصولة، الاستفهامية، النكرة، المتبادلة، والإحالة غير الشخصية. 73 مثالًا مباشرًا و32 مثالًا داخل الفروق (105 إجمالًا)، و43 خطأً شائعًا. تشرح كل عائلة وظيفتها، واختيار الحالة، ومطابقة الجنس والعدد، والفرق بين الضمير وأداة التحديد. وتغطي الصفحات ich/mich/mir، وsich، وder/die/das/dessen/deren، وes وman وصيغة المخاطبة الرسمية Sie. قاعدة الموصولة صريحة: الجنس والعدد من الاسم الذي يعود عليه الضمير، والحالة من وظيفته داخل الجملة الموصولة.

### الأدوات والمحددات
ثماني عائلات تحدد الاسم قبل ذكره: التعريف، والتنكير، والنفي، والملكية، والإشارة، والاستفهام، والكمية، وحذف الأداة. 25 جدولًا للتصريف حسب الجنس والعدد والحالات الأربع، مع 71 مثالًا و38 فرقًا دقيقًا و40 خطأً شائعًا. يشرح القسم نظام التصريف القوي والضعيف والمختلط، وقاعدة الإشارة الواحدة، وأثر الأداة في نهاية الصفة، وحذف الأداة في المهن والجنسيات واللغات والأسماء المجردة والأعلام والتعبيرات الثابتة. وكل عائلة تفصل بين الأداة قبل الاسم والضمير المستقل، وتشير إلى عائلة الضمير المناسبة بدل نسخ جدولها؛ هكذا يبقى لكل باب مصدر واحد.

### حروف الجر
42 حرف جر موزعة على النصب والجر والمضاف إليه والحروف ذات الحالين، مع 102 معنى و165 مثالًا و123 حكمًا إعرابيًا و12 اندماجًا (an + dem ← am). ولكل حرف صفحة تعرض الأفعال التي تطلبه، فيصل `warten auf` إلى صفحة `auf` والعكس. والحروف السبعة ذات المعنى الواحد (während، wegen، trotz، aufgrund، angesichts، hinsichtlich، mangels) صار لكل منها معنى ثانٍ وفرق دقيق.

### الظروف
60 ظرفًا في تسع مجموعات: الزمان 13، المكان 7، الطريقة 7، التكرار 5، الدرجة 9، السبب 3، الربط 4، ظروف الجملة 8، والضمائر الظرفية 4. مع 130 معنى و134 مثالًا و244 تركيبًا، وخمس سلاسل مقارنة، وأربعة ضمائر ظرفية. اكتملت ظروف A1 الأساسية (heute، gestern، morgen، dann، später، sofort، links، rechts) وتشرح الصفحات الوظيفة والموقع والنطاق، وتفرّق بين الظرف والصفة الظرفية والجسيم وأداة الربط.

### أدوات الربط
54 أداة وتركيبًا في أربع عائلات نحوية صريحة: 7 عاطفة، 29 تابعة، 7 تراكيب مزدوجة، و11 ظرف ربط. تشرح كل بطاقة الوظيفة والعلاقة المنطقية وترتيب الفعل والترقيم، مع 108 مثالًا و110 فروق دقيقة. أُضيفت sowie وseit وwie وwo وehe وwohingegen وzumal وals dass. ويضم الدليل مقارنات weil/denn، obwohl/trotzdem، als/wenn/wann، damit/um…zu، والفرق بين Konjunktion وKonjunktionaladverb، وقيود entweder…oder وweder…noch وsowohl…als auch وnicht nur…sondern auch.

### الموسوعة
الموسوعة ليست قائمة أمثال تقليدية، بل طبقات لغوية حيّة لما يُقال فعلًا في ألمانيا. تضم **2,641 مدخلًا** في ثلاث عشرة طبقة صريحة: 412 تعبيرًا اصطلاحيًا، و402 تلازم لفظي، و308 عبارات ثابتة، و452 صيغة تواصل جاهزة، و69 عبارة من لغة الشارع والعامية، و35 مدخلًا للمرادفات، و32 زوجًا من الأضداد، و572 مفردة، و177 مصطلحًا، و23 اختصارًا حرفيًا، و37 اختصارًا كتابيًا، و57 فرقًا دقيقًا، و65 خطأً شائعًا. لكل مدخل المعنى المقصود لا الحرفي، والوظيفة التواصلية، والمواقف، ودرجة الرسمية والنبرة، والقيود النحوية، والمتغيرات وما لا يجوز تغييره، مع أمثلة وحوار قصير وترجمة عربية فصيحة.

إلى جانب المداخل، تضم الموسوعة **148 موقفًا كاملًا** و**1,665 سطر حوار** في الحياة اليومية والعمل والتسوق والخدمات والمواعدة والسفر والجامعة والنقاشات، مع **4,600 مثال** و**6,917 سطر حوار داخل المداخل**، وتغطي **33 مجالًا**، وفيها **12 موقفًا A1**. ولكل مدخل ظاهر جسر إلى تبويب آخر (اسم أو صفة أو فعل أو حرف أو ظرف أو ربط) مع فرق يشرح العلاقة، وكل مداخل A1 الـ**361** تحمل مثالًا ثانيًا بنبرة أو موقف مختلف. وتشمل الطبقات الجديدة لغة الشارع والشتائم المصنّفة تحذيريًا، وكلمات لا تُترجم ترجمة مباشرة، وأدوات نبرة صغيرة، وأصدقاء مزيفين، ومرادفات وأضدادًا، واختصارات حرفية ألمانية وإنترنتية، وعبارات رسمية للمراسلات، وتعبيرات فكاهية لا تُترجم حرفيًا. البحث العربي والألماني محلي وموحّد في الأقسام كلها: المدخل المطابق تمامًا، ثم ما يبدأ بالاستعلام، ثم ما يحتويه العنوان أو الصيغة الصرفية، ثم المعنى العربي، ثم الأمثلة. ويقبل التهجئة الألمانية والبديلة معًا (`über`/`ueber`، `Käse`/`Kaese`، `Straße`/`Strasse`)، والشرطة والمسافة (`E-Mail`/`email`)، وأداة التعريف والجار العربية (`الموعد`/`موعد`/`بالموعد`)، وصيغ الهمزة (`مسؤول`/`مسئول`)، والتصريف (`ging`/`gegangen`/`geht` تصل إلى `gehen`). والاستعلام متعدد الكلمات يتطلب كل كلماته بأي ترتيب، ويحتفظ بفلتر النوع أثناء الكتابة بدل إعادته إلى «الكل». وكل حوار داخل المدخل يستعمل مدخله فعلًا، لا حوارًا عامًا يصلح لأي مدخل. وتفصل شاشة «دليل الأنواع» بين الاصطلاحي والتلازم والثابت وصيغة التواصل بدل تصنيف كل تركيب شائع على أنه اصطلاحي. وتذكر الفروق الإقليمية عند ثبوتها، كـMoin في الشمال وServus في الجنوب، دون تقديم العامي على أنه معياري.

### العالم
تبويب جديد على القرص يحمل ثلاثة فصول لكل منها لونها وشخصيتها: **البلدان** (مفتوح الآن)، ثم **النباتات** و**الحيوانات** (قريبان). يعرض الفصل الأول أطلسًا بروح جواز السفر: غلاف أخضر وحبري ببوصلة نحاسية وإطار محفور، وست لوحات للقارات، وعدّادات مشتقة من البيانات (196 دولة، 6 قارات، 32 اسمًا بأداة تعريف). يضم الأطلس **196 دولة**: الدول الأعضاء في الأمم المتحدة (193) والفاتيكان وفلسطين وكوسوفو، مرتّبة هجائيًا بالألمانية داخل كل قارة. لكل دولة اسمها الألماني بخط العرض، وأداة تعريفها ملوّنة بعرف تعلّم الألمانية (der أزرق، die أحمر، das أخضر) مع علامة «جمع» لأسماء الجمع مثل die Niederlande وdie USA، وصيغتها بعد الأداة حيث تتغيّر (die Vereinigten Staaten)، واسمها العربي، ونطقها مكتوبًا بحروف عربية مضبوطة بالحركات. ويفتح «مفتاح النطق» شرحًا للحروف الخاصة (ش لـ ch الخفيفة، خ للغليظة، تْش، ج، تْس، ف، ب، غ، ي، ـَه في آخر الاسم، والحركات الطويلة)، وقاعدتي الأداة والجمع، وحركة المدّ والهمزة. البحث يعمل بالعربية والألمانية وبالنطق من دون تشكيل، ويصل إلى الأسماء العربية الشائعة أيضًا (بريطانيا، أمريكا، بورما)، وتصفية القارات تعرض لوحة القارة وحدها، وزر السماعة في كل سطر ينطق الاسم بالألمانية إن توفر صوت ألماني في الجهاز. القسم وحدة تحميل مستقلة، وبياناته تمر عبر `validate-world`.

### تجربة الاستخدام
أحد عشر قسمًا على **Arc Dial**، قرص سفلي بقوس ورقي ضحل: الأفعال، الصفات، الأسماء، الأدوات، الضمائر، الحروف، الربط، الظروف، الموسوعة، العالم، والمحفوظات. يحمل القوس أيقونات على حلقة 766px، وتتحول أيقونة القسم النشط إلى الذهبي الداكن وتكبر قليلاً مع توهج خفيف، ويظهر اسمه داخل القوس أسفلها بدل شارة عائمة. السحب يتتبع الإصبع 1:1، ثم يتحرك القرص بقصور واحتكاك ويستقر على أقرب قسم بنابض مخمّد، مع مقاومة مطاطية عند الطرفين. يعمل الاتجاهان RTL وLTR من المصدر نفسه، ويدعم القرص الأسهم وHome وEnd وEnter، ويعلن القسم النشط لقارئ الشاشة، مع اهتزاز خفيف اختياري يمكن تعطيله بمفتاح H أو ضغط مطوّل على الأيقونة النشطة. عند `prefers-reduced-motion` تُستبدل الحركة بتلاشٍ قصير وانتقال مباشر، وتبقى الوظائف كاملة. المسار غير المعروف يعيد التطبيق إلى الرئيسية، وإذا غاب قسم عن عناصر القرص يبقى على أول قسم صالح بدل إخفاء المؤشر النشط. روابط مباشرة لكل مدخل، وبحث فوري، وتثبيت التطبيق. ولكل صفحة تفصيل زر حفظ موحد، فتجتمع الأفعال والأسماء والصفات والأدوات والضمائر والحروف والظروف والربط ومداخل الموسوعة والمواقف في صفحة محفوظات واحدة، مع ترحيل محفوظات الأفعال القديمة تلقائيًا. لكل قسم دليل مستقل يحمل الشرح الكبير والحواشي، بينما يبقى الفهرس للبحث والبطاقات فقط.

وتحمل تبويبات المعجم العشرة، ومنها تبويب العالم، ترويسة واحدة بهوية `f3i.`: شعار أكبر فوق شريط ثلاثي اللون (حبر وأحمر وذهبي)، وماسة نحاسية وخط متلاشٍ أمام وصف القسم، وزر تثبيت بشكل ختم بريدي، وحقل بحث بارز كبطاقة مطبوعة بعدسة نحاسية وعبارة إرشادية بخط العرض، وشرائح تصفية أوضح يكون الفلتر النشط فيها ختمًا حبريًا تحيط به حلقة نحاسية؛ ويبقى لكل قسم وصفه وعبارة بحثه وشرائحه. وتلبس المحفوظات الترويسة نفسها بشعار `f3i.` وماسة بجانب العنوان دون حقل بحث أو شرائح.

### التثبيت والتوافق
- **Chrome على أندرويد:** زر التثبيت يستدعي نافذة Chrome الأصلية عند توفرها، ويبقى الحدث محفوظًا عند التنقل بين التبويبات؛ وإذا لم يتوفر العرض التلقائي يظهر دليل التثبيت بخطوات قائمة المتصفح.
- **مانيفست PWA:** هوية ثابتة (`id`)، واتجاه حر (`orientation: any`) يناسب الأجهزة القابلة للطي، واختصارات للربط والظروف والمحفوظات، ولقطات لبطاقة التثبيت الغنية، وأيقونات 192/512 وأيقونة maskable.
- **الشاشات الكبيرة والطي:** على الأجهزة اللمسية بعرض 720px أو أكثر، بما فيها Honor Magic V6 unfolded والأجهزة اللوحية، يمتد التطبيق بعرض الشاشة حتى 820px بدل إطار الهاتف الضيق؛ ويبقى إطار الهاتف للمتصفح المكتبي.
- **الحواف ولوحة المفاتيح:** `viewport-fit=cover` مع `safe-area-inset-*`، و`interactive-widget=resizes-content` كي لا يغطي كيبورد أندرويد شريط التنقل، وارتفاعات `dvh` مع احتياط `vh` للمتصفحات الأقدم.
- **اللمس:** أهداف لمس أكبر لأزرار التثبيت والرجوع والبحث والمرشحات، مع إبقاء كثافة الواجهة.

## لماذا f3i؟

لأن المرجع اللغوي لا يحتاج إلى قواعد جامدة بقدر ما يحتاج إلى سياق. كل مدخل يشرح الوظيفة والموقع والنطاق والتراكيب، ويضع أمثلة قابلة للاستخدام، بدل أن يترك المتعلم يحفظ قائمة.

صُمّمت الواجهة للهاتف أولًا: خط عربي مريح، تباين هادئ، ومساحات لمس واضحة. والبيانات نفسها تمرّ عبر مدققات قبل كل بناء، حتى لا يدخل خطأ لغوي أو بنيوي إلى f3i.

## التشغيل محليًا

يتطلب Node.js 20 أو أحدث.

```bash
git clone https://github.com/alhibi/f3i.git
cd f3i
npm ci
npm run dev
```

ثم افتح `http://localhost:3000`.

## البناء والتحقق

```bash
npm run lint        # oxlint: أخطاء الصحة وقواعد الـhooks المتعلقة بـReact
npm run typecheck   # TypeScript
npm run validate    # مدققات المحتوى: الأفعال والصفات والأسماء والأدوات والضمائر والحروف والظروف والربط والعالم والموسوعة، ثم تغطية النواة والعمق والروابط
npm run assets      # توليد حروف المشهد وأيقونات PWA
npm run build       # assets + tsc + Vite + PWA
npm run test:reference # اختبارات مرجعية مختارة للتصريف والترجمات وأقسام الكلمات
npm run test:encyclopedia # البحث بالصلة والتهجئة البديلة وفلتر النوع وارتباط الحوار بالمدخل
npm run test:search    # محرّك البحث الموحّد: الطي والترتيب والتصريف والهمزة والشرطة
npm run test:saved     # المحفوظات: الأنواع العشرة والترحيل من v1 والتحليل والتبديل
npm run test:core      # المسارات ومفاتيح التركيز وصلة المواقف بالأسماء واختيار الصوت والمزامنة
npm run test:arc-dial  # فيزياء Arc Dial: snap والاحتكاك والنابض والمطاطية وRTL
npm run test:e2e    # Playwright: كل اختبارات المتصفح
npm run test:e2e:arc-dial # Playwright: السحب والإفلات والنقر والحواف ومزامنة المسار
npm run test:e2e:encyclopedia # Playwright: البحث والفلتر والتهجئة والحالة الفارغة والمسح
npm run check       # lint + validate + test:reference + test:search + test:encyclopedia + test:saved + test:core + build
```

لاختبار E2E محليًا في المرة الأولى:

```bash
npx playwright install chromium
npm run test:e2e
```

يشغّل GitHub Actions الملف `.github/workflows/ci.yml` عند كل دفع إلى `main` وعند كل طلب دمج: `npm ci`، ثم `npm run check`، ثم مجموعة Playwright كاملة على Chromium.

توليد الأصول منفصلًا:

```bash
npm run glyphs      # يستخرج حدود f 3 i من خط Thmanyah Sans
npm run icons       # يبني أيقونات 192/512/maskable/apple/favicon/svg
```

كل مدقق مستقل أيضًا:

```bash
npx tsx scripts/validate.ts
npx tsx scripts/validate-adjectives.ts
npx tsx scripts/validate-nouns.ts
npx tsx scripts/validate-articles.ts
npx tsx scripts/validate-pronouns.ts
npx tsx scripts/validate-prepositions.ts
npx tsx scripts/validate-adverbs.ts
npx tsx scripts/validate-conjunctions.ts
npx tsx scripts/validate-world.ts          # أطلس العالم: 196 دولة، الترتيب، أداة التعريف، النطق، البحث
npx tsx scripts/validate-encyclopedia.ts
npx tsx scripts/validate-verb-examples.ts
npx tsx scripts/validate-core-coverage.ts  # ثبات قائمة النواة (177 فعلًا و120 اسمًا و99 صفة…)
npx tsx scripts/validate-depth.ts          # مثال ثانٍ، senses، جداول التصريف، عمق الموسوعة
npx tsx scripts/validate-links.ts          # الجسور والعناوين المكررة وعمق A1
npx tsx scripts/validate-docs.ts           # تطابق أعداد الوصف والمانيفست والـ README مع البيانات
```

## بنية المشروع

```text
src/
  data/        بيانات الأفعال والصفات والأسماء والضمائر والحروف والظروف وأدوات الربط، وطبقات الموسوعة، وأطلس البلدان
  routes/      واجهات المسارات المحمّلة عند الطلب: لكل قسم ولكل تفصيل وحدة مستقلة
  screens/     شاشات الفهرس والتفصيل
  components/  التنقل، الأيقونات، ومكوّن المقدمة
  features/startup/  مشهد WebGL2، الشيدرات، التسلسل الزمني، والهندسة
  lib/         التصريف، البحث، التوجيه، التخزين، النطق
  styles/      نظام التصميم العربي RTL وأنماط المقدمة
scripts/       مدققات البيانات ومولّدات الحروف والأيقونات
public/        الأيقونات والخطوط
docs/          صور README ووثائق المقدمة
```

## البيانات والأعداد

| المجموعة | المدخلات | التفاصيل |
|---|---:|---|
| الأفعال | 240 | 20,862 صيغة · 14 زمنًا/صيغة · 6 ضمائر · 240 مثالًا ثانيًا · 45 ملاحظة حياة |
| الصفات | 116 | 2,552 مثالًا · 227 اسمًا مستخدمًا · 3 جداول تصريف كاملة لكل صفة |
| الأسماء | 140 | 560 مثالًا · 318 معنى · 420 تلازمًا · 420 اشتقاقًا · 4 ميادين · 4 مستويات |
| الأدوات والمحددات | 8 عائلات | 25 جدولًا · 71 مثالًا · 38 فرقًا · 40 خطأً شائعًا |
| الضمائر | 9 عائلات | 23 جدولًا · 73 مثالًا مباشرًا · 32 مثال فرق · 43 خطأً شائعًا |
| حروف الجر | 42 | 102 معنى · 165 مثالًا · 123 حكمًا إعرابيًا · 12 اندماجًا |
| الظروف | 60 | 130 معنى · 134 مثالًا · 244 تركيبًا · 5 سلاسل مقارنة · 4 ضمائر ظرفية |
| أدوات الربط | 54 | 108 مثالًا · 110 فرقًا · 4 عائلات · 7 تراكيب مزدوجة |
| الموسوعة | 2,641 مدخلًا | 4,600 مثالًا · 6,917 سطر حوار · 148 موقفًا · 1,665 سطر حوار · 33 مجالًا · 13 طبقة |
| العالم | 196 دولة | 6 قارات · 32 اسمًا بأداة تعريف · 16 ملاحظة · أسماء عربية شائعة للبحث · نطق عربي مضبوط · مفتاح نطق · 3 فصول |
| المحفوظات | 10 أنواع | ترحيل v1 ← v2 · مخزن مشترك · مزامنة بين التبويبات · مجموعات في صفحة واحدة |

## الجودة والأمن

- **بوابة واحدة:** لا يمرّ `npm run check` إلا إذا نجح lint والمدققات والاختبارات المرجعية والبناء، ثم تُشغَّل مجموعة المتصفح كاملة في CI.
- **بحث لا يخترع نتائج:** استعلام لا يحمل حرفًا بعد التطبيع (تشكيل وحده أو تطويل) يُعامل كبحث فارغ، ولا يفتح الفهرس كله.
- **رجوع لا يخرج بك:** التنقل يحمل عمقه داخل التطبيق، فالرابط المباشر يعود إلى قسمه بدل مغادرة الموقع، ويعيد التركيز إلى البطاقة التي فتحت التفصيل في الأقسام الأحد عشر كلها، لا في الأفعال والأسماء فقط.
- **قارئ الشاشة:** كل انتقال يضع التركيز على عنوان الشاشة الجديدة، وعدّاد النتائج وحده هو المنطقة الحيّة بدل إعلان اللوحة كلها.
- **رؤوس الإنتاج:** CSP وnosniff وReferrer-Policy وPermissions-Policy وHSTS، مع `immutable` لأصول Vite المجزّأة وأسبوع للخطوط والأيقونات، وإعادة تحقق للقشرة وservice worker.
- **حزم عند الحاجة:** كل قسم وكل شاشة تفصيل وحدة كود مستقلة في `routes/`، فلا تنزّل زيارة الرئيسية موسوعة من 2,641 مدخلًا. القشرة وحدها نحو 256 كيلوبايت (81 كيلوبايت مضغوطة) بدل حزمة واحدة كانت 5.3 ميجابايت، ومشهد المقدمة (three.js وGSAP) يُحمَّل بـ`import()` فقط عندما يُقرر عرضه.
- **توثيق محروس:** `scripts/validate-docs.ts` يفشل إذا تباعدت أعداد الوصف في `index.html` ومانيفست PWA أو أعداد README عن البيانات الفعلية.
- **محفوظات متزامنة:** تغيير المحفوظات في تبويب يظهر فورًا في التبويبات الأخرى، ومسح القائمة كاملة لا يعيد المحفوظات القديمة من مخزن v1. والاهتزاز المطفأ من القرص يبقى مطفأً في كل الشاشات.
- **حدود واضحة:** ErrorBoundary يعرض ورقة وخطأ وطريقًا للعودة بدل صفحة بيضاء، وقائمة المصادر `#/sources` تسمّي المراجع والمنهج وما لا يدّعيه المرجع.

## التدقيق وخطة التطوير

راجع [docs/audit-elite-plan.md](docs/audit-elite-plan.md) للتدقيق الكامل، وما أُصلح في هذه الجولة، وخطة المراحل القادمة بمعايير قبول واضحة.

## المزامنة

يتبع المستودع قاعدة مزامنة موثّقة في [AGENTS.md](AGENTS.md): بعد كل تغيير ناجح تُشغَّل `npm run check`، ثم يُنشأ commit ويُدفع ويُدمج في `main`، مع تحديث الموقع إذا تغيّر المحتوى المنشور.

## الموقع

**<https://de.freebuff.site>**

نسخة منشورة تعمل دون إنترنت بعد أول زيارة، ولا تحتاج حسابًا. الواجهة مصممة للهاتف، وتعمل على سطح المكتب داخل إطار أنيق.

## In English

f3i is a personal, Arabic-first German reference. It covers 240 verbs with full conjugation tables and two examples each, 116 adjectives with three full declension tables, 140 nouns, eight determiner families with 25 declension tables, nine pronoun families with 23 declension tables, 42 prepositions, 60 adverbs, 54 conjunctions, and a 2,641-entry living encyclopedia. The encyclopedia separates idioms, collocations, fixed phrases and communication patterns instead of treating every common phrase as an idiom; it adds street and youth language, synonyms, antonyms, initialisms, contrasts, common errors, a practical lexicon, 148 full scenarios, cross-tab bridges, ten saveable content types, and Arabic translations that preserve meaning and tone. Every entry is paired with Arabic translations and contextual examples; dedicated guides explain relative-pronoun agreement, the uses of es and man, formal Sie, verb position and punctuation, and the boundary between conjunctions and conjunctional adverbs. A full Artikel & Determinative section owns the determiner tables and links each family to its standalone pronoun paradigm, explaining strong, weak and mixed adjective endings and the zero article without duplicating the pronoun side. The UI is RTL, installable, and works offline after the first visit. Content is validated by scripts before every build.

The eleventh tab, World, is a shelf of chapters; its first chapter is a passport-style atlas of all 196 countries (193 UN member states, Palestine, Vatican City and Kosovo) grouped into six continents. Each row gives the German name in a display serif with its colour-coded article (der, die, das), the plural marker where a name has no singular (die Niederlande, die USA), the inflected form after the article (die Vereinigten Staaten), the Arabic name, and a fully vocalised Arabic respelling of the German pronunciation. A pronunciation key explains every borrowed sound, including final -e and long vowels, search works in Arabic, German or undiacritised respelling and accepts common Arabic aliases such as بريطانيا, أمريكا and بورما, continent chips narrow the atlas to one plate, and an optional speaker button reads the German name. Plants and animals are the next chapters, shown as upcoming on the rack.

The home page opens with a hand-built 4.8-second real-time title sequence: small ink-coloured glyphs extracted from Thmanyah Sans at build time (at most 25% of the viewport width and 18% of its height) drop onto warm paper, spring through two buoyant leaps, and take off into a shared closed 3D bird-play loop with darting speed bursts, banking turns and fading floor shadows. The three letters then bow into the centre, turn to ember light, and collide in the app's dark stage, where an organic aperture reveals the real DOM. It uses a custom WebGL2 shader, selective bloom, GSAP choreography, velocity-driven flight orientation, and an optional gesture-gated Web Audio impact. The sequence runs once per session, can be skipped, is skipped entirely on deep links and when reduced motion is requested, and falls back to the app if WebGL2 is unavailable. See [docs/startup.md](docs/startup.md) for the timeline, debug inspector, and quality notes.

The bottom navigation is an Arc Dial: eleven sections sit on a shallow, paper-toned 800px arc, and the active section is marked only by a slightly larger ink-gold icon with its name inside the arc beneath it. Pointer drags track 1:1 in RTL and LTR, release into exponential-friction inertia, and settle on the nearest section with a critically damped spring; the edges use rubber-band resistance. Keyboard navigation, a visible focus ring, a tablist with `aria-selected`, and a polite live region keep the control usable without gestures. Reduced motion replaces inertia and springs with a short fade and a direct snap. The motion model is isolated in `src/lib/arcDialPhysics.ts` and covered by unit fixtures plus a Playwright suite.

---

<div align="center">
<sub>صُنع بعناية للعربية والألمانية · f3i · 2026</sub>
</div>
