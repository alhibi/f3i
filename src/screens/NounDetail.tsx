import { BrandMark } from '../components/BrandMark'
import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import type { CaseName, Noun } from '../lib/nounTypes'
import {
  CASE,
  CASE_ORDER,
  COUNTABILITY,
  DECLENSION,
  DOMAIN,
  REGISTER,
  countNote,
  declensionNote,
  genitivePhrase,
  nounCases,
  pluralPhrase,
} from '../lib/nouns'
import { haptic, useSpeaker } from '../lib/speech'
import { coreBridge, nounScenarios } from '../lib/related'
import { go } from '../lib/route'
import { num } from '../lib/text'
import { ChevronRightIcon, SpeakerIcon } from '../components/Icons'
import { SaveButton } from '../components/SaveButton'

const GENDER_AR: Record<Noun['gender'], string> = {
  m: 'مذكر',
  f: 'مؤنث',
  n: 'محايد',
}

type SayProps = {
  supported: boolean
  active: boolean
  label: string
  onSay: () => void
  size?: number
  small?: boolean
}

function Say({
  supported,
  active,
  label,
  onSay,
  size = 15,
  small = false,
}: SayProps) {
  if (!supported) return null
  return (
    <button
      type="button"
      className={`adj-say${small ? ' adj-say--sm' : ''}${
        active ? ' is-active' : ''
      }`}
      onClick={onSay}
      aria-label={label}
    >
      <SpeakerIcon size={size} />
    </button>
  )
}

type Props = {
  noun: Noun
  onBack: () => void
}

export function NounDetail({ noun, onBack }: Props) {
  const rows = useMemo(() => nounCases(noun), [noun])
  const hero = useMemo(
    () =>
      noun.examples.find((example) => example.kasus === 'nom') ??
      noun.examples[0],
    [noun],
  )
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const scenes = useMemo(() => nounScenarios(noun), [noun])
  const bridge = useMemo(() => coreBridge('noun', noun.id), [noun.id])
  const [activeKey, setActiveKey] = useState<string | null>(null)
  // Derived, not cleared in an effect: the key only highlights while the
  // speech it belongs to is actually playing.
  const shownKey = speaking ? activeKey : null

  const titleSize = useMemo(() => {
    const length = noun.lemma.length
    if (length >= 14) return 29
    if (length >= 11) return 34
    if (length >= 9) return 40
    return 47
  }, [noun.lemma])

  function say(key: string, text: string) {
    haptic(5)
    setActiveKey(key)
    speak(text)
  }

  const genderText = noun.pluralOnly ? 'جمع فقط' : GENDER_AR[noun.gender]
  const stackStamm =
    noun.lemma.length >= 14 ||
    noun.genitive.length >= 14 ||
    (noun.plural?.length ?? 0) >= 14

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
            aria-label="رجوع إلى الأسماء"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {noun.article} {noun.lemma}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="noun" id={noun.id} label={`${noun.article} ${noun.lemma}`} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => say('hero-word', `${noun.article} ${noun.lemma}`)}
                aria-label="اسمع نطق الاسم"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="verb-hero noun-hero">
          <div className="verb-flags">
            <span className={`level level--${noun.level.toLowerCase()}`}>
              {noun.level}
            </span>
            <span className="flag-text">{genderText}</span>
            <span className="flag-sep" aria-hidden="true" />
            <span className="flag-text">{DOMAIN[noun.domain].short}</span>
            {noun.declension !== 'strong' && (
              <>
                <span className="flag-sep" aria-hidden="true" />
                <span className="flag-text">
                  {DECLENSION[noun.declension]}
                </span>
              </>
            )}
            <span className="flag-life">
              {COUNTABILITY[noun.countability].short}
            </span>
          </div>

          <div className="noun-headword">
            <span className="noun-article" dir="ltr" lang="de">
              {noun.article}
            </span>
            <h1
              className="verb-title noun-title"
              dir="ltr"
              lang="de"
              style={{ '--title-size': `${titleSize}px` } as CSSProperties}
            >
              {noun.lemma}
            </h1>
          </div>
          <p className="verb-gloss">{noun.ar}</p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section
          className={`stamm stamm--noun${stackStamm ? ' stamm--stacked' : ''}`}
          aria-label="أساسيات الاسم"
        >
          <div>
            <span>الأداة</span>
            <strong dir="ltr" lang="de">
              {noun.article}
            </strong>
          </div>
          <div>
            <span>المضاف إليه</span>
            <strong dir="ltr" lang="de">
              {genitivePhrase(noun)}
            </strong>
          </div>
          <div>
            <span>الجمع</span>
            <strong dir="ltr" lang="de">
              {pluralPhrase(noun)}
            </strong>
          </div>
        </section>

        <section className="panel">
          <div className="noun-panel-head">
            <span className="panel-kicker">
              في جملة
              <bdi className="panel-case" dir="ltr" lang="de">
                Nominativ
              </bdi>
            </span>
            <Say
              supported={supported}
              active={shownKey === 'hero'}
              label={`اسمع المثال: ${hero.de}`}
              onSay={() => say('hero', hero.de)}
              size={15}
            />
          </div>
          <p className="example-de" dir="ltr" lang="de">
            {hero.de}
          </p>
          <p className="example-ar">{hero.ar}</p>
        </section>

        <section className="noun-notes" aria-label="ملاحظات الاسم">
          <div className="noun-note">
            <div className="noun-note-head">
              <span className="noun-note-kicker">العدّ</span>
              <span className="noun-note-chip">
                {COUNTABILITY[noun.countability].ar}
              </span>
            </div>
            <p>{countNote(noun)}</p>
          </div>

          {noun.note && (
            <div className="noun-note">
              <span className="noun-note-kicker">ملاحظة لغوية</span>
              <p>{noun.note}</p>
            </div>
          )}
        </section>

        {scenes.length > 0 && (
          <section className="noun-section" aria-labelledby="noun-scenes">
            <div className="section-head">
              <span className="eyebrow" lang="de">
                Szenen
              </span>
              <h2 className="section-title" id="noun-scenes">
                هذا الاسم في مواقف حقيقية
              </h2>
              <p className="section-sub">
                الكلمة لا تُحفظ وحدها. هذه حوارات كاملة من الحياة نفسها، فيها
                هذا الاسم أو ما يفرضه مجاله.
              </p>
            </div>
            <div className="pron-related-list">
              {scenes.map((scene) => (
                <button
                  key={scene.id}
                  type="button"
                  className="pron-related"
                  onClick={() =>
                    go(`/encyclopedia/scene/${encodeURIComponent(scene.id)}`)
                  }
                >
                  <span className="pron-related-main">
                    <span className="pron-related-title">{scene.title}</span>
                    <span className="pron-related-reason">{scene.goal}</span>
                  </span>
                  <ChevronRightIcon size={15} />
                </button>
              ))}
            </div>
          </section>
        )}

        {bridge && (
          <button
            type="button"
            className="guide-link related-bridge"
            onClick={() => go(bridge.entryPath)}
          >
            <ChevronRightIcon size={14} />
            <span>{bridge.diff}</span>
          </button>
        )}

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Bedeutungen
            </span>
            <h2 className="section-title">المعاني في السياق</h2>
            <p className="section-sub">
              المعنى الحقيقي والمجازي، والرسمي واليومي، كل واحد بتعريفه
              الألماني القصير، وأمثلة الحالات أدناه توضحه في جمل.
            </p>
          </div>

          <ol className="sense-list">
            {noun.senses.map((sense, index) => (
              <li className="sense" key={sense.de}>
                <div className="sense-top">
                  <span className="sense-num">{num(index + 1)}</span>
                  <p className="sense-de" dir="ltr" lang="de">
                    {sense.de}
                  </p>
                  {sense.register && sense.register !== 'neutral' && (
                    <span className={`reg reg--${sense.register}`}>
                      {REGISTER[sense.register]}
                    </span>
                  )}
                </div>
                <p className="sense-ar">{sense.ar}</p>
                {sense.note && <p className="sense-note">{sense.note}</p>}
                {sense.examples?.length ? (
                  <div className="sense-examples">
                    {sense.examples.map((example, exIndex) => {
                      const key = `sense-${index}-${exIndex}`
                      return (
                        <div className="sense-ex" key={example.de}>
                          <div className="sense-ex-body">
                            <p className="sense-ex-de" dir="ltr" lang="de">
                              {example.de}
                            </p>
                            <p className="sense-ex-ar">{example.ar}</p>
                          </div>
                          <Say
                            supported={supported}
                            active={shownKey === key}
                            label={`اسمع: ${example.de}`}
                            onSay={() => say(key, example.de)}
                            size={14}
                            small
                          />
                        </div>
                      )
                    })}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Kasus
            </span>
            <h2 className="section-title">الحالات الأربع</h2>
            <p className="section-sub">
              الأداة تتغيّر أولًا، والاسم يتبعها في الضعيف والمختلط. الجدول
              كامل، وتحته مثال طبيعي على كل حالة.
            </p>
          </div>

          <div className="case-guide">
            <p>
              <b>Nominativ</b> المرفوع: الفاعل أو خبر كان. الاسم في صورته
              الأساسية، والأداة der أو die أو das.
            </p>
            <p>
              <b>Akkusativ</b> المنصوب: المفعول المباشر. المذكر der يصبح den،
              والاسم الضعيف يضيف ‑n.
            </p>
            <p>
              <b>Dativ</b> المجرور: بعد mit وzu وbei. المذكر dem، والجمع المجرور
              يضيف ‑n غالبًا.
            </p>
            <p>
              <b>Genitiv</b> المضاف إليه: des أو der. المذكر والمحايد يأخذان ‑s
              أو ‑es في المفرد.
            </p>
          </div>

          <div className="case-table-wrap">
            <table className="case-table">
              <thead>
                <tr>
                  <th scope="col">الحالة</th>
                  <th scope="col">المفرد</th>
                  <th scope="col">الجمع</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.kasus}>
                    <th scope="row">
                      <span className="case-name" dir="ltr" lang="de">
                        {row.label}
                      </span>
                      <span className="case-ar">{row.ar}</span>
                    </th>
                    <td>
                      <bdi dir="ltr" lang="de">
                        {row.singular ?? '—'}
                      </bdi>
                    </td>
                    <td>
                      <bdi dir="ltr" lang="de">
                        {row.plural ?? '—'}
                      </bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="case-note">{declensionNote(noun)}</p>

          <div className="case-examples">
            {CASE_ORDER.map((kasus: CaseName) => {
              const example = noun.examples.find(
                (item) => item.kasus === kasus,
              )
              if (!example) return null
              const key = `case-${kasus}`
              return (
                <article className="case-ex" key={kasus}>
                  <span className="case-badge">
                    <span dir="ltr" lang="de">
                      {CASE[kasus].label}
                    </span>
                    <b>{CASE[kasus].ar}</b>
                  </span>
                  <div className="case-ex-body">
                    <p className="case-ex-de" dir="ltr" lang="de">
                      {example.de}
                    </p>
                    <p className="case-ex-ar">{example.ar}</p>
                  </div>
                  <Say
                    supported={supported}
                    active={shownKey === key}
                    label={`اسمع: ${example.de}`}
                    onSay={() => say(key, example.de)}
                    size={14}
                    small
                  />
                </article>
              )
            })}
          </div>
        </section>

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Kollokationen
            </span>
            <h2 className="section-title">تركيبات شائعة</h2>
            <p className="section-sub">
              الكلمات التي ترافق هذا الاسم في الاستعمال الطبيعي، لا ترجمة
              حرفية لكل كلمة.
            </p>
          </div>

          <ul className="colloc-list">
            {noun.collocations.map((item) => (
              <li className="colloc" key={item.de}>
                <span className="colloc-de" dir="ltr" lang="de">
                  {item.de}
                </span>
                <span className="colloc-ar">{item.ar}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Wortfamilie
            </span>
            <h2 className="section-title">الاشتقاقات</h2>
            <p className="section-sub">
              من العائلة نفسها: فعل أو صفة أو اسم مركب يفتح عليك معنى جديدًا.
            </p>
          </div>

          <ul className="deriv-list">
            {noun.derivations.map((item) => (
              <li className="deriv" key={item.de}>
                <span className="deriv-kind">{item.kind}</span>
                <span className="deriv-de" dir="ltr" lang="de">
                  {item.de}
                </span>
                <span className="deriv-ar">{item.ar}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Verwechslung
            </span>
            <h2 className="section-title">أسماء متقاربة</h2>
            <p className="section-sub">
              الفرق الذي يمنعك من اختيار الكلمة الخطأ في الموقف الخطأ.
            </p>
          </div>

          <ul className="confusion-list">
            {noun.confusions.map((item) => (
              <li className="confusion" key={item.other}>
                <span className="confusion-other" dir="ltr" lang="de">
                  {item.other}
                </span>
                <p>{item.diff}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="noun-section">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Typische Fehler
            </span>
            <h2 className="section-title">أخطاء شائعة</h2>
            <p className="section-sub">
              الأداة أو الجمع أو الحرف الخاطئ، ومعه التصحيح وسببه.
            </p>
          </div>

          <ul className="mistake-list">
            {noun.mistakes.map((item) => (
              <li className="mistake" key={item.wrong}>
                <p className="mistake-wrong" dir="ltr" lang="de">
                  {item.wrong}
                </p>
                <p className="mistake-right-line">
                  <span className="mistake-arrow" aria-hidden="true">
                    ←
                  </span>
                  <span className="mistake-right" dir="ltr" lang="de">
                    {item.right}
                  </span>
                </p>
                <p className="mistake-why">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer className="detail-foot">
          <span>
            {num(noun.examples.length)} أمثلة ·{' '}
            {num(noun.collocations.length)} تراكيب ·{' '}
            {num(noun.senses.length)} معانٍ
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
