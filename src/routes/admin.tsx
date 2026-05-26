import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { getServerUser } from '../lib/auth'
import { useIdentity } from '../lib/identity-context'
import { Navbar } from '../components/Navbar'
import { useState } from 'react'

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    const user = await getServerUser()
    if (!user) throw redirect({ to: '/login' })
    if (!user.roles?.includes('admin')) throw redirect({ to: '/dashboard' })
    return { user }
  },
  component: AdminPanel,
})

const mockStats = [
  { label: 'Total Students', value: '50,214', change: '+12%', icon: '👨‍🎓', color: 'from-blue-500/20 to-blue-600/20' },
  { label: 'Total Courses', value: '487', change: '+8', icon: '📚', color: 'from-purple-500/20 to-purple-600/20' },
  { label: 'Revenue (Month)', value: '$48,290', change: '+23%', icon: '💰', color: 'from-green-500/20 to-green-600/20' },
  { label: 'Active Instructors', value: '213', change: '+5', icon: '👨‍🏫', color: 'from-orange-500/20 to-orange-600/20' },
]

const mockStudents = [
  { name: 'Ahmed Khan', email: 'ahmed@example.com', courses: 3, joined: '2024-01-15', status: 'active' },
  { name: 'Fatima Malik', email: 'fatima@example.com', courses: 5, joined: '2024-02-20', status: 'active' },
  { name: 'Carlos Martinez', email: 'carlos@example.com', courses: 2, joined: '2024-03-10', status: 'inactive' },
  { name: 'Sarah Lee', email: 'sarah@example.com', courses: 7, joined: '2024-01-05', status: 'active' },
  { name: 'John Smith', email: 'john@example.com', courses: 1, joined: '2024-04-01', status: 'active' },
]

const mockCourses = [
  { title: 'Web Development Bootcamp', instructor: 'Sarah Johnson', students: 12500, revenue: '$1.24M', status: 'published' },
  { title: 'Python for Data Science', instructor: 'Dr. Michael Chen', students: 9800, revenue: '$872K', status: 'published' },
  { title: 'UI/UX Masterclass', instructor: 'Emma Wilson', students: 6200, revenue: '$0 (Free)', status: 'published' },
  { title: 'Advanced React Patterns', instructor: 'David Kim', students: 2100, revenue: '$185K', status: 'draft' },
]

const mockPayments = [
  { student: 'Ahmed Khan', course: 'Web Development Bootcamp', amount: '$99', date: '2024-04-20', status: 'completed' },
  { student: 'Sarah Lee', course: 'Python for Data Science', amount: '$89', date: '2024-04-19', status: 'completed' },
  { student: 'John Smith', course: 'React Native', amount: '$79', date: '2024-04-18', status: 'pending' },
  { student: 'Maria Gonzalez', course: 'AWS Cloud', amount: '$119', date: '2024-04-17', status: 'refunded' },
]

type Tab = 'overview' | 'students' | 'courses' | 'payments' | 'announcements'

function AdminPanel() {
  const { user } = useIdentity()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [announcementContent, setAnnouncementContent] = useState('')

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'students', label: 'Students', icon: '👨‍🎓' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'announcements', label: 'Announcements', icon: '📢' },
  ]

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-black text-white mb-1">Admin Panel</h1>
              <p className="text-gray-400">Manage your LMS platform</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-xl font-bold text-white">
                {user?.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div>
                <div className="text-white text-sm font-medium">{user?.name || 'Admin'}</div>
                <div className="text-yellow-400 text-xs">Administrator</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'btn-primary text-white' : 'glass text-gray-300 hover:text-white hover:bg-white/10'}`}
              >
                <span>{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>

          {/* Overview */}
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {mockStats.map((s, i) => (
                  <div key={i} className={`glass rounded-2xl p-5 bg-gradient-to-br ${s.color}`}>
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                    <div className="text-gray-400 text-xs mb-1">{s.label}</div>
                    <div className="text-green-400 text-xs font-medium">{s.change} this month</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4">Recent Enrollments</h3>
                  <div className="space-y-3">
                    {mockStudents.slice(0, 4).map((s, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                        <div>
                          <div className="text-white text-sm font-medium">{s.name}</div>
                          <div className="text-gray-400 text-xs">{s.email}</div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${s.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                          {s.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4">Top Courses</h3>
                  <div className="space-y-3">
                    {mockCourses.slice(0, 4).map((c, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                        <div>
                          <div className="text-white text-sm font-medium line-clamp-1">{c.title}</div>
                          <div className="text-gray-400 text-xs">{c.students.toLocaleString()} students</div>
                        </div>
                        <span className="text-indigo-400 text-xs font-medium">{c.revenue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Students */}
          {activeTab === 'students' && (
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-white font-bold">All Students ({mockStudents.length})</h3>
                <button className="px-4 py-2 rounded-xl btn-primary text-white text-sm font-medium">
                  + Invite Student
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {['Name', 'Email', 'Courses', 'Joined', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-gray-400 text-xs font-medium uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {mockStudents.map((s, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white text-sm font-medium">{s.name}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{s.email}</td>
                        <td className="px-6 py-4 text-gray-300 text-sm">{s.courses}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{s.joined}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${s.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                            {s.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-indigo-400 hover:text-indigo-300 text-xs mr-3 transition-colors">Edit</button>
                          <button className="text-red-400 hover:text-red-300 text-xs transition-colors">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Courses */}
          {activeTab === 'courses' && (
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-white font-bold">All Courses</h3>
                <button className="px-4 py-2 rounded-xl btn-primary text-white text-sm font-medium">
                  + Add Course
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {['Title', 'Instructor', 'Students', 'Revenue', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-gray-400 text-xs font-medium uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {mockCourses.map((c, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white text-sm font-medium">{c.title}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{c.instructor}</td>
                        <td className="px-6 py-4 text-gray-300 text-sm">{c.students.toLocaleString()}</td>
                        <td className="px-6 py-4 text-green-400 text-sm font-medium">{c.revenue}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${c.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-indigo-400 hover:text-indigo-300 text-xs mr-3 transition-colors">Edit</button>
                          <button className="text-red-400 hover:text-red-300 text-xs transition-colors">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Payments */}
          {activeTab === 'payments' && (
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-white font-bold">Payment History</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {['Student', 'Course', 'Amount', 'Date', 'Status'].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-gray-400 text-xs font-medium uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {mockPayments.map((p, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white text-sm font-medium">{p.student}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{p.course}</td>
                        <td className="px-6 py-4 text-white text-sm font-medium">{p.amount}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{p.date}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            p.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            p.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>{p.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Announcements */}
          {activeTab === 'announcements' && (
            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold mb-6">Send Announcement</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={announcementTitle}
                    onChange={e => setAnnouncementTitle(e.target.value)}
                    placeholder="Announcement title..."
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea
                    value={announcementContent}
                    onChange={e => setAnnouncementContent(e.target.value)}
                    placeholder="Write your announcement..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all resize-none"
                  />
                </div>
                <button
                  onClick={() => { alert('Announcement sent!'); setAnnouncementTitle(''); setAnnouncementContent('') }}
                  className="px-6 py-3 rounded-xl btn-primary text-white font-medium"
                >
                  📢 Send to All Students
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
