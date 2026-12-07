import type { Tense } from '../lib/grammar'
import { PERSONS } from '../lib/grammar'
import type { Verb } from '../lib/types'
import { reflexiveForm } from '../lib/reflexive'
import { GermanForm } from './GermanForm'

type Props = {
  verb: Verb
  tense: Tense
  onOpen: (person: number) => void
}

export function TenseCard({ verb, tense, onOpen }: Props) {
  return (
    <article className="tense-card">
      <button
        type="button"
        className="tense-head"
        onClick={() => onOpen(0)}
        aria-label={`${tense.name} — ${tense.ar}`}
      >
        <span className="tense-names">
          <span className="tense-name" dir="ltr" lang="de">
            {tense.name}
          </span>
          <span className="tense-ar">{tense.ar}</span>
        </span>
        <span className="tense-info" aria-hidden="true">
          i
        </span>
      </button>
      <div className="forms" dir="ltr">
        {PERSONS.map((person, index) => (
          <button
            key={person.de}
            type="button"
            className="form-row"
            onClick={() => onOpen(index)}
            aria-label={`${person.de} ${reflexiveForm(verb, tense.forms[index], index)} — ${tense.translations[index]}`}
          >
            <span className="pron">{person.de}</span>
            <span className="form">
              <GermanForm
                form={reflexiveForm(verb, tense.forms[index], index)}
                tenseId={tense.id}
                prefix={verb.prefix}
              />
            </span>
            <span className="form-ar" dir="rtl" lang="ar">
              {tense.translations[index]}
            </span>
          </button>
        ))}
      </div>
    </article>
  )
}
