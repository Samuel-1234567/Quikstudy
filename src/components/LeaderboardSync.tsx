import { useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { usePoints } from '../context/PointsContext'
import { syncLeaderboardScore } from '../lib/leaderboard'

/** Keeps the signed-in user's score on the shared Supabase leaderboard. */
export function LeaderboardSync() {
  const { isLoggedIn, userId, name } = useAuth()
  const { points } = usePoints()
  const lastSynced = useRef<string>('')

  useEffect(() => {
    if (!isLoggedIn || !userId) return

    const signature = `${userId}:${points}:${name}`
    if (lastSynced.current === signature) return

    const timer = window.setTimeout(() => {
      void syncLeaderboardScore({
        userId,
        displayName: name,
        points,
      }).then((result) => {
        if (result.ok) {
          lastSynced.current = signature
        }
      })
    }, 450)

    return () => window.clearTimeout(timer)
  }, [isLoggedIn, userId, name, points])

  return null
}
