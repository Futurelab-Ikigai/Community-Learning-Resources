// Learner Dashboard (concept note §8): learning progress, assessment
// performance, learning analytics, competency profile, badges and
// suggested next courses — in FL LearnEasy visual language.

import { Link, useNavigate } from 'react-router-dom'
import {
  CheckCircle, Clock, Trophy, ChevronRight, Play,
  Sparkles, Target, TrendingUp, Award, BookOpen, Megaphone,
} from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courseById, mandatoryCourses } from '../data/courses'
import { badges as allBadges } from '../data/badges'
import { getTranslated, getUIText, formatDate, translateText } from '../lib/i18n'
import { Badge, ProgressBar, KPICard, SectionCard, accentClass, pillPrimary, pillOutline } from '../components/ui'

function greetingKey() {
  const h = new Date().getHours()
  if (h < 12) return 'good_morning'
  if (h < 17) return 'good_afternoon'
  return 'good_evening'
}

export default function Dashboard() {
  const { profile, language, summary, messages, recommendations, coursePercent, earnedBadges } = useLearner()
  const navigate = useNavigate()

  const firstName = profile?.name?.split(' ')[0] ?? 'Learner'
  const inProgressCourses = summary.inProgressIds.map(id => courseById[id]).filter(Boolean)
  const topCompetencies = [...summary.competencyProgress]
    .sort((a, b) => (b.unlocked ? 1 : 0) - (a.unlocked ? 1 : 0) || b.percent - a.percent)
    .slice(0, 5)
  const recentBadges = allBadges.filter(b => earnedBadges[b.code])
  const nextCourse = inProgressCourses[0] ?? recommendations[0]?.course ?? mandatoryCourses[0]

  return (
    <div className="space-y-4">
      {/* Hero */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 relative overflow-hidden bg-card border border-border rounded-[2rem] p-7 sm:p-10">
          <p className="fl-eyebrow mb-4">{formatDate(new Date(), language)}</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.02] tracking-[-0.04em] max-w-2xl lg:pr-32">
            {getUIText(greetingKey(), language)}, <span className="fl-mark">{firstName}</span>
          </h1>
          <p className="text-muted-foreground mt-5 text-base max-w-xl leading-relaxed">
            {summary.mandatoryCompleted} {translateText('of', language)} {mandatoryCourses.length} {getUIText('mandatory', language)} {translateText('courses completed', language)}
            {summary.inProgressCount > 0 && ` · ${summary.inProgressCount} ${getUIText('in_progress', language)}`}.{' '}
            {translateText('Every course you complete builds your leadership profile.', language)}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link to={nextCourse ? `/courses/${nextCourse.id}` : '/courses'} className={pillPrimary}>
              <Play size={15} fill="currentColor" /> {getUIText('continue_learning', language)}
            </Link>
            <Link to="/courses" className={pillOutline}>
              {translateText('Browse the course catalog', language)} <ChevronRight size={15} />
            </Link>
          </div>
          <div className="absolute right-8 top-8 hidden lg:grid grid-cols-2 gap-2 pointer-events-none" aria-hidden="true">
            <span className="w-11 h-11 rounded-[0.9rem] bg-[#F0D679]" />
            <span className="w-11 h-11 rounded-full bg-[#82C3FF]" />
            <span className="w-11 h-11 rounded-full bg-[#86DEB4]" />
            <span className="w-11 h-11 rounded-[0.9rem] bg-[#111111] dark:bg-[#F5F3EF]" />
          </div>
        </div>

        <div className="rounded-[2rem] bg-[#242628] text-[#F5F3EF] p-7 flex flex-col">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D0D5DB]">{translateText('Up next', language)}</p>
          {nextCourse ? (
            <Link to={`/courses/${nextCourse.id}`} className="group mt-4 flex-1 flex flex-col">
              <div className="aspect-video rounded-[1.25rem] overflow-hidden bg-[#82C3FF]">
                {(nextCourse.thumbnail ?? nextCourse.thumbnailsByLanguage?.[language]) && (
                  <img src={nextCourse.thumbnail ?? nextCourse.thumbnailsByLanguage?.[language]} alt="" className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                )}
              </div>
              <p className="font-display text-xl font-bold mt-4 leading-snug tracking-[-0.02em]">{getTranslated(nextCourse, 'title', language)}</p>
              <p className="text-sm text-[#D0D5DB] mt-1">{translateText(nextCourse.functionalArea, language)} · {nextCourse.durationMinutes} mins</p>
              <div className="mt-auto pt-5 flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-[#F0D679] rounded-full" style={{ width: `${coursePercent(nextCourse.id)}%` }} />
                </div>
                <span className="text-xs font-bold text-[#F0D679]">{coursePercent(nextCourse.id)}%</span>
              </div>
            </Link>
          ) : (
            <p className="mt-4 text-[#D0D5DB]">{translateText('You have completed everything — outstanding!', language)}</p>
          )}
        </div>
      </div>

      {/* KPI cards — learning progress + analytics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label={translateText('Courses Completed', language)}
          value={String(summary.completedCount)}
          sub={`${summary.mandatoryCompleted} ${getUIText('mandatory', language)} · ${summary.electiveCompleted} ${getUIText('elective', language)}`}
          icon={CheckCircle}
          color="green"
        />
        <KPICard
          label={translateText('Learning Hours', language)}
          value={`${summary.totalHours}h`}
          sub={`${summary.inProgressCount} ${translateText('courses in progress', language)}`}
          icon={Clock}
          color="blue"
        />
        <KPICard
          label={translateText('Score Improvement', language)}
          value={summary.avgPost ? `${summary.improvement >= 0 ? '+' : ''}${summary.improvement}%` : '—'}
          sub={summary.avgPost ? `${getUIText('pre_test', language)} ${summary.avgPre}% → ${getUIText('post_test', language)} ${summary.avgPost}%` : translateText('Take your first assessment', language)}
          icon={TrendingUp}
          color="purple"
        />
        <KPICard
          label={translateText('Competencies Unlocked', language)}
          value={String(summary.competenciesUnlocked)}
          sub={`${summary.competenciesInProgress} ${translateText('more in progress', language)}`}
          icon={Target}
          color="yellow"
        />
      </div>

      {/* Personalised messages */}
      {messages.length > 0 && (
        <SectionCard>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-6 h-6 rounded-lg bg-foreground flex items-center justify-center shadow-sm">
              <Megaphone size={12} className="text-primary-foreground" />
            </div>
            <h3 className="font-display font-bold text-foreground">{translateText('Your Highlights', language)}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {messages.slice(0, 4).map((m, i) => (
              <div key={i} className={`flex items-start gap-2.5 p-4 rounded-[1.25rem] text-sm text-[#111111] font-medium leading-snug ${['fl-accent-gold','fl-accent-sky','fl-accent-mint','fl-accent-lilac'][i % 4]}`}>
                <Sparkles size={14} className="shrink-0 mt-0.5" />
                {m}
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Continue learning + mandatory path */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard
          title={getUIText('continue_learning', language)}
          className="lg:col-span-2"
          action={
            <Link to="/courses" className="text-xs text-foreground font-bold underline-offset-4 hover:underline flex items-center gap-1">
              {translateText('View all', language)} <ChevronRight size={12} />
            </Link>
          }
        >
          {inProgressCourses.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen size={28} className="mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">{translateText('No courses in progress yet.', language)}</p>
              <Link to="/courses" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-foreground underline underline-offset-4">
                {translateText('Browse the course catalog', language)} <ChevronRight size={13} />
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {inProgressCourses.slice(0, 4).map(course => (
                <div
                  key={course.id}
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/60 transition-colors cursor-pointer group"
                >
                  <div className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center overflow-hidden ${accentClass[course.category === 'mandatory' ? 'purple' : 'blue']}`}>
                    {course.thumbnail ? (
                      <img src={course.thumbnail} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                    ) : (
                      <BookOpen size={18} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{getTranslated(course, 'title', language)}</p>
                    <p className="text-xs text-muted-foreground">{translateText(course.functionalArea, language)} · {course.durationMinutes} mins</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <ProgressBar value={coursePercent(course.id)} />
                      <span className="text-xs font-semibold text-muted-foreground shrink-0">{coursePercent(course.id)}%</span>
                    </div>
                  </div>
                  <div className="shrink-0 w-8 h-8 rounded-full fl-accent-blue flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={13} fill="currentColor" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title={translateText('Mandatory Path', language)} subtitle={`${summary.mandatoryCompleted} ${translateText('of', language)} ${mandatoryCourses.length} ${translateText('foundation courses', language)}`}>
          <div className="mb-4">
            <ProgressBar value={(summary.mandatoryCompleted / mandatoryCourses.length) * 100} />
          </div>
          <div className="space-y-1.5 max-h-56 overflow-y-auto scrollbar-hide pr-1">
            {mandatoryCourses.map(course => {
              const done = summary.completedIds.includes(course.id)
              return (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="flex items-center gap-2.5 py-1.5 px-1 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-foreground text-primary-foreground' : 'border-2 border-border'}`}>
                    {done && <CheckCircle size={10} />}
                  </div>
                  <span className={`text-xs leading-snug truncate ${done ? 'text-muted-foreground line-through' : 'text-foreground font-medium'}`}>
                    {getTranslated(course, 'title', language)}
                  </span>
                </Link>
              )
            })}
          </div>
        </SectionCard>
      </div>

      {/* Competency profile + recommendations + badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard
          title={getUIText('competency_profile', language)}
          subtitle={translateText('Capabilities you are building', language)}
          action={
            <Link to="/competencies" className="text-xs text-foreground font-bold underline-offset-4 hover:underline flex items-center gap-1">
              {translateText('Full profile', language)} <ChevronRight size={12} />
            </Link>
          }
        >
          <div className="space-y-3">
            {topCompetencies.map(comp => (
              <div key={comp.code}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-xs font-semibold text-foreground truncate">{getTranslated(comp, 'name', language)}</span>
                    {comp.unlocked && <Award size={11} className="text-foreground shrink-0" />}
                  </div>
                  <span className="text-xs text-muted-foreground font-mono-data shrink-0">
                    {comp.completedCount}/{comp.totalCount}
                  </span>
                </div>
                <ProgressBar value={comp.percent} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={getUIText('suggested_courses', language)} subtitle={getUIText('suggested_courses_sub', language)}>
          <div className="space-y-2.5">
            {recommendations.length === 0 && (
              <p className="text-sm text-muted-foreground py-4 text-center">{translateText('You have completed everything — outstanding!', language)}</p>
            )}
            {recommendations.map(({ course, reason }) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="block p-3 rounded-[1.125rem] border border-border hover:border-foreground/10 hover:bg-[#86DEB4]/25 hover:shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group"
              >
                <p className="text-xs font-bold text-foreground leading-snug mb-1">{getTranslated(course, 'title', language)}</p>
                <p className="text-xs text-muted-foreground leading-snug mb-2">{reason}</p>
                <div className="flex items-center justify-between">
                  <Badge color={course.category === 'mandatory' ? 'purple' : 'blue'}>
                    {getUIText(course.category, language)}
                  </Badge>
                  <ChevronRight size={12} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title={getUIText('badges', language)}
          subtitle={`${recentBadges.length} ${translateText('of', language)} ${allBadges.length} ${translateText('earned', language)}`}
          action={
            <Trophy size={15} className="text-muted-foreground" />
          }
        >
          <div className="grid grid-cols-2 gap-2.5">
            {allBadges.map(badge => {
              const earned = Boolean(earnedBadges[badge.code])
              return (
                <div
                  key={badge.code}
                  className={`p-3 rounded-[1.125rem] border text-center transition-all ${earned ? 'border-foreground/10 bg-card shadow-sm' : 'border-border opacity-45'}`}
                >
                  <div className={`w-9 h-9 rounded-xl mx-auto mb-1.5 flex items-center justify-center ${earned ? accentClass[badge.accent] : 'bg-muted text-muted-foreground'}`}>
                    <Trophy size={15} />
                  </div>
                  <p className="text-[11px] font-bold text-foreground leading-tight">{getTranslated(badge, 'name', language)}</p>
                </div>
              )
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
