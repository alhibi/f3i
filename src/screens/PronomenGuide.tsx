import { PRONOUNS } from '../data/pronouns'
import type { PronounKind } from '../lib/pronounTypes'
import { exampleCount } from '../lib/pronouns'
import { go } from '../lib/route'
import { num } from '../lib/text'
import { ChevronLeftIcon, ChevronRightIcon, InfoIcon, LayersIcon } from '../components/Icons'

type Props = {
  onBack: () => void
  onOpen: (kind: PronounKind) => void
}

const MAP: { kind: PronounKind; question: string }[] = [
  { kind: 'personal', question: 'من يقوم بالفعل، ومن يقع عليه؟' },
  { kind: 'reflexive', question: 'هل يعود المفعول على الفاعل نفسه؟' },
  { kind: 'possessive', question: 'لمن يعود الشيء، وما جنسه وعدده؟' },
  { kind: 'demonstrative', question: 'إلى أي حاضر أو معروف نشير؟' },
  { kind: 'relative', question: 'أي اسم يفتح الموصولة، وما وظيفتها داخلها؟' },
  { kind: 'interrogative', question: 'نسأل عن هوية، أم نختار من مجموعة؟' },
  { kind: 'indefinite', question: 'هل المرجع محدد أم مفتوح؟' },
  { kind: 'reciprocal', question: 'هل الفعل متبادل بين طرفين؟' },
  { kind: 'impersonal', question: 'هل الفاعل عام، أم المخاطب رسمي؟' },
]

export function PronomenGuide({ onBack, onOpen }: Props) {
  return (
    <main className="screen screen--detail screen--guide screen--pronoun-guide">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={onBack}
            aria-label="رجوع إلى الضمائر"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">دليل الضمائر</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow">دليل القسم</span>
          <h1 className="guide-title">الضمير: قراران، لا قرار واحد</h1>
          <p className="guide-lede">
            كل ضمير يجيب عن سؤالين: إلى من يعود؟ وما وظيفته في الجملة؟ الجواب
            الأول يحدد الجنس والعدد، والثاني يحدد الحالة. هذه الصفحة تجمع
            القواعد العابرة للعائلات، من الموصولة إلى es وman وSie، وتترك
            التفاصيل والجداول لكل عائلة.
          </p>
        </section>

        <div className="guide-body">
          <section className="pron-guide-card" aria-labelledby="pron-two-decisions">
            <span className="pron-guide-kicker" lang="de">
              Zwei Entscheidungen
            </span>
            <h2 id="pron-two-decisions">افصل المرجع عن الوظيفة</h2>
            <p className="pron-guide-lede">
              في الجملة الموصولة يظهر الانفصال بوضوح: الاسم في الرئيسية يحدد
              الجنس والعدد، لكنه لا يحدد حالة الضمير. الحالة تأتي من الجملة
              الموصولة نفسها. هذه القاعدة تتكرر في كل الضمائر التي لها مرجع
              متغير.
            </p>

            <div className="pron-decision-grid">
              <article className="pron-decision pron-decision--reference">
                <span className="pron-decision-num">1</span>
                <h3>المرجع</h3>
                <p>
                  ما الاسم الذي يعود عليه الضمير: مذكر، مؤنث، محايد، أم جمع؟
                </p>
                <code dir="ltr" lang="de">
                  der Mann → der / dessen
                </code>
                <code dir="ltr" lang="de">
                  die Frau → die / deren
                </code>
              </article>

              <article className="pron-decision pron-decision--case">
                <span className="pron-decision-num">2</span>
                <h3>الوظيفة</h3>
                <p>
                  ما دور الضمير داخل الجملة: فاعل، مفعول مباشر، غير مباشر، أم
                  مضاف إليه؟
                </p>
                <code dir="ltr" lang="de">
                  der dort steht → Nominativ
                </code>
                <code dir="ltr" lang="de">
                  den ich sehe → Akkusativ
                </code>
              </article>
            </div>

            <div className="pron-decision-example">
              <p className="pron-decision-example-de" dir="ltr" lang="de">
                Ich kenne <b>den Mann</b>, <b>der</b> dort steht. /{' '}
                <b>Der Mann</b>, <b>den</b> ich kenne, ist mein Nachbar.
              </p>
              <p className="pron-decision-example-ar">
                أعرف الرجل الذي يقف هناك. / الرجل الذي أعرفه جاري.
              </p>
              <p className="pron-decision-example-note">
                في المثال الأول den Mann مفعول في الرئيسية، لكن der فاعل في
                الموصولة. في الثاني Der Mann فاعل في الرئيسية، لكن den مفعول
                في الموصولة. الحالة انتقلت مع الوظيفة، لا مع الاسم.
              </p>
            </div>

            <button
              type="button"
              className="pron-inline-link"
              onClick={() => onOpen('relative')}
            >
              افتح عائلة الموصولة كاملة
              <ChevronLeftIcon size={14} />
            </button>
          </section>

          <section className="pron-guide-card" aria-labelledby="pron-boundary-title">
            <span className="pron-guide-kicker" lang="de">
              Artikel oder Pronomen?
            </span>
            <h2 id="pron-boundary-title">ضمير يقف وحده، أم أداة تسبق اسماً؟</h2>
            <p className="pron-guide-lede">
              هذا هو الحد الذي يخلط بينه كثير من المتعلمين. أداة التحديد لا
              تحل محل الاسم؛ إنها تسبقه وتأخذ نهايته. الضمير يحل محل الاسم
              كاملاً ولا يتبعه اسم. الشكل قد يتشابه، لكن البنية مختلفة.
            </p>

            <div className="pron-boundary-table" role="table" aria-label="الفرق بين أداة التحديد والضمير">
              <div className="pron-boundary-row pron-boundary-row--head" role="row">
                <span role="columnheader">البنية</span>
                <span role="columnheader">مثال</span>
                <span role="columnheader">ما يحدث</span>
              </div>
              {[
                ['أداة + اسم', 'mein Bruder', 'تحدد الاسم، والاسم يحدد الجنس'],
                ['ضمير وحده', 'meiner', 'يحل محل الاسم كاملاً'],
                ['أداة + اسم', 'dieser Film', 'تشير إلى الاسم وتسبقه'],
                ['ضمير وحده', 'dieser', 'يشير إلى فيلم مفهوم من السياق'],
                ['أداة + اسم', 'der Mann', 'أداة تعريف'],
                ['ضمير / موصول', 'der', 'إشارة أو ربط، لا اسم بعده'],
              ].map(([structure, example, what]) => (
                <div className="pron-boundary-row" role="row" key={`${example}-${structure}`}>
                  <span role="cell">{structure}</span>
                  <span role="cell" dir="ltr" lang="de">
                    {example}
                  </span>
                  <span role="cell">{what}</span>
                </div>
              ))}
            </div>

            <p className="pron-guide-note">
              لا نكرر هنا جداول أدوات التعريف والملكية والإشارة. مكانها قسم
              الأدوات والمحددات، وهو يشرح نهايات ein-words وأدوات التعريف
              وتأثيرها في الصفة، بينما تحتفظ صفحات الضمائر بجداول الصيغ
              المنفصلة.
            </p>

            <button
              type="button"
              className="pron-article-bridge pron-article-bridge--guide"
              onClick={() => go('/articles')}
            >
              <span className="pron-article-bridge-main">
                <span className="pron-article-bridge-kicker">
                  مثال تطبيقي
                </span>
                <span className="pron-article-bridge-title">
                  الأدوات والمحددات
                </span>
                <span className="pron-article-bridge-copy">
                  ثماني عائلات من التعريف إلى حذف الأداة، وجداول الصفة التي
                  تتبعها، من دون تكرارها هنا.
                </span>
              </span>
              <ChevronLeftIcon size={15} />
            </button>
            <button
              type="button"
              className="pron-inline-link"
              onClick={() => onOpen('demonstrative')}
            >
              الفرق نفسه في الإشارة: dieser Film / dieser
              <ChevronLeftIcon size={14} />
            </button>
          </section>

          <section className="pron-guide-card" aria-labelledby="pron-es-man-sie">
            <span className="pron-guide-kicker" lang="de">
              es, man, Sie
            </span>
            <h2 id="pron-es-man-sie">ثلاثة ضمائر تخرج من دائرة الشخص الواضح</h2>

            <div className="pron-trio">
              <article className="pron-trio-card pron-trio-card--es">
                <span className="pron-trio-tag">es</span>
                <h3>ينوب أو يشير</h3>
                <p>
                  es قد تعود على اسم محايد، أو تملأ موضع الفاعل للطقس والوقت
                  والوجود، أو تمهد لجملة/مصدر. لا تفترض أنها تعني «هو» دائماً.
                </p>
                <p className="pron-trio-de" dir="ltr" lang="de">
                  Es regnet. / Ich habe es gelesen.
                </p>
                <p className="pron-trio-ar">تمطر. / قرأته.</p>
                <button type="button" onClick={() => onOpen('impersonal')}>
                  كل استخدامات es
                  <ChevronLeftIcon size={13} />
                </button>
              </article>

              <article className="pron-trio-card pron-trio-card--man">
                <span className="pron-trio-tag">man</span>
                <h3>يعمّم الفاعل</h3>
                <p>
                  man لا تخاطب أحداً بعينه، وتأخذ فعل الثالث المفرد. صيغة man
                  نفسها لا تقع مفعولاً ولا بعد حرف جر؛ للمفعول العام استخدم
                  einen/einem، ولشخص غير محدد jemanden/jemandem.
                </p>
                <p className="pron-trio-de" dir="ltr" lang="de">
                  Man kann hier gut essen.
                </p>
                <p className="pron-trio-ar">يمكن للمرء أن يأكل جيداً هنا.</p>
                <button type="button" onClick={() => onOpen('indefinite')}>
                  man بين النكرات
                  <ChevronLeftIcon size={13} />
                </button>
              </article>

              <article className="pron-trio-card pron-trio-card--sie">
                <span className="pron-trio-tag">Sie</span>
                <h3>تخاطب رسمياً</h3>
                <p>
                  Sie الرسمية تستعير صيغة الجمع الغائب، لكنها تخاطب مفرداً أو
                  جمعاً. الفعل جمع دائماً، والملكية Ihr، وDativ Ihnen.
                </p>
                <p className="pron-trio-de" dir="ltr" lang="de">
                  Können Sie mir helfen? / Ihre Tasche
                </p>
                <p className="pron-trio-ar">
                  هل يمكنكم مساعدتي؟ / حقيبتكم
                </p>
                <button type="button" onClick={() => onOpen('impersonal')}>
                  الرسمي مقابل sie
                  <ChevronLeftIcon size={13} />
                </button>
              </article>
            </div>
          </section>

          <section className="pron-map-section" aria-labelledby="pron-map-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Landkarte
              </span>
              <h2 className="section-title" id="pron-map-title">
                سؤال واحد يفتح كل عائلة
              </h2>
              <p className="section-sub">
                إذا لم تعرف من أين تبدأ، ابحث عن السؤال الذي يشبه جملتك.
              </p>
            </div>

            <div className="pron-map">
              {MAP.map((item) => {
                const category = PRONOUNS.find((entry) => entry.id === item.kind)
                if (!category) return null
                return (
                  <button
                    type="button"
                    className={`pron-map-row pron--${item.kind}`}
                    key={item.kind}
                    onClick={() => onOpen(item.kind)}
                  >
                    <span className="pron-map-tag">{category.short}</span>
                    <span className="pron-map-main">
                      <span className="pron-map-question">{item.question}</span>
                      <span className="pron-map-forms" dir="ltr" lang="de">
                        {category.forms.slice(0, 3).join(' · ')}
                      </span>
                    </span>
                    <span className="pron-map-count">
                      {num(exampleCount(category))}
                    </span>
                    <ChevronLeftIcon size={14} />
                  </button>
                )
              })}
            </div>
          </section>

          <section className="pron-guide-card" aria-labelledby="pron-transfer-title">
            <span className="pron-guide-kicker" lang="de">
              Typische Stolpersteine
            </span>
            <h2 id="pron-transfer-title">أين تنتقل عادة العربية إلى الألمانية؟</h2>
            <ul className="pron-transfer-list">
              <li>
                <b>جنس الضمير يتبع المرجع لا المتكلم:</b> ich وdu صيغتان
                محايدتان يستخدمهما الذكر والأنثى، أما er/sie/es فتتبع جنس الاسم
                الذي تعود عليه؛ فقد تعني sie «هي» أو شيئًا مؤنثًا، ولا علاقة
                لذلك بجنس المتكلم.
              </li>
              <li>
                <b>الضمير الموصول لا يطابق حالة الاسم:</b> الجنس والعدد من
                المرجع، والحالة من وظيفته داخل الموصولة.
              </li>
              <li>
                <b>sich ليست دائماً «نفسه»:</b> في الجمع قد تكون متبادلة،
                وeinander توضح التبادل.
              </li>
              <li>
                <b>man ليست «أنت»:</b> هي قاعدة عامة. استبدالها بـSie يحول
                الكلام إلى مخاطبة رسمية محددة.
              </li>
              <li>
                <b>Sie الرسمية جمع شكلاً:</b> حتى لمخاطب واحد يأتي الفعل
                بصيغة الجمع، وتُكتب Sie كبيرة.
              </li>
              <li>
                <b>es ليست دائماً ضميراً:</b> في الطقس والوجود والمبني للمجهول
                تملأ الموضع ولا تعود على اسم.
              </li>
            </ul>
          </section>

          <aside className="pron-guide-golden">
            <span className="pron-guide-golden-kicker">قاعدة الختام</span>
            <p>
              اسأل أولاً: هل الكلمة تحدد اسماً بعدها أم تحل محله؟ ثم اسأل: ما
              وظيفتها في الجملة؟ وأخيراً: إلى أي اسم تعود؟ بهذا الترتيب تختار
              الصيغة الصحيحة، ولا تخلط بين الضمير والأداة.
            </p>
            <div className="pron-guide-actions">
              <button type="button" onClick={() => onOpen('relative')}>
                <InfoIcon size={14} />
                الموصولة: القاعدة كاملة
              </button>
              <button type="button" onClick={() => onOpen('possessive')}>
                <LayersIcon size={14} />
                الملكية: الضمير والأداة
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
