import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GamePoolFilters } from '../components/GamePoolFilters'
import {
  POINTS_PER_CORRECT,
  usePoints,
} from '../context/PointsContext'
import { useGrade } from '../context/GradeContext'
import { useStreak } from '../context/StreakContext'
import type { Question } from '../data/assessments'
import {
  CLASSIC_ALL_COURSES,
  CLASSIC_DURATIONS,
  CLASSIC_POINTS_PER_CORRECT,
  createClassicDeck,
  encodeGamePool,
  formatClassicTime,
  getGamePoolTitle,
  type ClassicDurationSeconds,
  type GameSubjectFilter,
} from '../data/games'
import './ClassicGame.css'

type Phase = 'ready' | 'playing' | 'done'

const CLASSIC_POINTS_RATE = CLASSIC_POINTS_PER_CORRECT / POINTS_PER_CORRECT

export function ClassicGame() {
  const { addCorrectAnswers } = usePoints()
  const { grade, setGrade } = useGrade()
  const { recordActivity } = useStreak()
  const [phase, setPhase] = useState<Phase>('ready')
  const [subject, setSubject] = useState<GameSubjectFilter>('all')
  const [courseSelection, setCourseSelection] =
    useState<string>(CLASSIC_ALL_COURSES)
  const [duration, setDuration] = useState<ClassicDurationSeconds>(120)
  const [secondsLeft, setSecondsLeft] = useState(120)
  const [question, setQuestion] = useState<Question | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [activeCourseTitle, setActiveCourseTitle] = useState('All courses')
  const deckRef = useRef<ReturnType<typeof createClassicDeck> | null>(null)
  const finishedRef = useRef(false)
  const correctRef = useRef(0)

  function finishRound() {
    if (finishedRef.current) return
    finishedRef.current = true
    addCorrectAnswers(correctRef.current, CLASSIC_POINTS_RATE)
    recordActivity()
    setPhase('done')
  }

  const poolId = encodeGamePool(subject, courseSelection)

  function startRound() {
    const deck = createClassicDeck(poolId, grade)
    const first = deck.next()
    if (!first) return

    deckRef.current = deck
    finishedRef.current = false
    correctRef.current = 0
    setActiveCourseTitle(getGamePoolTitle(poolId, grade))
    setQuestion(first)
    setSecondsLeft(duration)
    setSelected(null)
    setCorrectCount(0)
    setAnsweredCount(0)
    setRevealed(false)
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') return

    if (secondsLeft <= 0) {
      if (finishedRef.current) return
      finishedRef.current = true
      addCorrectAnswers(correctRef.current, CLASSIC_POINTS_RATE)
      recordActivity()
      setPhase('done')
      return
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((current) => current - 1)
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [phase, secondsLeft, addCorrectAnswers, recordActivity])

  function handleChoice(choiceIndex: number) {
    if (revealed || phase !== 'playing' || !question || secondsLeft <= 0) return

    const isCorrect = choiceIndex === question.correctIndex
    setSelected(choiceIndex)
    setRevealed(true)
    setAnsweredCount((count) => count + 1)
    if (isCorrect) {
      correctRef.current += 1
      setCorrectCount((count) => count + 1)
    }
  }

  function handleNext() {
    if (!revealed || phase !== 'playing') return

    if (secondsLeft <= 0) {
      finishRound()
      return
    }

    const next = deckRef.current?.next() ?? null
    if (!next) {
      finishRound()
      return
    }

    setQuestion(next)
    setSelected(null)
    setRevealed(false)
  }

  const timerUrgent = phase === 'playing' && secondsLeft <= 10
  const durationLabel =
    CLASSIC_DURATIONS.find((option) => option.seconds === duration)?.label ??
    formatClassicTime(duration)

  return (
    <main className="page classic">
      <div className="classic__toolbar">
        <Link to="/games" className="classic__back">
          ← Games
        </Link>
        {phase === 'playing' ? (
          <span
            className={`classic__timer${timerUrgent ? ' classic__timer--urgent' : ''}`}
            aria-live="polite"
          >
            {formatClassicTime(secondsLeft)}
          </span>
        ) : null}
      </div>

      {phase === 'ready' ? (
        <section className="classic__panel">
          <p className="classic__eyebrow">Game</p>
          <h1>Classic</h1>
          <p className="classic__support">
            Choose a grade, subject or course, and how long to play. Answer until
            time runs out — each correct answer is worth{' '}
            {CLASSIC_POINTS_PER_CORRECT} points.
          </p>

          <GamePoolFilters
            grade={grade}
            subject={subject}
            courseSelection={courseSelection}
            onGradeChange={setGrade}
            onSubjectChange={setSubject}
            onCourseChange={setCourseSelection}
          />

          <fieldset className="classic__duration">
            <legend className="classic__duration-legend">Round length</legend>
            <div
              className="classic__duration-options"
              role="radiogroup"
              aria-label="Round length"
            >
              {CLASSIC_DURATIONS.map((option) => {
                const selectedDuration = duration === option.seconds
                return (
                  <button
                    key={option.seconds}
                    type="button"
                    role="radio"
                    aria-checked={selectedDuration}
                    className={`classic__duration-option${
                      selectedDuration
                        ? ' classic__duration-option--active'
                        : ''
                    }`}
                    onClick={() => setDuration(option.seconds)}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="classic__actions">
            <button type="button" className="classic__cta" onClick={startRound}>
              Start {durationLabel} round
            </button>
          </div>
        </section>
      ) : null}

      {phase === 'playing' && question ? (
        <section
          className="classic__panel classic__panel--play"
          aria-live="polite"
        >
          <p className="classic__progress">
            {activeCourseTitle}
            {answeredCount > 0
              ? ` · ${correctCount} correct · ${answeredCount} answered`
              : ' · Go!'}
          </p>
          <h1 className="classic__prompt">{question.prompt}</h1>
          <ul className="classic__choices">
            {question.choices.map((choice, choiceIndex) => {
              const isSelected = selected === choiceIndex
              const isCorrect = choiceIndex === question.correctIndex
              let stateClass = ''
              if (revealed && isCorrect) stateClass = ' classic__choice--correct'
              else if (revealed && isSelected && !isCorrect) {
                stateClass = ' classic__choice--wrong'
              }

              return (
                <li key={`${question.id}-${choiceIndex}`}>
                  <button
                    type="button"
                    className={`classic__choice${stateClass}`}
                    onClick={() => handleChoice(choiceIndex)}
                    disabled={revealed || secondsLeft <= 0}
                  >
                    {choice}
                  </button>
                </li>
              )
            })}
          </ul>

          {revealed ? (
            <div className="classic__feedback">
              <p className="classic__explanation">{question.explanation}</p>
              <button type="button" className="classic__cta" onClick={handleNext}>
                {secondsLeft <= 0 ? 'See results' : 'Next'}
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      {phase === 'done' ? (
        <section className="classic__panel">
          <p className="classic__eyebrow">Time’s up</p>
          <h1>Nice work</h1>
          <p className="classic__score">
            <span className="classic__score-value">{correctCount}</span>
            <span className="classic__score-total">
              {' '}
              correct
              {answeredCount > 0 ? ` · ${answeredCount} answered` : ''}
            </span>
          </p>
          <p className="classic__support">
            {activeCourseTitle} · +
            {(correctCount * CLASSIC_POINTS_PER_CORRECT).toLocaleString()}{' '}
            points added to your score.
          </p>
          <div className="classic__actions">
            <button
              type="button"
              className="classic__cta"
              onClick={() => setPhase('ready')}
            >
              Play again
            </button>
            <Link to="/games" className="classic__secondary">
              Back to Games
            </Link>
          </div>
        </section>
      ) : null}
    </main>
  )
}
