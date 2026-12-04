// Forgot password — asks Supabase to email a reset link that lands on /reset-password.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, MailCheck } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import AuthLayout from '../components/AuthLayout'
import { getUIText } from '../lib/i18n'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

export default function ForgotPassword() {
  const { language } = useLearner()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const inputCls = 'w-full h-12 px-4 rounded-2xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all hover:border-border shadow-sm'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail) {
      setError(getUIText('reset_email_required', language))
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setError(getUIText('reset_unavailable', language))
      return
    }
    setSubmitting(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setSubmitting(false)
    if (resetError) {
      setError(getUIText('reset_request_failed', language))
      return
    }
    // Same message whether or not the account exists, so the form can't be used to probe emails.
    setSent(true)
  }

  return (
    <AuthLayout>
      <div>
        <div className="mb-5">
          <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.035em]">{getUIText('forgot_password_title', language)}</h1>
          <p className="text-sm text-muted-foreground mt-1">{getUIText('forgot_password_sub', language)}</p>
        </div>

        {sent ? (
          <div className="flex items-start gap-3 text-sm text-foreground bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
            <MailCheck size={18} className="text-primary shrink-0 mt-0.5" />
            <p>{getUIText('reset_link_sent', language)}</p>
          </div>
        ) : (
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
              {getUIText('send_reset_link', language)} <ChevronRight size={15} />
            </button>
          </form>
        )}

        <p className="text-center text-sm text-muted-foreground mt-5">
          <Link to="/login" className="inline-flex items-center gap-1 font-bold text-foreground underline underline-offset-4">
            <ChevronLeft size={15} /> {getUIText('back_to_sign_in', language)}
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
