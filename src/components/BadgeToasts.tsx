import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePoints } from '../context/PointsContext'
import { useSavedTopics } from '../context/SavedTopicsContext'
import { useStreak } from '../context/StreakContext'
import {
  BADGES,
  isBadgeUnlocked,
  type Badge,
  type BadgeStats,
} from '../data/badges'
import { TOPICS } from '../data/topics'
import './BadgeToasts.css'

const SEEN_KEY = 'quikstudy-seen-badges'
const TOAST_MS = 5200

type ToastItem = {
  key: string
  badge: Badge
}

function readSeenIds(): string[] | null {
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    if (raw == null) return null
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

function writeSeenIds(ids: string[]) {
  localStorage.setItem(SEEN_KEY, JSON.stringify(ids))
}

export function BadgeToasts() {
  const { points, correctAnswers } = usePoints()
  const { bestStreak } = useStreak()
  const { isNodeComplete } = useSavedTopics()
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const seenRef = useRef<Set<string> | null>(null)
  const timersRef = useRef<Map<string, number>>(new Map())

  const coursesCompleted = useMemo(
    () => TOPICS.filter((topic) => isNodeComplete(topic.id, 'exam')).length,
    [isNodeComplete],
  )

  const stats: BadgeStats = useMemo(
    () => ({
      correctAnswers,
      points,
      coursesCompleted,
      bestStreak,
    }),
    [correctAnswers, points, coursesCompleted, bestStreak],
  )

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current.values()) {
        window.clearTimeout(timer)
      }
      timersRef.current.clear()
    }
  }, [])

  useEffect(() => {
    const unlocked = BADGES.filter((badge) => isBadgeUnlocked(badge, stats))
    const unlockedIds = unlocked.map((badge) => badge.id)

    if (seenRef.current == null) {
      const stored = readSeenIds()
      if (stored == null) {
        // First run of this feature: don't toast badges already earned.
        seenRef.current = new Set(unlockedIds)
        writeSeenIds(unlockedIds)
        return
      }
      seenRef.current = new Set(stored)
    }

    const newlyUnlocked = unlocked.filter(
      (badge) => !seenRef.current!.has(badge.id),
    )
    if (newlyUnlocked.length === 0) return

    for (const badge of newlyUnlocked) {
      seenRef.current.add(badge.id)
    }
    writeSeenIds([...seenRef.current])

    const nextToasts = newlyUnlocked.map((badge) => ({
      key: `${badge.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      badge,
    }))

    setToasts((current) => [...current, ...nextToasts])

    for (const toast of nextToasts) {
      const timer = window.setTimeout(() => {
        setToasts((current) => current.filter((item) => item.key !== toast.key))
        timersRef.current.delete(toast.key)
      }, TOAST_MS)
      timersRef.current.set(toast.key, timer)
    }
  }, [stats])

  function dismiss(key: string) {
    const timer = timersRef.current.get(key)
    if (timer != null) {
      window.clearTimeout(timer)
      timersRef.current.delete(key)
    }
    setToasts((current) => current.filter((item) => item.key !== key))
  }

  if (toasts.length === 0) return null

  return (
    <div className="badge-toasts" aria-live="polite" aria-relevant="additions">
      {toasts.map(({ key, badge }) => (
        <div key={key} className="badge-toast" role="status">
          <span className="badge-toast__mark" aria-hidden="true">
            {badge.mark}
          </span>
          <div className="badge-toast__copy">
            <p className="badge-toast__eyebrow">Badge unlocked</p>
            <p className="badge-toast__title">{badge.title}</p>
            <p className="badge-toast__description">{badge.description}</p>
            <Link to="/badges" className="badge-toast__link" onClick={() => dismiss(key)}>
              View badges
            </Link>
          </div>
          <button
            type="button"
            className="badge-toast__close"
            aria-label={`Dismiss ${badge.title} notification`}
            onClick={() => dismiss(key)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
