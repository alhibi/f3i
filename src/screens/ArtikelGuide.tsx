import type { ArticleTable } from '../lib/articleTypes'
import { go } from '../lib/route'
import { DeclensionTable } from '../components/DeclensionTable'
import {
  ChevronRightIcon,
  LayersIcon,
} from '../components/Icons'

const ELEMENTS: ArticleTable = {
  id: 'guide-elements',
  title: 'من يحمل ماذا في العبارة الاسمية؟',
  de: 'Artikel + Adjektiv + Nomen',
  columns: ['العنصر', 'ماذا يحمل؟', 'مثال'],
  note:
    'الأداة هي حاملة الحالة الأساسية. الصفة تطابقها إذا كانت الأداة كاملة، وتحمل العلامة بنفسها إذا كانت الأداة ناقصة. والاسم يحمل المعنى وعلامتي الجمع والمضاف إليه.',
  rows: [
    {
      label: 'الأداة',
      cells: ['الجنس والعدد والحالة', 'der gute Wein'],
      key: true,
    },
    {
      label: 'الصفة',
      cells: ['المطابقة، أو العلامة عند غياب الأداة', 'ein guter Wein'],
    },
    {
      label: 'الاسم',
      cells: ['المعنى، و-س في المضاف إليه، و-ن في جمع الداتيف', 'des Mannes، den Kindern'],
    },
  ],
}

const DER_ENDINGS: ArticleTable = {
  id: 'guide-der-endings',
  title: 'نهايات der-words',
  de: 'Der-Wörter: der, dieser, jener, jeder, alle',
  columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
  note:
    'هذه نهايات فقط، لا صيغ كاملة. أضفها إلى الجذر: dies- + -er = dieser، jed- + -em = jedem. كل der-words تأخذها، ومنها dieser وjener وderselbe وderjenige وsolcher وwelcher وjeder وalle وbeide.',
  rows: [
    { label: 'Nominativ', cells: ['-r', '-e', '-s', '-e'], key: true },
    { label: 'Akkusativ', cells: ['-n', '-e', '-s', '-e'] },
    { label: 'Dativ', cells: ['-m', '-r', '-m', '-n'] },
    { label: 'Genitiv', cells: ['-s', '-r', '-s', '-r'] },
  ],
}

const EIN_ENDINGS: ArticleTable = {
  id: 'guide-ein-endings',
  title: 'نهايات ein-words',
  de: 'Ein-Wörter: ein, kein, mein, dein, sein …',
  columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
  note:
    'الشرطة تعني «بلا نهاية». هذه الفراغات هي سبب التصريف المختلط: ein Mann، kein Mann، mein Mann. في الجمع لا يوجد ein، لكن kein وmein يأخذان -e/-en/-er.',
  rows: [
    { label: 'Nominativ', cells: ['—', '-e', '—', '-e'], key: true },
    { label: 'Akkusativ', cells: ['-n', '-e', '—', '-e'] },
    { label: 'Dativ', cells: ['-m', '-r', '-m', '-n'] },
    { label: 'Genitiv', cells: ['-s', '-r', '-s', '-r'] },
  ],
}

const STRONG_ADJ: ArticleTable = {
  id: 'guide-strong-adjective',
  title: 'التصريف القوي: بعد صفر أداة',
  de: 'Starke Adjektivdeklination',
  columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
  note:
    'يحدث بعد الجمع غير المحدد والمواد والأسماء المجردة: guter Wein، gute Milch، gutes Bier، gute Weine. الصفة وحدها تحمل علامة الجنس والعدد، لأن لا أداة قبلها.',
  rows: [
    {
      label: 'Nominativ',
      cells: ['-er', '-e', '-es', '-e'],
      key: true,
    },
    { label: 'Akkusativ', cells: ['-en', '-e', '-es', '-e'] },
    { label: 'Dativ', cells: ['-em', '-er', '-em', '-en'] },
    { label: 'Genitiv', cells: ['-en', '-er', '-en', '-er'] },
  ],
}

const WEAK_ADJ: ArticleTable = {
  id: 'guide-weak-adjective',
  title: 'التصريف الضعيف: بعد der-word',
  de: 'Schwache Adjektivdeklination',
  columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
  note:
    'بعد der/die/das وdieser وjeder وalle وwelcher. الأداة تحمل العلامة كاملة، فتكفي الصفة نهايتان فقط: -e و-en. لهذا نقول der gute Wein، وليس der guter Wein.',
  rows: [
    {
      label: 'Nominativ',
      cells: ['-e', '-e', '-e', '-en'],
      key: true,
    },
    { label: 'Akkusativ', cells: ['-en', '-e', '-e', '-en'] },
    { label: 'Dativ', cells: ['-en', '-en', '-en', '-en'] },
    { label: 'Genitiv', cells: ['-en', '-en', '-en', '-en'] },
  ],
}

const MIXED_ADJ: ArticleTable = {
  id: 'guide-mixed-adjective',
  title: 'التصريف المختلط: بعد ein-word',
  de: 'Gemischtdeklination',
  columns: ['الحالة', 'مذكر', 'مؤنث', 'محايد', 'جمع'],
  note:
    'بعد ein وkein وmein وكل أدوات الملكية. حيث تكون الأداة ناقصة (Nominativ المذكر والمحايد، Akkusativ المحايد) تأخذ الصفة النهاية القوية. وفي بقية الخانات تأخذ -en الضعيفة.',
  rows: [
    {
      label: 'Nominativ',
      cells: ['-er', '-e', '-es', '-en'],
      key: true,
    },
    { label: 'Akkusativ', cells: ['-en', '-e', '-es', '-en'] },
    { label: 'Dativ', cells: ['-en', '-en', '-en', '-en'] },
    { label: 'Genitiv', cells: ['-en', '-en', '-en', '-en'] },
  ],
}

const SIGNAL: ArticleTable = {
  id: 'guide-signal',
  title: 'قاعدة الإشارة الواحدة',
  de: 'Das starke Signal erscheint einmal',
  columns: ['التركيب', 'أين العلامة؟', 'لماذا؟'],
  note:
    'في كل عبارة اسمية تظهر علامة الجنس والعدد القوية مرة واحدة: إما على الأداة، وإما على الصفة. إذا حملتها الأداة، اكتفت الصفة بـ-e/-en. وإذا لم تحملها الأداة، حملتها الصفة. هذا هو التصريف المختلط كله في سطر.',
  rows: [
    {
      label: 'der gute Wein',
      cells: ['على الأداة: der', 'الصفة أخذت -e الضعيفة.'],
      key: true,
    },
    {
      label: 'ein guter Wein',
      cells: ['على الصفة: -er', 'ein بلا نهاية، فحملت الصفة العلامة.'],
    },
    {
      label: 'guter Wein',
      cells: ['على الصفة: -er', 'لا أداة أصلاً.'],
    },
    {
      label: 'das gute Bier',
      cells: ['على الأداة: das', 'الصفة -e.'],
    },
    {
      label: 'ein gutes Bier',
      cells: ['على الصفة: -es', 'ein محايد بلا نهاية.'],
    },
    {
      label: 'die guten Weine',
      cells: ['على الأداة: die', 'الصفة -en في الجمع.'],
    },
  ],
}

const ZERO_MAP: ArticleTable = {
  id: 'guide-zero-map',
  title: 'خريطة حذف الأداة',
  de: 'Nullartikel: die wichtigsten Kontexte',
  columns: ['السياق', 'مثال', 'السؤال قبل الحذف'],
  note:
    'حذف الأداة قرار دلالي، لا قاعدة شكلية. اسأل: هل الاسم جنس أو كمية غير محددة أو علم؟ وهل التعبير ثابت؟ التفاصيل الكاملة والاستثناءات في عائلة «بلا أداة».',
  rows: [
    {
      label: 'جمع غير محدد',
      cells: ['Ich kaufe Äpfel.', 'هل هو جمع بلا تحديد؟'],
      key: true,
    },
    { label: 'مادة / غير معدود', cells: ['Ich trinke Kaffee.', 'هل هو غير معدود؟'] },
    { label: 'مهنة / دور', cells: ['Sie ist Ärztin.', 'هل هو محمول يصف دوراً؟'] },
    { label: 'لغة', cells: ['Sie spricht Deutsch.', 'هل هو اسم لغة؟'] },
    { label: 'اسم علم', cells: ['Anna kommt.', 'هل يعرّف نفسه؟'] },
    { label: 'تعبير ثابت', cells: ['Ich gehe zu Fuß.', 'هل العبارة محفوظة؟'] },
  ],
}

const PRONOUN_BOUNDARY: ArticleTable = {
  id: 'guide-pronoun-boundary',
  title: 'الأداة قبل الاسم، والضمير بدلاً منه',
  de: 'Artikel oder Pronomen?',
  columns: ['الباب', 'أداة + اسم', 'ضمير وحده'],
  note:
    'الاختبار واحد في كل العائلات: هل يتبع الكلمة اسم؟ إذا نعم، فهي أداة تحدد. إذا لا، فهي ضمير يحل محل الاسم. الشكل قد يتطابق، والوظيفة لا. الجداول المنفصلة في قسم الضمائر.',
  rows: [
    {
      label: 'التعريف',
      cells: ['der Mann', 'Der ist neu.'],
      key: true,
    },
    { label: 'التنكير', cells: ['ein Auto', 'Einer steht dort.'] },
    { label: 'النفي', cells: ['kein Problem', 'Keiner kommt.'] },
    { label: 'الملكية', cells: ['mein Bruder', 'Meiner kommt.'] },
    { label: 'الإشارة', cells: ['dieser Film', 'Dieser ist neu.'] },
    { label: 'الاستفهام', cells: ['welcher Film?', 'Welcher ist deiner?'] },
    { label: 'الكمية', cells: ['jeder Tag', 'Jeder weiß es.'] },
    { label: 'الكمية', cells: ['alle Kinder', 'Alle kommen.'] },
    { label: 'الكمية', cells: ['beide Filme', 'Ich nehme beide.'] },
    { label: 'النوع', cells: ['was für ein Auto?', 'Was für einer?'] },
  ],
}

const STEPS: { title: string; body: string }[] = [
  {
    title: 'هل الاسم معرفة أم نكرة أم بلا أداة؟',
    body: 'معرفة → der/dieser/mein… نكرة → ein/kein. جمع أو مادة → صفر أداة. هذا القرار يحدد العائلة قبل أي إعراب.',
  },
  {
    title: 'ما جنسه وعدده؟',
    body: 'من الاسم نفسه، لا من المعنى العربي ولا من نهايته الظاهرة. das Mädchen محايد، وder Löffel مذكر بلا سبب دلالي.',
  },
  {
    title: 'ما حالته في الجملة؟',
    body: 'فاعل Nominativ، مفعول مباشر Akkusativ، مفعول غير مباشر أو بعد حرف جر Dativ، مضاف إليه Genitiv. الحالة من الوظيفة.',
  },
  {
    title: 'أين تقع النهاية؟',
    body: 'أداة كاملة → صفة ضعيفة. أداة ناقصة → صفة مختلطة. لا أداة → صفة قوية. قاعدة الإشارة الواحدة تحسم الباقي.',
  },
]

export function ArtikelGuide() {
  return (
    <main className="screen screen--detail screen--guide screen--articles">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={() => go('/articles')}
            aria-label="رجوع إلى الأدوات"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">دليل الأدوات</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow" lang="de">
            Das System
          </span>
          <h1 className="guide-title art-title">
            الأداة تحمل، والصفة تُطابق
          </h1>
          <p className="art-lede">
            نظام تحديد الاسم ليس قائمة أدوات. هو ثلاثة قرارات: هل الاسم معرفة؟
            ما جنسه وعدده؟ ما حالته؟ ومن هذه القرارات تخرج الأداة ونهاية
            الصفة. من يفهم هذا الترتيب لا يحتاج أن يحفظ der وdie وdas منفصلة.
          </p>
        </section>

        <div className="guide-body">
          <section className="art-section" aria-labelledby="guide-elements-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Drei Elemente
              </span>
              <h2 className="section-title" id="guide-elements-title">
                ثلاثة عناصر، لا ثلاثة قوائم
              </h2>
              <p className="section-sub">
                العبارة الاسمية الألمانية تعمل كوحدة: الأداة تحمل، والصفة
                تطابق، والاسم يحمل المعنى. حين تتغير الحالة، تتغير الأداة أولاً،
                وتتبعها الصفة.
              </p>
            </div>
            <DeclensionTable table={ELEMENTS} />
          </section>

          <section className="art-section" aria-labelledby="guide-patterns-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Zwei Muster
              </span>
              <h2 className="section-title" id="guide-patterns-title">
                نمطان قبل كل شيء: der-word وein-word
              </h2>
              <p className="section-sub">
                كل أدوات التحديد تنتمي إلى واحد من نمطين. الأول يحمل النهاية
                كاملة، والثاني يتخلى عنها في ثلاث خانات. من يعرف النمطين يعرف
                كل العائلات، من dieser إلى kein.
              </p>
            </div>

            <div className="art-family-list">
              <article className="art-family">
                <h3>der-words: النهاية كاملة</h3>
                <p>
                  der، dieser، jener، derselbe، derjenige، solcher، welcher،
                  jeder، alle، beide. النهاية هي نفسها في كلها، وتتغير مع الحالة
                  والجنس والعدد فقط.
                </p>
              </article>
              <article className="art-family">
                <h3>ein-words: ثلاث خانات بلا نهاية</h3>
                <p>
                  ein، kein، mein، dein، sein، ihr، unser، euer، Ihr. النهاية
                  ناقصة في Nominativ المذكر والمحايد، وفي Akkusativ المحايد.
                  وهناك تنتقل العلامة إلى الصفة.
                </p>
              </article>
            </div>

            <div className="pron-tables">
              <DeclensionTable table={DER_ENDINGS} />
              <DeclensionTable table={EIN_ENDINGS} />
            </div>
          </section>

          <section className="art-section" aria-labelledby="guide-adjective-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Adjektivdeklination
              </span>
              <h2 className="section-title" id="guide-adjective-title">
                قوي، ضعيف، مختلط: بحسب ما قبل الصفة
              </h2>
              <p className="section-sub">
                لا تختار قوة الصفة من الشعور، بل من الأداة التي قبلها. لا أداة →
                قوي. der-word → ضعيف. ein-word → مختلط. الجداول الثلاثة هي
                الجواب الكامل، والفرق بينها في ثلاث خانات فقط.
              </p>
            </div>

            <div className="pron-tables">
              <DeclensionTable table={STRONG_ADJ} />
              <DeclensionTable table={WEAK_ADJ} />
              <DeclensionTable table={MIXED_ADJ} />
            </div>
          </section>

          <section className="art-section" aria-labelledby="guide-signal-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Ein Signal
              </span>
              <h2 className="section-title" id="guide-signal-title">
                قاعدة الإشارة الواحدة
              </h2>
              <p className="section-sub">
                العلامة القوية تظهر مرة واحدة. إن كانت على الأداة، اكتفت الصفة
                بـ-e أو -en. وإن غابت عن الأداة، حملتها الصفة. من هنا يولد
                «ein guter Wein» و«der gute Wein» معاً.
              </p>
            </div>
            <DeclensionTable table={SIGNAL} />
          </section>

          <section className="art-section" aria-labelledby="guide-steps-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Vier Schritte
              </span>
              <h2 className="section-title" id="guide-steps-title">
                خريطة القرار
              </h2>
              <p className="section-sub">
                رتّب الأسئلة بهذا الترتيب. لا تبدأ بالحالة قبل أن تعرف نوع
                الأداة، ولا تنتهِ بالأداة قبل أن تنظر إلى الصفة بعدها.
              </p>
            </div>

            <ol className="art-steps">
              {STEPS.map((step, index) => (
                <li className="art-step" key={step.title}>
                  <span className="art-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="art-section" aria-labelledby="guide-zero-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Nullartikel
              </span>
              <h2 className="section-title" id="guide-zero-title">
                متى تسقط الأداة؟
              </h2>
              <p className="section-sub">
                حذف الأداة ليس نقصاً في الجملة. هو إشارة إلى الجنس أو الكمية أو
                العلم. وأثره يظهر على الصفة: بلا أداة، تأخذ الصفة النهاية
                القوية.
              </p>
            </div>
            <DeclensionTable table={ZERO_MAP} />
            <button
              type="button"
              className="guide-link pron-guide-link"
              onClick={() => go('/article/zero')}
            >
              <LayersIcon size={15} />
              <span>عائلة «بلا أداة»: المهن والأعلام والتعبيرات الثابتة</span>
            </button>
          </section>

          <section className="art-section" aria-labelledby="guide-pronoun-title">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Artikel oder Pronomen
              </span>
              <h2 className="section-title" id="guide-pronoun-title">
                الأداة أم الضمير؟
              </h2>
              <p className="section-sub">
                كثير من أشكال التحديد تعمل ضميراً إذا اختفى الاسم. الفرق ليس في
                الشكل، بل في البنية: اسم بعدها أم لا. وهذا هو الجسر الدائم إلى
                قسم الضمائر.
              </p>
            </div>
            <DeclensionTable table={PRONOUN_BOUNDARY} />
            <button
              type="button"
              className="guide-link pron-guide-link"
              onClick={() => go('/pronouns')}
            >
              <LayersIcon size={15} />
              <span>افتح قسم الضمائر: تسع عائلات وجداولها المنفصلة</span>
            </button>
          </section>

          <aside className="art-no-repeat">
            <LayersIcon size={18} />
            <div>
              <strong>لماذا هذا القسم مستقل؟</strong>
              <p>
                لأن جداول التحديد لها منطق واحد: النهاية تتبع النمط، والنمط
                يتبع الأداة. صفحات الضمائر تشرح الشكل المنفصل والمرجع، وهذه
                الصفحات تشرح الأداة قبل الاسم. كل باب يشير إلى الآخر بدل أن
                ينسخ جدوله.
              </p>
            </div>
          </aside>

          <div className="art-back">
            <button
              type="button"
              className="btn btn--ink"
              onClick={() => go('/articles')}
            >
              العودة إلى الأدوات
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
