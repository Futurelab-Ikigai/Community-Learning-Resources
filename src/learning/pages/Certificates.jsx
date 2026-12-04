// Certificate Center: individual course certificates plus the programme
// completion certificate (earned after all 14 mandatory courses).
// Every certificate, including the sample, is drawn on the programme's
// certificate design with the signed-in learner's name and downloads as PNG.

import { useEffect, useState } from 'react'
import { Award, Download, GraduationCap, Target, Lock } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courses, mandatoryCourses } from '../data/courses'
import { branding } from '../lib/branding'
import { getTranslated, getUIText, formatDate, translateText } from '../lib/i18n'
import { certificateDate, downloadBlob, renderCertificate } from '../lib/certificateImage'
import { Badge, ProgressBar, KPICard } from '../components/ui'

const PROGRAMME_TITLE = 'Community Learning Resource — Programme Completion'
const programmeHours = mandatoryCourses.reduce((total, course) => total + (course.hours ?? 0), 0)

function fileSafe(text) {
  return String(text).trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'learner'
}

export default function Certificates() {
  const { profile, language, summary, getCourseProgress, coursePercent } = useLearner()

  const learnerName = profile?.name?.trim() || 'Learner'
  const earned = courses.filter(c => getCourseProgress(c.id).completedAt)
  const inProgress = courses.filter(c => {
    const p = getCourseProgress(c.id)
    return !p.completedAt && (p.enrolledAt || p.preTest || p.modulesDone.length > 0)
  })
  const programmeEarned = summary.programmeComplete
  const mandatoryPct = Math.round((summary.mandatoryCompleted / mandatoryCourses.length) * 100)

  const credentialId = code => `CLR-${code}-${(profile?.registeredAt ?? '2026').slice(2, 4)}${String(Math.abs(hashCode(learnerName + code)) % 10000).padStart(4, '0')}`

  const programmeDetails = {
    learnerName,
    title: PROGRAMME_TITLE,
    hours: programmeHours,
    date: certificateDate(),
    credentialId: credentialId('PROGRAMME'),
  }
  const sampleCourse = inProgress[0] ?? mandatoryCourses[0]
  const courseDetails = (course, completedAt) => ({
    learnerName,
    title: course.title_en,
    hours: course.hours,
    date: certificateDate(completedAt),
    credentialId: credentialId(course.code),
  })

  // The page shows the programme certificate with the learner's own name.
  const [preview, setPreview] = useState(null)
  const previewKey = JSON.stringify(programmeDetails)
  useEffect(() => {
    let url
    let cancelled = false
    renderCertificate(JSON.parse(previewKey))
      .then(blob => {
        if (cancelled) return
        url = URL.createObjectURL(blob)
        setPreview(url)
      })
      .catch(() => setPreview(null))
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [previewKey])

  const [busy, setBusy] = useState(null)
  async function download(key, details, filename) {
    setBusy(key)
    try {
      downloadBlob(await renderCertificate(details), `${filename}-${fileSafe(learnerName)}.png`)
    } catch {
      window.alert(translateText('Could not create the certificate. Please check your connection and try again.', language))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('certificates', language)}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{translateText('Your earned credentials and certification progress', language)}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label={translateText('Course Certificates', language)} value={String(earned.length)} sub={`${translateText('of', language)} ${courses.length} ${translateText('courses', language)}`} icon={Award} color="green" />
        <KPICard label={getUIText('in_progress', language)} value={String(inProgress.length)} sub={translateText('Courses underway', language)} icon={Target} color="blue" />
        <KPICard label={translateText('Mandatory Path', language)} value={`${mandatoryPct}%`} sub={`${summary.mandatoryCompleted} ${translateText('of', language)} ${mandatoryCourses.length} ${translateText('complete', language)}`} icon={GraduationCap} color="purple" />
        <KPICard label={translateText('Programme Certificate', language)} value={programmeEarned ? translateText('Earned', language) : translateText('Locked', language)} sub={programmeEarned ? translateText('Congratulations!', language) : `${summary.mandatoryRemaining} ${getUIText('mandatory', language)} ${translateText('courses left', language)}`} icon={programmeEarned ? Award : Lock} color="yellow" />
      </div>

      {/* Programme certificate */}
      <div className="bg-card border border-border rounded-[2rem] overflow-hidden p-2">
        <div className="relative bg-[#EBEDF0] rounded-[1.5rem] overflow-hidden">
          <img
            src={preview ?? 'data:image/gif;base64,R0lGODlhAQABAAAAACw='}
            alt={translateText('Sample course completion certificate', language)}
            className={`block w-full h-auto aspect-[1600/1130] object-contain transition-opacity duration-500 ${preview ? '' : 'opacity-0'}`}
            decoding="async"
          />
          {programmeEarned && <div className="absolute top-3 right-3"><Badge color="green">✓ {translateText('Earned', language)}</Badge></div>}
        </div>
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-foreground">{translateText('Programme Completion Certificate', language)}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {programmeEarned
                ? `${translateText('Awarded for completing all', language)} ${mandatoryCourses.length} ${getUIText('mandatory', language)} ${translateText('foundation courses', language)}`
                : `${translateText('Complete all', language)} ${mandatoryCourses.length} ${getUIText('mandatory', language)} ${translateText('courses to earn programme certification', language)}`}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            {!programmeEarned && (
              <button
                onClick={() => download('programme-sample', programmeDetails, 'community-learning-sample-certificate')}
                disabled={busy !== null}
                className="flex items-center gap-2 border border-border bg-card text-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:bg-muted transition-colors shadow-sm disabled:opacity-60"
              >
                <Download size={14} /> {translateText('Download Sample', language)}
              </button>
            )}
            {programmeEarned && (
              <button
                onClick={() => download('programme', programmeDetails, 'community-learning-programme-certificate')}
                disabled={busy !== null}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-sm disabled:opacity-60"
              >
                <Download size={14} /> {translateText('Download', language)}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course certificates */}
      <h3 className="font-display font-bold text-foreground px-1">{translateText('Course Certificates', language)}</h3>
      {earned.length === 0 && (
        <div className="bg-card border border-border rounded-[1.5rem] p-10 text-center">
          <Award size={28} className="mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground mb-4">{translateText('Complete a course — pre-test, modules and post-test — to earn your first certificate.', language)}</p>
          <button
            onClick={() => download('course-sample', courseDetails(sampleCourse), `sample-certificate-${sampleCourse.code.toLowerCase()}`)}
            disabled={busy !== null}
            className="inline-flex items-center gap-2 border border-border bg-card text-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:bg-muted transition-colors shadow-sm disabled:opacity-60"
          >
            <Download size={14} /> {translateText('Download Sample Course Certificate', language)}
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {earned.map((course, idx) => {
          const p = getCourseProgress(course.id)
          const cid = credentialId(course.code)
          return (
            <div key={course.id} className="bg-card border border-border rounded-[1.5rem] overflow-hidden fl-lift">
              <div className={`relative h-44 m-2 rounded-[1.1rem] flex flex-col items-center justify-center p-6 text-[#111111] ${['fl-accent-gold', 'fl-accent-sky', 'fl-accent-mint', 'fl-accent-lilac'][idx % 4]}`}>
                <div className="w-12 h-12 rounded-full bg-white/70 flex items-center justify-center mb-2.5">
                  <Award size={22} strokeWidth={1.75} />
                </div>
                <p className="font-display font-bold text-center leading-snug text-base tracking-[-0.02em] px-4">
                  {getTranslated(course, 'title', language)}
                </p>
                <p className="text-[#111111]/70 text-[10px] uppercase tracking-[0.12em] mt-1.5 font-bold">{branding.platformName}</p>
                <div className="absolute top-3 right-3"><Badge color="green">✓ {translateText('Earned', language)}</Badge></div>
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{getTranslated(course, 'title', language)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{translateText('Issued', language)} {formatDate(p.completedAt, language)}</p>
                  <p className="text-xs font-mono-data text-muted-foreground mt-0.5">{cid}</p>
                </div>
                <button
                  onClick={() => download(course.code, courseDetails(course, p.completedAt), `certificate-${course.code.toLowerCase()}`)}
                  disabled={busy !== null}
                  aria-label={translateText('Download', language)}
                  className="shrink-0 w-10 h-10 rounded-full border border-border hover:bg-muted hover:border-primary/30 transition-all flex items-center justify-center disabled:opacity-60"
                >
                  <Download size={14} className="text-muted-foreground" />
                </button>
              </div>
            </div>
          )
        })}

        {inProgress.map(course => (
          <div key={course.id} className="bg-card border border-border rounded-[1.5rem] overflow-hidden">
            <div className="relative h-44 m-2 rounded-[1.1rem] bg-[#242628] flex flex-col items-center justify-center p-6">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-2.5 border border-white/20">
                <Lock size={20} className="text-white/80" />
              </div>
              <p className="font-display text-white font-bold text-center leading-snug text-sm px-4">
                {getTranslated(course, 'title', language)}
              </p>
              <div className="mt-3 w-36">
                <div className="flex justify-between text-white/70 text-xs mb-1.5 font-medium">
                  <span>{getUIText('progress', language)}</span><span>{coursePercent(course.id)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F0D679] rounded-full" style={{ width: `${coursePercent(course.id)}%` }} />
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-bold text-foreground truncate">{getTranslated(course, 'title', language)}</p>
              <div className="mt-2">
                <ProgressBar value={coursePercent(course.id)} />
                <p className="text-xs text-muted-foreground mt-1.5">{coursePercent(course.id)}% {translateText('complete', language)} · {translateText('finish the post-test to earn', language)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function hashCode(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0
  }
  return h
}
