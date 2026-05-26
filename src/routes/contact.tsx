import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const updateForm = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="gradient-hero py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-black text-white mb-6">Get in <span className="gradient-text">Touch</span></h1>
            <p className="text-gray-300 text-xl">We're here to help. Reach out anytime and we'll get back to you within 24 hours.</p>
          </div>
        </div>

        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="glass rounded-3xl p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
                  <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="mt-6 px-6 py-3 rounded-xl btn-primary text-white font-medium">Send Another</button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-black text-white mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                        <input type="text" value={form.name} onChange={e => updateForm('name', e.target.value)} required placeholder="Your name" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} required placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                      <input type="text" value={form.subject} onChange={e => updateForm('subject', e.target.value)} required placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                      <textarea value={form.message} onChange={e => updateForm('message', e.target.value)} required placeholder="Tell us more..." rows={6} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all resize-none" />
                    </div>
                    <button type="submit" className="w-full py-4 rounded-xl btn-primary text-white font-semibold text-lg">Send Message</button>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-white mb-6">Contact Information</h2>
              {[
                { icon: '📧', title: 'Email Support', detail: 'support@learnhub.com', sub: 'Response within 24 hours' },
                { icon: '📱', title: 'WhatsApp', detail: '+1 (555) 123-4567', sub: 'Available Mon-Fri, 9AM-6PM EST' },
                { icon: '📍', title: 'Office', detail: '123 Learning Ave, San Francisco, CA 94102', sub: 'USA' },
              ].map((info, i) => (
                <div key={i} className="glass rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-2xl flex-shrink-0">{info.icon}</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{info.title}</h3>
                    <p className="text-indigo-400 text-sm mb-0.5">{info.detail}</p>
                    <p className="text-gray-500 text-xs">{info.sub}</p>
                  </div>
                </div>
              ))}

              <div className="glass rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { name: 'Twitter', icon: '🐦' },
                    { name: 'Facebook', icon: '📘' },
                    { name: 'Instagram', icon: '📸' },
                    { name: 'YouTube', icon: '▶️' },
                    { name: 'LinkedIn', icon: '💼' },
                  ].map((s, i) => (
                    <button key={i} className="w-10 h-10 rounded-xl glass flex items-center justify-center text-xl hover:bg-white/10 transition-all" title={s.name}>
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
