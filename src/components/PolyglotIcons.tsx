import type { ReactNode } from 'react'
import type { PolyglotCategoryId } from '../lib/polyglotTypes'

/** An eight-point khatam star used as a quiet ornament on dark plaques. */
export function PolyStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="4" width="16" height="16" rx="1.2" />
      <rect x="4" y="4" width="16" height="16" rx="1.2" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.2" />
    </svg>
  )
}

/** A small engraved glyph for each of the twenty-four daily fields. */
export function PolyCategoryGlyph({ id }: { id: PolyglotCategoryId }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
  }
  switch (id) {
    case 'greetings':
      return (
        <svg {...common}>
          <path d="M3.6 17.2h16.8" />
          <path d="M7.2 17.2a4.8 4.8 0 0 1 9.6 0" />
          <path d="M12 4.2v2.5M5.4 7.4l1.8 1.8M18.6 7.4l-1.8 1.8M2.8 12.6h2M19.2 12.6h2" />
        </svg>
      )
    case 'street':
      return (
        <svg {...common}>
          <path d="M12 3.6v16.8" />
          <path d="M12 6.2h6.2l2.1 2.5-2.1 2.5H12" />
          <path d="M12 12.8H5.8L3.7 15.3l2.1 2.5H12" />
        </svg>
      )
    case 'home':
      return (
        <svg {...common}>
          <path d="M3.8 11.7 12 4.4l8.2 7.3" />
          <path d="M6.2 10.2v8.6h11.6v-8.6" />
          <path d="M10.1 18.8v-4.7h3.8v4.7" />
        </svg>
      )
    case 'friends':
      return (
        <svg {...common}>
          <path d="M4.2 6.2h8.4a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H8.2l-2.9 2.2v-2.2h-1a2 2 0 0 1-2-2V8.2a2 2 0 0 1 2-2Z" />
          <path d="M17 8.4h.8a2 2 0 0 1 2 2v3.4a2 2 0 0 1-2 2h-.8v2.1l-2.7-2.1h-2.6" />
        </svg>
      )
    case 'food':
      return (
        <svg {...common}>
          <path d="M5 10.2h10.8v3.4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
          <path d="M15.8 11.3h1.3a2.1 2.1 0 0 1 0 4.2h-1.3" />
          <path d="M8 4.2c-.7 1 .7 1.7 0 2.8M11.4 4.2c-.7 1 .7 1.7 0 2.8" />
        </svg>
      )
    case 'shopping':
      return (
        <svg {...common}>
          <path d="M5.4 8.2h13.2l-1 11H6.4l-1-11Z" />
          <path d="M9 9.8V7.4a3 3 0 0 1 6 0v2.4" />
        </svg>
      )
    case 'travel':
      return (
        <svg {...common}>
          <rect x="4.2" y="7.6" width="15.6" height="10.8" rx="2" />
          <path d="M9.2 7.6V5.8a1.6 1.6 0 0 1 1.6-1.6h2.4a1.6 1.6 0 0 1 1.6 1.6v1.8M9.6 10.8v4.4M14.4 10.8v4.4" />
        </svg>
      )
    case 'time':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.3" />
          <path d="M12 7.4V12l3.2 2" />
        </svg>
      )
    case 'work':
      return (
        <svg {...common}>
          <rect x="3.8" y="8.2" width="16.4" height="10.2" rx="2" />
          <path d="M9.2 8.2V6.6a1.6 1.6 0 0 1 1.6-1.6h2.4a1.6 1.6 0 0 1 1.6 1.6v1.6M3.8 12.6h16.4" />
        </svg>
      )
    case 'health':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4.6" />
          <path d="M12 8.2v7.6M8.2 12h7.6" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <rect x="7.2" y="3.4" width="9.6" height="17.2" rx="2.4" />
          <path d="M10.6 17.4h2.8" />
        </svg>
      )
    case 'weather':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M5.9 5.9l1.6 1.6M16.5 16.5l1.6 1.6M18.1 5.9l-1.6 1.6M7.5 16.5l-1.6 1.6" />
        </svg>
      )
    case 'leisure':
      return (
        <svg {...common}>
          <path d="M9.2 17.6V6.4l9-2v11.2" />
          <circle cx="6.8" cy="17.6" r="2.4" />
          <circle cx="15.8" cy="15.6" r="2.4" />
        </svg>
      )
    case 'sports':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.3" />
          <path d="m12 8.6 3 2.4-1.1 3.6h-3.8L9 11z" />
          <path d="M12 8.6V3.8M15 11l4.2-1.4M13.9 14.6l2.5 3.5M10.1 14.6l-2.5 3.5M9 11 4.8 9.6" />
        </svg>
      )
    case 'tech':
      return (
        <svg {...common}>
          <path d="M7.2 8.2h9.6a4.4 4.4 0 0 1 4.3 5.2l-.6 3a2.6 2.6 0 0 1-4.5 1.1L14.6 16H9.4L8 17.5a2.6 2.6 0 0 1-4.5-1.1l-.6-3a4.4 4.4 0 0 1 4.3-5.2Z" />
          <path d="M7.6 10.6v3M6.1 12.1h3" />
          <circle cx="15.6" cy="11.4" r=".8" />
          <circle cx="17.4" cy="13" r=".8" />
        </svg>
      )
    case 'feelings':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" />
          <path d="M8.6 10.1h.1M15.4 10.1h.1M8.6 14.2a4.4 4.4 0 0 0 6.8 0" />
        </svg>
      )
    case 'money':
      return (
        <svg {...common}>
          <rect x="3.2" y="6.6" width="17.6" height="10.8" rx="2.2" />
          <circle cx="12" cy="12" r="2.6" />
          <circle cx="6.4" cy="12" r=".5" />
          <circle cx="17.6" cy="12" r=".5" />
        </svg>
      )
    case 'future':
      return (
        <svg {...common}>
          <path d="M12 3.2c2.6 1.8 4 4.5 4 7.6l-1.6 4.2H9.6L8 10.8c0-3.1 1.4-5.8 4-7.6Z" />
          <circle cx="12" cy="9.4" r="1.5" />
          <path d="M9.6 15c-1.5.7-2.4 1.8-2.7 3.3 1.5-.2 2.7-.7 3.6-1.4M14.4 15c1.5.7 2.4 1.8 2.7 3.3-1.5-.2-2.7-.7-3.6-1.4M12 16.2v3.8" />
        </svg>
      )
    case 'music':
      return (
        <svg {...common}>
          <path d="M4.4 13.4v-1.2a7.6 7.6 0 0 1 15.2 0v1.2" />
          <rect x="3.6" y="13" width="4.4" height="6.6" rx="2" />
          <rect x="16" y="13" width="4.4" height="6.6" rx="2" />
        </svg>
      )
    case 'style':
      return (
        <svg {...common}>
          <path d="M8.8 4.2 12 7.4l3.2-3.2 4.6 3-2 3.4-1.8-1v8.6H8v-8.6l-1.8 1-2-3.4z" />
        </svg>
      )
    case 'creators':
      return (
        <svg {...common}>
          <rect x="3.2" y="6.2" width="17.6" height="12.6" rx="3.4" />
          <path d="m10.4 9.8 4.6 2.7-4.6 2.7z" />
          <path d="M7 3.8v2M12 3.2v2.4M17 3.8v2" />
        </svg>
      )
    case 'science':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.1" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'planet':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" />
          <path d="M3.8 12h16.4M12 3.6c2.8 2.4 4.2 5.2 4.2 8.4s-1.4 6-4.2 8.4c-2.8-2.4-4.2-5.2-4.2-8.4s1.4-6 4.2-8.4Z" />
        </svg>
      )
    case 'drive':
      return (
        <svg {...common}>
          <path d="M4.2 15.4v-2.2l1.6-4a2 2 0 0 1 1.9-1.3h8.6a2 2 0 0 1 1.9 1.3l1.6 4v2.2" />
          <path d="M3.4 15.2h17.2v2.4h-2.2M6.2 15.2v2.4h8.4M8 12.4h8" />
          <circle cx="7" cy="17.6" r="1.6" />
          <circle cx="17" cy="17.6" r="1.6" />
        </svg>
      )
  }
}

/** Studio glyphs: 1em so each control can size them from its own font size. */
function StudioGlyph({ children }: { children: ReactNode }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function PolyBoltIcon() {
  return (
    <StudioGlyph>
      <path d="M13 2.8 5.2 13.4h5.6l-.8 7.8 7.8-10.6h-5.6z" />
    </StudioGlyph>
  )
}

export function PolyFlameIcon() {
  return (
    <StudioGlyph>
      <path d="M12 3.2c.4 3.1 4.6 4.6 4.6 9.3a4.6 4.6 0 0 1-9.2 0c0-1.7.7-3.1 1.7-4.2.2 1.4.9 2.3 1.9 2.8-.3-2.6.3-5.2 1-7.9Z" />
    </StudioGlyph>
  )
}

export function PolyDeckIcon() {
  return (
    <StudioGlyph>
      <rect x="3.4" y="7.2" width="11.4" height="13.4" rx="2" />
      <path d="M7.6 7.2V5.6a2.2 2.2 0 0 1 2.2-2.2h8.6a2.2 2.2 0 0 1 2.2 2.2V14a2.2 2.2 0 0 1-2.2 2.2h-.4" />
    </StudioGlyph>
  )
}

export function PolyCalendarIcon() {
  return (
    <StudioGlyph>
      <rect x="4" y="5.4" width="16" height="14.2" rx="2.4" />
      <path d="M4 10h16M8.4 3.4V7M15.6 3.4V7" />
    </StudioGlyph>
  )
}

export function PolyCheckIcon() {
  return (
    <StudioGlyph>
      <path d="m5 12.6 4.4 4.4L19 7.2" />
    </StudioGlyph>
  )
}

export function PolyShuffleIcon() {
  return (
    <StudioGlyph>
      <path d="M4 7h3.2c4.2 0 5.6 10 9.8 10H20M4 17h3.2c1.4 0 2.6-1.1 3.7-2.6M20 7h-3c-1.2 0-2.2.9-3.2 2.1" />
      <path d="m17.6 4.6 2.6 2.4-2.6 2.4M17.6 14.6l2.6 2.4-2.6 2.4" />
    </StudioGlyph>
  )
}

export function PolyLinkIcon() {
  return (
    <StudioGlyph>
      <circle cx="5.6" cy="6.4" r="2.4" />
      <circle cx="18.4" cy="17.6" r="2.4" />
      <path d="M7.6 7.6c3.6 1 2.4 6.6 5.4 8.2 1.4.8 2.8 1 3.4 1.1" strokeDasharray="2.4 2.4" />
      <circle cx="18.4" cy="6.4" r="2.4" />
      <circle cx="5.6" cy="17.6" r="2.4" />
    </StudioGlyph>
  )
}

export function PolyFlipIcon() {
  return (
    <StudioGlyph>
      <path d="M4.4 12a7.6 7.6 0 0 1 13-5.4L20 9.2M20 4.8v4.4h-4.4M19.6 12a7.6 7.6 0 0 1-13 5.4L4 14.8M4 19.2v-4.4h4.4" />
    </StudioGlyph>
  )
}
