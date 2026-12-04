// Sign-up page: profile details → language → create account and sign in.

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus, Globe, ChevronRight, Check } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { languageNames, supportedLanguages } from '../lib/branding'
import { stateNames, districtsForState, blocksForDistrict, panchayatsForBlock, hasLocationList } from '../data/geography'
import LocationField from '../components/LocationField'
import AuthLayout from '../components/AuthLayout'
import { getUIText, translateText } from '../lib/i18n'

const roles = ['Community Leader', 'Volunteer', 'Coordinator', 'Facilitator']

export default function SignUp() {
  const { signUp, language } = useLearner()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: roles[0],
    state: '',
    district: '',
    block: '',
    panchayat: '',
  })
  const [languageChoice, setLanguageChoice] = useState('en')
  const [error, setError] = useState('')

  const set = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'state') { next.district = ''; next.block = ''; next.panchayat = '' }
      // Typed locations (states without a list) keep the later fields as entered.
      if (hasLocationList(prev.state)) {
        if (field === 'district') { next.block = ''; next.panchayat = '' }
        if (field === 'block') { next.panchayat = '' }
      }
      return next
    })
  }

  const step1Valid = form.name.trim().length >= 2
    && form.email.trim().includes('@')
    && form.password.length >= 6
    && form.password === form.confirmPassword
  const step2Valid = Boolean(form.state && form.district && form.block && form.panchayat)

  const finish = async () => {
    setError('')
    const result = await signUp({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
      state: form.state,
      district: form.district,
      block: form.block,
      panchayat: form.panchayat,
      language: languageChoice,
    })
    if (!result.ok) {
      if (result.error === 'email_taken') {
        setError(getUIText('signup_error_email_taken', languageChoice))
        setStep(1)
        return
      }
      if (result.error === 'email_confirmation_required') {
        setError(getUIText('signup_error_email_confirmation_required', languageChoice))
        return
      }
      setError(getUIText('signup_error_generic', languageChoice))
      return
    }
    navigate('/dashboard')
  }

  const inputCls = 'w-full h-12 px-4 rounded-2xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all hover:border-border shadow-sm'

  return (
    <AuthLayout>
      <div className="flex items-center justify-center gap-2 mb-6">
        {[1, 2].map(s => (
          <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${step === s ? 'w-8 bg-foreground' : 'w-4 bg-accent'}`} />
        ))}
      </div>

      <div>
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl fl-accent-purple flex items-center justify-center shrink-0">
                <UserPlus size={17} />
              </div>
              <div>
                <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.035em]">{getUIText('sign_up', language)}</h1>
                <p className="text-sm text-muted-foreground mt-1">{getUIText('sign_up_sub', language)}</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('full_name', language)}</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder={translateText('e.g. Anita Devi', language)} className={inputCls} />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('email', language)}</label>
              <input type="email" autoComplete="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder={translateText('you@example.com', language)} className={inputCls} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('password', language)}</label>
                <input type="password" autoComplete="new-password" value={form.password} onChange={e => set('password', e.target.value)} placeholder={translateText('Min. 6 characters', language)} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('confirm_password', language)}</label>
                <input type="password" autoComplete="new-password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} placeholder={translateText('Repeat password', language)} className={inputCls} />
              </div>
            </div>

            {form.password && form.confirmPassword && form.password !== form.confirmPassword && (
              <p className="text-xs text-destructive">{getUIText('password_mismatch', language)}</p>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!step1Valid}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-bold hover:-translate-y-[1px] hover:shadow-md transition-all duration-300 disabled:opacity-40 disabled:hover:translate-y-0 shadow-sm"
            >
              {getUIText('continue_btn', language)} <ChevronRight size={15} />
            </button>

            <p className="text-center text-sm text-muted-foreground">
              {getUIText('have_account', language)}{' '}
              <Link to="/login" className="font-bold text-foreground underline underline-offset-4">
                {getUIText('sign_in', language)}
              </Link>
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl fl-accent-blue flex items-center justify-center shrink-0">
                <Globe size={17} />
              </div>
              <div>
                <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.035em]">Profile details</h1>
                <p className="text-sm text-muted-foreground mt-1">Add your role and where your community is.</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('role', languageChoice)}</label>
              <select value={form.role} onChange={e => set('role', e.target.value)} className={inputCls}>
                {roles.map(r => <option key={r} value={r}>{translateText(r, languageChoice)}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('state', languageChoice)}</label>
                <select value={form.state} onChange={e => set('state', e.target.value)} className={inputCls}>
                  <option value="">{getUIText('select_state', languageChoice)}</option>
                  {stateNames.map(s => <option key={s} value={s}>{translateText(s, languageChoice)}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('district', languageChoice)}</label>
                <LocationField
                value={form.district}
                onChange={value => set('district', value)}
                options={districtsForState(form.state)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.state}
                field="district"
                language={languageChoice}
                className={inputCls}
              />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('block', languageChoice)}</label>
                <LocationField
                value={form.block}
                onChange={value => set('block', value)}
                options={blocksForDistrict(form.state, form.district)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.district}
                field="block"
                language={languageChoice}
                className={inputCls}
              />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('panchayat', languageChoice)}</label>
                <LocationField
                value={form.panchayat}
                onChange={value => set('panchayat', value)}
                options={panchayatsForBlock(form.state, form.district, form.block)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.block}
                field="panchayat"
                language={languageChoice}
                className={inputCls}
              />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('select_language', languageChoice)}</label>
              <p className="text-xs text-muted-foreground mb-2">{getUIText('language_settings_sub', languageChoice)}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {supportedLanguages.map(code => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguageChoice(code)}
                  className={`flex items-center justify-between p-3.5 rounded-[1.125rem] border-2 transition-all duration-300 text-left ${
                    languageChoice === code ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/30 hover:bg-muted/40'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">{languageNames[code].native}</p>
                    <p className="text-xs text-muted-foreground">{languageNames[code].english}</p>
                  </div>
                  {languageChoice === code && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check size={12} className="text-primary-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {error && (
              <p className="text-xs font-medium text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex gap-2.5">
              <button type="button" onClick={() => setStep(1)} className="px-4 py-2.5 rounded-full border border-border text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-300">
                {getUIText('back', languageChoice)}
              </button>
              <button type="button" disabled={!step2Valid} onClick={finish} className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-bold hover:-translate-y-[1px] hover:shadow-md transition-all duration-300 shadow-sm disabled:opacity-40 disabled:hover:translate-y-0">
                {getUIText('create_account', languageChoice)} <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}
