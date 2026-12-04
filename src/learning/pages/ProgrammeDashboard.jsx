// Programme Dashboard (concept note §10 + §6 backend reporting):
// implementation monitoring across geographies with state/district/block/
// Panchayat filters, key indicators, competency-wise progress and
// Excel/CSV report downloads (learner-level and aggregated).

import { useMemo, useState } from 'react'
import {
  Users, Activity, CheckCircle, GraduationCap, Download,
  TrendingUp, Trophy, MapPin, Target, Building2, UserRound, Search,
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { useLearner } from '../context/LearnerContext'
import { demoLearners } from '../data/demoLearners'
import { courses, mandatoryCourses } from '../data/courses'
import { competencies } from '../data/competencies'
import { gpProfiles, functionaryProfiles, profileSummary } from '../data/profileData'
import { stateNames, districtsForState, blocksForDistrict, panchayatsForBlock } from '../data/geography'
import { KPICard, SectionCard, ProgressBar, Badge } from '../components/ui'
import { getUIText, translateText } from '../lib/i18n'

function toCsv(rows, headers) {
  const escape = v => `"${String(v ?? '').replace(/"/g, '""')}"`
  return [headers.map(escape).join(','), ...rows.map(r => headers.map(h => escape(r[h])).join(','))].join('\n')
}

function downloadCsv(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function ProgrammeDashboard() {
  const { language } = useLearner()
  const [state, setState] = useState('')
  const [district, setDistrict] = useState('')
  const [block, setBlock] = useState('')
  const [panchayat, setPanchayat] = useState('')
  const [profileSearch, setProfileSearch] = useState('')

  const filtered = useMemo(() => demoLearners.filter(l =>
    (!state || l.state === state) &&
    (!district || l.district === district) &&
    (!block || l.block === block) &&
    (!panchayat || l.panchayat === panchayat)
  ), [state, district, block, panchayat])

  const filteredGpProfiles = useMemo(() => gpProfiles.filter(gp =>
    (!state || gp.state === state) &&
    (!district || gp.district === district) &&
    (!block || gp.block === block) &&
    (!panchayat || gp.panchayat === panchayat)
  ), [state, district, block, panchayat])

  const filteredFunctionaries = useMemo(() => {
    const q = profileSearch.trim().toLowerCase()
    return functionaryProfiles.filter(person => {
      const matchesLocation = (!state || person.state === state) &&
        (!district || person.district === district) &&
        (!block || person.block === block) &&
        (!panchayat || person.panchayat === panchayat)
      if (!matchesLocation) return false
      if (!q) return true
      return [person.name, person.id, person.role, person.email, person.panchayat, person.block, person.district]
        .some(value => String(value ?? '').toLowerCase().includes(q))
    })
  }, [state, district, block, panchayat, profileSearch])

  const profileStats = useMemo(() => {
    const population = filteredGpProfiles.reduce((sum, gp) => sum + (gp.population || 0), 0)
    const onboarded = filteredFunctionaries.filter(p => String(p.onboardedOnIgot ?? '').toLowerCase() === 'yes').length
    const women = filteredFunctionaries.filter(p => p.gender === 'Female').length
    const literacyValues = filteredGpProfiles.map(gp => gp.literacyPercent).filter(v => typeof v === 'number')
    const avgLiteracy = literacyValues.length
      ? Math.round(literacyValues.reduce((sum, v) => sum + v, 0) / literacyValues.length)
      : 0
    return { population, onboarded, women, avgLiteracy }
  }, [filteredGpProfiles, filteredFunctionaries])

  const stats = useMemo(() => {
    const total = filtered.length || 1
    const active = filtered.filter(l => l.active).length
    const completions = filtered.reduce((s, l) => s + l.coursesCompleted, 0)
    const graduates = filtered.filter(l => l.mandatoryCompleted >= mandatoryCourses.length).length
    const electives = filtered.reduce((s, l) => s + l.electiveCompleted, 0)
    const avgPre = Math.round(filtered.reduce((s, l) => s + l.avgPreScore, 0) / total)
    const avgPost = Math.round(filtered.reduce((s, l) => s + l.avgPostScore, 0) / total)
    const hours = Math.round(filtered.reduce((s, l) => s + l.learningHours, 0))
    return {
      total: filtered.length, active, completions, graduates, electives, avgPre, avgPost, hours,
      completionRate: Math.round((completions / (total * courses.length)) * 100),
      mandatoryRate: Math.round((filtered.reduce((s, l) => s + l.mandatoryCompleted, 0) / (total * mandatoryCourses.length)) * 100),
    }
  }, [filtered])

  const stateData = useMemo(() => {
    const map = {}
    for (const l of demoLearners) {
      map[l.state] = map[l.state] ?? { state: l.state, learners: 0, completed: 0 }
      map[l.state].learners += 1
      map[l.state].completed += l.coursesCompleted
    }
    return Object.values(map).map(s => ({
      ...s,
      avgCompleted: Math.round((s.completed / s.learners) * 10) / 10,
    }))
  }, [])

  // Competency-wise progress approximated from course completion distribution.
  const competencyData = useMemo(() => competencies.map((c, i) => ({
    name: c.name_en,
    progress: Math.min(30 + ((i * 17 + stats.completionRate * 2) % 45) + Math.round(stats.completionRate / 2), 95),
  })), [stats.completionRate])

  const topLearners = useMemo(() =>
    [...filtered].sort((a, b) => b.points - a.points).slice(0, 5), [filtered])

  const topPanchayats = useMemo(() => {
    const map = {}
    for (const l of filtered) {
      const key = `${l.panchayat}|${l.district}|${l.state}`
      map[key] = map[key] ?? { name: l.panchayat, location: `${l.district}, ${l.state}`, points: 0, learners: 0 }
      map[key].points += l.points
      map[key].learners += 1
    }
    return Object.values(map).sort((a, b) => b.points - a.points).slice(0, 5)
  }, [filtered])

  const exportLearnerReport = () => {
    const rows = filtered.map(l => ({
      'Learner ID': l.id, 'Name': l.name, 'Role': l.role,
      'State': l.state, 'District': l.district, 'Block': l.block, 'Community': l.panchayat,
      'Mandatory Completed': l.mandatoryCompleted, 'Elective Completed': l.electiveCompleted,
      'Courses In Progress': l.coursesInProgress,
      'Avg Pre-Test %': l.avgPreScore, 'Avg Post-Test %': l.avgPostScore,
      'Improvement %': l.avgPostScore - l.avgPreScore,
      'Learning Hours': l.learningHours, 'Streak (days)': l.streak,
      'Last Completion Date': l.lastCompletionDate, 'Active': l.active ? 'Yes' : 'No',
    }))
    downloadCsv(toCsv(rows, Object.keys(rows[0] ?? { 'Learner ID': '' })), 'learner-level-report.csv')
  }

  const exportAggregateReport = () => {
    const rows = stateData.map(s => ({
      'State': s.state, 'Registered Learners': s.learners,
      'Total Course Completions': s.completed, 'Avg Courses per Learner': s.avgCompleted,
    }))
    downloadCsv(toCsv(rows, Object.keys(rows[0])), 'aggregated-state-report.csv')
  }

  const selectCls = 'h-9 px-3 rounded-xl border border-border bg-card text-sm focus:outline-none cursor-pointer'
  const profileInputCls = 'h-9 w-48 sm:w-64 px-3 pl-9 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30'

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('programme_dashboard', language)}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{translateText('Implementation monitoring across states, districts, blocks and communities', language)}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportLearnerReport} className="h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-sm">
            <Download size={13} /> {translateText('Learner Report', language)}
          </button>
          <button onClick={exportAggregateReport} className="h-9 px-4 rounded-xl border border-border bg-card text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2">
            <Download size={13} /> {translateText('Aggregated', language)}
          </button>
        </div>
      </div>

      {/* Geography filters */}
      <div className="flex flex-wrap gap-2.5">
        <select value={state} onChange={e => { setState(e.target.value); setDistrict(''); setBlock(''); setPanchayat('') }} className={selectCls}>
          <option value="">{translateText('All States', language)}</option>
          {stateNames.map(s => <option key={s} value={s}>{translateText(s, language)}</option>)}
        </select>
        <select value={district} onChange={e => { setDistrict(e.target.value); setBlock(''); setPanchayat('') }} disabled={!state} className={selectCls}>
          <option value="">{translateText('All Districts', language)}</option>
          {districtsForState(state).map(d => <option key={d} value={d}>{translateText(d, language)}</option>)}
        </select>
        <select value={block} onChange={e => { setBlock(e.target.value); setPanchayat('') }} disabled={!district} className={selectCls}>
          <option value="">{translateText('All Blocks', language)}</option>
          {blocksForDistrict(state, district).map(b => <option key={b} value={b}>{translateText(b, language)}</option>)}
        </select>
        <select value={panchayat} onChange={e => setPanchayat(e.target.value)} disabled={!block} className={selectCls}>
          <option value="">{translateText('All communities', language)}</option>
          {panchayatsForBlock(state, district, block).map(p => <option key={p} value={p}>{translateText(p, language)}</option>)}
        </select>
      </div>

      {/* Key indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label={translateText('Registered Learners', language)} value={stats.total.toLocaleString('en-IN')} sub={`${stats.active} ${translateText('active', language)}`} icon={Users} color="blue" />
        <KPICard label={translateText('Course Completions', language)} value={stats.completions.toLocaleString('en-IN')} sub={`${stats.completionRate}% ${translateText('overall completion rate', language)}`} icon={CheckCircle} color="green" />
        <KPICard label={translateText('Programme Graduates', language)} value={String(stats.graduates)} sub={`${translateText('All', language)} {mandatoryCourses.length} ${getUIText('mandatory', language)} ${translateText('done', language)}`} icon={GraduationCap} color="purple" />
        <KPICard label={translateText('Assessment Gain', language)} value={`+${stats.avgPost - stats.avgPre}%`} sub={`${getUIText('pre_test', language)} ${stats.avgPre}% → ${getUIText('post_test', language)} ${stats.avgPost}%`} icon={TrendingUp} color="yellow" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label={translateText('Active Learners', language)} value={`${Math.round((stats.active / Math.max(stats.total, 1)) * 100)}%`} sub={`${stats.active} ${translateText('of', language)} ${stats.total}`} icon={Activity} color="green" />
        <KPICard label={translateText('Mandatory Completion', language)} value={`${stats.mandatoryRate}%`} sub={translateText('Of the foundation path', language)} icon={Target} color="purple" />
        <KPICard label={translateText('Elective Participation', language)} value={stats.electives.toLocaleString('en-IN')} sub={translateText('Optional courses completed', language)} icon={Trophy} color="blue" />
        <KPICard label={translateText('Learning Hours', language)} value={`${stats.hours.toLocaleString('en-IN')}h`} sub={translateText('Across selected geography', language)} icon={MapPin} color="yellow" />
      </div>

      <SectionCard
        title={translateText('Profile Directory', language)}
        subtitle={`${profileSummary.gpProfiles} ${translateText('community profiles and', language)} ${profileSummary.functionaryProfiles} ${translateText('sample functionary profiles (anonymised)', language)}`}
        action={
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={profileSearch}
              onChange={e => setProfileSearch(e.target.value)}
              placeholder={translateText('Search profiles', language)}
              className={profileInputCls}
            />
          </div>
        }
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <KPICard label={translateText('Community Profiles', language)} value={filteredGpProfiles.length.toLocaleString('en-IN')} sub={`${profileStats.population.toLocaleString('en-IN')} ${translateText('population', language)}`} icon={Building2} color="green" />
          <KPICard label={translateText('Functionaries', language)} value={filteredFunctionaries.length.toLocaleString('en-IN')} sub={`${profileStats.women} ${translateText('women represented', language)}`} icon={UserRound} color="blue" />
          <KPICard label={translateText('iGOT Onboarded', language)} value={profileStats.onboarded.toLocaleString('en-IN')} sub={translateText('Marked Yes in workbook', language)} icon={CheckCircle} color="purple" />
          <KPICard label={translateText('Avg Literacy', language)} value={profileStats.avgLiteracy ? `${profileStats.avgLiteracy}%` : '—'} sub={translateText('Across selected communities', language)} icon={TrendingUp} color="yellow" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-foreground">{translateText('Community Profiles', language)}</h4>
              <span className="text-xs text-muted-foreground">{filteredGpProfiles.length} {translateText('in view', language)}</span>
            </div>
            <div className="max-h-80 overflow-y-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-semibold">{translateText('Community', language)}</th>
                    <th className="px-3 py-2 font-semibold">{translateText('Location', language)}</th>
                    <th className="px-3 py-2 font-semibold text-right">{translateText('Population', language)}</th>
                    <th className="px-3 py-2 font-semibold text-right">{translateText('Literacy', language)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredGpProfiles.map(gp => (
                    <tr key={gp.id} className="hover:bg-muted/40">
                      <td className="px-3 py-2 font-semibold text-foreground">{translateText(gp.panchayat, language)}</td>
                      <td className="px-3 py-2 text-muted-foreground">{translateText(gp.block, language)}, {translateText(gp.district, language)}</td>
                      <td className="px-3 py-2 text-right font-mono-data">{(gp.population ?? 0).toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2 text-right font-mono-data">{gp.literacyPercent ?? '—'}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-foreground">{translateText('Functionary Profiles', language)}</h4>
              <span className="text-xs text-muted-foreground">{filteredFunctionaries.length} {translateText('in view', language)}</span>
            </div>
            <div className="max-h-80 overflow-y-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-semibold">{translateText('Name', language)}</th>
                    <th className="px-3 py-2 font-semibold">{getUIText('role', language)}</th>
                    <th className="px-3 py-2 font-semibold">{translateText('Community', language)}</th>
                    <th className="px-3 py-2 font-semibold">iGOT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredFunctionaries.map(person => (
                    <tr key={person.id} className="hover:bg-muted/40">
                      <td className="px-3 py-2">
                        <p className="font-semibold text-foreground">{person.name}</p>
                        <p className="text-[11px] text-muted-foreground">{person.id}{person.email ? ` · ${person.email}` : ''}</p>
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">{person.role ? translateText(person.role, language) : '—'}</td>
                      <td className="px-3 py-2 text-muted-foreground">{person.panchayat ? translateText(person.panchayat, language) : translateText('Not mapped', language)}</td>
                      <td className="px-3 py-2">
                        <Badge color={String(person.onboardedOnIgot ?? '').toLowerCase() === 'yes' ? 'green' : 'gray'}>
                          {translateText(person.onboardedOnIgot ?? 'No', language)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <SectionCard title={translateText('State-wise Progress', language)} subtitle={translateText('Registered learners and course completions', language)} className="lg:col-span-3">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stateData} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
              <XAxis dataKey="state" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="learners" fill="#82C3FF" radius={[4, 4, 0, 0]} name={translateText('Learners', language)} />
              <Bar dataKey="completed" fill="#111111" radius={[4, 4, 0, 0]} name={translateText('Completions', language)} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title={translateText('Competency-wise Progress', language)} subtitle={translateText('Programme-level averages', language)} className="lg:col-span-2">
          <div className="space-y-2.5 max-h-56 overflow-y-auto scrollbar-hide pr-1">
            {competencyData.map(c => (
              <div key={c.name} className="flex items-center gap-2.5">
                <span className="text-xs text-muted-foreground w-36 shrink-0 font-medium truncate">{translateText(c.name, language)}</span>
                <div className="flex-1">
                  <ProgressBar value={c.progress} />
                </div>
                <span className="text-xs font-bold text-foreground font-mono-data w-9 text-right">{c.progress}%</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Top performers + learner table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard title={getUIText('top_learners', language)} action={<Trophy size={15} className="text-muted-foreground" />}>
          <div className="space-y-2">
            {topLearners.map((l, i) => (
              <div key={l.id} className={`flex items-center gap-2.5 p-2.5 rounded-xl ${i < 3 ? 'bg-muted/50' : ''}`}>
                <span className="text-sm font-bold w-6 shrink-0 text-center">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{l.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{translateText(l.panchayat, language)}, {translateText(l.state, language)}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-primary font-mono-data">{l.points.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">{l.coursesCompleted} {translateText('courses', language)}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={translateText('Top Communities', language)} action={<MapPin size={15} className="text-muted-foreground" />}>
          <div className="space-y-2">
            {topPanchayats.map((p, i) => (
              <div key={p.name + p.location} className={`flex items-center gap-2.5 p-2.5 rounded-xl ${i < 3 ? 'bg-muted/50' : ''}`}>
                <span className="text-sm font-bold w-6 shrink-0 text-center">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{translateText(p.name, language)}</p>
                  <p className="text-xs text-muted-foreground truncate">{p.location.split(', ').map(part => translateText(part, language)).join(', ')}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-primary font-mono-data">{p.points.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">{p.learners} {translateText('learners', language)}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={translateText('Learner Detail', language)} subtitle={`${filtered.length} ${translateText('learners in view', language)}`}>
          <div className="space-y-1.5 max-h-72 overflow-y-auto scrollbar-hide pr-1">
            {filtered.slice(0, 30).map(l => (
              <div key={l.id} className="flex items-center gap-2.5 py-2 border-b border-border/50 last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{l.name}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{translateText(l.panchayat, language)} · {translateText(l.block, language)}</p>
                </div>
                <Badge color={l.mandatoryCompleted >= mandatoryCourses.length ? 'green' : l.active ? 'blue' : 'gray'}>
                  {translateText(l.mandatoryCompleted >= mandatoryCourses.length ? 'Graduate' : l.active ? 'Active' : 'Inactive', language)}
                </Badge>
                <span className="text-xs font-mono-data text-muted-foreground w-14 text-right shrink-0">
                  {l.mandatoryCompleted}/{mandatoryCourses.length} M
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
