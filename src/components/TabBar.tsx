import type { ComponentType } from 'react'
import {
  AdjectiveIcon,
  AdverbIcon,
  ArticleIcon,
  BookmarkIcon,
  ConjunctionIcon,
  LayersIcon,
  NounIcon,
  PrepositionIcon,
  PronounIcon,
} from './Icons'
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
  { id: 'home', label: 'الأفعال', path: '/', Icon: LayersIcon },
  { id: 'adjectives', label: 'الصفات', path: '/adjectives', Icon: AdjectiveIcon },
  { id: 'nouns', label: 'الأسماء', path: '/nouns', Icon: NounIcon },
  {
    id: 'articles',
    label: 'الأدوات',
    path: '/articles',
    Icon: ArticleIcon,
  },
  {
    id: 'pronouns',
    label: 'الضمائر',
    path: '/pronouns',
    Icon: PronounIcon,
  },
  {
    id: 'prepositions',
    label: 'حروف',
    path: '/prepositions',
    Icon: PrepositionIcon,
  },
  {
    id: 'conjunctions',
    label: 'الربط',
    path: '/conjunctions',
    Icon: ConjunctionIcon,
  },
  { id: 'adverbs', label: 'الظروف', path: '/adverbs', Icon: AdverbIcon },
  { id: 'saved', label: 'محفوظات', path: '/saved', Icon: BookmarkIcon },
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
