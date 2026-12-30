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
      strokeWidth={1.7}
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

/** Today: a rising sun over the horizon, for the opening tab. */
export function TodayTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M3.2 17.4h17.6" />
      <path d="M7.4 17.4a4.6 4.6 0 0 1 9.2 0" />
      <path d="M12 5.4v2.5M5.7 8.2l1.7 1.7M18.3 8.2l-1.7 1.7M3.3 13.2h1.9M18.8 13.2h1.9" />
      <path d="M8.4 20.4h7.2" />
    </TabIcon>
  )
}

/** Five languages: one hub fanning five hairline threads to five dots. */
export function PolyglotTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <circle cx="4.5" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <path d="M6.2 11.3 13.2 5.2M6.4 11.7l7.8-2.6M6.5 12h9.3M6.4 12.3l7.8 2.6M6.2 12.7l7 6.1" />
      <circle cx="15.9" cy="4.7" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="17.6" cy="8.2" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="12" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="17.6" cy="15.8" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="15.9" cy="19.3" r="1.45" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Verbs: a speech bubble with a form-changing arrow. */
export function VerbsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M4.7 5.3h14.6a2.4 2.4 0 0 1 2.4 2.4v6.7a2.4 2.4 0 0 1-2.4 2.4h-8.1l-4.7 3.1v-3.1H4.7a2.4 2.4 0 0 1-2.4-2.4V7.7a2.4 2.4 0 0 1 2.4-2.4Z" />
      <path d="M8.4 12.7a3.7 3.7 0 0 1 6.2-2.3M14.6 10.4V8.1M14.6 10.4h-2.3" />
    </TabIcon>
  )
}

/** Adjectives: a descriptive tag marked with a small sparkle. */
export function AdjectivesTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M20.1 13.2 13.2 20.1a2 2 0 0 1-2.8 0L3.9 13.6a2 2 0 0 1-.6-1.4V5.4c0-1 .8-1.8 1.8-1.8h6.8c.5 0 1 .2 1.4.6l6.8 6.8a2 2 0 0 1 0 2.2Z" />
      <circle cx="7.6" cy="7.6" r="1.05" fill="currentColor" stroke="none" />
      <path
        d="m16.1 6.4.75 1.75 1.75.75-1.75.75-.75 1.75-.75-1.75-1.75-.75 1.75-.75Z"
        fill="currentColor"
        stroke="none"
      />
    </TabIcon>
  )
}

/** Nouns: a book, for the names of things. */
export function NounsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M19.2 4.4H7.1A2.6 2.6 0 0 0 4.5 7v11.7a2.2 2.2 0 0 0 2.2 2.2h12.5Z" />
      <path d="M19.2 4.4v16.5H6.7a2.2 2.2 0 0 1 0-4.4h12.5" />
      <path d="M8 7.4h7.1M8 10.2h5.2" />
    </TabIcon>
  )
}

/** Articles: a determiner card holding the article "A". */
export function ArticlesTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="3.2" />
      <path d="M8.2 16.2 12 8.1l3.8 8.1M9.6 13.3h4.8" />
    </TabIcon>
  )
}

/** Pronouns: a person, standing in for a name. */
export function PronounsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <circle cx="12" cy="12" r="8.7" />
      <circle cx="12" cy="9.6" r="2.6" />
      <path d="M7.1 17.9c.6-3.2 2.4-4.8 4.9-4.8s4.3 1.6 4.9 4.8" />
    </TabIcon>
  )
}

/** Prepositions: a place pin, for where a word sits in the sentence. */
export function PrepositionsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M12 20.8s6.3-5.2 6.3-10.1a6.3 6.3 0 0 0-12.6 0C5.7 15.6 12 20.8 12 20.8Z" />
      <circle cx="12" cy="10.5" r="2.1" />
    </TabIcon>
  )
}

/** Conjunctions: two linked rings. */
export function ConjunctionsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M9.9 14.1 14.1 9.9" />
      <path d="M11.7 7.2 13.4 5.5a3.5 3.5 0 0 1 5 5l-1.7 1.7" />
      <path d="m12.3 16.8-1.7 1.7a3.5 3.5 0 0 1-5-5l1.7-1.7" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** Adverbs: a clock, for time and manner. */
export function AdverbsTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.1V12l3.2 2" />
    </TabIcon>
  )
}

/** Encyclopedia: an open living book with a small spark. */
export function EncyclopediaTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M12 6.2C10.1 4.9 7.7 4.4 4.5 4.7v13.1c3.2-.3 5.6.2 7.5 1.5 1.9-1.3 4.3-1.8 7.5-1.5V4.7C16.3 4.4 13.9 4.9 12 6.2Z" />
      <path d="M12 6.2v13.1" />
      <path d="M7.2 8.2c1.1 0 2 .2 2.7.5M7.2 10.9c1.1 0 2 .2 2.7.5" />
      <path d="m17.7 7.1.55 1.25 1.25.55-1.25.55-.55 1.25-.55-1.25-1.25-.55 1.25-.55Z" fill="currentColor" stroke="none" />
    </TabIcon>
  )
}

/** World: a globe for the atlas of countries, plants and animals. */
export function WorldTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.4 12h17.2" />
      <path d="M12 3.4c2.5 2.5 3.6 5.4 3.6 8.6s-1.1 6.1-3.6 8.6c-2.5-2.5-3.6-5.4-3.6-8.6s1.1-6.1 3.6-8.6Z" />
    </TabIcon>
  )
}

/** Saved: a bookmark. */
export function SavedTabIcon(props: IconProps) {
  return (
    <TabIcon {...props}>
      <path d="M6.5 4.4h11a1.5 1.5 0 0 1 1.5 1.5v14.8L12 16.2l-7 4.5V5.9a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M9.2 8.2h5.6" />
    </TabIcon>
  )
}
