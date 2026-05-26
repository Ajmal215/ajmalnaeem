import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
})

function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="gradient-hero py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-black text-white">Terms & Conditions</h1>
            <p className="text-gray-400 mt-2">Last updated: April 2024</p>
          </div>
        </div>
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto glass rounded-3xl p-10">
            <div className="space-y-8">
              {[
                { title: '1. Acceptance of Terms', content: 'By accessing and using LearnHub, you accept and agree to be bound by the terms and provision of this agreement. Additionally, when using this website particular services, you shall be subject to any posted guidelines or rules applicable to such services.' },
                { title: '2. Use License', content: 'Permission is granted to temporarily download one copy of the materials (information or software) on LearnHub for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.' },
                { title: '3. Course Enrollment', content: 'When you enroll in a course, you receive a limited, non-exclusive, non-transferable license to access and view the course content for your personal, non-commercial purposes. You may not share your account with others.' },
                { title: '4. Payment Terms', content: 'All course purchases are final. We offer a 30-day money-back guarantee if you are unsatisfied with a course. Refund requests must be submitted within 30 days of purchase and the course must be less than 30% complete.' },
                { title: '5. Intellectual Property', content: 'The course content and all materials are owned by LearnHub or our instructors and are protected by copyright laws. You may not reproduce, distribute, or create derivative works from our content.' },
                { title: '6. Disclaimer', content: 'The materials on LearnHub are provided on an "as is" basis. LearnHub makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.' },
                { title: '7. Limitations', content: 'In no event shall LearnHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on LearnHub.' },
                { title: '8. Governing Law', content: 'These terms and conditions are governed by and construed in accordance with the laws of California, USA and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.' },
              ].map((s, i) => (
                <div key={i}>
                  <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{s.content}</p>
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
