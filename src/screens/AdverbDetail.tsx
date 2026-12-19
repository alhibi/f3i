import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Adverb } from '../lib/adverbTypes'
import {
  ADVERB_GROUP_META,
  exampleCount,
  exampleCountLabel,
  senseCountLabel,
  structureCountLabel,
  wordClassLabel,
  wordClassNote,
} from '../lib/adverbs'
import { haptic, useSpeaker } from '../lib/speech'
import { num } from '../lib/text'
import { ChevronRightIcon, SpeakerIcon } from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  adverb: Adverb
  onBack: () => void
}

function goldenNote(adverb: Adverb): string {
  switch (adverb.group) {
    case 'pronominal':
      return 'اسأل أولًا: هل يعود الضمير على شيء أم على شخص؟ ثم انظر إلى الفعل الذي يفرض حرف الجر. لا تفترض أن da(r)- تصلح لكل مرجع.'
    case 'sentence':
      return 'الظرف هنا لا يصف الفعل وحده، بل يحدد موقف المتكلم من المعلومة كلها. اسأل: هل يضيف يقينًا، شكًا، أسفًا، أم ادعاءً؟'
    case 'connective':
    case 'cause':
      return 'لا تقرأ الظرف وحده. اقرأ العلاقة التي يبنيها مع الجملة السابقة: نتيجة، تنازل، إضافة، أو تقييد. موقعه في Vorfeld يقلب الترتيب.'
    case 'manner':
      return 'اسأل: هل تعدّل الفعل أم تصف اسمًا؟ إن وصفت اسمًا، تظهر عليها علامات التصريف. وإن عدّلت فعلًا، تبقى بلا تصريف.'
    case 'degree':
      return 'اسأل: هل يرفع الدرجة، أم يقرّبها، أم ينفيها؟ وليست كل الظروف قابلة للمقارنة. kaum وfast وsehr لا تُدرّج كالصفات.'
    case 'frequency':
      return 'اسأل: هل التكرار مطلق أم قابل للدرجات؟ immer وnie لا تُقارن، أما oft وselten فلهما صيغ مقارنة.'
    case 'place':
      return 'اسأل: موقع أم اتجاه؟ hier مقابل hierher، dort مقابل dorthin. الظرف لا يحكم حالة، لكن الفعل قد يفرض حرف جر.'
    case 'time':
      return 'اسأل: لحظة أم فترة؟ حاضر أم ماضٍ؟ بعض الظروف تحتاج مرجعًا زمنيًا، وبعضها يغيّر معناه مع الفعل والموقع.'
  }
}

export function AdverbDetail({ adverb, onBack }: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  const titleSize = useMemo(() => {
    const length = adverb.lemma.length
    if (length >= 12) return 34
    if (length >= 10) return 38
    if (length >= 8) return 44
    if (length >= 6) return 50
    return 58
  }, [adverb.lemma])

  const meta = ADVERB_GROUP_META[adverb.group]
  const examples = exampleCount(adverb)

  function say(text: string) {
    haptic(5)
    speak(text)
  }

  return (
    <main className="screen screen--detail">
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
            aria-label="رجوع إلى الظروف"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {adverb.lemma}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="adverb" id={adverb.id} label={adverb.lemma} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => say(adverb.lemma)}
                aria-label="اسمع نطق الظرف"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="verb-hero adv-hero">
          <div className="verb-flags adv-flags">
            <span className={`level level--${adverb.level.toLowerCase()}`}>
              {adverb.level}
            </span>
            <span
              className={`adv-group-pill adv-group-pill--${adverb.group}`}
            >
              {meta.short}
            </span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">{wordClassLabel(adverb)}</span>
          </div>

          <h1
            className="verb-title adv-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {adverb.lemma}
          </h1>
          <p className="verb-gloss adv-gloss">{adverb.gloss}</p>
          <p className="adv-hero-group">
            {meta.de} · {meta.title}
          </p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section
          className={`adv-function adv-function--${adverb.group}`}
          aria-label="الوظيفة والموقع والنطاق"
        >
          <div className="adv-function-head">
            <span className="adv-class-badge">{wordClassLabel(adverb)}</span>
            <span className="adv-function-group">{meta.title}</span>
          </div>
          <dl className="adv-function-list">
            <div className="adv-function-row">
              <dt>الوظيفة الدلالية</dt>
              <dd>{adverb.semantic}</dd>
            </div>
            <div className="adv-function-row">
              <dt>الوظيفة النحوية</dt>
              <dd>{adverb.syntax}</dd>
            </div>
            <div className="adv-function-row">
              <dt>الموقع المعتاد</dt>
              <dd>{adverb.position}</dd>
            </div>
            <div className="adv-function-row">
              <dt>نطاق التأثير</dt>
              <dd>{adverb.scope}</dd>
            </div>
          </dl>
          <p className="adv-class-note">{wordClassNote(adverb)}</p>
        </section>

        {adverb.note && (
          <div className="lang-note adv-lang-note">
            <span className="lang-kicker">ملاحظة لغوية</span>
            <p>{adverb.note}</p>
          </div>
        )}

        {adverb.gradation && (
          <section className="adv-grad-card" aria-labelledby="adv-grad-title">
            <div className="adv-card-head">
              <span className="adv-eyebrow" lang="de">
                Steigerung
              </span>
              <h2 id="adv-grad-title">درجات المقارنة</h2>
            </div>
            <div className="adv-grad-grid">
              <div className="adv-grad-item">
                <span>Positive</span>
                <bdi dir="ltr" lang="de">
                  {adverb.gradation.positive}
                </bdi>
              </div>
              <div className="adv-grad-item is-comparative">
                <span>Comparative</span>
                <bdi dir="ltr" lang="de">
                  {adverb.gradation.comparative}
                </bdi>
              </div>
              <div className="adv-grad-item is-superlative">
                <span>Superlativ</span>
                <bdi dir="ltr" lang="de">
                  {adverb.gradation.superlative}
                </bdi>
              </div>
            </div>
            {adverb.gradation.note && (
              <p className="adv-grad-note">{adverb.gradation.note}</p>
            )}
          </section>
        )}

        {adverb.cohesion && (
          <aside className="adv-cohesion">
            <span className="adv-cohesion-kicker">كيف تربط الجملة؟</span>
            <p>{adverb.cohesion}</p>
          </aside>
        )}

        {adverb.pronominal && (
          <section className="adv-pron-card" aria-labelledby="adv-pron-title">
            <div className="adv-card-head">
              <span className="adv-eyebrow" lang="de">
                Ding oder Person?
              </span>
              <h2 id="adv-pron-title">شيء أم شخص؟</h2>
            </div>
            <div className="adv-pron-pair">
              <div className="adv-pron-side">
                <span className="adv-pron-side-label">شيء أو معنى</span>
                <bdi dir="auto">{adverb.pronominal.thing}</bdi>
              </div>
              <div className="adv-pron-side is-person">
                <span className="adv-pron-side-label">شخص</span>
                <bdi dir="auto">{adverb.pronominal.person}</bdi>
              </div>
            </div>
            <div className="adv-pron-example">
              <p className="adv-pron-example-de" dir="ltr" lang="de">
                {adverb.pronominal.example.de}
              </p>
              <p className="adv-pron-example-ar">
                {adverb.pronominal.example.ar}
              </p>
            </div>
            {adverb.pronominal.note && (
              <p className="adv-pron-note">{adverb.pronominal.note}</p>
            )}
          </section>
        )}

        <section className="adv-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Bedeutungen
            </span>
            <h2 className="section-title">المعنى بحسب السياق</h2>
            <p className="section-sub">
              كل معنى وظيفة في جملة، لا ترجمة ثابتة. غيّر الفعل أو الموقع،
              يتغير المعنى.
            </p>
          </div>

          <ol className="adv-sense-list">
            {adverb.senses.map((sense, index) => (
              <li className="adv-sense" key={`${sense.ar}-${sense.example.de}`}>
                <div className="adv-sense-top">
                  <span className="adv-sense-index">{num(index + 1)}</span>
                  <span className="adv-sense-de" dir="ltr" lang="de">
                    {sense.de}
                  </span>
                </div>
                <p className="adv-sense-ar">{sense.ar}</p>

                <div className="adv-example">
                  <p className="adv-example-de" dir="ltr" lang="de">
                    {sense.example.de}
                  </p>
                  <p className="adv-example-ar">{sense.example.ar}</p>
                </div>

                {sense.compare && (
                  <div className="adv-compare">
                    <span className="adv-compare-label">
                      {sense.compare.label}
                    </span>
                    <p className="adv-compare-de" dir="ltr" lang="de">
                      {sense.compare.de}
                    </p>
                    <p className="adv-compare-ar">{sense.compare.ar}</p>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="adv-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Konstruktionen
            </span>
            <h2 className="section-title">تراكيب شائعة</h2>
            <p className="section-sub">
              هذه ليست قائمة حفظ، بل أشكال يظهر فيها الظرف مع فعل أو صيغة
              ثابتة.
            </p>
          </div>

          <ul className="adv-structure-list">
            {adverb.structures.map((item) => (
              <li className="adv-structure" key={item.pattern}>
                <bdi dir="ltr" lang="de">
                  {item.pattern}
                </bdi>
                <span>{item.ar}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="adv-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Abgrenzung
            </span>
            <h2 className="section-title">فروق دقيقة</h2>
            <p className="section-sub">
              الترجمة العربية قد تجمع ظرفين تحت كلمة واحدة، لكن لكل واحد موقعه
              ونطاقه.
            </p>
          </div>

          <ul className="adv-contrast-list">
            {adverb.contrasts.map((item) => (
              <li className="adv-contrast" key={item.other}>
                <span className="adv-contrast-other" dir="ltr" lang="de">
                  {item.other}
                </span>
                <p>{item.diff}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="adv-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Typische Fehler
            </span>
            <h2 className="section-title">أخطاء شائعة</h2>
            <p className="section-sub">
              الخطأ غالبًا في الموقع أو في طبيعة الكلمة، لا في الترجمة وحدها.
            </p>
          </div>

          <ul className="adv-mistake-list">
            {adverb.mistakes.map((item) => (
              <li className="adv-mistake" key={item.wrong}>
                <p className="adv-mistake-wrong" dir="ltr" lang="de">
                  {item.wrong}
                </p>
                <p className="adv-mistake-right-line">
                  <span className="adv-mistake-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="adv-mistake-right" dir="ltr" lang="de">
                    {item.right}
                  </span>
                </p>
                <p className="adv-mistake-why">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="adv-golden">
          <span className="adv-golden-kicker">قاعدة العمل</span>
          <p>{goldenNote(adverb)}</p>
        </aside>

        <footer className="detail-foot">
          <span>
            {senseCountLabel(adverb.senses.length)} ·{' '}
            {exampleCountLabel(examples)} ·{' '}
            {structureCountLabel(adverb.structures.length)}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
