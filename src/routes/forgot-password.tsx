import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { requestPasswordRecovery, AuthError, MissingIdentityError } from '@netlify/identity'
import { Navbar } from '../components/Navbar'

export const Route = createFileRoute('/forgot-password')({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await requestPasswordRecovery(email)
      setSent(true)
    } catch (err) {
      if (err instanceof MissingIdentityError) {
        setError('Auth service unavailable. Deploy to Netlify to use authentication.')
      } else if (err instanceof AuthError) {
        setError(err.message)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen gradient-hero flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-md">
          <div className="glass rounded-3xl p-8 text-center">
            {sent ? (
              <>
                <div className="text-6xl mb-6">📬</div>
                <h2 className="text-3xl font-black text-white mb-4">Check Your Email</h2>
                <p className="text-gray-400 mb-8">
                  Password reset instructions have been sent to <strong className="text-white">{email}</strong>.
                </p>
                <Link to="/login" className="block py-3 px-6 rounded-xl btn-primary text-white font-semibold">
                  Back to Sign In
                </Link>
              </>
            ) : (
              <>
                <div className="text-5xl mb-4">🔑</div>
                <h1 className="text-3xl font-black text-white mb-2">Forgot Password?</h1>
                <p className="text-gray-400 mb-8">No worries! Enter your email and we'll send you reset instructions.</p>

                {error && (
                  <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:bg-white/15 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl btn-primary text-white font-semibold text-lg disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </form>
                <div className="mt-6">
                  <Link to="/login" className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
                    ← Back to Sign In
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
