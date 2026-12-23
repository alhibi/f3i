import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({
  size = 22,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.7-3.7" />
    </Icon>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m9 5 7 7-7 7" />
    </Icon>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m15 5-7 7 7 7" />
    </Icon>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 9 7 7 7-7" />
    </Icon>
  )
}

export function AdjectiveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 19.5 9.4 5.5l4.9 14" />
      <path d="M6.5 15h5.8" />
      <path d="M18.4 19v-9.2" />
      <path d="m15.8 12.4 2.6-2.6 2.6 2.6" />
    </Icon>
  )
}

export function NounIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17.5V6.5l10 11V6.5" />
      <path d="M4.5 20.5h15" />
    </Icon>
  )
}

export function PrepositionIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 19V5.5h5.1a4.1 4.1 0 0 1 0 8.2H7" />
      <path d="M17.4 19h.01" />
    </Icon>
  )
}

export function ConjunctionIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.6 14.4 14.4 9.6" />
      <path d="M11.3 7.4 13 5.7a3.6 3.6 0 0 1 5.1 5.1l-1.7 1.7" />
      <path d="m12.7 16.6-1.7 1.7a3.6 3.6 0 0 1-5.1-5.1l1.7-1.7" />
    </Icon>
  )
}

export function AdverbIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 19.5 9.4 5.5l4.9 14" />
      <path d="M6.5 15h5.8" />
      <path d="M15.5 18.5c1.2-1.6 2.6-1.6 3.8 0" />
    </Icon>
  )
}

export function PronounIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="7.5" r="2.5" />
      <path d="M3.5 18c.5-3.3 2.1-5 4.5-5s4 1.7 4.5 5" />
      <path d="M15 8.5h4.5" />
      <path d="M15 12h4.5" />
      <path d="M15 15.5h3" />
    </Icon>
  )
}

export function ArticleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.5" y="8.5" width="15" height="11" rx="2" />
      <path d="M8 5.5h8" />
      <path d="M8 12.5h8" />
      <path d="M8 16h5" />
    </Icon>
  )
}

export function BookmarkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.8 4.5h10.4a1 1 0 0 1 1 1V20l-6.2-4.1L5.8 20V5.5a1 1 0 0 1 1-1Z" />
    </Icon>
  )
}

export function BookmarkFilledIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        d="M6.8 4.5h10.4a1 1 0 0 1 1 1V20l-6.2-4.1L5.8 20V5.5a1 1 0 0 1 1-1Z"
        fill="currentColor"
        stroke="none"
      />
    </Icon>
  )
}

export function SpeakerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 9.5h3.4L13 5.5v13L7.4 14.5H4z" />
      <path d="M16.2 9.2a4 4 0 0 1 0 5.6" />
      <path d="M18.8 6.7a7.4 7.4 0 0 1 0 10.6" />
    </Icon>
  )
}

export function InstallIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3v10" />
      <path d="m8 9 4 4 4-4" />
      <path d="M5 16.5V19h14v-2.5" />
    </Icon>
  )
}

export function LayersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16 8.5 4.5 8.5-4.5" />
    </Icon>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4.5 12.5 5 5L20 6.5" />
    </Icon>
  )
}

export function ShareIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 15V3.5" />
      <path d="m8 7 4-4 4 4" />
      <path d="M5.5 11.5V19h13v-7.5" />
    </Icon>
  )
}

export function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5" />
      <path d="M12 8.2h.01" />
    </Icon>
  )
}

export function MenuDotsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="5.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18.5" r="0.9" fill="currentColor" stroke="none" />
    </Icon>
  )
}

export function SparkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3.5c.6 4.5 3 6.9 7.5 7.5-4.5.6-6.9 3-7.5 7.5-.6-4.5-3-6.9-7.5-7.5 4.5-.6 6.9-3 7.5-7.5Z" />
    </Icon>
  )
}

export function LocationIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s6.3-5.3 6.3-10.2a6.3 6.3 0 1 0-12.6 0C5.7 15.7 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.1" />
    </Icon>
  )
}

export function RefreshIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 12a8 8 0 0 1-13.6 5.7L4 15.5" />
      <path d="M4 20v-4.5h4.5" />
      <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8.5" />
      <path d="M20 4v4.5h-4.5" />
    </Icon>
  )
}

export function EditIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20h4l10.6-10.6a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="m13.8 7.2 3 3" />
    </Icon>
  )
}

export function FlipIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="6.5" width="17" height="11" rx="2.4" />
      <path d="M8 12a4 4 0 0 1 6.8-2.8M16 9v2.3h-2.3" />
      <path d="M16 12a4 4 0 0 1-6.8 2.8M8 15v-2.3h2.3" />
    </Icon>
  )
}
