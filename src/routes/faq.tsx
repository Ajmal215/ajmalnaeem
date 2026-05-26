import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/faq')({
  component: FAQPage,
})

const faqs = [
  { category: 'Getting Started', items: [
    { q: 'How do I create an account?', a: "Click 'Register Now' on the homepage, fill in your name, email, and password, then verify your email." },
    { q: 'Is LearnHub free to use?', a: 'Yes! We offer a free plan with access to 5+ free courses. You can upgrade to Pro for unlimited access.' },
    { q: 'What devices can I use?', a: 'LearnHub works on any device with a web browser — desktop, laptop, tablet, or smartphone.' },
  ]},
  { category: 'Courses & Learning', items: [
    { q: 'How do I enroll in a course?', a: 'Browse courses, click on one you like, and hit "Enroll Now". Free courses are available immediately; paid courses require checkout.' },
    { q: 'Can I learn at my own pace?', a: 'Absolutely! All courses are self-paced with lifetime access. There are no deadlines.' },
    { q: 'Do I get a certificate?', a: 'Yes! Complete a course to receive a verified digital certificate. You can share it on LinkedIn.' },
  ]},
  { category: 'Payments & Billing', items: [
    { q: 'What payment methods are accepted?', a: 'We accept Stripe (credit/debit cards), PayPal, JazzCash, and EasyPaisa.' },
    { q: 'Is there a refund policy?', a: '30-day money-back guarantee on all paid courses. No questions asked.' },
    { q: 'Can I cancel my subscription?', a: 'Yes, you can cancel anytime. Your access continues until the end of the billing period.' },
  ]},
  { category: 'Technical Support', items: [
    { q: 'The video is not playing. What should I do?', a: 'Try refreshing the page, clearing your browser cache, or switching browsers. Contact support if the issue persists.' },
    { q: 'Can I download course materials?', a: 'Pro subscribers can download lecture notes, PDFs, and resource files for offline use.' },
    { q: 'How do I reset my password?', a: "Click 'Forgot Password' on the login page, enter your email, and follow the reset link sent to you." },
  ]},
]

function FAQPage() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="gradient-hero py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-black text-white mb-6">Frequently Asked <span className="gradient-text">Questions</span></h1>
            <p className="text-gray-300 text-xl">Find answers to the most common questions about LearnHub.</p>
          </div>
        </div>

        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqs.map((section, si) => (
              <div key={si}>
                <h2 className="text-2xl font-black text-white mb-6">{section.category}</h2>
                <div className="space-y-4">
                  {section.items.map((item, ii) => {
                    const key = `${si}-${ii}`
                    const isOpen = open === key
                    return (
                      <div key={ii} className="glass rounded-xl overflow-hidden">
                        <button onClick={() => setOpen(isOpen ? null : key)} className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors">
                          <span className="font-medium text-white">{item.q}</span>
                          <svg className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {isOpen && <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{item.a}</div>}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
