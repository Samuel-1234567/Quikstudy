import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'quikstudy-learn-topics'
const ARCHIVED_KEY = 'quikstudy-archived-topics'
const PROGRESS_KEY = 'quikstudy-course-progress'

function readIdList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : []
  } catch {
    return []
  }
}

function writeIdList(key: string, ids: string[]) {
  localStorage.setItem(key, JSON.stringify(ids))
}

type CourseProgress = Record<string, string[]>

function normalizeNodeIds(value: unknown): string[] | null {
  if (typeof value === 'string') return value ? [value] : []
  if (!Array.isArray(value)) return null
  return value.filter((id): id is string => typeof id === 'string')
}

function readProgress(): CourseProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}

    const next: CourseProgress = {}
    for (const [topicId, value] of Object.entries(parsed)) {
      const nodeIds = normalizeNodeIds(value)
      if (nodeIds) next[topicId] = nodeIds
    }
    return next
  } catch {
    return {}
  }
}

function writeProgress(progress: CourseProgress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

type SavedTopicsContextValue = {
  savedIds: string[]
  archivedIds: string[]
  isSaved: (id: string) => boolean
  isArchived: (id: string) => boolean
  addTopic: (id: string) => void
  removeTopic: (id: string) => void
  archiveTopic: (id: string) => void
  restartTopic: (id: string) => void
  isNodeComplete: (topicId: string, nodeId: string) => boolean
  completeNode: (topicId: string, nodeId: string) => void
}

const SavedTopicsContext = createContext<SavedTopicsContextValue | null>(null)

export function SavedTopicsProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readIdList(STORAGE_KEY),
  )
  const [archivedIds, setArchivedIds] = useState<string[]>(() =>
    readIdList(ARCHIVED_KEY),
  )
  const [progress, setProgress] = useState<CourseProgress>(readProgress)

  const addTopic = useCallback((id: string) => {
    setArchivedIds((current) => {
      if (!current.includes(id)) return current
      const next = current.filter((archivedId) => archivedId !== id)
      writeIdList(ARCHIVED_KEY, next)
      return next
    })
    setSavedIds((current) => {
      if (current.includes(id)) return current
      const next = [...current, id]
      writeIdList(STORAGE_KEY, next)
      return next
    })
  }, [])

  const removeTopic = useCallback((id: string) => {
    setSavedIds((current) => {
      const next = current.filter((savedId) => savedId !== id)
      writeIdList(STORAGE_KEY, next)
      return next
    })
    setArchivedIds((current) => {
      const next = current.filter((archivedId) => archivedId !== id)
      writeIdList(ARCHIVED_KEY, next)
      return next
    })
    setProgress((current) => {
      if (!(id in current)) return current
      const next = { ...current }
      delete next[id]
      writeProgress(next)
      return next
    })
  }, [])

  const archiveTopic = useCallback((id: string) => {
    setSavedIds((current) => {
      const next = current.filter((savedId) => savedId !== id)
      writeIdList(STORAGE_KEY, next)
      return next
    })
    setArchivedIds((current) => {
      if (current.includes(id)) return current
      const next = [...current, id]
      writeIdList(ARCHIVED_KEY, next)
      return next
    })
  }, [])

  const restartTopic = useCallback((id: string) => {
    setProgress((current) => {
      if (!(id in current)) return current
      const next = { ...current }
      delete next[id]
      writeProgress(next)
      return next
    })
    setArchivedIds((current) => {
      if (!current.includes(id)) return current
      const next = current.filter((archivedId) => archivedId !== id)
      writeIdList(ARCHIVED_KEY, next)
      return next
    })
    setSavedIds((current) => {
      if (current.includes(id)) return current
      const next = [...current, id]
      writeIdList(STORAGE_KEY, next)
      return next
    })
  }, [])

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds],
  )

  const isArchived = useCallback(
    (id: string) => archivedIds.includes(id),
    [archivedIds],
  )

  const isNodeComplete = useCallback(
    (topicId: string, nodeId: string) =>
      Boolean(progress[topicId]?.includes(nodeId)),
    [progress],
  )

  const completeNode = useCallback((topicId: string, nodeId: string) => {
    setProgress((current) => {
      const existing = current[topicId] ?? []
      if (existing.includes(nodeId)) return current
      const next = { ...current, [topicId]: [...existing, nodeId] }
      writeProgress(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      savedIds,
      archivedIds,
      isSaved,
      isArchived,
      addTopic,
      removeTopic,
      archiveTopic,
      restartTopic,
      isNodeComplete,
      completeNode,
    }),
    [
      savedIds,
      archivedIds,
      isSaved,
      isArchived,
      addTopic,
      removeTopic,
      archiveTopic,
      restartTopic,
      isNodeComplete,
      completeNode,
    ],
  )

  return (
    <SavedTopicsContext.Provider value={value}>
      {children}
    </SavedTopicsContext.Provider>
  )
}

export function useSavedTopics() {
  const context = useContext(SavedTopicsContext)
  if (!context) {
    throw new Error('useSavedTopics must be used within SavedTopicsProvider')
  }
  return context
}
