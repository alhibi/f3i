import type { ReactNode } from 'react'
import type { TopicSectionId } from '../lib/worldTypes'

/** One line glyph per topic section, drawn on the same 24px grid. */
const GLYPHS: Record<TopicSectionId, ReactNode> = {
  geography: (
    <>
      <path d="M3 19 9 8l4 6 2.5-4L21 19Z" />
      <circle cx="17.5" cy="6" r="1.6" />
    </>
  ),
  weather: (
    <>
      <path d="M7 14.5a4 4 0 0 1 .4-8 5.5 5.5 0 0 1 10.5 1.6A3.3 3.3 0 0 1 17 14.5Z" />
      <path d="m8.5 17.5-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5" />
    </>
  ),
  minerals: (
    <>
      <path d="M7 4h10l4 6-9 10L3 10Z" />
      <path d="M3 10h18M7 4l2 6-2 10M17 4l-2 6 2 10" />
    </>
  ),
  fungiMicrobes: (
    <>
      <path d="M4 11.5C4 7 7.6 4 12 4s8 3 8 7.5c-2.5 1.3-5.2 1.8-8 1.8s-5.5-.5-8-1.8Z" />
      <path d="M9.5 13.5c0 3 .8 5.3 2.5 6.5 1.7-1.2 2.5-3.5 2.5-6.5" />
      <path d="M8.6 8.3h.01M14.8 8.7h.01" />
    </>
  ),
  space: (
    <>
      <circle cx="12" cy="12" r="5.4" />
      <ellipse cx="12" cy="12" rx="9.8" ry="3.5" transform="rotate(-24 12 12)" />
      <path d="M19.4 4.5h.01" />
    </>
  ),
  body: (
    <>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z" />
      <path d="M7.2 12.4h2.4l1.3-2.2 2 3.6 1.4-2.2h2.6" />
    </>
  ),
  food: (
    <>
      <path d="M4 12.5h16a8 8 0 0 1-16 0Z" />
      <path d="M8.5 9c.4-1.3.4-2.5 0-3.8M12 8.6c.5-1.5.5-2.9 0-4.4M15.5 9c.4-1.3.4-2.5 0-3.8" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11.5 12 4.2l8.5 7.3" />
      <path d="M5.5 10v9.5h13V10" />
      <path d="M10 19.5v-5h4v5" />
    </>
  ),
  clothing: (
    <>
      <path d="M12 7.5a2.2 2.2 0 1 1 2.2-2.2" />
      <path d="M12 7.5 3.5 15c-.9.7-.4 2 .8 2h15.4c1.2 0 1.7-1.3.8-2Z" />
    </>
  ),
  professions: (
    <>
      <path d="M4.2 15.5a7.8 7.8 0 0 1 15.6 0" />
      <path d="M2.8 15.5h18.4v2.4H2.8z" />
      <path d="M9.2 8.4V5.5h5.6v2.9" />
    </>
  ),
  transport: (
    <>
      <path d="M3.5 16v-4l2.3-4.1a2 2 0 0 1 1.8-1.2h8.8a2 2 0 0 1 1.8 1.1L20.5 12v4" />
      <path d="M3.5 12h17" />
      <circle cx="7.5" cy="16.5" r="1.7" />
      <circle cx="16.5" cy="16.5" r="1.7" />
    </>
  ),
  musicArts: (
    <>
      <path d="M9 17.5V6.2l9-2.2v11.3" />
      <circle cx="6.8" cy="17.5" r="2.3" />
      <circle cx="15.8" cy="15.3" r="2.3" />
      <path d="M9 9.8l9-2.2" />
    </>
  ),
  scienceTech: (
    <>
      <circle cx="12" cy="12" r="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
    </>
  ),
  sports: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m12 8.2 3.6 2.6-1.4 4.2h-4.4l-1.4-4.2Z" />
      <path d="M12 8.2V3.6M15.6 10.8l4-1.3M14.2 15l2.5 3.5M9.8 15l-2.5 3.5M8.4 10.8l-4-1.3" />
    </>
  ),
  architecture: (
    <>
      <path d="M4 20.5h16" />
      <path d="M6 20.5V9.5M10 20.5V9.5M14 20.5V9.5M18 20.5V9.5" />
      <path d="M3.5 9.5 12 4l8.5 5.5Z" />
    </>
  ),
  emotions: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.6 10.1h.01M15.4 10.1h.01" />
      <path d="M8 14.2c1.1 1.7 2.4 2.5 4 2.5s2.9-.8 4-2.5" />
    </>
  ),
  timeMeasure: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.3 2" />
      <path d="M12 3.4v1.5M12 19.1v1.5M3.4 12h1.5M19.1 12h1.5" />
    </>
  ),
}

type Props = {
  id: TopicSectionId
  size?: number
  className?: string
}

export function TopicGlyph({ id, size = 18, className }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {GLYPHS[id]}
    </svg>
  )
}
