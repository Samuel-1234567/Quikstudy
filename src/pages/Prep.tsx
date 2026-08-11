import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { TopicDetail } from '../components/TopicDetail'
import { useSavedTopics } from '../context/SavedTopicsContext'
import {
  AMC_EXAM_FILTERS,
  AMC_EXAM_LABELS,
  getPrepCourses,
  isPrepTopicId,
  type AmcExam,
} from '../data/prep'
import {
  getPrepMockExams,
  prepMockExamLabel,
} from '../data/prepMockExams'
import './Prep.css'

export function Prep() {
  const { topicId } = useParams()
  const { isSaved } = useSavedTopics()
  const [filter, setFilter] = useState<AmcExam | 'all'>('all')

  if (topicId) {
    if (!isPrepTopicId(topicId)) {
      return (
        <main className="page prep">
          <div className="prep__toolbar">
            <Link to="/prep" className="prep__back">
              ← Prep
            </Link>
          </div>
          <h1>Course not found</h1>
          <p>That prep course does not exist.</p>
        </main>
      )
    }
    return <TopicDetail topicId={topicId} backTo="/prep" />
  }

  const courses = getPrepCourses(filter)
  const mockExams = getPrepMockExams(filter)

  return (
    <main className="page prep">
      <header className="prep__header">
        <h1>Prep</h1>
        <p>
          Train on AMC-style contest problems, take full mock exams, or work
          through topic courses for AMC 8, 10, and 12.
        </p>
      </header>

      <div className="prep__filters" role="group" aria-label="Exam filters">
        {AMC_EXAM_FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`prep__filter${filter === id ? ' prep__filter--active' : ''}`}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="prep__section" aria-labelledby="prep-trainer-heading">
        <div className="prep__section-header">
          <h2 id="prep-trainer-heading">AMC Trainer</h2>
          <p>One problem at a time — pick a level and difficulty band.</p>
        </div>
        <ul className="prep__grid">
          <li>
            <Link
              to={
                filter === 'all'
                  ? '/prep/trainer'
                  : `/prep/trainer?exam=${filter}`
              }
              className="prep__card prep__card--trainer"
            >
              <div className="prep__card-meta">
                <span className="prep__exam">
                  {filter === 'all' ? 'AMC 8–12' : AMC_EXAM_LABELS[filter]}
                </span>
                <span className="prep__mock-tag">Trainer</span>
              </div>
              <h3 className="prep__title">Drill contest problems</h3>
              <p className="prep__description">
                Shuffled multi-step AMC-format problems with A–E choices —
                early/mid/late bands match contest hardness.
              </p>
              <p className="prep__meta-line">Unlimited practice · 20 pts/correct</p>
            </Link>
          </li>
        </ul>
      </section>

      <section className="prep__section" aria-labelledby="prep-mocks-heading">
        <div className="prep__section-header">
          <h2 id="prep-mocks-heading">Mock exams</h2>
          <p>Full practice contests, separate from the courses.</p>
        </div>

        {mockExams.length === 0 ? (
          <p className="prep__empty">No mock exams for this filter yet.</p>
        ) : (
          <ul className="prep__grid">
            {mockExams.map((exam) => (
              <li key={exam.id}>
                <Link to={`/prep/mock/${exam.id}`} className="prep__card prep__card--mock">
                  <div className="prep__card-meta">
                    <span className="prep__exam">{prepMockExamLabel(exam.id)}</span>
                    <span className="prep__mock-tag">Mock</span>
                  </div>
                  <h3 className="prep__title">{exam.title}</h3>
                  <p className="prep__description">{exam.description}</p>
                  <p className="prep__meta-line">
                    {exam.assessment.questions.length} questions ·{' '}
                    {exam.timeMinutes} min
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="prep__section" aria-labelledby="prep-courses-heading">
        <div className="prep__section-header">
          <h2 id="prep-courses-heading">Courses</h2>
          <p>Topic paths with lessons, quizzes, and a final exam.</p>
        </div>

        {courses.length === 0 ? (
          <p className="prep__empty">No courses for this exam yet.</p>
        ) : (
          <ul className="prep__grid">
            {courses.map((course) => (
              <li key={course.id}>
                <Link
                  to={
                    isSaved(course.id)
                      ? `/learn/${course.id}`
                      : `/prep/${course.id}`
                  }
                  className="prep__card"
                >
                  <div className="prep__card-meta">
                    <span className="prep__exam">{AMC_EXAM_LABELS[course.exam]}</span>
                    <span className="prep__subject">{course.subject}</span>
                  </div>
                  <h3 className="prep__title">{course.title}</h3>
                  <p className="prep__description">{course.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
