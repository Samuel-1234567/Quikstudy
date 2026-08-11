import {
  CLASSIC_ALL_COURSES,
  GAME_SUBJECT_OPTIONS,
  getCourseOptionsForSubject,
  isClassicCourseId,
  type GameSubjectFilter,
} from '../data/games'
import { GRADE_LEVELS, type GradeLevel } from '../data/grades'
import './GamePoolFilters.css'

type GamePoolFiltersProps = {
  grade: GradeLevel
  subject: GameSubjectFilter
  courseSelection: string
  onGradeChange: (grade: GradeLevel) => void
  onSubjectChange: (subject: GameSubjectFilter) => void
  onCourseChange: (courseId: string) => void
}

export function GamePoolFilters({
  grade,
  subject,
  courseSelection,
  onGradeChange,
  onSubjectChange,
  onCourseChange,
}: GamePoolFiltersProps) {
  const courseOptions = getCourseOptionsForSubject(subject, grade)
  const resolvedCourse = courseOptions.some(
    (option) => option.id === courseSelection,
  )
    ? courseSelection
    : CLASSIC_ALL_COURSES

  return (
    <div className="game-filters">
      <label className="game-filters__field">
        <span className="game-filters__label">Grade level</span>
        <select
          className="game-filters__select"
          value={grade}
          onChange={(event) => {
            const next = Number(event.target.value) as GradeLevel
            onGradeChange(next)
            const nextCourses = getCourseOptionsForSubject(subject, next)
            if (!nextCourses.some((option) => option.id === courseSelection)) {
              onCourseChange(CLASSIC_ALL_COURSES)
            }
          }}
          aria-label="Filter by grade level"
        >
          {GRADE_LEVELS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="game-filters__subject">
        <legend className="game-filters__label">Subject</legend>
        <div
          className="game-filters__subject-options"
          role="radiogroup"
          aria-label="Subject filter"
        >
          {GAME_SUBJECT_OPTIONS.map((option) => {
            const active = subject === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`game-filters__subject-option${
                  active ? ' game-filters__subject-option--active' : ''
                }`}
                onClick={() => {
                  onSubjectChange(option.id)
                  onCourseChange(CLASSIC_ALL_COURSES)
                }}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </fieldset>

      <label className="game-filters__field">
        <span className="game-filters__label">Course</span>
        <select
          className="game-filters__select"
          value={resolvedCourse}
          onChange={(event) => {
            const value = event.target.value
            if (value === CLASSIC_ALL_COURSES || isClassicCourseId(value)) {
              onCourseChange(value)
            }
          }}
          aria-label="Course to practice"
        >
          {courseOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
