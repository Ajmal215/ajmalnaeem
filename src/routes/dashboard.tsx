import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { getServerUser } from '../lib/auth'
import { useIdentity } from '../lib/identity-context'
import { Navbar } from '../components/Navbar'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: async () => {
    const user = await getServerUser()
    if (!user) throw redirect({ to: '/login' })
    return { user }
  },
  component: DashboardPage,
})

const enrolledCourses = [
  { id: 1, title: 'Complete Web Development Bootcamp', progress: 65, thumbnail: '💻', lastLesson: 'React Hooks Deep Dive', nextLesson: 'State Management with Redux' },
  { id: 2, title: 'Python for Data Science', progress: 30, thumbnail: '🐍', lastLesson: 'NumPy Arrays', nextLesson: 'Pandas DataFrames' },
  { id: 3, title: 'UI/UX Design Masterclass', progress: 88, thumbnail: '🎨', lastLesson: 'Figma Prototyping', nextLesson: 'Final Project' },
]

const recentActivity = [
  { type: 'completed', text: 'Completed lesson "React Hooks Deep Dive"', time: '2 hours ago', icon: '✅' },
  { type: 'enrolled', text: 'Enrolled in "Python for Data Science"', time: '1 day ago', icon: '🎓' },
  { type: 'achievement', text: 'Earned "Fast Learner" badge', time: '2 days ago', icon: '🏅' },
  { type: 'completed', text: 'Completed "Figma Basics" module', time: '3 days ago', icon: '✅' },
]

const upcomingAssignments = [
  { title: 'Build a React Todo App', course: 'Web Development', due: 'Tomorrow', difficulty: 'Medium' },
  { title: 'Analyze Movie Dataset', course: 'Python for Data Science', due: 'In 3 days', difficulty: 'Easy' },
  { title: 'Design a Mobile App UI', course: 'UI/UX Design', due: 'In 5 days', difficulty: 'Hard' },
]

function SidebarLink({ to, icon, label, active = false }: { to: string; icon: string; label: string; active?: boolean }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${active ? 'bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-500' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
    >
      <span className="text-lg">{icon}</span>
      {label}
    </Link>
  )
}

function DashboardPage() {
  const { user } = useIdentity()

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-white/10 p-4 bg-gray-900/50 overflow-y-auto">
          <div className="p-4 glass rounded-2xl mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white">
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{user?.name || 'Student'}</div>
                <div className="text-gray-400 text-xs truncate">{user?.email}</div>
              </div>
            </div>
          </div>
          <nav className="space-y-1 flex-1">
            <SidebarLink to="/dashboard" icon="🏠" label="Overview" active />
            <SidebarLink to="/dashboard/courses" icon="📚" label="My Courses" />
            <SidebarLink to="/dashboard/progress" icon="📊" label="Progress" />
            <SidebarLink to="/courses" icon="🔍" label="Browse Courses" />
            <SidebarLink to="/dashboard/assignments" icon="📝" label="Assignments" />
            <SidebarLink to="/dashboard/certificates" icon="🏆" label="Certificates" />
            <SidebarLink to="/dashboard/profile" icon="👤" label="Profile" />
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            {/* Welcome */}
            <div className="mb-8">
              <h1 className="text-3xl font-black text-white mb-1">
                Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
              </h1>
              <p className="text-gray-400">Ready to continue your learning journey?</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Courses Enrolled', value: '3', icon: '📚', color: 'from-blue-500/20 to-blue-600/20' },
                { label: 'Hours Learned', value: '48h', icon: '⏱️', color: 'from-green-500/20 to-green-600/20' },
                { label: 'Avg Progress', value: '61%', icon: '📈', color: 'from-purple-500/20 to-purple-600/20' },
                { label: 'Certificates', value: '1', icon: '🏆', color: 'from-yellow-500/20 to-yellow-600/20' },
              ].map((s, i) => (
                <div key={i} className={`glass rounded-2xl p-5 bg-gradient-to-br ${s.color}`}>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                  <div className="text-gray-400 text-xs">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Enrolled Courses */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Continue Learning</h2>
                <Link to="/dashboard/courses" className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">View all →</Link>
              </div>
              <div className="space-y-4">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="glass rounded-2xl p-5 card-hover">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-3xl flex-shrink-0">
                        {course.thumbnail}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold mb-1 truncate">{course.title}</h3>
                        <p className="text-gray-400 text-xs mb-3">Next: {course.nextLesson}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-white/10 rounded-full">
                            <div className="h-2 progress-bar rounded-full" style={{ width: `${course.progress}%` }} />
                          </div>
                          <span className="text-indigo-400 text-xs font-medium flex-shrink-0">{course.progress}%</span>
                        </div>
                      </div>
                      <Link
                        to="/courses"
                        className="px-4 py-2 rounded-lg btn-primary text-white text-xs font-medium flex-shrink-0"
                      >
                        Continue
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  {recentActivity.map((a, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full glass flex items-center justify-center text-lg flex-shrink-0">{a.icon}</div>
                      <div>
                        <p className="text-gray-300 text-sm">{a.text}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Assignments */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Upcoming Assignments</h2>
                <div className="space-y-4">
                  {upcomingAssignments.map((a, i) => (
                    <div key={i} className="p-4 glass-dark rounded-xl">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-white text-sm font-medium">{a.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          a.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                          a.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{a.difficulty}</span>
                      </div>
                      <p className="text-gray-400 text-xs mb-1">{a.course}</p>
                      <p className="text-indigo-400 text-xs">Due: {a.due}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
