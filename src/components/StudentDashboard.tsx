import { courses, type Course } from '../data/courses'
import { CourseArt } from './CourseArt'
import { useLearning } from '../context/LearningContext'

export function StudentDashboard({ onOpenCourse }: { onOpenCourse: (c: Course) => void }) {
  const { enrolled, isLessonDone } = useLearning()
  const enrolledCourses = courses.filter((c) => enrolled.has(c.id))

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="mb-2 text-3xl font-bold">My Learning</h2>
      <p className="mb-8 text-sm text-[var(--color-muted)]">Your enrolled courses and lesson progress, saved in this browser.</p>

      {enrolledCourses.length === 0 ? (
        <p className="rounded-xl border border-dashed border-black/15 p-10 text-center text-sm text-[var(--color-muted)]">
          You haven&rsquo;t enrolled in any courses yet. Browse the catalog and enroll to see your progress here.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.map((course) => {
            const done = course.lessons.filter((l) => isLessonDone(course.id, l.id)).length
            const pct = Math.round((done / course.lessons.length) * 100)
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onOpenCourse(course)}
                className="overflow-hidden rounded-xl border border-black/10 bg-white text-left"
              >
                <CourseArt course={course} className="aspect-[16/9] w-full" />
                <div className="p-4">
                  <h3 className="text-sm font-semibold">{course.title}</h3>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                    <div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--color-muted)]">{done}/{course.lessons.length} lessons complete</p>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
