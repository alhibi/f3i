import { useEffect, useRef, useState } from 'react'
import { SpeakerIcon } from './Icons'
import { PolyCheckIcon, PolyLinkIcon } from './PolyglotIcons'
import { POLYGLOT_ENTRIES, POLYGLOT_LANGUAGES } from '../data/polyglot'
import { localDateKey } from '../lib/polyglotDaily'
import {
  buildMatchSession,
  MATCH_BOARDS,
  MATCH_PAIRS,
  type PolyglotMatchBoard,
} from '../lib/polyglotMatch'
import {
  applyMatchBoard,
  MATCH_XP_BOARD,
  MATCH_XP_PAIR,
  MATCH_XP_PERFECT,
  type PolyglotProgress,
} from '../lib/polyglotProgress'
import type { PolyglotEntry, PolyglotLanguage } from '../lib/polyglotTypes'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

type Props = {
  canSpeak: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
  progress: PolyglotProgress
  onCommit: (next: PolyglotProgress) => void
  /** Opens the flashcard deck on the phrases missed in this session, if any. */
  onOpenFlashcards: (missedIds: string[]) => void
}

type Phase = 'idle' | 'playing' | 'board-done' | 'done'
type Side = 'prompt' | 'choice'
type Picked = { side: Side; entryId: string }
type BoardScore = {
  xpEarned: number
  bonus: number
  clean: boolean
}
type MissedPair = { entry: PolyglotEntry; lang: PolyglotLanguage }

type PairRowProps = {
  entry: PolyglotEntry
  lang: PolyglotLanguage
  canSpeak: boolean
  speaking: string | null
  onSpeak: (key: string, text: string, lang: PolyglotLanguage) => void
}

/** One solved pair: Arabic, language, translation, pronunciation and voice. */
function MatchPairRow({
  entry,
  lang,
  canSpeak,
  speaking,
  onSpeak,
}: PairRowProps) {
  const translation = entry.tr[lang.id]
  const key = `match:${entry.id}:${lang.id}`
  const active = speaking === key
  return (
    <li className={`poly-${lang.id}${active ? ' is-speaking' : ''}`}>
      <span className="poly-match__pair-ar" lang="ar">
        {entry.ar}
      </span>
      <span className="poly-match__pair-meta">
        <span className="poly-match__pair-lang">{lang.name}</span>
        {canSpeak && (
          <button
            type="button"
            className="poly-match__speak"
            aria-label={`استمع إلى «${translation.text}» — ${translation.say} — ${lang.arName}`}
            onClick={() => {
              haptic(5)
              onSpeak(key, translation.text, lang)
            }}
          >
            <SpeakerIcon size={12} /> اسمع
          </button>
        )}
      </span>
      <span
        className="poly-match__pair-text"
        lang={lang.htmlLang}
        dir="ltr"
      >
        {translation.text}
      </span>
      <span className="poly-match__pair-say">{translation.say}</span>
    </li>
  )
}

/**
 * وصّل الخيوط: a tabletop matching board. Four Arabic phrases sit on the
 * right and four shuffled translations — each in a different language of the
 * five — sit on the left. Tap a phrase and its translation to tie the pair;
 * three clean boards make a session.
 */
export function PolyglotMatch({
  canSpeak,
  speaking,
  speak,
  progress,
  onCommit,
  onOpenFlashcards,
}: Props) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [boards, setBoards] = useState<PolyglotMatchBoard[]>([])
  const [boardIndex, setBoardIndex] = useState(0)
  const [matched, setMatched] = useState<string[]>([])
  const [picked, setPicked] = useState<Picked | null>(null)
  const [wrong, setWrong] = useState<{ promptId: string; choiceId: string } | null>(null)
  const [status, setStatus] = useState('')
  const [boardMistakes, setBoardMistakes] = useState(0)
  const [boardScore, setBoardScore] = useState<BoardScore | null>(null)
  const [missed, setMissed] = useState<MissedPair[]>([])
  const [totalXp, setTotalXp] = useState(0)
  const [cleanBoards, setCleanBoards] = useState(0)
  const boardHeadingRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)
  const wrongTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (wrongTimer.current !== null) window.clearTimeout(wrongTimer.current)
    },
    [],
  )

  // Each new phase takes focus so a keyboard player never drops to the page
  // behind the studio after starting, finishing a board or seeing the result.
  useEffect(() => {
    if (phase === 'playing') boardHeadingRef.current?.focus()
    else if (phase === 'board-done') summaryRef.current?.focus()
    else if (phase === 'done') resultRef.current?.focus()
  }, [phase, boardIndex])

  const board = boards[boardIndex]

  function start() {
    const session = buildMatchSession(
      POLYGLOT_ENTRIES,
      POLYGLOT_LANGUAGES,
      MATCH_PAIRS,
      MATCH_BOARDS,
    )
    if (session.length === 0) return
    if (wrongTimer.current !== null) {
      window.clearTimeout(wrongTimer.current)
      wrongTimer.current = null
    }
    haptic(6)
    setBoards(session)
    setBoardIndex(0)
    setMatched([])
    setPicked(null)
    setWrong(null)
    setBoardMistakes(0)
    setBoardScore(null)
    setMissed([])
    setTotalXp(0)
    setCleanBoards(0)
    setStatus('اختر عبارة عربية ثم ترجمتها الصحيحة.')
    setPhase('playing')
  }

  function pickCard(side: Side, entryId: string) {
    if (phase !== 'playing' || !board || wrong !== null) return
    if (matched.includes(entryId)) return
    haptic(4)
    if (!picked) {
      setPicked({ side, entryId })
      setStatus(
        side === 'prompt'
          ? 'اخترت عبارة. اختر الآن ترجمتها الصحيحة.'
          : 'اخترت ترجمة. اختر الآن العبارة الصحيحة.',
      )
      return
    }
    if (picked.side === side) {
      if (picked.entryId === entryId) setPicked(null)
      else setPicked({ side, entryId })
      return
    }

    const promptId = side === 'prompt' ? entryId : picked.entryId
    const choiceId = side === 'choice' ? entryId : picked.entryId
    const promptEntry = board.prompts.find((item) => item.id === promptId)
    const answer = board.choices.find((item) => item.entry.id === promptId)
    if (!promptEntry || !answer) return

    if (promptId === choiceId) {
      const nextMatched = [...matched, promptId]
      setMatched(nextMatched)
      setPicked(null)
      setWrong(null)
      haptic(8)
      setStatus(`مطابقة صحيحة: «${promptEntry.ar}» — ${answer.text}`)
      if (nextMatched.length === board.prompts.length) {
        const outcome = applyMatchBoard(
          progress,
          board.prompts.length,
          boardMistakes === 0,
          localDateKey(new Date()),
        )
        onCommit(outcome.progress)
        setBoardScore({
          xpEarned: outcome.xpEarned,
          bonus: outcome.bonus,
          clean: outcome.isClean,
        })
        setTotalXp((previous) => previous + outcome.xpEarned)
        if (outcome.isClean) setCleanBoards((previous) => previous + 1)
        setPhase('board-done')
      }
      return
    }

    haptic(18)
    setPicked(null)
    setWrong({ promptId, choiceId })
    setBoardMistakes((previous) => previous + 1)
    setMissed((previous) =>
      previous.some((item) => item.entry.id === promptId)
        ? previous
        : [...previous, { entry: promptEntry, lang: answer.lang }],
    )
    setStatus('ليست المطابقة الصحيحة. حاول مرة أخرى.')
    if (wrongTimer.current !== null) window.clearTimeout(wrongTimer.current)
    wrongTimer.current = window.setTimeout(() => {
      setWrong(null)
      wrongTimer.current = null
    }, 650)
  }

  function advanceBoard() {
    if (!board) return
    if (boardIndex + 1 >= boards.length) {
      haptic(8)
      setPhase('done')
      return
    }
    haptic(5)
    setBoardIndex(boardIndex + 1)
    setMatched([])
    setPicked(null)
    setWrong(null)
    setBoardMistakes(0)
    setBoardScore(null)
    setStatus('اختر عبارة عربية ثم ترجمتها الصحيحة.')
    setPhase('playing')
  }

  if (phase === 'idle') {
    return (
      <div className="poly-match">
        <p className="poly-match__kicker">
          <PolyLinkIcon /> وصّل الخيوط
        </p>
        <h3 className="poly-match__title">
          أربع عبارات… وأربع ترجمات تبحث عن أصحابها.
        </h3>
        <ul className="poly-match__rules">
          <li>
            {num(MATCH_BOARDS)} لوحات، في كل لوحة {num(MATCH_PAIRS)} أزواج من
            ميادين ولغات مختلفة.
          </li>
          <li>اضغط عبارة عربية ثم ترجمتها الصحيحة — أو ابدأ بالترجمة أولًا.</li>
          <li>
            +{num(MATCH_XP_PAIR)} لكل زوج، و+{num(MATCH_XP_BOARD)} لإتمام اللوحة،
            و+{num(MATCH_XP_PERFECT)} إضافية للوحة بلا خطأ.
          </li>
        </ul>
        <div className="poly-match__idle-foot">
          <button type="button" className="poly-match__start" onClick={start}>
            <PolyLinkIcon /> ابدأ التوصيل
          </button>
          <p className="poly-match__note">
            كل نقطة تجمعها تُضاف إلى رصيدك المحفوظ في الاستوديو.
          </p>
        </div>
      </div>
    )
  }

  if (phase === 'board-done' && board && boardScore) {
    const lastBoard = boardIndex + 1 >= boards.length
    return (
      <div className="poly-match poly-match--summary">
        <p className="sr-only" role="status">
          {`اكتملت اللوحة ${num(boardIndex + 1)} من ${num(boards.length)}: ${num(boardScore.xpEarned)} نقطة${boardScore.clean ? '، لوحة بلا خطأ' : ''}.`}
        </p>
        <p className="poly-match__kicker">
          <PolyCheckIcon /> اللوحة {num(boardIndex + 1)} من {num(boards.length)}
        </p>
        <h3 className="poly-match__title" ref={summaryRef} tabIndex={-1}>
          {boardScore.clean ? 'لوحة نظيفة بلا خطأ!' : 'أتممت اللوحة!'}
        </h3>
        <p className="poly-match__earned">
          +{num(boardScore.xpEarned)} نقطة
          {boardScore.bonus > 0
            ? ` (منها ${num(boardScore.bonus)} مكافآت)`
            : ''}
        </p>
        <ul className="poly-match__pairs">
          {board.choices.map((choice) => (
            <MatchPairRow
              key={choice.entry.id}
              entry={choice.entry}
              lang={choice.lang}
              canSpeak={canSpeak}
              speaking={speaking}
              onSpeak={speak}
            />
          ))}
        </ul>
        <div className="poly-match__actions">
          <button type="button" className="poly-match__start" onClick={advanceBoard}>
            {lastBoard ? 'أظهر النتيجة' : 'اللوحة التالية'}
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'done') {
    const totalPairs = boards.reduce(
      (total, item) => total + item.prompts.length,
      0,
    )
    const missedIds = missed.map((item) => item.entry.id)
    return (
      <div className="poly-match poly-match--done">
        <p className="sr-only" role="status">
          {`انتهت جولة التوصيل: ${num(boards.length)} لوحات و${num(totalPairs)} زوجًا و${num(totalXp)} نقطة.`}
        </p>
        <p className="poly-match__kicker">
          <PolyLinkIcon /> النتيجة
        </p>
        <div className="poly-match__score" aria-hidden="true">
          <b>{num(boards.length)}</b>
          <span>لوحات</span>
        </div>
        <h3 className="poly-match__title" ref={resultRef} tabIndex={-1}>
          {missed.length === 0 ? 'نسّاج الخيوط!' : 'وصلت كل الخيوط!'}
        </h3>
        <p className="poly-match__earned">+{num(totalXp)} نقطة في هذه الجولة</p>
        <p className="poly-match__note">
          {num(totalPairs)} زوجًا · {num(cleanBoards)} من {num(boards.length)}{' '}
          بلا خطأ
        </p>
        {missed.length > 0 && (
          <div className="poly-match__review">
            <h4>راجع ما أخطأت فيه</h4>
            <ul>
              {missed.map(({ entry, lang }) => (
                <MatchPairRow
                  key={`${entry.id}:${lang.id}`}
                  entry={entry}
                  lang={lang}
                  canSpeak={canSpeak}
                  speaking={speaking}
                  onSpeak={speak}
                />
              ))}
            </ul>
          </div>
        )}
        <div className="poly-match__actions">
          <button type="button" className="poly-match__start" onClick={start}>
            <PolyLinkIcon /> جولة جديدة
          </button>
          <button
            type="button"
            className="poly-match__ghost"
            onClick={() => onOpenFlashcards(missedIds)}
          >
            {missed.length > 0
              ? 'راجع أخطاءك في البطاقات'
              : 'راجع في البطاقات'}
          </button>
        </div>
      </div>
    )
  }

  if (!board) return null
  const total = board.prompts.length
  const locked = wrong !== null

  return (
    <div className="poly-match poly-match--playing">
      <div className="poly-match__top">
        <span className="poly-match__step">
          اللوحة {num(boardIndex + 1)} من {num(boards.length)}
        </span>
        <span className="poly-match__running">
          <b>{num(matched.length)}</b> / {num(total)} أزواج
        </span>
      </div>
      <div className="poly-match__meter" aria-hidden="true">
        <i style={{ width: `${(matched.length / total) * 100}%` }} />
      </div>

      <h3 className="poly-match__board-title" ref={boardHeadingRef} tabIndex={-1}>
        اختر عبارة ثم ترجمتها
      </h3>

      <div className="poly-match__cols">
        <div className="poly-match__col">
          <h4 className="poly-match__col-title">العبارة</h4>
          <ul className="poly-match__list" aria-label="العبارات العربية">
            {board.prompts.map((entry) => {
              const pair = board.choices.find(
                (choice) => choice.entry.id === entry.id,
              )
              const isMatched = matched.includes(entry.id)
              const isPicked =
                picked?.side === 'prompt' && picked.entryId === entry.id
              const isWrong = wrong?.promptId === entry.id
              return (
                <li
                  key={entry.id}
                  className={pair ? `poly-${pair.lang.id}` : undefined}
                >
                  <button
                    type="button"
                    className={`poly-match__card poly-match__card--prompt${
                      isMatched ? ' is-matched' : ''
                    }${isPicked ? ' is-picked' : ''}${
                      isWrong ? ' is-wrong' : ''
                    }`}
                    aria-pressed={isPicked}
                    aria-disabled={isMatched || locked}
                    lang="ar"
                    onClick={() => pickCard('prompt', entry.id)}
                  >
                    <span className="poly-match__card-ar">{entry.ar}</span>
                    {isMatched && (
                      <>
                        <span className="poly-match__badge" aria-hidden="true">
                          <PolyCheckIcon />
                        </span>
                        <span className="sr-only"> — تمت المطابقة</span>
                      </>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="poly-match__col">
          <h4 className="poly-match__col-title">الترجمة</h4>
          <ul className="poly-match__list" aria-label="الترجمات">
            {board.choices.map((choice) => {
              const isMatched = matched.includes(choice.entry.id)
              const isPicked =
                picked?.side === 'choice' && picked.entryId === choice.entry.id
              const isWrong = wrong?.choiceId === choice.entry.id
              return (
                <li
                  key={choice.entry.id}
                  className={`poly-${choice.lang.id}`}
                >
                  <button
                    type="button"
                    className={`poly-match__card poly-match__card--choice${
                      isMatched ? ' is-matched' : ''
                    }${isPicked ? ' is-picked' : ''}${
                      isWrong ? ' is-wrong' : ''
                    }`}
                    aria-pressed={isPicked}
                    aria-disabled={isMatched || locked}
                    onClick={() => pickCard('choice', choice.entry.id)}
                  >
                    <span className="poly-match__meta">
                      <i className="poly-match__dot" aria-hidden="true" />
                      <span
                        className="poly-match__lang"
                        lang={choice.lang.htmlLang}
                        dir="ltr"
                      >
                        {choice.lang.name}
                      </span>
                      {isMatched && (
                        <span className="poly-match__badge" aria-hidden="true">
                          <PolyCheckIcon />
                        </span>
                      )}
                    </span>
                    <span
                      className="poly-match__text"
                      lang={choice.lang.htmlLang}
                      dir="ltr"
                    >
                      {choice.text}
                    </span>
                    <span className="poly-match__say">
                      {choice.entry.tr[choice.lang.id].say}
                    </span>
                    {isMatched && (
                      <span className="sr-only"> — تمت المطابقة</span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <p className="poly-match__status" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  )
}
