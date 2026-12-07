import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
} from 'react'
import {
  AdjectivesTabIcon,
  AdverbsTabIcon,
  ArticlesTabIcon,
  ConjunctionsTabIcon,
  EncyclopediaTabIcon,
  NounsTabIcon,
  PrepositionsTabIcon,
  PronounsTabIcon,
  SavedTabIcon,
  VerbsTabIcon,
} from './TabIcons'
import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

export type TabId =
  | 'home'
  | 'adjectives'
  | 'nouns'
  | 'articles'
  | 'pronouns'
  | 'prepositions'
  | 'conjunctions'
  | 'adverbs'
  | 'encyclopedia'
  | 'saved'

type Props = {
  current: TabId
  savedCount: number
}

type TabItem = {
  id: TabId
  label: string
  path: string
  Icon: ComponentType<{ size?: number }>
}

const TABS: TabItem[] = [
  { id: 'home', label: 'الأفعال', path: '/', Icon: VerbsTabIcon },
  { id: 'adjectives', label: 'الصفات', path: '/adjectives', Icon: AdjectivesTabIcon },
  { id: 'nouns', label: 'الأسماء', path: '/nouns', Icon: NounsTabIcon },
  { id: 'articles', label: 'الأدوات', path: '/articles', Icon: ArticlesTabIcon },
  { id: 'pronouns', label: 'الضمائر', path: '/pronouns', Icon: PronounsTabIcon },
  {
    id: 'prepositions',
    label: 'حروف الجر',
    path: '/prepositions',
    Icon: PrepositionsTabIcon,
  },
  {
    id: 'conjunctions',
    label: 'أدوات الربط',
    path: '/conjunctions',
    Icon: ConjunctionsTabIcon,
  },
  { id: 'adverbs', label: 'الظروف', path: '/adverbs', Icon: AdverbsTabIcon },
  {
    id: 'encyclopedia',
    label: 'الموسوعة',
    path: '/encyclopedia',
    Icon: EncyclopediaTabIcon,
  },
  { id: 'saved', label: 'محفوظات', path: '/saved', Icon: SavedTabIcon },
]

const COMPACT_QUERY = '(max-width: 360px)'

export function TabBar({ current, savedCount }: Props) {
  const barRef = useRef<HTMLElement>(null)
  const rawId = useId()
  const maskId = `tabbar-notch-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches,
  )
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)
  const [activeX, setActiveX] = useState<number | null>(null)

  useEffect(() => {
    const query = window.matchMedia(COMPACT_QUERY)
    const update = () => setCompact(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) return

    const measure = () => {
      const barRect = bar.getBoundingClientRect()
      setWidth(barRect.width)
      setHeight(barRect.height)

      const active = bar.querySelector<HTMLElement>('.tab[aria-current="page"]')
      if (!active) return
      const activeRect = active.getBoundingClientRect()
      setActiveX(activeRect.left - barRect.left + activeRect.width / 2)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [current, compact])

  const medallion = compact ? 48 : 54
  const notchRadius = medallion / 2 + (compact ? 2 : 3)
  const cornerRadius = compact ? 22 : 26
  const notchX = activeX ?? width / 2

  return (
    <nav className="tabbar" aria-label="التنقل الرئيسي" ref={barRef}>
      {width > 0 && height > 0 && (
        <svg
          className="tabbar-surface"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={width}
              height={height}
            >
              <rect width={width} height={height} fill="#fff" />
              <g
                className="tabbar-notch-cut"
                style={{ transform: `translateX(${notchX}px)` }}
              >
                <circle cx="0" cy="0" r={notchRadius} fill="#000" />
              </g>
            </mask>
          </defs>
          <rect
            className="tabbar-plate"
            width={width}
            height={height}
            rx={cornerRadius}
            ry={cornerRadius}
            mask={`url(#${maskId})`}
          />
        </svg>
      )}

      <div
        className="tabbar-inner"
        style={{
          gridTemplateColumns: `repeat(${TABS.length}, minmax(0, 1fr))`,
        }}
      >
        {TABS.map(({ id, label, path, Icon }) => {
          const active = current === id
          const spokenLabel =
            id === 'saved' && savedCount > 0
              ? `${label} (${num(savedCount)})`
              : label

          return (
            <button
              key={id}
              type="button"
              className="tab"
              aria-current={active ? 'page' : undefined}
              aria-label={spokenLabel}
              onClick={() => {
                haptic(5)
                go(path)
              }}
            >
              <Icon size={22} />
              {id === 'saved' && savedCount > 0 && (
                <span className="tab-count" aria-hidden="true">
                  {num(savedCount)}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
