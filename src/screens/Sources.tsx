import { BrandMark } from '../components/BrandMark'
import { useRef, useState } from 'react'
import { goBack } from '../lib/route'
import { ChevronRightIcon, ChevronLeftIcon } from '../components/Icons'

type Reference = {
  name: string
  role: string
  detail: string
  href: string
  host: string
}

const DICTIONARIES: Reference[] = [
  {
    name: 'Duden',
    role: 'الإملاء والتصريف',
    detail:
      'المرجع الأول لضبط الكلمة الألمانية: الرسم، الجنس، الجمع، والتصريف الكامل في كل زمن. إليه تُردّ أجزاء الفعل الرئيسة وأحكام حروف الجر.',
    href: 'https://www.duden.de',
    host: 'duden.de',
  },
  {
    name: 'DWDS',
    role: 'المعنى في الاستخدام',
    detail:
      'معجم رقمي مبني على المدونات، يوضّح المعنى عبر أمثلة حقيقية وتوزيع الاستخدام. منه تُراجع دلالات الأفعال والأسماء والتلازمات.',
    href: 'https://www.dwds.de',
    host: 'dwds.de',
  },
  {
    name: 'Grammis',
    role: 'النحو النظامي',
    detail:
      'قواعد معهد اللغة الألمانية في مانهايم (IDS): نظام الحالات، وبناء الجملة، وأفعال مثل helfen وfolgen وحالاتها. إليه تُردّ قواعد الإعراب والترتيب.',
    href: 'https://grammis.ids-mannheim.de',
    host: 'grammis.ids-mannheim.de',
  },
  {
    name: 'Duden Sprachwissen',
    role: 'مسائل خلافية',
    detail:
      'مقالات تشرح ما يختلف فيه أهل اللغة: Konjunktiv II غير الواقعي (الافتراضي)، وأشكال نادرة مثل nennte، والفروق بين weil وdenn. منها تُضبط الملاحظات لا القوالب.',
    href: 'https://www.duden.de/sprachwissen',
    host: 'duden.de',
  },
  {
    name: 'Open-Meteo',
    role: 'بيانات الطقس',
    detail:
      'واجهة طقس مفتوحة بلا مفتاح ولا حساب. يطلبها المتصفح مباشرة من جهازك لمدن ألمانيا الثماني في تبويب اليوم، وتُحفظ آخر قراءة محليًا لتعمل دون إنترنت؛ لا يمر الطلب بخادم وسيط ولا يُسجَّل عندنا.',
    href: 'https://open-meteo.com',
    host: 'open-meteo.com',
  },
]

const STACK = [
  'React 19',
  'TypeScript',
  'Vite 8',
  'GSAP',
  'Workbox',
  'Playwright',
]

const METHOD = [
  {
    title: 'مصدر واحد للبيانات',
    copy: 'كل فعل واسم وصفة ومدخل موسوعي يعيش في src/data. الواجهة تقرأ ولا تؤلّف، والأرقام في الصفحات تُحسب من البيانات نفسها لا تُكتب يدويًا.',
  },
  {
    title: 'بوابة قبل كل نشر',
    copy: 'يجب أن يمرّ التغيير بمدققات البنية، ثم باختبارات مرجعية مكتوبة يدويًا، ثم ببناء الإنتاج، ثم باختبارات المتصفح. لا يُدفع شيء لم يمرّ.',
  },
  {
    title: 'مرجع خارجي لا انعكاس للكود',
    copy: 'الاختبارات المرجعية لا تقارن التطبيق بنفسه: تُكتب صيغها من معجم أو قاعدة نحوية، ثم تُقارن. الاختبار الذي يعيد إنتاج خطأ الكود لا ينجح.',
  },
  {
    title: 'الفجوة تُعلن لا تُخفى',
    copy: 'إذا عجز المرجع عن تغطية حالة، تُسجَّل في الاختبار باسمها. مثال معلن: werden بلا مثال شرطي، لأن صيغته الشرطية هي würde نفسها.',
  },
]

export function Sources() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  return (
    <main className="screen screen--detail screen--sources">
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
            onClick={() => goBack('/')}
            aria-label="رجوع إلى الرئيسية"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            المصادر والمنهج
          </span>
          <div className="appbar-actions" />
        </header>

        <section className="sources-hero">
          <span className="eyebrow" lang="de">
            Quellen
          </span>
          <h1 className="sources-title">
            كل صيغة هنا
            <br />
            لها مرجع يُسأل عنه
          </h1>
          <p className="sources-lede">
            K3 مرجع تعليمي لا مدوّنة آراء. هذا ما بُني عليه، وكيف يُفحص، وما
            لا يدّعيه.
          </p>
        </section>

        <div className="sources-body">
          <section aria-labelledby="sources-method">
            <div className="sources-head">
              <span className="eyebrow">المنهج</span>
              <h2 id="sources-method" className="sources-heading">
                أربع قواعد تحكم المحتوى
              </h2>
            </div>
            <ol className="sources-method">
              {METHOD.map((item, index) => (
                <li key={item.title} className="sources-step">
                  <span className="sources-step-index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="sources-works">
            <div className="sources-head">
              <span className="eyebrow" lang="de">
                Nachschlagewerke
              </span>
              <h2 id="sources-works" className="sources-heading">
                ما نرجع إليه
              </h2>
            </div>
            <div className="sources-grid">
              {DICTIONARIES.map((item) => (
                <a
                  key={item.name}
                  className="sources-card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sources-card-top">
                    <span className="sources-card-name" dir="ltr" lang="de">
                      {item.name}
                    </span>
                    <span className="sources-card-role">{item.role}</span>
                  </span>
                  <span className="sources-card-copy">{item.detail}</span>
                  <span className="sources-card-host" dir="ltr">
                    {item.host}
                    <ChevronLeftIcon size={13} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <aside className="sources-note">
            <h2>ما لا ندّعيه</h2>
            <ul>
              <li>
                الترجمة العربية شرح وظيفي للمعنى والنبرة، لا مقابل قاموسي وحيد.
              </li>
              <li>
                القواعد تصف الاستخدام الشائع، ولا تستنفد كل استثناء أو كل تنويع
                إقليمي.
              </li>
              <li>
                المدققون يثبتون أن الصيغة المذكورة صحيحة، ولا يثبتون أن كل جملة
                مولّدة هي الترجمة الوحيدة الممكنة.
              </li>
              <li>
                المرجع لا يستبدل معجمًا أحاديًا ولا مدرّسًا، ولا يُستخدم شاهدًا
                في امتحان رسمي.
              </li>
              <li>
                الطقس في تبويب اليوم تقدير من نموذج Open-Meteo لمنطقة المدينة،
                وقد يختلف عن نافذتك أو عن محطة أقرب إليك، وتحية المدينة اختيار
                ثقافي لا قاعدة لغوية صارمة.
              </li>
            </ul>
          </aside>

          <section aria-labelledby="sources-stack">
            <div className="sources-head">
              <span className="eyebrow">البنية</span>
              <h2 id="sources-stack" className="sources-heading">
                ما يعمل تحت الواجهة
              </h2>
            </div>
            <p className="sources-copy">
              تطبيق ويب ثابت بلا خادم ولا حسابات: كل شيء يُبنى مسبقًا، ويعمل من
              ذاكرة الجهاز بعد أول زيارة.
            </p>
            <ul className="sources-stack" aria-label="التقنيات المستخدمة">
              {STACK.map((item) => (
                <li key={item} dir="ltr">
                  {item}
                </li>
              ))}
            </ul>
            <p className="sources-copy sources-copy--last">
              الخط العربي من{' '}
              <a
                href="https://font.thmanyah.com"
                target="_blank"
                rel="noreferrer"
              >
                ثمانية
              </a>
              ، ويُستضاف محليًا ضمن الملفات لا من شبكة خارجية.
            </p>
          </section>

          <button
            type="button"
            className="sources-back"
            onClick={() => goBack('/')}
          >
            العودة إلى البداية
            <ChevronLeftIcon size={16} />
          </button>

          <footer className="detail-foot">
            <span>آخر مراجعة للمحتوى · ديسمبر ٢٠٢٦</span>
            <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
          </footer>
        </div>
      </div>
    </main>
  )
}
