import { BrandMark } from '../components/BrandMark'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Mood, Tense } from '../lib/grammar'
import { conjugate } from '../lib/grammar'
import type { Verb } from '../lib/types'
import { reflexiveImperative, verbLemma } from '../lib/reflexive'
import { haptic, useSpeaker } from '../lib/speech'
import { coreBridge, verbPrepositions } from '../lib/related'
import { clearVerbFocus, go, peekVerbFocus } from '../lib/route'
import { num } from '../lib/text'
import {
  BookmarkFilledIcon,
  BookmarkIcon,
  ChevronRightIcon,
  SparkIcon,
  SpeakerIcon,
} from '../components/Icons'
import { FormLens } from '../components/FormLens'
import { GermanForm } from '../components/GermanForm'
import { Sheet } from '../components/Sheet'
import { TenseCard } from '../components/TenseCard'

const KIND_LABEL: Record<Verb['kind'], string> = {
  weak: 'فعل ضعيف',
  strong: 'فعل قوي',
  mixed: 'فعل مختلط',
  modal: 'فعل ناقص',
  irregular: 'فعل شاذ',
}

type Props = {
  verb: Verb
  saved: boolean
  /** Where the saved row lives; 'session' means the last write was refused. */
  savedPersistence?: 'device' | 'session'
  onToggleSaved: () => void
  onRetryPersist?: () => boolean | void
  onBack: () => void
}

export function VerbDetail({
  verb,
  saved,
  savedPersistence = 'device',
  onToggleSaved,
  onRetryPersist,
  onBack,
}: Props) {
  const c = useMemo(() => conjugate(verb), [verb])
  const preps = useMemo(() => verbPrepositions(verb), [verb])
  const bridge = useMemo(() => coreBridge('verb', verb.inf), [verb.inf])
  const { supported, speaking, speak } = useSpeaker()
  const lemma = verbLemma(verb)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [lens, setLens] = useState<{ tenseId: string; person: number } | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  // A morphological search result opens the exact tense row it matched.
  // The frame keeps the state update out of the effect body and lets a
  // StrictMode re-run peek at the same request before it is cleared.
  useEffect(() => {
    const focus = peekVerbFocus(verb.inf)
    if (!focus) return
    const frame = requestAnimationFrame(() => {
      clearVerbFocus(verb.inf)
      setLens({ tenseId: focus.tenseId, person: focus.person })
      setSheetOpen(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [verb.inf])

  const total = useMemo(
    () =>
      c.moods.reduce(
        (sum, mood) =>
          sum + mood.tenses.reduce((inner, tense) => inner + tense.forms.length, 0),
        0,
      ) + (c.imperative ? 3 : 0),
    [c],
  )

  const tenseIndex = useMemo(() => {
    const map = new Map<string, { mood: Mood; tense: Tense }>()
    for (const mood of c.moods) {
      for (const tense of mood.tenses) map.set(tense.id, { mood, tense })
    }
    return map
  }, [c])

  const titleSize = useMemo(() => {
    const length = lemma.length
    if (length >= 14) return 31
    if (length >= 11) return 38
    if (length >= 9) return 43
    return 52
  }, [lemma])

  const active = lens ? tenseIndex.get(lens.tenseId) : undefined

  function openLens(tenseId: string, person: number) {
    haptic(6)
    setLens({ tenseId, person })
    setSheetOpen(true)
  }

  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const imperativeRows =
    c.imperative && c.imperativeAr
      ? [
          {
            ar: 'أنت',
            hint: 'غير رسمي',
            de: 'du',
            value: reflexiveImperative(verb, c.imperative.du, 'du'),
            translation: c.imperativeAr.du,
          },
          {
            ar: 'أنتم',
            hint: 'غير رسمي',
            de: 'ihr',
            value: reflexiveImperative(verb, c.imperative.ihr, 'ihr'),
            translation: c.imperativeAr.ihr,
          },
          {
            ar: 'أنتم',
            hint: 'رسمي',
            de: 'Sie',
            value: reflexiveImperative(verb, c.imperative.sie, 'sie'),
            translation: c.imperativeAr.sie,
          },
        ]
      : []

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
            aria-label="رجوع"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {lemma}
          </span>
          <div className="appbar-actions">
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => speak(lemma)}
                aria-label="اسمع نطق الفعل"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
            <button
              type="button"
              className={`icon-btn${saved ? ' is-saved' : ''}`}
              onClick={() => {
                haptic(7)
                onToggleSaved()
              }}
              title={
                saved && savedPersistence === 'session'
                  ? 'محفوظ مؤقتًا لهذه الجلسة فقط'
                  : undefined
              }
              aria-label={
                saved
                  ? savedPersistence === 'session'
                    ? 'إزالة من المحفوظات (محفوظ مؤقتًا لهذه الجلسة)'
                    : 'إزالة من المحفوظات'
                  : 'حفظ الفعل'
              }
              aria-pressed={saved}
            >
              {saved ? (
                <BookmarkFilledIcon size={20} />
              ) : (
                <BookmarkIcon size={20} />
              )}
            </button>
          </div>
        </header>

        <section className="verb-hero">
          <div className="verb-flags">
            <span className={`level level--${verb.level.toLowerCase()}`}>
              {verb.level}
            </span>
            <span className="flag-text">{KIND_LABEL[verb.kind]}</span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">
              المساعد <bdi dir="ltr" lang="de">{verb.aux}</bdi>
            </span>
            {verb.life && <span className="flag-life">للحياة اليومية</span>}
          </div>

          <h1
            className="verb-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {lemma}
          </h1>
          <p className="verb-gloss">{verb.ar}</p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section className="stamm" aria-label="الجذور الثلاثة للفعل">
          <div>
            <span>المصدر</span>
            <strong dir="ltr" lang="de">
              {lemma}
            </strong>
          </div>
          <div>
            <span>الماضي</span>
            <strong dir="ltr" lang="de">
              {c.praeteritum}
            </strong>
          </div>
          <div>
            <span>اسم المفعول</span>
            <strong dir="ltr" lang="de">
              {verb.part2}
            </strong>
          </div>
        </section>

        <section className="panel">
          <span className="panel-kicker">الحالة والاستخدام</span>
          {verb.rektion && (
            <p className="rektion">
              <span>الحالة</span>
              <bdi lang="de">{verb.rektion}</bdi>
            </p>
          )}
          <p className="example-de" dir="ltr" lang="de">
            {verb.ex[0]}
          </p>
          <p className="example-ar">{verb.ex[1]}</p>
          {verb.ex2 && (
            <>
              <p className="example-de example-second" dir="ltr" lang="de">
                {verb.ex2[0]}
              </p>
              <p className="example-ar">{verb.ex2[1]}</p>
            </>
          )}
        </section>

        {verb.senses && verb.senses.length > 0 && (
          <section className="panel verb-senses" aria-label="المعاني والاستعمالات">
            <span className="panel-kicker">المعاني والاستعمالات</span>
            <div className="verb-sense-list">
              {verb.senses.map((sense) => (
                <article className="verb-sense" key={sense.de}>
                  <h3 className="verb-sense-de" dir="ltr" lang="de">
                    {sense.de}
                  </h3>
                  <p className="verb-sense-ar">{sense.ar}</p>
                  {sense.rektion && (
                    <p className="verb-sense-rektion">
                      <bdi dir="ltr" lang="de">{sense.rektion}</bdi>
                    </p>
                  )}
                  <p className="example-de verb-sense-ex" dir="ltr" lang="de">
                    {sense.example[0]}
                  </p>
                  <p className="example-ar">{sense.example[1]}</p>
                  {sense.note && <p className="verb-sense-note">{sense.note}</p>}
                </article>
              ))}
            </div>
          </section>
        )}

        {preps.length > 0 && (
          <section
            className="related-section"
            aria-label="حروف الجر التي يطلبها الفعل"
          >
            <span className="related-kicker">
              هذا الفعل يطلب هذه الحروف
            </span>
            <div className="related-chips">
              {preps.map((prep) => (
                <button
                  key={prep.id}
                  type="button"
                  className="related-chip"
                  onClick={() => go(`/preposition/${prep.id}`)}
                >
                  <bdi dir="ltr" lang="de">
                    {prep.lemma}
                  </bdi>
                  <span>{prep.level}</span>
                </button>
              ))}
            </div>
            <p className="related-copy">
              الحالة والاختصارات وكل ما يفرضه الحرف في صفحته.
            </p>
          </section>
        )}

        {bridge && (
          <button
            type="button"
            className="guide-link related-bridge"
            onClick={() => go(bridge.entryPath)}
          >
            <SparkIcon size={14} />
            <span>{bridge.diff}</span>
          </button>
        )}

        {verb.life && (
          <aside className="life-note">
            <span className="life-kicker">
              <SparkIcon size={13} />
              في ألمانيا
            </span>
            <p>{verb.life}</p>
          </aside>
        )}

        {verb.note && (
          <aside className="lang-note">
            <span className="lang-kicker">ملاحظة لغوية</span>
            <p>{verb.note}</p>
          </aside>
        )}

        <section className="conj">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Konjugation
            </span>
            <h2 className="section-title">تصريف الفعل</h2>
            <p className="section-sub">
              كل الأزمنة، وكل الضمائر الستة، ومعنى عربي لكل صيغة. اضغط على أي
              صيغة لتكبيرها وقراءة تفاصيلها.
            </p>
            <div className="conj-legend" aria-label="دليل الألوان">
              <span>
                <i className="legend-dot legend-dot--aux" aria-hidden="true" />
                المساعد أو البادئة
              </span>
              <span>
                <i className="legend-dot legend-dot--main" aria-hidden="true" />
                الفعل الأساسي
              </span>
              <span>
                <i className="legend-dot legend-dot--ar" aria-hidden="true" />
                الترجمة
              </span>
            </div>
          </div>

          <nav className="jump" aria-label="انتقل إلى قسم">
            {c.moods.map((mood) => (
              <button key={mood.id} type="button" onClick={() => jump(mood.id)}>
                {mood.ar}
              </button>
            ))}
            <button type="button" onClick={() => jump('imperativ')}>
              الأمر
            </button>
          </nav>

          {c.moods.map((mood) => (
            <section className="mood" id={mood.id} key={mood.id}>
              <header className="mood-head">
                <h3>{mood.ar}</h3>
                <span className="mood-de" dir="ltr" lang="de">
                  {mood.name}
                </span>
              </header>
              <p className="mood-desc">{mood.desc}</p>
              <div className="tense-grid">
                {mood.tenses.map((tense) => (
                  <TenseCard
                    key={tense.id}
                    verb={verb}
                    tense={tense}
                    onOpen={(person) => openLens(tense.id, person)}
                  />
                ))}
              </div>
            </section>
          ))}

          <section className="mood" id="imperativ">
            <header className="mood-head">
              <h3>صيغة الأمر</h3>
              <span className="mood-de" dir="ltr" lang="de">
                Imperativ
              </span>
            </header>
            <p className="mood-desc">
              للطلب والأمر. تأتي للضمير du وihr وSie.
            </p>

            {imperativeRows.length > 0 ? (
              <div className="imperative">
                {imperativeRows.map((row) => (
                  <div className="imp-row" key={row.de}>
                    <span className="imp-label">
                      {row.ar}
                      <span className="imp-hint">{row.hint}</span>
                      <bdi dir="ltr" lang="de">
                        {row.de}
                      </bdi>
                    </span>
                    <span className="imp-form">
                      <GermanForm
                        form={row.value}
                        tenseId="imperative"
                        prefix={verb.prefix}
                      />
                    </span>
                    <span className="imp-ar" dir="rtl" lang="ar">
                      {row.translation}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="imperative none">
                <p>
                  الأفعال الناقصة لا تصرّف في صيغة الأمر. للتعبير عن الطلب
                  المؤدّب استخدم مثل: <bdi dir="ltr" lang="de">Kannst du …?</bdi>
                </p>
              </div>
            )}
          </section>
        </section>

        <div className="save-cta">
          <span className="save-cta-icon" aria-hidden="true">
            {saved ? (
              <BookmarkFilledIcon size={22} />
            ) : (
              <BookmarkIcon size={22} />
            )}
          </span>
          <div className="save-cta-copy">
            <strong>
              {saved
                ? savedPersistence === 'session'
                  ? 'في جعبتك مؤقتًا'
                  : 'في جعبتك'
                : 'أضف إلى جعبتك'}
            </strong>
            <p>
              {saved
                ? savedPersistence === 'session'
                  ? 'لم يتمكن المتصفح من الكتابة على الجهاز؛ الحفظ مؤقت لهذه الجلسة فقط.'
                  : 'ستجده في المحفوظات، حتى من دون إنترنت.'
                : 'احفظ الفعل للرجوع إليه في أي وقت.'}
            </p>
            {saved && savedPersistence === 'session' && onRetryPersist && (
              <button
                type="button"
                className="save-cta-retry"
                onClick={() => {
                  haptic(5)
                  onRetryPersist()
                }}
              >
                إعادة المحاولة
              </button>
            )}
          </div>
          <button
            type="button"
            className={`btn ${saved ? 'btn--ghost' : 'btn--ink'}`}
            onClick={() => {
              haptic(7)
              onToggleSaved()
            }}
          >
            {saved ? 'إزالة' : 'حفظ'}
          </button>
        </div>

        <footer className="detail-foot">
          <span>
            {num(total)} صيغة · {num(14)} زمنًا
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>

      {active && lens && (
        <Sheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          label={`${active.tense.ar} — ${lemma}`}
        >
          <FormLens
            verb={verb}
            mood={active.mood}
            tense={active.tense}
            person={lens.person}
            onPerson={(person) =>
              setLens((previous) =>
                previous ? { ...previous, person } : previous,
              )
            }
            onClose={() => setSheetOpen(false)}
          />
        </Sheet>
      )}
    </main>
  )
}
