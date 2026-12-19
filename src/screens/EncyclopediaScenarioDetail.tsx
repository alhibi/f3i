import { BrandMark } from '../components/BrandMark'
import { useRef, useState } from 'react'
import {
  DOMAIN_META,
  dialogueLinesLabel,
  lineCountLabel,
} from '../lib/encyclopedia'
import type { EncyclopediaScenario } from '../lib/encyclopediaTypes'
import { haptic, useSpeaker } from '../lib/speech'
import { num } from '../lib/text'
import {
  ChevronRightIcon,
  InfoIcon,
  SpeakerIcon,
} from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

type Props = {
  scenario: EncyclopediaScenario
  onBack: () => void
}

function speakerName(speaker: string): string {
  if (speaker === 'A') return 'أ'
  if (speaker === 'B') return 'ب'
  if (speaker === 'C') return 'ج'
  return speaker
}

export function EncyclopediaScenarioDetail({ scenario, onBack }: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const domain = DOMAIN_META[scenario.domain]

  function say(text: string) {
    haptic(5)
    speak(text)
  }

  return (
    <main className="screen screen--detail screen--enc-scene">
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
            aria-label="رجوع إلى مواقف الموسوعة"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {scenario.title}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="scenario" id={scenario.id} label={scenario.title} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() =>
                  say(
                    scenario.lines
                      .map((line) => line.de)
                      .join(' '),
                  )
                }
                aria-label="اسمع الحوار كاملًا"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="enc-scene-hero">
          <div className="enc-flags">
            <span className="enc-type-badge">موقف</span>
            <span className={`level level--${scenario.level.toLowerCase()}`}>
              {scenario.level}
            </span>
            <span className="enc-register">{scenario.register}</span>
          </div>
          <h1 className="enc-scene-title-lg">{scenario.title}</h1>
          <p className="enc-scene-de-lg" dir="ltr" lang="de">
            {scenario.titleDe}
          </p>
          <p className="enc-scene-situation">{scenario.situation}</p>
          <div className="enc-scene-meta">
            <span>{domain.title}</span>
            <span>{dialogueLinesLabel(scenario.lines.length)}</span>
            <span>{num(scenario.keyPhrases.length)} عبارات مفتاحية</span>
          </div>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section className="enc-goal" aria-label="هدف الموقف">
          <span className="enc-goal-kicker">ماذا تنجز هنا؟</span>
          <p>{scenario.goal}</p>
        </section>

        <section className="enc-section" aria-labelledby="enc-scene-dialogue">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Dialog
            </span>
            <h2 id="enc-scene-dialogue" className="section-title">
              الحوار كاملًا
            </h2>
            <p className="section-sub">
              اقرأ الأدوار. الترجمة تحفظ القصد والنبرة، لا ترتيب الكلمات.
            </p>
          </div>

          <div className="enc-dialogue enc-dialogue--scene">
            {scenario.lines.map((line, index) => (
              <div
                className={`enc-line enc-line--${line.speaker.toLowerCase()} enc-line--scene`}
                key={`${line.de}-${index}`}
              >
                <span className="enc-speaker">{speakerName(line.speaker)}</span>
                <div className="enc-line-body">
                  <p className="enc-line-de" dir="ltr" lang="de">
                    {line.de}
                  </p>
                  <p className="enc-line-ar">{line.ar}</p>
                  {line.note && <p className="enc-line-note">{line.note}</p>}
                </div>
                {supported && (
                  <button
                    type="button"
                    className="enc-speak"
                    onClick={() => say(line.de)}
                    aria-label="اسمع هذا السطر"
                  >
                    <SpeakerIcon size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="enc-section" aria-labelledby="enc-scene-phrases">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Schlüsselphrasen
            </span>
            <h2 id="enc-scene-phrases" className="section-title">
              خُذ هذه معك
            </h2>
            <p className="section-sub">
              عبارات قابلة لإعادة الاستعمال في الموقف نفسه ومواقف قريبة.
            </p>
          </div>
          <ul className="enc-key-list">
            {scenario.keyPhrases.map((phrase, index) => (
              <li className="enc-key" key={`${phrase.de}-${index}`}>
                <div className="enc-key-main">
                  <p dir="ltr" lang="de">
                    {phrase.de}
                  </p>
                  <span>{phrase.ar}</span>
                  {phrase.note && <small>{phrase.note}</small>}
                </div>
                {supported && (
                  <button
                    type="button"
                    className="enc-speak"
                    onClick={() => say(phrase.de)}
                    aria-label="اسمع العبارة"
                  >
                    <SpeakerIcon size={15} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="enc-section" aria-labelledby="enc-scene-after">
          <div className="section-head">
            <span className="eyebrow">بعد الحوار</span>
            <h2 id="enc-scene-after" className="section-title">
              ما ينبغي معرفته
            </h2>
          </div>
          <ul className="enc-after-list">
            {scenario.after.map((item) => (
              <li key={item}>
                <InfoIcon size={15} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="enc-golden">
          <span className="enc-golden-kicker">تذكير</span>
          <p>
            الموقف يتغيّر، والصيغة تبقى قابلة للتعديل. راقب من تخاطب: du أم
            Sie؟ وإلى أي درجة تريد أن تبدو مباشرًا؟
          </p>
        </aside>

        <footer className="detail-foot">
          <span>
            {domain.title} · {scenario.level} · {lineCountLabel(scenario.lines.length)}
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
