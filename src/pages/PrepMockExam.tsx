import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { POINTS_PER_CORRECT, usePoints } from '../context/PointsContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import {
  scrambleAssessmentChoices,
  type Question,
} from '../data/assessments'
import {
  getPrepMockExam,
  prepMockExamLabel,
  prepMockProgressId,
} from '../data/prepMockExams'
import { perfectNodeId } from './Assessment'
import './Assessment.css'

type LocationState = {
  retakeAccepted?: boolean
}

export function PrepMockExam() {
  const navigate = useNavigate()
  const location = useLocation()
  const { examId = '' } = useParams()
  const mock = getPrepMockExam(examId)
  const { addCorrectAnswers } = usePoints()
  const { recordActivity } = useStreak()
  const { completeNode, isNodeComplete } = useSavedTopics()

  const progressId = mock ? prepMockProgressId(mock.id) : ''
  const perfectId = perfectNodeId('exam')
  const enteredAsReview = mock
    ? isNodeComplete(progressId, perfectId)
    : false
  const [hasPerfect, setHasPerfect] = useState(() =>
    mock ? isNodeComplete(progressId, perfectId) : false,
  )
  const [pointsJustEarned, setPointsJustEarned] = useState<number | null>(null)
  const [reviewAccepted, setReviewAccepted] = useState(() => {
    if (!mock || !isNodeComplete(progressId, perfectId)) return true
    return Boolean((location.state as LocationState | null)?.retakeAccepted)
  })
  const dialogTitleId = useId()
  const confirmButtonRef = useRef<HTMLButtonElement>(null)

  const [assessment, setAssessment] = useState(() =>
    mock ? scrambleAssessmentChoices(mock.assessment) : undefined,
  )
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const score = useMemo(() => {
    if (!assessment || !submitted) return null
    const correct = assessment.questions.filter(
      (question) => answers[question.id] === question.correctIndex,
    ).length
    return { correct, total: assessment.questions.length }
  }, [assessment, answers, submitted])

  useEffect(() => {
    if (reviewAccepted || !enteredAsReview) return

    confirmButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') navigate('/prep')
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [reviewAccepted, enteredAsReview, navigate])

  if (!mock || !assessment) {
    return (
      <main className="page assessment">
        <Link to="/prep" className="assessment__back">
          ← Prep
        </Link>
        <h1>Mock exam not found</h1>
        <p>That AMC mock exam could not be found.</p>
      </main>
    )
  }

  const activeAssessment = assessment
  const allAnswered = activeAssessment.questions.every(
    (question) => answers[question.id] != null,
  )
  const perfect = score != null && score.correct === score.total

  function selectAnswer(question: Question, choiceIndex: number) {
    if (submitted) return
    setAnswers((current) => ({ ...current, [question.id]: choiceIndex }))
  }

  function handleSubmit() {
    if (!allAnswered || submitted || !mock) return
    const correct = activeAssessment.questions.filter(
      (question) => answers[question.id] === question.correctIndex,
    ).length
    const total = activeAssessment.questions.length
    const isPerfect = correct === total
    recordActivity()
    setSubmitted(true)
    setPointsJustEarned(null)
    completeNode(progressId, 'exam')

    if (isPerfect && !hasPerfect) {
      const earned = correct * POINTS_PER_CORRECT
      addCorrectAnswers(correct)
      completeNode(progressId, perfectId)
      setHasPerfect(true)
      setPointsJustEarned(earned)
    }
  }

  function handleRetry() {
    if (!mock) return
    setAssessment(scrambleAssessmentChoices(mock.assessment))
    setAnswers({})
    setSubmitted(false)
    setPointsJustEarned(null)
  }

  let resultMessage = ' — Review the explanations and try again.'
  if (perfect) {
    resultMessage =
      pointsJustEarned != null
        ? ' — Perfect score! Points earned.'
        : ' — Perfect score!'
  } else if (score != null && score.correct / score.total >= 0.7) {
    resultMessage = hasPerfect
      ? ' — Strong run!'
      : ' — Strong run! Try again for 100% to earn points.'
  }

  return (
    <main className="page assessment">
      <div className="assessment__layout assessment__layout--solo">
        <div className="assessment__main">
          <div className="assessment__toolbar">
            <Link to="/prep" className="assessment__back">
              ← Prep
            </Link>
            <span className="assessment__badge">
              {enteredAsReview ? 'Review' : 'Mock exam'} ·{' '}
              {prepMockExamLabel(mock.id)}
            </span>
          </div>

          <header className="assessment__header">
            <span className="assessment__eyebrow">
              Prep · {prepMockExamLabel(mock.id)} · {mock.timeMinutes} min
            </span>
            <h1>{activeAssessment.title}</h1>
            <p>
              {enteredAsReview
                ? 'Review this mock for practice. You’ve already earned the points for a perfect score.'
                : `Answer all ${activeAssessment.questions.length} questions in ${mock.timeMinutes} minutes — the same length and time limit as the official contest. Get 100% to earn points.`}
            </p>
          </header>

          <form
            className="assessment__form"
            onSubmit={(event) => {
              event.preventDefault()
              handleSubmit()
            }}
          >
            <ol className="assessment__questions">
              {activeAssessment.questions.map((question, index) => {
                const selected = answers[question.id]
                const isCorrect = selected === question.correctIndex

                return (
                  <li key={question.id} className="assessment__question">
                    <h2>
                      {index + 1}. {question.prompt}
                    </h2>
                    <div className="assessment__choices" role="radiogroup">
                      {question.choices.map((choice, choiceIndex) => {
                        const checked = selected === choiceIndex
                        let choiceClass = 'assessment__choice'
                        if (
                          submitted &&
                          choiceIndex === question.correctIndex
                        ) {
                          choiceClass += ' assessment__choice--correct'
                        } else if (submitted && checked && !isCorrect) {
                          choiceClass += ' assessment__choice--wrong'
                        } else if (checked) {
                          choiceClass += ' assessment__choice--selected'
                        }

                        return (
                          <label key={choice} className={choiceClass}>
                            <input
                              type="radio"
                              name={question.id}
                              value={choiceIndex}
                              checked={checked}
                              disabled={submitted}
                              onChange={() =>
                                selectAnswer(question, choiceIndex)
                              }
                            />
                            <span>{choice}</span>
                          </label>
                        )
                      })}
                    </div>
                    {submitted && (
                      <p className="assessment__explanation">
                        {isCorrect ? 'Correct. ' : 'Not quite. '}
                        {question.explanation}
                      </p>
                    )}
                  </li>
                )
              })}
            </ol>

            {!submitted ? (
              <button
                type="submit"
                className="assessment__submit"
                disabled={!allAnswered}
              >
                Submit mock exam
              </button>
            ) : (
              <div className="assessment__results">
                <p className="assessment__score">
                  Score: {score?.correct}/{score?.total}
                  {pointsJustEarned != null
                    ? ` · +${pointsJustEarned.toLocaleString()} points`
                    : ''}
                  {resultMessage}
                </p>
                <div className="assessment__result-actions">
                  <button
                    type="button"
                    className="assessment__submit"
                    onClick={() => navigate('/prep')}
                  >
                    Back to Prep
                  </button>
                  {!perfect ? (
                    <button
                      type="button"
                      className="assessment__submit assessment__submit--secondary"
                      onClick={handleRetry}
                    >
                      {hasPerfect ? 'Try again' : 'Try for 100%'}
                    </button>
                  ) : null}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {!reviewAccepted &&
        enteredAsReview &&
        createPortal(
          <div
            className="assessment__confirm"
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
          >
            <div className="assessment__confirm-dialog">
              <h2 id={dialogTitleId}>Review this mock exam?</h2>
              <p>
                You’ve already earned a perfect score on this mock. You can
                review it for practice, but you won’t earn points again.
              </p>
              <div className="assessment__confirm-actions">
                <button
                  type="button"
                  className="assessment__confirm-btn assessment__confirm-btn--ghost"
                  onClick={() => navigate('/prep')}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="assessment__confirm-btn"
                  ref={confirmButtonRef}
                  onClick={() => setReviewAccepted(true)}
                >
                  Review mock
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </main>
  )
}
