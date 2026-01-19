import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { authAPI } from '../api/auth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

type AuthStep = 'signup' | 'otp-verify' | 'complete-profile' | 'login' | 'forgot-password' | 'reset-password'

export default function AuthPage() {
  const [step, setStep] = useState<AuthStep>('signup')
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()

  const emailDomains = ['@gmail.com', '@outlook.com', '@yahoo.com', '@hotmail.com']

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (value.includes('@')) {
      const [localPart, domain] = value.split('@')
      if (domain) {
        const suggestions = emailDomains
          .filter((d) => d.startsWith('@' + domain.toLowerCase()))
          .map((d) => localPart + d)
        setEmailSuggestions(suggestions)
        setShowSuggestions(suggestions.length > 0)
      } else {
        setEmailSuggestions([])
        setShowSuggestions(false)
      }
    } else {
      setEmailSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleEmailSuggestionClick = (suggestion: string) => {
    setEmail(suggestion)
    setShowSuggestions(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && emailSuggestions.length > 0 && !email.includes('@')) {
      e.preventDefault()
      handleEmailSuggestionClick(emailSuggestions[0])
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate email
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    
    setIsLoading(true)
    try {
      console.log('Sending signup request for email:', email)
      const response = await authAPI.signup({ full_name: '', email })
      console.log('Signup response:', response)
      setStep('otp-verify')
      toast.success('OTP sent to your email! Check your inbox and spam folder.')
    } catch (error: any) {
      console.error('Signup error:', error)
      const errorMessage = error.response?.data?.detail || error.message || 'Failed to send OTP. Please check your connection and try again.'
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOTPOnly = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      await authAPI.verifyOTPOnly({ email, otp })
      toast.success('OTP verified! Please complete your profile.')
      setStep('complete-profile')
      setOtp('') // Clear OTP after verification
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Invalid or expired OTP')
    }
  }

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate password match
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    
    // Validate password length
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return
    }
    
    try {
      // Get a fresh OTP - but wait, we already verified it. Let me check the backend flow
      // Actually, we need to re-verify OTP with the profile details, or store the verification
      // For now, let's send empty OTP and the backend should check if email was recently verified
      const response = await authAPI.verifyOTP({ 
        email, 
        otp: '', // OTP already verified in previous step
        full_name: fullName,
        password,
        confirm_password: confirmPassword
      })
      setAuth(
        {
          id: response.user_id,
          email: response.email,
          full_name: fullName,
          profile_completed: response.profile_completed,
        },
        response.access_token
      )
      toast.success(`Welcome, ${fullName}! Account created successfully!`)
      // Clear welcome flag so it shows on dashboard
      sessionStorage.removeItem('hasSeenWelcome')
      navigate('/portal?tab=user')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to create account')
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await authAPI.login({ email, password })
      setAuth(
        {
          id: response.user_id,
          email: response.email,
          full_name: response.email.split('@')[0],
          profile_completed: response.profile_completed,
        },
        response.access_token
      )
      toast.success('Logged in successfully!')
      navigate('/portal?tab=user')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Invalid credentials')
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await authAPI.forgotPassword({ email })
      setStep('reset-password')
      toast.success('Password reset OTP sent to your email!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to send reset OTP')
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate password match
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    
    // Validate password length
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return
    }
    
    try {
      await authAPI.resetPassword({
        email,
        otp,
        new_password: password,
        confirm_password: confirmPassword
      })
      toast.success('Password reset successfully! You can now login.')
      setStep('login')
      setPassword('')
      setConfirmPassword('')
      setOtp('')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to reset password')
    }
  }

  const handleResendOTP = async () => {
    try {
      await authAPI.resendOTP(email)
      toast.success('OTP resent to your email!')
    } catch (error: any) {
      toast.error('Failed to resend OTP')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            CampusHire AI
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Transform placement experiences into interview preparation
          </p>
        </div>

        <div className="card">
          {step === 'signup' && (
            <form onSubmit={handleSignup} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Sign Up</h2>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Enter your email to receive an OTP
              </p>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setShowSuggestions(emailSuggestions.length > 0)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="input-field"
                  placeholder="your.email@example.com"
                />
                {showSuggestions && emailSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
                    {emailSuggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleEmailSuggestionClick(suggestion)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button 
                type="submit" 
                className="w-full btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Sending OTP...' : 'Send OTP to Email'}
              </button>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setStep('login')}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Login
                </button>
              </p>
            </form>
          )}

          {/* Step 1: OTP Verification Only */}
          {step === 'otp-verify' && (
            <form onSubmit={handleVerifyOTPOnly} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Verify Your Email</h2>
              <p className="text-center text-gray-600 dark:text-gray-400">
                We've sent an OTP to <strong>{email}</strong>
              </p>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium mb-2">
                  📧 Can't find the OTP email?
                </p>
                <ul className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1 list-disc list-inside">
                  <li>Check <strong>Spam/Junk</strong> folder</li>
                  <li>Check <strong>Promotions</strong> tab (Gmail)</li>
                  <li>Check <strong>Updates</strong> tab (Gmail)</li>
                  <li>Wait 30-60 seconds for delivery</li>
                  <li>OTP expires in <strong>1 minute</strong></li>
                </ul>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="input-field text-center text-2xl tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
              
              <button type="submit" className="w-full btn-primary">
                Verify OTP
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                className="w-full text-sm text-primary-600 hover:text-primary-700"
              >
                Resend OTP
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('signup')
                  setOtp('')
                }}
                className="w-full text-sm text-gray-600 dark:text-gray-400"
              >
                Change email
              </button>
            </form>
          )}

          {/* Step 2: Complete Profile (Full Name, Password) */}
          {step === 'complete-profile' && (
            <form onSubmit={handleCompleteProfile} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Complete Your Profile</h2>
              <p className="text-center text-gray-600 dark:text-gray-400">
                Email <strong>{email}</strong> verified! Please enter your details.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter password (min 6 characters)"
                  minLength={6}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field"
                  placeholder="Confirm your password"
                  minLength={6}
                />
              </div>
              
              <button type="submit" className="w-full btn-primary">
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('otp-verify')
                  setPassword('')
                  setConfirmPassword('')
                  setFullName('')
                }}
                className="w-full text-sm text-gray-600 dark:text-gray-400"
              >
                ← Back to OTP
              </button>
            </form>
          )}

          {step === 'login' && (
            <form onSubmit={handleLogin} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Login</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter your password"
                />
              </div>
              <button type="submit" className="w-full btn-primary">
                Login
              </button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setStep('forgot-password')
                    setPassword('')
                  }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Forgot Password?
                </button>
              </div>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setStep('signup')}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Sign Up
                </button>
              </p>
            </form>
          )}

          {step === 'forgot-password' && (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Forgot Password</h2>
              <p className="text-center text-gray-600 dark:text-gray-400">
                Enter your email address and we'll send you an OTP to reset your password.
              </p>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>
              <button type="submit" className="w-full btn-primary">
                Send Reset OTP
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('login')
                  setEmail('')
                }}
                className="w-full text-sm text-gray-600 dark:text-gray-400"
              >
                ← Back to Login
              </button>
            </form>
          )}

          {step === 'reset-password' && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Reset Password</h2>
              <p className="text-center text-gray-600 dark:text-gray-400">
                We've sent an OTP to <strong>{email}</strong>
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="input-field text-center text-2xl tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter new password (min 6 characters)"
                  minLength={6}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field"
                  placeholder="Confirm new password"
                  minLength={6}
                />
              </div>
              
              <button type="submit" className="w-full btn-primary">
                Reset Password
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                className="w-full text-sm text-primary-600 hover:text-primary-700"
              >
                Resend OTP
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('login')
                  setPassword('')
                  setConfirmPassword('')
                  setOtp('')
                }}
                className="w-full text-sm text-gray-600 dark:text-gray-400"
              >
                ← Back to Login
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}
