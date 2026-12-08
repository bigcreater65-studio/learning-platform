import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Progress = Record<string, string[]> // courseId -> completed lesson ids

type LearningContextValue = {
  enrolled: Set<string>
  progress: Progress
  enroll: (courseId: string) => void
  toggleLesson: (courseId: string, lessonId: string) => void
  isLessonDone: (courseId: string, lessonId: string) => boolean
}

const LearningContext = createContext<LearningContextValue | null>(null)

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function LearningProvider({ children }: { children: ReactNode }) {
  const [enrolled, setEnrolled] = useState<Set<string>>(() => new Set(readJSON<string[]>('learnhub-enrolled', [])))
  const [progress, setProgress] = useState<Progress>(() => readJSON('learnhub-progress', {}))

  useEffect(() => {
    try {
      localStorage.setItem('learnhub-enrolled', JSON.stringify([...enrolled]))
    } catch {
      /* ignore */
    }
  }, [enrolled])

  useEffect(() => {
    try {
      localStorage.setItem('learnhub-progress', JSON.stringify(progress))
    } catch {
      /* ignore */
    }
  }, [progress])

  function enroll(courseId: string) {
    setEnrolled((prev) => new Set(prev).add(courseId))
  }

  function toggleLesson(courseId: string, lessonId: string) {
    setProgress((prev) => {
      const done = new Set(prev[courseId] ?? [])
      if (done.has(lessonId)) done.delete(lessonId)
      else done.add(lessonId)
      return { ...prev, [courseId]: [...done] }
    })
  }

  function isLessonDone(courseId: string, lessonId: string) {
    return (progress[courseId] ?? []).includes(lessonId)
  }

  return (
    <LearningContext.Provider value={{ enrolled, progress, enroll, toggleLesson, isLessonDone }}>
      {children}
    </LearningContext.Provider>
  )
}

export function useLearning() {
  const ctx = useContext(LearningContext)
  if (!ctx) throw new Error('useLearning must be used within LearningProvider')
  return ctx
}
