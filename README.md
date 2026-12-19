<div align="center">

# K3

**مرجع عربي تفاعلي للألمانية اليومية — من الفعل إلى الموسوعة.**

**Klang · Kontext · Kultur** — الصوت · السياق · الثقافة.

[![الموقع](https://img.shields.io/badge/live_site-k3.freebuff.site-1F6F5C?style=for-the-badge)](https://k3.freebuff.site)
[![CI](https://github.com/alhibi/f3i/actions/workflows/ci.yml/badge.svg)](https://github.com/alhibi/f3i/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02)](https://gsap.com)
[![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8)](https://k3.freebuff.site)
[![RTL](https://img.shields.io/badge/UI-Arabic_RTL-2E7D32)](https://k3.freebuff.site)

[الموقع](https://k3.freebuff.site) · [الموسوعة](https://k3.freebuff.site/#/encyclopedia) · [الأدوات والمحددات](https://k3.freebuff.site/#/articles) · [الضمائر](https://k3.freebuff.site/#/pronouns) · [أدوات الربط](https://k3.freebuff.site/#/conjunctions) · [الظروف](https://k3.freebuff.site/#/adverbs) · [حروف الجر](https://k3.freebuff.site/#/prepositions) · [المحفوظات](https://k3.freebuff.site/#/saved) · [المصادر](https://k3.freebuff.site/#/sources)

</div>

> **English:** K3 is an Arabic-first, offline-ready German reference PWA: 240 verbs with full conjugation and two examples each, 116 adjectives with full declension tables, 140 nouns, eight determiner families with 25 tables, nine pronoun families with 23 tables, 42 prepositions, 60 adverbs, 54 conjunctions, a World tab with three open chapters — an atlas of 196 countries, a herbarium of 124 plants and a bestiary of 120 animals, each with German names, articles, Arabic names and respelled pronunciation — and a 2,641-entry living encyclopedia of idioms, collocations, fixed phrases, communication patterns, street language, synonyms, antonyms, acronyms, lexicon, contrasts and errors, plus 148 real-life scenarios — with translated examples, pronunciation, search, grammar guides, cross-tab bridges, ten saveable content types, and a warm RTL interface. Its original identity is **„Der Glutlaut“**: a bespoke fat-face letterpress K and a flame-hook 3 interlocked over an engraved oxblood sun, with the **Glutläufer** — a horned ink marten with flame tails for Klang · Kontext · Kultur — passing behind the K and in front of the 3. It opens with a 3.26-second SVG + Canvas + GSAP signature scene built from gradient materials, feathered ink masks, calligraphic nib strokes, a slow dolly-back camera, procedural flame and ember life, and a bloom layer; it then turns the sun into the compact emblem and opens the paper curtain onto the live app while the emblem flies into the home masthead. Every tab wears the seal tile with the red dot and the soft line Klang · Kontext · Kultur above search — no repeated typeset K3; the flying seal lands on that same tile.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/verbs.png" width="280" alt="خريطة الأفعال في K3"><br><sub>خريطة الأفعال — الحضور يقود إلى المعنى</sub></td>
    <td align="center"><img src="docs/screenshots/adverbs.png" width="280" alt="فهرس الظروف في K3"><br><sub>الظروف — تسع مجموعات ووظائف واضحة</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/prepositions.png" width="280" alt="حروف الجر في K3"><br><sub>حروف الجر — الحالة والإعراب والاندماج</sub></td>
    <td align="center"><img src="docs/screenshots/adverb-gern.png" width="280" alt="صفحة gern في K3"><br><sub>gern — lieber — am liebsten</sub></td>
  </tr>
</table>

## لمحة سريعة

| | |
|---|---|
| **الواجهة** | عربية RTL أولًا، خطوط ثمانية، لوحة ورقية دافئة، وهوية **K3** بتوقيع **„Der Glutlaut“**، وتنقل سفلي قوسي **Arc Dial**، وتجربة مصممة للهاتف من 320px |
| **المحتوى** | 240 فعلًا · 116 صفة · 140 اسمًا · 8 عائلات أدوات · 9 عائلات ضمائر · 42 حرف جر · 60 ظرفًا · 54 أداة ربط · 2,641 مدخلًا في الموسوعة · 148 موقفًا · تبويب العالم: 196 دولة و124 نبتة و120 حيوانًا · 17 قسمًا استكشافيًا و520 مفردة (68 فئة و136 نوعًا) ضمن 20 قسمًا |
| **التصريف** | 20,862 صيغة مولّدة عبر 14 زمنًا/صيغة وستة ضمائر |
| **البحث** | محرّك واحد لكل الأقسام: عربي وألماني، ترتيب بالصلة (العنوان ثم المعنى ثم المثال)، وتوحيد ä/ae وö/oe وü/ue وß/ss، والشرطة والمسافة (`E-Mail`/`email`)، وأداة التعريف العربية (`الموعد`/`موعد`/`بالموعد`)، وصيغ الهمزة (`مسؤول`/`مسئول`)، والبحث بالتصريف (`ging`/`gegangen`/`geht` تصل إلى `gehen`) |
| **التخزين** | محفوظات محلية لعشرة أنواع: الأفعال والأسماء والصفات والأدوات والضمائر والحروف والظروف والربط والموسوعة والمواقف، مع ترحيل محفوظات الأفعال القديمة |
| **الإنترنت** | PWA مع precache كامل؛ تثبيت من Chrome واختصارات للتبويبات، وتعمل دون إنترنت، وتعيد التحميل تلقائياً عند تفعيل تحديث جديد |
| **المقدمة** | مشهد توقيعي متحرك 3.26 ثانية بـ SVG وCanvas وGSAP: خامات متدرجة وأقنعة حبر مروّشة وأقلام خطّية وكاميرا تتراجع ببطء ولهب وجمر إجرائيان وطبقة توهج؛ ثم تتحول الشمس إلى الختم وتفتح الواجهة الحقيقية بدائرة من الورق وتطير إلى ترويسة الرئيسية. وفي كل التبويبات يحمل الختم مع النقطة الحمراء سطر **Klang · Kontext · Kultur** الناعم فوق البحث بدل أي K3 مطبوع |

## الهوية: K3 — „Der Glutlaut“ (نبرة الجمر)

الاسم **K3** من ثلاثية **Klang · Kontext · Kultur** — الصوت، السياق، الثقافة. وعلامته الأصلية **„Der Glutlaut“** توقيع طباعي أسطوري له شخصية مستقلة:

- **K مجلّد:** حرف K مرسوم خصيصًا بجسم ثقيل وشرائف slab مبروزة وقاعدة مشقوقة، لا خط جاهز.
- **3 لهبي:** رقم 3 منحوت بضربتين متصلتين وذيل منحني، يتشابك طرفا K مع كتفه وخصره فيبدوان رمزًا واحدًا.
- **الغلوتلايفر (Glutläufer):** ابن عرس جبلي أسطوري مرسوم بالحبر: قرنان، عين متوهجة، جسد شريطي يعبر من خلف ساق K إلى أمام خصر 3، مخلبان يتشبثان بالرقم، خط ظهر برتقالي، علامات زعفرانية، وثلاثة أذيال لهب — Klang · Kontext · Kultur — تتفتح على قرص شمس أرجواني داكن محفور بحلقات وأشعة.
- **اللوحة:** ورق `#F3EDE2`، كريمة `#FBF1DD`، حبر `#15100C`، أرجواني داكن `#91231A`، أرجواني أعمق `#6E1811`، لهب `#EF5F26`، زعفران `#F0AE45`.
- **العلامة المختصرة:** ختم أرجواني داكن (120×120، زوايا 28) يحمل K كريمية و3 برتقالية وقمة زعفرانية وإطارًا شعريًا؛ تُقرأ بوضوح عند 33–36px في الترويسة والأيقونة.
- **منظومة أصول من مصدر واحد:** `scripts/lib/k3-mark.mjs` هو المصدر الوحيد للهندسة. يبني `npm run glyphs` منه وحدتين مولّدتين: `src/features/brand/mark.compact.generated.ts` (اللوحة و`K3_COMPACT` للترويسة، فلا يدخل التوقيع الكامل في حزمة الدخول) و`src/features/brand/mark.full.generated.ts` (`K3_FULL` للمشهد المحمّل عند الطلب)، وأصول `public/brand/`: التوقيع الكامل، ونسخته الأحادية بخانات سالبة محفورة، والعلامة المختصرة، ونسختها الأحادية، وأيقونة SVG. ويبني `npm run icons` أيقونات `public/icons/*` (192/512/maskable/apple-touch) وfavicon من العلامة المختصرة نفسها.
- **الموضع:** لم يعد هناك حرف `K3` مطبوع في أي تبويب. في الرئيسية وباقي التبويبات العشرة يقف الختم (120×120) مع النقطة الحمراء أعلى الترويسة، وتحته سطر لاتيني ناعم وصغير بوزن خفيف **Klang · Kontext · Kultur** فوق حقل البحث، بينما يبقى التخطيط عربيًا RTL. الختم وسطر الكلمات الثلاث مكوّنان مشتركان (`BrandLockup` و`BrandWords`) تستعملهما كل التبويبات؛ وفي المحفوظات يقف الختم وحده فوق عنوان الصفحة «محفوظاتي»، وفي صفحات التفصيل يظهر توقيع صغير بجانب K3 في التذييل، وورقة التثبيت وشاشة الخطأ تستعملان الختم نفسه؛ والأيقونات وfavicon من الهندسة نفسها.

## المقدمة: K3 يدخل الشاشة

تفتح الصفحة الرئيسية على مشهد توقيعي متحرك مدته **3.26 ثانية** (2.56s للمشهد + 0.70s للانتقال)، مبنيّ من ثلاث طبقات: **SVG** بخامات متدرجة وأقنعة حبر مروّشة (luminance masks) وأقلام خطّية وكاميرا تتراجع ببطء، و**Canvas 2D** للجمر والتوهج والغبار وحلقة الانتقال، و**GSAP** على خط زمني واحد قابل للاستئناف بالمللي ثانية — بلا WebGL ولا فيديو ولا صور متحركة. المشهد هو التوقيع الكامل لـ „Der Glutlaut“ نفسه: يبدأ من جمرة صغيرة بكاميرا قريبة، ثم تتراجع الكاميرا بينما تُكتب الحروف بالقلم ويتدفق الحبر عبر أقنعة مروّشة وتشتعل أذيال اللهب وتجري جمرة على ظهر الغلوتلايفر، ثم يستقر كل شيء عند 2560ms ويسلّم المشهد إلى التطبيق الحقيقي.

| الزمن | الحركة |
|---|---|
| 0 – 620ms | **الجمرة والكاميرا:** ورقة عاجية بحبيبات مطبوعة من أول إطار، وجمرة واحدة بهالة ضوء وحلقة مكسورة ونبضة، والكاميرا قريبة جدًا (تكبير 1.48× وميل −3.2°) تبدأ التراجع على منحنى بطيء. |
| 120 – 1000ms | **الشمس:** الشمس العنّابية بخاماتها المتدرجة (لبّ داكن، حافة كريمية، وهج داخلي، حلقات محفورة وأشعة) تتكوّر وتستقيم، وتتسع حولها موجة ضوء على Canvas. |
| 360 – 1340ms | **الرقم 3:** قلم زعفراني يكتب 3 قبل الحبر (400–860ms)، ثم يتدفق الحبر من الأعلى عبر قناع مروّش (470–1030ms) وتمرّ لمعة على سطحه (920–1340ms). |
| 780 – 1640ms | **الحرف K:** ثلاثة أقلام خطّية ترسم الساق والذراع والساق المائلة (780–1270ms)، ويتدفق الحبر عبر ثلاثة أقنعة مروّشة (810–1370ms)، ثم لمعة الحبر وخطوط الحبيبات والشق. |
| 960 – 1840ms | **رأس الغلوتلايفر:** يخرج رأسه من خلف ساق K عبر قناع مروّش أفقي وتقفز عينه المتوهجة، وتتحرك الشوارب، ثم يرمش مرة واحدة لاحقًا. |
| 1260 – 2460ms | **الجسد واللهب:** جمرة عدّاء ترسم جسد ابن العرس عبر قناع `stroke-dashoffset` (1260–1840ms) مع نبضتي جسد ومخلبين يتشبثان بالرقم، وتتفتح ثلاثة أذيال لهب وخصلتان بتذبذب إجرائي مستمر (زوايا وانحراف وتمدد بموجات جيبية) مع خمس جمرات SVG وجمر وغبار يتصاعدان على Canvas. |
| 1840 – 2560ms | **التوقيع:** تُرسم الخطوط والماسات وعلامة التسجيل، وتصعد سطور الترويسة من خلف أقنعة (K3 / DER GLUTLAUT · KLANG · KONTEXT · KULTUR · SIGNATUR 03 · MMXXVI) مع العبارة «مرجع الألمانية اليومية»، ثم يسكن اللهب تدريجيًا مع بقاء حياة محيطة هادئة. |
| 2560 – 3260ms | **الانتقال:** تعود الكاميرا إلى وضعها الساكن، وتتفتح الورقة بفتحة دائرية من مركز الشمس (قناع `mask-image` على الورقة + ثقب في قناع SVG) يرافقها على Canvas هالة جمر وحلقة مضيئة و22 شرارة، فتظهر الرئيسية الحقيقية فورًا تحت الفتحة وتدخل عناصرها بتتابع هادئ (الترويسة، البحث، الشرائح، العنوان، السلّم، بطاقة التثبيت)؛ وفي الوقت نفسه تتحول الشمس إلى الختم وتطير (FLIP) إلى موضعها الحقيقي في الترويسة، ثم تُزال الطبقة عند 3260ms دون أن تعيد الرئيسية حركة دخولها. |

- **لا يحل محل الواجهة ولا يخفيها:** أثناء المشهد تكون الرئيسية جاهزة تحت الورقة (`#root` inert)، والانتقال مربوط بجاهزية الصفحة الحقيقية: وجود `.screen--home .masthead` و`.pyramid` عبر `MutationObserver`، واكتمال خطوط العرض، ثم إطارا رسم.
- **حالة انتظار أنيقة:** إذا انتهى المشهد قبل جاهزية الصفحة، يستقر التوقيع مع لمسة لهب خفيفة، ويظهر خيط تقدّم رفيع تتحرك عليه شرارة لهب مع عبارة «نُرتّب الصفحة» (تُعلن لقارئ الشاشة) — بدل أي Spinner.
- **تخطٍّ سلس:** يظهر زر «تخطي المقدمة» بعد 700ms في الوضعين المتحرك والمخفف؛ قبل الاستقرار يلحق المشهد بإطار الاستقرار خلال 180ms ثم ينفّذ الانتقال نفسه، وبعد الاستقرار يفتح التطبيق فورًا حتى لو كانت الرئيسية ما زالت تُحمّل (تظهر حالة التحميل الخاصة بها). بعد إغلاق الطبقة ينتقل تركيز لوحة المفاتيح من الزر إلى شاشة التطبيق.
- **بداية بلا وميض:** `index.html` يرسم ورقة مطابقة (CSS + حبيبات) من أول إطار ويخفي `#root` حتى يستلم المشهد، فلا تظهر خلفية بيضاء ولا خط بديل.
- **مرة واحدة في الجلسة:** المفتاح `f3i:intro:v2`؛ الروابط العميقة تتجاوز المقدمة، والتنقل الداخلي لا يعيدها، وإعادة التحميل لا تعيدها.
- **حركة مخففة:** عند `prefers-reduced-motion` تظهر بطاقة التوقيع الكاملة ثابتة بلا حركة ولا مؤقّت مشهد؛ تُسلَّم الواجهة مباشرة بعد ≥850ms وفور جهوزية الصفحة. إن تأخّرت الجاهزية بعد ذلك تظهر عبارة «نُرتّب الصفحة» ثابتة بلا انتقال، ويبقى زر التخطي متاحًا ليغلق البطاقة فورًا دون أي حركة.
- **أداء:** خط زمني واحد بـ GSAP يقوده `requestAnimationFrame` واحد؛ خامات SVG وأقنعة مروّشة وأقلام وكاميرا كلها على الخط نفسه، وطبقة Canvas 2D منفصلة (بسقف DPR 1.5) ترسم الجمر والتوهج والغبار من دوال مغلقة بلا تخصيص لكل إطار؛ الكتابة على DOM محصورة في transform/opacity وسمات SVG اللازمة للأقنعة، و`data-phase` تُكتب عند تغيّر الطور فقط، و`will-change` محصور في العلامة الطائرة، ولا CSS filters على الطبقات المتحركة. قبل الانتقال تتوقف حركات التطبيق المخفية؛ وعند فتح الدائرة تظهر الرئيسية الحقيقية فورًا وتعمل حركات الكشف الست فقط تحت الفتحة. قياس Chromium بلا واجهة على 390×844@2x (تشغيلان، مع استبعاد فجوة الإقلاع ~730ms): المشهد 149 إطارًا في 3.20s بمتوسط 16.9ms وp50 16.7ms وp95 16.8ms (إطار أو إطاران فوق 17.5ms، وصفر أو إطار واحد فوق 33.5ms)، والانتقال 40–41 إطارًا في 0.68s بمتوسط 17.1–17.5ms؛ وإخفاء طبقة Canvas يغيّر المتوسط بنحو 0.1ms فقط. مع تبطيء المعالج 4× في عرض برمجي: المشهد بمتوسط 28.2ms (p95 33.5ms) والانتقال 26.9ms. سطح المكتب 1440×900@1x بلا GPU بطيء ومتغيّر (نحو 75ms للمشهد و62ms للانتقال في هذه البيئة) بسبب الرسم البرمجي الكامل على المعالج. لم يُختبر 120Hz فعليًا (لا شاشة ولا GPU في الخادم)؛ البنية مهيأة له ولا نقدّم ضمانًا مقيسًا. التفاصيل في [docs/startup.md](docs/startup.md).
- **احتياط آمن:** أي فشل في تهيئة المشهد يكشف التطبيق مباشرة، ويبقى التطبيق كامل الوظائف بلا المشهد.

### التحكم بالمقدمة

| الرابط | الأثر |
|---|---|
| `/` | المقدمة مرة واحدة في الجلسة (مفتاح `f3i:intro:v2`) |
| `/?intro=1` | إعادة المقدمة حتى لو شوهدت في الجلسة |
| `/?intro=0` | تجاوز المقدمة |
| `/?introDebug=1` | مختبر الزمن: شريط تمرير، تشغيل/إيقاف، إحصاءات الإطار، ونقاط الفحص الـ14 (`&t=ms` للبدء عند زمن محدد) |
| `/?introDebug=1&hud=0` | المختبر دون لوحة المعلومات (للقطات) |

في وضع المختبر يتاح `window.__f3iIntro` مع `duration` و`totalDuration` و`seek(ms)` و`play()` و`pause()` و`reveal()` و`setReady()` و`stats()` و`snapshot()`؛ ونقاط الفحص هي 0، 120، 260، 360، 560، 780، 980، 1180، 1380، 1600، 1820، 2080، 2320، 2560ms. التفاصيل الكاملة في [docs/startup.md](docs/startup.md).

## ما داخل K3

### الأفعال
240 فعلًا يوميًا، بتصريف كامل لكل الأزمنة والضمائر، مع ترجمة عربية لكل صيغة، ونطق. ولكل فعل مثالان: الثاني بضمير أو زمن أو استعمال مختلف. تبلغ الصيغ المولّدة 20,862 صيغة، وتشمل المستويات A1 إلى B2. ويمكن تصفية الأفعال بالمنفصل والانعكاسي، وكل `rektion` يحمل حروفه إلى صفحة الحرف، و45 فعلًا تحمل ملاحظة استخدام ألماني عملي.

### الصفات
116 صفة مع المقارنة والتفضيل، و2,534 مثالًا مولّدًا، و225 اسمًا مستخدمًا في السياق. وصفحة الصفة صارت تعرض الجداول الثلاثة كاملة (قوي، ضعيف، مختلط) بقيم الصفة نفسها، لا بالنهايات المجردة، ثم قاعدة الإشارة الواحدة، مع رابط إلى دليل الأدوات. تُضيف الجداول اسـmit gutem Wein وfür einen guten Plan إلى الجنس والعدد، ويُصنّف المستوى والموضوع في الفهرس.

### الأسماء
140 اسمًا في أربعة ميادين (اليومي 63، العمل 27، الاجتماعي 28، الثقافة 22)، مع الجنس والجمع وحالات الإعراب، و560 مثالًا، و318 معنى، و420 تلازمًا و420 اشتقاقًا. أُضيفت نواة الأسبوع الأول (Wasser، Kaffee، Haus، Familie، Zeit، Wetter…) وأسماء A2–B2 (Buch، Krankenhaus، Versicherung، Herausforderung…)، وأصبح B2 ممثّلًا بأربعة مداخل. ولكل اسم نمط جمع مرئي (‑e، ‑er، ‑n، ‑en، Umlaut…) وتصفية بالمستوى، ورابط إلى ثلاثة مواقف من مجاله.

### الضمائر
تسع عائلات في 23 جدولًا: الشخصية، الملكية، الانعكاسية، الإشارية، الموصولة، الاستفهامية، النكرة، المتبادلة، والإحالة غير الشخصية. 73 مثالًا مباشرًا و32 مثالًا داخل الفروق (105 إجمالًا)، و43 خطأً شائعًا. تشرح كل عائلة وظيفتها، واختيار الحالة، ومطابقة الجنس والعدد، والفرق بين الضمير وأداة التحديد. وتغطي الصفحات ich/mich/mir، وsich، وder/die/das/dessen/deren، وes وman وصيغة المخاطبة الرسمية Sie. قاعدة الموصولة صريحة: الجنس والعدد من الاسم الذي يعود عليه الضمير، والحالة من وظيفته داخل الجملة الموصولة.

### الأدوات والمحددات
ثماني عائلات تحدد الاسم قبل ذكره: التعريف، والتنكير، والنفي، والملكية، والإشارة، والاستفهام، والكمية، وحذف الأداة. 25 جدولًا للتصريف حسب الجنس والعدد والحالات الأربع، مع 71 مثالًا و38 فرقًا دقيقًا و40 خطأً شائعًا. يشرح القسم نظام التصريف القوي والضعيف والمختلط، وقاعدة الإشارة الواحدة، وأثر الأداة في نهاية الصفة، وحذف الأداة في المهن والجنسيات واللغات والأسماء المجردة والأعلام والتعبيرات الثابتة. وكل عائلة تفصل بين الأداة قبل الاسم والضمير المستقل، وتشير إلى عائلة الضمير المناسبة بدل نسخ جدولها؛ هكذا يبقى لكل باب مصدر واحد.

### حروف الجر
42 حرف جر موزعة على النصب والجر والمضاف إليه والحروف ذات الحالين، مع 103 معانٍ و167 مثالًا و123 حكمًا إعرابيًا و12 اندماجًا (an + dem ← am). ولكل حرف صفحة تعرض الأفعال التي تطلبه، فيصل `warten auf` إلى صفحة `auf` والعكس. والحروف السبعة ذات المعنى الواحد (während، wegen، trotz، aufgrund، angesichts، hinsichtlich، mangels) صار لكل منها معنى ثانٍ وفرق دقيق.

### الظروف
60 ظرفًا في تسع مجموعات: الزمان 13، المكان 7، الطريقة 7، التكرار 5، الدرجة 9، السبب 3، الربط 4، ظروف الجملة 8، والضمائر الظرفية 4. مع 130 معنى و134 مثالًا و244 تركيبًا، وخمس سلاسل مقارنة، وأربعة ضمائر ظرفية. اكتملت ظروف A1 الأساسية (heute، gestern، morgen، dann، später، sofort، links، rechts) وتشرح الصفحات الوظيفة والموقع والنطاق، وتفرّق بين الظرف والصفة الظرفية والجسيم وأداة الربط.

### أدوات الربط
54 أداة وتركيبًا في أربع عائلات نحوية صريحة: 7 عاطفة، 29 تابعة، 7 تراكيب مزدوجة، و11 ظرف ربط. تشرح كل بطاقة الوظيفة والعلاقة المنطقية وترتيب الفعل والترقيم، مع 108 مثالًا و110 فروق دقيقة. أُضيفت sowie وseit وwie وwo وehe وwohingegen وzumal وals dass. ويضم الدليل مقارنات weil/denn، obwohl/trotzdem، als/wenn/wann، damit/um…zu، والفرق بين Konjunktion وKonjunktionaladverb، وقيود entweder…oder وweder…noch وsowohl…als auch وnicht nur…sondern auch.

### الموسوعة
الموسوعة ليست قائمة أمثال تقليدية، بل طبقات لغوية حيّة لما يُقال فعلًا في ألمانيا. تضم **2,641 مدخلًا** في ثلاث عشرة طبقة صريحة: 412 تعبيرًا اصطلاحيًا، و402 تلازم لفظي، و308 عبارات ثابتة، و452 صيغة تواصل جاهزة، و69 عبارة من لغة الشارع والعامية، و35 مدخلًا للمرادفات، و32 زوجًا من الأضداد، و572 مفردة، و177 مصطلحًا، و23 اختصارًا حرفيًا، و37 اختصارًا كتابيًا، و57 فرقًا دقيقًا، و65 خطأً شائعًا. لكل مدخل المعنى المقصود لا الحرفي، والوظيفة التواصلية، والمواقف، ودرجة الرسمية والنبرة، والقيود النحوية، والمتغيرات وما لا يجوز تغييره، مع أمثلة وحوار قصير وترجمة عربية فصيحة.

إلى جانب المداخل، تضم الموسوعة **148 موقفًا كاملًا** و**1,665 سطر حوار** في الحياة اليومية والعمل والتسوق والخدمات والمواعدة والسفر والجامعة والنقاشات، مع **4,600 مثال** و**6,917 سطر حوار داخل المداخل**، وتغطي **33 مجالًا**، وفيها **12 موقفًا A1**. ولكل مدخل ظاهر جسر إلى تبويب آخر (اسم أو صفة أو فعل أو حرف أو ظرف أو ربط) مع فرق يشرح العلاقة، وكل مداخل A1 الـ**361** تحمل مثالًا ثانيًا بنبرة أو موقف مختلف. وتشمل الطبقات الجديدة لغة الشارع والشتائم المصنّفة تحذيريًا، وكلمات لا تُترجم ترجمة مباشرة، وأدوات نبرة صغيرة، وأصدقاء مزيفين، ومرادفات وأضدادًا، واختصارات حرفية ألمانية وإنترنتية، وعبارات رسمية للمراسلات، وتعبيرات فكاهية لا تُترجم حرفيًا. البحث العربي والألماني محلي وموحّد في الأقسام كلها: المدخل المطابق تمامًا، ثم ما يبدأ بالاستعلام، ثم ما يحتويه العنوان أو الصيغة الصرفية، ثم المعنى العربي، ثم الأمثلة. ويقبل التهجئة الألمانية والبديلة معًا (`über`/`ueber`، `Käse`/`Kaese`، `Straße`/`Strasse`)، والشرطة والمسافة (`E-Mail`/`email`)، وأداة التعريف والجار العربية (`الموعد`/`موعد`/`بالموعد`)، وصيغ الهمزة (`مسؤول`/`مسئول`)، والتصريف (`ging`/`gegangen`/`geht` تصل إلى `gehen`). والاستعلام متعدد الكلمات يتطلب كل كلماته بأي ترتيب، ويحتفظ بفلتر النوع أثناء الكتابة بدل إعادته إلى «الكل». وكل حوار داخل المدخل يستعمل مدخله فعلًا، لا حوارًا عامًا يصلح لأي مدخل. وتفصل شاشة «دليل الأنواع» بين الاصطلاحي والتلازم والثابت وصيغة التواصل بدل تصنيف كل تركيب شائع على أنه اصطلاحي. وتذكر الفروق الإقليمية عند ثبوتها، كـMoin في الشمال وServus في الجنوب، دون تقديم العامي على أنه معياري.

### العالم
تبويب على القرص يحمل **20 قسمًا مفتوحًا** لكل منها لونها وشخصيتها: الفصول الثلاثة الأصلية **البلدان** و**النباتات** و**الحيوانات**، ثم **17 قسمًا استكشافيًا** (الجغرافيا والتضاريس، الطقس والظواهر الطبيعية، المعادن والصخور والأحجار الكريمة، الفطريات والكائنات الدقيقة، الفضاء وعلم الفلك، جسم الإنسان والحواس، الأطعمة والمأكولات، المنزل والأثاث والأدوات، الملابس والأقمشة والإكسسوارات، المهن والحرف والأدوات المهنية، وسائل النقل والمركبات، الموسيقى والفنون، العلوم والتكنولوجيا، الرياضة والحركة، العمارة والمباني والأماكن، المشاعر والصفات الإنسانية، الزمن والتقويم والقياسات). رفّ الأقسام شريط أفقي قابل للتمرير ببطاقات تحمل رقم القسم وأيقونته وعدّاداته، والبطاقة النشطة ترتدي غلاف قسمها. الضغط على أي بطاقة يبدّل القسم، ولكل قسم بحثه ومفتاحه وموضعه في التمرير، وتحفظ الأقسام الاستكشافية أيضًا الفئة المختارة ونطاق البحث. الفصل الأول أطلس بروح جواز السفر: غلاف أخضر وحبري ببوصلة نحاسية وإطار محفور، وست لوحات للقارات، وعدّادات مشتقة من البيانات (196 دولة، 6 قارات، 32 اسمًا بأداة تعريف). يضم الأطلس **196 دولة**: الدول الأعضاء في الأمم المتحدة (193) والفاتيكان وفلسطين وكوسوفو، مرتّبة هجائيًا بالألمانية داخل كل قارة. لكل دولة اسمها الألماني بخط العرض، وأداة تعريفها ملوّنة بعرف تعلّم الألمانية (der أزرق، die أحمر، das أخضر) مع علامة «جمع» لأسماء الجمع مثل die Niederlande وdie USA، وصيغتها بعد الأداة حيث تتغيّر (die Vereinigten Staaten)، واسمها العربي، ونطقها مكتوبًا بحروف عربية مضبوطة بالحركات.

والفصل الثاني **معشبة** بشخصيتها الخاصة: غلاف ورقي مضغوط بلون الميرمية وغصن نباتي، وست أوراق («ورقة ٠١» … «ورقة ٠٦») للفئات: الزهور والورود (30)، الأشجار (24)، الشجيرات والمتسلقات (16)، الأعشاب والتوابل (24)، نباتات الغرف (16)، نباتات الغابة والماء (14). تضم المعشبة **124 نبتة** مرتّبة هجائيًا بالألمانية داخل كل فئة. لكل نبتة اسمها الألماني بأداة تعريفها الملوّنة، واسمها العربي، ونطقها، وسطر وصفي يجمع الفصيلة النباتية (الانتماء) والنوع (شكل النمو أو الاستعمال) وصيغة الجمع حيث تُستعمل، وملاحظة قصيرة حيث يلزم (نباتات سامة، أسماء بديلة). ويفتح «مفتاح النطق» المشترك بين الفصول الثلاثة شرحًا لستة عشر رمزًا (منها بْف لـ pf وشْت لـ st في أول الاسم)، وأمثلته من أسماء البلدان والنباتات والحيوانات نفسها، مع ملاحظات الأداة والجمع والمجموعة والمذكر/المؤنث وحركة المدّ والهمزة. البحث يعمل بالعربية والألمانية وبالنطق من دون تشكيل، ويصل إلى الأسماء العربية الشائعة للبلدان (بريطانيا، أمريكا، بورما)، وتصفية القارات أو فئات النبات تعرض اللوحة أو الورقة وحدها، وزر السماعة في كل سطر ينطق الاسم بالألمانية إن توفر صوت ألماني في الجهاز.

والفصل الثالث **كتاب الحيوان** بشخصيته الخاصة: غلاف جلدي بلون السينا وإطار ذهبي محفور وغزال مخطوط، وست لوحات («لوحة ٠١» … «لوحة ٠٦») للفئات: حيوانات البيت والمزرعة (22)، الثدييات البرية (24)، الطيور (24)، الزواحف والبرمائيات (14)، الأسماك والكائنات المائية (14)، الحشرات واللافقاريات (22). يضم الكتاب **120 حيوانًا** مرتّبة هجائيًا بالألمانية داخل كل لوحة، و**86 مجموعة حيوانية**. لكل حيوان اسمه الألماني بأداة تعريفه الملوّنة، واسمه العربي، ونطقه، وسطر وصفي يجمع المجموعة الحيوانية والنوع (ثديي أليف، طائر جارح، زاحف سام…) وصيغة الجمع حيث تختلف عن المفرد، وملاحظة قصيرة حيث يلزم تشرح المذكر والمؤنث والصغير والأسماء البديلة وحقائق مفيدة (der Hund / die Hündin، der Kater / die Katze). البحث يعمل بالعربية والألمانية وبالنطق من دون تشكيل، وتصفية الفئات تعرض اللوحة وحدها، ومفتاح النطق يشرح ستة عشر رمزًا بأمثلة من الفصول الثلاثة. القسم وحدة تحميل مستقلة، وبياناته تمر عبر `validate-world` و`validate-plants` و`validate-animals`.

وتضيف **الأقسام الاستكشافية السبعة عشر** موسوعة من **520 مفردة** موزّعة على **68 فئة** و**136 نوعًا**، بالتصميم نفسه الذي للفصول الثلاثة: لكل قسم غلاف داكن بلونه الخاص ونمطه الزخرفي وأيقونته المميزة (17 شكلًا)، وشرائح فئات في الأعلى («الكل» وفئات القسم الأربع) تعرض الفئة وحدها عند اختيارها، ثم تُفتح الفئات كلها في صفحة واحدة بلا نقرات: رأس لكل فئة («فئة ٠١» … «فئة ٠٤») بعدّاد المفردات والأنواع واسم الفئة الألماني وسطر تعريفها، وتحته أنواع الفئة بعناوينها الألمانية ومقدماتها. كل مفردة تظهر في سطرها مباشرة: الاسم الألماني بأداة التعريف الملوّنة (der أزرق، die أحمر، das أخضر)، ومعناها العربي الدقيق، ونطقها بحروف عربية مضبوطة، ونوعها، وجمعها حين يختلف عن المفرد، والمصطلح العلمي في شارة منفصلة حيث يلزم (مثل `Agaricus bisporus`، `Escherichia coli`، `Natriumchlorid (NaCl)`، `SiO₂`، `Larynx`، `Ösophagus`)، والملاحظة حيث توجد؛ فلا تفاصيل مخفية وراء نقر. للقسم الاستكشافي بحث فوري داخل القسم أو في كل الأقسام العشرين معًا (بدّل بين «هذا القسم» و«كل الأقسام»)، يصل بالألمانية والعربية وبالنطق من دون تشكيل وبالمصطلح العلمي، وزر السماعة في كل مفردة ينطق الاسم بالألمانية إن توفر صوت ألماني في جهازك. بنية البيانات تبقى قسم ← فئة ← نوع ← مفردة، وبيانات كل قسم في ملف مستقل تحت `src/data/topics/` وتُجمع في سجل `src/data/worldTopics.ts`، وإضافة قسم جديد تحتاج ملف بيانات وسطرًا في السجل والترتيب والسمة وأيقونة فقط. الأقسام الجديدة يحرص عليها `validate-topics` (الهرمية، الفرادة، الأداة والجمع، النطق، المصطلح العلمي، البحث داخل القسم وفي الأقسام العشرين).

### تجربة الاستخدام
أحد عشر قسمًا على **Arc Dial**، قرص سفلي بقوس ورقي ضحل: الأفعال، الصفات، الأسماء، الأدوات، الضمائر، الحروف، الربط، الظروف، الموسوعة، العالم، والمحفوظات. يحمل القوس أيقونات على حلقة 766px، وتتحول أيقونة القسم النشط إلى الذهبي الداكن وتكبر قليلاً مع توهج خفيف، ويظهر اسمه داخل القوس أسفلها بدل شارة عائمة. السحب يتتبع الإصبع 1:1، ثم يتحرك القرص بقصور واحتكاك ويستقر على أقرب قسم بنابض مخمّد، مع مقاومة مطاطية عند الطرفين. يعمل الاتجاهان RTL وLTR من المصدر نفسه، ويدعم القرص الأسهم وHome وEnd وEnter، ويعلن القسم النشط لقارئ الشاشة، مع اهتزاز خفيف اختياري يمكن تعطيله بمفتاح H أو ضغط مطوّل على الأيقونة النشطة. عند `prefers-reduced-motion` تُستبدل الحركة بتلاشٍ قصير وانتقال مباشر، وتبقى الوظائف كاملة. المسار غير المعروف يعيد التطبيق إلى الرئيسية، وإذا غاب قسم عن عناصر القرص يبقى على أول قسم صالح بدل إخفاء المؤشر النشط. روابط مباشرة لكل مدخل، وبحث فوري، وتثبيت التطبيق. ولكل صفحة تفصيل زر حفظ موحد، فتجتمع الأفعال والأسماء والصفات والأدوات والضمائر والحروف والظروف والربط ومداخل الموسوعة والمواقف في صفحة محفوظات واحدة، مع ترحيل محفوظات الأفعال القديمة تلقائيًا. لكل قسم دليل مستقل يحمل الشرح الكبير والحواشي، بينما يبقى الفهرس للبحث والبطاقات فقط.

وتحمل تبويبات المعجم العشرة، ومنها تبويب العالم، ترويسة واحدة: ختم „Der Glutlaut“ المختصر (أرجواني داكن بحرف K كريمي ورقم 3 لهبي وقمة زعفرانية) مع النقطة الحمراء، وتحته سطر لاتيني ناعم وصغير بوزن خفيف `Klang · Kontext · Kultur` بماسات زعفرانية فوق حقل البحث — لا كتابة `K3` مطبوعة في أي تبويب. ويلي السطر خط متلاشٍ نحو وصف القسم، وزر تثبيت بشكل ختم بريدي، وحقل بحث بارز كبطاقة مطبوعة بعدسة نحاسية وعبارة إرشادية بخط العرض، وشرائح تصفية أوضح يكون الفلتر النشط فيها ختمًا حبريًا تحيط به حلقة نحاسية؛ ويبقى لكل قسم وصفه وعبارة بحثه وشرائحه. وفي المحفوظات يقف الختم وحده مع النقطة الحمراء فوق عنوان «محفوظاتي» دون حقل بحث أو شرائح، وعند فراغ المحفوظات يظهر الختم الباهت بدل أي K3 مطبوع.

### التثبيت والتوافق
- **Chrome على أندرويد:** زر التثبيت يستدعي نافذة Chrome الأصلية عند توفرها، ويبقى الحدث محفوظًا عند التنقل بين التبويبات؛ وإذا لم يتوفر العرض التلقائي يظهر دليل التثبيت بخطوات قائمة المتصفح.
- **مانيفست PWA:** هوية ثابتة (`id`)، واتجاه حر (`orientation: any`) يناسب الأجهزة القابلة للطي، واختصارات للربط والظروف والمحفوظات، ولقطات لبطاقة التثبيت الغنية، وأيقونات 192/512 وأيقونة maskable.
- **الشاشات الكبيرة والطي:** على الأجهزة اللمسية بعرض 720px أو أكثر، بما فيها Honor Magic V6 unfolded والأجهزة اللوحية، يمتد التطبيق بعرض الشاشة حتى 820px بدل إطار الهاتف الضيق؛ ويبقى إطار الهاتف للمتصفح المكتبي.
- **الحواف ولوحة المفاتيح:** `viewport-fit=cover` مع `safe-area-inset-*`، و`interactive-widget=resizes-content` كي لا يغطي كيبورد أندرويد شريط التنقل، وارتفاعات `dvh` مع احتياط `vh` للمتصفحات الأقدم.
- **اللمس:** أهداف لمس أكبر لأزرار التثبيت والرجوع والبحث والمرشحات، مع إبقاء كثافة الواجهة.

## لماذا K3؟

لأن المرجع اللغوي لا يحتاج إلى قواعد جامدة بقدر ما يحتاج إلى سياق. كل مدخل يشرح الوظيفة والموقع والنطاق والتراكيب، ويضع أمثلة قابلة للاستخدام، بدل أن يترك المتعلم يحفظ قائمة.

صُمّمت الواجهة للهاتف أولًا: خط عربي مريح، تباين هادئ، ومساحات لمس واضحة. والبيانات نفسها تمرّ عبر مدققات قبل كل بناء، حتى لا يدخل خطأ لغوي أو بنيوي إلى K3.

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
npm run assets      # توليد هندسة العلامة وشعار الواجهة وأيقونات PWA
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
npm run glyphs      # يبني هندسة العلامة: mark.compact.generated.ts للواجهة وmark.full.generated.ts للمشهد وأصول public/brand
npm run icons       # يبني أيقونات 192/512/maskable/apple/favicon/svg من العلامة نفسها وخط Thmanyah Sans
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
npx tsx scripts/validate-plants.ts         # معشبة النباتات: 124 نبتة، الفئات، الفصائل، الجمع، النطق، مفتاح النطق، البحث
npx tsx scripts/validate-animals.ts         # كتاب الحيوان: 120 حيوانًا، اللوحات، المجموعات، الجمع، النطق، مفتاح النطق، البحث
npx tsx scripts/validate-topics.ts          # الأقسام الاستكشافية السبعة عشر: 520 مفردة، الهرمية، الجمع، المصطلح العلمي، البحث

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
  data/        بيانات الأفعال والصفات والأسماء والضمائر والحروف والظروف وأدوات الربط، وطبقات الموسوعة، وأطلس البلدان ومعشبة النباتات وكتاب الحيوان
  routes/      واجهات المسارات المحمّلة عند الطلب: لكل قسم ولكل تفصيل وحدة مستقلة
  screens/     شاشات الفهرس والتفصيل
  components/  التنقل، الأيقونات، BrandMark وBrandLockup (الختم + Klang · Kontext · Kultur)، ومكوّن المقدمة
  features/brand/    هندسة العلامة المولّدة (mark.compact.generated.ts للترويسة، mark.full.generated.ts للمشهد)
  features/startup/  المشهد التوقيعي: StartupTimeline، SignatureArt (SVG بخامات وأقنعة وأقلام)، SignatureScene (GSAP + مؤثرات Canvas)
  lib/         التصريف، البحث، التوجيه، التخزين، النطق
  styles/      نظام التصميم العربي RTL وأنماط المقدمة
scripts/       مدققات البيانات ومولّدات العلامة والأيقونات
public/        الأيقونات، أصول العلامة (public/brand)، والخطوط
docs/          صور README ووثائق المقدمة
```

## البيانات والأعداد

| المجموعة | المدخلات | التفاصيل |
|---|---:|---|
| الأفعال | 240 | 20,862 صيغة · 14 زمنًا/صيغة · 6 ضمائر · 240 مثالًا ثانيًا · 45 ملاحظة حياة |
| الصفات | 116 | 2,534 مثالًا · 225 اسمًا مستخدمًا · 3 جداول تصريف كاملة لكل صفة |
| الأسماء | 140 | 560 مثالًا · 318 معنى · 420 تلازمًا · 420 اشتقاقًا · 4 ميادين · 4 مستويات |
| الأدوات والمحددات | 8 عائلات | 25 جدولًا · 71 مثالًا · 38 فرقًا · 40 خطأً شائعًا |
| الضمائر | 9 عائلات | 23 جدولًا · 73 مثالًا مباشرًا · 32 مثال فرق · 43 خطأً شائعًا |
| حروف الجر | 42 | 103 معانٍ · 167 مثالًا · 123 حكمًا إعرابيًا · 12 اندماجًا |
| الظروف | 60 | 130 معنى · 134 مثالًا · 244 تركيبًا · 5 سلاسل مقارنة · 4 ضمائر ظرفية |
| أدوات الربط | 54 | 108 مثالًا · 110 فرقًا · 4 عائلات · 7 تراكيب مزدوجة |
| الموسوعة | 2,641 مدخلًا | 4,600 مثالًا · 6,917 سطر حوار · 148 موقفًا · 1,665 سطر حوار · 33 مجالًا · 13 طبقة |
| العالم | 196 دولة · 124 نبتة · 120 حيوانًا · 17 قسمًا استكشافيًا (68 فئة · 136 نوعًا · 520 مفردة) | 6 قارات · 32 اسمًا بأداة تعريف · 16 ملاحظة · 6 فئات نباتية · 59 فصيلة نباتية · 6 فئات حيوانية · 86 مجموعة حيوانية · 28 ملاحظة · 21 مصطلحًا علميًا · 16 رمزًا في مفتاح النطق · 20 قسمًا (كلها مفتوحة) |
| المحفوظات | 10 أنواع | ترحيل v1 ← v2 · مخزن مشترك · مزامنة بين التبويبات · مجموعات في صفحة واحدة |

## الجودة والأمن

- **بوابة واحدة:** لا يمرّ `npm run check` إلا إذا نجح lint والمدققات والاختبارات المرجعية والبناء، ثم تُشغَّل مجموعة المتصفح كاملة في CI.
- **بحث لا يخترع نتائج:** استعلام لا يحمل حرفًا بعد التطبيع (تشكيل وحده أو تطويل) يُعامل كبحث فارغ، ولا يفتح الفهرس كله.
- **رجوع لا يخرج بك:** التنقل يحمل عمقه داخل التطبيق، فالرابط المباشر يعود إلى قسمه بدل مغادرة الموقع، ويعيد التركيز إلى البطاقة التي فتحت التفصيل في الأقسام الأحد عشر كلها، لا في الأفعال والأسماء فقط.
- **قارئ الشاشة:** كل انتقال يضع التركيز على عنوان الشاشة الجديدة، وعدّاد النتائج وحده هو المنطقة الحيّة بدل إعلان اللوحة كلها.
- **رؤوس الإنتاج:** CSP وnosniff وReferrer-Policy وPermissions-Policy وHSTS، مع `immutable` لأصول Vite المجزّأة وأسبوع للخطوط والأيقونات، وإعادة تحقق للقشرة وservice worker.
- **حزم عند الحاجة:** كل قسم وكل شاشة تفصيل وحدة كود مستقلة في `routes/`، فلا تنزّل زيارة الرئيسية موسوعة من 2,641 مدخلًا. القشرة وحدها نحو 259 كيلوبايت (82 كيلوبايت مضغوطة) بدل حزمة واحدة كانت 5.3 ميجابايت، ومشهد المقدمة (SVG + Canvas + GSAP) يُحمَّل بـ`import()` فقط عندما يُقرر عرضه.
- **توثيق محروس:** `scripts/validate-docs.ts` يفشل إذا تباعدت أعداد الوصف في `index.html` ومانيفست PWA أو أعداد README عن البيانات الفعلية.
- **محفوظات متزامنة:** تغيير المحفوظات في تبويب يظهر فورًا في التبويبات الأخرى، ومسح القائمة كاملة لا يعيد المحفوظات القديمة من مخزن v1. والاهتزاز المطفأ من القرص يبقى مطفأً في كل الشاشات.
- **حدود واضحة:** ErrorBoundary يعرض ورقة وخطأ وطريقًا للعودة بدل صفحة بيضاء، وقائمة المصادر `#/sources` تسمّي المراجع والمنهج وما لا يدّعيه المرجع.

## التدقيق وخطة التطوير

راجع [docs/audit-elite-plan.md](docs/audit-elite-plan.md) للتدقيق الهندسي الكامل، وما أُصلح في هذه الجولة، وخطة المراحل القادمة بمعايير قبول واضحة.

في جولة التدقيق اللغوي (ديسمبر 2026) فُحصت تبويبات المرجع كلها — 240 فعلًا، و116 صفة، و140 اسمًا، وعائلات الأدوات والضمائر، و42 حرف جر، و60 ظرفًا، و54 أداة ربط، و2,641 مدخلًا في الموسوعة، و148 موقفًا، و440 اسمًا في العالم و520 مفردة استكشافية — من جهة صحة الألمانية ودقة الترجمة العربية. صُحّحت الأخطاء المؤكدة في البيانات والواجهات (التصريف والجمع والأدوات والحالات والترجمات المقلوبة وملاحظات النحو وصيغ العدّ العربية) مع إبقاء النبرة الطبيعية، من غير تحويل النصوص إلى أسلوب تدريسي.

## المزامنة

يتبع المستودع قاعدة مزامنة موثّقة في [AGENTS.md](AGENTS.md): بعد كل تغيير ناجح تُشغَّل `npm run check`، ثم يُنشأ commit ويُدفع ويُدمج في `main`، مع تحديث الموقع إذا تغيّر المحتوى المنشور.

## الموقع

**<https://k3.freebuff.site>**

نسخة منشورة تعمل دون إنترنت بعد أول زيارة، ولا تحتاج حسابًا. الواجهة مصممة للهاتف، وتعمل على سطح المكتب داخل إطار أنيق.

## In English

K3 is a personal, Arabic-first German reference. It covers 240 verbs with full conjugation tables and two examples each, 116 adjectives with three full declension tables, 140 nouns, eight determiner families with 25 declension tables, nine pronoun families with 23 declension tables, 42 prepositions, 60 adverbs, 54 conjunctions, and a 2,641-entry living encyclopedia. The encyclopedia separates idioms, collocations, fixed phrases and communication patterns instead of treating every common phrase as an idiom; it adds street and youth language, synonyms, antonyms, initialisms, contrasts, common errors, a practical lexicon, 148 full scenarios, cross-tab bridges, ten saveable content types, and Arabic translations that preserve meaning and tone. Every entry is paired with Arabic translations and contextual examples; dedicated guides explain relative-pronoun agreement, the uses of es and man, formal Sie, verb position and punctuation, and the boundary between conjunctions and conjunctional adverbs. A full Artikel & Determinative section owns the determiner tables and links each family to its standalone pronoun paradigm, explaining strong, weak and mixed adjective endings and the zero article without duplicating the pronoun side. The UI is RTL, installable, and works offline after the first visit. Content is validated by scripts before every build.

The eleventh tab, World, is a shelf of three open chapters: a passport-style atlas of all 196 countries (193 UN member states, Palestine, Vatican City and Kosovo) grouped into six continents; a herbarium of 124 plants in six sheets; and a bestiary of 120 animals in six plates (pets and farm animals, wild mammals, birds, reptiles and amphibians, fish and water creatures, insects and invertebrates). Each row gives the German name in a display serif with its colour-coded article (der, die, das), the plural where it differs from the singular, an animal group or botanical family, a kind, the Arabic name, and a fully vocalised Arabic respelling of the German pronunciation. A shared pronunciation key explains every borrowed sound in examples from all three chapters, search works in Arabic, German or undiacritised respelling and accepts common Arabic aliases such as بريطانيا, أمريكا and بورما for countries, continent, plant and animal chips narrow the open chapter to one plate, and an optional speaker button reads the German name.

The home page opens with a hand-built 3.26-second signature scene, **„Der Glutlaut“** (the ember-sound): a custom fat-face letterpress K and flame-hook 3 interlock over an engraved oxblood sun, while the horned ink marten — the Glutläufer, with saffron markings and three flame tails — passes behind the K stem and in front of the 3. Every part is built from gradient materials, feathered luminance masks, calligraphic nib strokes and a slow dolly-back camera on one GSAP timeline, with a Canvas 2D layer for bloom, embers, dust and handoff light: an ember seed, the sun scaling in with graded oxblood and rim light, a nib writing the 3 before its ink blooms, three nibs and feathered ink fills for the K, the head peeking from behind the stem, a glowing runner ember drawing the beast along its spine, flame tails with closed-form flicker, a blink, then masked running-head lines, print rules and the tagline. The scene is gated on the real home screen and display fonts rather than a timer; if the page is not ready it rests in an elegant waiting hold with a thin ember thread and quiet ambient embers. The handoff parks the camera, turns the sun into the compact emblem and opens the paper curtain through a circular mask at the sun with an ember rim and spark burst while the emblem flies (FLIP) to its true masthead slot and home content enters underneath. It runs once per session (`f3i:intro:v2`), is skipped on deep links, can be skipped after 700 ms (even while the waiting hold is up), holds a static composed card under `prefers-reduced-motion` with a static wait note and skip escape hatch if loading is slow, and keeps the previous home untouched if it fails. See [docs/startup.md](docs/startup.md) for the timeline, asset system, debug inspector, and measurements.

The bottom navigation is an Arc Dial: eleven sections sit on a shallow, paper-toned 800px arc, and the active section is marked only by a slightly larger ink-gold icon with its name inside the arc beneath it. Pointer drags track 1:1 in RTL and LTR, release into exponential-friction inertia, and settle on the nearest section with a critically damped spring; the edges use rubber-band resistance. Keyboard navigation, a visible focus ring, a tablist with `aria-selected`, and a polite live region keep the control usable without gestures. Reduced motion replaces inertia and springs with a short fade and a direct snap. The motion model is isolated in `src/lib/arcDialPhysics.ts` and covered by unit fixtures plus a Playwright suite.

---

<div align="center">
<sub>صُنع بعناية للعربية والألمانية · K3 · 2026</sub>
</div>
