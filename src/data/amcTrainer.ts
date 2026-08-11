import type { Question } from './assessments'
import { scrambleQuestion } from './games'
import type { AmcExam } from './prep'
import { AMC_EXAM_LABELS } from './prep'
import { PREP_MOCK_EXAMS } from './prepMockExams'

export type AmcTrainerBand = 'all' | 'early' | 'mid' | 'late'

export type AmcTrainerQuestion = Question & {
  exam: AmcExam
  /** Contest-style problem number 1–25. */
  problemNumber: number
  band: Exclude<AmcTrainerBand, 'all'>
  label: string
}

export const AMC_TRAINER_POINTS_PER_CORRECT = 20

export const AMC_TRAINER_BANDS: {
  id: AmcTrainerBand
  label: string
  blurb: string
}[] = [
  {
    id: 'all',
    label: 'All',
    blurb: 'Full mix across the contest — early warm-ups through late killers',
  },
  {
    id: 'early',
    label: 'Early (1–10)',
    blurb: 'Opening problems: still multi-step, but quicker',
  },
  {
    id: 'mid',
    label: 'Mid (11–20)',
    blurb: 'Standard mid-contest difficulty',
  },
  {
    id: 'late',
    label: 'Late (21–25)',
    blurb: 'Hardest problems on the mock — expect longer solutions',
  },
]

function bandForProblemNumber(n: number): Exclude<AmcTrainerBand, 'all'> {
  if (n <= 10) return 'early'
  if (n <= 20) return 'mid'
  return 'late'
}

/** Contest bank only — mock exams (not easier course quizzes). */
function collectTrainerPool(): AmcTrainerQuestion[] {
  const byId = new Map<string, AmcTrainerQuestion>()

  for (const mock of PREP_MOCK_EXAMS) {
    mock.assessment.questions.forEach((question, index) => {
      const problemNumber = index + 1
      byId.set(question.id, {
        ...question,
        exam: mock.id,
        problemNumber,
        band: bandForProblemNumber(problemNumber),
        label: `${AMC_EXAM_LABELS[mock.id]} · #${problemNumber}`,
      })
    })
  }

  return [...byId.values()]
}

const TRAINER_POOL = collectTrainerPool()

export function getAmcTrainerPool(
  exam: AmcExam | 'all' = 'all',
  band: AmcTrainerBand = 'all',
): AmcTrainerQuestion[] {
  return TRAINER_POOL.filter((question) => {
    if (exam !== 'all' && question.exam !== exam) return false
    if (band !== 'all' && question.band !== band) return false
    return true
  })
}

function shuffleIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, index) => index)
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

export function createAmcTrainerDeck(
  exam: AmcExam | 'all' = 'all',
  band: AmcTrainerBand = 'all',
) {
  const pool = getAmcTrainerPool(exam, band)
  let order = shuffleIndices(pool.length)
  let cursor = 0

  return {
    size: pool.length,
    next(): AmcTrainerQuestion | null {
      if (pool.length === 0) return null
      if (cursor >= order.length) {
        order = shuffleIndices(pool.length)
        cursor = 0
      }
      const base = pool[order[cursor]]
      cursor += 1
      const scrambled = scrambleQuestion(base)
      return {
        ...scrambled,
        exam: base.exam,
        problemNumber: base.problemNumber,
        band: base.band,
        label: base.label,
      }
    },
  }
}

export function amcTrainerExamTitle(exam: AmcExam | 'all'): string {
  if (exam === 'all') return 'All AMC levels'
  return AMC_EXAM_LABELS[exam]
}
