// Sign-in page — default entry point for returning learners.

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import AuthLayout from '../components/AuthLayout'
import { getUIText } from '../lib/i18n'

export default function Login() {
  const { login, language } = useLearner()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const inputCls = 'w-full h-12 px-4 rounded-2xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all hover:border-border shadow-sm'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError(getUIText('login_error_required', language))
      return
    }
    setSubmitting(true)
    const result = await login(email, password)
    setSubmitting(false)
    if (!result.ok) {
      const errorKey = {
        account_not_found: 'login_error_no_account',
        google_account: 'login_error_google_account',
        invalid_password: 'login_error_invalid',
      }[result.error] || 'login_error_invalid'
      setError(getUIText(errorKey, language))
      return
    }
    navigate('/dashboard')
  }

  return (
    <AuthLayout>
      <div>
        <div className="mb-5">
          <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.035em]">{getUIText('sign_in', language)}</h1>
          <p className="text-sm text-muted-foreground mt-1">{getUIText('sign_in_sub', language)}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('email', language)}</label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-foreground">{getUIText('password', language)}</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-foreground underline underline-offset-4">
                {getUIText('forgot_password', language)}
              </Link>
            </div>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputCls}
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-bold hover:-translate-y-[1px] hover:shadow-md transition-all duration-300 disabled:opacity-40 disabled:hover:translate-y-0 shadow-sm"
          >
            {getUIText('sign_in', language)} <ChevronRight size={15} />
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-5">
          {getUIText('no_account', language)}{' '}
          <Link to="/signup" className="font-bold text-foreground underline underline-offset-4">
            {getUIText('sign_up', language)}
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
