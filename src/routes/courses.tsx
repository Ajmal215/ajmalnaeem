import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/courses')({
  component: CoursesPage,
})

const allCourses = [
  { id: 1, title: 'Complete Web Development Bootcamp', category: 'Web Development', instructor: 'Sarah Johnson', price: 99, rating: 4.9, students: 12500, duration: '40 hours', level: 'Beginner', thumbnail: '💻', isFree: false, description: 'Master HTML, CSS, JavaScript, React, Node.js and more in this all-in-one bootcamp.' },
  { id: 2, title: 'Python for Data Science & Machine Learning', category: 'Data Science', instructor: 'Dr. Michael Chen', price: 89, rating: 4.8, students: 9800, duration: '35 hours', level: 'Intermediate', thumbnail: '🐍', isFree: false, description: 'Learn Python, Pandas, NumPy, Scikit-Learn and TensorFlow for real-world data science.' },
  { id: 3, title: 'UI/UX Design Masterclass', category: 'Design', instructor: 'Emma Wilson', price: 0, rating: 4.7, students: 6200, duration: '20 hours', level: 'Beginner', thumbnail: '🎨', isFree: true, description: 'Design stunning user interfaces and experiences with Figma and modern design principles.' },
  { id: 4, title: 'React Native Mobile App Development', category: 'Mobile', instructor: 'Alex Rodriguez', price: 79, rating: 4.8, students: 5400, duration: '30 hours', level: 'Intermediate', thumbnail: '📱', isFree: false, description: 'Build cross-platform iOS and Android apps with React Native from scratch.' },
  { id: 5, title: 'AWS Cloud Architecture & DevOps', category: 'DevOps', instructor: 'James Park', price: 119, rating: 4.9, students: 4100, duration: '45 hours', level: 'Advanced', thumbnail: '☁️', isFree: false, description: 'Master AWS services, Docker, Kubernetes and CI/CD pipelines for modern cloud deployments.' },
  { id: 6, title: 'Cybersecurity Fundamentals', category: 'Security', instructor: 'Lisa Thompson', price: 0, rating: 4.6, students: 7300, duration: '25 hours', level: 'Beginner', thumbnail: '🔐', isFree: true, description: 'Learn ethical hacking, network security and penetration testing basics.' },
  { id: 7, title: 'Full Stack JavaScript with Next.js', category: 'Web Development', instructor: 'David Kim', price: 89, rating: 4.7, students: 8200, duration: '38 hours', level: 'Intermediate', thumbnail: '⚡', isFree: false, description: 'Build production-ready full-stack web applications with Next.js, TypeScript and PostgreSQL.' },
  { id: 8, title: 'Machine Learning with TensorFlow', category: 'AI & ML', instructor: 'Dr. Priya Sharma', price: 109, rating: 4.8, students: 6700, duration: '42 hours', level: 'Advanced', thumbnail: '🤖', isFree: false, description: 'Deep dive into neural networks, computer vision, NLP and model deployment.' },
  { id: 9, title: 'Digital Marketing Masterclass', category: 'Business', instructor: 'Mark Stevens', price: 59, rating: 4.6, students: 11200, duration: '22 hours', level: 'Beginner', thumbnail: '📈', isFree: false, description: 'Master SEO, social media, email marketing, PPC and analytics for business growth.' },
  { id: 10, title: 'Flutter App Development', category: 'Mobile', instructor: 'Anna Kowalski', price: 69, rating: 4.7, students: 4800, duration: '28 hours', level: 'Intermediate', thumbnail: '🦋', isFree: false, description: 'Build beautiful native apps for iOS and Android with Google Flutter and Dart.' },
  { id: 11, title: 'Kubernetes for Developers', category: 'DevOps', instructor: 'Chris Taylor', price: 0, rating: 4.5, students: 3900, duration: '18 hours', level: 'Advanced', thumbnail: '🚢', isFree: true, description: 'Master container orchestration with Kubernetes for scalable applications.' },
  { id: 12, title: 'Graphic Design with Adobe Suite', category: 'Design', instructor: 'Sofia Rossi', price: 49, rating: 4.6, students: 8900, duration: '15 hours', level: 'Beginner', thumbnail: '🖼️', isFree: false, description: 'Learn Photoshop, Illustrator and InDesign to create stunning visual designs.' },
]

const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Mobile', 'DevOps', 'Security', 'AI & ML', 'Business']
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

function CoursesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const filtered = allCourses
    .filter(c => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase())
      const matchCat = category === 'All' || c.category === category
      const matchLevel = level === 'All' || c.level === level
      const matchPrice = priceFilter === 'All' || (priceFilter === 'Free' && c.isFree) || (priceFilter === 'Paid' && !c.isFree)
      return matchSearch && matchCat && matchLevel && matchPrice
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.students - a.students
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return b.id - a.id
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return 0
    })

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="gradient-hero py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
              Explore <span className="gradient-text">All Courses</span>
            </h1>
            <p className="text-gray-300 text-xl mb-8">500+ expert-led courses to boost your career</p>
            <div className="max-w-xl mx-auto relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search courses, instructors..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl glass text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 border border-white/20 text-lg"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            {/* Category */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === cat ? 'btn-primary text-white' : 'glass text-gray-300 hover:text-white hover:bg-white/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <select
              value={level}
              onChange={e => setLevel(e.target.value)}
              className="px-4 py-2 rounded-xl glass text-white text-sm focus:outline-none focus:border-indigo-500 border border-white/20 bg-transparent"
            >
              {levels.map(l => <option key={l} value={l} className="bg-gray-900">{l === 'All' ? 'All Levels' : l}</option>)}
            </select>
            <select
              value={priceFilter}
              onChange={e => setPriceFilter(e.target.value)}
              className="px-4 py-2 rounded-xl glass text-white text-sm focus:outline-none focus:border-indigo-500 border border-white/20 bg-transparent"
            >
              {['All', 'Free', 'Paid'].map(p => <option key={p} value={p} className="bg-gray-900">{p === 'All' ? 'All Prices' : p}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl glass text-white text-sm focus:outline-none focus:border-indigo-500 border border-white/20 bg-transparent"
            >
              <option value="popular" className="bg-gray-900">Most Popular</option>
              <option value="rating" className="bg-gray-900">Highest Rated</option>
              <option value="newest" className="bg-gray-900">Newest</option>
              <option value="price-low" className="bg-gray-900">Price: Low to High</option>
              <option value="price-high" className="bg-gray-900">Price: High to Low</option>
            </select>
            <span className="text-gray-400 text-sm ml-auto">{filtered.length} courses found</span>
          </div>

          {/* Course Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">No courses found</h3>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(course => (
                <div key={course.id} className="glass rounded-2xl overflow-hidden card-hover cursor-pointer group">
                  <div className="h-36 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-5xl">
                    {course.thumbnail}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-medium">{course.category}</span>
                      {course.isFree && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 font-medium">FREE</span>}
                    </div>
                    <h3 className="font-semibold text-white text-sm mb-1 group-hover:text-indigo-300 transition-colors line-clamp-2">{course.title}</h3>
                    <p className="text-gray-400 text-xs mb-2">by {course.instructor}</p>
                    <div className="flex items-center gap-1.5 mb-3">
                      <StarRating rating={course.rating} />
                      <span className="text-yellow-400 text-xs font-medium">{course.rating}</span>
                      <span className="text-gray-500 text-xs">({(course.students / 1000).toFixed(1)}K)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={course.isFree ? 'text-green-400 font-bold text-sm' : 'text-white font-bold'}>
                        {course.isFree ? 'FREE' : `$${course.price}`}
                      </span>
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <span>{course.level}</span>
                        <span>·</span>
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    <Link
                      to="/login"
                      className="mt-3 block w-full text-center py-2 rounded-lg btn-primary text-white text-xs font-medium"
                    >
                      {course.isFree ? 'Enroll Free' : 'Enroll Now'}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
