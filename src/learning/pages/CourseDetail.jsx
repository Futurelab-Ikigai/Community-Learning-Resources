// Single course page implementing the standard 30-minute course structure:
// Objective → Competency → Pre-Test → Video → Post-Test →
// Additional Reading → Certificate.

import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ChevronRight, CheckCircle, Circle, Lock, Play, Clock, Target,
  Video, FileText, Headphones, PenLine, ClipboardList, Award,
  Download, X,
  ExternalLink,
} from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courseById } from '../data/courses'
import { competencyByCode } from '../data/competencies'
import { getTranslated, getUIText, formatUIText, translateText } from '../lib/i18n'
import { lockCourseFlow } from '../lib/demoMode'
import { languageNames } from '../lib/branding'
import { Badge, ProgressBar } from '../components/ui'
import AssessmentPlayer from '../components/AssessmentPlayer'

const moduleIcons = { video: Video, reading: FileText, podcast: Headphones, activity: PenLine }
const resourceIcons = { doc: FileText, audio: Headphones, video: Video, activity: PenLine }
const resourceKindKeys = { doc: 'document', audio: 'audio_lesson', video: 'video', activity: 'activity', reading: 'additional_reading' }

function scrollToStep(id) {
  const el = typeof document !== 'undefined' ? document.getElementById(id) : null
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('ring-2', 'ring-primary')
    setTimeout(() => el.classList.remove('ring-2', 'ring-primary'), 1600)
  }
}

function LocalizedObjectives({ resource, fallback }) {
  const [payload, setPayload] = useState(null)

  useEffect(() => {
    let active = true
    setPayload(null)
    if (!resource?.contentHref) return () => { active = false }
    fetch(resource.contentHref)
      .then(response => response.ok ? response.json() : Promise.reject(new Error('Objectives unavailable')))
      .then(data => { if (active) setPayload(data) })
      .catch(() => { if (active) setPayload(null) })
    return () => { active = false }
  }, [resource?.contentHref])

  if (!payload?.objectives?.length) {
    return <p className="text-sm text-muted-foreground leading-relaxed">{fallback}</p>
  }

  return (
    <ul className="space-y-2.5">
      {payload.objectives.map((objective, index) => (
        <li key={`${index}-${objective}`} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
          <CheckCircle size={14} className="mt-1 shrink-0 text-primary" />
          <span>{objective}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    language, getCourseProgress, coursePercent, enrollCourse,
    completeModule, summary,
  } = useLearner()
  const [mode, setMode] = useState('overview') // overview | pre | post
  const [activeResource, setActiveResource] = useState(null)

  const course = courseById[id]
  if (!course) {
    return (
      <div className="text-center py-16">
        <p className="text-sm text-muted-foreground">{getUIText('course_not_found', language)}</p>
        <Link to="/courses" className="text-sm font-bold text-foreground underline underline-offset-4 mt-2 inline-block">{getUIText('back_to_courses', language)}</Link>
      </div>
    )
  }

  const progress = getCourseProgress(course.id)
  const preTaken = Boolean(progress.preTest)
  const modulesDone = progress.modulesDone.length
  const videoDone = progress.modulesDone.includes(course.modules[0]?.id)
  const additionalReadingDone = progress.modulesDone.includes(course.modules[1]?.id)
  const allModulesDone = videoDone && additionalReadingDone
  const postPassed = Boolean(progress.postTest && progress.postTest.percent >= course.postTest.passPercent)
  const completed = Boolean(progress.completedAt)
  const pct = coursePercent(course.id)
  const accent = course.category === 'mandatory' ? 'fl-accent-purple' : 'fl-accent-blue'

  // Competencies this course just contributed to.
  const linkedCompetencies = course.competencies.map(code => {
    const comp = summary.competencyProgress.find(c => c.code === code)
    return comp ?? competencyByCode[code]
  })

  const hasLanguageCatalog = Object.keys(course.resourcesByLanguage ?? {}).length > 0
  const languageResources = course.resourcesByLanguage?.[language] ?? []
  const courseOverviewResource = languageResources.find(resource => resource.role === 'overview')
  const languageVideoResources = languageResources.filter(resource => resource.kind === 'video')
  // The demo courses do not yet have a video in every interface language.
  // Keep documents language-matched, but show an available uploaded video so
  // the Video step always has a working play action.
  const fallbackVideoResource = [
    language,
    'hi',
    'gu',
    'or',
    'te',
    'as',
    'en',
  ]
    .flatMap(resourceLanguage => course.resourcesByLanguage?.[resourceLanguage] ?? [])
    .find(resource => resource.kind === 'video')
  // Additional reading (SLM + podcast) follows the same rule as the video: use
  // the learner's language, otherwise the first language that has any, so the
  // step is never empty (e.g. mandatory courses in English, electives in Assamese).
  const isReadingResource = resource => resource.role === 'reading' || resource.kind === 'audio'
  const readingLanguage = [language, 'hi', 'gu', 'or', 'te', 'as', 'en']
    .find(resourceLanguage => (course.resourcesByLanguage?.[resourceLanguage] ?? []).some(isReadingResource))
  const readingResources = (course.resourcesByLanguage?.[readingLanguage] ?? []).filter(isReadingResource)
  const readingFromOtherLanguage = Boolean(readingLanguage) && readingLanguage !== language
  const modulesForDisplay = course.modules.map((mod, moduleIndex) => {
    if (!languageResources.length) {
      if (moduleIndex === 0 && fallbackVideoResource) {
        return { ...mod, resources: [fallbackVideoResource] }
      }
      if (moduleIndex === 1 && readingResources.length) {
        return { ...mod, resources: readingResources }
      }
      return hasLanguageCatalog ? { ...mod, resources: [] } : mod
    }
    const resources = moduleIndex === 0
      ? languageVideoResources.length
        ? languageVideoResources
        : fallbackVideoResource
          ? [fallbackVideoResource]
          : []
      : readingResources
    return { ...mod, resources }
  })

  if (mode === 'pre' || mode === 'post') {
    return (
      <AssessmentPlayer
        course={course}
        kind={mode}
        onExit={() => setMode('overview')}
        onFinished={() => setMode('overview')}
      />
    )
  }

  const videoLocked = lockCourseFlow && !preTaken
  const postLocked = lockCourseFlow && !videoDone
  const readingLocked = lockCourseFlow && !postPassed

  // Advance the learner to the next incomplete step. Assessment steps open the
  // player; inline steps (video / reading) scroll their section into view.
  const goToNextStep = () => {
    enrollCourse(course.id)
    if (!preTaken) { setMode('pre'); return }
    if (!videoDone) { scrollToStep('course-step-video'); return }
    if (!postPassed) { setMode('post'); return }
    if (!additionalReadingDone) { scrollToStep('course-step-reading'); return }
    scrollToStep('course-step-certificate')
  }

  const journeySteps = [
    { label: getUIText('objective', language), done: true, current: false },
    { label: getUIText('competency', language), done: true, current: false },
    { label: getUIText('pre_test', language), done: preTaken, current: !preTaken },
    { label: getUIText('video', language), done: videoDone, current: !videoLocked && !videoDone && preTaken },
    { label: getUIText('post_test', language), done: postPassed, current: !postLocked && !postPassed && videoDone },
    { label: getUIText('additional_reading', language), done: additionalReadingDone, current: !readingLocked && !additionalReadingDone && postPassed },
    { label: getUIText('certificate', language), done: completed, current: allModulesDone && postPassed && !completed },
  ]

  const renderModule = (mod, stepNumber, locked) => {
    if (!mod) return null
    const Icon = moduleIcons[mod.type] ?? FileText
    const done = progress.modulesDone.includes(mod.id)
    return (
      <div key={mod.id} className={`bg-card border border-border rounded-xl p-4 flex items-center gap-3 ${locked ? 'opacity-55' : ''}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
          done ? 'bg-foreground text-primary-foreground' : 'bg-muted text-muted-foreground'
        }`}>
          {done ? <CheckCircle size={14} /> : stepNumber}
        </div>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 fl-accent-green">
          <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground leading-snug">{getTranslated(mod, 'title', language)}</p>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{getTranslated(mod, 'summary', language)}</p>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono-data">{mod.durationMin} {getUIText('minutes_short', language)} · {getUIText(resourceKindKeys[mod.type] ?? mod.type, language)}</p>
        </div>
        <div className="shrink-0 flex flex-row flex-wrap items-center justify-end gap-2 max-w-sm">
          {Array.isArray(mod.resources) && mod.resources.map(resource => {
            const ResourceIcon = resourceIcons[resource.kind] ?? FileText
            return (
              <button
                key={resource.id ?? resource.href}
                type="button"
                onClick={() => setActiveResource(resource)}
                disabled={locked}
                className="inline-flex items-center justify-center gap-1.5 min-w-28 px-3 py-1.5 rounded-full bg-accent hover:bg-muted text-xs font-bold text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ResourceIcon size={12} />
                <span>{resource.kind === 'doc'
                  ? getUIText('learning_content', language)
                  : resource.kind === 'audio'
                    ? getUIText('play_podcast', language)
                    : getUIText('play_video', language)}</span>
              </button>
            )
          })}
          <button
            onClick={() => !locked && !done && completeModule(course.id, mod.id, mod.durationMin)}
            disabled={locked || done}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              done ? 'bg-muted text-muted-foreground' :
              locked ? 'bg-muted text-muted-foreground cursor-not-allowed' :
              'bg-primary text-primary-foreground hover:opacity-90 shadow-sm'
            }`}
          >
            {done ? `✓ ${getUIText('done', language)}` : locked ? <Lock size={12} /> : getUIText('mark_complete', language)}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <button onClick={() => navigate('/courses')} className="hover:text-foreground transition-colors font-medium">
          {getUIText('courses', language)}
        </button>
        <ChevronRight size={12} />
        <span className="text-foreground font-semibold truncate">{getTranslated(course, 'title', language)}</span>
      </div>

      {/* Hero */}
      <div className={`relative rounded-[2rem] overflow-hidden p-3 ${accent}`}>
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-4 items-stretch">
          <div className="p-5 sm:p-7 flex flex-col">
            <div className="flex items-center gap-2 mb-5">
              <Badge color="gray">{getUIText(course.category, language)}</Badge>
              <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/70 text-[#111111]">{translateText(course.functionalArea, language)}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mb-3 leading-[1.05] tracking-[-0.035em]">
              {getTranslated(course, 'title', language)}
            </h1>
            <p className="text-[15px] text-[#111111]/80 leading-relaxed mb-5">{getTranslated(course, 'description', language)}</p>
            <div className="mt-auto flex items-center gap-2 text-sm text-[#111111] flex-wrap font-bold">
              <span className="flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5"><Clock size={13} /> {course.durationMinutes} {getUIText('minutes_short', language)}</span>
              <span className="flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5"><Video size={13} /> {course.modules.length} {getUIText('modules', language)}</span>
              <span className="flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5 text-xs">{course.code}</span>
            </div>
          </div>
          {(course.thumbnail ?? course.thumbnailsByLanguage?.[language]) && (
            <div className="rounded-[1.5rem] overflow-hidden min-h-48 bg-white/40">
              <img src={course.thumbnail ?? course.thumbnailsByLanguage?.[language]} alt="" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>

      {/* Progress + continue */}
      <div className="bg-card border border-border rounded-[1.5rem] p-5 flex items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-foreground">
              {completed ? `${getUIText('completed', language)} ✓` : formatUIText('your_progress_modules', language, { done: modulesDone, total: course.modules.length })}
            </span>
            <span className="text-sm font-bold text-primary">{pct}%</span>
          </div>
          <ProgressBar value={pct} />
        </div>
        {!completed && (
          <button
            onClick={goToNextStep}
            className="shrink-0 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-sm"
          >
            <Play size={13} fill="currentColor" />
            {!preTaken
              ? formatUIText('start_test', language, { test: getUIText('pre_test', language) })
              : !videoDone
                ? getUIText('watch_video', language)
                : !postPassed
                  ? formatUIText('take_test', language, { test: getUIText('post_test', language) })
                  : getUIText('continue_btn', language)}
          </button>
        )}
        {completed && (
          <Link to="/certificates" className="shrink-0 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-sm">
            <Award size={14} /> {getUIText('view_certificate', language)}
          </Link>
        )}
      </div>

      {/* About the course */}
      <section
        aria-labelledby="about-course-heading"
        className="bg-card border border-border rounded-2xl p-5 shadow-sm"
      >
        <div className="flex items-center gap-2 mb-2">
          <FileText size={15} className="text-muted-foreground" />
          <h2 id="about-course-heading" className="font-display font-bold text-foreground">
            {getUIText('about_course', language)}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {getTranslated(course, 'description', language)}
        </p>
      </section>

      {/* 1. Objective */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <Target size={15} className="text-muted-foreground" />
          <h3 className="font-display font-bold text-foreground">1. {getUIText('objective', language)}</h3>
        </div>
        <LocalizedObjectives
          resource={courseOverviewResource}
          fallback={getTranslated(course, 'description', language)}
        />
      </div>

      {/* 2. Competency */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Award size={15} className="text-muted-foreground" />
          <h3 className="font-display font-bold text-foreground">2. {getUIText('competency_you_will_achieve', language)}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {linkedCompetencies.map(comp => (
            <span key={comp.code} className="rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-foreground">
              {getTranslated(comp, 'name', language)}
            </span>
          ))}
        </div>
      </div>

      {/* Learning journey stepper */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <h3 className="font-display font-bold text-foreground mb-4">{getUIText('learning_journey', language)}</h3>
        <div className="flex items-center gap-0">
          {journeySteps.map((step, i) => (
            <div key={step.label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5 min-w-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  step.done ? 'bg-foreground text-primary-foreground' :
                  step.current ? 'bg-primary text-primary-foreground ring-4 ring-accent' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {step.done ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span className={`text-[10px] font-semibold text-center leading-tight ${step.done || step.current ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {step.label}
                </span>
              </div>
              {i < journeySteps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1.5 mb-5 rounded ${step.done ? 'bg-foreground' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Pre-test */}
      <div>
        {[
          { kind: 'pre', test: progress.preTest, locked: false, label: getUIText('pre_test', language), sub: getUIText('baseline_check', language) },
        ].map(({ kind, test, locked, label, sub }) => (
          <div key={kind} className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${kind === 'pre' ? 'fl-accent-blue' : 'fl-accent-purple'}`}>
                  <ClipboardList size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">3. {label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </div>
              {test && <span className="font-display text-xl font-bold text-foreground font-mono-data">{test.percent}%</span>}
            </div>
            {test && (
              <p className="text-xs text-muted-foreground mb-3">
                {formatUIText('assessment_result', language, {
                  score: test.score,
                  total: test.total,
                  attempts: test.attempts,
                  best: test.bestPercent,
                })}
              </p>
            )}
            <button
              onClick={() => { enrollCourse(course.id); setMode(kind) }}
              disabled={locked}
              className={`w-full py-2 rounded-full text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                locked ? 'bg-muted text-muted-foreground cursor-not-allowed' :
                test ? 'bg-muted hover:bg-accent text-foreground' :
                'bg-primary text-primary-foreground hover:opacity-90 shadow-sm'
              }`}
            >
              {locked ? <><Lock size={11} /> {translateText('Complete all modules first', language)}</> : test ? translateText('Retake', language) : `${translateText('Start', language)} →`}
            </button>
          </div>
        ))}
      </div>

      {/* 4. Video */}
      <div id="course-step-video" className="space-y-2 rounded-2xl transition-shadow scroll-mt-24">
        <h3 className="font-display font-bold text-foreground px-1">4. {getUIText('video', language)}</h3>
        {videoLocked && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl fl-accent-yellow text-sm">
            <Lock size={14} className="shrink-0" />
            {translateText('Take the pre-test first — it unlocks the learning modules and records your baseline score.', language)}
          </div>
        )}
        {renderModule(modulesForDisplay[0], 4, videoLocked)}
      </div>

      {/* 5. Post-test */}
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center fl-accent-purple"><ClipboardList size={16} /></div>
            <div>
              <p className="text-sm font-bold text-foreground">5. {getUIText('post_test', language)}</p>
              <p className="text-xs text-muted-foreground">{formatUIText('pass_to_complete', language, { percent: course.postTest.passPercent })}</p>
            </div>
          </div>
          {progress.postTest && <span className="font-display text-xl font-bold text-foreground font-mono-data">{progress.postTest.percent}%</span>}
        </div>
        <button
          onClick={() => { enrollCourse(course.id); setMode('post') }}
          disabled={postLocked}
          className={`w-full py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 ${postLocked ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:opacity-90 shadow-sm'}`}
        >
          {postLocked ? <><Lock size={11} /> {getUIText('complete_video_first', language)}</> : progress.postTest ? translateText('Retake', language) : `${translateText('Start', language)} →`}
        </button>
      </div>

      {/* 6. Additional reading */}
      <div id="course-step-reading" className="space-y-2 rounded-2xl transition-shadow scroll-mt-24">
        <h3 className="font-display font-bold text-foreground px-1">6. {getUIText('additional_reading', language)}</h3>
        {readingLocked && <div className="flex items-center gap-2.5 p-3.5 rounded-xl fl-accent-yellow text-sm"><Lock size={14} />{getUIText('unlock_additional_reading', language)}</div>}
        {!readingLocked && readingFromOtherLanguage && (
          <p className="text-xs text-muted-foreground px-1">
            {formatUIText('reading_other_language', language, { language: languageNames[readingLanguage]?.native ?? readingLanguage })}
          </p>
        )}
        {!readingLocked && hasLanguageCatalog && !readingResources.length && (
          <p className="text-xs text-muted-foreground px-1">{getUIText('no_additional_reading', language)}</p>
        )}
        {renderModule(modulesForDisplay[1], 6, readingLocked)}
      </div>

      {/* 7. Certificate */}
      <div id="course-step-certificate" className={`bg-card border border-border rounded-2xl p-5 shadow-sm scroll-mt-24 transition-shadow ${!completed && lockCourseFlow ? 'opacity-70' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl fl-accent-green flex items-center justify-center"><Award size={18} /></div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-foreground">7. {getUIText('certificate', language)}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{completed ? getUIText('certificate_ready', language) : getUIText('complete_flow_for_certificate', language)}</p>
          </div>
          {completed || !lockCourseFlow ? (
            <Link to="/certificates" className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold">
              <Award size={13} className="inline mr-1.5" />{getUIText('view_certificate', language)}
            </Link>
          ) : (
            <Lock size={16} className="text-muted-foreground" />
          )}
        </div>
      </div>

      {activeResource && (
        <ResourceViewer
          resource={activeResource}
          language={language}
          onClose={() => setActiveResource(null)}
        />
      )}
    </div>
  )
}

function ResourceViewer({ resource, language, onClose }) {
  const title = translateText(resource.label, language)
  const src = resource.viewerHref || resource.href
  const [documentContent, setDocumentContent] = useState(null)
  const activityStorageKey = `clr-activity-${resource.id}`
  const [activityPlan, setActivityPlan] = useState(() => resource.kind === 'activity' ? localStorage.getItem(activityStorageKey) ?? '' : '')
  const [activitySaved, setActivitySaved] = useState(false)

  useEffect(() => {
    let active = true
    setDocumentContent(null)
    if (!resource.contentHref) return () => { active = false }
    fetch(resource.contentHref)
      .then(response => response.ok ? response.json() : Promise.reject(new Error('Content unavailable')))
      .then(payload => { if (active) setDocumentContent(payload) })
      .catch(() => { if (active) setDocumentContent({ content: getUIText('content_load_failed', language) }) })
    return () => { active = false }
  }, [resource])

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col">
        <div className="h-14 border-b border-border flex items-center gap-3 px-4 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center shrink-0">
            {resource.kind === 'video' ? <Video size={16} /> : resource.kind === 'audio' ? <Headphones size={16} /> : resource.kind === 'activity' ? <PenLine size={16} /> : <FileText size={16} />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-foreground truncate">{title}</p>
            <p className="text-xs text-muted-foreground">{getUIText(resourceKindKeys[resource.kind] ?? resource.kind, language)}</p>
          </div>
          {(resource.kind === 'audio' || (resource.kind === 'doc' && !resource.contentHref)) && (
            <a
              href={resource.href}
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Download size={12} />
              {translateText('Download', language)}
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center transition-colors"
            aria-label={translateText('Close', language)}
          >
            <X size={17} className="text-muted-foreground" />
          </button>
        </div>

        <div className="flex-1 min-h-0 bg-background">
          {resource.kind === 'video' && (
            resource.external ? (
              <div className="relative h-[calc(92vh-3.5rem)] bg-black">
                <iframe title={title} src={src} className="w-full h-full border-0" allow="autoplay; fullscreen" allowFullScreen />
                <a href={resource.href} target="_blank" rel="noreferrer" className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-2 text-xs font-bold text-foreground shadow-lg backdrop-blur hover:bg-card">
                  <ExternalLink size={13} /> {resource.href.includes('youtu')
                    ? translateText('Open on YouTube', language)
                    : getUIText('open_in_drive', language)}
                </a>
              </div>
            ) : (
              <div className="w-full bg-black">
                <video
                  src={src}
                  className="w-full aspect-video bg-black"
                  controls
                  playsInline
                >
                  {translateText('Your browser does not support video playback.', language)}
                </video>
              </div>
            )
          )}

          {resource.kind === 'audio' && (
            <div className="p-6 sm:p-8">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl fl-accent-purple flex items-center justify-center">
                    <Headphones size={22} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{getUIText('audio_lesson', language)}</p>
                  </div>
                </div>
                <audio controls className="w-full" src={src}>
                  {translateText('Your browser does not support audio playback.', language)}
                </audio>
              </div>
            </div>
          )}

          {resource.kind === 'activity' && (
            <div className="h-[calc(92vh-3.5rem)] overflow-y-auto p-6 sm:p-10">
              <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="w-12 h-12 rounded-2xl fl-accent-pink flex items-center justify-center mb-4">
                  <PenLine size={22} />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{getUIText('action_plan_prompt', language)}</p>
                <textarea
                  value={activityPlan}
                  onChange={event => { setActivityPlan(event.target.value); setActivitySaved(false) }}
                  className="mt-5 w-full min-h-56 rounded-xl border border-border bg-input-background p-4 text-sm leading-6 focus:outline-none focus:ring-2 focus:ring-[#F0D679] resize-y"
                />
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.setItem(activityStorageKey, activityPlan)
                      setActivitySaved(true)
                    }}
                    disabled={!activityPlan.trim()}
                    className="px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 disabled:opacity-40"
                  >
                    {getUIText('save_plan', language)}
                  </button>
                  {activitySaved && <span className="text-sm font-semibold text-muted-foreground">✓ {getUIText('plan_saved', language)}</span>}
                </div>
              </div>
            </div>
          )}

          {resource.kind === 'doc' && (
            resource.contentHref ? (
              <div className="h-[calc(92vh-3.5rem)] overflow-y-auto bg-white px-6 py-7 sm:px-12 sm:py-10">
                <article className="max-w-3xl mx-auto">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{getUIText('learning_content', language)}</p>
                  <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em] mb-6">{documentContent?.title ?? title}</h1>
                  <div className="whitespace-pre-wrap text-[15px] leading-7 text-foreground/85">
                    {documentContent?.content ?? getUIText('loading_content', language)}
                  </div>
                </article>
              </div>
            ) : src.startsWith('http') ? (
              <div className="relative h-[calc(92vh-3.5rem)] bg-white">
                <iframe title={title} src={src} className="w-full h-full border-0 bg-white" />
                <a href={resource.viewerHref || resource.href} target="_blank" rel="noreferrer" className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-2 text-xs font-bold text-foreground shadow-lg backdrop-blur hover:bg-card">
                  <ExternalLink size={13} /> {getUIText('open_in_drive', language)}
                </a>
              </div>
            ) : (
              <iframe
                title={title}
                src={src}
                className="w-full h-[calc(92vh-3.5rem)] border-0 bg-white"
              />
            )
          )}
        </div>
      </div>
    </div>
  )
}
