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
  // In displayed verb forms these words are object pronouns, not verb stems.
  // Their position also handles Sie in a formal imperative.
  pieces.forEach((piece, index) => {
    if (index > 0 && /^(mich|dich|sich|uns|euch|mir|dir|Sie)$/.test(piece.text)) {
      piece.tone = 'pron'
    }
  })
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
