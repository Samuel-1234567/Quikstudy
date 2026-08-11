import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGrade } from '../context/GradeContext'
import { usePoints } from '../context/PointsContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import {
  BADGES,
  isBadgeUnlocked,
  type BadgeStats,
} from '../data/badges'
import { GRADE_LEVELS } from '../data/grades'
import { TOPICS } from '../data/topics'
import './Profile.css'

function formatJoinedDate(iso: string) {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatProvider(provider: string) {
  if (!provider) return 'Email'
  if (provider === 'email') return 'Email'
  if (provider === 'google') return 'Google'
  return provider.charAt(0).toUpperCase() + provider.slice(1)
}

export function Profile() {
  const navigate = useNavigate()
  const { name, email, userId, createdAt, provider, avatarUrl, logout } =
    useAuth()
  const { grade } = useGrade()
  const { points, correctAnswers } = usePoints()
  const { streak, bestStreak } = useStreak()
  const { savedIds, isNodeComplete } = useSavedTopics()

  const displayName = name || 'Learner'
  const initial = (displayName.trim()[0] || 'L').toUpperCase()
  const gradeLabel =
    GRADE_LEVELS.find((level) => level.value === grade)?.label ??
    `Grade ${grade}`

  const coursesCompleted = useMemo(
    () => TOPICS.filter((topic) => isNodeComplete(topic.id, 'exam')).length,
    [isNodeComplete],
  )
  const badgesUnlocked = useMemo(() => {
    const stats: BadgeStats = {
      correctAnswers,
      points,
      coursesCompleted,
      bestStreak,
    }
    return BADGES.filter((badge) => isBadgeUnlocked(badge, stats)).length
  }, [bestStreak, correctAnswers, coursesCompleted, points])

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <main className="page profile">
      <header className="profile__header">
        <div className="profile__identity">
          {avatarUrl ? (
            <img
              className="profile__avatar profile__avatar--image"
              src={avatarUrl}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="profile__avatar" aria-hidden="true">
              {initial}
            </span>
          )}
          <div className="profile__identity-copy">
            <h1>{displayName}</h1>
            <p>{email || 'No email on file'}</p>
          </div>
        </div>
      </header>

      <section className="profile__section" aria-labelledby="profile-account">
        <h2 id="profile-account">Account</h2>
        <dl className="profile__facts">
          <div className="profile__fact">
            <dt>Email</dt>
            <dd>{email || '—'}</dd>
          </div>
          <div className="profile__fact">
            <dt>Sign-in</dt>
            <dd>{formatProvider(provider)}</dd>
          </div>
          <div className="profile__fact">
            <dt>Joined</dt>
            <dd>{formatJoinedDate(createdAt)}</dd>
          </div>
          <div className="profile__fact">
            <dt>Grade</dt>
            <dd>{gradeLabel}</dd>
          </div>
          <div className="profile__fact">
            <dt>User ID</dt>
            <dd className="profile__mono" title={userId}>
              {userId || '—'}
            </dd>
          </div>
        </dl>
      </section>

      <section className="profile__section" aria-labelledby="profile-progress">
        <h2 id="profile-progress">Progress</h2>
        <dl className="profile__stats">
          <div className="profile__stat">
            <dt>Points</dt>
            <dd>{points.toLocaleString()}</dd>
          </div>
          <div className="profile__stat">
            <dt>Correct answers</dt>
            <dd>{correctAnswers.toLocaleString()}</dd>
          </div>
          <div className="profile__stat">
            <dt>Current streak</dt>
            <dd>{streak.toLocaleString()} day{streak === 1 ? '' : 's'}</dd>
          </div>
          <div className="profile__stat">
            <dt>Best streak</dt>
            <dd>
              {bestStreak.toLocaleString()} day{bestStreak === 1 ? '' : 's'}
            </dd>
          </div>
          <div className="profile__stat">
            <dt>Saved courses</dt>
            <dd>{savedIds.length.toLocaleString()}</dd>
          </div>
          <div className="profile__stat">
            <dt>Courses finished</dt>
            <dd>{coursesCompleted.toLocaleString()}</dd>
          </div>
          <div className="profile__stat">
            <dt>Badges</dt>
            <dd>
              {badgesUnlocked.toLocaleString()} / {BADGES.length}
            </dd>
          </div>
        </dl>
        <p className="profile__links">
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/badges">Badges</Link>
          <Link to="/learn">Learn</Link>
        </p>
      </section>

      <button type="button" className="profile__logout" onClick={handleLogout}>
        Log out
      </button>
    </main>
  )
}
