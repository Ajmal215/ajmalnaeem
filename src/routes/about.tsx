import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const team = [
  { name: 'Dr. Sarah Chen', role: 'CEO & Founder', bio: 'Former Google engineer with 15 years in edtech. Passionate about democratizing education.', avatar: '👩‍💼' },
  { name: 'Marcus Johnson', role: 'CTO', bio: 'Full-stack architect who built platforms serving millions of learners globally.', avatar: '👨‍💻' },
  { name: 'Priya Sharma', role: 'Head of Content', bio: 'Curriculum designer with expertise in cognitive learning science and instructional design.', avatar: '👩‍🏫' },
  { name: 'Ahmed Hassan', role: 'Head of Partnerships', bio: 'Built partnerships with 200+ companies to provide career pathways for graduates.', avatar: '🤝' },
]

function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="gradient-hero py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-black text-white mb-6">About <span className="gradient-text">LearnHub</span></h1>
            <p className="text-gray-300 text-xl leading-relaxed">
              We're on a mission to make world-class education accessible to everyone, everywhere.
              Founded in 2020, LearnHub has helped over 50,000 learners transform their careers.
            </p>
          </div>
        </div>

        {/* Mission */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-black text-white mb-6">Our <span className="gradient-text">Mission</span></h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  Education is the most powerful tool for changing the world. We believe everyone deserves access to high-quality learning,
                  regardless of their location, background, or financial situation.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed">
                  That's why we partner with the world's best instructors to deliver practical,
                  career-focused courses that teach real skills employers actually want.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '50K+', label: 'Students' },
                  { value: '500+', label: 'Courses' },
                  { value: '200+', label: 'Instructors' },
                  { value: '95%', label: 'Success Rate' },
                ].map((s, i) => (
                  <div key={i} className="glass rounded-2xl p-6 text-center">
                    <div className="text-4xl font-black gradient-text-blue mb-2">{s.value}</div>
                    <div className="text-gray-400 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-gray-900/30 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-4">Meet the <span className="gradient-text">Team</span></h2>
              <p className="text-gray-400 text-lg">The passionate people behind LearnHub</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((m, i) => (
                <div key={i} className="glass rounded-2xl p-6 text-center card-hover">
                  <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-3xl mx-auto mb-4">{m.avatar}</div>
                  <h3 className="text-white font-bold mb-1">{m.name}</h3>
                  <p className="text-indigo-400 text-sm mb-3">{m.role}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{m.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-4">Our <span className="gradient-text">Values</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '🎯', title: 'Quality First', desc: 'We rigorously vet every instructor and course to ensure the highest learning standards.' },
                { icon: '🌍', title: 'Accessibility', desc: 'We offer free courses and flexible pricing so everyone can learn regardless of budget.' },
                { icon: '🤝', title: 'Community', desc: 'Learning is better together. We foster a supportive global community of learners.' },
              ].map((v, i) => (
                <div key={i} className="glass rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">{v.icon}</div>
                  <h3 className="text-white font-bold text-xl mb-3">{v.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
