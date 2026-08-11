import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGrade } from '../context/GradeContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { getQuiz } from '../data/assessments'
import { DIFFICULTY_LABELS, getTopicMaterial } from '../data/grades'
import { AMC_EXAM_LABELS, getPrepCourseById } from '../data/prep'
import { getTopicById } from '../data/topics'
import './TopicDetail.css'

type TopicDetailProps = {
  topicId: string
  backTo: string
}

export function TopicDetail({ topicId, backTo }: TopicDetailProps) {
  const navigate = useNavigate()
  const menuId = useId()
  const menuRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const topic = getTopicById(topicId)
  const prepCourse = getPrepCourseById(topicId)
  const { grade } = useGrade()
  const {
    isSaved,
    addTopic,
    removeTopic,
    archiveTopic,
    restartTopic,
    isNodeComplete,
  } = useSavedTopics()
  const saved = isSaved(topicId)
  const gradeMaterial = getTopicMaterial(topicId, grade)

  useEffect(() => {
    if (!menuOpen) return

    function handlePointerDown(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  if (!topic) {
    return (
      <main className="page topic-detail">
        <div className="topic-detail__toolbar">
          <Link to={backTo} className="topic-detail__back">
            ← Back
          </Link>
        </div>
        <div className="topic-detail__content">
          <h1>Topic</h1>
          <p>This topic could not be found.</p>
        </div>
      </main>
    )
  }

  const description = gradeMaterial?.description ?? topic.description
  const firstStagePath = `/course/${topic.id}/${topic.stages[0].id}`

  function handleArchive() {
    archiveTopic(topicId)
    setMenuOpen(false)
    navigate('/learn')
  }

  function handleRemove() {
    removeTopic(topicId)
    setMenuOpen(false)
    navigate(backTo)
  }

  function handleRestart() {
    restartTopic(topicId)
    setMenuOpen(false)
    navigate(firstStagePath)
  }

  return (
    <main className="page topic-detail">
      <div className="topic-detail__toolbar">
        <Link to={backTo} className="topic-detail__back">
          ← Back
        </Link>

        {saved ? (
          <div className="topic-detail__menu" ref={menuRef}>
            <button
              type="button"
              className="topic-detail__menu-trigger"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              Options
              <span className="topic-detail__menu-caret" aria-hidden="true">
                ▾
              </span>
            </button>
            {menuOpen && (
              <ul className="topic-detail__menu-list" id={menuId} role="menu">
                <li role="none">
                  <button
                    type="button"
                    role="menuitem"
                    className="topic-detail__menu-item"
                    onClick={handleArchive}
                  >
                    Archive
                  </button>
                </li>
                <li role="none">
                  <button
                    type="button"
                    role="menuitem"
                    className="topic-detail__menu-item"
                    onClick={handleRemove}
                  >
                    Remove from Learn
                  </button>
                </li>
                <li role="none">
                  <button
                    type="button"
                    role="menuitem"
                    className="topic-detail__menu-item"
                    onClick={handleRestart}
                  >
                    Restart
                  </button>
                </li>
              </ul>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="topic-detail__add"
            onClick={() => addTopic(topicId)}
          >
            Add to Learn
          </button>
        )}
      </div>

      <header className="topic-detail__header">
        <div className="topic-detail__meta">
          {prepCourse ? (
            <span className="topic-detail__subject">
              {AMC_EXAM_LABELS[prepCourse.exam]}
            </span>
          ) : (
            <span className="topic-detail__subject">{topic.subject}</span>
          )}
          {gradeMaterial && (
            <span className="topic-detail__grade">
              Grade {grade} · {DIFFICULTY_LABELS[gradeMaterial.difficulty]}
            </span>
          )}
        </div>
        <h1>{topic.title}</h1>
        <p>{description}</p>
      </header>

      <section className="topic-detail__overview" aria-labelledby="course-overview-heading">
        <h2 id="course-overview-heading">Course overview</h2>
        <ol className="course-path">
          {topic.stages.flatMap((stage, index) => {
            const hasQuiz = Boolean(getQuiz(topic.id, stage.id))
            const isLast = index === topic.stages.length - 1
            const baseIndex = index * 2
            const stageDone = isNodeComplete(topic.id, stage.id)
            const quizDone = isNodeComplete(topic.id, `${stage.id}-quiz`)
            const examDone = isNodeComplete(topic.id, 'exam')
            const nodes = [
              <li
                key={stage.id}
                className={`course-path__stage${stageDone ? ' course-path__stage--complete' : ''}`}
                style={{ '--stage-index': baseIndex } as CSSProperties}
              >
                <div className="course-path__rail" aria-hidden="true">
                  <span
                    className={`course-path__node${stageDone ? ' course-path__node--complete' : ''}`}
                  >
                    {stageDone ? index + 1 : ''}
                  </span>
                  <span className="course-path__connector" />
                </div>
                <div className="course-path__body">
                  <h3 className="course-path__title">{stage.title}</h3>
                  <p className="course-path__description">{stage.description}</p>
                </div>
              </li>,
            ]

            if (hasQuiz) {
              nodes.push(
                <li
                  key={`${stage.id}-quiz`}
                  className={`course-path__stage course-path__stage--checkpoint${quizDone ? ' course-path__stage--complete' : ''}`}
                  style={{ '--stage-index': baseIndex + 1 } as CSSProperties}
                >
                  <div className="course-path__rail" aria-hidden="true">
                    <span
                      className={`course-path__node course-path__node--quiz${quizDone ? ' course-path__node--complete' : ''}`}
                    >
                      {quizDone ? 'Q' : ''}
                    </span>
                    <span className="course-path__connector" />
                  </div>
                  <div className="course-path__body">
                    <h3 className="course-path__title">Stage quiz</h3>
                    <p className="course-path__description">
                      Quick check on {stage.title.toLowerCase()}.
                    </p>
                  </div>
                </li>,
              )
            }

            if (isLast) {
              nodes.push(
                <li
                  key={`${stage.id}-exam`}
                  className={`course-path__stage course-path__stage--checkpoint${examDone ? ' course-path__stage--complete' : ''}`}
                  style={
                    {
                      '--stage-index': baseIndex + (hasQuiz ? 2 : 1),
                    } as CSSProperties
                  }
                >
                  <div className="course-path__rail" aria-hidden="true">
                    <span
                      className={`course-path__node course-path__node--exam${examDone ? ' course-path__node--complete' : ''}`}
                    >
                      {examDone ? 'E' : ''}
                    </span>
                  </div>
                  <div className="course-path__body">
                    <h3 className="course-path__title">Final exam</h3>
                    <p className="course-path__description">
                      Test your knowledge across the full course.
                    </p>
                  </div>
                </li>,
              )
            }

            return nodes
          })}
        </ol>
      </section>

      <div className="topic-detail__footer">
        <Link to={firstStagePath} className="topic-detail__start">
          Start course
        </Link>
      </div>
    </main>
  )
}
