// Leaderboards (concept note §9): top-performing learners at Panchayat,
// Block, District and State levels, plus top-performing Panchayats.

import { useMemo, useState } from 'react'
import { Trophy, Flame, MapPin } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { demoLearners } from '../data/demoLearners'
import { getUIText, translateText } from '../lib/i18n'
import { Badge, SectionCard } from '../components/ui'

const levels = ['panchayat', 'block', 'district', 'state']

export default function Leaderboard() {
  const { profile, language, summary } = useLearner()
  const [level, setLevel] = useState('state')

  const myPoints = summary.completedCount * 120

  const scoped = useMemo(() => {
    if (!profile) return demoLearners
    switch (level) {
      case 'panchayat': return demoLearners.filter(l => l.panchayat === profile.panchayat && l.state === profile.state)
      case 'block': return demoLearners.filter(l => l.block === profile.block && l.state === profile.state)
      case 'district': return demoLearners.filter(l => l.district === profile.district && l.state === profile.state)
      default: return demoLearners.filter(l => l.state === profile.state)
    }
  }, [level, profile])

  const ranked = useMemo(() => {
    const me = profile ? [{
      id: 'me',
      name: `${profile.name} (${translateText('You', language)})`,
      role: profile.role,
      panchayat: profile.panchayat,
      block: profile.block,
      district: profile.district,
      state: profile.state,
      coursesCompleted: summary.completedCount,
      streak: summary.streak,
      points: myPoints,
      isMe: true,
    }] : []
    return [...scoped, ...me].sort((a, b) => b.points - a.points).slice(0, 20)
  }, [scoped, profile, summary, myPoints, language])

  const topPanchayats = useMemo(() => {
    const byPanchayat = {}
    for (const l of demoLearners) {
      const key = `${l.panchayat} · ${l.district}, ${l.state}`
      byPanchayat[key] = byPanchayat[key] ?? { name: l.panchayat, location: `${l.district}, ${l.state}`, points: 0, learners: 0, completed: 0 }
      byPanchayat[key].points += l.points
      byPanchayat[key].learners += 1
      byPanchayat[key].completed += l.coursesCompleted
    }
    return Object.values(byPanchayat).sort((a, b) => b.points - a.points).slice(0, 5)
  }, [])

  const medal = rank => rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('leaderboard', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{translateText('How you are progressing compared to your peers', language)}</p>
      </div>

      <div className="flex gap-1.5">
        {levels.map(l => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors capitalize ${
              level === l ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {getUIText(l, language)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard
          title={`${getUIText('top_learners', language)} — ${getUIText(level, language)} ${getUIText('level', language)}`}
          subtitle={profile ? translateText(`${profile[level] ?? profile.state}`, language) : ''}
          className="lg:col-span-2"
        >
          <div className="space-y-1.5">
            {ranked.map((l, i) => (
              <div
                key={l.id}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                  l.isMe ? 'bg-accent/70 border border-primary/20' : i < 3 ? 'bg-muted/50' : 'hover:bg-muted/40'
                }`}
              >
                <span className="text-sm font-bold w-7 shrink-0 text-center">{medal(i + 1)}</span>
                <div className="w-8 h-8 rounded-full bg-accent text-foreground text-xs font-bold flex items-center justify-center shrink-0">
                  {l.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{l.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{translateText(l.role, language)} · {translateText(l.panchayat, language)}</p>
                </div>
                {l.streak >= 7 && (
                  <span className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Flame size={11} /> {l.streak}d
                  </span>
                )}
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-primary font-mono-data">{l.points.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">{l.coursesCompleted} {translateText('courses', language)}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={translateText('Top Communities', language)} subtitle={translateText('Across the programme', language)} action={<Trophy size={15} className="text-muted-foreground" />}>
          <div className="space-y-2.5">
            {topPanchayats.map((p, i) => (
              <div key={p.name + p.location} className={`flex items-center gap-3 p-2.5 rounded-xl ${i < 3 ? 'bg-muted/50' : ''}`}>
                <span className="text-sm font-bold w-6 shrink-0 text-center">{medal(i + 1)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{translateText(p.name, language)}</p>
                  <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                    <MapPin size={9} /> {p.location.split(', ').map(part => translateText(part, language)).join(', ')}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-primary font-mono-data">{p.points.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">{p.learners} {translateText('learners', language)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-xl fl-accent-blue text-xs leading-relaxed">
            <Badge color="gray">{translateText('How points work', language)}</Badge>
            <p className="mt-1.5">{translateText('Each completed course earns 120 points. Streaks and competency unlocks are recognised with badges.', language)}</p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
