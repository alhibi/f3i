import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function TabIcon({
  size = 22,
  children,
  ...rest
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

/** Verb forms: a conjugation card with one filled cell. */
export function VerbsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <rect x="4.35" y="4.55" width="15.3" height="14.9" rx="2.7" />
      <path d="M4.6 9.05h14.8M9.55 9.05v10.1" />
      <path d="M12.35 12.55h4.5M12.35 15.45h2.9" />
      <rect
        x="6.25"
        y="6.05"
        width="2.3"
        height="1.45"
        rx="0.7"
        fill="currentColor"
        stroke="none"
      />
    </TabIcon>
  )
}

/** Adjective + comparative arrow. */
export function AdjectivesTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M3.9 19.25 8.45 5.1h1.2l4.55 14.15" />
      <path d="M5.65 14.55h6.85" />
      <path d="M18.65 18.65V9.5" />
      <path
        d="M18.65 7.15 21.4 10.15h-5.5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.5"
      />
    </TabIcon>
  )
}

/** Noun: a capital N grounded on a baseline, with a case marker. */
export function NounsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M6.2 18.4V5.75l11.6 12.65V5.75" />
      <path d="M4.15 20.75h15.7" strokeWidth="1.45" />
      <circle cx="19.95" cy="3.95" r="1.15" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Determiner card: a filled spine plus article lines. */
export function ArticlesTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <rect x="4.35" y="7.55" width="15.3" height="12.1" rx="2.7" />
      <path d="M8.2 5.1h7.6" />
      <path d="M8.05 11.9h7.5M8.05 15.5h4.6" />
      <rect
        x="4.35"
        y="7.55"
        width="3.5"
        height="12.1"
        rx="1.75"
        fill="currentColor"
        opacity="0.14"
        stroke="none"
      />
    </TabIcon>
  )
}

/** Pronoun: a person replacing a name, with a filled head. */
export function PronounsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <circle cx="8" cy="7.35" r="2.75" />
      <circle cx="8" cy="7.35" r="0.95" fill="currentColor" stroke="none" />
      <path d="M3.2 18.65c0.5-3.75 2.3-5.6 4.8-5.6 2.6 0 4.35 1.85 4.85 5.6" />
      <path d="M15.15 8.35h4.55M15.15 12.05h4.55M15.15 15.75h2.95" />
    </TabIcon>
  )
}

/** Preposition: P linked to a solid relation node. */
export function PrepositionsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M5.65 19V5.15h4.8a3.95 3.95 0 0 1 0 7.9H5.65" />
      <path d="M14.85 16.7h3.15" />
      <circle cx="19.6" cy="16.7" r="1.55" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Conjunction: two linked rings with a central rivet. */
export function ConjunctionsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M9.85 14.15 14.15 9.85" />
      <path d="M11.65 7.15 13.35 5.45a3.6 3.6 0 0 1 5.1 5.1l-1.7 1.7" />
      <path d="m12.35 16.85-1.7 1.7a3.6 3.6 0 0 1-5.1-5.1l1.7-1.7" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Adverb: an A with a manner wave and a small accent. */
export function AdverbsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M3.75 19 8.35 5.1h1.2L14.15 19" />
      <path d="M5.55 14.35h6.55" />
      <path d="M15.65 18.2c0.8-1.95 1.9-2.9 3.15-2.9 1.25 0 2.35 0.95 3.15 2.9" />
      <circle cx="18.8" cy="13.25" r="1.15" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Saved: a bookmark with a softly inked tail. */
export function SavedTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M6.95 4.55h10.1a1.3 1.3 0 0 1 1.3 1.3V20l-6.35-4.1L5.65 20V5.85a1.3 1.3 0 0 1 1.3-1.3Z" />
      <path
        d="M5.65 11.9h12.7V20l-6.35-4.1L5.65 20Z"
        fill="currentColor"
        opacity="0.13"
        stroke="none"
      />
      <path d="M9.25 8.65h5.5" />
    </TabIcon>
  )
}
