// Competency Profile (concept note §7): visualises capabilities built over
// time. Each competency shows its linked courses and progress; when all
// linked courses are done the competency is unlocked into the profile.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, Target, ChevronDown, CheckCircle, Circle, Sparkles } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { getTranslated, getUIText, translateText } from '../lib/i18n'
import { Badge, ProgressBar, KPICard, accentClass } from '../components/ui'

export default function Competencies() {
  const { language, summary } = useLearner()
  const [expanded, setExpanded] = useState(null)

  const sorted = [...summary.competencyProgress].sort(
    (a, b) => (b.unlocked ? 1 : 0) - (a.unlocked ? 1 : 0) || b.percent - a.percent
  )
  const unlocked = sorted.filter(c => c.unlocked)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('competencies', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {translateText('Your leadership profile — the capabilities you build as you complete courses', language)}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <KPICard label={translateText('Unlocked', language)} value={String(summary.competenciesUnlocked)} sub={translateText('Fully achieved competencies', language)} icon={Award} color="green" />
        <KPICard label={getUIText('in_progress', language)} value={String(summary.competenciesInProgress)} sub={translateText('Partially built', language)} icon={Target} color="blue" />
        <KPICard label={translateText('Total', language)} value={String(summary.competencyProgress.length)} sub={translateText('Leadership, governance & functional', language)} icon={Sparkles} color="purple" />
      </div>

      {/* Unlocked celebration strip */}
      {unlocked.length > 0 && (
        <div className="fl-accent-green rounded-2xl p-4 flex items-start gap-3">
          <Award size={18} className="shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed">
            <span className="font-bold">{translateText('Competencies unlocked:', language)} </span>
            {unlocked.map(c => getTranslated(c, 'name', language)).join(', ')}.
            {translateText('These are now part of your Leadership Profile.', language)}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {sorted.map(comp => {
          const isOpen = expanded === comp.code
          return (
            <div key={comp.code} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setExpanded(isOpen ? null : comp.code)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div className={`w-11 h-11 rounded-[1.125rem] flex items-center justify-center shrink-0 ${comp.unlocked ? accentClass[comp.accent] : 'bg-muted text-muted-foreground'}`}>
                  {comp.unlocked ? <Award size={19} /> : <Target size={19} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-foreground">{getTranslated(comp, 'name', language)}</p>
                    <Badge color="gray">{translateText(comp.category, language)}</Badge>
                    {comp.unlocked && <Badge color="green">✓ {translateText('Unlocked', language)}</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{getTranslated(comp, 'description', language)}</p>
                  <div className="flex items-center gap-2.5 mt-2">
                    <div className="flex-1 max-w-64">
                      <ProgressBar value={comp.percent} />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground font-mono-data shrink-0">
                      {comp.completedCount} {translateText('of', language)} {comp.totalCount} {translateText('courses', language)}
                    </span>
                  </div>
                </div>
                <ChevronDown size={16} className={`text-muted-foreground shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div className="border-t border-border bg-muted/20">
                  {comp.linkedCourses.map(course => {
                    const done = comp.completedCourses.some(c => c.id === course.id)
                    return (
                      <Link
                        key={course.id}
                        to={`/courses/${course.id}`}
                        className="flex items-center gap-3 px-4 py-2.5 border-b border-border/50 last:border-0 hover:bg-muted/40 transition-colors"
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-foreground text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          {done ? <CheckCircle size={11} /> : <Circle size={11} />}
                        </div>
                        <span className={`text-xs flex-1 font-medium ${done ? 'text-muted-foreground' : 'text-foreground'}`}>
                          {getTranslated(course, 'title', language)}
                        </span>
                        <Badge color={course.category === 'mandatory' ? 'purple' : 'blue'}>
                          {getUIText(course.category, language)}
                        </Badge>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
