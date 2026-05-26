import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const stats = [
  { value: '50K+', label: 'Students Enrolled', icon: '👨‍🎓' },
  { value: '500+', label: 'Expert Courses', icon: '📚' },
  { value: '200+', label: 'Skilled Instructors', icon: '👨‍🏫' },
  { value: '95%', label: 'Success Rate', icon: '🏆' },
]

const featuredCourses = [
  { id: 1, title: 'Complete Web Development Bootcamp', category: 'Web Development', instructor: 'Sarah Johnson', price: 99, rating: 4.9, students: 12500, duration: '40 hours', level: 'Beginner', thumbnail: '💻', isFree: false, description: 'Master HTML, CSS, JavaScript, React, Node.js and more.' },
  { id: 2, title: 'Python for Data Science & Machine Learning', category: 'Data Science', instructor: 'Dr. Michael Chen', price: 89, rating: 4.8, students: 9800, duration: '35 hours', level: 'Intermediate', thumbnail: '🐍', isFree: false, description: 'Learn Python, Pandas, NumPy, Scikit-Learn and TensorFlow.' },
  { id: 3, title: 'UI/UX Design Masterclass', category: 'Design', instructor: 'Emma Wilson', price: 0, rating: 4.7, students: 6200, duration: '20 hours', level: 'Beginner', thumbnail: '🎨', isFree: true, description: 'Design stunning user interfaces with Figma and modern tools.' },
  { id: 4, title: 'React Native Mobile App Development', category: 'Mobile', instructor: 'Alex Rodriguez', price: 79, rating: 4.8, students: 5400, duration: '30 hours', level: 'Intermediate', thumbnail: '📱', isFree: false, description: 'Build cross-platform iOS and Android apps with React Native.' },
  { id: 5, title: 'AWS Cloud Architecture & DevOps', category: 'DevOps', instructor: 'James Park', price: 119, rating: 4.9, students: 4100, duration: '45 hours', level: 'Advanced', thumbnail: '☁️', isFree: false, description: 'Master AWS services, Docker, Kubernetes and CI/CD pipelines.' },
  { id: 6, title: 'Cybersecurity Fundamentals', category: 'Security', instructor: 'Lisa Thompson', price: 0, rating: 4.6, students: 7300, duration: '25 hours', level: 'Beginner', thumbnail: '🔐', isFree: true, description: 'Learn ethical hacking, network security and penetration testing basics.' },
]

const testimonials = [
  { name: 'Ahmed Khan', role: 'Full Stack Developer @ Google', avatar: '👨‍💼', text: 'LearnHub completely transformed my career. The Web Development bootcamp was incredibly comprehensive, and within 6 months I landed my dream job at Google.', rating: 5 },
  { name: 'Fatima Malik', role: 'Data Scientist @ Amazon', avatar: '👩‍💻', text: "The Data Science course on LearnHub is the best I've found online. Dr. Chen explains complex concepts in a simple, engaging way. Highly recommended!", rating: 5 },
  { name: 'Carlos Martinez', role: 'UI/UX Designer @ Meta', avatar: '🧑‍🎨', text: "Emma Wilson's UI/UX design masterclass opened my eyes to great design principles. I've since redesigned products used by millions of people.", rating: 5 },
]

const faqs = [
  { q: 'How do I get started?', a: 'Simply create a free account, browse our courses, and enroll in the one that interests you. Free courses are available immediately, while paid courses require checkout.' },
  { q: 'Are certificates offered?', a: "Yes! Upon completing a course, you'll receive a verified digital certificate that you can share on LinkedIn, your resume, or portfolio." },
  { q: 'Can I learn at my own pace?', a: 'Absolutely. All our courses are self-paced with lifetime access. Watch lectures, take quizzes, and complete assignments on your own schedule.' },
  { q: 'What payment methods are accepted?', a: 'We accept credit/debit cards via Stripe, PayPal, JazzCash, and EasyPaisa.' },
  { q: 'Is there a refund policy?', a: "We offer a 30-day money-back guarantee. If you're not satisfied with a paid course, contact us within 30 days for a full refund." },
]

const categories = [
  { name: 'Web Development', icon: '💻', count: 120 },
  { name: 'Data Science', icon: '📊', count: 85 },
  { name: 'Mobile Apps', icon: '📱', count: 64 },
  { name: 'UI/UX Design', icon: '🎨', count: 47 },
  { name: 'DevOps & Cloud', icon: '☁️', count: 52 },
  { name: 'Cybersecurity', icon: '🔐', count: 38 },
  { name: 'AI & Machine Learning', icon: '🤖', count: 73 },
  { name: 'Business & Marketing', icon: '📈', count: 61 },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} className={`w-4 h-4 ${s <= rating ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

function CourseCard({ course }: { course: typeof featuredCourses[0] }) {
  return (
    <div className="glass rounded-2xl overflow-hidden card-hover cursor-pointer group">
      <div className="h-40 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-6xl">
        {course.thumbnail}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-medium">{course.category}</span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${course.level === 'Beginner' ? 'bg-green-500/20 text-green-300' : course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300'}`}>{course.level}</span>
        </div>
        <h3 className="font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors line-clamp-2">{course.title}</h3>
        <p className="text-gray-400 text-xs mb-3 line-clamp-2">{course.description}</p>
        <p className="text-gray-400 text-sm mb-3">by {course.instructor}</p>
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={Math.round(course.rating)} />
          <span className="text-yellow-400 text-sm font-medium">{course.rating}</span>
          <span className="text-gray-500 text-xs">({course.students.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>{course.isFree ? <span className="text-green-400 font-bold">FREE</span> : <span className="text-white font-bold text-lg">${course.price}</span>}</div>
          <span className="text-gray-400 text-xs">{course.duration}</span>
        </div>
      </div>
    </div>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="glass rounded-xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors">
        <span className="font-medium text-white">{q}</span>
        <svg className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{a}</div>}
    </div>
  )
}

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-indigo-300 font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                50,000+ students learning right now
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
                Learn Skills<span className="block gradient-text">Online Anytime,</span>Anywhere
              </h1>
              <p className="text-gray-300 text-xl mb-10 leading-relaxed max-w-xl">
                LearnHub is your gateway to world-class education. Master in-demand skills with expert instructors, at your own pace, and take your career to the next level.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/register" className="px-8 py-4 rounded-xl btn-primary text-white font-semibold text-lg hover:scale-105 transition-transform">
                  🚀 Register Now — It's Free
                </Link>
                <Link to="/courses" className="px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/10 transition-all">
                  📚 Explore Courses
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-2">
                  {['👨‍💻', '👩‍💼', '🧑‍🎨', '👩‍🔬'].map((a, i) => (
                    <div key={i} className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-lg">{a}</div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">{[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-sm">★</span>)}</div>
                  <p className="text-gray-300 text-sm"><strong className="text-white">4.9/5</strong> from 12,000+ reviews</p>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="glass rounded-3xl p-8 animate-float">
                <div className="grid grid-cols-2 gap-4">
                  {featuredCourses.slice(0, 4).map((c, i) => (
                    <div key={i} className="glass-dark rounded-xl p-4 text-center">
                      <div className="text-4xl mb-2">{c.thumbnail}</div>
                      <div className="text-white text-xs font-medium truncate">{c.category}</div>
                      <div className="text-indigo-400 text-xs">{c.students.toLocaleString()} students</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 glass-dark rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-2xl">🎓</div>
                    <div>
                      <div className="text-white text-sm font-medium">Your Learning Progress</div>
                      <div className="text-gray-400 text-xs">Keep it up!</div>
                    </div>
                    <div className="ml-auto text-green-400 font-bold">72%</div>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full">
                    <div className="h-2 progress-bar rounded-full" style={{ width: '72%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-black gradient-text-blue mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-4">Browse by <span className="gradient-text">Category</span></h2>
          <p className="text-gray-400 text-lg">Choose from hundreds of courses across all disciplines</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link key={i} to="/courses" className="glass rounded-2xl p-6 text-center card-hover group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{cat.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-1">{cat.name}</h3>
              <p className="text-gray-400 text-xs">{cat.count} courses</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black text-white mb-4">Featured <span className="gradient-text">Courses</span></h2>
              <p className="text-gray-400 text-lg">Handpicked by our expert team for you</p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 transition-all text-white font-medium">
              View All Courses
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map(course => <CourseCard key={course.id} course={course} />)}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-white mb-6">Why Choose <span className="gradient-text">LearnHub?</span></h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">We're committed to delivering world-class education that makes a real difference in your career and life.</p>
            <div className="space-y-6">
              {[
                { icon: '🎯', title: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience.' },
                { icon: '📱', title: 'Learn Anywhere', desc: 'Access courses on any device — desktop, tablet, or mobile.' },
                { icon: '🏆', title: 'Verified Certificates', desc: 'Earn certificates recognized by top employers worldwide.' },
                { icon: '💬', title: '24/7 Support', desc: 'Get help anytime via our community forum, chat, and WhatsApp.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-2xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-3xl p-8">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-white mb-2">Start Learning Today</h3>
              <p className="text-gray-400">Join 50,000+ students on LearnHub</p>
            </div>
            <div className="space-y-4">
              {['Access 500+ courses', 'Learn from top instructors', 'Earn certificates', 'Lifetime course access', '30-day money-back guarantee'].map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300 text-sm">{f}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-3">
              <Link to="/register" className="block w-full text-center py-4 rounded-xl btn-primary text-white font-semibold">Create Free Account</Link>
              <Link to="/courses" className="block w-full text-center py-4 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all">Browse Courses</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">Student <span className="gradient-text">Success Stories</span></h2>
            <p className="text-gray-400 text-lg">Real results from real students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover">
                <StarRating rating={t.rating} />
                <p className="text-gray-300 text-sm mt-4 mb-6 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-2xl">{t.avatar}</div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-indigo-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
          <p className="text-gray-400 text-lg">Everything you need to know</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
        </div>
        <div className="text-center mt-10">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <Link to="/contact" className="px-6 py-3 rounded-xl btn-primary text-white font-medium">Contact Support</Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-indigo-900/50 border-y border-indigo-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">Ready to Start Your<br/><span className="gradient-text">Learning Journey?</span></h2>
          <p className="text-gray-300 text-xl mb-10">Join 50,000+ students already transforming their careers with LearnHub.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="px-10 py-4 rounded-xl btn-primary text-white font-bold text-lg hover:scale-105 transition-transform">Get Started Free</Link>
            <Link to="/courses" className="px-10 py-4 rounded-xl glass text-white font-bold text-lg hover:bg-white/10 transition-all">Browse Courses</Link>
          </div>
        </div>
      </section>

      {/* WhatsApp float */}
      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50" title="Chat on WhatsApp">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      <Footer />
    </div>
  )
}
