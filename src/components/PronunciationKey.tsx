import type { ReactNode } from 'react'
import { PRONUNCIATION_KEY_ITEMS } from '../lib/world'
import { ChevronDownIcon } from './Icons'

function KeyGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="15.4" cy="8.6" r="4.1" />
      <path d="m12.5 11.6-7.9 7.9v2.1h2.2v-1.5h1.6v-1.6h1.5l1.3-1.3" />
    </svg>
  )
}

type Props = {
  open: boolean
  onToggle: () => void
  /** Chapter-specific notes under the shared grid of marks. */
  notes: ReactNode[]
}

/**
 * The pronunciation key shared by the open chapters: one toggle, one grid
 * of marks, one panel id. Only the closing notes change with the chapter.
 */
export function PronunciationKey({ open, onToggle, notes }: Props) {
  return (
    <div className={`world-key${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="world-key-toggle"
        aria-expanded={open}
        aria-controls={open ? 'world-phonetic-key' : undefined}
        onClick={onToggle}
      >
        <span className="world-key-mark" aria-hidden="true">
          <KeyGlyph />
        </span>
        <span className="world-key-copy">
          <b>مفتاح النطق</b>
          <span>كيف نقرأ الحروف العربية في هذه الصفحة؟</span>
        </span>
        <ChevronDownIcon size={16} className="world-key-chevron" />
      </button>
      {open && (
        <div className="world-key-panel" id="world-phonetic-key">
          <dl className="world-key-grid">
            {PRONUNCIATION_KEY_ITEMS.map((item) => (
              <div className="world-key-item" key={item.mark}>
                <dt>
                  <span className="world-key-glyph">{item.mark}</span>
                </dt>
                <dd>
                  <span className="world-key-rule">{item.rule}</span>
                  <span className="world-key-ex">{item.ex}</span>
                </dd>
              </div>
            ))}
          </dl>
          <ul className="world-key-notes">
            {notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
