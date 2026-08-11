import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CoursePathSidebar } from '../components/CoursePathSidebar'
import { useGrade } from '../context/GradeContext'
import { POINTS_PER_CORRECT, usePoints } from '../context/PointsContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import {
  getExam,
  getQuiz,
  type Question,
  scrambleAssessmentChoices,
} from '../data/assessments'
import { getPassThreshold, scaleAssessment } from '../data/difficulty'
import { DIFFICULTY_LABELS, getTopicMaterial } from '../data/grades'
import { getStage, getTopicById } from '../data/topics'
import './Assessment.css'

type Mode = 'quiz' | 'exam'

type LocationState = {
  retakeAccepted?: boolean
}

/** Stored after a 100% score; used to gate review mode and points. */
export function perfectNodeId(nodeId: string) {
  return `${nodeId}-perfect`
}

export function AssessmentPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { topicId = '', stageId = '' } = useParams()
  const { grade } = useGrade()
  const { addCorrectAnswers } = usePoints()
  const { recordActivity } = useStreak()
  const { completeNode, isNodeComplete } = useSavedTopics()
  const mode: Mode = stageId ? 'quiz' : 'exam'
  const gradeMaterial = getTopicMaterial(topicId, grade)
  const difficulty = gradeMaterial?.difficulty ?? 'core'
  const currentNodeId = mode === 'quiz' ? `${stageId}-quiz` : 'exam'
  const perfectId = perfectNodeId(currentNodeId)
  const enteredAsReview = isNodeComplete(topicId, perfectId)
  const [hasPerfect, setHasPerfect] = useState(
    () => isNodeComplete(topicId, perfectId),
  )
  const [pointsJustEarned, setPointsJustEarned] = useState<number | null>(null)
  const [reviewAccepted, setReviewAccepted] = useState(() => {
    if (!isNodeComplete(topicId, perfectId)) return true
    return Boolean((location.state as LocationState | null)?.retakeAccepted)
  })
  const dialogTitleId = useId()
  const confirmButtonRef = useRef<HTMLButtonElement>(null)

  const topic = getTopicById(topicId)
  const [assessment, setAssessment] = useState(() => {
    const base =
      mode === 'quiz' ? getQuiz(topicId, stageId) : getExam(topicId)
    if (!base) return undefined
    return scrambleAssessmentChoices(scaleAssessment(base, difficulty))
  })
  const stageResult = mode === 'quiz' ? getStage(topicId, stageId) : undefined

  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const score = useMemo(() => {
    if (!assessment || !submitted) return null
    const correct = assessment.questions.filter(
      (question) => answers[question.id] === question.correctIndex,
    ).length
    return { correct, total: assessment.questions.length }
  }, [assessment, answers, submitted])

  const lessonPath =
    mode === 'quiz'
      ? `/course/${topicId}/${stageId}`
      : topic
        ? `/course/${topicId}/${topic.stages[topic.stages.length - 1].id}`
        : `/explore/${topicId}`

  useEffect(() => {
    if (reviewAccepted || !enteredAsReview) return

    confirmButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') navigate(lessonPath)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [reviewAccepted, enteredAsReview, navigate, lessonPath])

  if (!topic || !assessment) {
    return (
      <main className="page assessment">
        <Link to="/explore" className="assessment__back">
          ← Back
        </Link>
        <h1>Assessment not found</h1>
        <p>This quiz or exam could not be found.</p>
      </main>
    )
  }

  const activeAssessment = assessment
  const overviewPath = `/explore/${topic.id}`
  const allAnswered = activeAssessment.questions.every(
    (question) => answers[question.id] != null,
  )
  const passThreshold = getPassThreshold(difficulty)
  const passPercent = Math.round(passThreshold * 100)
  const kindLabel = mode === 'quiz' ? 'quiz' : 'exam'
  const showBack =
    mode === 'exam' ||
    enteredAsReview ||
    isNodeComplete(topicId, currentNodeId)

  function selectAnswer(question: Question, choiceIndex: number) {
    if (submitted) return
    setAnswers((current) => ({ ...current, [question.id]: choiceIndex }))
  }

  function handleSubmit() {
    if (!allAnswered || submitted) return
    const correct = activeAssessment.questions.filter(
      (question) => answers[question.id] === question.correctIndex,
    ).length
    const total = activeAssessment.questions.length
    const didPass = correct / total >= passThreshold
    const perfect = correct === total
    recordActivity()
    setSubmitted(true)
    setPointsJustEarned(null)

    if (didPass) {
      if (mode === 'quiz') {
        completeNode(topicId, stageId)
        completeNode(topicId, `${stageId}-quiz`)
      } else {
        completeNode(topicId, 'exam')
      }
    }

    if (perfect && !hasPerfect) {
      const earned = correct * POINTS_PER_CORRECT
      addCorrectAnswers(correct)
      completeNode(topicId, perfectId)
      setHasPerfect(true)
      setPointsJustEarned(earned)
    }
  }

  function handleRetry() {
    const base =
      mode === 'quiz' ? getQuiz(topicId, stageId) : getExam(topicId)
    if (!base) return
    setAssessment(scrambleAssessmentChoices(scaleAssessment(base, difficulty)))
    setAnswers({})
    setSubmitted(false)
    setPointsJustEarned(null)
  }

  function handleContinue() {
    if (mode === 'quiz' && stageResult?.nextStage) {
      navigate(`/course/${topicId}/${stageResult.nextStage.id}`)
      return
    }
    navigate(overviewPath)
  }

  const passed =
    score != null && score.correct / score.total >= passThreshold
  const perfect = score != null && score.correct === score.total

  let resultMessage = ` — Keep going. You need at least ${passPercent}% to move on.`
  if (perfect) {
    resultMessage =
      pointsJustEarned != null
        ? ' — Perfect score! Points earned.'
        : ' — Perfect score!'
  } else if (passed) {
    resultMessage = hasPerfect
      ? ' — Passed!'
      : ' — Passed! Try again for 100% to earn points.'
  }

  return (
    <main className="page assessment">
      <div className="assessment__layout">
        <div className="assessment__main">
          <div className="assessment__toolbar">
            {showBack ? (
              <Link to={lessonPath} className="assessment__back">
                ← Back to lesson
              </Link>
            ) : null}
            <span className="assessment__badge">
              {enteredAsReview
                ? 'Review'
                : mode === 'quiz'
                  ? 'Stage quiz'
                  : 'Final exam'}{' '}
              · {DIFFICULTY_LABELS[difficulty]}
            </span>
          </div>

          <header className="assessment__header">
            <span className="assessment__eyebrow">
              {topic.title} · Grade {grade}
            </span>
            <h1>{activeAssessment.title}</h1>
            <p>
              {enteredAsReview
                ? `Review this ${kindLabel} for practice. You’ve already earned the points for a perfect score.`
                : mode === 'quiz'
                  ? `Answer all ${activeAssessment.questions.length} questions. Score at least ${passPercent}% to unlock the next stage. Get 100% to earn points (${DIFFICULTY_LABELS[difficulty]}).`
                  : `Answer all ${activeAssessment.questions.length} questions. Score at least ${passPercent}% to finish the course. Get 100% to earn points (${DIFFICULTY_LABELS[difficulty]}).`}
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
                Submit {kindLabel}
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
                  {passed ? (
                    <button
                      type="button"
                      className="assessment__submit"
                      onClick={handleContinue}
                    >
                      {enteredAsReview
                        ? 'Done reviewing'
                        : mode === 'quiz' && stageResult?.nextStage
                          ? `Continue to ${stageResult.nextStage.title}`
                          : 'Finish course'}
                    </button>
                  ) : null}
                  {!perfect ? (
                    <button
                      type="button"
                      className={
                        passed
                          ? 'assessment__submit assessment__submit--secondary'
                          : 'assessment__submit'
                      }
                      onClick={handleRetry}
                    >
                      {passed && !hasPerfect ? 'Try for 100%' : 'Try again'}
                    </button>
                  ) : null}
                </div>
              </div>
            )}
          </form>
        </div>

        <CoursePathSidebar topic={topic} currentNodeId={currentNodeId} />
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
              <h2 id={dialogTitleId}>Review this {kindLabel}?</h2>
              <p>
                You’ve already earned a perfect score on this {kindLabel}. You
                can review it for practice, but you won’t earn points again.
              </p>
              <div className="assessment__confirm-actions">
                <button
                  type="button"
                  className="assessment__confirm-btn assessment__confirm-btn--ghost"
                  onClick={() => navigate(lessonPath)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="assessment__confirm-btn"
                  ref={confirmButtonRef}
                  onClick={() => setReviewAccepted(true)}
                >
                  Review {kindLabel}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </main>
  )
}
