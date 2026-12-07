import type { ComponentType } from 'react'
import {
  AdjectivesTabIcon,
  AdverbsTabIcon,
  ArticlesTabIcon,
  ConjunctionsTabIcon,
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
  {
    id: 'articles',
    label: 'الأدوات',
    path: '/articles',
    Icon: ArticlesTabIcon,
  },
  {
    id: 'pronouns',
    label: 'الضمائر',
    path: '/pronouns',
    Icon: PronounsTabIcon,
  },
  {
    id: 'prepositions',
    label: 'حروف',
    path: '/prepositions',
    Icon: PrepositionsTabIcon,
  },
  {
    id: 'conjunctions',
    label: 'الربط',
    path: '/conjunctions',
    Icon: ConjunctionsTabIcon,
  },
  { id: 'adverbs', label: 'الظروف', path: '/adverbs', Icon: AdverbsTabIcon },
  { id: 'saved', label: 'محفوظات', path: '/saved', Icon: SavedTabIcon },
]

export function TabBar({ current, savedCount }: Props) {
  return (
    <nav className="tabbar" aria-label="التنقل الرئيسي">
      <div className="tabbar-inner">
        {TABS.map(({ id, label, path, Icon }) => (
          <button
            key={id}
            type="button"
            className="tab"
            aria-current={current === id ? 'page' : undefined}
            onClick={() => {
              haptic(5)
              go(path)
            }}
          >
            <Icon size={19} />
            <span className="tab-label">{label}</span>
            {id === 'saved' && savedCount > 0 && (
              <span className="tab-count">{num(savedCount)}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
