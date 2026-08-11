import { useMemo } from 'react'
import { usePoints } from '../context/PointsContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import {
  BADGES,
  badgeCurrentValue,
  badgeProgress,
  isBadgeUnlocked,
  type Badge,
  type BadgeCategory,
  type BadgeStats,
} from '../data/badges'
import { TOPICS } from '../data/topics'
import './Badges.css'

const SECTIONS: { category: BadgeCategory; title: string; blurb: string }[] = [
  {
    category: 'questions',
    title: 'Question badges',
    blurb: 'Earned by answering quiz and exam questions correctly.',
  },
  {
    category: 'points',
    title: 'Points badges',
    blurb: 'Earned as your score climbs across quizzes and exams.',
  },
  {
    category: 'courses',
    title: 'Course badges',
    blurb: 'Earned by finishing course final exams.',
  },
  {
    category: 'streaks',
    title: 'Streak badges',
    blurb: 'Earned by your highest study streak.',
  },
]

export function Badges() {
  const { points, correctAnswers } = usePoints()
  const { bestStreak } = useStreak()
  const { isNodeComplete } = useSavedTopics()
  const coursesCompleted = useMemo(
    () => TOPICS.filter((topic) => isNodeComplete(topic.id, 'exam')).length,
    [isNodeComplete],
  )
  const stats: BadgeStats = {
    correctAnswers,
    points,
    coursesCompleted,
    bestStreak,
  }
  const unlockedCount = BADGES.filter((badge) =>
    isBadgeUnlocked(badge, stats),
  ).length

  return (
    <main className="page badges">
      <header className="badges__header">
        <h1>Badges</h1>
        <p>
          {unlockedCount} of {BADGES.length} unlocked ·{' '}
          {correctAnswers.toLocaleString()} correct · {points.toLocaleString()}{' '}
          points · {coursesCompleted.toLocaleString()} courses · best streak{' '}
          {bestStreak.toLocaleString()}
        </p>
      </header>

      {SECTIONS.map((section) => {
        const sectionBadges = BADGES.filter(
          (badge) => badge.category === section.category,
        )

        return (
          <section
            key={section.category}
            className="badges__section"
            aria-labelledby={`badges-${section.category}`}
          >
            <h2 id={`badges-${section.category}`}>{section.title}</h2>
            <p className="badges__section-blurb">{section.blurb}</p>
            <ul className="badges__grid">
              {sectionBadges.map((badge) => (
                <BadgeItem key={badge.id} badge={badge} stats={stats} />
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}

function BadgeItem({ badge, stats }: { badge: Badge; stats: BadgeStats }) {
  const unlocked = isBadgeUnlocked(badge, stats)
  const progress = badgeProgress(badge, stats)
  const current = badgeCurrentValue(badge, stats)

  return (
    <li
      className={`badges__item${unlocked ? ' badges__item--unlocked' : ''}`}
    >
      <span className="badges__mark" aria-hidden="true">
        {unlocked ? badge.mark : ''}
      </span>
      <div className="badges__copy">
        <h3>{badge.title}</h3>
        <p>{badge.description}</p>
        <div
          className="badges__meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={badge.threshold}
          aria-valuenow={Math.min(current, badge.threshold)}
          aria-label={`${badge.title} progress`}
        >
          <span
            className="badges__meter-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <span className="badges__status">
          {unlocked
            ? 'Unlocked'
            : `${current.toLocaleString()} / ${badge.threshold.toLocaleString()}`}
        </span>
      </div>
    </li>
  )
}
