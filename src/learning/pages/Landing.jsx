// Public front door for the Community Learning Resource.

import { Link } from 'react-router-dom'
import {
  ArrowRight, Play, ClipboardCheck, Award, Languages, Target, BookOpen, Users,
} from 'lucide-react'
import { courses, mandatoryCourses, electiveCourses } from '../data/courses'
import { competencies } from '../data/competencies'
import { languageNames, supportedLanguages } from '../lib/branding'
import { isDemoMode } from '../lib/demoMode'
import { BrandMark } from '../components/AppShell'
import { pillPrimary, pillOutline } from '../components/ui'

const featuredCodes = ['F01', 'F03', 'F07', 'F05', 'F02', 'S13']
const featured = featuredCodes.map(code => courses.find(c => c.code === code)).filter(Boolean)
const tileTones = ['fl-accent-gold', 'fl-accent-sky', 'fl-accent-mint', 'fl-accent-rose']

const steps = [
  { icon: ClipboardCheck, title: 'Check what you know', text: 'A short pre-test shows where to focus before you begin.' },
  { icon: Play, title: 'Watch, read, listen', text: 'Bite-sized videos, readings and podcasts in your language.' },
  { icon: Target, title: 'Show what you learned', text: 'A post-test measures your progress against the pre-test.' },
  { icon: Award, title: 'Earn your certificate', text: 'Every course completed adds to your competency profile.' },
]

export default function Landing() {
  const startTo = isDemoMode ? '/dashboard' : '/signup'
  const metrics = [
    { value: courses.length, label: 'Self-paced courses', tone: 'fl-accent-gold' },
    { value: competencies.length, label: 'Competencies to build', tone: 'fl-accent-sky' },
    { value: supportedLanguages.length, label: 'Languages', tone: 'fl-accent-mint' },
    { value: 'Free', label: 'Open to every learner', tone: 'fl-accent-lilac' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="mx-auto w-[min(1180px,100vw-2rem)] h-[72px] flex items-center gap-6">
          <Link to="/"><BrandMark size={36} /></Link>
          <nav className="hidden md:flex items-center gap-1 ml-auto text-sm font-bold">
            <a href="#courses" className="px-4 py-2 rounded-full hover:bg-card transition-colors">Courses</a>
            <a href="#how" className="px-4 py-2 rounded-full hover:bg-card transition-colors">How it works</a>
            <a href="#languages" className="px-4 py-2 rounded-full hover:bg-card transition-colors">Languages</a>
          </nav>
          <div className="flex items-center gap-2 ml-auto md:ml-2">
            {!isDemoMode && <Link to="/login" className="hidden sm:inline-flex px-4 py-2 text-sm font-bold rounded-full hover:bg-card">Sign in</Link>}
            <Link to={startTo} className={`${pillPrimary} !py-2.5 !px-5 whitespace-nowrap`}>Start learning <ArrowRight size={15} className="hidden sm:block" /></Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[min(1180px,100vw-2rem)]">
        {/* Hero */}
        <section className="pt-12 sm:pt-20 pb-10 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div className="fl-rise">
            <p className="fl-eyebrow mb-6">A community learning resource</p>
            <h1 className="font-display text-[44px] sm:text-6xl lg:text-[76px] font-bold leading-[0.98] tracking-[-0.045em]">
              Leadership and management for the people who <span className="fl-mark">lead communities</span>.
            </h1>
            <p className="mt-7 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Short, self-paced courses on leadership and management for community leaders — in six languages, with a certificate at the end of every course.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={startTo} className={pillPrimary}>Start learning, it’s free <ArrowRight size={16} /></Link>
              <a href="#courses" className={pillOutline}>Browse courses</a>
            </div>
          </div>

          <div className="relative grid grid-cols-6 grid-rows-6 gap-3 aspect-square max-w-[520px] w-full mx-auto fl-rise" style={{ animationDelay: '120ms' }}>
            <div className="col-span-4 row-span-4 rounded-[2rem] overflow-hidden bg-[#82C3FF]">
              {featured[0]?.thumbnail && <img src={featured[0].thumbnail} alt="" className="w-full h-full object-cover" />}
            </div>
            <div className="col-span-2 row-span-2 rounded-[1.5rem] fl-accent-gold p-4 flex flex-col justify-between">
              <BookOpen size={20} strokeWidth={1.75} />
              <p className="font-display text-3xl font-bold leading-none tracking-[-0.03em]">{courses.length}<span className="block text-xs font-bold tracking-normal mt-1">courses</span></p>
            </div>
            <div className="col-span-2 row-span-2 rounded-full fl-accent-mint flex items-center justify-center">
              <Languages size={30} strokeWidth={1.5} />
            </div>
            <div className="col-span-3 row-span-2 rounded-[1.5rem] bg-[#242628] text-[#F5F3EF] p-5 flex flex-col justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D0D5DB]">Certificate earned</p>
              <p className="font-display text-lg font-bold leading-tight tracking-[-0.02em]">Ethical Leadership and <span className="text-[#F0D679]">Building Trust</span></p>
            </div>
            <div className="col-span-3 row-span-2 rounded-[1.5rem] overflow-hidden bg-[#F49AB1]">
              {featured[2]?.thumbnail && <img src={featured[2].thumbnail} alt="" className="w-full h-full object-cover" />}
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 pb-20">
          {metrics.map(m => (
            <div key={m.label} className={`rounded-[1.5rem] p-6 ${m.tone}`}>
              <p className="font-display text-5xl font-bold leading-none tracking-[-0.04em]">{m.value}</p>
              <p className="text-sm font-bold mt-3">{m.label}</p>
            </div>
          ))}
        </section>

        {/* Courses */}
        <section id="courses" className="pb-24 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="fl-eyebrow mb-3">The catalogue</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.02]">Start with the foundations.</h2>
              <p className="text-muted-foreground mt-3 max-w-xl">{mandatoryCourses.length} foundation courses and {electiveCourses.length} electives, each about 30 minutes, built around the real work of leading a community.</p>
            </div>
            <Link to={isDemoMode ? '/courses' : '/signup'} className={pillOutline}>See all {courses.length} courses <ArrowRight size={15} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((course, i) => (
              <Link key={course.id} to={isDemoMode ? `/courses/${course.id}` : '/signup'} className="group bg-card border border-border rounded-[1.5rem] p-3 fl-lift">
                <div className="aspect-[16/10] rounded-[1.1rem] overflow-hidden bg-muted">
                  {course.thumbnail && <img src={course.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}
                </div>
                <div className="p-3 pt-4">
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[rgba(17,17,17,0.08)] ${tileTones[i % tileTones.length]}`}>{course.functionalArea}</span>
                  <h3 className="font-display text-lg font-bold mt-3 leading-snug tracking-[-0.02em]">{course.title_en}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">{course.description_en}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="pb-24 scroll-mt-24">
          <div className="bg-card border border-border rounded-[2rem] p-7 sm:p-12">
            <p className="fl-eyebrow mb-3">How it works</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.02] max-w-2xl">Every course follows the same simple path.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {steps.map((step, i) => (
                <div key={step.title} className="rounded-[1.5rem] bg-secondary border border-border p-6">
                  <div className="flex items-center justify-between mb-8">
                    <span className={`w-11 h-11 rounded-[0.9rem] flex items-center justify-center ${tileTones[i]}`}><step.icon size={19} strokeWidth={1.75} /></span>
                    <span className="font-display text-sm font-bold text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Languages */}
        <section id="languages" className="pb-24 scroll-mt-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="fl-eyebrow mb-3">In your language</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.02]">Learn in the language you think in.</h2>
            <p className="text-muted-foreground mt-4 max-w-lg">Pick a language when you join and change it any time. Courses, tests and the interface follow your choice.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {supportedLanguages.map((code, i) => (
              <span key={code} className={`px-6 py-4 rounded-full font-display text-2xl font-bold tracking-[-0.02em] ${i === 0 ? 'bg-[#111111] text-white dark:bg-[#F0D679] dark:text-[#111111]' : 'bg-card border border-border'}`}>
                {languageNames[code].native}
              </span>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#242628] text-[#F5F3EF]">
        <div className="mx-auto w-[min(1180px,100vw-2rem)] py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.045em] leading-[1]">
                Learning that <span className="text-[#F0D679]">stays with you.</span>
              </h2>
              <p className="text-[#D0D5DB] mt-5 max-w-md">Free for every learner. Your progress is saved as you go.</p>
            </div>
            <Link to={startTo} className="inline-flex items-center justify-center gap-2 bg-[#F0D679] text-[#111111] px-7 py-4 rounded-full font-bold fl-lift self-start lg:self-auto">
              <Users size={17} /> Join the community
            </Link>
          </div>
          <div className="mt-16 pt-6 border-t border-[rgba(245,243,239,0.12)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="bg-white rounded-full pl-2 pr-4 py-2"><BrandMark size={28} /></div>
            <a href="https://futurelabstudios.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-[#D0D5DB] hover:text-white transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em]">Built by</span>
              <span className="bg-white rounded-full px-3 py-1.5"><img src="/brand/futurelab-studios.png" alt="Futurelab Studios" className="h-3.5 w-auto" /></span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
