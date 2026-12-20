import { BrandMark } from '../components/BrandMark'
import { useRef, useState } from 'react'
import { TYPE_COUNTS } from '../lib/encyclopediaIndex'
import {
  ENCYCLOPEDIA_TYPE_ORDER,
  TYPE_META,
} from '../lib/encyclopedia'
import type { EncyclopediaType } from '../lib/encyclopediaTypes'
import { go } from '../lib/route'
import { num } from '../lib/text'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  InfoIcon,
} from '../components/Icons'

const EXAMPLES: Record<
  EncyclopediaType,
  { de: string; ar: string }
> = {
  redemittel: {
    de: 'Meiner Meinung nach …',
    ar: 'في رأيي…',
  },
  fixed: {
    de: 'Guten Appetit!',
    ar: 'بالهناء والشفاء!',
  },
  idiom: {
    de: 'Ich habe die Nase voll.',
    ar: 'سئمت وبلغت حدّي.',
  },
  collocation: {
    de: 'eine Entscheidung treffen',
    ar: 'يتخذ قرارًا.',
  },
  word: {
    de: 'der Feierabend',
    ar: 'نهاية يوم العمل.',
  },
  term: {
    de: 'die IBAN',
    ar: 'رقم الحساب المصرفي الدولي.',
  },
  abbreviation: {
    de: 'z. B.',
    ar: 'مثلًا.',
  },
  contrast: {
    de: 'kennen / wissen',
    ar: 'يعرف شخصًا / يعرف معلومة.',
  },
  error: {
    de: 'Ich bin 25 Jahre alt.',
    ar: 'عمري ٢٥ سنة، لا «لديّ ٢٥ سنة».',
  },
  slang: {
    de: 'Kein Bock, Digga.',
    ar: 'ما لي مزاج، يا صاحبي. (بين أصدقاء مقرّبين فقط)',
  },
  synonym: {
    de: 'sprechen / reden',
    ar: 'يتحدث / يتكلم: الأولى أوسع، والثانية أقرب إلى الحوار اليومي.',
  },
  antonym: {
    de: 'günstig / teuer',
    ar: 'رخيص / غالٍ: günstig تقييم إيجابي، وbillig قد تعني «رخيص الجودة»',
  },
  acronym: {
    de: 'BAföG',
    ar: 'قانون دعم الدراسة: يُقرأ كلمة واحدة، لا حروفًا منفصلة.',
  },
}

const QUESTIONS = [
  {
    q: 'هل المعنى لا يُفهم من مجموع الكلمات؟',
    yes: 'تعبير اصطلاحي (Redewendung).',
    no: 'واصل إلى السؤال التالي.',
  },
  {
    q: 'هل الصياغة وحدة ثابتة تُقال كما هي؟',
    yes: 'عبارة ثابتة (feste Wendung).',
    no: 'واصل؛ قد تكون صيغة تواصل أو تلازمًا.',
  },
  {
    q: 'هل المعنى شفاف، لكن الفعل أو الصفة أو حرف الجر مفروض عرفًا؟',
    yes: 'تلازم لفظي (Kollokation).',
    no: 'واصل إلى السؤال الأخير.',
  },
  {
    q: 'هل تبني العبارة موقفًا حواريًا: رأيًا، اعتراضًا، طلبًا، اعتذارًا؟',
    yes: 'صيغة تواصل (Redemittel).',
    no: 'مفردة أو مصطلح أو اختصار بحسب وحدته ومجاله.',
  },
]

const CARD_PARTS = [
  {
    title: 'المعنى المقصود',
    copy: 'العربية هنا ليست ترجمة حرفية. إن كان التعبير اصطلاحيًا، فالصورة الحرفية توضع في بطاقة منفصلة لتفسير الصورة، لا لتُستخدم في الكلام.',
  },
  {
    title: 'الموقف والنبرة',
    copy: 'كل مدخل يذكر متى يُقال، وبأي نبرة، ودرجة رسميته. العبارة نفسها قد تكون ودّية مع صديق وفظة مع موظف.',
  },
  {
    title: 'القيود والمتغيرات',
    copy: 'حقل «ما لا يتغير» يمنعك من تفكيك التعبير. حقل «صيغ مسموحة» يبيّن ما يمكن تبديله وأثر ذلك في المعنى أو النبرة.',
  },
  {
    title: 'الحوار',
    copy: 'المثال المعزول لا يكفي. كل مدخل تقريبًا يأتي داخل تبادل قصير، مع ترجمة عربية تحفظ وظيفته الاجتماعية.',
  },
]

export function EncyclopediaGuide() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  return (
    <main className="screen screen--detail screen--enc-guide">
      <div
        className="detail-scroll"
        ref={scrollRef}
        onScroll={(event) => {
          const next = event.currentTarget.scrollTop > 22
          setScrolled((previous) => (previous === next ? previous : next))
        }}
      >
        <header className={`appbar${scrolled ? ' is-scrolled' : ''}`}>
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={() => go('/encyclopedia')}
            aria-label="رجوع إلى الموسوعة"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            دليل الأنواع
          </span>
          <div className="appbar-actions" />
        </header>

        <section className="enc-guide-hero">
          <span className="eyebrow" lang="de">
            Ordnung
          </span>
          <h1 className="enc-guide-title">
            ليس كل ما يتكرر{' '}
            <br />
            تعبيرًا اصطلاحيًا
          </h1>
          <p className="enc-guide-lede">
            التصنيف ليس ترفًا أكاديميًا. حين تعرف نوع العبارة، تعرف كيف
            تحفظها: هل تحفظ صورتها؟ أم شريكها اللفظي؟ أم وظيفتها في الحوار؟
            أم وحدتها الصوتية؟
          </p>
          <div className="enc-guide-stats">
            <span>{num(TYPE_COUNTS.idiom)} تعبيرًا اصطلاحيًا</span>
            <span>{num(TYPE_COUNTS.collocation)} تلازمًا</span>
            <span>{num(TYPE_COUNTS.fixed + TYPE_COUNTS.redemittel)} صيغة ثابتة وتواصلية</span>
            <span>{num(TYPE_COUNTS.slang)} عبارة من لغة الشارع</span>
          </div>
        </section>

        <div className="enc-guide-body">
          <section className="enc-guide-section">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Die dreizehn Schichten
              </span>
              <h2 className="section-title">الطبقات الثلاث عشرة</h2>
              <p className="section-sub">
                كل طبقة لها سؤال مختلف. اقرأ الفرق مرة واحدة، ثم استخدم
                الشارة على كل بطاقة.
              </p>
            </div>

            <div className="enc-guide-types">
              {ENCYCLOPEDIA_TYPE_ORDER.map((type) => {
                const meta = TYPE_META[type]
                const example = EXAMPLES[type]
                return (
                  <article
                    className={`enc-guide-type enc-type--${type}`}
                    key={type}
                  >
                    <div className="enc-guide-type-head">
                      <span className="enc-type-badge">{meta.short}</span>
                      <span className="enc-guide-type-count">
                        {num(TYPE_COUNTS[type])}
                      </span>
                    </div>
                    <h3>{meta.title}</h3>
                    <span className="enc-guide-type-de" lang="de">
                      {meta.de}
                    </span>
                    <p>{meta.definition}</p>
                    <p className="enc-guide-boundary">{meta.boundary}</p>
                    <div className="enc-guide-example">
                      <span dir="ltr" lang="de">
                        {example.de}
                      </span>
                      <p>{example.ar}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="enc-guide-section">
            <div className="section-head">
              <span className="eyebrow">قرار سريع</span>
              <h2 className="section-title">أي نوع أمامك؟</h2>
              <p className="section-sub">
                ابدأ من أعلى. أول «نعم» يحدد الطبقة، لا آخر وصف ينطبق.
              </p>
            </div>

            <ol className="enc-decision">
              {QUESTIONS.map((item, index) => (
                <li key={item.q}>
                  <span className="enc-decision-index">{num(index + 1)}</span>
                  <div>
                    <h3>{item.q}</h3>
                    <p>
                      <strong>نعم:</strong> {item.yes}
                    </p>
                    <p>
                      <strong>لا:</strong> {item.no}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="enc-guide-section">
            <div className="section-head">
              <span className="eyebrow">الفرق الحاسم</span>
              <h2 className="section-title">أربعة أمثلة متجاورة</h2>
              <p className="section-sub">
                هذه ليست أربع ترجمات، بل أربع طرق مختلفة في الاستعمال.
              </p>
            </div>

            <div className="enc-compare">
              <div className="enc-compare-row enc-compare-head">
                <span>العبارة</span>
                <span>المعنى</span>
                <span>لماذا هذا النوع؟</span>
              </div>
              <div className="enc-compare-row">
                <bdi dir="ltr" lang="de">
                  die Nase voll haben
                </bdi>
                <span>سئم وبلغ حدّه.</span>
                <span>المعنى غير حرفي؛ «الأنف» صورة لا جزء من المعنى.</span>
              </div>
              <div className="enc-compare-row">
                <bdi dir="ltr" lang="de">
                  eine Entscheidung treffen
                </bdi>
                <span>يتخذ قرارًا.</span>
                <span>
                  المعنى شفاف، لكن الفعل treffen هو الشريك الطبيعي، لا machen.
                </span>
              </div>
              <div className="enc-compare-row">
                <bdi dir="ltr" lang="de">
                  Guten Appetit!
                </bdi>
                <span>بالهناء والشفاء!</span>
                <span>صيغة ثابتة تُقال في لحظة محددة، لا جملة حرة.</span>
              </div>
              <div className="enc-compare-row">
                <bdi dir="ltr" lang="de">
                  Meiner Meinung nach …
                </bdi>
                <span>في رأيي…</span>
                <span>صيغة تواصل تفتح موقفًا، لا تصف شيئًا في العالم.</span>
              </div>
            </div>
          </section>

          <section className="enc-guide-section">
            <div className="section-head">
              <span className="eyebrow">كيف تقرأ البطاقة</span>
              <h2 className="section-title">أربعة حقول لا تتخطاها</h2>
            </div>
            <div className="enc-card-parts">
              {CARD_PARTS.map((part, index) => (
                <article key={part.title}>
                  <span className="enc-card-part-index">{num(index + 1)}</span>
                  <h3>{part.title}</h3>
                  <p>{part.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="enc-guide-callout">
            <InfoIcon size={18} />
            <div>
              <strong>قاعدة التصنيف</strong>
              <p>
                لا نسمّي عبارة «اصطلاحية» لأنها شائعة. الشهرة ليست دليلًا على
                عدم شفافية المعنى. وإذا كان المعنى مجموع كلماته، فهي تلازم أو
                عبارة ثابتة أو صيغة تواصل بحسب وظيفتها، لا اصطلاح.
              </p>
            </div>
          </aside>

          <button
            type="button"
            className="enc-back-cta"
            onClick={() => go('/encyclopedia')}
          >
            ابدأ من الطبقات
            <ChevronLeftIcon size={16} />
          </button>

          <footer className="detail-foot">
            <span>دليل التصنيف · K3</span>
            <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
          </footer>
        </div>
      </div>
    </main>
  )
}
