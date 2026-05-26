import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/pricing')({
  component: PricingPage,
})

const plans = [
  {
    name: 'Free', price: 0, period: 'forever', color: 'from-gray-500/20 to-gray-600/20', badge: '',
    features: ['Access to free courses', 'Community forum', 'Mobile app access', 'Basic certificates', '5 free courses'],
    cta: 'Get Started Free', ctaLink: '/register', popular: false,
  },
  {
    name: 'Pro', price: 29, period: 'month', color: 'from-indigo-500/20 to-purple-600/20', badge: 'Most Popular',
    features: ['All free features', 'Unlimited course access', 'Priority support', 'Verified certificates', 'Download resources', 'No ads', 'Offline viewing'],
    cta: 'Start Pro Plan', ctaLink: '/register', popular: true,
  },
  {
    name: 'Team', price: 79, period: 'month', color: 'from-yellow-500/20 to-orange-600/20', badge: 'Best Value',
    features: ['All Pro features', 'Up to 5 team members', 'Team analytics dashboard', 'Custom learning paths', 'Dedicated account manager', 'API access', 'White-label certificates'],
    cta: 'Start Team Plan', ctaLink: '/register', popular: false,
  },
]

function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="gradient-hero py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-black text-white mb-6">Simple, Transparent <span className="gradient-text">Pricing</span></h1>
            <p className="text-gray-300 text-xl">Choose the plan that fits your learning goals. Start free, upgrade anytime.</p>
          </div>
        </div>

        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, i) => (
                <div key={i} className={`glass rounded-3xl p-8 relative bg-gradient-to-br ${plan.color} ${plan.popular ? 'ring-2 ring-indigo-500' : ''}`}>
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1.5 rounded-full btn-primary text-white text-xs font-bold">{plan.badge}</span>
                    </div>
                  )}
                  <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-black text-white">${plan.price}</span>
                    <span className="text-gray-400 ml-2">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-300 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={plan.ctaLink as any}
                    className={`block w-full text-center py-3.5 rounded-xl font-semibold transition-all ${plan.popular ? 'btn-primary text-white' : 'glass text-white hover:bg-white/10'}`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="mt-16 text-center">
              <h3 className="text-white font-bold text-xl mb-6">Accepted Payment Methods</h3>
              <div className="flex flex-wrap justify-center gap-6">
                {[
                  { name: 'Stripe', icon: '💳' },
                  { name: 'PayPal', icon: '🅿️' },
                  { name: 'JazzCash', icon: '📱' },
                  { name: 'EasyPaisa', icon: '💚' },
                ].map((m, i) => (
                  <div key={i} className="glass rounded-xl px-6 py-3 flex items-center gap-3">
                    <span className="text-2xl">{m.icon}</span>
                    <span className="text-white font-medium">{m.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-6">All payments are secured with 256-bit SSL encryption. 30-day money-back guarantee on all paid plans.</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
