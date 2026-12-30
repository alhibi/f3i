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

/** A small engraved glyph for each of the thirteen daily fields. */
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
  }
}
