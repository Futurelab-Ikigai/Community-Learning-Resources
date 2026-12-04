// Required programme profile completion after OAuth sign-in.

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, ChevronRight } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { stateNames, districtsForState, blocksForDistrict, panchayatsForBlock, hasLocationList } from '../data/geography'
import LocationField from '../components/LocationField'
import { SectionCard } from '../components/ui'
import { getUIText, translateText } from '../lib/i18n'

const roles = ['Community Leader', 'Volunteer', 'Coordinator', 'Facilitator']

export default function CompleteProfile() {
  const { profile, language, registerLearner } = useLearner()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: profile?.name || '',
    role: roles.includes(profile?.role) ? profile.role : roles[0],
    state: profile?.state === 'Not set' ? '' : profile?.state || '',
    district: profile?.district === 'Not set' ? '' : profile?.district || '',
    block: profile?.block === 'Not set' ? '' : profile?.block || '',
    panchayat: profile?.panchayat === 'Not set' ? '' : profile?.panchayat || '',
  })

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

  const valid = form.name.trim().length >= 2 &&
    form.role && form.state && form.district && form.block && form.panchayat

  const save = () => {
    if (!valid) return
    registerLearner({
      ...profile,
      name: form.name.trim(),
      role: form.role,
      state: form.state,
      district: form.district,
      block: form.block,
      panchayat: form.panchayat,
      language,
    })
    navigate('/dashboard')
  }

  const inputCls = 'w-full h-12 px-4 rounded-2xl border border-border bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all hover:border-border shadow-sm'

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{translateText('Complete your profile', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{translateText('Add your programme location before continuing.', language)}</p>
      </div>

      <SectionCard>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl fl-accent-green flex items-center justify-center shrink-0">
              <CheckCircle size={17} />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">{translateText('Programme details', language)}</h2>
              <p className="text-sm text-muted-foreground mt-1">{profile?.email}</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('full_name', language)}</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('role', language)}</label>
            <select value={form.role} onChange={e => set('role', e.target.value)} className={inputCls}>
                {roles.map(r => <option key={r} value={r}>{translateText(r, language)}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('state', language)}</label>
              <select value={form.state} onChange={e => set('state', e.target.value)} className={inputCls}>
                <option value="">{getUIText('select_state', language)}</option>
                {stateNames.map(s => <option key={s} value={s}>{translateText(s, language)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('district', language)}</label>
              <LocationField
                value={form.district}
                onChange={value => set('district', value)}
                options={districtsForState(form.state)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.state}
                field="district"
                language={language}
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('block', language)}</label>
              <LocationField
                value={form.block}
                onChange={value => set('block', value)}
                options={blocksForDistrict(form.state, form.district)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.district}
                field="block"
                language={language}
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{getUIText('panchayat', language)}</label>
              <LocationField
                value={form.panchayat}
                onChange={value => set('panchayat', value)}
                options={panchayatsForBlock(form.state, form.district, form.block)}
                typed={Boolean(form.state) && !hasLocationList(form.state)}
                disabled={!form.block}
                field="panchayat"
                language={language}
                className={inputCls}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={save}
            disabled={!valid}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-bold hover:-translate-y-[1px] hover:shadow-md transition-all duration-300 disabled:opacity-40 disabled:hover:translate-y-0 shadow-sm"
          >
            {translateText('Continue to dashboard', language)} <ChevronRight size={15} />
          </button>
        </div>
      </SectionCard>
    </div>
  )
}
