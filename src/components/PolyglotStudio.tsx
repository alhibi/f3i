import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  PolyBoltIcon,
  PolyCalendarIcon,
  PolyCheckIcon,
  PolyDeckIcon,
  PolyFlameIcon,
  PolyLinkIcon,
  PolyStar,
} from './PolyglotIcons'
import { PolyglotDailyCard } from './PolyglotDailyCard'
import { PolyglotFlashcards } from './PolyglotFlashcards'
import { PolyglotMatch } from './PolyglotMatch'
import { PolyglotQuiz } from './PolyglotQuiz'
import { polyglotKnownCount } from '../lib/polyglot'
import {
  emptyPolyglotProgress,
  polyglotRank,
  QUIZ_LENGTH,
  usePolyglotProgress,
} from '../lib/polyglotProgress'
import type { PolyglotLanguage } from '../lib/polyglotTypes'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

export type PolyglotStudioMode = 'daily' | 'quiz' | 'flash' | 'match'

type Props = {
  mode: PolyglotStudioMode
  onModeChange: (mode: PolyglotStudioMode) => void
  canSpeak: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
}

type Tab = {
  id: PolyglotStudioMode
  label: string
  hint: string
  Icon: () => ReactNode
}

const TABS: readonly Tab[] = [
  {
    id: 'daily',
    label: 'عبارة اليوم',
    hint: 'جملة جديدة كل يوم',
    Icon: PolyCalendarIcon,
  },
  {
    id: 'quiz',
    label: 'تحدي الخمسة',
    hint: `${num(QUIZ_LENGTH)} أسئلة واختيار`,
    Icon: PolyBoltIcon,
  },
  {
    id: 'flash',
    label: 'بطاقات الجيب',
    hint: 'اقلب واكتشف الخمس',
    Icon: PolyDeckIcon,
  },
  {
    id: 'match',
    label: 'وصّل الخيوط',
    hint: 'طابق كل عبارة بترجمتها',
    Icon: PolyLinkIcon,
  },
]

/**
 * استوديو خمس لغات: a local-only playroom with four differently designed
 * modes — a tear-off daily phrase sheet, a dark quiz arena, a deck of flip
 * cards, and a tabletop matching board — under one journey ticket that keeps
 * XP, rank, day streak, mastered cards and the best quiz score in this browser.
 */
export function PolyglotStudio({
  mode,
  onModeChange,
  canSpeak,
  speaking,
  speak,
}: Props) {
  const { progress, commit } = usePolyglotProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  // When a quiz round ends with misses, the deck opens on exactly those cards.
  const [reviewIds, setReviewIds] = useState<readonly string[] | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const rank = polyglotRank(progress.xp)
  const knownCount = useMemo(
    () => polyglotKnownCount(progress.known),
    [progress.known],
  )
  const hasProgress =
    progress.xp > 0 ||
    progress.streak > 0 ||
    progress.rounds > 0 ||
    knownCount > 0

  function select(next: PolyglotStudioMode) {
    if (next === mode) return
    haptic(5)
    onModeChange(next)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1
    // RTL: the visually next tab sits on the left.
    if (event.key === 'ArrowLeft') next = (index + 1) % TABS.length
    else if (event.key === 'ArrowRight') next = (index - 1 + TABS.length) % TABS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = TABS.length - 1
    if (next < 0) return
    event.preventDefault()
    select(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  function openFlashcards(missedIds: readonly string[]) {
    haptic(6)
    setReviewIds(missedIds.length > 0 ? missedIds : null)
    select('flash')
  }

  function exitReview() {
    haptic(5)
    setReviewIds(null)
  }

  function resetProgress() {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    haptic(8)
    commit(emptyPolyglotProgress())
    setConfirmReset(false)
  }

  return (
    <section className="poly-studio" aria-labelledby="poly-studio-title">
      <header className="poly-studio__head">
        <p className="poly-studio__kicker">
          <span className="poly-studio__spark" aria-hidden="true">
            <PolyStar />
          </span>
          استوديو خمس لغات
        </p>
        <h2 className="poly-studio__title" id="poly-studio-title">
          تعلّمها وأنت تلعب
        </h2>
        <p className="poly-studio__sub">
          أربعة أنماط مختلفة: عبارة يومية، تحدٍّ سريع، بطاقات تُقلب، ولوحة توصيل.
          كل نقطة تجمعها تبقى على جهازك وحده.
        </p>
      </header>

      <div
        className="poly-journey"
        role="group"
        aria-label="رتبتك وتقدمك المحفوظان على هذا الجهاز"
      >
        <div className="poly-journey__rank">
          <span className="poly-journey__eyebrow">
            رتبتك · المستوى {num(rank.level)}
          </span>
          <b className="poly-journey__title">{rank.title}</b>
          <div
            className="poly-journey__meter"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rank.pct}
            aria-label={`التقدم إلى «${rank.nextTitle ?? 'أعلى رتبة'}»`}
          >
            <i style={{ width: `${rank.pct}%` }} />
          </div>
          <span className="poly-journey__next">
            {rank.nextAt === null
              ? `${num(progress.xp)} نقطة · وصلت إلى أعلى رتبة`
              : `${num(progress.xp)} نقطة · ${num(rank.nextAt - progress.xp)} نقطة إلى «${rank.nextTitle}»`}
          </span>
        </div>
        <ul className="poly-journey__cells">
          <li>
            <PolyFlameIcon />
            <b>{num(progress.streak)}</b>
            <span>يوم متتالٍ</span>
          </li>
          <li>
            <PolyCheckIcon />
            <b>{num(knownCount)}</b>
            <span>عبارة أتقنتها</span>
          </li>
          <li>
            <PolyBoltIcon />
            <b>
              {progress.bestTotal > 0
                ? `${num(progress.best)}/${num(progress.bestTotal)}`
                : '—'}
            </b>
            <span>أفضل تحدٍّ</span>
          </li>
        </ul>
      </div>

      {hasProgress && (
        <button
          type="button"
          className={`poly-journey__reset${confirmReset ? ' is-armed' : ''}`}
          onClick={resetProgress}
          onBlur={() => setConfirmReset(false)}
        >
          {confirmReset ? 'اضغط ثانية للتأكيد' : 'إعادة ضبط التقدم'}
        </button>
      )}

      <div className="poly-studio__tabs" role="tablist" aria-label="أنماط التعلم">
        {TABS.map((tab, index) => {
          const active = mode === tab.id
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`poly-tab-${tab.id}`}
              className={`poly-studio__tab poly-studio__tab--${tab.id}${
                active ? ' is-active' : ''
              }`}
              aria-selected={active}
              aria-controls={`poly-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="poly-studio__tab-icon" aria-hidden="true">
                <tab.Icon />
              </span>
              <span className="poly-studio__tab-text">
                <b>{tab.label}</b>
                <i>{tab.hint}</i>
              </span>
            </button>
          )
        })}
      </div>

      <div className="poly-studio__panels">
        <div
          id="poly-panel-daily"
          className="poly-studio__panel"
          role="tabpanel"
          aria-labelledby="poly-tab-daily"
          hidden={mode !== 'daily'}
        >
          <PolyglotDailyCard
            canSpeak={canSpeak}
            speaking={speaking}
            speak={speak}
          />
        </div>
        <div
          id="poly-panel-quiz"
          className="poly-studio__panel"
          role="tabpanel"
          aria-labelledby="poly-tab-quiz"
          hidden={mode !== 'quiz'}
        >
          <PolyglotQuiz
            canSpeak={canSpeak}
            speaking={speaking}
            speak={speak}
            progress={progress}
            onCommit={commit}
            onOpenFlashcards={openFlashcards}
          />
        </div>
        <div
          id="poly-panel-flash"
          className="poly-studio__panel"
          role="tabpanel"
          aria-labelledby="poly-tab-flash"
          hidden={mode !== 'flash'}
        >
          <PolyglotFlashcards
            key={reviewIds ? `review:${reviewIds.join('|')}` : 'all'}
            canSpeak={canSpeak}
            speaking={speaking}
            speak={speak}
            progress={progress}
            onCommit={commit}
            reviewIds={reviewIds}
            onExitReview={exitReview}
          />
        </div>
        <div
          id="poly-panel-match"
          className="poly-studio__panel"
          role="tabpanel"
          aria-labelledby="poly-tab-match"
          hidden={mode !== 'match'}
        >
          <PolyglotMatch
            canSpeak={canSpeak}
            speaking={speaking}
            speak={speak}
            progress={progress}
            onCommit={commit}
            onOpenFlashcards={openFlashcards}
          />
        </div>
      </div>
    </section>
  )
}
