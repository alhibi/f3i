import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Preposition, PrepGovernment } from '../lib/prepTypes'
import {
  PREP_CASE,
  PREP_DOMAIN,
  caseLine,
  exampleCount,
  exampleCountLabel,
  governmentCountLabel,
  senseCountLabel,
} from '../lib/prepositions'
import { haptic, useSpeaker } from '../lib/speech'
import { prepositionVerbs } from '../lib/related'
import { go } from '../lib/route'
import { num } from '../lib/text'
import { ChevronRightIcon, SpeakerIcon } from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

const KIND_CLASS: Record<PrepGovernment['kind'], string> = {
  فعل: 'verb',
  اسم: 'noun',
  صفة: 'adj',
  تركيب: 'pattern',
}

type Props = {
  prep: Preposition
  onBack: () => void
}

export function PrepositionDetail({ prep, onBack }: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const verbs = useMemo(() => prepositionVerbs(prep).slice(0, 10), [prep])

  const titleSize = useMemo(() => {
    const length = prep.lemma.length
    if (length >= 9) return 44
    if (length >= 7) return 50
    return 58
  }, [prep.lemma])

  const caseInfo = PREP_CASE[prep.group]
  const examples = exampleCount(prep)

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
            aria-label="رجوع إلى حروف الجر"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {prep.lemma}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="preposition" id={prep.id} label={prep.lemma} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => say(prep.lemma)}
                aria-label="اسمع نطق حرف الجر"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="verb-hero prep-hero">
          <div className="verb-flags prep-flags">
            <span className={`level level--${prep.level.toLowerCase()}`}>
              {prep.level}
            </span>
            <span className={`prep-case-pill prep-case-pill--${prep.group}`}>
              {caseInfo.short}
            </span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">حرف جر</span>
          </div>

          <h1
            className="verb-title prep-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {prep.lemma}
          </h1>
          <p className="verb-gloss prep-gloss">{prep.gloss}</p>
          <p className="prep-hero-rule">{caseLine(prep)}</p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section
          className={`prep-case-card prep-case-card--${prep.group}`}
          aria-label="الحالة الإعرابية"
        >
          <div className="prep-case-top">
            <span className={`prep-case-badge prep-case-badge--${prep.group}`}>
              {caseInfo.de}
            </span>
            <span className="prep-case-ar">{caseInfo.ar}</span>
          </div>
          <p className="prep-case-note">{prep.caseNote}</p>

          {prep.wechsel && (
            <div className="prep-wohin">
              <div className="prep-wo-side">
                <span className="prep-wo-tag">Wo؟</span>
                <b>Dativ</b>
                <p className="prep-wo-de" dir="ltr" lang="de">
                  {prep.wechsel.wo.de}
                </p>
                <p className="prep-wo-ar">{prep.wechsel.wo.ar}</p>
              </div>
              <div className="prep-wo-side">
                <span className="prep-wo-tag">Wohin؟</span>
                <b>Akkusativ</b>
                <p className="prep-wo-de" dir="ltr" lang="de">
                  {prep.wechsel.wohin.de}
                </p>
                <p className="prep-wo-ar">{prep.wechsel.wohin.ar}</p>
              </div>
            </div>
          )}

          {prep.contractions && (
            <div className="prep-inline-contractions">
              <span className="prep-inline-label">اختصارات</span>
              {prep.contractions.map((item) => (
                <span className="prep-inline-item" key={item.short}>
                  <bdi dir="ltr" lang="de">
                    {item.short}
                  </bdi>
                  <small dir="ltr" lang="de">
                    {item.full}
                  </small>
                </span>
              ))}
            </div>
          )}
        </section>

        {prep.note && (
          <div className="lang-note prep-lang-note">
            <span className="lang-kicker">ملاحظة لغوية</span>
            <p>{prep.note}</p>
          </div>
        )}

        <section className="prep-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Bedeutungen
            </span>
            <h2 className="section-title">المعاني في الاستعمال</h2>
            <p className="section-sub">
              كل معنى هنا وظيفة أو علاقة، لا ترجمة ثابتة. أضف الحالة والفعل،
              يتضح المعنى.
            </p>
          </div>

          <ol className="prep-sense-list">
            {prep.senses.map((sense, index) => (
              <li className="prep-sense" key={`${sense.domain}-${sense.ar}`}>
                <div className="prep-sense-head">
                  <span
                    className={`prep-domain prep-domain--${sense.domain}`}
                  >
                    {PREP_DOMAIN[sense.domain].ar}
                  </span>
                  <span className="prep-sense-index">{num(index + 1)}</span>
                </div>
                <p className="prep-sense-ar">{sense.ar}</p>
                <p className="prep-sense-de" dir="ltr" lang="de">
                  {sense.de}
                </p>

                <div className="prep-example">
                  <p className="prep-example-de" dir="ltr" lang="de">
                    {sense.example.de}
                  </p>
                  <p className="prep-example-ar">{sense.example.ar}</p>
                </div>

                {sense.compare && (
                  <div className="prep-compare">
                    <span className="prep-compare-label">{sense.compare.label}</span>
                    <p className="prep-compare-de" dir="ltr" lang="de">
                      {sense.compare.de}
                    </p>
                    <p className="prep-compare-ar">{sense.compare.ar}</p>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="prep-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Rektion
            </span>
            <h2 className="section-title">ما يفرض هذا الحرف</h2>
            <p className="section-sub">
              الفعل أو الاسم أو الصفة أو الصيغة الثابتة يحدد الحرف والحالة.
              غيّر الفعل، وقد يتغير الحرف نفسه.
            </p>
          </div>

          <ul className="prep-gov-list">
            {prep.government.map((item) => (
              <li className="prep-gov-row" key={item.pattern}>
                <span className={`prep-kind prep-kind--${KIND_CLASS[item.kind]}`}>
                  {item.kind}
                </span>
                <span className="prep-gov-text">
                  <bdi dir="ltr" lang="de">
                    {item.pattern}
                  </bdi>
                  <span>{item.ar}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {verbs.length > 0 && (
          <section className="prep-section" aria-labelledby="prep-verbs">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Verben
              </span>
              <h2 className="section-title" id="prep-verbs">
                أفعال تطلب هذا الحرف
              </h2>
              <p className="section-sub">
                الحرف لا يأتي وحده: هذه أفعال تحمل «{prep.lemma}» في تعديتها.
                افتح الفعل لترى تصريفه ومثاليه.
              </p>
            </div>
            <div className="pron-related-list">
              {verbs.map((verb) => (
                <button
                  key={verb.inf}
                  type="button"
                  className="pron-related"
                  onClick={() => go(`/verb/${encodeURIComponent(verb.inf)}`)}
                >
                  <span className="pron-related-main">
                    <span className="pron-related-title" dir="ltr" lang="de">
                      {verb.inf}
                    </span>
                    <span className="pron-related-reason">{verb.ar}</span>
                  </span>
                  <ChevronRightIcon size={15} />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="prep-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Abgrenzung
            </span>
            <h2 className="section-title">فروق دقيقة</h2>
            <p className="section-sub">
              الترجمة العربية قد تجمع حرفين تحت كلمة واحدة، لكن لكل واحد علاقة
              مختلفة.
            </p>
          </div>

          <ul className="prep-contrast-list">
            {prep.contrasts.map((item) => (
              <li className="prep-contrast" key={item.other}>
                <span className="prep-contrast-other" dir="ltr" lang="de">
                  {item.other}
                </span>
                <p>{item.diff}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="prep-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Typische Fehler
            </span>
            <h2 className="section-title">أخطاء شائعة</h2>
            <p className="section-sub">
              الخطأ غالبًا في الحالة أو في اختيار الحرف الذي يفرضه الفعل، لا في
              الترجمة وحدها.
            </p>
          </div>

          <ul className="prep-mistake-list">
            {prep.mistakes.map((item) => (
              <li className="prep-mistake" key={item.wrong}>
                <p className="prep-mistake-wrong" dir="ltr" lang="de">
                  {item.wrong}
                </p>
                <p className="prep-mistake-right-line">
                  <span className="prep-mistake-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="prep-mistake-right" dir="ltr" lang="de">
                    {item.right}
                  </span>
                </p>
                <p className="prep-mistake-why">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="prep-golden-note">
          <span className="prep-golden-kicker">قاعدة العمل</span>
          <p>
            لا تترجم <bdi dir="ltr" lang="de">{prep.lemma}</bdi> إلى كلمة عربية
            واحدة. اقرأ الفعل، والحالة، والعلاقة التي يبنيها المتكلم.
          </p>
        </aside>

        <footer className="detail-foot">
          <span>
            {senseCountLabel(prep.senses.length)} · {exampleCountLabel(examples)}{' '}
            · {governmentCountLabel(prep.government.length)}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
