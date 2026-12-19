import { BrandMark } from '../components/BrandMark'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import type { ArticleCategory } from '../lib/articleTypes'
import {
  exampleCount,
  exampleCountLabel,
  tableCountLabel,
} from '../lib/articles'
import { haptic, useSpeaker } from '../lib/speech'
import { go } from '../lib/route'
import { DeclensionTable } from '../components/DeclensionTable'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LayersIcon,
  SpeakerIcon,
} from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  category: ArticleCategory
  onBack: () => void
}

export function ArtikelDetail({ category, onBack }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const { supported, speaking, speak } = useSpeaker()

  const titleSize = useMemo(() => {
    const length = category.de.length
    if (length >= 26) return 22
    if (length >= 20) return 26
    if (length >= 16) return 30
    if (length >= 11) return 35
    return 42
  }, [category.de])

  const examples = exampleCount(category)

  return (
    <main
      className={`screen screen--detail screen--pronoun-detail art--${category.id}`}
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
            aria-label="رجوع إلى الأدوات"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {category.de}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="article" id={category.id} label={category.de} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => speak(category.de)}
                aria-label="اسمع الأداة"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className={`verb-hero pron-hero art--${category.id}`}>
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
            <div className="pron-fact">
              <dt>متى نستخدمها؟</dt>
              <dd>{category.use}</dd>
            </div>
          </dl>

          <div className="pron-boundary">
            <span className="pron-boundary-kicker">أداة أم ضمير؟</span>
            <p>{category.pronoun.reason}</p>
          </div>
        </section>

        <button
          type="button"
          className={`pron-article-bridge art--${category.id}`}
          onClick={() => go(`/pronoun/${category.pronoun.kind}`)}
        >
          <span className="pron-article-bridge-main">
            <span className="pron-article-bridge-kicker">القسم المرتبط</span>
            <span className="pron-article-bridge-title">
              {category.pronoun.title}
            </span>
            <span className="pron-article-bridge-copy">
              {category.id === 'zero'
                ? 'عندما يختفي الاسم بعد kein/mein/… يعمل الضمير وحده. الجداول المنفصلة وحدود الاستخدام هناك.'
                : 'الكلمة نفسها قد تعمل ضميراً إذا لم يتبعها اسم. الجداول المنفصلة وحدود الاستخدام هناك.'}
            </span>
          </span>
          <span className="pron-article-bridge-icon" aria-hidden="true">
            <LayersIcon size={17} />
          </span>
          <ChevronLeftIcon size={15} className="pron-article-bridge-arrow" />
        </button>

        <section className="pron-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Tabellen
            </span>
            <h2 className="section-title">الجداول</h2>
            <p className="section-sub">
              اقرأ العمود أولاً: الجنس والعدد. ثم ابحث عن الصف: الحالة. ولا
              تفصل الأداة عن الاسم الذي يحددها.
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
              كل مثال يبرز قراراً واحداً: الحالة، أو الجنس والعدد، أو الفرق بين
              التنكير والتعريف، أو أثر الأداة في المعنى.
            </p>
          </div>

          <ol className="pron-example-list">
            {category.examples.map((example, index) => (
              <li className="pron-example" key={`${example.de}-${index}`}>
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
              والدرجة في التعريف يفرّقان بينهما.
            </p>
          </div>

          <ul className="pron-contrast-list">
            {category.contrasts.map((contrast) => (
              <li className="pron-contrast" key={contrast.other}>
                <span className="pron-contrast-other" dir="ltr" lang="de">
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
              الخطأ غالباً في الحالة أو في جنس الاسم، لا في الأداة وحدها. اقرأ
              التصحيح مع السبب.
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
