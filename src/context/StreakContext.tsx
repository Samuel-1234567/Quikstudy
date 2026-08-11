import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'quikstudy-streak'

type StreakData = {
  count: number
  best: number
  lastDate: string
}

function todayKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function shiftDateKey(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  date.setDate(date.getDate() + days)
  return todayKey(date)
}

function readStreak(): StreakData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { count: 0, best: 0, lastDate: '' }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') {
      return { count: 0, best: 0, lastDate: '' }
    }
    const count = (parsed as { count?: unknown }).count
    const best = (parsed as { best?: unknown }).best
    const lastDate = (parsed as { lastDate?: unknown }).lastDate
    const safeCount =
      typeof count === 'number' && Number.isFinite(count) && count >= 0
        ? Math.floor(count)
        : 0
    const safeBest =
      typeof best === 'number' && Number.isFinite(best) && best >= 0
        ? Math.floor(best)
        : safeCount
    return {
      count: safeCount,
      best: Math.max(safeBest, safeCount),
      lastDate: typeof lastDate === 'string' ? lastDate : '',
    }
  } catch {
    return { count: 0, best: 0, lastDate: '' }
  }
}

function writeStreak(data: StreakData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function currentStreak(data: StreakData) {
  if (data.count <= 0 || !data.lastDate) return 0
  const today = todayKey()
  const yesterday = shiftDateKey(today, -1)
  if (data.lastDate === today || data.lastDate === yesterday) return data.count
  return 0
}

type StreakContextValue = {
  streak: number
  bestStreak: number
  recordActivity: () => void
}

const StreakContext = createContext<StreakContextValue | null>(null)

export function StreakProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(readStreak)

  const recordActivity = useCallback(() => {
    setData((current) => {
      const today = todayKey()
      if (current.lastDate === today) return current

      const yesterday = shiftDateKey(today, -1)
      const count = current.lastDate === yesterday ? current.count + 1 : 1
      const next: StreakData = {
        count,
        best: Math.max(current.best, count),
        lastDate: today,
      }
      writeStreak(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      streak: currentStreak(data),
      bestStreak: Math.max(data.best, currentStreak(data)),
      recordActivity,
    }),
    [data, recordActivity],
  )

  return (
    <StreakContext.Provider value={value}>{children}</StreakContext.Provider>
  )
}

export function useStreak() {
  const context = useContext(StreakContext)
  if (!context) {
    throw new Error('useStreak must be used within StreakProvider')
  }
  return context
}
