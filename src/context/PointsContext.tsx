import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const POINTS_KEY = 'quikstudy-points'
const CORRECT_KEY = 'quikstudy-correct-answers'
export const POINTS_PER_CORRECT = 100

function readNonNegativeInt(key: string, fallback = 0): number {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    const parsed = Number(raw)
    return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : fallback
  } catch {
    return fallback
  }
}

function readPoints(): number {
  return readNonNegativeInt(POINTS_KEY)
}

function readCorrectAnswers(points: number): number {
  try {
    const raw = localStorage.getItem(CORRECT_KEY)
    if (raw == null) {
      // Best-effort seed for existing point totals from before this counter existed.
      return Math.floor(points / POINTS_PER_CORRECT)
    }
    const parsed = Number(raw)
    return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0
  } catch {
    return Math.floor(points / POINTS_PER_CORRECT)
  }
}

type PointsContextValue = {
  points: number
  correctAnswers: number
  addCorrectAnswers: (correctCount: number, rate?: number) => void
  /** Spend points if the balance covers `amount`. Returns false when short. */
  spendPoints: (amount: number) => boolean
}

const PointsContext = createContext<PointsContextValue | null>(null)

export function PointsProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(readPoints)
  const [correctAnswers, setCorrectAnswers] = useState(() =>
    readCorrectAnswers(readPoints()),
  )

  const addCorrectAnswers = useCallback(
    (correctCount: number, rate = 1) => {
      if (correctCount <= 0) return

      setCorrectAnswers((current) => {
        const next = current + correctCount
        localStorage.setItem(CORRECT_KEY, String(next))
        return next
      })

      if (rate <= 0) return
      setPoints((current) => {
        const earned = Math.round(correctCount * POINTS_PER_CORRECT * rate)
        if (earned <= 0) return current
        const next = current + earned
        localStorage.setItem(POINTS_KEY, String(next))
        return next
      })
    },
    [],
  )

  const spendPoints = useCallback((amount: number) => {
    const cost = Math.floor(amount)
    if (cost <= 0) return true

    const current = readPoints()
    if (current < cost) return false

    const next = current - cost
    localStorage.setItem(POINTS_KEY, String(next))
    setPoints(next)
    return true
  }, [])

  const value = useMemo(
    () => ({ points, correctAnswers, addCorrectAnswers, spendPoints }),
    [points, correctAnswers, addCorrectAnswers, spendPoints],
  )

  return (
    <PointsContext.Provider value={value}>{children}</PointsContext.Provider>
  )
}

export function usePoints() {
  const context = useContext(PointsContext)
  if (!context) {
    throw new Error('usePoints must be used within PointsProvider')
  }
  return context
}
