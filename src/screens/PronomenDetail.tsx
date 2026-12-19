import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import type { PronounCategory } from '../lib/pronounTypes'
import { getPronounCategory } from '../data/pronouns'
import {
  exampleCount,
  exampleCountLabel,
  tableCountLabel,
} from '../lib/pronouns'
import { haptic, useSpeaker } from '../lib/speech'
import { go } from '../lib/route'
import { DeclensionTable } from '../components/DeclensionTable'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  InfoIcon,
  SpeakerIcon,
} from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  category: PronounCategory
  onBack: () => void
}

export function PronomenDetail({ category, onBack }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const { supported, speaking, speak } = useSpeaker()

  const titleSize = useMemo(() => {
    const length = category.de.length
    if (length >= 22) return 25
    if (length >= 17) return 29
    if (length >= 13) return 34
    if (length >= 9) return 40
    return 46
  }, [category.de])

  const examples = exampleCount(category)

  return (
    <main
      className={`screen screen--detail screen--pronoun-detail pron--${category.id}`}
    >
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
            aria-label="رجوع إلى الضمائر"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {category.de}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="pronoun" id={category.id} label={category.de} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => speak(category.de)}
                aria-label="اسمع الضمير"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className={`verb-hero pron-hero pron--${category.id}`}>
          <div className="verb-flags pron-flags">
            <span className={`level level--${category.level.toLowerCase()}`}>
              {category.level}
            </span>
            <span className="pron-pill">{category.short}</span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">
              {tableCountLabel(category.tables.length)} ·{' '}
              {exampleCountLabel(examples)}
            </span>
          </div>

          <h1
            className="verb-title pron-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {category.de}
          </h1>
          <p className="verb-gloss pron-gloss">{category.ar}</p>
          <p className="pron-gloss-sub">{category.gloss}</p>

          <div className="pron-core">
            <span className="pron-core-kicker">القاعدة المفتاحية</span>
            <p>{category.core}</p>
          </div>

          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section className="pron-function" aria-label="الوظيفة والقواعد">
          <div className="pron-function-head">
            <span className="pron-pill">{category.short}</span>
            <span className="pron-function-de" dir="ltr" lang="de">
              {category.de}
            </span>
          </div>

          <dl className="pron-facts">
            <div className="pron-fact">
              <dt>الوظيفة</dt>
              <dd>{category.job}</dd>
            </div>
            <div className="pron-fact">
              <dt>اختيار الحالة</dt>
              <dd>{category.caseLogic}</dd>
            </div>
            <div className="pron-fact">
              <dt>الجنس والعدد</dt>
              <dd>{category.agreement}</dd>
            </div>
            <div className="pron-fact">
              <dt>الموقع</dt>
              <dd>{category.position}</dd>
            </div>
          </dl>

          {category.determinerBoundary && (
            <div className="pron-boundary">
              <span className="pron-boundary-kicker">الضمير أم الأداة؟</span>
              <p>{category.determinerBoundary}</p>
            </div>
          )}
        </section>

        {category.articleLink && (
          <button
            type="button"
            className={`pron-article-bridge pron--${category.id}`}
            onClick={() => go('/articles')}
          >
            <span className="pron-article-bridge-main">
              <span className="pron-article-bridge-kicker">
                القسم المرتبط
              </span>
              <span className="pron-article-bridge-title">
                الأدوات والمحددات
              </span>
              <span className="pron-article-bridge-copy">
                {category.articleLink}
              </span>
            </span>
            <span className="pron-article-bridge-icon" aria-hidden="true">
              <InfoIcon size={17} />
            </span>
            <ChevronLeftIcon size={15} className="pron-article-bridge-arrow" />
          </button>
        )}

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Tabellen
            </span>
            <h2 className="section-title">الجداول</h2>
            <p className="section-sub">
              اقرأ العمود أولاً: الحالة. ثم ابحث عن الجنس والعدد. الجدول يختصر
              القاعدة، لكن المثال يثبتها في جملة.
            </p>
          </div>

          <div className="pron-tables">
            {category.tables.map((table) => (
              <DeclensionTable key={table.id} table={table} />
            ))}
          </div>
        </section>

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Beispiele
            </span>
            <h2 className="section-title">أمثلة في سياق</h2>
            <p className="section-sub">
              كل مثال يبرز قراراً واحداً: الحالة، أو مطابقة الجنس والعدد، أو
              المرجع، أو درجة الرسمية. الترجمة تحفظ الشخص والمرجع، لا الشكل
              الإعرابي وحده.
            </p>
          </div>

          <ol className="pron-example-list">
            {category.examples.map((example, index) => (
              <li
                className="pron-example"
                key={`${example.de}-${index}`}
              >
                <div className="pron-example-top">
                  <span className="pron-example-index">{index + 1}</span>
                  <span className="pron-example-focus">{example.focus}</span>
                </div>
                <div className="pron-example-speak">
                  <p className="pron-example-de" dir="ltr" lang="de">
                    {example.de}
                  </p>
                  {supported && (
                    <button
                      type="button"
                      className="adj-say adj-say--sm"
                      onClick={() => {
                        haptic(4)
                        speak(example.de)
                      }}
                      aria-label={`اسمع: ${example.de}`}
                    >
                      <SpeakerIcon size={14} />
                    </button>
                  )}
                </div>
                <p className="pron-example-ar">{example.ar}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Abgrenzung
            </span>
            <h2 className="section-title">فروق دقيقة</h2>
            <p className="section-sub">
              الترجمة العربية قد تجمع شكلين تحت كلمة واحدة، لكن الوظيفة
              والمرجع يفرّقان بينهما.
            </p>
          </div>

          <ul className="pron-contrast-list">
            {category.contrasts.map((contrast) => (
              <li className="pron-contrast" key={contrast.other}>
                <span
                  className="pron-contrast-other"
                  dir="ltr"
                  lang="de"
                >
                  {contrast.other}
                </span>
                <p className="pron-contrast-diff">{contrast.diff}</p>
                {contrast.example && (
                  <div className="pron-contrast-example">
                    <p
                      className="pron-contrast-example-de"
                      dir="ltr"
                      lang="de"
                    >
                      {contrast.example.de}
                    </p>
                    <p className="pron-contrast-example-ar">
                      {contrast.example.ar}
                    </p>
                    <p className="pron-contrast-example-focus">
                      {contrast.example.focus}
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Typische Fehler
            </span>
            <h2 className="section-title">أخطاء شائعة</h2>
            <p className="section-sub">
              الخطأ غالباً في الحالة أو في مطابقة المرجع، لا في المعنى وحده.
            </p>
          </div>

          <ul className="pron-mistake-list">
            {category.mistakes.map((mistake) => (
              <li className="pron-mistake" key={mistake.wrong}>
                <p className="pron-mistake-wrong" dir="ltr" lang="de">
                  {mistake.wrong}
                </p>
                <p className="pron-mistake-right-line">
                  <span className="pron-mistake-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span
                    className="pron-mistake-right"
                    dir="ltr"
                    lang="de"
                  >
                    {mistake.right}
                  </span>
                </p>
                <p className="pron-mistake-why">{mistake.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pron-section" aria-labelledby="pron-adverb-bridge">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              da(r)- / wo(r)-
            </span>
            <h2 className="section-title" id="pron-adverb-bridge">
              الضمير يصبح ظرفًا
            </h2>
            <p className="section-sub">
              «darauf» و«worauf» هما الوجه الآخر لضمير مع حرف جر. عندما يكون
              المرجع شيئًا لا شخصًا، تختار الألمانية الظرف الضميري بدل ضمير +
              حرف.
            </p>
          </div>
          <div className="pron-related-list">
            {['darauf', 'womit', 'worueber'].map((id) => (
              <button
                key={id}
                type="button"
                className="pron-related"
                onClick={() => go(`/adverb/${id}`)}
              >
                <span className="pron-related-main">
                  <span className="pron-related-title" dir="ltr" lang="de">
                    {id === 'worueber' ? 'worüber' : id}
                  </span>
                  <span className="pron-related-reason">
                    {id === 'darauf'
                      ? 'إشارة إلى شيء سبق، لا إلى شخص.'
                      : 'سؤال عن شيء بحرف جر، لا عن شخص.'}
                  </span>
                </span>
                <ChevronLeftIcon size={15} />
              </button>
            ))}
          </div>
        </section>

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Nachbarn
            </span>
            <h2 className="section-title">عائلات قريبة</h2>
            <p className="section-sub">
              الضمائر تتقاطع؛ هذه أقرب العائلات إلى الباب الذي تقرأه.
            </p>
          </div>

          <div className="pron-related-list">
            {category.related.map((item) => {
              const related = getPronounCategory(item.kind)
              if (!related) return null
              return (
                <button
                  type="button"
                  className={`pron-related pron--${related.id}`}
                  key={item.kind}
                  onClick={() => go(`/pronoun/${related.id}`)}
                >
                  <span className="pron-related-main">
                    <span className="pron-related-title">{related.ar}</span>
                    <span className="pron-related-reason">{item.reason}</span>
                  </span>
                  <ChevronLeftIcon size={15} />
                </button>
              )
            })}
          </div>
        </section>

        <footer className="detail-foot">
          <span>
            {exampleCountLabel(examples)} ·{' '}
            {tableCountLabel(category.tables.length)} · {category.level}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
