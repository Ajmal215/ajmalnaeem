import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="gradient-hero py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-black text-white">Privacy Policy</h1>
            <p className="text-gray-400 mt-2">Last updated: April 2024</p>
          </div>
        </div>
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto glass rounded-3xl p-10">
            <div className="prose prose-invert max-w-none space-y-8">
              {[
                { title: '1. Information We Collect', content: 'We collect information you provide directly to us, such as when you create an account, enroll in a course, or contact us for support. This includes your name, email address, phone number, and payment information.' },
                { title: '2. How We Use Your Information', content: 'We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and communicate with you about courses and promotions.' },
                { title: '3. Information Sharing', content: 'We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.' },
                { title: '4. Data Security', content: 'We implement a variety of security measures to maintain the safety of your personal information. All supplied sensitive information is transmitted via Secure Socket Layer (SSL) technology.' },
                { title: '5. Cookies', content: 'We use cookies to understand and save your preferences for future visits, keep track of advertisements, and compile aggregate data about site traffic and site interaction so that we can offer better site experiences and tools in the future.' },
                { title: '6. Your Rights', content: 'You have the right to access, update, or delete your personal information at any time. You can also opt out of receiving marketing communications from us.' },
                { title: '7. Contact Us', content: 'If you have any questions about this Privacy Policy, please contact us at privacy@learnhub.com.' },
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
