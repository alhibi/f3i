import { haptic } from '../lib/speech'
import { useSaved, type SavedKind } from '../lib/storage'
import { BookmarkFilledIcon, BookmarkIcon } from './Icons'

type Props = {
  kind: SavedKind
  id: string
  /** What is being saved, for the accessible name. */
  label: string
  size?: number
}

/** The one bookmark control every detail screen shares. */
export function SaveButton({ kind, id, label, size = 20 }: Props) {
  const { isSaved, toggleSaved, persistence } = useSaved()
  const saved = isSaved(kind, id)
  const sessionOnly = saved && persistence === 'session'

  return (
    <button
      type="button"
      className={`icon-btn${saved ? ' is-saved' : ''}${
        sessionOnly ? ' is-session' : ''
      }`}
      title={sessionOnly ? 'محفوظ مؤقتًا لهذه الجلسة فقط' : undefined}
      onClick={() => {
        haptic(7)
        toggleSaved(kind, id)
      }}
      aria-label={
        saved
          ? sessionOnly
            ? `إزالة ${label} من المحفوظات (محفوظ مؤقتًا لهذه الجلسة)`
            : `إزالة ${label} من المحفوظات`
          : `حفظ ${label}`
      }
      aria-pressed={saved}
    >
      {saved ? (
        <BookmarkFilledIcon size={size} />
      ) : (
        <BookmarkIcon size={size} />
      )}
    </button>
  )
}
