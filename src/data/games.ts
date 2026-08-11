import type { Question } from './assessments'
import { EXAMS, QUIZZES } from './assessments'
import {
  getTopicMaterial,
  getTopicsForGrade,
  isGradeLevel,
  type GradeLevel,
} from './grades'
import { TOPICS, type Subject } from './topics'

export type GameInfo = {
  id: string
  title: string
  blurb: string
  path: string
}

export const GAMES: GameInfo[] = [
  {
    id: 'classic',
    title: 'Classic',
    blurb:
      'Pick a subject or course and a time, then practice against the clock.',
    path: '/games/classic',
  },
  {
    id: 'race',
    title: 'Race',
    blurb:
      'Race to 20 correct answers. Earn powerups every 3 correct — Slow, Shield, or Boost.',
    path: '/games/race',
  },
  {
    id: 'floor-is-lava',
    title: 'Floor is Lava',
    blurb:
      'Four difficulties. Climb above rising lava with shop powerups and streak multipliers.',
    path: '/games/floor-is-lava',
  },
]

/** First player to this many correct answers wins a Race. */
export const RACE_TARGET = 20

/** Points per correct answer during a Race. */
export const RACE_POINTS_PER_CORRECT = 20

export const CLASSIC_DURATIONS = [
  { seconds: 60, label: '1 min' },
  { seconds: 120, label: '2 min' },
  { seconds: 300, label: '5 min' },
  { seconds: 600, label: '10 min' },
] as const

/** Points awarded per correct Classic answer (vs 100 on course quizzes/exams). */
export const CLASSIC_POINTS_PER_CORRECT = 20

/** Extra height gained per correct answer (feet). */
export const FLOOR_IS_LAVA_HEIGHT_PER_CORRECT = 25

export type FloorIsLavaDifficultyId = 'easy' | 'normal' | 'hard' | 'extreme'

export type FloorIsLavaDifficulty = {
  id: FloorIsLavaDifficultyId
  label: string
  blurb: string
  startHeight: number
  baseRiseRate: number
  riseAcceleration: number
  heightPerWrong: number
  /** Coins earned per correct answer (spent in the Floor is Lava shop). */
  coinsPerCorrect: number
}

export const FLOOR_IS_LAVA_DIFFICULTIES: FloorIsLavaDifficulty[] = [
  {
    id: 'easy',
    label: 'Easy',
    blurb: '200 ft head start · gentle lava · −2 ft on miss',
    startHeight: 200,
    baseRiseRate: 0.9,
    riseAcceleration: 0.015,
    heightPerWrong: 2,
    coinsPerCorrect: 20,
  },
  {
    id: 'normal',
    label: 'Normal',
    blurb: '150 ft head start · moderate pace · −3 ft on miss',
    startHeight: 150,
    baseRiseRate: 1.4,
    riseAcceleration: 0.028,
    heightPerWrong: 3,
    coinsPerCorrect: 30,
  },
  {
    id: 'hard',
    label: 'Hard',
    blurb: '110 ft head start · quicker lava · −5 ft on miss',
    startHeight: 110,
    baseRiseRate: 2.0,
    riseAcceleration: 0.04,
    heightPerWrong: 5,
    coinsPerCorrect: 40,
  },
  {
    id: 'extreme',
    label: 'Extreme',
    blurb: '85 ft head start · aggressive rise · −7 ft on miss',
    startHeight: 85,
    baseRiseRate: 2.8,
    riseAcceleration: 0.055,
    heightPerWrong: 7,
    coinsPerCorrect: 55,
  },
]

export const FLOOR_IS_LAVA_DEFAULT_DIFFICULTY: FloorIsLavaDifficultyId =
  'normal'

/** @deprecated Prefer difficulty.startHeight — Normal preset. */
export const FLOOR_IS_LAVA_START_HEIGHT =
  FLOOR_IS_LAVA_DIFFICULTIES.find((d) => d.id === 'normal')?.startHeight ?? 100

/** Points awarded per correct Floor is Lava answer (vs 100 on course quizzes/exams). */
export const FLOOR_IS_LAVA_POINTS_PER_CORRECT = 20

/** @deprecated Prefer difficulty.coinsPerCorrect — Normal preset. */
export const FLOOR_IS_LAVA_COINS_PER_CORRECT =
  FLOOR_IS_LAVA_DIFFICULTIES.find((d) => d.id === 'normal')?.coinsPerCorrect ??
  30

/** @deprecated Prefer difficulty.baseRiseRate — Normal preset. */
export const FLOOR_IS_LAVA_BASE_RISE_RATE =
  FLOOR_IS_LAVA_DIFFICULTIES.find((d) => d.id === 'normal')?.baseRiseRate ?? 2.2

/** @deprecated Prefer difficulty.riseAcceleration — Normal preset. */
export const FLOOR_IS_LAVA_RISE_ACCELERATION =
  FLOOR_IS_LAVA_DIFFICULTIES.find((d) => d.id === 'normal')
    ?.riseAcceleration ?? 0.05

export function getFloorIsLavaDifficulty(
  id: FloorIsLavaDifficultyId,
): FloorIsLavaDifficulty {
  return (
    FLOOR_IS_LAVA_DIFFICULTIES.find((option) => option.id === id) ??
    FLOOR_IS_LAVA_DIFFICULTIES.find((option) => option.id === 'normal') ??
    FLOOR_IS_LAVA_DIFFICULTIES[0]
  )
}

/** Lava height after `elapsedSeconds` of play (accelerating rise). */
export function floorIsLavaHeight(
  elapsedSeconds: number,
  baseRiseRate: number = FLOOR_IS_LAVA_BASE_RISE_RATE,
  riseAcceleration: number = FLOOR_IS_LAVA_RISE_ACCELERATION,
): number {
  const t = Math.max(0, elapsedSeconds)
  return baseRiseRate * t + 0.5 * riseAcceleration * t * t
}

/** Instantaneous lava rise rate at `elapsedSeconds` (ft/s). */
export function floorIsLavaRiseRate(
  elapsedSeconds: number,
  baseRiseRate: number = FLOOR_IS_LAVA_BASE_RISE_RATE,
  riseAcceleration: number = FLOOR_IS_LAVA_RISE_ACCELERATION,
): number {
  const t = Math.max(0, elapsedSeconds)
  return baseRiseRate + riseAcceleration * t
}

export type ClassicDurationSeconds =
  (typeof CLASSIC_DURATIONS)[number]['seconds']

export type GameSubjectFilter = 'all' | Subject

export const GAME_SUBJECT_OPTIONS: {
  id: GameSubjectFilter
  label: string
}[] = [
  { id: 'all', label: 'All' },
  { id: 'math', label: 'Math' },
  { id: 'english', label: 'English' },
]

export const CLASSIC_ALL_COURSES = 'all' as const

/** Pool id stored for Classic/Race: all, a subject, or a specific course. */
export type ClassicCourseId =
  | typeof CLASSIC_ALL_COURSES
  | Subject
  | (typeof TOPICS)[number]['id']

export function isGameSubjectFilter(value: string): value is GameSubjectFilter {
  return GAME_SUBJECT_OPTIONS.some((option) => option.id === value)
}

export function isClassicCourseId(value: string): value is ClassicCourseId {
  if (value === 'all' || value === 'math' || value === 'english') return true
  return TOPICS.some((topic) => topic.id === value)
}

/** Encode subject + course dropdown into a single pool id for play / Race sync. */
export function encodeGamePool(
  subject: GameSubjectFilter,
  courseId: typeof CLASSIC_ALL_COURSES | string,
): ClassicCourseId {
  if (courseId !== CLASSIC_ALL_COURSES && isClassicCourseId(courseId)) {
    return courseId
  }
  return subject
}

/** Race-safe pool key: `grade:courseId` (e.g. `8:math`). */
export function serializeGamePool(
  grade: GradeLevel,
  courseId: ClassicCourseId,
): string {
  return `${grade}:${courseId}`
}

/** Parse a Race `course_id` or legacy bare course id into grade + course. */
export function parseGamePool(value: string): {
  grade: GradeLevel
  courseId: ClassicCourseId
} {
  const separator = value.indexOf(':')
  if (separator > 0) {
    const gradePart = Number(value.slice(0, separator))
    const coursePart = value.slice(separator + 1)
    if (isGradeLevel(gradePart) && isClassicCourseId(coursePart)) {
      return { grade: gradePart, courseId: coursePart }
    }
  }

  if (isClassicCourseId(value)) {
    return { grade: 8, courseId: value }
  }

  return { grade: 8, courseId: CLASSIC_ALL_COURSES }
}

export function getCourseOptionsForSubject(
  subject: GameSubjectFilter,
  grade?: GradeLevel,
): {
  id: typeof CLASSIC_ALL_COURSES | string
  title: string
}[] {
  const topics =
    grade != null
      ? getTopicsForGrade(grade).filter(
          (topic) => subject === 'all' || topic.subject === subject,
        )
      : subject === 'all'
        ? TOPICS
        : TOPICS.filter((topic) => topic.subject === subject)

  return [
    {
      id: CLASSIC_ALL_COURSES,
      title:
        subject === 'all'
          ? 'All courses'
          : subject === 'math'
            ? 'All math courses'
            : 'All English courses',
    },
    ...topics.map((topic) => ({ id: topic.id, title: topic.title })),
  ]
}

/** Topic ids included in a Classic/Race question pool. */
export function getTopicIdsForPool(
  courseId: ClassicCourseId,
  grade?: GradeLevel,
): string[] {
  if (courseId === 'all') {
    if (grade != null) {
      return getTopicsForGrade(grade).map((topic) => topic.id)
    }
    return TOPICS.map((topic) => topic.id)
  }

  if (courseId === 'math' || courseId === 'english') {
    if (grade != null) {
      return getTopicsForGrade(grade)
        .filter((topic) => topic.subject === courseId)
        .map((topic) => topic.id)
    }
    return TOPICS.filter((topic) => topic.subject === courseId).map(
      (topic) => topic.id,
    )
  }

  if (grade != null && !getTopicMaterial(courseId, grade)) {
    return []
  }
  return [courseId]
}

/** Flatten quiz and exam questions into one practice pool. */
export function getClassicQuestionPool(
  courseId: ClassicCourseId = CLASSIC_ALL_COURSES,
  grade?: GradeLevel,
): Question[] {
  const byId = new Map<string, Question>()
  const topicIds = getTopicIdsForPool(courseId, grade)

  for (const topicId of topicIds) {
    const topicQuizzes = QUIZZES[topicId]
    if (topicQuizzes) {
      for (const quiz of Object.values(topicQuizzes)) {
        for (const question of quiz.questions) {
          byId.set(question.id, question)
        }
      }
    }

    const exam = EXAMS[topicId]
    if (exam) {
      for (const question of exam.questions) {
        byId.set(question.id, question)
      }
    }
  }

  return [...byId.values()]
}

function shuffleIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, index) => index)
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

export function scrambleQuestion(question: Question): Question {
  const order = shuffleIndices(question.choices.length)
  return {
    ...question,
    choices: order.map((index) => question.choices[index]),
    correctIndex: order.indexOf(question.correctIndex),
  }
}

/** Shuffled deck that reshuffles when exhausted so timed rounds can keep going. */
export function createClassicDeck(
  courseId: ClassicCourseId = CLASSIC_ALL_COURSES,
  grade?: GradeLevel,
) {
  const pool = getClassicQuestionPool(courseId, grade)
  let order = shuffleIndices(pool.length)
  let cursor = 0

  return {
    next(): Question | null {
      if (pool.length === 0) return null
      if (cursor >= order.length) {
        order = shuffleIndices(pool.length)
        cursor = 0
      }
      const question = scrambleQuestion(pool[order[cursor]])
      cursor += 1
      return question
    },
  }
}

export function formatClassicTime(totalSeconds: number) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export function getClassicCourseTitle(courseId: ClassicCourseId) {
  if (courseId === 'all') return 'All courses'
  if (courseId === 'math') return 'All math courses'
  if (courseId === 'english') return 'All English courses'
  return TOPICS.find((topic) => topic.id === courseId)?.title ?? 'All courses'
}

export function getGamePoolTitle(
  courseId: ClassicCourseId,
  grade?: GradeLevel,
) {
  const courseTitle = getClassicCourseTitle(courseId)
  if (grade == null) return courseTitle
  return `Grade ${grade} · ${courseTitle}`
}

/** Title for a serialized or legacy Race pool key. */
export function formatGamePoolKey(poolKey: string) {
  const { grade, courseId } = parseGamePool(poolKey)
  return getGamePoolTitle(courseId, grade)
}

/** @deprecated Prefer getCourseOptionsForSubject — kept for callers that list everything. */
export const CLASSIC_COURSE_OPTIONS = getCourseOptionsForSubject('all').map(
  (option) => ({
    id: option.id as ClassicCourseId,
    title: option.title,
  }),
)
