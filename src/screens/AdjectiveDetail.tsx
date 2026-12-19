import { BrandMark } from '../components/BrandMark'
import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  adjectiveDetail,
  exampleCount,
  formCount,
  THEME_LABEL,
} from '../lib/adjectives'
import {
  adjectiveDeclensionTables,
  SIGNAL_TABLE,
} from '../data/adjectiveDeclension'
import type {
  AdjExample,
  Adjective,
  DegreeBlock,
  GenderBlock,
} from '../lib/adjectiveTypes'
import { haptic, useSpeaker } from '../lib/speech'
import { num } from '../lib/text'
import { ChevronRightIcon, LayersIcon, SpeakerIcon } from '../components/Icons'
import { SaveButton } from '../components/SaveButton'
import { DeclensionTable } from '../components/DeclensionTable'
import { go } from '../lib/route'
import { coreBridge } from '../lib/related'

type Props = {
  adjective: Adjective
  onBack: () => void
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

type CardBlock = DegreeBlock | GenderBlock

function FormCard({
  block,
  supported,
  activeKey,
  onSay,
}: {
  block: CardBlock
  supported: boolean
  activeKey: string | null
  onSay: (key: string, text: string) => void
}) {
  const formKey = `form-${block.id}`

  return (
    <article className="tense-card adj-form-card">
      <div className="adj-form-head">
        <span className="tense-names">
          <span className="tense-name" dir="ltr" lang="de">
            {block.label}
          </span>
          <span className="tense-ar">{block.ar}</span>
        </span>
        <span className="adj-form-value" dir="ltr" lang="de">
          {block.form}
        </span>
        <Say
          supported={supported}
          active={activeKey === formKey}
          label={`اسمع الصيغة: ${block.form}`}
          onSay={() => onSay(formKey, block.form)}
          size={15}
        />
      </div>

      <div className="adj-examples">
        {block.examples.map((item: AdjExample) => (
          <div className="adj-example" key={item.key}>
            <div className="adj-example-head">
              <p className="adj-example-de" dir="ltr" lang="de">
                {item.de}
              </p>
              <Say
                supported={supported}
                active={activeKey === item.key}
                label={`اسمع: ${item.de}`}
                onSay={() => onSay(item.key, item.de)}
                size={14}
                small
              />
            </div>
            <p className="adj-example-ar">{item.ar}</p>
          </div>
        ))}
      </div>
    </article>
  )
}

export function AdjectiveDetail({ adjective, onBack }: Props) {
  const detail = useMemo(() => adjectiveDetail(adjective), [adjective])
  const declension = useMemo(
    () => adjectiveDeclensionTables(adjective),
    [adjective],
  )
  const bridge = useMemo(
    () => coreBridge('adjective', adjective.id),
    [adjective.id],
  )
  const examples = useMemo(() => exampleCount(detail), [detail])
  const forms = useMemo(() => formCount(detail), [detail])
  const { supported, speaking, speak } = useSpeaker()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  // Derived, not cleared in an effect: the key only highlights while the
  // speech it belongs to is actually playing.
  const shownKey = speaking ? activeKey : null

  const titleSize = useMemo(() => {
    const length = adjective.id.length
    if (length >= 14) return 31
    if (length >= 11) return 38
    if (length >= 9) return 43
    return 52
  }, [adjective.id])

  function say(key: string, text: string) {
    haptic(5)
    setActiveKey(key)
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
            aria-label="رجوع إلى الصفات"
          >
            <ChevronRightIcon size={21} />
          </button>
          <span className="appbar-title" aria-hidden={!scrolled}>
            {adjective.id}
          </span>
          <div className="appbar-actions">
            <SaveButton kind="adjective" id={adjective.id} label={adjective.id} />
            {supported && (
              <button
                type="button"
                className={`icon-btn${speaking ? ' is-speaking' : ''}`}
                onClick={() => speak(adjective.id)}
                aria-label="اسمع نطق الصفة"
              >
                <SpeakerIcon size={20} />
              </button>
            )}
          </div>
        </header>

        <section className="verb-hero">
          <div className="verb-flags">
            <span className={`level level--${adjective.level.toLowerCase()}`}>
              {adjective.level}
            </span>
            <span className="flag-text">صفة</span>
            <span className="flag-sep" aria-hidden="true" />
            {adjective.nonGradable ? (
              <span className="flag-text">
                {adjective.rareGradation ? 'تُقارن نادرًا' : 'لا تُقارن عادةً'}
              </span>
            ) : (
              <span className="flag-text">
                المقارنة{' '}
                <bdi dir="ltr" lang="de">
                  {adjective.comp}
                </bdi>
              </span>
            )}
            <span className="flag-life">{THEME_LABEL[adjective.theme]}</span>
          </div>

          <h1
            className="verb-title"
            dir="ltr"
            lang="de"
            style={{ '--title-size': `${titleSize}px` } as CSSProperties}
          >
            {adjective.id}
          </h1>
          <p className="verb-gloss">{adjective.ar}</p>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section
          className="stamm stamm--adj"
          aria-label="الصيغ الأساسية للصفة"
        >
          <div>
            <span>الأساس</span>
            <strong dir="ltr" lang="de">
              {adjective.id}
            </strong>
          </div>
          <div>
            <span>المقارنة</span>
            <strong dir="ltr" lang="de">
              {adjective.nonGradable && !adjective.rareGradation
                ? '—'
                : adjective.comp}
            </strong>
          </div>
          <div>
            <span>التفضيل</span>
            <strong dir="ltr" lang="de">
              {adjective.nonGradable && !adjective.rareGradation
                ? '—'
                : `am ${adjective.sup}`}
            </strong>
          </div>
        </section>

        <section className="panel">
          <div className="adj-panel-head">
            <span className="panel-kicker">في جملة</span>
            <Say
              supported={supported}
              active={shownKey === 'hero'}
              label={`اسمع المثال: ${detail.hero.de}`}
              onSay={() => say('hero', detail.hero.de)}
              size={15}
            />
          </div>
          <p className="example-de" dir="ltr" lang="de">
            {detail.hero.de}
          </p>
          <p className="example-ar">{detail.hero.ar}</p>
        </section>

        {adjective.note && (
          <aside className="lang-note">
            <span className="lang-kicker">ملاحظة لغوية</span>
            <p>{adjective.note}</p>
          </aside>
        )}

        {bridge && (
          <button
            type="button"
            className="guide-link related-bridge"
            onClick={() => go(bridge.entryPath)}
          >
            <LayersIcon size={14} />
            <span>{bridge.diff}</span>
          </button>
        )}

        <section className="conj">
          <div className="section-head">
            <span className="eyebrow" lang="de">
              Formen
            </span>
            <h2 className="section-title">صيغ الصفة</h2>
            <p className="section-sub">
              {adjective.nonGradable
                ? 'كيف تتغيّر الصفة مع الجنس والعدد. ثلاثة أمثلة لكل صيغة، ومعنى عربي لكل مثال.'
                : 'كيف تتغيّر الصفة مع المقارنة والجنس والعدد. ثلاثة أمثلة لكل صيغة، ومعنى عربي لكل مثال.'}
            </p>
          </div>

          <section
            className="mood"
            aria-label={adjective.nonGradable ? 'الأساس' : 'درجات المقارنة'}
          >
            <header className="mood-head">
              <h3>{adjective.nonGradable ? 'الأساس' : 'درجات المقارنة'}</h3>
              <span className="mood-de" dir="ltr" lang="de">
                {adjective.nonGradable ? 'Grundstufe' : 'Steigerung'}
              </span>
            </header>
            <p className="mood-desc">
              {adjective.nonGradable
                ? adjective.rareGradation
                  ? 'تُقارن هذه الصفة نادرًا في الألمانية المعيارية؛ الصيغتان النادرتان في الأعلى، ونعرض مثال الأساس وحده.'
                  : 'هذه الصفة لا تُقارن عادةً في الألمانية المعيارية، فنعرض مثال الأساس وحده.'
                : 'ثلاث درجات: الأساس، والمقارنة، والتفضيل. لكل درجة ثلاثة أمثلة.'}
            </p>
            <div className="tense-grid">
              {detail.degrees.map((block) => (
                <FormCard
                  key={block.id}
                  block={block}
                  supported={supported}
                  activeKey={shownKey}
                  onSay={say}
                />
              ))}
            </div>
          </section>

          <section className="mood" aria-label="التذكير والتأنيث والعدد">
            <header className="mood-head">
              <h3>التذكير والتأنيث والعدد</h3>
              <span className="mood-de" dir="ltr" lang="de">
                Genus &amp; Numerus
              </span>
            </header>
            <p className="mood-desc">
              الصفة تتبع الاسم في جنسه وعدده. أربعة أشكال، وثلاثة أمثلة لكل
              شكل.
            </p>
            <div className="tense-grid">
              {detail.genders.map((block) => (
                <FormCard
                  key={block.id}
                  block={block}
                  supported={supported}
                  activeKey={shownKey}
                  onSay={say}
                />
              ))}
            </div>
          </section>

          <section className="mood" aria-label="تصريف الصفة مع الحالات">
            <header className="mood-head">
              <h3>مع الحالات الأربع</h3>
              <span className="mood-de" dir="ltr" lang="de">
                Kasus
              </span>
            </header>
            <p className="mood-desc">
              الجنس والعدد نصف الجواب. الحالة تغيّر النهاية أيضًا: mit gutem
              Wein، für einen guten Plan. الجداول الثلاثة كاملة هنا، ثم قاعدة
              الإشارة الواحدة التي تفسّرها.
            </p>
            <div className="pron-tables">
              {declension.map((table) => (
                <DeclensionTable key={table.id} table={table} />
              ))}
            </div>
            <DeclensionTable table={SIGNAL_TABLE} />
            <button
              type="button"
              className="guide-link pron-guide-link"
              onClick={() => go('/articles/guide')}
            >
              <LayersIcon size={15} />
              <span>افتح دليل الأدوات: النظام كاملًا في صفحة واحدة</span>
            </button>
          </section>
        </section>

        <footer className="detail-foot">
          <span>
            {num(examples)} مثالًا · {num(forms)} صيغ
          </span>
          <span className="brand-signature"><BrandMark className="brand-signature__mark" size={13} />K3</span>
        </footer>
      </div>
    </main>
  )
}
