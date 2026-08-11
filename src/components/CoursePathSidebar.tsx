import { useId } from 'react'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { getQuiz } from '../data/assessments'
import type { Topic } from '../data/topics'
import './CoursePathSidebar.css'

type CoursePathSidebarProps = {
  topic: Topic
  currentNodeId: string
}

export function CoursePathSidebar({
  topic,
  currentNodeId,
}: CoursePathSidebarProps) {
  const headingId = useId()
  const { isNodeComplete } = useSavedTopics()
  const examCurrent = currentNodeId === 'exam'
  const examComplete = isNodeComplete(topic.id, 'exam')
  const examClass = [
    'course-path-sidebar__item',
    'course-path-sidebar__item--exam',
    examCurrent ? 'course-path-sidebar__item--current' : '',
    examComplete ? 'course-path-sidebar__item--complete' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <aside className="course-path-sidebar" aria-labelledby={headingId}>
      <h2 id={headingId}>Course path</h2>
      <ol className="course-path-sidebar__list">
        {topic.stages.flatMap((courseStage, stageIndex) => {
          const isCurrent = courseStage.id === currentNodeId
          const isComplete = isNodeComplete(topic.id, courseStage.id)
          const stageClass = [
            'course-path-sidebar__item',
            isCurrent ? 'course-path-sidebar__item--current' : '',
            isComplete ? 'course-path-sidebar__item--complete' : '',
          ]
            .filter(Boolean)
            .join(' ')

          const items = [
            <li key={courseStage.id} className={stageClass}>
              <span className="course-path-sidebar__marker" aria-hidden="true">
                {isComplete && !isCurrent ? '✓' : stageIndex + 1}
              </span>
              <span className="course-path-sidebar__label">
                {courseStage.title}
                {isCurrent && (
                  <span className="course-path-sidebar__now">Current</span>
                )}
              </span>
            </li>,
          ]

          if (getQuiz(topic.id, courseStage.id)) {
            const quizNodeId = `${courseStage.id}-quiz`
            const quizCurrent = quizNodeId === currentNodeId
            const quizComplete = isNodeComplete(topic.id, quizNodeId)
            const quizClass = [
              'course-path-sidebar__item',
              'course-path-sidebar__item--quiz',
              quizCurrent ? 'course-path-sidebar__item--current' : '',
              quizComplete ? 'course-path-sidebar__item--complete' : '',
            ]
              .filter(Boolean)
              .join(' ')

            items.push(
              <li key={quizNodeId} className={quizClass}>
                <span
                  className="course-path-sidebar__marker"
                  aria-hidden="true"
                >
                  {quizComplete || quizCurrent ? 'Q' : ''}
                </span>
                <span className="course-path-sidebar__label">
                  Stage quiz
                  {quizCurrent && (
                    <span className="course-path-sidebar__now">Current</span>
                  )}
                </span>
              </li>,
            )
          }

          return items
        })}

        <li className={examClass}>
          <span className="course-path-sidebar__marker" aria-hidden="true">
            {examComplete || examCurrent ? 'E' : ''}
          </span>
          <span className="course-path-sidebar__label">
            Final exam
            {examCurrent && (
              <span className="course-path-sidebar__now">Current</span>
            )}
          </span>
        </li>
      </ol>
    </aside>
  )
}
