import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Conjunction } from '../lib/conjunctionTypes'
import {
  CONJUNCTION_KIND_META,
  CONJUNCTION_RELATION_META,
  contrastCountLabel,
  exampleCount,
  exampleCountLabel,
  goldenRule,
} from '../lib/conjunctions'
import { haptic, useSpeaker } from '../lib/speech'
import { ChevronRightIcon, SpeakerIcon } from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  conjunction: Conjunction
  onBack: () => void
}

export function KonjunktionDetail({ conjunction, onBack }: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  const titleSize = useMemo(() => {
    const length = conjunction.lemma.length
    if (length >= 24) return 26
    if (length >= 18) return 30
    if (length >= 12) return 34
    if (length >= 8) return 42
    return 56
  }, [conjunction.lemma])

  const kind = CONJUNCTION_KIND_META[conjunction.kind]
  const relation = CONJUNCTION_RELATION_META[conjunction.relation]
  const examples = exampleCount(conjunction)

  function say(text: string) {
    haptic(5)
    speak(text.replace(/\s*…\s*/g, ', '))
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
            aria-label="رجوع إلى أدوات الربط"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {conjunction.lemma}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="conjunction" id={conjunction.id} label={conjunction.lemma} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => say(conjunction.lemma)}
                aria-label="اسمع نطق الأداة"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="verb-hero konj-hero">
          <div className="verb-flags konj-flags">
            <span
              className={`level level--${conjunction.level.toLowerCase()}`}
            >
              {conjunction.level}
            </span>
            <span
              className={`konj-kind-pill konj-kind-pill--${conjunction.kind}`}
            >
              {kind.short}
            </span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">{relation.ar}</span>
          </div>

          <h1
            className="verb-title konj-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {conjunction.lemma}
          </h1>
          <p className="verb-gloss konj-gloss">{conjunction.gloss}</p>
          <p className="konj-hero-family">
            {kind.de} · {kind.ar}
          </p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section
          className={`konj-effect konj-effect--${conjunction.kind}`}
          aria-label="الوظيفة والعلاقة وترتيب الفعل والترقيم"
        >
          <div className="konj-effect-head">
            <span className="konj-class-badge">{kind.short}</span>
            <span className="konj-effect-de" dir="ltr" lang="de">
              {kind.de}
            </span>
          </div>

          <dl className="konj-effect-list">
            <div className="konj-effect-row">
              <dt>الوظيفة</dt>
              <dd>{conjunction.job}</dd>
            </div>
            <div className="konj-effect-row">
              <dt>العلاقة المنطقية</dt>
              <dd>{conjunction.logic}</dd>
            </div>
            <div className="konj-effect-row">
              <dt>ترتيب الفعل</dt>
              <dd>{conjunction.order}</dd>
            </div>
            <div className="konj-effect-row">
              <dt>الترقيم</dt>
              <dd>{conjunction.punctuation}</dd>
            </div>
          </dl>

          {conjunction.pattern && (
            <div className="konj-pattern">
              <span className="konj-pattern-kicker">البنية الكاملة</span>
              <p className="konj-pattern-de" dir="auto">
                {conjunction.pattern}
              </p>
              {conjunction.parts && (
                <div className="konj-parts" dir="ltr" lang="de">
                  <span className="konj-part">{conjunction.parts[0]}</span>
                  <span className="konj-part-plus" aria-hidden="true">
                    +
                  </span>
                  <span className="konj-part">{conjunction.parts[1]}</span>
                </div>
              )}
            </div>
          )}

          <p className="konj-class-note">
            {conjunction.kind === 'double'
              ? 'النصفان يعملان معًا. لا تحكم على التركيب من نصف واحد.'
              : conjunction.kind === 'adverbial'
                ? 'ظرف ربط لا أداة ربط: موقعه متحرك، لكنه يقلب ترتيب الفعل عند التصدّر.'
                : conjunction.kind === 'subordinating'
                  ? 'الجملة التابعة لا تقف وحدها؛ تحتاج رئيسية، والفعل المصرّف في نهايتها.'
                  : 'الأداة العاطفة لا تشغل موقعًا ولا تغيّر ترتيب الفعل؛ وظيفتها الربط وحده.'}
          </p>
        </section>

        {conjunction.note && (
          <div className="lang-note konj-lang-note">
            <span className="lang-kicker">ملاحظة لغوية</span>
            <p>{conjunction.note}</p>
          </div>
        )}

        <section className="konj-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Beispiele
            </span>
            <h2 className="section-title">أمثلة في سياق</h2>
            <p className="section-sub">
              اقرأ موضع الفعل قبل الترجمة. الترجمة العربية تحفظ العلاقة، لكنها
              لا تُظهر دائمًا موضع الفعل الألماني.
            </p>
          </div>

          <ol className="konj-example-list">
            {conjunction.examples.map((example, index) => (
              <li
                className="konj-example"
                key={`${example.de}-${index}`}
              >
                <div className="konj-example-top">
                  <span className="konj-example-index">{index + 1}</span>
                  <span className="konj-example-order">{example.order}</span>
                </div>
                <p className="konj-example-de" dir="ltr" lang="de">
                  {example.de}
                </p>
                <p className="konj-example-ar">{example.ar}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="konj-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Abgrenzung
            </span>
            <h2 className="section-title">فروق دقيقة</h2>
            <p className="section-sub">
              الترجمة العربية قد تجمع أداتين تحت معنى واحد، لكن لكل واحدة
              ترتيبها وترقيمها.
            </p>
          </div>

          <ul className="konj-contrast-list">
            {conjunction.contrasts.map((item) => (
              <li className="konj-contrast" key={item.other}>
                <span className="konj-contrast-other" dir="ltr" lang="de">
                  {item.other}
                </span>
                <p className="konj-contrast-diff">{item.diff}</p>
                {item.example && (
                  <div className="konj-contrast-example">
                    <p
                      className="konj-contrast-example-de"
                      dir="ltr"
                      lang="de"
                    >
                      {item.example.de}
                    </p>
                    <p className="konj-contrast-example-ar">
                      {item.example.ar}
                    </p>
                    <p className="konj-contrast-example-order">
                      {item.example.order}
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="konj-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Typische Fehler
            </span>
            <h2 className="section-title">أخطاء شائعة</h2>
            <p className="section-sub">
              الخطأ غالبًا في موضع الفعل أو في اختيار الأداة، لا في الترجمة
              وحدها.
            </p>
          </div>

          <ul className="konj-mistake-list">
            {conjunction.mistakes.map((item) => (
              <li className="konj-mistake" key={item.wrong}>
                <p className="konj-mistake-wrong" dir="ltr" lang="de">
                  {item.wrong}
                </p>
                <p className="konj-mistake-right-line">
                  <span className="konj-mistake-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span
                    className="konj-mistake-right"
                    dir="ltr"
                    lang="de"
                  >
                    {item.right}
                  </span>
                </p>
                <p className="konj-mistake-why">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="konj-golden">
          <span className="konj-golden-kicker">قاعدة العمل</span>
          <p>{goldenRule(conjunction)}</p>
        </aside>

        <footer className="detail-foot">
          <span>
            {exampleCountLabel(examples)} ·{' '}
            {contrastCountLabel(conjunction.contrasts.length)} ·{' '}
            {conjunction.level}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
