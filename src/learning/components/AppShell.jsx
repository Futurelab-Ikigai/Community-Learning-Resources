// Application shell: floating White sidebar on the Silver canvas, Gold
// selected state, blurred top bar with search, dark-mode toggle and mobile drawer.

import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Target, ClipboardList, Award,
  Trophy, CalendarDays, Settings, Search, Bell,
  PanelLeftClose, PanelLeftOpen, Moon, Sun, Menu, X,
} from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { getUIText, translateText } from '../lib/i18n'
import { branding } from '../lib/branding'
import CraftedBy from './CraftedBy'
import { mandatoryCourses } from '../data/courses'

const navItems = [
  { to: '/dashboard', key: 'dashboard', icon: LayoutDashboard },
  { to: '/courses', key: 'courses', icon: BookOpen },
  { to: '/training-management', key: 'training_management', icon: CalendarDays },
  { to: '/competencies', key: 'competencies', icon: Target },
  { to: '/assessments', key: 'assessments', icon: ClipboardList },
  { to: '/certificates', key: 'certificates', icon: Award },
  { to: '/leaderboard', key: 'leaderboard', icon: Trophy },
  { to: '/settings', key: 'settings', icon: Settings },
]

const titles = {
  '/dashboard': 'dashboard',
  '/courses': 'courses',
  '/training-management': 'training_management',
  '/competencies': 'competencies',
  '/assessments': 'assessments',
  '/certificates': 'certificates',
  '/leaderboard': 'leaderboard',
  '/settings': 'settings',
}

export function BrandMark({ size = 36, withName = true, sub }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <img src={branding.logos.primary.light} alt={branding.logos.primary.alt} style={{ width: size, height: size }} className="shrink-0" />
      {withName && (
        <div className="min-w-0">
          <p className="font-display font-bold text-[15px] text-foreground leading-[1.05] tracking-[-0.03em]">
            Community<br />Learning Resource
          </p>
          {sub && <p className="fl-eyebrow mt-1.5 !text-[9px]">{sub}</p>}
        </div>
      )}
    </div>
  )
}

export default function AppShell({ children }) {
  const { profile, language, dark, toggleDark, summary } = useLearner()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const mainRef = useRef(null)

  // Main content is its own scroll container (not the window), so React Router
  // does not reset scroll on navigation. Always start each page at the top.
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [location.pathname])

  const initials = profile?.name?.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'L'
  const sectionKey = Object.entries(titles).find(([path]) => location.pathname.startsWith(path))?.[1]
  const sectionTitle = sectionKey ? getUIText(sectionKey, language) : ''
  const place = [profile?.panchayat, profile?.state].filter(Boolean).join(', ')

  const SidebarNav = ({ onItemClick, compact = false }) => (
    <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto scrollbar-hide">
      {!compact && <p className="fl-eyebrow px-3 pt-2 pb-2">{translateText('Learn', language)}</p>}
      {navItems.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onItemClick}
          title={compact ? getUIText(item.key, language) : undefined}
          className={({ isActive }) =>
            `w-full flex items-center gap-3 px-3 py-3 rounded-full text-sm font-bold border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive
                ? 'bg-[#F0D679] text-[#111111] border-[#111111]/15'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
            } ${compact ? 'justify-center px-0' : ''}`
          }
        >
          <item.icon size={18} strokeWidth={1.75} className="shrink-0" />
          {!compact && <span className="flex-1 text-left truncate">{getUIText(item.key, language)}</span>}
          {!compact && item.key === 'competencies' && summary.competenciesUnlocked > 0 && (
            <span className="text-[10px] bg-[#111111] text-white px-2 py-0.5 rounded-full font-bold">
              {summary.competenciesUnlocked}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop sidebar — a floating White panel */}
      <aside className={`hidden lg:flex flex-col shrink-0 p-3 pr-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${collapsed ? 'w-[92px]' : 'w-[272px]'}`}>
        <div className="flex-1 flex flex-col bg-sidebar border border-sidebar-border rounded-[2rem] overflow-hidden">
          <div className={`px-5 pt-6 pb-4 ${collapsed ? 'flex justify-center px-0' : ''}`}>
            <BrandMark size={collapsed ? 40 : 40} withName={!collapsed} />
          </div>

          <SidebarNav compact={collapsed} />

          {!collapsed && (
            <div className="mx-3 mb-3 rounded-[1.5rem] bg-[#242628] text-[#F5F3EF] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D0D5DB]">{translateText('Mandatory Path', language)}</p>
              <p className="font-display text-2xl font-bold mt-1 tracking-[-0.03em]">
                <span className="text-[#F0D679]">{summary.mandatoryCompleted}</span>
                <span className="text-[#D0D5DB] text-base font-bold"> / {mandatoryCourses.length}</span>
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-[#F0D679] rounded-full transition-all duration-700" style={{ width: `${(summary.mandatoryCompleted / mandatoryCourses.length) * 100}%` }} />
              </div>
            </div>
          )}

          <div className="p-3 border-t border-sidebar-border space-y-1">
            {profile && (
              <NavLink to="/settings" title={collapsed ? profile.name : undefined} className={`flex items-center gap-3 p-2 rounded-full hover:bg-muted transition-colors ${collapsed ? 'justify-center' : ''}`}>
                <div className="w-9 h-9 rounded-full bg-[#82C3FF] text-[#111111] text-xs font-bold flex items-center justify-center shrink-0">{initials}</div>
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate leading-tight">{profile.name}</p>
                    {place && <p className="text-xs text-muted-foreground truncate">{place}</p>}
                  </div>
                )}
              </NavLink>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-full text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-all font-bold ${collapsed ? 'justify-center' : ''}`}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <><PanelLeftClose size={16} /><span>{translateText('Collapse', language)}</span></>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-[72px] flex items-center gap-4 px-5 lg:px-8 shrink-0 z-20">
          <button className="lg:hidden w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={18} />
          </button>

          <div className="min-w-0">
            <p className="fl-eyebrow hidden sm:block">{branding.platformName}</p>
            <p className="font-display text-xl font-bold text-foreground tracking-[-0.03em] leading-tight truncate">{sectionTitle}</p>
          </div>

          <div className="relative flex-1 max-w-md ml-auto hidden md:block">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder={translateText('Search courses, competencies...', language)}
              className="w-full h-11 pl-11 pr-4 rounded-full border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] transition-all"
            />
          </div>

          <div className="ml-auto md:ml-0 flex items-center gap-2">
            <button onClick={toggleDark} aria-label="Toggle dark mode" className="w-11 h-11 rounded-full bg-card border border-border hover:bg-muted flex items-center justify-center transition-colors">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button aria-label="Notifications" className="relative w-11 h-11 rounded-full bg-card border border-border hover:bg-muted flex items-center justify-center transition-colors">
              <Bell size={17} />
              <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#F49AB1] ring-2 ring-card" />
            </button>
          </div>
        </header>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-[#111111]/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <div className="absolute left-3 top-3 bottom-3 w-72 bg-sidebar border border-sidebar-border rounded-[2rem] flex flex-col fl-rise">
              <div className="flex items-center justify-between px-5 pt-6 pb-4">
                <BrandMark size={36} />
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="w-9 h-9 rounded-full hover:bg-muted flex items-center justify-center">
                  <X size={17} />
                </button>
              </div>
              <SidebarNav onItemClick={() => setMobileOpen(false)} />
            </div>
          </div>
        )}

        <main ref={mainRef} className="flex-1 overflow-y-auto px-5 lg:px-8 pb-6 scrollbar-hide">
          <div key={location.pathname} className="fl-rise max-w-[1320px] mx-auto">
            {children}
            <CraftedBy />
          </div>
        </main>
      </div>
    </div>
  )
}
