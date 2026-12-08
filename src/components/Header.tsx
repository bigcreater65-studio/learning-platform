import { LayoutDashboard } from 'lucide-react'
import { useLearning } from '../context/LearningContext'

export function Header({ dashboardOpen, onToggleDashboard }: { dashboardOpen: boolean; onToggleDashboard: () => void }) {
  const { enrolled } = useLearning()
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[var(--color-paper)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
        <p className="text-xl font-bold tracking-tight">LEARN<span className="text-[var(--color-accent)]">HUB</span></p>
        <nav className="ml-auto hidden items-center gap-7 sm:flex" aria-label="Primary">
          <a href="#courses" className="text-sm font-medium hover:text-[var(--color-accent)]">Courses</a>
          <a href="#instructors" className="text-sm font-medium hover:text-[var(--color-accent)]">Instructors</a>
        </nav>
        <button
          type="button"
          onClick={onToggleDashboard}
          aria-pressed={dashboardOpen}
          className={`ml-auto flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold sm:ml-0 ${
            dashboardOpen ? 'bg-[var(--color-ink)] text-white' : 'bg-[var(--color-accent)] text-white'
          }`}
        >
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> My Learning {enrolled.size > 0 && `(${enrolled.size})`}
        </button>
      </div>
    </header>
  )
}
