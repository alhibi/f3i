import { CONJUNCTIONS } from '../data/conjunctions'
import {
  exampleCount,
  kindCountLabel,
} from '../lib/conjunctions'
import { num } from '../lib/text'
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons'

const TOTAL_EXAMPLES = CONJUNCTIONS.reduce(
  (total, conjunction) => total + exampleCount(conjunction),
  0,
)
const TOTAL_CONTRASTS = CONJUNCTIONS.reduce(
  (total, conjunction) => total + conjunction.contrasts.length,
  0,
)
const TOTAL_DOUBLES = CONJUNCTIONS.filter(
  (conjunction) => conjunction.kind === 'double',
).length

type Props = {
  onBack: () => void
  onOpen: (id: string) => void
}

export function KonjunktionGuide({ onBack, onOpen }: Props) {
  return (
    <main className="screen screen--detail screen--guide">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={onBack}
            aria-label="رجوع إلى أدوات الربط"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">دليل الربط</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow">دليل القسم</span>
          <h1 className="guide-title">الربط: من يملك الفعل؟</h1>
          <p className="guide-lede">
            أداة الربط لا تترجم معنى فقط؛ إنها توزّع السلطة النحوية بين
            الجملتين. هنا العائلات الأربع، وعلامات الترقيم، والفروق التي تُسقط
            المتعلمين: weil/denn، obwohl/trotzdem، als/wenn/wann،
            damit/um … zu، ثم الفرق بين Konjunktion وKonjunktionaladverb.
          </p>
        </section>

        <div className="guide-body">
          <section
            className="konj-ladder-card"
            aria-labelledby="konj-ladder-title"
          >
            <span className="konj-eyebrow" lang="de">
              Satzbau
            </span>
            <h2 className="konj-guide-title" id="konj-ladder-title">
              العائلة تحدد موضع الفعل
            </h2>
            <p className="konj-guide-lede">
              قبل أن تسأل عن الترجمة، اسأل: أين يذهب الفعل المصرّف؟ الجواب
              يكشف العائلة.
            </p>

            <div className="konj-ladder">
              <div className="konj-ladder-row konj-ladder-row--coordinating">
                <span className="konj-ladder-tag">عاطفة</span>
                <div className="konj-ladder-body">
                  <p className="konj-ladder-de" dir="ltr" lang="de">
                    Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.
                  </p>
                  <p className="konj-ladder-ar">
                    أبقى في البيت، لأنني مريض.
                  </p>
                  <p className="konj-ladder-hint">
                    denn في Position 0، والفعل ثانٍ. لا تبعية.
                  </p>
                </div>
              </div>

              <div className="konj-ladder-row konj-ladder-row--subordinating">
                <span className="konj-ladder-tag">تابعة</span>
                <div className="konj-ladder-body">
                  <p className="konj-ladder-de" dir="ltr" lang="de">
                    Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.
                  </p>
                  <p className="konj-ladder-ar">
                    أبقى في البيت لأنني مريض.
                  </p>
                  <p className="konj-ladder-hint">
                    weil تفتح جملة تابعة، والفعل في نهايتها.
                  </p>
                </div>
              </div>

              <div className="konj-ladder-row konj-ladder-row--double">
                <span className="konj-ladder-tag">مزدوجة</span>
                <div className="konj-ladder-body">
                  <p className="konj-ladder-de" dir="ltr" lang="de">
                    <b>Entweder</b> du <b>kommst</b> mit, <b>oder</b> du{' '}
                    <b>bleibst</b> hier.
                  </p>
                  <p className="konj-ladder-ar">
                    إما أن تأتي معنا أو تبقى هنا.
                  </p>
                  <p className="konj-ladder-hint">
                    نصفان. في هذا الزوج يبقى الفعل ثانيًا بعد كل نصف.
                  </p>
                </div>
              </div>

              <div className="konj-ladder-row konj-ladder-row--adverbial">
                <span className="konj-ladder-tag">ظرف ربط</span>
                <div className="konj-ladder-body">
                  <p className="konj-ladder-de" dir="ltr" lang="de">
                    Ich bin krank, <b>deshalb</b> <b>bleibe</b> ich zu Hause.
                  </p>
                  <p className="konj-ladder-ar">
                    أنا مريض، لذلك أبقى في البيت.
                  </p>
                  <p className="konj-ladder-hint">
                    deshalb في Vorfeld، فالفعل ثانٍ والفاعل بعده.
                  </p>
                </div>
              </div>
            </div>

            <p className="konj-ladder-note">
              القاعدة الحاكمة: الأداة التابعة تسحب الفعل إلى النهاية. الظرف
              لا يسحب الفعل، بل يشغل Vorfeld فيقلب الفاعل والفعل. العاطفة
              لا تفعل شيئًا بترتيب الفعل.
            </p>
          </section>

          <section
            className="konj-guide-card"
            aria-labelledby="konj-punct-title"
          >
            <span className="konj-eyebrow" lang="de">
              Kommasetzung
            </span>
            <h2 id="konj-punct-title">الفاصلة تحدد الحدود</h2>
            <p className="konj-guide-lede">
              الترقيم ليس تفصيلًا تجميليًا؛ إنه يعلن أين تنتهي الجملة وأين
              تبدأ التبعية.
            </p>

            <ul className="konj-punct-list">
              <li>
                <span>الجملة التابعة</span>
                <p>
                  فاصلة قبلها دائمًا، وفاصلة بعدها إذا تقدمت على الرئيسية.
                </p>
                <code dir="ltr" lang="de">
                  Ich bleibe zu Hause, weil ich krank bin.
                </code>
              </li>
              <li>
                <span>العاطفة</span>
                <p>
                  فاصلة قبل aber وdenn وsondern وdoch بين الجملتين. وقبل und
                  وoder بين جملتين رئيسيتين الفاصلة جائزة، لا لازمة.
                </p>
                <code dir="ltr" lang="de">
                  Ich komme, aber ich habe keine Zeit.
                </code>
              </li>
              <li>
                <span>المزدوجة</span>
                <p>
                  تعتمد الفاصلة على الزوج: مع entweder … oder بين جملتين
                  رئيسيتين هي جائزة، ومع je … desto لازمة بين الشقين.
                </p>
                <code dir="ltr" lang="de">
                  Entweder du kommst, oder du bleibst hier.
                </code>
              </li>
              <li>
                <span>المصدر مع zu</span>
                <p>
                  um … zu وohne … zu وanstatt … zu تلزمها الفاصلة دائمًا.
                  أما المصدر البسيط مع zu فيمكن أن يبقى بلا فاصلة إذا كان
                  قصيرًا وملتصقًا بالفعل.
                </p>
                <code dir="ltr" lang="de">
                  Ich lerne Deutsch, um in Berlin zu arbeiten.
                </code>
              </li>
              <li>
                <span>الكلمات والمجموعات</span>
                <p>
                  لا فاصلة بين كلمتين أو مجموعتين: weder Zeit noch Geld،
                  sowohl Deutsch als auch Arabisch.
                </p>
                <code dir="ltr" lang="de">
                  Ich habe weder Zeit noch Geld.
                </code>
              </li>
            </ul>
          </section>

          <section className="konj-duels" aria-labelledby="konj-duels-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Feine Unterschiede
              </span>
              <h2 className="section-title" id="konj-duels-title">
                أزواج تتشابه في الترجمة وتختلف في النحو
              </h2>
              <p className="section-sub">
                المعنى العربي واحد تقريبًا، لكن كل أداة تفرض جملة مختلفة. اضغط
                على أي صف لتفتح الأداة كاملة.
              </p>
            </div>

            <article className="konj-duel">
              <div className="konj-duel-head">
                <h3>
                  <bdi dir="ltr" lang="de">
                    weil
                  </bdi>{' '}
                  <span>أم</span>{' '}
                  <bdi dir="ltr" lang="de">
                    denn
                  </bdi>
                </h3>
                <p>السبب واحد، لكن جملة weil تابعة وجملة denn مستقلة.</p>
              </div>
              <div className="konj-duel-rows">
                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('weil')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    weil
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.
                    </span>
                    <span className="konj-duel-ar">
                      أبقى في البيت لأنني مريض.
                    </span>
                    <span className="konj-duel-order">
                      الفعل في النهاية · تابعة
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>

                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('denn')}
                >
                  <span className="konj-duel-tag konj-duel-tag--coordinating">
                    denn
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.
                    </span>
                    <span className="konj-duel-ar">
                      أبقى في البيت، لأنني مريض.
                    </span>
                    <span className="konj-duel-order">
                      الفعل ثانٍ · عاطفة
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>
              </div>
              <p className="konj-duel-diff">
                weil تصلح للإجابة المباشرة عن «لماذا؟» وتُخضع الفعل. denn
                تفسّر وتُبقي الجملة مستقلة، لذلك لا يمكن أن تضع بعدها الفعل
                في النهاية. {''}
                <bdi dir="ltr" lang="de">
                  *..., denn ich krank bin
                </bdi>{' '}
                غير معياري.
              </p>
            </article>

            <article className="konj-duel">
              <div className="konj-duel-head">
                <h3>
                  <bdi dir="ltr" lang="de">
                    obwohl
                  </bdi>{' '}
                  <span>أم</span>{' '}
                  <bdi dir="ltr" lang="de">
                    trotzdem
                  </bdi>
                </h3>
                <p>التنازل واحد، لكن أحدهما يُخضع الفعل والآخر يقلبه.</p>
              </div>
              <div className="konj-duel-rows">
                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('obwohl')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    obwohl
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      <b>Obwohl</b> es regnet, <b>gehen</b> wir spazieren.
                    </span>
                    <span className="konj-duel-ar">
                      رغم أن المطر ينزل، نخرج في نزهة.
                    </span>
                    <span className="konj-duel-order">
                      التابعة أولًا، الفعل في نهايتها، ثم فعل الرئيسية ثانٍ
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>

                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('trotzdem')}
                >
                  <span className="konj-duel-tag konj-duel-tag--adverbial">
                    trotzdem
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Es regnet, <b>trotzdem</b> <b>gehen</b> wir spazieren.
                    </span>
                    <span className="konj-duel-ar">
                      تمطر، رغم ذلك نخرج في نزهة.
                    </span>
                    <span className="konj-duel-order">
                      trotzdem في Vorfeld، الفعل ثانٍ
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>
              </div>
              <p className="konj-duel-diff">
                obwohl تفتح جملة تابعة بفعل نهائي، وtrotzdem ظرف في الجملة
                الرئيسية. ويمكن الجمع بينهما مثل: «Obwohl es regnet, gehen
                wir trotzdem spazieren».
              </p>
            </article>

            <article className="konj-duel">
              <div className="konj-duel-head">
                <h3>
                  <bdi dir="ltr" lang="de">
                    als
                  </bdi>{' '}
                  <span>·</span>{' '}
                  <bdi dir="ltr" lang="de">
                    wenn
                  </bdi>{' '}
                  <span>·</span>{' '}
                  <bdi dir="ltr" lang="de">
                    wann
                  </bdi>
                </h3>
                <p>ثلاث كلمات لـ«متى/عندما»، وثلاث وظائف لا تتبادل.</p>
              </div>
              <div className="konj-duel-rows">
                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('als')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    als
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      <b>Als</b> ich ein Kind <b>war</b>, wohnten wir in
                      Hamburg.
                    </span>
                    <span className="konj-duel-ar">
                      عندما كنت طفلًا، كنا نسكن في هامبورغ.
                    </span>
                    <span className="konj-duel-order">
                      ماضٍ منفرد · الفعل في النهاية
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>

                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('wenn')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    wenn
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      <b>Wenn</b> ich Zeit <b>habe</b>, lese ich.
                    </span>
                    <span className="konj-duel-ar">
                      إذا كان لدي وقت، أقرأ.
                    </span>
                    <span className="konj-duel-order">
                      شرط أو تكرار · الفعل في النهاية
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>

                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('wann')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    wann
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Ich weiß nicht, <b>wann</b> der Zug <b>kommt</b>.
                    </span>
                    <span className="konj-duel-ar">
                      لا أعرف متى يصل القطار.
                    </span>
                    <span className="konj-duel-order">
                      سؤال غير مباشر عن الزمن
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>
              </div>
              <p className="konj-duel-diff">
                als للماضي المنفرد، wenn للشرط أو التكرار أو الحاضر
                والمستقبل، wann للسؤال عن الزمن. لا تقل «Wenn ich ein Kind
                war» ولا «Ich weiß nicht, wenn er kommt».
              </p>
            </article>

            <article className="konj-duel">
              <div className="konj-duel-head">
                <h3>
                  <bdi dir="ltr" lang="de">
                    damit
                  </bdi>{' '}
                  <span>أم</span>{' '}
                  <bdi dir="ltr" lang="de">
                    um … zu
                  </bdi>
                </h3>
                <p>الغرض واحد، لكن الفاعل هو الذي يحدد التركيب.</p>
              </div>
              <div className="konj-duel-rows">
                <button
                  type="button"
                  className="konj-duel-row"
                  onClick={() => onOpen('damit')}
                >
                  <span className="konj-duel-tag konj-duel-tag--subordinating">
                    damit
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Ich spreche langsam, <b>damit</b> du mich{' '}
                      <b>verstehst</b>.
                    </span>
                    <span className="konj-duel-ar">
                      أتحدث ببطء كي تفهمني.
                    </span>
                    <span className="konj-duel-order">
                      فاعلان مختلفان · الفعل في النهاية
                    </span>
                  </span>
                  <ChevronLeftIcon size={15} className="konj-duel-chevron" />
                </button>

                <div className="konj-duel-row is-static">
                  <span className="konj-duel-tag konj-duel-tag--infinitive">
                    um … zu
                  </span>
                  <span className="konj-duel-body">
                    <span className="konj-duel-de" dir="ltr" lang="de">
                      Ich spreche langsam, <b>um</b> verstanden <b>zu</b>{' '}
                      werden.
                    </span>
                    <span className="konj-duel-ar">
                      أتحدث ببطء كي يفهمني الآخرون.
                    </span>
                    <span className="konj-duel-order">
                      فاعل واحد · مصدر مع zu
                    </span>
                  </span>
                </div>
              </div>
              <p className="konj-duel-diff">
                مع الفاعل نفسه يُفضَّل um … zu ويجوز damit. مع فاعلين
                مختلفين يلزم damit. ولا تنسَ أن damit قد تكون ظرفًا ضميريًا
                بمعنى «به/معها»، لا أداة ربط: Ich schreibe damit.
              </p>
            </article>
          </section>

          <section
            className="konj-guide-card konj-vs-section"
            aria-labelledby="konj-vs-title"
          >
            <span className="konj-eyebrow" lang="de">
              Wortart
            </span>
            <h2 id="konj-vs-title">أداة ربط أم ظرف ربط؟</h2>
            <p className="konj-guide-lede">
              deshalb وdennoch وtrotzdem وallerdings ليست Konjunktionen. هي
              Konjunktionaladverbien: تحمل وظيفة الربط، لكنها تشغل موقعًا في
              الجملة وتغيّر ترتيبها.
            </p>

            <div className="konj-vs-list">
              <div className="konj-vs-pair">
                <div className="konj-vs-head">
                  <span className="konj-vs-tag is-konj">
                    Konjunktion · weil
                  </span>
                  <span className="konj-vs-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="konj-vs-tag is-adv">
                    Konjunktionaladverb · deshalb
                  </span>
                </div>
                <div className="konj-vs-row">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.
                  </span>
                  <span className="konj-vs-ar">
                    أبقى في البيت لأنني مريض.
                  </span>
                  <span className="konj-vs-hint">
                    السبب في جملة تابعة · الفعل في النهاية
                  </span>
                </div>
                <div className="konj-vs-row is-adv">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Ich bin krank, <b>deshalb</b> <b>bleibe</b> ich zu Hause.
                  </span>
                  <span className="konj-vs-ar">
                    أنا مريض، لذلك أبقى في البيت.
                  </span>
                  <span className="konj-vs-hint">
                    النتيجة في جملة مستقلة · الفعل ثانٍ
                  </span>
                </div>
              </div>

              <div className="konj-vs-pair">
                <div className="konj-vs-head">
                  <span className="konj-vs-tag is-konj">
                    Konjunktion · obwohl
                  </span>
                  <span className="konj-vs-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="konj-vs-tag is-adv">
                    Konjunktionaladverb · trotzdem
                  </span>
                </div>
                <div className="konj-vs-row">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    <b>Obwohl</b> es regnet, <b>gehen</b> wir spazieren.
                  </span>
                  <span className="konj-vs-ar">
                    رغم أن المطر ينزل، نخرج في نزهة.
                  </span>
                  <span className="konj-vs-hint">
                    المانع في جملة تابعة · الفعل في النهاية
                  </span>
                </div>
                <div className="konj-vs-row is-adv">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Es regnet, <b>trotzdem</b> <b>gehen</b> wir spazieren.
                  </span>
                  <span className="konj-vs-ar">
                    تمطر، رغم ذلك نخرج في نزهة.
                  </span>
                  <span className="konj-vs-hint">
                    التنازل في جملة مستقلة · الفعل ثانٍ
                  </span>
                </div>
              </div>

              <div className="konj-vs-pair">
                <div className="konj-vs-head">
                  <span className="konj-vs-tag is-konj">
                    Konjunktion · aber
                  </span>
                  <span className="konj-vs-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="konj-vs-tag is-adv">
                    Konjunktionaladverb · allerdings
                  </span>
                </div>
                <div className="konj-vs-row">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Das Hotel ist schön, <b>aber</b> es ist teuer.
                  </span>
                  <span className="konj-vs-ar">
                    الفندق جميل، لكنه غالٍ.
                  </span>
                  <span className="konj-vs-hint">
                    aber عند الحد · الفعل ثانٍ
                  </span>
                </div>
                <div className="konj-vs-row is-adv">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Das Hotel ist schön, <b>allerdings</b> <b>ist</b> es
                    teuer.
                  </span>
                  <span className="konj-vs-ar">
                    الفندق جميل، غير أنه غالٍ.
                  </span>
                  <span className="konj-vs-hint">
                    allerdings في Vorfeld · الفعل ثانٍ
                  </span>
                </div>
              </div>

              <div className="konj-vs-pair">
                <div className="konj-vs-head">
                  <span className="konj-vs-tag is-konj">
                    Konjunktion · und
                  </span>
                  <span className="konj-vs-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="konj-vs-tag is-adv">
                    Konjunktionaladverb · außerdem
                  </span>
                </div>
                <div className="konj-vs-row">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Er ist klug <b>und</b> fleißig.
                  </span>
                  <span className="konj-vs-ar">
                    هو ذكي ومجتهد.
                  </span>
                  <span className="konj-vs-hint">
                    und تضم داخل الجملة · لا موقع لها
                  </span>
                </div>
                <div className="konj-vs-row is-adv">
                  <span className="konj-vs-de" dir="ltr" lang="de">
                    Er ist klug, <b>außerdem</b> <b>ist</b> er fleißig.
                  </span>
                  <span className="konj-vs-ar">
                    هو ذكي، بالإضافة إلى ذلك هو مجتهد.
                  </span>
                  <span className="konj-vs-hint">
                    außerdem في Vorfeld · الفعل ثانٍ
                  </span>
                </div>
              </div>
            </div>

            <div className="konj-test">
              <span className="konj-test-kicker">اختبار سريع</span>
              <p>
                جرّب نقل الكلمة داخل الجملة: إن استطاعت أن تقف في Vorfeld
                (فتتصدّر) أو أن تبقى بعد الفعل، مع بقاء الفعل المصرّف ثانيًا،
                فهي ظرف ربط. أما أداة الربط فتقف عند الحد وتحدد نوع الجملة
                وموضع فعلها.
              </p>
            </div>
          </section>

          <section
            className="konj-double-section"
            aria-labelledby="konj-double-title"
          >
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Doppelkonjunktionen
              </span>
              <h2 className="section-title" id="konj-double-title">
                نصفان لا يعملان منفردين
              </h2>
              <p className="section-sub">
                {num(TOTAL_DOUBLES)} تراكيب مزدوجة. بعضها عاطف، وبعضها يخلط
                التبعية بالترتيب الثاني كما في je … desto.
              </p>
            </div>

            <div className="konj-double-list">
              <article className="konj-double">
                <div className="konj-double-head">
                  <span className="konj-double-num" aria-hidden="true">
                    ٠١
                  </span>
                  <div>
                    <h3 dir="ltr" lang="de">
                      entweder … oder
                    </h3>
                    <p>تخيير حصري</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpen('entweder-oder')}
                  >
                    افتح
                    <ChevronLeftIcon size={13} />
                  </button>
                </div>
                <div className="konj-formula" dir="auto">
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    entweder
                  </span>
                  <span>+ [الأول] +</span>
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    oder
                  </span>
                  <span>+ [الثاني]</span>
                </div>
                <div className="konj-double-example">
                  <p dir="ltr" lang="de">
                    <b>Entweder</b> du kommst mit, <b>oder</b> du bleibst
                    hier.
                  </p>
                  <span>إما أن تأتي معنا أو تبقى هنا.</span>
                </div>
                <ul className="konj-constraints">
                  <li>كل نصف يفتح وحدته، والفعل ثانٍ بعد كل نصف.</li>
                  <li>الفاصلة قبل oder بين الجملتين الرئيسيتين جائزة وليست لازمة.</li>
                  <li>لا تستخدم entweder مرتين، ولا تحذف oder.</li>
                </ul>
              </article>

              <article className="konj-double">
                <div className="konj-double-head">
                  <span className="konj-double-num" aria-hidden="true">
                    ٠٢
                  </span>
                  <div>
                    <h3 dir="ltr" lang="de">
                      weder … noch
                    </h3>
                    <p>نفي مزدوج</p>
                  </div>
                  <button type="button" onClick={() => onOpen('weder-noch')}>
                    افتح
                    <ChevronLeftIcon size={13} />
                  </button>
                </div>
                <div className="konj-formula" dir="auto">
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    weder
                  </span>
                  <span>+ [الأول] +</span>
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    noch
                  </span>
                  <span>+ [الثاني]</span>
                </div>
                <div className="konj-double-example">
                  <p dir="ltr" lang="de">
                    Ich habe <b>weder</b> Zeit <b>noch</b> Geld.
                  </p>
                  <span>ليس لدي وقت ولا مال.</span>
                </div>
                <ul className="konj-constraints">
                  <li>weder تحمل النفي، فلا تضف nicht قبلها.</li>
                  <li>لا فاصلة بين الكلمتين أو المجموعتين.</li>
                  <li>
                    إذا كان الطرفان فاعلين مفردين، يجوز إفراد الفعل أو جمعه،
                    والإفراد مفضّل.
                  </li>
                </ul>
              </article>

              <article className="konj-double">
                <div className="konj-double-head">
                  <span className="konj-double-num" aria-hidden="true">
                    ٠٣
                  </span>
                  <div>
                    <h3 dir="ltr" lang="de">
                      sowohl … als auch
                    </h3>
                    <p>إضافة متساوية</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpen('sowohl-als-auch')}
                  >
                    افتح
                    <ChevronLeftIcon size={13} />
                  </button>
                </div>
                <div className="konj-formula" dir="auto">
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    sowohl
                  </span>
                  <span>+ [الأول] +</span>
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    als auch
                  </span>
                  <span>+ [الثاني]</span>
                </div>
                <div className="konj-double-example">
                  <p dir="ltr" lang="de">
                    Sie spricht <b>sowohl</b> Deutsch <b>als auch</b>{' '}
                    Arabisch.
                  </p>
                  <span>تتحدث الألمانية والعربية على حد سواء.</span>
                </div>
                <ul className="konj-constraints">
                  <li>الطرفان متساويان؛ لا ترجّح أحدهما.</li>
                  <li>لا فاصلة بين الكلمات أو المجموعات.</li>
                  <li>
                    إذا كان الطرفان جمعين فالفعل جمع؛ ومع المفردين يُفضَّل
                    الإفراد.
                  </li>
                </ul>
              </article>

              <article className="konj-double">
                <div className="konj-double-head">
                  <span className="konj-double-num" aria-hidden="true">
                    ٠٤
                  </span>
                  <div>
                    <h3 dir="ltr" lang="de">
                      nicht nur … sondern auch
                    </h3>
                    <p>إضافة تصاعدية</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpen('nicht-nur-sondern-auch')}
                  >
                    افتح
                    <ChevronLeftIcon size={13} />
                  </button>
                </div>
                <div className="konj-formula" dir="auto">
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    nicht nur
                  </span>
                  <span>+ [الأول] +</span>
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    sondern auch
                  </span>
                  <span>+ [الثاني]</span>
                </div>
                <div className="konj-double-example">
                  <p dir="ltr" lang="de">
                    Er spricht <b>nicht nur</b> Deutsch, <b>sondern auch</b>{' '}
                    Arabisch.
                  </p>
                  <span>يتحدث ليس الألمانية فقط، بل العربية أيضًا.</span>
                </div>
                <ul className="konj-constraints">
                  <li>sondern لا aber، لأن الثاني امتداد لا استدراك.</li>
                  <li>فاصلة قبل sondern.</li>
                  <li>الثاني هو الأهم أو الأكثر مفاجأة.</li>
                </ul>
              </article>

              <article className="konj-double konj-double--special">
                <div className="konj-double-head">
                  <span className="konj-double-num" aria-hidden="true">
                    ٠٥
                  </span>
                  <div>
                    <h3 dir="ltr" lang="de">
                      je … desto
                    </h3>
                    <p>تناسب متوازٍ · ترتيب مختلط</p>
                  </div>
                  <button type="button" onClick={() => onOpen('je-desto')}>
                    افتح
                    <ChevronLeftIcon size={13} />
                  </button>
                </div>
                <div className="konj-formula" dir="auto">
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    je
                  </span>
                  <span>+ مقارنة + الفعل في النهاية،</span>
                  <span className="konj-formula-part" dir="ltr" lang="de">
                    desto
                  </span>
                  <span>+ مقارنة + الفعل ثانيًا</span>
                </div>
                <div className="konj-double-example">
                  <p dir="ltr" lang="de">
                    <b>Je</b> mehr ich übe, <b>desto</b> sicherer werde ich.
                  </p>
                  <span>بقدر ما أتمرن أكثر، أصبح أكثر ثقة.</span>
                </div>
                <ul className="konj-constraints">
                  <li>je تفتح جملة تابعة، والفعل في نهايتها.</li>
                  <li>desto يفتح رئيسية، والفعل ثانٍ بعد الصفة المقارنة.</li>
                  <li>فاصلة بين الشقين دائمًا.</li>
                </ul>
              </article>
            </div>
          </section>

          <aside className="konj-golden konj-guide-golden">
            <span className="konj-golden-kicker">ثلاث قواعد تختصر الدليل</span>
            <ol>
              <li>
                <b>حدد العائلة أولًا.</b> عاطفة، تابعة، مزدوجة، أم ظرف ربط؟
                الجواب يحدد موضع الفعل قبل أي ترجمة.
              </li>
              <li>
                <b>اقرأ الفعل لا الكلمة.</b> weil وdenn قد يعنيان الشيء نفسه،
                لكن الفعل في مكان مختلف. الترجمة العربية لا تكشف هذا الفرق.
              </li>
              <li>
                <b>انتبه إلى وظيفة الأداة.</b> يمكن توكيد التنازل بظرف
                trotzdem داخل الرئيسية بعد جملة obwohl، مع مراعاة ترتيب الفعل.
              </li>
            </ol>
          </aside>

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(CONJUNCTIONS.length)} أداة · {num(TOTAL_EXAMPLES)} مثالًا ·{' '}
              {num(TOTAL_CONTRASTS)} فرقًا
            </p>
            <p className="footer-note">
              {num(TOTAL_DOUBLES)} تراكيب مزدوجة ·{' '}
              {kindCountLabel(
                CONJUNCTIONS.filter(
                  (item) => item.kind === 'adverbial',
                ).length,
              )}{' '}
              ظرف ربط.
            </p>
            <p className="footer-credit">
              الخط{' '}
              <a
                href="https://font.thmanyah.com"
                target="_blank"
                rel="noreferrer"
              >
                ثمانية
              </a>
            </p>
          </footer>
        </div>
      </div>
    </main>
  )
}
