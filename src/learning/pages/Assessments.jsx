// Assessment overview (concept note §6): pre-test score, post-test score,
// improvement, attempts, completion date and learning time per course.

import { Link } from 'react-router-dom'
import { ClipboardList, TrendingUp, Trophy, Clock, ChevronRight, Lock } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courses } from '../data/courses'
import { getTranslated, getUIText, formatDate, translateText } from '../lib/i18n'
import { Badge, KPICard } from '../components/ui'

export default function Assessments() {
  const { language, getCourseProgress, summary } = useLearner()

  const rows = courses
    .map(course => ({ course, p: getCourseProgress(course.id) }))
    .filter(({ p }) => p.preTest || p.postTest || p.enrolledAt)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('assessments', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{translateText('Pre-test and post-test performance across your courses', language)}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label={translateText('Average Pre-Test', language)}
          value={summary.avgPre ? `${summary.avgPre}%` : '—'}
          sub={translateText('Baseline before learning', language)}
          icon={ClipboardList}
          color="blue"
        />
        <KPICard
          label={translateText('Average Post-Test', language)}
          value={summary.avgPost ? `${summary.avgPost}%` : '—'}
          sub={translateText('After completing modules', language)}
          icon={Trophy}
          color="purple"
        />
        <KPICard
          label={translateText('Improvement', language)}
          value={summary.avgPost ? `${summary.improvement >= 0 ? '+' : ''}${summary.improvement}%` : '—'}
          sub={translateText('Post-test vs pre-test', language)}
          icon={TrendingUp}
          color="green"
        />
        <KPICard
          label={translateText('Learning Time', language)}
          value={`${summary.totalHours}h`}
          sub={translateText('Total time on platform', language)}
          icon={Clock}
          color="yellow"
        />
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="font-display font-bold text-foreground">{translateText('Course Assessments', language)}</h3>
        </div>

        {rows.length === 0 ? (
          <div className="text-center py-12 px-4">
            <ClipboardList size={28} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">{translateText('No assessments taken yet. Every course begins with a pre-test.', language)}</p>
            <Link to="/courses" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-foreground underline underline-offset-4">
              {translateText('Start a course', language)} <ChevronRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {rows.map(({ course, p }) => {
              const improvement = p.preTest && p.postTest ? p.postTest.percent - p.preTest.percent : null
              return (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className={`w-1.5 h-10 rounded-full shrink-0 ${p.completedAt ? 'bg-foreground' : 'bg-muted-foreground/40'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{getTranslated(course, 'title', language)}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge color={course.category === 'mandatory' ? 'purple' : 'blue'}>{getUIText(course.category, language)}</Badge>
                      {p.completedAt && (
                        <span className="text-xs text-muted-foreground">{getUIText('completed', language)} {formatDate(p.completedAt, language)}</span>
                      )}
                    </div>
                  </div>

                  <div className="text-center shrink-0 w-20 hidden sm:block">
                    <p className="text-xs text-muted-foreground mb-0.5">{getUIText('pre_test', language)}</p>
                    <p className="text-sm font-bold font-mono-data text-foreground">{p.preTest ? `${p.preTest.percent}%` : '—'}</p>
                    {p.preTest && <p className="text-[10px] text-muted-foreground">{p.preTest.attempts} {translateText(p.preTest.attempts === 1 ? 'attempt' : 'attempts', language)}</p>}
                  </div>

                  <div className="text-center shrink-0 w-20 hidden sm:block">
                    <p className="text-xs text-muted-foreground mb-0.5">{getUIText('post_test', language)}</p>
                    <p className="text-sm font-bold font-mono-data text-foreground">
                      {p.postTest ? `${p.postTest.percent}%` : p.preTest ? <Lock size={12} className="inline text-muted-foreground" /> : '—'}
                    </p>
                    {p.postTest && <p className="text-[10px] text-muted-foreground">{p.postTest.attempts} {translateText(p.postTest.attempts === 1 ? 'attempt' : 'attempts', language)}</p>}
                  </div>

                  <div className="text-center shrink-0 w-20">
                    <p className="text-xs text-muted-foreground mb-0.5">{translateText('Change', language)}</p>
                    {improvement !== null ? (
                      <p className={`text-sm font-bold font-mono-data ${improvement >= 0 ? 'text-foreground' : 'text-red-500'}`}>
                        {improvement >= 0 ? '+' : ''}{improvement}%
                      </p>
                    ) : <p className="text-sm text-muted-foreground">—</p>}
                  </div>

                  <div className="text-center shrink-0 w-16 hidden md:block">
                    <p className="text-xs text-muted-foreground mb-0.5">{translateText('Time', language)}</p>
                    <p className="text-sm font-mono-data text-foreground">{Math.round(p.timeMinutes)}m</p>
                  </div>

                  <ChevronRight size={15} className="text-muted-foreground shrink-0" />
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
