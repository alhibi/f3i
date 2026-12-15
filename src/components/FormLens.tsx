import { useId, useRef } from 'react'
import type { Mood, Tense } from '../lib/grammar'
import { PERSONS } from '../lib/grammar'
import type { Verb } from '../lib/types'
import { matchingExample } from '../lib/exampleFrames'
import { reflexiveAlternative, reflexiveForm, verbLemma, withoutReflexiveForm } from '../lib/reflexive'
import { haptic, useSpeaker } from '../lib/speech'
import { CloseIcon, SpeakerIcon } from './Icons'
import { GermanForm } from './GermanForm'

type Props = {
  verb: Verb
  mood: Mood
  tense: Tense
  person: number
  onPerson: (person: number) => void
  onClose: () => void
}

export function FormLens({
  verb,
  mood,
  tense,
  person,
  onPerson,
  onClose,
}: Props) {
  const { supported, speaking, speak } = useSpeaker()
  const panelId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const current = PERSONS[person]
  const form = reflexiveForm(verb, tense.forms[person], person)
  const matched = matchingExample(verb, tense.id, person, withoutReflexiveForm(verb, form, person))
  const example = matched ?? { de: verb.ex[0], ar: verb.ex[1] }

  return (
    <>
      <header className="sheet-head">
        <div className="sheet-heading">
          <p className="sheet-eyebrow" dir="ltr" lang="de">
            {tense.fullName}
          </p>
          <h2 className="sheet-title">{tense.ar}</h2>
          <p className="sheet-sub">
            {mood.ar} · <bdi dir="ltr" lang="de">{verbLemma(verb)}</bdi>
          </p>
        </div>
        <button
          type="button"
          className="icon-btn sheet-close"
          onClick={onClose}
          aria-label="إغلاق"
        >
          <CloseIcon size={20} />
        </button>
      </header>

      <div className="sheet-body">
        <div
          className="person-tabs"
          role="tablist"
          aria-label="الضمائر الستة"
          onKeyDown={(event) => {
            let next = -1
            if (event.key === 'ArrowRight') {
              next = (person + 1) % PERSONS.length
            } else if (event.key === 'ArrowLeft') {
              next = (person - 1 + PERSONS.length) % PERSONS.length
            } else if (event.key === 'Home') {
              next = 0
            } else if (event.key === 'End') {
              next = PERSONS.length - 1
            }
            if (next < 0) return
            event.preventDefault()
            haptic(4)
            onPerson(next)
            tabRefs.current[next]?.focus()
          }}
        >
          {PERSONS.map((p, index) => (
            <button
              key={p.de}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              aria-selected={index === person}
              aria-controls={panelId}
              tabIndex={index === person ? 0 : -1}
              className={`person-tab${index === person ? ' is-active' : ''}`}
              onClick={() => {
                haptic(4)
                onPerson(index)
              }}
            >
              <span className="person-ar">{p.ar}</span>
              <span className="person-de" dir="ltr" lang="de">
                {p.de}
              </span>
            </button>
          ))}
        </div>

        <div
          className="lens-stage"
          id={panelId}
          role="tabpanel"
          aria-label={`${current.ar} — ${tense.ar}`}
        >
          <span className="lens-pronoun" dir="ltr" lang="de">
            {current.de}
          </span>
          <div
            className="lens-form"
            key={`${tense.id}-${person}`}
          >
            <GermanForm form={form} tenseId={tense.id} prefix={verb.prefix} />
          </div>
          <p className="lens-translation" dir="rtl" lang="ar">
            {tense.translations[person]}
          </p>
          {supported && (
            <button
              type="button"
              className={`lens-speak${speaking ? ' is-speaking' : ''}`}
              onClick={() => speak(`${current.tts} ${form}`)}
              aria-label="اسمع النطق"
            >
              <SpeakerIcon size={18} />
            </button>
          )}
        </div>

        <dl className="meta-list">
          <div className="meta-row">
            <dt>الضمير</dt>
            <dd>
              {current.ar}
              <span className="meta-sub">{current.role}</span>
            </dd>
          </div>
          <div className="meta-row">
            <dt>الصيغة</dt>
            <dd dir="ltr" lang="de">
              {tense.fullName}
            </dd>
          </div>
          <div className="meta-row">
            <dt>المعنى</dt>
            <dd>
              {verb.ar}
              <span className="meta-sub" dir="ltr" lang="de">
                {verbLemma(verb)}
              </span>
            </dd>
          </div>
        </dl>

        <div className="tense-note">
          <span className="tense-note-label">الاستخدام</span>
          <p>{tense.note}</p>
          {tense.alt && (
            <p className="alt">
              البديل الشائع: <bdi dir="ltr" lang="de">{reflexiveAlternative(verb, tense.alt, person)}</bdi>
            </p>
          )}
        </div>

        {verb.prefix && (
          <p className="prefix-note">
            فعل منفصل: البادئة <bdi dir="ltr" lang="de">{verb.prefix}</bdi> تعود
            إلى نهاية الجملة.
          </p>
        )}

        <div className="example-card">
          <span className="example-label">
            {matched
              ? tense.id.startsWith('k2.')
                ? 'مثال في سياق افتراضي'
                : 'مثال على الصيغة'
              : tense.id.startsWith('k2.')
                ? 'مثال الفعل (لا يوجد مثال افتراضي لهذه الصيغة)'
                : 'مثال على الفعل'}
          </span>
          <p className="example-de" dir="ltr" lang="de">
            {example.de}
          </p>
          <p className="example-ar">{example.ar}</p>
        </div>
      </div>
    </>
  )
}
