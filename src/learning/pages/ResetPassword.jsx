// Reset password — landing page for the link in the Supabase recovery email.
// supabase-js reads the token from the URL and opens a short-lived recovery session;
// this page then lets the learner set a new password with updateUser().

import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import AuthLayout from '../components/AuthLayout'
import { getUIText } from '../lib/i18n'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const MIN_PASSWORD_LENGTH = 6

function linkErrorInUrl() {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  const query = new URLSearchParams(window.location.search)
  return params.get('error') || params.get('error_code') || query.get('error') || query.get('error_code')
}

export default function ResetPassword() {
  const { language } = useLearner()
  const navigate = useNavigate()
  // checking → ready (recovery session present) | invalid (no session / expired link) | done
  const [status, setStatus] = useState(isSupabaseConfigured && supabase ? 'checking' : 'invalid')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const inputCls = 'w-full h-12 px-4 rounded-2xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all hover:border-border shadow-sm'

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined
    let active = true

    if (linkErrorInUrl()) {
      setStatus('invalid')
      return undefined
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      if ((event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') && session) {
        setStatus(prev => (prev === 'done' ? prev : 'ready'))
      }
    })

    // getSession() waits for supabase-js to finish reading the token from the URL.
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setStatus(prev => (prev === 'checking' ? (data.session ? 'ready' : 'invalid') : prev))
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(getUIText('password_too_short', language))
      return
    }
    if (password !== confirmPassword) {
      setError(getUIText('password_mismatch', language))
      return
    }
    setSubmitting(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setSubmitting(false)
    if (updateError) {
      setError(getUIText(updateError.code === 'same_password' ? 'password_same_as_old' : 'password_update_failed', language))
      return
    }
    setStatus('done')
    setTimeout(() => navigate('/dashboard', { replace: true }), 1500)
  }

  return (
    <AuthLayout>
      <div>
        <div className="mb-5">
          <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.035em]">{getUIText('new_password_title', language)}</h1>
          {status === 'ready' && <p className="text-sm text-muted-foreground mt-1">{getUIText('new_password_sub', language)}</p>}
        </div>

        {status === 'checking' && (
          <p className="text-sm text-muted-foreground">{getUIText('reset_checking_link', language)}</p>
        )}

        {status === 'invalid' && (
          <div className="space-y-4">
            <p className="text-xs font-medium text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2">
              {getUIText(isSupabaseConfigured ? 'reset_link_invalid' : 'reset_unavailable', language)}
            </p>
            {isSupabaseConfigured && (
              <Link
                to="/forgot-password"
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-bold hover:-translate-y-[1px] hover:shadow-md transition-all duration-300 shadow-sm"
              >
                {getUIText('send_reset_link', language)} <ChevronRight size={15} />
              </Link>
            )}
          </div>
        )}

        {status === 'done' && (
          <div className="flex items-start gap-3 text-sm text-foreground bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
            <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
            <p>{getUIText('password_updated', language)}</p>
          </div>
        )}

        {status === 'ready' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('new_password', language)}</label>
              <input
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('confirm_password', language)}</label>
              <input
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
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
              {getUIText('save_password', language)} <ChevronRight size={15} />
            </button>
          </form>
        )}

        {status !== 'done' && (
          <p className="text-center text-sm text-muted-foreground mt-5">
            <Link to="/login" className="inline-flex items-center gap-1 font-bold text-foreground underline underline-offset-4">
              <ChevronLeft size={15} /> {getUIText('back_to_sign_in', language)}
            </Link>
          </p>
        )}
      </div>
    </AuthLayout>
  )
}
