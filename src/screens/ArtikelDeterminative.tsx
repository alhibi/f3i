import { getPronounCategory } from '../data/pronouns'
import type { PronounKind } from '../lib/pronounTypes'
import { go } from '../lib/route'
import { DeclensionTable } from '../components/DeclensionTable'
import { ChevronLeftIcon, ChevronRightIcon, LayersIcon } from '../components/Icons'

const BRIDGES: { kind: PronounKind; label: string; why: string }[] = [
  {
    kind: 'possessive',
    label: 'الملكية',
    why: 'mein Bruder أداة، meiner ضمير منفصل.',
  },
  {
    kind: 'demonstrative',
    label: 'الإشارة',
    why: 'dieser Film أداة، dieser ضمير منفصل.',
  },
  {
    kind: 'interrogative',
    label: 'الاستفهام',
    why: 'welcher Film أداة، welcher وحده ضمير.',
  },
  {
    kind: 'indefinite',
    label: 'النكرة',
    why: 'ein Auto أداة، einer وحده ضمير.',
  },
  {
    kind: 'relative',
    label: 'الموصولة',
    why: 'der Mann أداة، der … موصول داخل جملة.',
  },
]

const EXAMPLES: { structure: string; example: string; reading: string }[] = [
  {
    structure: 'أداة + اسم',
    example: 'Der Mann kommt.',
    reading: 'الرجل يأتي. der تحدد الاسم وتسبقه.',
  },
  {
    structure: 'ضمير إشاري',
    example: 'Der kommt.',
    reading: 'هذا يأتي. der وحدها تحل محل الاسم.',
  },
  {
    structure: 'أداة + اسم',
    example: 'Mein Bruder kommt.',
    reading: 'أخي يأتي. mein تحدد Bruder.',
  },
  {
    structure: 'ضمير ملكي',
    example: 'Meiner kommt.',
    reading: 'الخاص بي/أخي يأتي. meiner وحدها.',
  },
  {
    structure: 'أداة + اسم',
    example: 'Dieser Film ist neu.',
    reading: 'هذا الفيلم جديد. dieser تحدد Film.',
  },
  {
    structure: 'ضمير إشاري',
    example: 'Dieser ist neu.',
    reading: 'هذا جديد. dieser وحدها.',
  },
  {
    structure: 'أداة نكرة',
    example: 'Ein Auto steht dort.',
    reading: 'سيارة تقف هناك. ein تحدد Auto.',
  },
  {
    structure: 'ضمير نكرة',
    example: 'Einer steht dort.',
    reading: 'واحد يقف هناك. einer وحدها.',
  },
  {
    structure: 'أداة نفي',
    example: 'Kein Problem.',
    reading: 'لا مشكلة. kein تحدد Problem.',
  },
  {
    structure: 'ضمير نفي',
    example: 'Keiner kommt.',
    reading: 'لا أحد يأتي. keiner وحدها.',
  },
]

export function ArtikelDeterminative() {
  const definite = {
    id: 'article-definite',
    title: 'أداة التعريف',
    de: 'Bestimmter Artikel',
    columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
    note:
      'هذه أداة قبل اسم. إذا وقفت وحدها في جملة، فهي ضمير إشاري أو موصول بحسب السياق، لا أداة تعريف.',
    rows: [
      {
        label: 'Nominativ',
        cells: ['der', 'die', 'das', 'die'],
        key: true,
      },
      { label: 'Akkusativ', cells: ['den', 'die', 'das', 'die'] },
      { label: 'Dativ', cells: ['dem', 'der', 'dem', 'den'] },
      { label: 'Genitiv', cells: ['des', 'der', 'des', 'der'] },
    ],
  }

  const einWords = {
    id: 'article-ein-words',
    title: 'نهايات ein-words',
    de: 'ein-, kein-, mein-',
    columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
    note:
      'هذه نهايات تُضاف إلى الجذر (ein-, kein-, mein-)، وليست صيغاً كاملة. الجذر mein- + -e = meine، وkein- + -en = keinen. في الجمع لا يوجد ein، بل keine/meine. الجدول يوضح النهاية فقط.',
    rows: [
      {
        label: 'Nominativ',
        cells: ['—', '-e', '—', '-e'],
        key: true,
      },
      { label: 'Akkusativ', cells: ['-en', '-e', '—', '-e'] },
      { label: 'Dativ', cells: ['-em', '-er', '-em', '-en'] },
      { label: 'Genitiv', cells: ['-es', '-er', '-es', '-er'] },
    ],
  }

  return (
    <main className="screen screen--detail screen--guide screen--articles">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={() => go('/pronouns')}
            aria-label="رجوع إلى الضمائر"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">Artikel &amp; Determinative</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow">القسم المرتبط</span>
          <h1 className="guide-title art-title">
            Artikel &amp; Determinative
          </h1>
          <p className="art-lede">
            ما قبل الاسم ليس ضميراً. هذه الصفحة تملك جانب أداة التحديد: أداة
            التعريف، ونهايات ein-words التي تستخدمها الملكية والنكرة والنفي.
            صفحات الضمائر تملك الجداول المنفصلة. الفصل مقصود، حتى لا يتكرر
            الجدول نفسه في مكانين.
          </p>
        </section>

        <div className="guide-body">
          <section className="art-boundary" aria-labelledby="art-boundary-title">
            <span className="pron-guide-kicker" lang="de">
              Der Unterschied
            </span>
            <h2 id="art-boundary-title">الحد الفاصل: هل يتبعها اسم؟</h2>
            <p>
              الاختبار العملي بسيط: إذا كان الاسم مذكوراً بعد الكلمة، فأنت
              أمام أداة تحدد. إذا لم يكن مذكوراً، فأنت أمام ضمير يحل محله.
              الشكل قد يتشابه، لكن البنية مختلفة.
            </p>

            <div className="art-example-list">
              {EXAMPLES.map((item) => (
                <div className="art-example" key={`${item.structure}-${item.example}`}>
                  <span className="art-example-structure">{item.structure}</span>
                  <p className="art-example-de" dir="ltr" lang="de">
                    {item.example}
                  </p>
                  <p className="art-example-reading">{item.reading}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="art-section" aria-labelledby="art-definite-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Bestimmter Artikel
              </span>
              <h2 className="section-title" id="art-definite-title">
                أداة التعريف
              </h2>
              <p className="section-sub">
                der/die/das تسبق الاسم وتحمله. حين تقف وحدها، انتقلت إلى باب
                الإشارة أو الموصولة.
              </p>
            </div>
            <DeclensionTable table={definite} />
          </section>

          <section className="art-section" aria-labelledby="art-ein-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Ein-Wörter
              </span>
              <h2 className="section-title" id="art-ein-title">
                نهايات ein-words
              </h2>
              <p className="section-sub">
                ein وkein وmein وdein وsein وihr وunser وeuer وIhr كلها جذور
                تأخذ النهايات نفسها قبل الاسم. هذا هو الجانب الذي لا تعيده
                صفحات الضمائر.
              </p>
            </div>
            <DeclensionTable table={einWords} />
          </section>

          <section className="art-section" aria-labelledby="art-other-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Weitere Bestimmer
              </span>
              <h2 className="section-title" id="art-other-title">
                أدوات أخرى تسبق الاسم
              </h2>
            </div>

            <div className="art-family-list">
              <article className="art-family">
                <h3>أدوات الإشارة</h3>
                <p>
                  dieser، jener، derselbe، derjenige تأخذ نهايات أداة التعريف
                  قبل الاسم: dieser Mann، dieses Buch، diese Frau، diese
                  Kinder. الضمائر المنفصلة لها جداولها في عائلة الإشارة.
                </p>
              </article>
              <article className="art-family">
                <h3>أدوات الاستفهام</h3>
                <p>
                  welcher وwas für ein تسبقان اسماً في السؤال: welcher Film؟
                  / was für ein Buch؟ وwelcher وحده ضمير. أما was für einer/eins
                  فيمكن أن يقف ضميراً أيضاً، بينما يبقى was für ein أداة قبل
                  الاسم. التفاصيل في عائلة الاستفهام.
                </p>
              </article>
              <article className="art-family">
                <h3>أدوات النكرة والنفي</h3>
                <p>
                  ein/eine قبل الاسم أداة نكرة؛ kein/keine أداة نفي. إذا وقف
                  أحدها وحده صار ضميراً: Einer kommt. / Keiner kommt. الجدول
                  الكامل للضمائر المنفصلة في عائلة النكرة.
                </p>
              </article>
            </div>
          </section>

          <section className="art-links-section" aria-labelledby="art-links-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Zurück zu den Pronomen
              </span>
              <h2 className="section-title" id="art-links-title">
                أين تكمل القراءة؟
              </h2>
              <p className="section-sub">
                كل بطاقة تفتح الجانب المنفصل من العائلة، بجداوله وأمثلته.
              </p>
            </div>

            <div className="art-links">
              {BRIDGES.map((bridge) => {
                const category = getPronounCategory(bridge.kind)
                if (!category) return null
                return (
                  <button
                    type="button"
                    className={`art-link pron--${bridge.kind}`}
                    key={bridge.kind}
                    onClick={() => go(`/pronoun/${bridge.kind}`)}
                  >
                    <span className="art-link-main">
                      <span className="art-link-title">{bridge.label}</span>
                      <span className="art-link-why">{bridge.why}</span>
                    </span>
                    <ChevronLeftIcon size={15} />
                  </button>
                )
              })}
            </div>
          </section>

          <aside className="art-no-repeat">
            <LayersIcon size={18} />
            <div>
              <strong>لماذا لا يتكرر الجدول؟</strong>
              <p>
                لأن التكرار يخلق نسختين تختلفان مع الوقت. هذه الصفحة مسؤولة
                عن الأداة قبل الاسم، وصفحات الضمائر مسؤولة عن الصيغة المنفصلة.
                نشير إلى بعضنا بدل أن ننسخ.
              </p>
            </div>
          </aside>

          <div className="art-back">
            <button
              type="button"
              className="btn btn--ink"
              onClick={() => go('/pronouns')}
            >
              العودة إلى خريطة الضمائر
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
