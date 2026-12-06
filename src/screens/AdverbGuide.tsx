import {
  ADVERBS,
  GRADATION_TEASER,
  PRONOMINAL_TEASER,
} from '../data/adverbs'
import { exampleCount } from '../lib/adverbs'
import { num } from '../lib/text'
import { ChevronRightIcon } from '../components/Icons'
import { TabBar } from '../components/TabBar'

const TOTAL_SENSES = ADVERBS.reduce(
  (total, adverb) => total + adverb.senses.length,
  0,
)
const TOTAL_EXAMPLES = ADVERBS.reduce(
  (total, adverb) => total + exampleCount(adverb),
  0,
)
const TOTAL_STRUCTURES = ADVERBS.reduce(
  (total, adverb) => total + adverb.structures.length,
  0,
)
const TOTAL_GRADATIONS = ADVERBS.filter((adverb) => adverb.gradation).length

const PARTICLES = [
  { word: 'ja', adverb: 'نعم', particle: 'كما تعلم، معلومة مشتركة' },
  { word: 'doch', adverb: 'مع ذلك، أو بلى', particle: 'دعوة أو تشجيع' },
  { word: 'mal', adverb: 'مرة، أو مرة واحدة', particle: 'تلطيف الطلب' },
  { word: 'eben', adverb: 'للتو، أو بالضبط', particle: 'هكذا هو الأمر، بقبول' },
]

const LINKS = [
  { id: 'deshalb', word: 'deshalb', label: 'نتيجة' },
  { id: 'trotzdem', word: 'trotzdem', label: 'تنازل' },
  { id: 'ausserdem', word: 'außerdem', label: 'إضافة' },
  { id: 'allerdings', word: 'allerdings', label: 'تقييد' },
]

type Props = {
  savedCount: number
  onBack: () => void
  onOpen: (id: string) => void
}

export function AdverbGuide({ savedCount, onBack, onOpen }: Props) {
  return (
    <main className="screen screen--detail screen--guide">
      <div className="detail-scroll">
        <header className="appbar">
          <button
            type="button"
            className="icon-btn appbar-back"
            onClick={onBack}
            aria-label="رجوع إلى الظروف"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title">دليل الظروف</span>
          <div className="appbar-actions" />
        </header>

        <section className="guide-hero">
          <span className="eyebrow">دليل القسم</span>
          <h1 className="guide-title">الظروف: موقف وموقع ومعنى</h1>
          <p className="guide-lede">
            الظروف مرتّبة بحسب وظيفتها، لا بحسب ترجمتها العربية. هنا الشرح
            الكامل: كيف يتحرك الظرف، وأين ينتهي الظرف وتبدأ الصفة، وما يُقارن
            وما لا يُقارن، وكيف يربط النص.
          </p>
        </section>

        <div className="guide-body">
          <section className="adv-spotlight" aria-labelledby="adv-order-title">
            <span className="adv-eyebrow" lang="de">
              Wortstellung
            </span>
            <h2 className="adv-spotlight-title" id="adv-order-title">
              الظرف يتحرك، لكن ليس عشوائيًا
            </h2>
            <p className="adv-lede">
              الظرف يمكن أن يفتح الجملة أو يقف بعد الفعل. ما يتغير ليس القاعدة،
              بل المحور الذي تبرزه.
            </p>

            <div className="adv-order">
              <div className="adv-order-row">
                <span className="adv-order-tag">Vorfeld</span>
                <div className="adv-order-body">
                  <p className="adv-order-de" dir="ltr" lang="de">
                    Gestern <em>war</em> ich krank.
                  </p>
                  <p className="adv-order-ar">أمس كنت مريضًا.</p>
                  <p className="adv-order-hint">
                    الظرف أولًا، والفعل المصرّف ثانيًا.
                  </p>
                </div>
              </div>
              <div className="adv-order-row">
                <span className="adv-order-tag">Mittelfeld</span>
                <div className="adv-order-body">
                  <p className="adv-order-de" dir="ltr" lang="de">
                    Ich <em>war</em> gestern krank.
                  </p>
                  <p className="adv-order-ar">كنت مريضًا أمس.</p>
                  <p className="adv-order-hint">
                    الترتيب الحيادي، من غير تركيز خاص.
                  </p>
                </div>
              </div>
              <div className="adv-order-row is-focus">
                <span className="adv-order-tag">Fokus</span>
                <div className="adv-order-body">
                  <p className="adv-order-de" dir="ltr" lang="de">
                    Ich war krank – <em>gestern</em>.
                  </p>
                  <p className="adv-order-ar">كنت مريضًا... أمس.</p>
                  <p className="adv-order-hint">
                    في النهاية، بفاصل ونبرة: التركيز على «أمس».
                  </p>
                </div>
              </div>
            </div>

            <p className="adv-order-note">
              الميل الشائع: الزمان قبل السبب قبل الطريقة قبل المكان (TeKaMoLo).
              لكنه ميل يخدم ما تبرزه، لا قاعدة جامدة. غيّر الموقع، يتغير المحور.
            </p>
          </section>

          <section className="adv-boundary" aria-labelledby="adv-boundary-title">
            <span className="adv-eyebrow" lang="de">
              Grenzfall
            </span>
            <h2 className="adv-boundary-title" id="adv-boundary-title">
              ظرف أم صفة؟
            </h2>
            <p className="adv-lede">
              الألمانية لا تضيف -ly. الصفة نفسها تعمل ظرفًا بلا تصريف، لكنها
              تتصرف إذا وصفت اسمًا.
            </p>

            <div className="adv-boundary-rows">
              <div className="adv-boundary-row">
                <span className="adv-boundary-tag is-adverb">ظرف</span>
                <div>
                  <p className="adv-boundary-de" dir="ltr" lang="de">
                    Sie fährt <em>schnell</em>.
                  </p>
                  <p className="adv-boundary-ar">هي تقود بسرعة.</p>
                  <p className="adv-boundary-hint">
                    تعدّل الفعل، ولا تتصرف.
                  </p>
                </div>
              </div>
              <div className="adv-boundary-row">
                <span className="adv-boundary-tag is-adj">صفة</span>
                <div>
                  <p className="adv-boundary-de" dir="ltr" lang="de">
                    die <em>schnelle</em> Fahrt
                  </p>
                  <p className="adv-boundary-ar">الرحلة السريعة.</p>
                  <p className="adv-boundary-hint">
                    تتصرف قبل الاسم وتصفه.
                  </p>
                </div>
              </div>
              <div className="adv-boundary-row">
                <span className="adv-boundary-tag is-pred">خبر</span>
                <div>
                  <p className="adv-boundary-de" dir="ltr" lang="de">
                    Die Fahrt ist <em>schnell</em>.
                  </p>
                  <p className="adv-boundary-ar">الرحلة سريعة.</p>
                  <p className="adv-boundary-hint">خبر يبقى بلا تصريف.</p>
                </div>
              </div>
            </div>

            <p className="adv-boundary-note">
              gern وhier وdeshalb ظروف أصلية لا تصلح للوصف الاسمي، أما schnell
              فصفة تعمل ظرفًا. الاختبار: هل يمكن أن تسبق اسمًا وتتصرف؟
            </p>
          </section>

          <section className="adv-grad-teaser" aria-labelledby="adv-grad-title">
            <span className="adv-eyebrow" lang="de">
              Steigerung
            </span>
            <h2 id="adv-grad-title">ليست كل الظروف تُقارن</h2>
            <p className="adv-side-lede">
              gern وoft وbald لها صيغ خاصة. immer وnie وsehr مطلقة، فلا تُدرّج.
            </p>
            <div className="adv-grad-teaser-grid">
              {GRADATION_TEASER.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpen(item.id)}
                >
                  <span className="adv-grad-chain" dir="ltr" lang="de">
                    <b>{item.positive}</b>
                    <i aria-hidden="true">→</i>
                    <b>{item.comparative}</b>
                    <i aria-hidden="true">→</i>
                    <b>{item.superlative}</b>
                  </span>
                  <span className="adv-grad-open">التفصيل ←</span>
                </button>
              ))}
            </div>
            <p className="adv-side-note">
              الصيغة الألمانية لا تعني بالضرورة مقارنة المعنى نفسه: eher تعني
              «في وقت أبكر» أو «بالأحرى»، وam ehesten قد تعني «الأرجح» أو
              «الأقرب زمنيًا» بحسب السياق.
            </p>
          </section>

          <section className="adv-side-card" aria-labelledby="adv-pron-title">
            <span className="adv-eyebrow" lang="de">
              Pronominaladverbien
            </span>
            <h2 id="adv-pron-title">شيء أم شخص؟</h2>
            <p className="adv-side-lede">
              da(r)- وwo(r)- تشير إلى شيء أو معنى أو جملة، لا إلى شخص. الشخص
              يأخذ ضميرًا شخصيًا مع حرف الجر.
            </p>
            <div className="adv-pron-table">
              <div className="adv-pron-head">
                <span>لشيء أو معنى</span>
                <span>لشخص</span>
              </div>
              {PRONOMINAL_TEASER.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="adv-pron-row"
                  onClick={() => onOpen(item.id)}
                >
                  <bdi dir="ltr" lang="de">
                    {item.thing}
                  </bdi>
                  <bdi dir="ltr" lang="de">
                    {item.person}
                  </bdi>
                </button>
              ))}
            </div>
            <p className="adv-side-note">
              هذا ميل قوي لا قاعدة مطلقة: مع مرجع مذكر واضح قد يظهر الضمير
              الشخصي (auf ihn) بدل darauf، خاصة في الكلام.
            </p>
          </section>

          <section className="adv-side-card" aria-labelledby="adv-particle-title">
            <span className="adv-eyebrow" lang="de">
              Adverb oder Partikel?
            </span>
            <h2 id="adv-particle-title">ظرف أم جسيم؟</h2>
            <p className="adv-side-lede">
              الكلمة نفسها قد تكون ظرفًا في جملة وجسيمًا في أخرى. الوظيفة هي
              التي تحدد، لا الشكل.
            </p>
            <div className="adv-particle-list">
              {PARTICLES.map((item) => (
                <div className="adv-particle-row" key={item.word}>
                  <bdi className="adv-particle-word" dir="ltr" lang="de">
                    {item.word}
                  </bdi>
                  <div className="adv-particle-cell">
                    <span>ظرف</span>
                    <p>{item.adverb}</p>
                  </div>
                  <div className="adv-particle-cell is-particle">
                    <span>جسيم</span>
                    <p>{item.particle}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="adv-side-note">
              الجسيم لا يجيب عن سؤال، ولا يشغل Vorfeld، وغالبًا يمكن حذفه دون
              تغيير الحقيقة. الظرف يحمل معنى ويجيب عن سؤال.
            </p>
          </section>

          <section className="adv-side-card" aria-labelledby="adv-link-title">
            <span className="adv-eyebrow" lang="de">
              Textverknüpfung
            </span>
            <h2 id="adv-link-title">ظروف تربط النص</h2>
            <p className="adv-side-lede">
              هذه الظروف تعلن علاقة الجملة بما قبلها: نتيجة، تنازل، إضافة، أو
              تقييد.
            </p>
            <div className="adv-link-grid">
              {LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpen(item.id)}
                >
                  <bdi dir="ltr" lang="de">
                    {item.word}
                  </bdi>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <p className="adv-side-note">
              كلها ظروف تشغل Vorfeld فيأتي الفعل بعدها. ليست حروف عطف مثل
              und/aber، ولا أدوات ربط تابعة مثل weil/obwohl.
            </p>
          </section>

          <footer className="home-footer">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-stat">
              {num(ADVERBS.length)} ظرفًا · {num(TOTAL_SENSES)} معنى ·{' '}
              {num(TOTAL_EXAMPLES)} مثالًا
            </p>
            <p className="footer-note">
              {num(TOTAL_STRUCTURES)} تركيبًا · {num(TOTAL_GRADATIONS)} سلاسل
              مقارنة.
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

      <TabBar current="adverbs" savedCount={savedCount} />
    </main>
  )
}
