import { useEffect, useRef, useState } from 'react'
import {
  CARD_EDITIONS,
  CARD_FINISHES,
  CARD_LAYOUTS,
  CARD_LEVELS,
  CARD_LIMITS,
  CARD_METALS,
  CARD_MOTIFS,
  CARD_THEMES,
  CARD_TYPE_STYLES,
  FAVORITE_WORD_IDEAS,
  LEVEL_LABELS,
  ROLE_IDEAS,
  capCardText,
  cardYearOptions,
  hasDraftName,
  type CardLevel,
  type IdCardData,
} from '../lib/idCard'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'
import { ChevronLeftIcon, ChevronRightIcon, SparkIcon } from './Icons'
import { CardMotif, IdCardStage } from './IdCard'

const STEPS = [
  { id: 'identity', label: 'الهوية' },
  { id: 'german', label: 'الألمانية' },
  { id: 'material', label: 'المادة' },
  { id: 'issue', label: 'الإصدار' },
] as const

type ToggleKey = 'showLevel' | 'showCity' | 'showFavoriteWord' | 'showMotto'

const TOGGLES: ReadonlyArray<{
  key: ToggleKey
  label: string
  hint: string
}> = [
  { key: 'showLevel', label: 'المستوى', hint: 'رمز A1–C2 على البطاقة.' },
  { key: 'showCity', label: 'المدينة', hint: 'المدينة التي تكتبها في الهوية.' },
  { key: 'showFavoriteWord', label: 'الكلمة المفضلة', hint: 'كلمتك الألمانية في الزاوية.' },
  { key: 'showMotto', label: 'الشعار', hint: 'سطرك القصير تحت الاسم.' },
]

type Props = {
  data: IdCardData
  serial: string
  issued: boolean
  onChange: (patch: Partial<IdCardData>) => void
  onBack: () => void
  onIssue: () => void
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export function CardStudio({
  data,
  serial,
  issued,
  onChange,
  onBack,
  onIssue,
}: Props) {
  const [step, setStep] = useState(0)
  const [needName, setNeedName] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const movedRef = useRef(false)
  const years = cardYearOptions()
  if (!years.includes(data.since)) years.unshift(data.since)

  // Opening the studio moves keyboard focus to its heading (the invite button
  // that opened it unmounts, so focus would otherwise fall back to <body>).
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!movedRef.current) return
    movedRef.current = false
    const panel = panelRef.current
    const scroller = panel?.closest<HTMLElement>('.today-scroll')
    if (panel && scroller) {
      // Scroll the Today column only (never scrollIntoView, which would also
      // scroll the overflow-hidden app frame). The preview card sticks to the
      // top of the column, so the new step must clear its height.
      const sticky = (previewRef.current?.offsetHeight ?? 0) + 12
      const top =
        panel.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop -
        sticky
      scroller.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }
    titleRef.current?.focus({ preventScroll: true })
  }, [step])

  function pick(patch: Partial<IdCardData>) {
    haptic(5)
    onChange(patch)
  }

  function goTo(next: number) {
    const safe = Math.max(0, Math.min(STEPS.length - 1, next))
    if (safe === step) return
    movedRef.current = true
    haptic(6)
    setStep(safe)
  }

  const canIssue = hasDraftName(data)
  const stepTitle = STEPS[step]

  return (
    <div className="card-studio">
      <div className="card-studio__bar">
        <button
          type="button"
          className="icon-btn card-studio__back"
          onClick={() => {
            // An issued card must keep a name: stay in the studio and point to
            // the name field until one is written, or the user resets the card.
            if (issued && !canIssue) {
              setNeedName(true)
              if (step !== 0) goTo(0)
              else document.getElementById('card-name')?.focus()
              return
            }
            onBack()
          }}
          aria-label="العودة إلى البطاقة"
        >
          <ChevronRightIcon size={20} />
        </button>
        <div className="card-studio__bar-text">
          <span className="eyebrow">K3 · أتيليه البطاقة</span>
          <h2 className="card-studio__heading">أتيليه البطاقة</h2>
        </div>
        <span className="card-studio__count">
          الخطوة {num(step + 1)} من {num(STEPS.length)}
        </span>
      </div>

      <div className="card-studio__preview" ref={previewRef}>
        <IdCardStage data={data} serial={serial} decorative />
      </div>

      <nav className="card-studio__rail" aria-label="خطوات التخصيص">
        {STEPS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`card-step${index === step ? ' is-active' : ''}${index < step ? ' is-done' : ''}`}
            aria-current={index === step ? 'step' : undefined}
            onClick={() => goTo(index)}
          >
            <span className="card-step__num" aria-hidden="true">
              {num(index + 1)}
            </span>
            <span className="card-step__label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="card-studio__step" key={step} ref={panelRef}>
        <h3 className="card-studio__title" ref={titleRef} tabIndex={-1}>
          <span className="card-studio__title-step">{stepTitle.label}</span>
          {step === 0 && 'من أنت؟'}
          {step === 1 && 'ألمانيتك'}
          {step === 2 && 'مادة البطاقة'}
          {step === 3 && 'اللمسة الأخيرة'}
        </h3>

        {needName && issued && !canIssue && (
          <p className="card-studio__need" role="alert">
            البطاقة الصادرة تحتاج اسمًا. اكتب الاسم من جديد، أو احذف البطاقة
            من صفحة البطاقة وابدأ من جديد.
          </p>
        )}

        {step === 0 && (
          <div className="card-fields">
            <div className="card-field">
              <label className="card-field__label" htmlFor="card-name">
                الاسم
                <span className="card-field__req">مطلوب</span>
              </label>
              <input
                id="card-name"
                type="text"
                className="card-input"
                value={data.name}
                onChange={(event) => {
                  const next = capCardText(event.target.value, CARD_LIMITS.name)
                  if (next.trim()) setNeedName(false)
                  onChange({ name: next })
                }}
                placeholder="مثال: ليان"
                dir="auto"
                autoComplete="name"
                enterKeyHint="next"
                maxLength={CARD_LIMITS.name}
              />
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-latin">
                الاسم بالحروف اللاتينية
                <span>اختياري</span>
              </label>
              <input
                id="card-latin"
                type="text"
                className="card-input card-input--latin"
                value={data.latinName}
                onChange={(event) =>
                  onChange({
                    latinName: capCardText(event.target.value, CARD_LIMITS.latinName),
                  })
                }
                placeholder="Layan"
                dir="ltr"
                lang="de"
                autoCapitalize="words"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                maxLength={CARD_LIMITS.latinName}
                aria-describedby="card-latin-hint"
              />
              <p className="card-field__hint" id="card-latin-hint">
                يُطبع بحروف صغيرة متباعدة، كما على البطاقات الفاخرة.
              </p>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-role">
                الدور أو اللقب
                <span>اختياري</span>
              </label>
              <input
                id="card-role"
                type="text"
                className="card-input"
                value={data.role}
                onChange={(event) =>
                  onChange({ role: capCardText(event.target.value, CARD_LIMITS.role) })
                }
                placeholder="متعلّم ألمانية، طبيب، مهندس…"
                dir="auto"
                maxLength={CARD_LIMITS.role}
              />
              <div className="mini-chips" role="group" aria-label="ألقاب مقترحة">
                {ROLE_IDEAS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    className={`mini-chip${data.role === idea ? ' is-active' : ''}`}
                    aria-pressed={data.role === idea}
                    onClick={() =>
                      pick({ role: data.role === idea ? '' : idea })
                    }
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-city">
                المدينة
                <span>اختياري</span>
              </label>
              <input
                id="card-city"
                type="text"
                className="card-input"
                value={data.city}
                onChange={(event) =>
                  onChange({ city: capCardText(event.target.value, CARD_LIMITS.city) })
                }
                placeholder="برلين"
                dir="auto"
                autoComplete="address-level2"
                maxLength={CARD_LIMITS.city}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="card-fields">
            <div className="card-field">
              <span className="card-field__label" id="card-level-label">
                مستواك في الألمانية
              </span>
              <div
                className="level-grid"
                role="group"
                aria-labelledby="card-level-label"
              >
                {CARD_LEVELS.map((level: CardLevel) => (
                  <button
                    key={level}
                    type="button"
                    className="level-option"
                    aria-pressed={data.level === level}
                    onClick={() => pick({ level })}
                  >
                    <b dir="ltr">{level}</b>
                    <span>{LEVEL_LABELS[level]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-since">
                تعلّم الألمانية منذ
              </label>
              <div className="select-wrap">
                <select
                  id="card-since"
                  className="card-input card-select"
                  value={data.since}
                  onChange={(event) =>
                    pick({ since: Number(event.target.value) })
                  }
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {num(year)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-word">
                كلمتك الألمانية المفضلة
                <span>اختياري</span>
              </label>
              <input
                id="card-word"
                type="text"
                className="card-input card-input--latin"
                value={data.favoriteWord}
                onChange={(event) =>
                  onChange({
                    favoriteWord: capCardText(
                      event.target.value,
                      CARD_LIMITS.favoriteWord,
                    ),
                  })
                }
                placeholder="Fernweh"
                dir="ltr"
                lang="de"
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                maxLength={CARD_LIMITS.favoriteWord}
              />
              <div className="mini-chips" role="group" aria-label="كلمات ألمانية مقترحة">
                {FAVORITE_WORD_IDEAS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    className={`mini-chip mini-chip--de${data.favoriteWord === idea ? ' is-active' : ''}`}
                    dir="ltr"
                    lang="de"
                    aria-pressed={data.favoriteWord === idea}
                    onClick={() =>
                      pick({ favoriteWord: data.favoriteWord === idea ? '' : idea })
                    }
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-motto">
                شعارك
                <span>اختياري</span>
              </label>
              <input
                id="card-motto"
                type="text"
                className="card-input"
                value={data.motto}
                onChange={(event) =>
                  onChange({ motto: capCardText(event.target.value, CARD_LIMITS.motto) })
                }
                placeholder="كلمة كل يوم تقرّبني من ألمانيا"
                dir="auto"
                maxLength={CARD_LIMITS.motto}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card-fields">
            <div className="card-field">
              <span className="card-field__label" id="card-theme-label">
                اللون
              </span>
              <div
                className="theme-grid"
                role="group"
                aria-labelledby="card-theme-label"
              >
                {CARD_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    className="theme-option"
                    data-card-theme={theme.id}
                    aria-pressed={data.theme === theme.id}
                    onClick={() => pick({ theme: theme.id })}
                  >
                    <span className="theme-option__swatch" aria-hidden="true" />
                    <span className="theme-option__text">
                      <b>{theme.ar}</b>
                      <i lang="de" dir="ltr">
                        {theme.de}
                      </i>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-metal-label">
                المعدن
              </span>
              <div
                className="metal-grid"
                role="group"
                aria-labelledby="card-metal-label"
              >
                {CARD_METALS.map((metal) => (
                  <button
                    key={metal.id}
                    type="button"
                    className="metal-option"
                    aria-pressed={data.metal === metal.id}
                    onClick={() => pick({ metal: metal.id })}
                  >
                    <span
                      className="metal-option__dot"
                      data-card-metal={metal.id}
                      aria-hidden="true"
                    />
                    <span className="metal-option__label">{metal.ar}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-finish-label">
                اللمسة
              </span>
              <div
                className="segmented-row"
                role="group"
                aria-labelledby="card-finish-label"
              >
                {CARD_FINISHES.map((finish) => (
                  <button
                    key={finish.id}
                    type="button"
                    className="segment-option"
                    aria-pressed={data.finish === finish.id}
                    onClick={() => pick({ finish: finish.id })}
                  >
                    <b>{finish.ar}</b>
                    <i lang="de" dir="ltr">
                      {finish.de}
                    </i>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-layout-label">
                التكوين
              </span>
              <div
                className="layout-grid"
                role="group"
                aria-labelledby="card-layout-label"
              >
                {CARD_LAYOUTS.map((layout) => (
                  <button
                    key={layout.id}
                    type="button"
                    className="layout-option"
                    aria-pressed={data.layout === layout.id}
                    onClick={() => pick({ layout: layout.id })}
                  >
                    <span
                      className={`layout-demo layout-demo--${layout.id}`}
                      aria-hidden="true"
                    >
                      <i />
                      <i />
                      <i />
                    </span>
                    <b>{layout.ar}</b>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-type-label">
                الخط
              </span>
              <div
                className="type-grid"
                role="group"
                aria-labelledby="card-type-label"
              >
                {CARD_TYPE_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    className="type-option"
                    aria-pressed={data.typeStyle === style.id}
                    onClick={() => pick({ typeStyle: style.id })}
                  >
                    <span
                      className="type-option__sample"
                      data-type-style={style.id}
                      aria-hidden="true"
                    >
                      ألمانية
                    </span>
                    <span className="type-option__text">
                      <b>{style.ar}</b>
                      <i>{style.hint}</i>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-motif-label">
                النقش
              </span>
              <div
                className="motif-grid"
                role="group"
                aria-labelledby="card-motif-label"
              >
                {CARD_MOTIFS.map((motif) => (
                  <button
                    key={motif.id}
                    type="button"
                    className="motif-option"
                    aria-pressed={data.motif === motif.id}
                    onClick={() => pick({ motif: motif.id })}
                  >
                    <span className="motif-option__glyph" aria-hidden="true">
                      <CardMotif id={motif.id} />
                    </span>
                    <span className="motif-option__label">{motif.ar}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card-fields">
            <div className="card-field">
              <span className="card-field__label" id="card-edition-label">
                الإصدار
              </span>
              <div
                className="edition-list"
                role="group"
                aria-labelledby="card-edition-label"
              >
                {CARD_EDITIONS.map((edition) => (
                  <button
                    key={edition.id}
                    type="button"
                    className="edition-option"
                    aria-pressed={data.edition === edition.id}
                    onClick={() => pick({ edition: edition.id })}
                  >
                    <span className="edition-option__de" lang="de" dir="ltr">
                      {edition.de}
                    </span>
                    <span className="edition-option__text">
                      <b>{edition.ar}</b>
                      <i>{edition.note}</i>
                    </span>
                    <span className="edition-option__tick" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div className="card-field">
              <label className="card-field__label" htmlFor="card-backnote">
                رسالة على ظهر البطاقة
                <span>اختياري</span>
              </label>
              <input
                id="card-backnote"
                type="text"
                className="card-input"
                value={data.backNote}
                onChange={(event) =>
                  onChange({
                    backNote: capCardText(event.target.value, CARD_LIMITS.backNote),
                  })
                }
                placeholder="الجمال في التفاصيل، واللغة في التكرار."
                dir="auto"
                maxLength={CARD_LIMITS.backNote}
              />
            </div>

            <div className="card-field">
              <span className="card-field__label" id="card-toggles-label">
                ما يظهر على البطاقة
              </span>
              <div
                className="toggle-list"
                role="group"
                aria-labelledby="card-toggles-label"
              >
                {TOGGLES.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="switch"
                    aria-checked={data[item.key]}
                    className="toggle-row"
                    onClick={() => pick({ [item.key]: !data[item.key] })}
                  >
                    <span className="toggle-row__text">
                      <b>{item.label}</b>
                      <i>{item.hint}</i>
                    </span>
                    <span className="toggle-row__switch" aria-hidden="true">
                      <i />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <p className="card-studio__privacy">
              تُحفظ بطاقتك على هذا الجهاز فقط، ولا تُرسل بياناتها إلى أي خادم.
            </p>
            {!canIssue && (
              <p className="card-studio__need" role="status">
                أضف اسمك في الخطوة الأولى لتُصدر البطاقة.
              </p>
            )}
          </div>
        )}

        <div className="card-studio__nav">
          {step > 0 ? (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => goTo(step - 1)}
            >
              <ChevronRightIcon size={16} />
              السابق
            </button>
          ) : (
            <span aria-hidden="true" />
          )}
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn--ink card-studio__primary"
              onClick={() => goTo(step + 1)}
            >
              التالي
              <ChevronLeftIcon size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--ink card-studio__primary"
              onClick={onIssue}
              disabled={!canIssue}
            >
              <SparkIcon size={15} />
              {issued ? 'تحديث البطاقة' : 'إصدار البطاقة'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
