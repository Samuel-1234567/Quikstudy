export type BadgeCategory = 'questions' | 'points' | 'courses' | 'streaks'

export type Badge = {
  id: string
  category: BadgeCategory
  title: string
  description: string
  threshold: number
  mark: string
}

export type BadgeStats = {
  correctAnswers: number
  points: number
  coursesCompleted: number
  bestStreak: number
}

export const BADGES: Badge[] = [
  {
    id: 'questions-1',
    category: 'questions',
    title: 'First Spark',
    description: 'Answer 1 question correctly.',
    threshold: 1,
    mark: '1',
  },
  {
    id: 'questions-5',
    category: 'questions',
    title: 'Quick Thinker',
    description: 'Answer 5 questions correctly.',
    threshold: 5,
    mark: '5',
  },
  {
    id: 'questions-15',
    category: 'questions',
    title: 'Steady Solver',
    description: 'Answer 15 questions correctly.',
    threshold: 15,
    mark: '15',
  },
  {
    id: 'questions-30',
    category: 'questions',
    title: 'Sharp Mind',
    description: 'Answer 30 questions correctly.',
    threshold: 30,
    mark: '30',
  },
  {
    id: 'questions-50',
    category: 'questions',
    title: 'Quiz Veteran',
    description: 'Answer 50 questions correctly.',
    threshold: 50,
    mark: '50',
  },
  {
    id: 'questions-100',
    category: 'questions',
    title: 'Master Scholar',
    description: 'Answer 100 questions correctly.',
    threshold: 100,
    mark: '100',
  },
  {
    id: 'points-100',
    category: 'points',
    title: 'Point Starter',
    description: 'Earn 100 points.',
    threshold: 100,
    mark: '100',
  },
  {
    id: 'points-500',
    category: 'points',
    title: 'Rising Score',
    description: 'Earn 500 points.',
    threshold: 500,
    mark: '500',
  },
  {
    id: 'points-1000',
    category: 'points',
    title: 'High Achiever',
    description: 'Earn 1,000 points.',
    threshold: 1000,
    mark: '1K',
  },
  {
    id: 'points-2500',
    category: 'points',
    title: 'Point Pro',
    description: 'Earn 2,500 points.',
    threshold: 2500,
    mark: '2.5K',
  },
  {
    id: 'points-5000',
    category: 'points',
    title: 'Elite Earner',
    description: 'Earn 5,000 points.',
    threshold: 5000,
    mark: '5K',
  },
  {
    id: 'points-10000',
    category: 'points',
    title: 'Legend',
    description: 'Earn 10,000 points.',
    threshold: 10000,
    mark: '10K',
  },
  {
    id: 'courses-1',
    category: 'courses',
    title: 'Course Finisher',
    description: 'Complete 1 course final exam.',
    threshold: 1,
    mark: '1',
  },
  {
    id: 'courses-2',
    category: 'courses',
    title: 'Double Duty',
    description: 'Complete 2 course final exams.',
    threshold: 2,
    mark: '2',
  },
  {
    id: 'courses-3',
    category: 'courses',
    title: 'Trailblazer',
    description: 'Complete 3 course final exams.',
    threshold: 3,
    mark: '3',
  },
  {
    id: 'courses-6',
    category: 'courses',
    title: 'Full Catalog',
    description: 'Complete every course final exam.',
    threshold: 6,
    mark: '6',
  },
  {
    id: 'streaks-1',
    category: 'streaks',
    title: 'Day One',
    description: 'Reach a 1-day study streak.',
    threshold: 1,
    mark: '1',
  },
  {
    id: 'streaks-3',
    category: 'streaks',
    title: 'On a Roll',
    description: 'Reach a 3-day study streak.',
    threshold: 3,
    mark: '3',
  },
  {
    id: 'streaks-7',
    category: 'streaks',
    title: 'Week Warrior',
    description: 'Reach a 7-day study streak.',
    threshold: 7,
    mark: '7',
  },
  {
    id: 'streaks-14',
    category: 'streaks',
    title: 'Fortnight Focus',
    description: 'Reach a 14-day study streak.',
    threshold: 14,
    mark: '14',
  },
  {
    id: 'streaks-30',
    category: 'streaks',
    title: 'Monthly Momentum',
    description: 'Reach a 30-day study streak.',
    threshold: 30,
    mark: '30',
  },
]

export function badgeCurrentValue(badge: Badge, stats: BadgeStats) {
  if (badge.category === 'questions') return stats.correctAnswers
  if (badge.category === 'courses') return stats.coursesCompleted
  if (badge.category === 'streaks') return stats.bestStreak
  return stats.points
}

export function isBadgeUnlocked(badge: Badge, stats: BadgeStats) {
  return badgeCurrentValue(badge, stats) >= badge.threshold
}

export function badgeProgress(badge: Badge, stats: BadgeStats) {
  return Math.min(1, badgeCurrentValue(badge, stats) / badge.threshold)
}
