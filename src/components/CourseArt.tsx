import { PenTool, Code2, Briefcase, Megaphone } from 'lucide-react'
import type { Course } from '../data/courses'

const categoryIcon: Record<Course['category'], typeof Code2> = {
  Design: PenTool,
  Development: Code2,
  Business: Briefcase,
  Marketing: Megaphone,
}

export function CourseArt({ course, className = '' }: { course: Course; className?: string }) {
  const Icon = categoryIcon[course.category]
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${course.hue} 70% 94%), hsl(${course.hue} 55% 80%))` }}
      role="img"
      aria-label={`${course.title} — illustrative artwork`}
    >
      <Icon className="h-12 w-12" style={{ color: `hsl(${course.hue} 40% 30%)` }} strokeWidth={1.25} aria-hidden="true" />
    </div>
  )
}
