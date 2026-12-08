export type Lesson = { id: string; title: string; duration: string }

export type Course = {
  id: string
  title: string
  category: 'Design' | 'Development' | 'Business' | 'Marketing'
  instructor: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  price: number
  description: string
  hue: number
  lessons: Lesson[]
}

export const courses: Course[] = [
  {
    id: 'c1', title: 'UI/UX Design Foundations', category: 'Design', instructor: 'Ritika Verma', level: 'Beginner', price: 1999, hue: 260,
    description: 'Learn the core principles of user interface and experience design, from wireframes to usable prototypes.',
    lessons: [
      { id: 'l1', title: 'Introduction to UI/UX', duration: '12 min' },
      { id: 'l2', title: 'Wireframing Basics', duration: '18 min' },
      { id: 'l3', title: 'Color & Typography', duration: '20 min' },
      { id: 'l4', title: 'Building Your First Prototype', duration: '25 min' },
    ],
  },
  {
    id: 'c2', title: 'Modern Web Development with React', category: 'Development', instructor: 'Aditya Kulkarni', level: 'Intermediate', price: 2999, hue: 210,
    description: 'Build real interactive interfaces with React, components, and state management.',
    lessons: [
      { id: 'l1', title: 'React Fundamentals', duration: '22 min' },
      { id: 'l2', title: 'Components & Props', duration: '19 min' },
      { id: 'l3', title: 'State & Hooks', duration: '27 min' },
      { id: 'l4', title: 'Building a Real Project', duration: '35 min' },
    ],
  },
  {
    id: 'c3', title: 'Small Business Fundamentals', category: 'Business', instructor: 'Neha Joshi', level: 'Beginner', price: 1499, hue: 30,
    description: 'A practical introduction to running and growing a small business, from planning to operations.',
    lessons: [
      { id: 'l1', title: 'Business Planning Basics', duration: '15 min' },
      { id: 'l2', title: 'Understanding Cash Flow', duration: '20 min' },
      { id: 'l3', title: 'Hiring Your First Team', duration: '18 min' },
    ],
  },
  {
    id: 'c4', title: 'Social Media Marketing Mastery', category: 'Marketing', instructor: 'Kabir Singh', level: 'Intermediate', price: 1799, hue: 330,
    description: 'Build a content strategy, grow engagement, and turn followers into customers.',
    lessons: [
      { id: 'l1', title: 'Content Pillars & Planning', duration: '16 min' },
      { id: 'l2', title: 'Instagram Growth Tactics', duration: '21 min' },
      { id: 'l3', title: 'Running Your First Ad Campaign', duration: '24 min' },
    ],
  },
  {
    id: 'c5', title: 'Advanced Product Design Systems', category: 'Design', instructor: 'Ritika Verma', level: 'Advanced', price: 3499, hue: 280,
    description: 'Design and maintain a scalable design system for growing products and teams.',
    lessons: [
      { id: 'l1', title: 'Design Tokens', duration: '20 min' },
      { id: 'l2', title: 'Component Libraries', duration: '26 min' },
      { id: 'l3', title: 'Versioning & Governance', duration: '22 min' },
    ],
  },
  {
    id: 'c6', title: 'Backend Development with Node.js', category: 'Development', instructor: 'Aditya Kulkarni', level: 'Advanced', price: 3299, hue: 190,
    description: 'Build scalable backend services, APIs, and databases with Node.js.',
    lessons: [
      { id: 'l1', title: 'Node.js Fundamentals', duration: '18 min' },
      { id: 'l2', title: 'Building REST APIs', duration: '28 min' },
      { id: 'l3', title: 'Working with Databases', duration: '30 min' },
      { id: 'l4', title: 'Authentication & Security', duration: '24 min' },
    ],
  },
]

export const categories = ['All', 'Design', 'Development', 'Business', 'Marketing'] as const

export const instructors = [
  { name: 'Ritika Verma', role: 'Product Design Lead', hue: 260 },
  { name: 'Aditya Kulkarni', role: 'Senior Software Engineer', hue: 210 },
  { name: 'Neha Joshi', role: 'Business Strategy Consultant', hue: 30 },
  { name: 'Kabir Singh', role: 'Digital Marketing Specialist', hue: 330 },
]
