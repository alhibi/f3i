import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  DOMAIN_META,
  REGISTER_META,
  TYPE_META,
  dialogueLinesLabel,
  exampleCountLabel,
} from '../lib/encyclopedia'
import { entryBridge } from '../lib/related'
import { go } from '../lib/route'
import type { EncyclopediaEntry } from '../lib/encyclopediaTypes'
import { haptic, useSpeaker } from '../lib/speech'
import { num } from '../lib/text'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  InfoIcon,
  SpeakerIcon,
} from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  entry: EncyclopediaEntry
  onBack: () => void
}

function typeHint(entry: EncyclopediaEntry): string {
  switch (entry.type) {
    case 'idiom':
      return 'اقرأ الصورة الحرفية أولًا، ثم انسَها. المعنى الحقيقي هو ما يفعله التعبير في الموقف، لا مجموع الكلمات.'
    case 'collocation':
      return 'المعنى هنا شفاف، لكن الشريك اللفظي ليس اختياريًا: الفعل أو الصفة أو حرف الجر هو ما يجعل العبارة ألمانية.'
    case 'fixed':
      return 'هذه صيغة يتفق عليها الاستعمال. لا تحلّلها كجملة حرة؛ احفظها كوحدة، ثم غيّر فقط ما تسمح به.'
    case 'redemittel':
      return 'قيمتها في وظيفتها: ماذا تفعل بالكلام؟ اعرف قوتها، ورسميتها، وما تخففه أو تصلبه قبل أن تستعملها.'
    case 'word':
      return 'الكلمة تُحفظ مع مقالتها وجمعها وسياقها. لا تنقل معنًى عربيًا واحدًا إلى كل جملة.'
    case 'term':
      return 'المصطلح دقيق داخل مجاله. خارج المجال قد يبدو غريبًا أو يحمل معنى آخر.'
    case 'abbreviation':
      return 'اعرف الصيغة الكاملة، طريقة القراءة، ومتى يصلح الاختصار في الكلام أو المراسلة.'
    case 'contrast':
      return 'الكلمتان قد تترجمان إلى كلمة عربية واحدة. الفرق في الاستعمال والنبرة والنتيجة، لا في المعجم وحده.'
    case 'error':
      return 'الخطأ ليس في الفكرة، بل في الصياغة. اقرأ سبب الخطأ قبل حفظ الصواب؛ هكذا لا يعود.'
    case 'slang':
      return 'لغة الشارع سلوك اجتماعي قبل أن تكون مفردات. اسأل نفسك: مع من أتحدث، وأين، وما الأثر الذي أحدثه؟'
    case 'synonym':
      return 'لا تحفظ المرادفين كأنهما كلمة واحدة. اقرأ الفرق في الحالة أو الرسمية أو الشدة، ثم اختر بحسب الموقف.'
    case 'antonym':
      return 'الضد ليس مجرد نفي. الفرق في الاتجاه والنبرة: günstig ليست billig، وkühl ليست kalt.'
    case 'acronym':
      return 'افتح الاختصار أولًا، ثم اعرف كيف يُقرأ: حرفًا حرفًا أم كلمة واحدة. النطق الخاطئ يكسر الفهم فورًا.'
  }
}

function titleSize(text: string): number {
  if (text.length >= 38) return 27
  if (text.length >= 30) return 30
  if (text.length >= 23) return 34
  if (text.length >= 17) return 38
  return 44
}

export function EncyclopediaDetail({ entry, onBack }: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const bridge = useMemo(() => entryBridge(entry.id), [entry.id])
  const meta = TYPE_META[entry.type]
  const domains = entry.domains.map((domain) => DOMAIN_META[domain])

  const facts = useMemo(
    () => [
      { label: 'الوظيفة التواصلية', value: entry.function },
      { label: 'النبرة', value: entry.tone },
      { label: 'الرسمية', value: REGISTER_META[entry.register].title },
      { label: 'المستوى', value: entry.level },
    ],
    [entry],
  )

  function say(text: string) {
    haptic(5)
    speak(text)
  }

  return (
    <main className={`screen screen--detail screen--enc-detail enc-type--${entry.type}`}>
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
            onClick={onBack}
            aria-label="رجوع إلى الموسوعة"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {entry.de}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="encyclopedia" id={entry.id} label={entry.de} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => say(entry.de)}
                aria-label="اسمع الصيغة الألمانية"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className={`enc-hero enc-hero--${entry.type}`}>
          <div className="enc-flags">
            <span className="enc-type-badge">{meta.short}</span>
            <span className={`level level--${entry.level.toLowerCase()}`}>
              {entry.level}
            </span>
            <span className="enc-register">
              {REGISTER_META[entry.register].title}
            </span>
          </div>

          <h1
            className="enc-title"
            dir="ltr"
            lang="de"
            style={{ '--enc-title-size': `${titleSize(entry.de)}px` } as CSSProperties}
          >
            {entry.de}
          </h1>
          <p className="enc-gloss">{entry.ar}</p>
          <p className="enc-tone">{entry.tone}</p>

          <div className="enc-domain-row">
            {domains.map((domain) => (
              <span className="enc-domain" key={domain.title}>
                {domain.title}
              </span>
            ))}
          </div>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        {bridge && (
          <button
            type="button"
            className="pron-article-bridge enc-bridge"
            onClick={() => go(bridge.path)}
          >
            <span className="pron-article-bridge-main">
              <span className="pron-article-bridge-kicker">
                هذه الكلمة في تبويب {bridge.tabLabel}
              </span>
              <span className="pron-article-bridge-title">
                افتح صفحة {bridge.tabLabel}
              </span>
              <span className="pron-article-bridge-copy">{bridge.diff}</span>
            </span>
            <ChevronLeftIcon size={15} className="pron-article-bridge-arrow" />
          </button>
        )}

        {entry.literal && (
          <aside className="enc-literal">
            <span className="enc-literal-kicker">الصورة الحرفية</span>
            <p>{entry.literal}</p>
            <span className="enc-literal-note">
              صورة توضيحية، لا تُترجم بهذا الشكل في الكلام.
            </span>
          </aside>
        )}

        <section className="enc-panel enc-type-panel" aria-label="المعنى والوظيفة">
          <div className="enc-panel-head">
            <span className="enc-panel-kicker">{meta.de}</span>
            <span className="enc-panel-title">{meta.title}</span>
          </div>
          <p className="enc-function">{entry.function}</p>
          <dl className="enc-facts">
            {facts.map((fact) => (
              <div className="enc-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="enc-section" aria-labelledby="enc-situations">
          <div className="section-head">
            <span className="eyebrow">الموقف</span>
            <h2 id="enc-situations" className="section-title">
              متى تُقال؟
            </h2>
            <p className="section-sub">
              الموقف جزء من المعنى: العبارة نفسها قد تكون لائقة هنا، وفظة هناك.
            </p>
          </div>
          <ul className="enc-situation-list">
            {entry.situations.map((situation) => (
              <li key={situation}>{situation}</li>
            ))}
          </ul>
        </section>

        <section className="enc-section" aria-labelledby="enc-constraints">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Form
            </span>
            <h2 id="enc-constraints" className="section-title">
              القيود وما يتغير
            </h2>
            <p className="section-sub">
              لا تحفظ العبارة ككتلة واحدة ثم تغيّر كل شيء. هذه الحدود هي ما
              يبقيها طبيعية.
            </p>
          </div>

          <div className="enc-constraint-grid">
            <div className="enc-constraint">
              <span className="enc-constraint-label">النحو والاستعمال</span>
              <p>{entry.grammar}</p>
            </div>
            <div className="enc-constraint is-fixed">
              <span className="enc-constraint-label">ما لا يتغير</span>
              <p>{entry.fixed}</p>
            </div>
          </div>

          {entry.variants.length > 0 && (
            <div className="enc-variants">
              <div className="enc-variant-head">
                <span className="enc-eyebrow" lang="de">
                  Varianten
                </span>
                <h3>صيغ مسموحة، مع أثرها</h3>
              </div>
              <ul>
                {entry.variants.map((variant) => (
                  <li key={`${variant.form}-${variant.note}`}>
                    <bdi dir="ltr" lang="de">
                      {variant.form}
                    </bdi>
                    <span>{variant.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="enc-section" aria-labelledby="enc-examples">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Beispiele
            </span>
            <h2 id="enc-examples" className="section-title">
              أمثلة في سياق
            </h2>
            <p className="section-sub">
              الترجمة هنا تنقل المقصود والنبرة، لا ترتيب الكلمات.
            </p>
          </div>
          <ol className="enc-example-list">
            {entry.examples.map((example, index) => (
              <li className="enc-example" key={`${example.de}-${index}`}>
                <span className="enc-example-index">{num(index + 1)}</span>
                <div>
                  <p className="enc-example-de" dir="ltr" lang="de">
                    {example.de}
                  </p>
                  <p className="enc-example-ar">{example.ar}</p>
                </div>
                {supported && (
                  <button
                    type="button"
                    className="enc-speak"
                    onClick={() => say(example.de)}
                    aria-label="اسمع المثال"
                  >
                    <SpeakerIcon size={16} />
                  </button>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="enc-section" aria-labelledby="enc-dialogue">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Dialog
            </span>
            <h2 id="enc-dialogue" className="section-title">
              حوار واقعي
            </h2>
            <p className="section-sub">
              العبارة داخل تبادل، لا في جملة معزولة.
            </p>
          </div>
          <div className="enc-dialogue">
            {entry.dialogue.map((line, index) => (
              <div
                className={`enc-line enc-line--${line.speaker.toLowerCase()}`}
                key={`${line.de}-${index}`}
              >
                <span className="enc-speaker">{line.speaker}</span>
                <div>
                  <p className="enc-line-de" dir="ltr" lang="de">
                    {line.de}
                  </p>
                  <p className="enc-line-ar">{line.ar}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {entry.contrasts && entry.contrasts.length > 0 && (
          <section className="enc-section" aria-labelledby="enc-contrasts">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Abgrenzung
              </span>
              <h2 id="enc-contrasts" className="section-title">
                فروق دقيقة
              </h2>
              <p className="section-sub">
                لا تخلط بينها لأن الترجمة العربية قد تجمعها في كلمة واحدة.
              </p>
            </div>
            <ul className="enc-contrast-list">
              {entry.contrasts.map((contrast) => (
                <li className="enc-contrast" key={contrast.other}>
                  <bdi dir="ltr" lang="de">
                    {contrast.other}
                  </bdi>
                  <p>{contrast.diff}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {entry.mistake && (
          <section className="enc-section" aria-labelledby="enc-mistake">
            <div className="section-head">
              <span className="eyebrow">تحذير</span>
              <h2 id="enc-mistake" className="section-title">
                الخطأ الشائع
              </h2>
            </div>
            <div className="enc-mistake">
              <div className="enc-mistake-row is-wrong">
                <span>غير طبيعي</span>
                <p dir="ltr" lang="de">
                  {entry.mistake.wrong}
                </p>
              </div>
              <div className="enc-mistake-row is-right">
                <span>الصواب</span>
                <p dir="ltr" lang="de">
                  {entry.mistake.right}
                </p>
              </div>
              <p className="enc-mistake-why">{entry.mistake.why}</p>
            </div>
          </section>
        )}

        {(entry.regional || entry.time || entry.note) && (
          <section className="enc-notes" aria-label="ملاحظات">
            {entry.regional && (
              <div className="enc-note">
                <span>إقليمي</span>
                <p>{entry.regional}</p>
              </div>
            )}
            {entry.time && (
              <div className="enc-note">
                <span>زمني / جيلي</span>
                <p>{entry.time}</p>
              </div>
            )}
            {entry.note && (
              <div className="enc-note">
                <span>ملاحظة لغوية</span>
                <p>{entry.note}</p>
              </div>
            )}
          </section>
        )}

        <aside className="enc-golden">
          <span className="enc-golden-kicker">
            <InfoIcon size={14} />
            قاعدة الاستعمال
          </span>
          <p>{typeHint(entry)}</p>
        </aside>

        <footer className="detail-foot">
          <span>
            {meta.title} · {entry.level} ·{' '}
            {exampleCountLabel(entry.examples.length)} ·{' '}
            {dialogueLinesLabel(entry.dialogue.length)}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
