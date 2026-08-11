import { Link, Navigate, useParams } from 'react-router-dom'
import { TopicDetail } from '../components/TopicDetail'
import { useGrade } from '../context/GradeContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import {
  DIFFICULTY_LABELS,
  getTopicMaterial,
} from '../data/grades'
import { isPrepTopicId } from '../data/prep'
import { TOPICS } from '../data/topics'
import './Learn.css'

export function Learn() {
  const { topicId } = useParams()
  const { grade } = useGrade()
  const { savedIds, isSaved } = useSavedTopics()

  if (topicId) {
    if (!isSaved(topicId)) {
      return (
        <Navigate
          to={isPrepTopicId(topicId) ? `/prep/${topicId}` : `/explore/${topicId}`}
          replace
        />
      )
    }
    return <TopicDetail topicId={topicId} backTo="/learn" />
  }

  const savedTopics = savedIds
    .map((id) => TOPICS.find((topic) => topic.id === id))
    .filter((topic) => topic != null)

  return (
    <main className="page learn">
      <h1>Learn</h1>
      <p>
        {savedTopics.length > 0
          ? "Topics you've added for study."
          : 'Your study sessions will show up here. Explore topics and add them to get started.'}
      </p>

      {savedTopics.length > 0 && (
        <ul className="learn__list">
          {savedTopics.map((topic) => {
            const material = getTopicMaterial(topic.id, grade)

            return (
              <li key={topic.id}>
                <Link to={`/learn/${topic.id}`} className="learn__item">
                  <div className="learn__meta">
                    <span className="learn__subject">{topic.subject}</span>
                    {material && (
                      <span
                        className={`learn__difficulty learn__difficulty--${material.difficulty}`}
                      >
                        {DIFFICULTY_LABELS[material.difficulty]}
                      </span>
                    )}
                  </div>
                  <span className="learn__item-title">{topic.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
