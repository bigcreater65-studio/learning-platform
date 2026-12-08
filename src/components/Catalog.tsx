import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { courses, categories, type Course } from '../data/courses'
import { CourseArt } from './CourseArt'
import { useLearning } from '../context/LearningContext'

export function Catalog({ onOpenCourse }: { onOpenCourse: (c: Course) => void }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const { enrolled } = useLearning()

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (category !== 'All' && c.category !== category) return false
      if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [category, search])

  return (
    <section id="courses" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">Course Catalog</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses…"
              aria-label="Search courses"
              className="rounded-full border border-black/10 bg-white py-2 pl-9 pr-4 text-sm focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-white' : 'border-black/15 hover:border-black/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => onOpenCourse(course)}
            className="group overflow-hidden rounded-xl border border-black/10 bg-white text-left transition-transform hover:-translate-y-1"
          >
            <div className="relative">
              <CourseArt course={course} className="aspect-[16/9] w-full" />
              {enrolled.has(course.id) && (
                <span className="absolute left-2.5 top-2.5 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-semibold text-white">Enrolled</span>
              )}
            </div>
            <div className="p-4">
              <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{course.category} &middot; {course.level}</p>
              <h3 className="mt-1 text-sm font-semibold">{course.title}</h3>
              <p className="mt-1 text-xs text-[var(--color-muted)]">By {course.instructor}</p>
              <p className="mt-2 text-sm font-bold text-[var(--color-accent)]">₹{course.price.toLocaleString('en-IN')}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
