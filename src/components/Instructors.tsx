import { User } from 'lucide-react'
import { instructors } from '../data/courses'

export function Instructors() {
  return (
    <section id="instructors" className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="mb-8 text-center text-3xl font-bold">Learn From Practitioners</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((i) => (
            <div key={i.name} className="rounded-2xl border border-black/10 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `hsl(${i.hue} 50% 90%)` }}>
                <User className="h-7 w-7" style={{ color: `hsl(${i.hue} 40% 35%)` }} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">{i.name}</h3>
              <p className="mt-1 text-xs text-[var(--color-muted)]">{i.role}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-[var(--color-muted)]">Fictional instructor profiles created for this concept demo.</p>
      </div>
    </section>
  )
}
