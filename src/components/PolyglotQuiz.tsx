import { useEffect, useRef, useState } from 'react'
import { SpeakerIcon } from './Icons'
import { PolyBoltIcon, PolyCheckIcon } from './PolyglotIcons'
import {
  POLYGLOT_ENTRIES,
  POLYGLOT_LANGUAGES,
} from '../data/polyglot'
import { localDateKey } from '../lib/polyglotDaily'
import {
  applyQuizRound,
  QUIZ_LENGTH,
  QUIZ_XP_CORRECT,
  QUIZ_XP_FINISH,
  QUIZ_XP_PERFECT,
  type PolyglotProgress,
} from '../lib/polyglotProgress'
import {
  buildQuiz,
  type PolyglotQuizQuestion,
} from '../lib/polyglotQuiz'
import type { PolyglotLanguage } from '../lib/polyglotTypes'
import { haptic } from '../lib/speech'
import { num } from '../lib/text'

type Props = {
  canSpeak: boolean
  speaking: string | null
  speak: (key: string, text: string, lang: PolyglotLanguage) => void
  progress: PolyglotProgress
  onCommit: (next: PolyglotProgress) => void
  /** Opens the flashcard deck on the phrases missed in this round, if any. */
  onOpenFlashcards: (missedIds: string[]) => void
}

type Phase = 'idle' | 'playing' | 'done'

type AnswerRecord = {
  question: PolyglotQuizQuestion
  picked: number
  correct: boolean
}

type QuizResult = {
  answers: AnswerRecord[]
  xpEarned: number
  bonus: number
  isBest: boolean
}

function resultTitle(correct: number, total: number): string {
  if (correct === total) return 'أسطورة الخمس!'
  if (correct >= total * 0.7) return 'رائع جدًا!'
  if (correct >= total * 0.4) return 'جيد، واصل!'
  return 'البداية دائمًا صعبة!'
}

/**
 * تحدي الخمسة: a ten-question arcade round in a dark stage. Each question
 * asks for a translation, the Arabic phrase, or the line behind a
 * pronunciation; the four choices mix one correct answer with three others.
 */
export function PolyglotQuiz({
  canSpeak,
  speaking,
  speak,
  progress,
  onCommit,
  onOpenFlashcards,
}: Props) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [questions, setQuestions] = useState<PolyglotQuizQuestion[]>([])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [runStreak, setRunStreak] = useState(0)
  const [result, setResult] = useState<QuizResult | null>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const questionRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (phase === 'playing' && picked !== null) nextRef.current?.focus()
  }, [phase, picked])

  // Each new question takes focus so a keyboard player never drops back to
  // the page behind the studio after pressing «التالي».
  useEffect(() => {
    if (phase === 'playing' && picked === null) questionRef.current?.focus()
  }, [phase, index, picked])

  useEffect(() => {
    if (phase === 'done') resultRef.current?.focus()
  }, [phase])

  function start() {
    const round = buildQuiz(
      POLYGLOT_ENTRIES,
      POLYGLOT_LANGUAGES,
      QUIZ_LENGTH,
    )
    if (round.length === 0) return
    haptic(6)
    setQuestions(round)
    setIndex(0)
    setPicked(null)
    setAnswers([])
    setRunStreak(0)
    setResult(null)
    setPhase('playing')
  }

  function pick(option: number) {
    if (phase !== 'playing' || picked !== null) return
    const question = questions[index]
    if (!question) return
    const correct = option === question.answer
    haptic(correct ? 8 : 18)
    setPicked(option)
    setAnswers((previous) => [
      ...previous,
      { question, picked: option, correct },
    ])
    setRunStreak((previous) => (correct ? previous + 1 : 0))
  }

  function advance() {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setPicked(null)
      return
    }
    const correct = answers.filter((answer) => answer.correct).length
    const total = questions.length
    const outcome = applyQuizRound(
      progress,
      correct,
      total,
      localDateKey(new Date()),
    )
    onCommit(outcome.progress)
    setResult({
      answers,
      xpEarned: outcome.xpEarned,
      bonus: outcome.bonus,
      isBest: outcome.isBest,
    })
    setPhase('done')
  }

  if (phase === 'idle') {
    return (
      <div className="poly-quiz">
        <p className="poly-quiz__kicker">
          <PolyBoltIcon /> تحدي الخمسة
        </p>
        <h3 className="poly-quiz__title">عشر أسئلة… وخمس لغات: كم ستصيب؟</h3>
        <ul className="poly-quiz__rules">
          <li>
            {num(QUIZ_LENGTH)} أسئلة عشوائية من {num(POLYGLOT_ENTRIES.length)}{' '}
            عبارة.
          </li>
          <li>أربعة خيارات لكل سؤال، وخيار واحد فقط صحيح.</li>
          <li>
            +{num(QUIZ_XP_CORRECT)} لكل إجابة صحيحة، و+
            {num(QUIZ_XP_FINISH)} لإكمال الجولة، و+{num(QUIZ_XP_PERFECT)} لجولة
            كاملة بلا خطأ.
          </li>
        </ul>
        <div className="poly-quiz__idle-foot">
          <button type="button" className="poly-quiz__start" onClick={start}>
            <PolyBoltIcon /> ابدأ التحدي
          </button>
          <p className="poly-quiz__record">
            {progress.bestTotal > 0
              ? `أفضل نتيجة: ${num(progress.best)} من ${num(progress.bestTotal)}`
              : 'لم تلعب جولة بعد.'}
            {progress.rounds > 0 ? ` · ${num(progress.rounds)} جولة` : ''}
          </p>
        </div>
      </div>
    )
  }

  if (phase === 'done' && result) {
    const correct = result.answers.filter((answer) => answer.correct).length
    const total = result.answers.length
    const missed = result.answers.filter((answer) => !answer.correct)
    return (
      <div className="poly-quiz poly-quiz--done">
        <p className="sr-only" role="status">
          {`انتهى التحدي: ${num(correct)} من ${num(total)} إجابة صحيحة. ${resultTitle(correct, total)}`}
        </p>
        <p className="poly-quiz__kicker">
          <PolyBoltIcon /> النتيجة
        </p>
        <div
          className="poly-quiz__score"
          aria-label={`${num(correct)} من ${num(total)} إجابات صحيحة`}
        >
          <b>{num(correct)}</b>
          <span>/ {num(total)}</span>
        </div>
        <h3 className="poly-quiz__title" ref={resultRef} tabIndex={-1}>
          {resultTitle(correct, total)}
        </h3>
        <p className="poly-quiz__earned">
          +{num(result.xpEarned)} نقطة
          {result.bonus > 0 ? ` (منها ${num(result.bonus)} مكافآت)` : ''}
          {result.isBest ? ' · رقم قياسي جديد!' : ''}
        </p>
        {missed.length > 0 && (
          <div className="poly-quiz__review">
            <h4>راجع ما فاتك</h4>
            <ul>
              {missed.map(({ question }) => (
                <li
                  key={question.entry.id}
                  className={`poly-${question.lang.id}`}
                >
                  <span className="poly-quiz__review-ar" lang="ar">
                    {question.entry.ar}
                  </span>
                  <span className="poly-quiz__review-lang">
                    {question.lang.name}
                  </span>
                  <span
                    className="poly-quiz__review-ans"
                    lang={question.lang.htmlLang}
                    dir="ltr"
                  >
                    {question.entry.tr[question.lang.id].text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="poly-quiz__done-actions">
          <button type="button" className="poly-quiz__start" onClick={start}>
            <PolyBoltIcon /> جولة جديدة
          </button>
          <button
            type="button"
            className="poly-quiz__ghost"
            onClick={() =>
              onOpenFlashcards(
                missed.map(({ question }) => question.entry.id),
              )
            }
          >
            {missed.length > 0 ? 'راجع أخطاءك في البطاقات' : 'راجع في البطاقات'}
          </button>
        </div>
      </div>
    )
  }

  const question = questions[index]
  if (!question) return null
  const translation = question.entry.tr[question.lang.id]
  const correctCount = answers.filter((answer) => answer.correct).length
  const wasCorrect = picked === question.answer
  const optionsAreArabic = question.kind === 'lang-to-ar'
  const promptKey = `quiz:${question.entry.id}:${question.lang.id}`

  return (
    <div className={`poly-quiz poly-quiz--playing poly-${question.lang.id}`}>
      <div className="poly-quiz__top">
        <span className="poly-quiz__step">
          السؤال {num(index + 1)} من {num(questions.length)}
        </span>
        <span className="poly-quiz__running">
          <b>{num(correctCount * QUIZ_XP_CORRECT)}</b> نقطة
          {runStreak >= 2 ? ` · ${num(runStreak)} متتالية` : ''}
        </span>
      </div>
      <div className="poly-quiz__meter" aria-hidden="true">
        <i
          style={{
            width: `${((index + (picked !== null ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="poly-quiz__question" ref={questionRef} tabIndex={-1}>
        <div className="poly-quiz__ask">
          <span className="poly-quiz__lang">
          <i aria-hidden="true" />
          <span lang={question.lang.htmlLang} dir="ltr">
            {question.lang.name}
          </span>
        </span>
        <p className="poly-quiz__ask-line">{question.ask}</p>
      </div>

      <div className="poly-quiz__prompt-box">
        {question.kind === 'ar-to-lang' ? (
          <p className="poly-quiz__prompt poly-quiz__prompt--ar" lang="ar">
            {question.prompt}
          </p>
        ) : (
          <>
            <p
              className="poly-quiz__prompt"
              lang={question.lang.htmlLang}
              dir="ltr"
            >
              {question.kind === 'say-to-lang'
                ? `«${question.prompt}»`
                : question.prompt}
            </p>
            {question.promptSay && (
              <p className="poly-quiz__prompt-say">{question.promptSay}</p>
            )}
            {canSpeak && question.kind === 'lang-to-ar' && (
              <button
                type="button"
                className={`poly-quiz__listen${
                  speaking === promptKey ? ' is-speaking' : ''
                }`}
                onClick={() => {
                  haptic(5)
                  speak(promptKey, translation.text, question.lang)
                }}
                aria-label={`استمع إلى «${translation.text}» — ${translation.say} — ${question.lang.arName}`}
              >
                <SpeakerIcon size={14} /> اسمع
              </button>
            )}
          </>
        )}
      </div>

      </div>

      <ul className="poly-quiz__options">
        {question.options.map((option, optionIndex) => {
          const isPicked = picked === optionIndex
          const isAnswer = optionIndex === question.answer
          const state =
            picked === null
              ? ''
              : isAnswer
                ? ' is-correct'
                : isPicked
                  ? ' is-wrong'
                  : ' is-dim'
          return (
            <li key={`${option.entryId}-${optionIndex}`}>
              <button
                type="button"
                className={`poly-quiz__option${state}`}
                disabled={picked !== null}
                onClick={() => pick(optionIndex)}
                lang={optionsAreArabic ? 'ar' : question.lang.htmlLang}
                dir={optionsAreArabic ? 'rtl' : 'ltr'}
              >
                <span className="poly-quiz__option-mark" aria-hidden="true">
                  {picked !== null && isAnswer ? (
                    <PolyCheckIcon />
                  ) : (
                    num(optionIndex + 1)
                  )}
                </span>
                <span className="poly-quiz__option-text">{option.text}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {picked !== null && (
        <div
          className={`poly-quiz__feedback${wasCorrect ? ' is-correct' : ' is-wrong'}`}
          role="status"
          aria-live="polite"
        >
          <p>
            {wasCorrect ? (
              `إجابة صحيحة! +${num(QUIZ_XP_CORRECT)} نقطة`
            ) : (
              <>
                الإجابة الصحيحة:{' '}
                <b
                  lang={optionsAreArabic ? 'ar' : question.lang.htmlLang}
                  dir={optionsAreArabic ? 'rtl' : 'ltr'}
                >
                  {question.options[question.answer]?.text}
                </b>
              </>
            )}
          </p>
          <button
            ref={nextRef}
            type="button"
            className="poly-quiz__next"
            onClick={advance}
          >
            {index + 1 >= questions.length ? 'أظهر النتيجة' : 'التالي'}
          </button>
        </div>
      )}
    </div>
  )
}
