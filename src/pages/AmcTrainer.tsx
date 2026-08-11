import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  POINTS_PER_CORRECT,
  usePoints,
} from '../context/PointsContext'
import { useStreak } from '../context/StreakContext'
import {
  AMC_TRAINER_BANDS,
  AMC_TRAINER_POINTS_PER_CORRECT,
  amcTrainerExamTitle,
  createAmcTrainerDeck,
  getAmcTrainerPool,
  type AmcTrainerBand,
  type AmcTrainerQuestion,
} from '../data/amcTrainer'
import {
  AMC_EXAM_FILTERS,
  type AmcExam,
} from '../data/prep'
import './AmcTrainer.css'

type Phase = 'ready' | 'playing' | 'done'

const POINTS_RATE = AMC_TRAINER_POINTS_PER_CORRECT / POINTS_PER_CORRECT

const CHOICE_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const

function parseExamParam(value: string | null): AmcExam | 'all' {
  if (value === 'amc8' || value === 'amc10' || value === 'amc12') return value
  if (value === 'all') return 'all'
  return 'amc8'
}

export function AmcTrainer() {
  const [searchParams] = useSearchParams()
  const { addCorrectAnswers } = usePoints()
  const { recordActivity } = useStreak()
  const [phase, setPhase] = useState<Phase>('ready')
  const [exam, setExam] = useState<AmcExam | 'all'>(() =>
    parseExamParam(searchParams.get('exam')),
  )
  const [band, setBand] = useState<AmcTrainerBand>('all')
  const [question, setQuestion] = useState<AmcTrainerQuestion | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [activeTitle, setActiveTitle] = useState('AMC 8')
  const [poolSize, setPoolSize] = useState(0)
  const deckRef = useRef<ReturnType<typeof createAmcTrainerDeck> | null>(null)
  const correctRef = useRef(0)
  const scoredRef = useRef(false)

  const previewCount = getAmcTrainerPool(exam, band).length

  function startSession() {
    const deck = createAmcTrainerDeck(exam, band)
    const first = deck.next()
    if (!first) return

    deckRef.current = deck
    correctRef.current = 0
    scoredRef.current = false
    setActiveTitle(
      `${amcTrainerExamTitle(exam)}${
        band === 'all'
          ? ''
          : ` · ${AMC_TRAINER_BANDS.find((option) => option.id === band)?.label}`
      }`,
    )
    setPoolSize(deck.size)
    setQuestion(first)
    setSelected(null)
    setRevealed(false)
    setCorrectCount(0)
    setAnsweredCount(0)
    setPhase('playing')
  }

  function finishSession() {
    if (scoredRef.current) {
      setPhase('done')
      return
    }
    scoredRef.current = true
    addCorrectAnswers(correctRef.current, POINTS_RATE)
    recordActivity()
    setPhase('done')
  }

  function handleChoice(choiceIndex: number) {
    if (revealed || phase !== 'playing' || !question) return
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
    const next = deckRef.current?.next() ?? null
    if (!next) {
      finishSession()
      return
    }
    setQuestion(next)
    setSelected(null)
    setRevealed(false)
  }

  return (
    <main className="page trainer">
      <div className="trainer__toolbar">
        <Link to="/prep" className="trainer__back">
          ← Prep
        </Link>
        {phase === 'playing' ? (
          <span className="trainer__stats" aria-live="polite">
            {correctCount}/{answeredCount || 0} correct
          </span>
        ) : null}
      </div>

      {phase === 'ready' ? (
        <section className="trainer__panel">
          <p className="trainer__eyebrow">Prep</p>
          <h1>AMC Trainer</h1>
          <p className="trainer__support">
            Drill multi-step contest problems one at a time in official AMC
            format (five choices). Early problems are still contest openers —
            late ones are meant to take time.
          </p>

          <fieldset className="trainer__fieldset">
            <legend className="trainer__legend">Exam</legend>
            <div className="trainer__options" role="radiogroup" aria-label="Exam">
              {AMC_EXAM_FILTERS.filter((option) => option.id !== 'all').map(
                (option) => {
                  const active = exam === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`trainer__option${
                        active ? ' trainer__option--active' : ''
                      }`}
                      onClick={() => setExam(option.id as AmcExam)}
                    >
                      {option.label}
                    </button>
                  )
                },
              )}
              <button
                type="button"
                role="radio"
                aria-checked={exam === 'all'}
                className={`trainer__option${
                  exam === 'all' ? ' trainer__option--active' : ''
                }`}
                onClick={() => setExam('all')}
              >
                Mixed
              </button>
            </div>
          </fieldset>

          <fieldset className="trainer__fieldset">
            <legend className="trainer__legend">Difficulty band</legend>
            <div
              className="trainer__options"
              role="radiogroup"
              aria-label="Difficulty band"
            >
              {AMC_TRAINER_BANDS.map((option) => {
                const active = band === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`trainer__option${
                      active ? ' trainer__option--active' : ''
                    }`}
                    onClick={() => setBand(option.id)}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
            <p className="trainer__hint">
              {AMC_TRAINER_BANDS.find((option) => option.id === band)?.blurb}
            </p>
          </fieldset>

          <p className="trainer__pool">
            {previewCount > 0
              ? `${previewCount} problems ready · ${AMC_TRAINER_POINTS_PER_CORRECT} points per correct`
              : 'No problems match this filter.'}
          </p>

          <button
            type="button"
            className="trainer__cta"
            onClick={startSession}
            disabled={previewCount === 0}
          >
            Start training
          </button>
        </section>
      ) : null}

      {phase === 'playing' && question ? (
        <section className="trainer__panel trainer__panel--play" aria-live="polite">
          <p className="trainer__progress">
            {activeTitle}
            {answeredCount > 0
              ? ` · ${correctCount} correct · ${answeredCount} answered`
              : ' · Go!'}
          </p>
          <p className="trainer__problem-meta">{question.label}</p>
          <h1 className="trainer__prompt">{question.prompt}</h1>
          <ul className="trainer__choices">
            {question.choices.map((choice, choiceIndex) => {
              const isSelected = selected === choiceIndex
              const isCorrect = choiceIndex === question.correctIndex
              let stateClass = ''
              if (revealed && isCorrect) stateClass = ' trainer__choice--correct'
              else if (revealed && isSelected && !isCorrect) {
                stateClass = ' trainer__choice--wrong'
              }

              return (
                <li key={`${question.id}-${choiceIndex}`}>
                  <button
                    type="button"
                    className={`trainer__choice${stateClass}`}
                    onClick={() => handleChoice(choiceIndex)}
                    disabled={revealed}
                  >
                    <span className="trainer__choice-letter" aria-hidden="true">
                      {CHOICE_LETTERS[choiceIndex] ?? choiceIndex + 1}
                    </span>
                    <span>{choice}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {revealed ? (
            <div className="trainer__feedback">
              <p className="trainer__explanation">{question.explanation}</p>
              <div className="trainer__play-actions">
                <button type="button" className="trainer__cta" onClick={handleNext}>
                  Next problem
                </button>
                <button
                  type="button"
                  className="trainer__secondary"
                  onClick={finishSession}
                >
                  End session
                </button>
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {phase === 'done' ? (
        <section className="trainer__panel">
          <p className="trainer__eyebrow">Session complete</p>
          <h1>Nice work</h1>
          <p className="trainer__score">
            <span className="trainer__score-value">{correctCount}</span>
            <span className="trainer__score-total">
              {' '}
              correct
              {answeredCount > 0 ? ` · ${answeredCount} answered` : ''}
            </span>
          </p>
          <p className="trainer__support">
            {activeTitle}
            {poolSize > 0 ? ` · ${poolSize} in bank` : ''} · +
            {(correctCount * AMC_TRAINER_POINTS_PER_CORRECT).toLocaleString()}{' '}
            points
          </p>
          <div className="trainer__actions">
            <button
              type="button"
              className="trainer__cta"
              onClick={() => setPhase('ready')}
            >
              Train again
            </button>
            <Link to="/prep" className="trainer__secondary">
              Back to Prep
            </Link>
          </div>
        </section>
      ) : null}
    </main>
  )
}
