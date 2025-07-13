import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { GlowingEffect } from '@solosuite/ui'

const SignupPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setLoading(true)

    try {
      await signup(name, email, password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Multiple floating orbs with different colors */}
        <div className="absolute top-1/6 left-1/5 w-80 h-80 bg-gradient-to-r from-emerald-400/12 to-blue-400/12 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/5 right-1/6 w-96 h-96 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute top-2/3 left-1/2 w-72 h-72 bg-gradient-to-r from-yellow-400/8 to-orange-400/8 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-400/6 to-blue-400/6 rounded-full blur-3xl animate-pulse delay-1500" />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px] animate-pulse" />
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.3)_100%)]" />
      </div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Logo section with enhanced styling */}
        <div className="text-center mb-12">
          <GlowingEffect disabled={false} proximity={100} spread={40} className="inline-block">
            <div className="relative">
              <div className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-white via-emerald-200 to-purple-200 bg-clip-text text-transparent">
                SoloSuite
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400/20 via-blue-400/20 to-purple-400/20 rounded-lg blur opacity-30" />
            </div>
          </GlowingEffect>
          <p className="text-white/60 text-sm mt-2">Join thousands of successful freelancers</p>
        </div>

        <GlowingEffect disabled={false} proximity={150} spread={60} className="inline-block w-full">
          <div className="relative group">
            {/* Card glow effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400/30 via-blue-400/30 to-purple-400/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-1000" />
            
            {/* Main card */}
            <div className="relative bg-gray-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
              {/* Header with animated gradient */}
              <div className="text-center mb-8">
                <div className="relative">
                  <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-transparent">
                    Create your account
                  </h2>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent mx-auto mb-3 opacity-60" />
                </div>
                <p className="text-white/70">Join SoloSuite and streamline your freelance business</p>
              </div>

              {error && (
                <GlowingEffect disabled={false} proximity={80} spread={20}>
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6 backdrop-blur-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                      <span>{error}</span>
                    </div>
                  </div>
                </GlowingEffect>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2 transition-colors group-focus-within:text-emerald-300">
                      Full name
                    </label>
                    <div className="relative">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition-all duration-300 hover:border-white/30"
                        placeholder="Enter your full name"
                      />
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400/0 via-emerald-400/5 to-blue-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                  </div>

                  <div className="group">
                    <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2 transition-colors group-focus-within:text-emerald-300">
                      Email address
                    </label>
                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition-all duration-300 hover:border-white/30"
                        placeholder="Enter your email"
                      />
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400/0 via-emerald-400/5 to-blue-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="group">
                      <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2 transition-colors group-focus-within:text-emerald-300">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition-all duration-300 hover:border-white/30"
                          placeholder="Password"
                        />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400/0 via-emerald-400/5 to-blue-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </div>
                    </div>

                    <div className="group">
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/90 mb-2 transition-colors group-focus-within:text-emerald-300">
                        Confirm password
                      </label>
                      <div className="relative">
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          autoComplete="new-password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50 transition-all duration-300 hover:border-white/30"
                          placeholder="Confirm"
                        />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400/0 via-emerald-400/5 to-blue-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                <GlowingEffect disabled={loading} proximity={120} spread={50}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="relative w-full py-3 px-4 bg-gradient-to-r from-white via-gray-100 to-white text-black font-medium rounded-lg hover:from-gray-100 hover:via-white hover:to-gray-100 focus:outline-none focus:ring-2 focus:ring-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-white/10 group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">
                      {loading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          <span>Creating account...</span>
                        </div>
                      ) : (
                        'Create account'
                      )}
                    </span>
                  </button>
                </GlowingEffect>

                <div className="text-center">
                  <p className="text-sm text-white/70">
                    Already have an account?{' '}
                    <Link 
                      to="/login" 
                      className="font-medium text-white hover:text-emerald-300 underline underline-offset-4 decoration-emerald-400/50 hover:decoration-emerald-300 transition-all duration-300"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </GlowingEffect>
      </div>
    </div>
  )
}

export default SignupPage
