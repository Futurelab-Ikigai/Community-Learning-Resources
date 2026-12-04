// Shared primitives in the Futurelab "Afterhours" language: flat accent
// fields with Ink text, White cards on a Silver canvas, pill controls.
import { ArrowUp } from 'lucide-react'

export const accentClass = {
  pink: 'fl-accent-rose',
  green: 'fl-accent-mint',
  blue: 'fl-accent-sky',
  purple: 'fl-accent-lilac',
  yellow: 'fl-accent-gold',
  rose: 'fl-accent-rose',
  mint: 'fl-accent-mint',
  sky: 'fl-accent-sky',
  lilac: 'fl-accent-lilac',
  gold: 'fl-accent-gold',
}

export function Badge({ children, color = 'gray' }) {
  const cls = {
    ...accentClass,
    red: 'bg-red-50 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    gray: 'bg-muted text-muted-foreground',
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[rgba(17,17,17,0.08)] dark:border-white/10 ${cls[color] ?? cls.gray}`}>
      {children}
    </span>
  )
}

export function ProgressBar({ value, color = 'default' }) {
  const bars = { default: 'bg-foreground', white: 'bg-white', gold: 'bg-[#F0D679]', ink: 'bg-[#111111]' }
  return (
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${bars[color] ?? bars.default}`}
        style={{ width: `${Math.min(Math.max(value || 0, 0), 100)}%` }}
      />
    </div>
  )
}

// Metric tile: one accent per number, big Space Grotesk figure in Ink.
export function KPICard({ label, value, sub, icon: Icon, trend, color = 'blue' }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.5rem] p-5 fl-lift ${accentClass[color] ?? accentClass.blue}`}>
      <div className="flex items-start justify-between mb-6">
        <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center text-[#111111]">
          <Icon size={18} strokeWidth={1.75} />
        </div>
        {trend !== undefined && trend !== 0 && (
          <span className="flex items-center gap-0.5 text-xs font-bold text-[#111111] bg-white/70 rounded-full px-2 py-1">
            <ArrowUp size={11} className={trend < 0 ? 'rotate-180' : ''} />
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="font-display text-4xl font-bold text-[#111111] leading-none tracking-[-0.03em] mb-2">{value}</div>
      <div className="text-sm font-bold text-[#111111]">{label}</div>
      <div className="text-xs text-[#111111]/75 mt-0.5 line-clamp-1">{sub}</div>
    </div>
  )
}

export function SectionCard({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`bg-card border border-border rounded-[1.5rem] p-6 ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            {title && <h3 className="font-display text-lg font-bold text-foreground tracking-[-0.02em]">{title}</h3>}
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

// Ink pill (Gold on dark) — the one primary action on a surface.
export const pillPrimary = 'inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-bold fl-lift disabled:opacity-40'
export const pillOutline = 'inline-flex items-center justify-center gap-2 border border-foreground/15 bg-card text-foreground px-6 py-3 rounded-full text-sm font-bold fl-lift hover:border-foreground/30'
