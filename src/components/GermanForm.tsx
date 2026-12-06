import { Fragment } from 'react'
import { germanPieces } from '../lib/arabic'

type Props = {
  form: string
  tenseId: string
  prefix?: string
}

/**
 * The German form with its grammatical anatomy visible: finite helpers and
 * separable prefixes in gold, the lexical verb in red, pronouns in grey.
 */
export function GermanForm({ form, tenseId, prefix }: Props) {
  const pieces = germanPieces(form, tenseId, prefix)
  return (
    <span className="de-form" dir="ltr" lang="de">
      {pieces.map((piece, index) => (
        <Fragment key={`${piece.text}-${index}`}>
          {index > 0 && ' '}
          <span className={`de-part de-part--${piece.tone}`}>{piece.text}</span>
        </Fragment>
      ))}
    </span>
  )
}
