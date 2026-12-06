import {
  AdjectiveIcon,
  AdverbIcon,
  BookmarkIcon,
  LayersIcon,
  NounIcon,
  PrepositionIcon,
} from './Icons'
import { go } from '../lib/route'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

type Props = {
  current:
    | 'home'
    | 'adjectives'
    | 'nouns'
    | 'prepositions'
    | 'adverbs'
    | 'saved'
  savedCount: number
}

export function TabBar({ current, savedCount }: Props) {
  return (
    <nav className="tabbar" aria-label="التنقل الرئيسي">
      <div className="tabbar-inner">
        <button
          type="button"
          className="tab"
          aria-current={current === 'home' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/')
          }}
        >
          <LayersIcon size={19} />
          <span>الأفعال</span>
        </button>
        <button
          type="button"
          className="tab"
          aria-current={current === 'adjectives' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/adjectives')
          }}
        >
          <AdjectiveIcon size={19} />
          <span>الصفات</span>
        </button>
        <button
          type="button"
          className="tab"
          aria-current={current === 'nouns' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/nouns')
          }}
        >
          <NounIcon size={19} />
          <span>الأسماء</span>
        </button>
        <button
          type="button"
          className="tab"
          aria-current={current === 'prepositions' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/prepositions')
          }}
        >
          <PrepositionIcon size={19} />
          <span>حروف</span>
        </button>
        <button
          type="button"
          className="tab"
          aria-current={current === 'adverbs' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/adverbs')
          }}
        >
          <AdverbIcon size={19} />
          <span>الظروف</span>
        </button>
        <button
          type="button"
          className="tab"
          aria-current={current === 'saved' ? 'page' : undefined}
          onClick={() => {
            haptic(5)
            go('/saved')
          }}
        >
          <BookmarkIcon size={19} />
          <span>محفوظات</span>
          {savedCount > 0 && <span className="tab-count">{num(savedCount)}</span>}
        </button>
      </div>
    </nav>
  )
}
