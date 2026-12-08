import { X, CheckCircle2, Circle, PlayCircle } from 'lucide-react'
import type { Course } from '../data/courses'
import { CourseArt } from './CourseArt'
import { useLearning } from '../context/LearningContext'

export function CourseModal({ course, onClose }: { course: Course; onClose: () => void }) {
  const { enrolled, enroll, isLessonDone, toggleLesson } = useLearning()
  const isEnrolled = enrolled.has(course.id)
  const completedCount = course.lessons.filter((l) => isLessonDone(course.id, l.id)).length
  const progressPct = Math.round((completedCount / course.lessons.length) * 100)

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={course.title}
      >
        <div className="relative">
          <CourseArt course={course} className="aspect-[16/9] w-full" />
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 hover:bg-white">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{course.category} &middot; {course.level}</p>
          <h2 className="mt-1 text-xl font-bold">{course.title}</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">By {course.instructor}</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{course.description}</p>

          {!isEnrolled ? (
            <div className="mt-5 flex items-center justify-between rounded-lg bg-black/5 p-4">
              <span className="text-lg font-bold">₹{course.price.toLocaleString('en-IN')}</span>
              <button type="button" onClick={() => enroll(course.id)} className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white">
                Enroll (Demo)
              </button>
            </div>
          ) : (
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium">Your Progress</span>
                <span className="text-[var(--color-muted)]">{completedCount}/{course.lessons.length} lessons</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
                <div className="h-full rounded-full bg-[var(--color-accent)] transition-all" style={{ width: `${progressPct}%` }} />
              </div>

              <ul className="mt-4 space-y-2">
                {course.lessons.map((lesson) => {
                  const done = isLessonDone(course.id, lesson.id)
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => toggleLesson(course.id, lesson.id)}
                        aria-pressed={done}
                        className="flex w-full items-center gap-3 rounded-lg border border-black/10 p-3 text-left hover:bg-black/5"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-500" aria-hidden="true" />
                        ) : (
                          <Circle className="h-5 w-5 flex-shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                        )}
                        <PlayCircle className="h-4 w-4 flex-shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                        <span className={`flex-1 text-sm ${done ? 'line-through text-[var(--color-muted)]' : ''}`}>{lesson.title}</span>
                        <span className="text-xs text-[var(--color-muted)]">{lesson.duration}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
