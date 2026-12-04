// Settings: profile details, language preference (switches the whole
// platform), appearance and data reset.

import { useState } from 'react'
import { Globe, Check, Moon, Sun, RotateCcw, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useLearner } from '../context/LearnerContext'
import { languageNames, supportedLanguages } from '../lib/branding'
import { getUIText, translateText } from '../lib/i18n'
import { SectionCard } from '../components/ui'
import { isDemoMode } from '../lib/demoMode'

export default function Settings() {
  const { profile, language, setLanguage, registerLearner, dark, toggleDark, resetLearner, logout } = useLearner()
  const navigate = useNavigate()
  const [name, setName] = useState(profile?.name ?? '')
  const [saved, setSaved] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const saveProfile = () => {
    registerLearner({ ...profile, name: name.trim() || profile.name, language })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputCls = 'flex-1 h-9 px-3 rounded-xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all'

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('settings', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{translateText('Manage your profile and preferences', language)}</p>
      </div>

      <SectionCard title={translateText('Profile', language)}>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <label className="text-sm text-muted-foreground font-medium w-36 shrink-0">{getUIText('full_name', language)}</label>
            <input value={name} onChange={e => setName(e.target.value)} className={inputCls} />
          </div>
          {[
            [getUIText('email', language), profile?.email],
            [getUIText('role', language), profile?.role],
            [getUIText('state', language), profile?.state],
            [getUIText('district', language), profile?.district],
            [getUIText('block', language), profile?.block],
            [getUIText('panchayat', language), profile?.panchayat],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center gap-4">
              <label className="text-sm text-muted-foreground font-medium w-36 shrink-0">{label}</label>
              <input value={value ?? ''} disabled className={`${inputCls} opacity-60 cursor-not-allowed`} />
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-5">
          <button onClick={saveProfile} className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-sm">
            {saved ? `✓ ${translateText('Saved', language)}` : translateText('Save Changes', language)}
          </button>
        </div>
      </SectionCard>

      <SectionCard title={getUIText('select_language', language)} subtitle={getUIText('language_settings_sub', language)}>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {supportedLanguages.map(code => (
            <button
              key={code}
              onClick={() => setLanguage(code)}
              className={`flex items-center justify-between p-3 rounded-[1.125rem] border-2 transition-all text-left ${
                language === code ? 'border-primary bg-accent/60' : 'border-border hover:border-primary/30 hover:bg-muted/40'
              }`}
            >
              <div>
                <p className="text-sm font-bold text-foreground">{languageNames[code].native}</p>
                <p className="text-xs text-muted-foreground">{languageNames[code].english}</p>
              </div>
              {language === code && (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Check size={12} className="text-primary-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Globe size={12} /> {translateText('Additional languages can be configured as the programme expands.', language)}
        </div>
      </SectionCard>

      <SectionCard title={translateText('Appearance', language)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {dark ? <Moon size={16} className="text-muted-foreground" /> : <Sun size={16} className="text-muted-foreground" />}
            <span className="text-sm text-foreground font-medium">{translateText('Dark mode', language)}</span>
          </div>
          <button
            onClick={toggleDark}
            className={`w-10 h-5 rounded-full relative transition-colors shadow-inner ${dark ? 'bg-primary' : 'bg-muted-foreground/30'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-white dark:bg-background absolute top-0.5 shadow transition-all ${dark ? 'right-0.5' : 'left-0.5'}`} />
          </button>
        </div>
      </SectionCard>

      {!isDemoMode && (
        <SectionCard title={translateText('Account', language)}>
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <LogOut size={13} /> {getUIText('sign_out', language)}
          </button>
        </SectionCard>
      )}

      <SectionCard title={translateText('Data', language)}>
        <p className="text-xs text-muted-foreground mb-3">
          {translateText('Resetting removes your registration and all learning progress stored on this device.', language)}
        </p>
        {confirmReset ? (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => { resetLearner(); navigate('/login') }}
              className="px-4 py-2 rounded-full bg-destructive text-destructive-foreground text-sm font-bold hover:opacity-90 transition-opacity"
            >
              {translateText('Yes, reset everything', language)}
            </button>
            <button onClick={() => setConfirmReset(false)} className="px-4 py-2 rounded-full border border-border text-sm font-semibold hover:bg-muted transition-colors">
              {translateText('Cancel', language)}
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <RotateCcw size={13} /> {translateText('Reset my progress', language)}
          </button>
        )}
      </SectionCard>
    </div>
  )
}
