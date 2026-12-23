import { useEffect, useMemo, useRef, useState } from 'react'
import { BrandLockup, BrandWords } from '../components/BrandLockup'
import { CardStudio } from '../components/CardStudio'
import { IdCardStage } from '../components/IdCard'
import { TodaySky } from '../components/TodaySky'
import { Sheet } from '../components/Sheet'
import { InstallHelp } from '../components/InstallHelp'
import {
  CheckIcon,
  CloseIcon,
  EditIcon,
  FlipIcon,
  InfoIcon,
  InstallIcon,
  SparkIcon,
} from '../components/Icons'
import { useBerlinClock } from '../lib/greeting'
import {
  clearStoredCard,
  createDefaultCard,
  createSpecimenCard,
  generateSerial,
  hasDraftName,
  loadStoredCard,
  saveStoredCard,
  type IdCardData,
  type StoredCard,
} from '../lib/idCard'
import { haptic } from '../lib/speech'
import { useInstall } from '../lib/install'
import { go } from '../lib/route'
import {
  GERMAN_CITIES,
  getCity,
  loadWeatherCity,
  saveWeatherCity,
  WEATHER_SOURCE_URL,
  type GermanCity,
} from '../lib/weather'

/**
 * The small German greeting above the masthead. It follows Germany's wall
 * clock exactly — Guten Morgen from 05:00, Guten Tag from 11:00, Guten Abend
 * from 18:00, Gute Nacht from 22:00 — and adds the chosen city's regional
 * greeting when it has one (Moin in Hamburg, Servus in München, Gude in
 * Frankfurt…).
 */
function TodayGreeting({ city }: { city: GermanCity }) {
  const clock = useBerlinClock()
  const band = clock.band
  const regional =
    city.greeting && city.greeting !== band.greeting ? city.greeting : null
  const regionalAr = regional ? city.greetingAr : null
  const spoken = regional
    ? `التحية حسب توقيت ألمانيا: ${band.greeting}. وتحية ${city.ar}: ${regional}. ${band.gloss}.`
    : `التحية حسب توقيت ألمانيا: ${band.greeting}. ${band.gloss}.`

  return (
    <div className="today-greeting">
      <span className="sr-only">{spoken}</span>
      <p
        className="today-greeting__de"
        lang="de"
        dir="ltr"
        aria-hidden="true"
        key={`${band.id}-${regional ?? city.id}`}
      >
        <span>{band.greeting}</span>
        {regional && (
          <>
            <i>·</i>
            <span className="today-greeting__regional">{regional}</span>
          </>
        )}
      </p>
      <p className="today-greeting__ar" aria-hidden="true">
        {band.gloss}
        {regionalAr ? ` · ${regionalAr}` : ''}
      </p>
    </div>
  )
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export function Today() {
  const [cityId, setCityId] = useState<string>(() => loadWeatherCity())
  const city = getCity(cityId)
  const [citiesOpen, setCitiesOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const { installed, ios, requestInstall } = useInstall()

  const [stored, setStored] = useState<StoredCard | null>(() =>
    loadStoredCard(),
  )
  const [mode, setMode] = useState<'overview' | 'studio'>('overview')
  const [flipped, setFlipped] = useState(false)
  const [justIssued, setJustIssued] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const confirmCancelRef = useRef<HTMLButtonElement>(null)

  const specimen = useMemo(() => createSpecimenCard(), [])
  // `hasIssue` is the stored fact (used by the studio so it can refuse to leave
  // an issued card without a name); `issued` is the renderable state.
  const hasIssue = Boolean(stored && stored.issuedAt && stored.serial)
  const issued = Boolean(hasIssue && stored && hasDraftName(stored.data))
  const draftReady = Boolean(stored && hasDraftName(stored.data))

  useEffect(() => {
    if (confirmReset) confirmCancelRef.current?.focus()
  }, [confirmReset])

  /** Put focus back on the card section heading after a panel unmounts. */
  function focusCardTitle() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById('today-card-title')?.focus({ preventScroll: true })
      })
    })
  }

  /**
   * Scroll only the Today column, never the app frame. `scrollIntoView` also
   * scrolls overflow-hidden ancestors, which would shift the whole shell
   * (dial included) and leave blank paper under it.
   */
  function scrollToCard(behavior?: ScrollBehavior) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const scroller = scrollRef.current
        const card = cardRef.current
        if (!scroller || !card) return
        const top =
          card.getBoundingClientRect().top -
          scroller.getBoundingClientRect().top +
          scroller.scrollTop -
          10
        scroller.scrollTo({
          top: Math.max(0, top),
          behavior: behavior ?? (prefersReducedMotion() ? 'auto' : 'smooth'),
        })
      })
    })
  }

  function announce(message: string) {
    setStatusMessage('')
    window.setTimeout(() => setStatusMessage(message), 60)
  }

  function selectCity(id: string) {
    haptic(7)
    saveWeatherCity(id)
    setCityId(id)
    setCitiesOpen(false)
  }

  async function handleInstall() {
    haptic(8)
    const result = await requestInstall()
    if (result === 'help') setHelpOpen(true)
  }

  function startStudio() {
    haptic(8)
    if (!stored) {
      const next: StoredCard = {
        data: createDefaultCard(),
        issuedAt: null,
        serial: '',
      }
      saveStoredCard(next)
      setStored(next)
    }
    setFlipped(false)
    setJustIssued(false)
    setConfirmReset(false)
    setMode('studio')
    scrollToCard('auto')
  }

  function updateCard(patch: Partial<IdCardData>) {
    const base: StoredCard =
      stored ?? { data: createDefaultCard(), issuedAt: null, serial: '' }
    const next: StoredCard = { ...base, data: { ...base.data, ...patch } }
    saveStoredCard(next)
    setStored(next)
  }

  function issueCard() {
    if (!stored || !hasDraftName(stored.data)) return
    const now = new Date()
    const next: StoredCard = {
      ...stored,
      serial: stored.serial || generateSerial(stored.data.name, now),
      issuedAt: now.getTime(),
    }
    saveStoredCard(next)
    setStored(next)
    setMode('overview')
    setFlipped(false)
    setJustIssued(true)
    haptic(12)
    announce('صدرت بطاقتك، وهي الآن معروضة.')
    scrollToCard()
    focusCardTitle()
  }

  function backToOverview() {
    haptic(6)
    // Defensive: the studio blocks leaving while an issued card has no name.
    if (stored && stored.issuedAt && !hasDraftName(stored.data)) return
    setMode('overview')
    setFlipped(false)
    setJustIssued(false)
    setConfirmReset(false)
    scrollToCard()
    focusCardTitle()
  }

  function resetDraft() {
    haptic(6)
    clearStoredCard()
    setStored(null)
    setFlipped(false)
    setConfirmReset(false)
    focusCardTitle()
  }

  const inviteData = draftReady && stored ? stored.data : specimen
  const inviteSerial = draftReady ? '···· ···· ··' : '0426 0318 26'

  return (
    <main className="screen screen--today">
      <div className="top-scrim" aria-hidden="true" />
      <div className="today-scroll" ref={scrollRef}>
        <header className="masthead today-masthead">
          <TodayGreeting city={city} />
          <div className="masthead-row">
            <div className="brand">
              <div className="brand-line">
                <BrandLockup />
              </div>
              <BrandWords />
            </div>
            {!installed && (
              <button
                type="button"
                className="mast-install"
                onClick={() => void handleInstall()}
                aria-label="تثبيت التطبيق"
              >
                <InstallIcon size={18} />
              </button>
            )}
          </div>
        </header>

        <div className="today-body">
          <TodaySky
            key={city.id}
            city={city}
            onOpenCities={() => {
              haptic(5)
              setCitiesOpen(true)
            }}
          />

          <section
            className={`today-card-slot${mode === 'studio' ? ' is-studio' : ''}`}
            ref={cardRef}
            aria-labelledby={mode === 'overview' ? 'today-card-title' : undefined}
            aria-label={mode === 'studio' ? 'أتيليه البطاقة' : undefined}
          >
            {mode === 'studio' && stored ? (
              <CardStudio
                data={stored.data}
                serial={stored.serial}
                issued={hasIssue}
                onChange={updateCard}
                onBack={backToOverview}
                onIssue={issueCard}
              />
            ) : (
              <>
                <div className="section-head today-card-head">
                  <span className="eyebrow">K3 · بطاقة العضوية</span>
                  <h2 id="today-card-title" className="section-title" tabIndex={-1}>
                    بطاقتك الشخصية
                  </h2>
                  <p className="section-sub">
                    {issued
                      ? 'جاهزة، ويمكنك تغيير أي تفصيلة فيها متى شئت.'
                      : 'بطاقة تعريفية بمستوى بطاقات فاخرة — تصمّمها كما تشاء، وتبقى على جهازك.'}
                  </p>
                </div>

                {issued && stored ? (
                  <div
                    className={`card-showcase${justIssued ? ' is-issued' : ''}`}
                  >
                    <IdCardStage
                      data={stored.data}
                      serial={stored.serial}
                      flipped={flipped}
                    />
                    <div className="card-showcase__actions">
                      <button
                        type="button"
                        className="btn btn--ink"
                        onClick={startStudio}
                      >
                        <EditIcon size={16} />
                        تعديل البطاقة
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost"
                        aria-pressed={flipped}
                        onClick={() => {
                          haptic(6)
                          setFlipped((value) => !value)
                        }}
                      >
                        <FlipIcon size={16} />
                        {flipped ? 'عرض الوجه' : 'قلب البطاقة'}
                      </button>
                    </div>
                    <p className="card-showcase__note">
                      <InfoIcon size={13} />
                      بطاقة تعريفية شخصية، محفوظة على جهازك فقط.
                    </p>
                    {confirmReset ? (
                      <div className="card-showcase__confirm" role="alert">
                        <p>سيُحذف تصميم البطاقة من هذا الجهاز.</p>
                        <div className="card-showcase__confirm-actions">
                          <button
                            type="button"
                            className="card-showcase__confirm-yes"
                            onClick={resetDraft}
                          >
                            احذف البطاقة
                          </button>
                          <button
                            type="button"
                            className="card-showcase__confirm-no"
                            ref={confirmCancelRef}
                            onClick={() => setConfirmReset(false)}
                          >
                            إلغاء
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="card-invite__reset card-showcase__delete"
                        onClick={() => {
                          haptic(5)
                          setConfirmReset(true)
                        }}
                      >
                        حذف البطاقة والبدء من جديد
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="card-invite">
                    <IdCardStage
                      data={inviteData}
                      serial={inviteSerial}
                      decorative
                      className="card-invite__card"
                    />
                    <p className="card-invite__copy">
                      {draftReady
                        ? 'مسودّتك محفوظة. أكمل التفاصيل وأصدر البطاقة لتظهر بوجهها النهائي.'
                        : 'اختر لونها ومعدنها ونقشها وخطّها، وأضف اسمك ومستواك وكلمتك الألمانية المفضلة. بطاقة واحدة، بتفاصيل لا تشبه غيرها.'}
                    </p>
                    <div className="card-invite__actions">
                      <button
                        type="button"
                        className="btn btn--ink"
                        onClick={startStudio}
                      >
                        <SparkIcon size={15} />
                        {draftReady ? 'أكمل بطاقتك' : 'ابدأ التخصيص'}
                      </button>
                      {draftReady && (
                        <button
                          type="button"
                          className="card-invite__reset"
                          onClick={resetDraft}
                        >
                          ابدأ من جديد
                        </button>
                      )}
                    </div>
                    <p className="card-showcase__note">
                      <InfoIcon size={13} />
                      بلا حساب · تُحفظ على جهازك فقط
                    </p>
                  </div>
                )}
              </>
            )}
          </section>

          <footer className="home-footer today-foot">
            <div className="footer-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="footer-note">يومك يبدأ من ألمانيا.</p>
            <p className="footer-credit">
              الطقس من{' '}
              <a href={WEATHER_SOURCE_URL} target="_blank" rel="noreferrer">
                Open-Meteo
              </a>
              <span className="footer-dot" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                className="footer-link"
                onClick={() => go('/sources')}
              >
                المصادر والمنهج
              </button>
            </p>
          </footer>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      <Sheet
        open={citiesOpen}
        onClose={() => setCitiesOpen(false)}
        label="اختر المدينة الألمانية"
      >
        <div className="sheet-head">
          <div className="sheet-heading">
            <span className="sheet-eyebrow" lang="de" dir="ltr">
              Wetter in Deutschland
            </span>
            <h2 className="sheet-title">المدينة الألمانية</h2>
            <p className="sheet-sub">
              تتغيّر السماء والساعة وتحية المدينة مع كل اختيار.
            </p>
          </div>
          <button
            type="button"
            className="icon-btn sheet-close"
            onClick={() => setCitiesOpen(false)}
            aria-label="إغلاق"
          >
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="sheet-body city-sheet">
          <div className="city-list" role="group" aria-label="مدن ألمانيا">
            {GERMAN_CITIES.map((item) => {
              const active = item.id === cityId
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`city-option${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => selectCity(item.id)}
                >
                  <span className="city-option__main">
                    <b>{item.ar}</b>
                    <i lang="de" dir="ltr">
                      {item.de}
                    </i>
                  </span>
                  {item.greeting && (
                    <span className="city-option__greet" lang="de" dir="ltr">
                      {item.greeting}
                    </span>
                  )}
                  {active && (
                    <span className="city-option__tick" aria-hidden="true">
                      <CheckIcon size={15} />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          <p className="city-sheet__note">
            بيانات الطقس من{' '}
            <a href={WEATHER_SOURCE_URL} target="_blank" rel="noreferrer">
              Open-Meteo
            </a>{' '}
            · تُجلب مباشرة إلى جهازك، وتُحفظ آخر قراءة للعمل دون إنترنت.
          </p>
        </div>
      </Sheet>

      <InstallHelp
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        ios={ios}
      />
    </main>
  )
}
