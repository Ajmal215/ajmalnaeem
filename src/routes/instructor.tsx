import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { getServerUser } from '../lib/auth'
import { useIdentity } from '../lib/identity-context'
import { Navbar } from '../components/Navbar'
import { useState } from 'react'

export const Route = createFileRoute('/instructor')({
  beforeLoad: async () => {
    const user = await getServerUser()
    if (!user) throw redirect({ to: '/login' })
    if (!user.roles?.includes('instructor') && !user.roles?.includes('admin')) {
      throw redirect({ to: '/dashboard' })
    }
    return { user }
  },
  component: InstructorPanel,
})

const myCoursesData = [
  { id: 1, title: 'Complete Web Development Bootcamp', students: 12500, rating: 4.9, revenue: '$1.24M', status: 'published', thumbnail: '💻' },
  { id: 2, title: 'Advanced JavaScript Patterns', students: 4200, rating: 4.7, revenue: '$378K', status: 'published', thumbnail: '⚡' },
  { id: 3, title: 'TypeScript Mastery', students: 0, rating: 0, revenue: '$0', status: 'draft', thumbnail: '🔷' },
]

const myStudents = [
  { name: 'Ahmed Khan', email: 'ahmed@ex.com', course: 'Web Dev Bootcamp', progress: 65, lastActive: '2 hours ago' },
  { name: 'Fatima Malik', email: 'fatima@ex.com', course: 'Web Dev Bootcamp', progress: 88, lastActive: '1 day ago' },
  { name: 'Carlos Martinez', email: 'carlos@ex.com', course: 'Advanced JS', progress: 42, lastActive: '3 days ago' },
  { name: 'Sarah Lee', email: 'sarah@ex.com', course: 'Advanced JS', progress: 95, lastActive: '5 hours ago' },
]

const questions = [
  { student: 'Ahmed Khan', question: 'How does useCallback differ from useMemo?', course: 'Web Dev Bootcamp', time: '2 hours ago', answered: false },
  { student: 'Carlos Martinez', question: 'Can I use async/await inside useEffect?', course: 'Advanced JS', time: '1 day ago', answered: true },
  { student: 'Maria Gonzalez', question: 'What is the difference between == and ===?', course: 'Web Dev Bootcamp', time: '3 days ago', answered: false },
]

type Tab = 'overview' | 'courses' | 'students' | 'questions' | 'upload'

function InstructorPanel() {
  const { user } = useIdentity()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [answerText, setAnswerText] = useState('')

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'courses', label: 'My Courses', icon: '📚' },
    { id: 'students', label: 'Students', icon: '👨‍🎓' },
    { id: 'questions', label: 'Q&A', icon: '💬' },
    { id: 'upload', label: 'Upload Lecture', icon: '📤' },
  ]

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-black text-white mb-1">Instructor Panel</h1>
              <p className="text-gray-400">Manage your courses and students</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center font-bold text-white">
                {user?.name?.[0]?.toUpperCase() || 'I'}
              </div>
              <div>
                <div className="text-white text-sm font-medium">{user?.name || 'Instructor'}</div>
                <div className="text-green-400 text-xs">Instructor</div>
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
                {[
                  { label: 'Total Students', value: '16.7K', icon: '👨‍🎓', color: 'from-blue-500/20 to-blue-600/20' },
                  { label: 'Total Revenue', value: '$1.62M', icon: '💰', color: 'from-green-500/20 to-green-600/20' },
                  { label: 'My Courses', value: '3', icon: '📚', color: 'from-purple-500/20 to-purple-600/20' },
                  { label: 'Avg Rating', value: '4.8', icon: '⭐', color: 'from-yellow-500/20 to-yellow-600/20' },
                ].map((s, i) => (
                  <div key={i} className={`glass rounded-2xl p-5 bg-gradient-to-br ${s.color}`}>
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                    <div className="text-gray-400 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-white font-bold mb-4">Recent Student Progress</h3>
                <div className="space-y-4">
                  {myStudents.map((s, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center font-semibold text-white">
                        {s.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white text-sm font-medium">{s.name}</span>
                          <span className="text-gray-400 text-xs">{s.lastActive}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full">
                            <div className="h-1.5 progress-bar rounded-full" style={{ width: `${s.progress}%` }} />
                          </div>
                          <span className="text-indigo-400 text-xs">{s.progress}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Courses */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <button className="px-4 py-2 rounded-xl btn-primary text-white text-sm font-medium mb-4">+ Create New Course</button>
              {myCoursesData.map(course => (
                <div key={course.id} className="glass rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-3xl flex-shrink-0">
                    {course.thumbnail}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold mb-1">{course.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>👨‍🎓 {course.students.toLocaleString()} students</span>
                      {course.rating > 0 && <span>⭐ {course.rating}</span>}
                      <span className="text-green-400">{course.revenue}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${course.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {course.status}
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg glass text-white text-xs hover:bg-white/10 transition-all">Edit</button>
                    <button className="px-3 py-1.5 rounded-lg glass text-white text-xs hover:bg-white/10 transition-all">Analytics</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Students */}
          {activeTab === 'students' && (
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-white font-bold">My Students ({myStudents.length})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {['Student', 'Course', 'Progress', 'Last Active'].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-gray-400 text-xs font-medium uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {myStudents.map((s, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="text-white text-sm font-medium">{s.name}</div>
                          <div className="text-gray-400 text-xs">{s.email}</div>
                        </td>
                        <td className="px-6 py-4 text-gray-300 text-sm">{s.course}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 bg-white/10 rounded-full">
                              <div className="h-1.5 progress-bar rounded-full" style={{ width: `${s.progress}%` }} />
                            </div>
                            <span className="text-indigo-400 text-xs">{s.progress}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-xs">{s.lastActive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Q&A */}
          {activeTab === 'questions' && (
            <div className="space-y-4">
              {questions.map((q, i) => (
                <div key={i} className="glass rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center text-sm font-bold text-white">{q.student[0]}</div>
                      <div>
                        <div className="text-white text-sm font-medium">{q.student}</div>
                        <div className="text-gray-500 text-xs">{q.time} · {q.course}</div>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${q.answered ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {q.answered ? 'Answered' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 font-medium">"{q.question}"</p>
                  {!q.answered && (
                    <div className="space-y-3">
                      <textarea
                        value={answerText}
                        onChange={e => setAnswerText(e.target.value)}
                        placeholder="Write your answer..."
                        rows={2}
                        className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all resize-none text-sm"
                      />
                      <button
                        onClick={() => setAnswerText('')}
                        className="px-4 py-2 rounded-xl btn-primary text-white text-sm font-medium"
                      >
                        Post Answer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Upload */}
          {activeTab === 'upload' && (
            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold mb-6">Upload New Lecture</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Course</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-indigo-500 transition-all bg-transparent">
                    {myCoursesData.filter(c => c.status === 'published').map(c => (
                      <option key={c.id} value={c.id} className="bg-gray-900">{c.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Lecture Title</label>
                  <input type="text" placeholder="e.g. Introduction to React Hooks" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Video URL</label>
                  <input type="url" placeholder="YouTube or Vimeo URL" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                  <textarea rows={3} placeholder="What will students learn in this lecture?" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all resize-none" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Duration (minutes)</label>
                    <input type="number" placeholder="45" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-300 text-sm">Free Preview</span>
                    </label>
                  </div>
                </div>
                <button className="px-6 py-3 rounded-xl btn-primary text-white font-medium">
                  📤 Upload Lecture
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
