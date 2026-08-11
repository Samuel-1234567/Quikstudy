import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CoursePathSidebar } from '../components/CoursePathSidebar'
import { useGrade } from '../context/GradeContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import { getQuiz } from '../data/assessments'
import { adaptStageForDifficulty } from '../data/difficulty'
import { DIFFICULTY_LABELS, getTopicMaterial } from '../data/grades'
import { getStage } from '../data/topics'
import { perfectNodeId } from './Assessment'
import './Lesson.css'

export function Lesson() {
  const navigate = useNavigate()
  const { topicId = '', stageId = '' } = useParams()
  const { grade } = useGrade()
  const { completeNode, isNodeComplete } = useSavedTopics()
  const { recordActivity } = useStreak()
  const result = getStage(topicId, stageId)
  const gradeMaterial = getTopicMaterial(topicId, grade)
  const difficulty = gradeMaterial?.difficulty ?? 'core'
  const [confirmOpen, setConfirmOpen] = useState(false)
  const dialogTitleId = useId()
  const confirmButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!confirmOpen) return

    confirmButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setConfirmOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [confirmOpen])

  if (!result) {
    return (
      <main className="page lesson">
        <Link to="/explore" className="lesson__back">
          ← Back
        </Link>
        <h1>Lesson not found</h1>
        <p>This lesson could not be found.</p>
      </main>
    )
  }

  const { topic, stage, index, prevStage } = result
  const overviewPath = `/explore/${topic.id}`
  const quiz = getQuiz(topicId, stageId)
  const adapted = adaptStageForDifficulty(topicId, stage, difficulty)
  const assessmentNodeId = quiz ? `${stage.id}-quiz` : 'exam'
  const hasPassedAssessment = isNodeComplete(topic.id, assessmentNodeId)
  const isAssessmentReview = isNodeComplete(
    topic.id,
    perfectNodeId(assessmentNodeId),
  )

  const nextPath = quiz
    ? `/course/${topic.id}/quiz/${stage.id}`
    : `/course/${topic.id}/exam`
  const nextLabel = quiz
    ? isAssessmentReview
      ? 'Review stage quiz →'
      : hasPassedAssessment
        ? 'Retake stage quiz →'
        : 'Take stage quiz →'
    : isAssessmentReview
      ? 'Review final exam →'
      : hasPassedAssessment
        ? 'Retake final exam →'
        : 'Take final exam →'
  const kindLabel = quiz ? 'quiz' : 'exam'

  function startAssessment() {
    completeNode(topic.id, stage.id)
    recordActivity()
    setConfirmOpen(false)
    navigate(nextPath, {
      state: isAssessmentReview ? { retakeAccepted: true } : undefined,
    })
  }

  return (
    <main className="page lesson">
      <div className="lesson__layout">
        <div className="lesson__main">
          <div className="lesson__toolbar">
            <Link to={overviewPath} className="lesson__back">
              ← Course overview
            </Link>
            <span className="lesson__progress">
              Stage {index + 1} of {topic.stages.length}
              {` · Grade ${grade} ${DIFFICULTY_LABELS[difficulty]}`}
            </span>
          </div>

          <header className="lesson__header">
            <span className="lesson__eyebrow">{topic.title}</span>
            <h1>{stage.title}</h1>
            <p className="lesson__lead">{adapted.description}</p>
          </header>

          <section className="lesson__body">
            {adapted.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <aside className="lesson__example">
              <h2>Example</h2>
              <p>{adapted.example}</p>
            </aside>

            <aside className="lesson__takeaway">
              <h2>Key takeaway</h2>
              <p>{adapted.takeaway}</p>
            </aside>
          </section>

          <nav className="lesson__nav" aria-label="Lesson navigation">
            {prevStage ? (
              <Link
                to={`/course/${topic.id}/${prevStage.id}`}
                className="lesson__nav-btn lesson__nav-btn--ghost"
              >
                ← {prevStage.title}
              </Link>
            ) : (
              <span />
            )}
            {quiz || isAssessmentReview || hasPassedAssessment ? (
              <button
                type="button"
                className="lesson__nav-btn"
                onClick={() => setConfirmOpen(true)}
              >
                {nextLabel}
              </button>
            ) : (
              <Link
                to={nextPath}
                className="lesson__nav-btn"
                onClick={() => {
                  completeNode(topic.id, stage.id)
                  recordActivity()
                }}
              >
                {nextLabel}
              </Link>
            )}
          </nav>
        </div>

        <CoursePathSidebar topic={topic} currentNodeId={stage.id} />
      </div>

      {confirmOpen &&
        createPortal(
          <div
            className="lesson__confirm"
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
          >
            <div className="lesson__confirm-dialog">
              <h2 id={dialogTitleId}>
                {isAssessmentReview
                  ? `Review this ${kindLabel}?`
                  : hasPassedAssessment
                    ? `Retake this ${kindLabel}?`
                    : `Start stage ${kindLabel}?`}
              </h2>
              <p>
                {isAssessmentReview
                  ? `You’ve already earned a perfect score on this ${kindLabel}. You can review it for practice, but you won’t earn points again.`
                  : hasPassedAssessment
                    ? `You’ve already passed this ${kindLabel}. Retake it for a chance at 100% and full points.`
                    : `Once you begin, you won’t be able to go back to this lesson until you finish the ${kindLabel}.`}
              </p>
              <div className="lesson__confirm-actions">
                <button
                  type="button"
                  className="lesson__nav-btn lesson__nav-btn--ghost"
                  onClick={() => setConfirmOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="lesson__nav-btn"
                  ref={confirmButtonRef}
                  onClick={startAssessment}
                >
                  {isAssessmentReview
                    ? `Review ${kindLabel}`
                    : hasPassedAssessment
                      ? `Retake ${kindLabel}`
                      : `Start ${kindLabel}`}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </main>
  )
}
