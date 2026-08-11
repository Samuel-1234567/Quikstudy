import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { TopicDetail } from '../components/TopicDetail'
import { useGrade } from '../context/GradeContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import {
  DIFFICULTY_LABELS,
  getTopicsForGrade,
  GRADE_LEVELS,
  type GradeLevel,
} from '../data/grades'
import { isPrepTopicId } from '../data/prep'
import type { Subject } from '../data/topics'
import './Explore.css'

const FILTERS: { id: Subject | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'math', label: 'Math' },
  { id: 'english', label: 'English' },
]

export function Explore() {
  const { topicId } = useParams()
  const { isSaved } = useSavedTopics()
  const { grade, setGrade } = useGrade()
  const [filter, setFilter] = useState<Subject | 'all'>('all')

  if (topicId) {
    if (isPrepTopicId(topicId)) {
      return <Navigate to={`/prep/${topicId}`} replace />
    }
    return <TopicDetail topicId={topicId} backTo="/explore" />
  }

  const topics = getTopicsForGrade(grade).filter(
    (topic) => filter === 'all' || topic.subject === filter,
  )

  return (
    <main className="page explore">
      <h1>Explore</h1>
      <p>Browse topics and discover what to study next.</p>

      <div className="explore__controls">
        <label className="explore__grade">
          <span className="explore__grade-label">Grade level</span>
          <select
            className="explore__grade-select"
            value={grade}
            onChange={(event) =>
              setGrade(Number(event.target.value) as GradeLevel)
            }
            aria-label="Filter by grade level"
          >
            {GRADE_LEVELS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <div className="explore__filters" role="group" aria-label="Subject filters">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`explore__filter${filter === id ? ' explore__filter--active' : ''}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {topics.length === 0 ? (
        <p className="explore__empty">
          No topics match this grade and subject yet. Try another grade level.
        </p>
      ) : (
        <ul className="explore__grid">
          {topics.map((topic) => (
            <li key={topic.id}>
              <Link
                to={
                  isSaved(topic.id)
                    ? `/learn/${topic.id}`
                    : `/explore/${topic.id}`
                }
                className="explore__card"
              >
                <div className="explore__card-meta">
                  <span className="explore__subject">{topic.subject}</span>
                  <span
                    className={`explore__difficulty explore__difficulty--${topic.gradeMaterial.difficulty}`}
                  >
                    {DIFFICULTY_LABELS[topic.gradeMaterial.difficulty]}
                  </span>
                </div>
                <h2 className="explore__title">{topic.title}</h2>
                <p className="explore__description">{topic.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
