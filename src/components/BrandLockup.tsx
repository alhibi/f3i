import { BrandMark } from './BrandMark'

type LockupProps = {
  /**
   * Heading level for the lockup. Lexicon tabs use `h1` (the lockup is the page
   * title); screens that already own an `h1` (Saved) pass `span`.
   */
  as?: 'h1' | 'span'
  className?: string
}

/**
 * The K3 masthead lockup: the compact seal tile followed by the red brand dot.
 * The tile carries K3 itself, so no black typeset K or 3 is drawn beside it.
 */
export function BrandLockup({ as: Tag = 'h1', className }: LockupProps) {
  return (
    <Tag className={className ? `brand-lockup ${className}` : 'brand-lockup'}>
      <BrandMark className="brand-mark" title="K3" />
      <span className="brand-dot" aria-hidden="true">
        .
      </span>
    </Tag>
  )
}

/**
 * The three K-words that frame the app, set above the search field in every
 * lexicon tab. Kept LTR so Klang → Kontext → Kultur read in order inside RTL.
 */
export function BrandWords() {
  return (
    <p>
      <span className="brand-words" dir="ltr" lang="de">
        Klang <i aria-hidden="true">·</i> Kontext <i aria-hidden="true">·</i> Kultur
      </span>
    </p>
  )
}
