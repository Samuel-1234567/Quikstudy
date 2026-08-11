import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usePoints } from '../context/PointsContext'
import {
  fetchLeaderboard,
  syncLeaderboardScore,
  type LeaderboardEntry,
} from '../lib/leaderboard'
import './Leaderboard.css'

export function Leaderboard() {
  const { userId, name } = useAuth()
  const { points } = usePoints()
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')

    if (userId) {
      await syncLeaderboardScore({
        userId,
        displayName: name,
        points,
      })
    }

    const result = await fetchLeaderboard()
    setLoading(false)

    if (!result.ok) {
      setError(result.error)
      setEntries([])
      return
    }

    setEntries(result.entries)
  }, [userId, name, points])

  useEffect(() => {
    void load()
  }, [load])

  const yourRank =
    userId && entries.length > 0
      ? entries.findIndex((entry) => entry.userId === userId) + 1
      : 0

  return (
    <main className="page leaderboard">
      <header className="leaderboard__header">
        <h1>Leaderboard</h1>
        <p>
          {yourRank > 0
            ? `You’re #${yourRank} with ${points.toLocaleString()} points.`
            : `You have ${points.toLocaleString()} points. Keep learning to climb the board.`}
        </p>
      </header>

      {loading ? <p className="leaderboard__status">Loading rankings…</p> : null}

      {!loading && error ? (
        <p className="leaderboard__error" role="alert">
          {error}
        </p>
      ) : null}

      {!loading && !error && entries.length === 0 ? (
        <p className="leaderboard__status">
          No scores yet. Finish a quiz to appear here.
        </p>
      ) : null}

      {!loading && !error && entries.length > 0 ? (
        <ol className="leaderboard__list">
          {entries.map((entry, index) => {
            const rank = index + 1
            const isYou = entry.userId === userId
            const initial = (entry.displayName.trim()[0] || 'L').toUpperCase()

            return (
              <li
                key={entry.userId}
                className={`leaderboard__row${isYou ? ' leaderboard__row--you' : ''}${
                  rank <= 3 ? ` leaderboard__row--top-${rank}` : ''
                }`}
              >
                <span className="leaderboard__rank" aria-label={`Rank ${rank}`}>
                  {rank}
                </span>
                <span className="leaderboard__avatar" aria-hidden="true">
                  {initial}
                </span>
                <span className="leaderboard__name">
                  {entry.displayName}
                  {isYou ? <span className="leaderboard__you">You</span> : null}
                </span>
                <span className="leaderboard__points">
                  {entry.points.toLocaleString()}
                  <span className="leaderboard__points-label"> pts</span>
                </span>
              </li>
            )
          })}
        </ol>
      ) : null}

      {!loading ? (
        <button
          type="button"
          className="leaderboard__refresh"
          onClick={() => void load()}
        >
          Refresh
        </button>
      ) : null}
    </main>
  )
}
