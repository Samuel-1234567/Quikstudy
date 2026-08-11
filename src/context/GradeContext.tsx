import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { isGradeLevel, type GradeLevel } from '../data/grades'

const STORAGE_KEY = 'quikstudy-grade-level'
const DEFAULT_GRADE: GradeLevel = 8

function readGrade(): GradeLevel {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw == null ? NaN : Number(raw)
    return isGradeLevel(parsed) ? parsed : DEFAULT_GRADE
  } catch {
    return DEFAULT_GRADE
  }
}

type GradeContextValue = {
  grade: GradeLevel
  setGrade: (grade: GradeLevel) => void
}

const GradeContext = createContext<GradeContextValue | null>(null)

export function GradeProvider({ children }: { children: ReactNode }) {
  const [grade, setGradeState] = useState<GradeLevel>(readGrade)

  const setGrade = useCallback((next: GradeLevel) => {
    setGradeState(next)
    localStorage.setItem(STORAGE_KEY, String(next))
  }, [])

  const value = useMemo(() => ({ grade, setGrade }), [grade, setGrade])

  return (
    <GradeContext.Provider value={value}>{children}</GradeContext.Provider>
  )
}

export function useGrade() {
  const context = useContext(GradeContext)
  if (!context) {
    throw new Error('useGrade must be used within GradeProvider')
  }
  return context
}
