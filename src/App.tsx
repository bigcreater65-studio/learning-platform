import { useState } from 'react'
import { LearningProvider } from './context/LearningContext'
import { DemoBanner } from './components/DemoBanner'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Catalog } from './components/Catalog'
import { CourseModal } from './components/CourseModal'
import { Instructors } from './components/Instructors'
import { StudentDashboard } from './components/StudentDashboard'
import { Footer } from './components/Footer'
import type { Course } from './data/courses'

export default function App() {
  const [dashboardOpen, setDashboardOpen] = useState(false)
  const [openCourse, setOpenCourse] = useState<Course | null>(null)

  return (
    <LearningProvider>
      <DemoBanner />
      <Header dashboardOpen={dashboardOpen} onToggleDashboard={() => setDashboardOpen((v) => !v)} />
      {dashboardOpen ? (
        <StudentDashboard onOpenCourse={setOpenCourse} />
      ) : (
        <>
          <Hero />
          <Catalog onOpenCourse={setOpenCourse} />
          <Instructors />
        </>
      )}
      <Footer />
      {openCourse && <CourseModal course={openCourse} onClose={() => setOpenCourse(null)} />}
    </LearningProvider>
  )
}
