// Shared shell for sign-in, sign-up and password pages: a Charcoal statement
// panel beside a White work area.

import { Link } from 'react-router-dom'
import { BookOpen, Languages, Award } from 'lucide-react'
import { branding } from '../lib/branding'
import { useLearner } from '../context/LearnerContext'
import { translateText } from '../lib/i18n'
import { BrandMark } from './AppShell'

export default function AuthLayout({ children }) {
  const { language } = useLearner()
  const points = [
    { icon: BookOpen, text: '40 self-paced courses', tone: 'bg-[#F0D679]' },
    { icon: Languages, text: 'Six Indian languages', tone: 'bg-[#82C3FF]' },
    { icon: Award, text: 'Certificates you can share', tone: 'bg-[#86DEB4]' },
  ]

  return (
    <div className="min-h-screen bg-background p-3 flex gap-3">
      <aside className="hidden lg:flex w-[46%] max-w-[640px] flex-col justify-between rounded-[2rem] bg-[#242628] text-[#F5F3EF] p-10 xl:p-12 overflow-hidden relative">
        <Link to="/" className="inline-flex self-start bg-white rounded-full pl-2 pr-4 py-2">
          <BrandMark size={32} />
        </Link>

        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D0D5DB] mb-5">{translateText('Learn at your own pace', language)}</p>
          <h2 className="font-display text-5xl xl:text-6xl font-bold leading-[1.02] tracking-[-0.04em]">
            Skills that help your <span className="text-[#F0D679]">community</span> grow.
          </h2>
          <p className="text-[#D0D5DB] mt-5 text-base leading-relaxed max-w-md">{translateText(branding.tagline, language)}</p>

          <div className="mt-10 space-y-3">
            {points.map(({ icon: Icon, text, tone }) => (
              <div key={text} className="flex items-center gap-3">
                <span className={`w-9 h-9 rounded-xl ${tone} text-[#111111] flex items-center justify-center`}><Icon size={17} strokeWidth={1.75} /></span>
                <span className="text-sm font-bold">{translateText(text, language)}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#D0D5DB] relative z-10">{translateText(branding.footer.copyrightText, language)}</p>

        {/* flat accent blocks echoing the mark */}
        <div className="absolute -right-10 top-24 grid grid-cols-2 gap-3 opacity-90 pointer-events-none">
          <span className="w-24 h-24 rounded-[1.5rem] bg-[#F0D679]" />
          <span className="w-24 h-24 rounded-full bg-[#82C3FF]" />
          <span className="w-24 h-24 rounded-full bg-[#86DEB4]" />
          <span className="w-24 h-24 rounded-[1.5rem] border border-white/15" />
        </div>
      </aside>

      <main className="flex-1 flex flex-col items-center justify-center rounded-[2rem] bg-card border border-border px-5 py-10 sm:px-10">
        <div className="lg:hidden mb-8"><BrandMark size={40} /></div>
        <div className="w-full max-w-md fl-rise">{children}</div>
        <a href="https://futurelabstudios.com" target="_blank" rel="noopener noreferrer" className="mt-10 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em]">Built by</span>
          <span className="bg-white rounded-full px-3 py-1.5 border border-[rgba(17,17,17,0.08)]">
            <img src="/brand/futurelab-studios.png" alt="Futurelab Studios" className="h-3.5 w-auto" />
          </span>
        </a>
      </main>
    </div>
  )
}
