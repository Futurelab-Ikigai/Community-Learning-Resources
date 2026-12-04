// Central learner state: registration profile, language preference,
// per-course progress (pre/post tests, modules, feedback, time),
// competency progress, badges and streaks. Persisted to localStorage
// so the platform is fully functional without a backend; the shape
// mirrors the Supabase schema for a later server integration.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { courses, courseById, mandatoryCourses, coursesForCompetency } from '../data/courses'
import { competencies } from '../data/competencies'
import { badges } from '../data/badges'
import { defaultLanguage } from '../lib/branding'
import { getMotivationMessages, getTranslated, getUIText, formatUIText } from '../lib/i18n'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'
import { demoProfile, isDemoMode } from '../lib/demoMode'
import { buildDemoProgress } from '../data/demoProgress'
import {
  clearSession, createAccount, deleteAccount, findAccount, getSession, normalizeEmail, setSession,
  updateAccountLearnerState, verifyLogin,
} from '../lib/auth'

const STORAGE_KEY = 'clr-learner-v2'
const DARK_KEY = 'vp-dark-mode-v2'

const LearnerContext = createContext(null)

const defaultState = {
  profile: null,
  language: null,
  progress: {},
  activityDates: [],
  earnedBadges: {},
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private browsing or blocked storage — app still works in-memory.
  }
}

function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10)
}

function normalizeState(raw) {
  if (!raw || typeof raw !== 'object') return defaultState
  const profile = raw.profile && typeof raw.profile === 'object' && raw.profile.name?.trim()
    ? raw.profile
    : null
  return {
    profile,
    language: raw.language ?? null,
    progress: raw.progress && typeof raw.progress === 'object' ? raw.progress : {},
    activityDates: Array.isArray(raw.activityDates) ? raw.activityDates : [],
    earnedBadges: raw.earnedBadges && typeof raw.earnedBadges === 'object' ? raw.earnedBadges : {},
  }
}

function hasCompleteProfile(profile) {
  return Boolean(
    profile?.role &&
    profile?.state &&
    profile?.district &&
    profile?.block &&
    profile?.panchayat &&
    !['Not set', ''].includes(profile.role) &&
    !['Not set', ''].includes(profile.state) &&
    !['Not set', ''].includes(profile.district) &&
    !['Not set', ''].includes(profile.block) &&
    !['Not set', ''].includes(profile.panchayat)
  )
}

function stateFromSupabaseUser(user, profileRow) {
  const savedState = normalizeState(profileRow?.learner_state)
  if (savedState.profile) return savedState

  const fullName = profileRow?.full_name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')?.[0] ||
    'Learner'

  return normalizeState({
    ...defaultState,
    profile: {
      name: fullName,
      email: normalizeEmail(user?.email),
      role: profileRow?.designation || user?.user_metadata?.role || 'Community Leader',
      state: profileRow?.state_text || user?.user_metadata?.state || 'Not set',
      district: profileRow?.district_text || user?.user_metadata?.district || 'Not set',
      block: profileRow?.block_text || user?.user_metadata?.block || 'Not set',
      panchayat: profileRow?.panchayat_text || user?.user_metadata?.panchayat || 'Not set',
      registeredAt: profileRow?.created_at || user?.created_at || new Date().toISOString(),
    },
    language: profileRow?.preferred_language || user?.user_metadata?.language || defaultLanguage,
    activityDates: [todayKey()],
  })
}

async function loadSupabaseState(user) {
  if (!supabase || !user?.id) return null
  const { data, error } = await supabase
    .from('profiles')
    .select('id,email,full_name,role,designation,preferred_language,state_text,district_text,block_text,panchayat_text,learner_state,created_at')
    .eq('id', user.id)
    .maybeSingle()
  if (error && error.code !== 'PGRST116') throw error
  return stateFromSupabaseUser(user, data)
}

async function persistSupabaseState(nextState) {
  if (!supabase || !nextState.profile?.email) return
  const { data: { user } } = await supabase.auth.getUser()
  if (!user?.id) return

  const profile = nextState.profile
  const payload = {
    id: user.id,
    email: normalizeEmail(profile.email),
    full_name: profile.name,
    designation: profile.role,
    preferred_language: nextState.language || defaultLanguage,
    state_text: profile.state,
    district_text: profile.district,
    block_text: profile.block,
    panchayat_text: profile.panchayat,
    learner_state: nextState,
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase.from('profiles').upsert(payload, { onConflict: 'id' })
  if (error) throw error
}

// Demo mode: give an untouched learner mock progress so dashboards aren't empty.
function withDemoProgress(state) {
  if (!isDemoMode || Object.keys(state.progress).length > 0) return state
  return { ...state, ...buildDemoProgress() }
}

function loadState() {
  return withDemoProgress(loadStoredState())
}

function loadStoredState() {
  try {
    const session = getSession()
    if (session?.email) {
      const account = findAccount(session.email)
      if (account?.learnerState) {
        const learnerState = normalizeState(account.learnerState)
        return isDemoMode && !learnerState.profile
          ? { ...learnerState, profile: demoProfile, language: learnerState.language || defaultLanguage }
          : learnerState
      }
    }
    const raw = safeStorageGet(STORAGE_KEY)
    if (raw) {
      const learnerState = normalizeState(JSON.parse(raw))
      return isDemoMode && !learnerState.profile
        ? { ...learnerState, profile: demoProfile, language: learnerState.language || defaultLanguage }
        : learnerState
    }
  } catch {
    safeStorageRemove(STORAGE_KEY)
  }
  return isDemoMode
    ? { ...defaultState, profile: demoProfile, language: defaultLanguage, activityDates: [todayKey()] }
    : { ...defaultState }
}

export function LearnerProvider({ children }) {
  const [state, setState] = useState(() => loadState())
  const [authReady, setAuthReady] = useState(() => isDemoMode || !isSupabaseConfigured)
  const [dark, setDark] = useState(() => {
    try {
      const stored = safeStorageGet(DARK_KEY)
      if (stored !== null) return stored === 'true'
      return false
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (isSupabaseConfigured && !isDemoMode) return
    safeStorageSet(STORAGE_KEY, JSON.stringify(state))
    const session = getSession()
    if (session?.email && state.profile?.email) {
      updateAccountLearnerState(session.email, state)
    }
  }, [state])

  useEffect(() => {
    if (isDemoMode || !isSupabaseConfigured || !supabase) return undefined
    let active = true

    async function loadSession() {
      const { data } = await supabase.auth.getSession()
      const user = data.session?.user
      if (!active) return
      if (!user) {
        setState({ ...defaultState })
        setAuthReady(true)
        return
      }
      try {
        setState(await loadSupabaseState(user))
      } catch {
        setState(stateFromSupabaseUser(user, null))
      } finally {
        if (active) setAuthReady(true)
      }
    }

    loadSession()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!active) return
      if (!session?.user) {
        setState({ ...defaultState })
        setAuthReady(true)
        return
      }
      try {
        setState(await loadSupabaseState(session.user))
      } catch {
        setState(stateFromSupabaseUser(session.user, null))
      } finally {
        if (active) setAuthReady(true)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (isDemoMode || !isSupabaseConfigured || !authReady || !state.profile?.email) return
    persistSupabaseState(state).catch(() => {})
  }, [authReady, state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    safeStorageSet(DARK_KEY, String(dark))
  }, [dark])

  const logActivity = useCallback((prev) => {
    const key = todayKey()
    if (prev.activityDates.includes(key)) return prev.activityDates
    return [...prev.activityDates, key]
  }, [])

  const registerLearner = useCallback((profile) => {
    setState(prev => ({
      ...prev,
      profile: { ...profile, registeredAt: new Date().toISOString() },
      language: profile.language || prev.language || defaultLanguage,
      activityDates: logActivity(prev),
    }))
  }, [logActivity])

  const signUp = useCallback(async ({ email, password, language: lang, ...profileFields }) => {
    const normalizedEmail = normalizeEmail(email)
    const learnerState = {
      ...defaultState,
      profile: {
        ...profileFields,
        email: normalizedEmail,
        registeredAt: new Date().toISOString(),
      },
      language: lang || defaultLanguage,
      activityDates: [todayKey()],
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: {
            full_name: profileFields.name,
            role: profileFields.role,
            state: profileFields.state,
            district: profileFields.district,
            block: profileFields.block,
            panchayat: profileFields.panchayat,
            language: lang || defaultLanguage,
          },
        },
      })
      if (error) return { ok: false, error: error.message === 'User already registered' ? 'email_taken' : 'signup_failed', detail: error.message }
      if (!data.session) {
        return { ok: false, error: 'email_confirmation_required' }
      }
      setState(learnerState)
      await persistSupabaseState(learnerState)
      return { ok: true }
    }

    const result = createAccount({
      email: normalizedEmail,
      password,
      learnerState,
      authMethod: 'password',
      allowLocalReset: true,
    })
    if (!result.ok) return result
    setSession(normalizedEmail)
    setState(learnerState)
    return { ok: true }
  }, [])

  const login = useCallback(async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizeEmail(email),
        password,
      })
      if (error) return { ok: false, error: 'invalid_credentials', detail: error.message }
      const learnerState = await loadSupabaseState(data.user)
      setState(learnerState)
      return { ok: true }
    }

    const result = verifyLogin(email, password)
    if (!result.ok) return result
    const learnerState = normalizeState(result.account.learnerState)
    setSession(result.account.email)
    setState(learnerState)
    return { ok: true }
  }, [])

  const loginWithGoogle = useCallback(async ({ email, name }) => {
    const normalizedEmail = normalizeEmail(email)
    if (!normalizedEmail) return { ok: false, error: 'invalid_credentials' }

    const existing = findAccount(normalizedEmail)
    if (existing?.learnerState) {
      const learnerState = normalizeState(existing.learnerState)
      setSession(normalizedEmail)
      setState(learnerState)
      return { ok: true, accountExists: true }
    }

    const learnerState = {
      ...defaultState,
      profile: {
        name: (name || normalizedEmail.split('@')[0] || 'Learner').trim(),
        email: normalizedEmail,
        role: 'Community Leader',
        state: 'Not set',
        district: 'Not set',
        block: 'Not set',
        panchayat: 'Not set',
        registeredAt: new Date().toISOString(),
      },
      language: defaultLanguage,
      activityDates: [todayKey()],
    }

    const created = createAccount({
      email: normalizedEmail,
      learnerState,
      authMethod: 'google',
    })
    if (!created.ok && created.error !== 'email_taken') return created

    setSession(normalizedEmail)
    setState(learnerState)
    return { ok: true, accountExists: false }
  }, [])

  const logout = useCallback(async () => {
    if (isDemoMode) {
      setState(prev => ({ ...prev, profile: demoProfile, language: prev.language || defaultLanguage }))
      return
    }
    if (isSupabaseConfigured && supabase) {
      await persistSupabaseState(state).catch(() => {})
      await supabase.auth.signOut()
      setState({ ...defaultState })
      return
    }

    const session = getSession()
    if (session?.email) {
      updateAccountLearnerState(session.email, state)
    }
    clearSession()
    safeStorageRemove(STORAGE_KEY)
    setState({ ...defaultState })
  }, [state])

  const setLanguage = useCallback((language) => {
    setState(prev => ({ ...prev, language }))
  }, [])

  const resetLearner = useCallback(async () => {
    if (isDemoMode) {
      safeStorageRemove(STORAGE_KEY)
      setState(withDemoProgress({ ...defaultState, profile: demoProfile, language: defaultLanguage, activityDates: [todayKey()] }))
      return
    }
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
      setState({ ...defaultState })
      return
    }

    const session = getSession()
    if (session?.email) {
      deleteAccount(session.email)
    }
    clearSession()
    safeStorageRemove(STORAGE_KEY)
    setState({ ...defaultState })
  }, [])

  const getCourseProgress = useCallback((courseId) => {
    return state.progress[courseId] ?? {
      enrolledAt: null, modulesDone: [], preTest: null, postTest: null,
      feedback: null, timeMinutes: 0, completedAt: null,
    }
  }, [state.progress])

  const updateCourse = useCallback((courseId, updater) => {
    setState(prev => {
      const current = prev.progress[courseId] ?? {
        enrolledAt: null, modulesDone: [], preTest: null, postTest: null,
        feedback: null, timeMinutes: 0, completedAt: null,
      }
      const next = updater(current)
      const course = courseById[courseId]
      // A course completes when every module is done and the post-test is passed.
      if (!next.completedAt && course &&
          next.modulesDone.length >= course.modules.length &&
          next.postTest && next.postTest.percent >= course.postTest.passPercent) {
        next.completedAt = new Date().toISOString()
      }
      return {
        ...prev,
        progress: { ...prev.progress, [courseId]: next },
        activityDates: logActivity(prev),
      }
    })
  }, [logActivity])

  const enrollCourse = useCallback((courseId) => {
    updateCourse(courseId, c => c.enrolledAt ? c : { ...c, enrolledAt: new Date().toISOString() })
  }, [updateCourse])

  const completeModule = useCallback((courseId, moduleId, minutes = 0) => {
    updateCourse(courseId, c => ({
      ...c,
      enrolledAt: c.enrolledAt ?? new Date().toISOString(),
      modulesDone: c.modulesDone.includes(moduleId) ? c.modulesDone : [...c.modulesDone, moduleId],
      timeMinutes: c.timeMinutes + minutes,
    }))
  }, [updateCourse])

  const recordTestResult = useCallback((courseId, kind, correct, total, minutes = 0) => {
    const percent = Math.round((correct / total) * 100)
    updateCourse(courseId, c => {
      const key = kind === 'pre' ? 'preTest' : 'postTest'
      const prevTest = c[key]
      return {
        ...c,
        enrolledAt: c.enrolledAt ?? new Date().toISOString(),
        timeMinutes: c.timeMinutes + minutes,
        [key]: {
          score: correct,
          total,
          percent,
          bestPercent: Math.max(percent, prevTest?.bestPercent ?? 0),
          attempts: (prevTest?.attempts ?? 0) + 1,
          lastAt: new Date().toISOString(),
        },
      }
    })
    return percent
  }, [updateCourse])

  const submitFeedback = useCallback((courseId, rating, comment) => {
    updateCourse(courseId, c => ({ ...c, feedback: { rating, comment, at: new Date().toISOString() } }))
  }, [updateCourse])

  // ── Derived data ─────────────────────────────────────────────────

  const courseStatus = useCallback((courseId) => {
    const p = state.progress[courseId]
    if (!p || (!p.enrolledAt && !p.preTest && p.modulesDone.length === 0)) return 'not-started'
    return p.completedAt ? 'completed' : 'in-progress'
  }, [state.progress])

  const coursePercent = useCallback((courseId) => {
    const course = courseById[courseId]
    const p = state.progress[courseId]
    if (!course || !p) return 0
    const totalSteps = course.modules.length + 2
    let done = p.modulesDone.length
    if (p.preTest) done += 1
    if (p.postTest && p.postTest.percent >= course.postTest.passPercent) done += 1
    return Math.min(Math.round((done / totalSteps) * 100), 100)
  }, [state.progress])

  const summary = useMemo(() => {
    const entries = Object.entries(state.progress)
    const completed = entries.filter(([id, p]) => p.completedAt && courseById[id])
    const completedIds = completed.map(([id]) => id)
    const inProgress = entries.filter(([id, p]) => !p.completedAt && courseById[id] &&
      (p.enrolledAt || p.preTest || p.modulesDone.length > 0))

    const mandatoryCompleted = completedIds.filter(id => courseById[id].category === 'mandatory').length
    const electiveCompleted = completedIds.length - mandatoryCompleted

    const preTests = entries.map(([, p]) => p.preTest).filter(Boolean)
    const postTests = entries.map(([, p]) => p.postTest).filter(Boolean)
    const avg = arr => arr.length ? Math.round(arr.reduce((s, t) => s + t.percent, 0) / arr.length) : 0
    const avgPre = avg(preTests)
    const avgPost = avg(postTests)

    const totalMinutes = entries.reduce((s, [, p]) => s + p.timeMinutes, 0)

    // Streak: consecutive days of activity ending today or yesterday.
    const dates = new Set(state.activityDates)
    let streak = 0
    const cursor = new Date()
    if (!dates.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1)
    while (dates.has(todayKey(cursor))) {
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
    }

    // Fast learner: 3 completions inside any 7-day window.
    const completionTimes = completed.map(([, p]) => new Date(p.completedAt).getTime()).sort((a, b) => a - b)
    let fastLearner = false
    for (let i = 0; i + 2 < completionTimes.length; i++) {
      if (completionTimes[i + 2] - completionTimes[i] <= 7 * 24 * 3600 * 1000) { fastLearner = true; break }
    }

    // Competency progress from completed linked courses.
    const competencyProgress = competencies.map(comp => {
      const linked = coursesForCompetency(comp.code)
      const done = linked.filter(c => completedIds.includes(c.id))
      return {
        ...comp,
        linkedCourses: linked,
        completedCourses: done,
        completedCount: done.length,
        totalCount: linked.length,
        percent: linked.length ? Math.round((done.length / linked.length) * 100) : 0,
        unlocked: linked.length > 0 && done.length === linked.length,
      }
    })
    const competenciesUnlocked = competencyProgress.filter(c => c.unlocked).length
    const competenciesInProgress = competencyProgress.filter(c => !c.unlocked && c.completedCount > 0).length

    const programmeComplete = mandatoryCompleted >= mandatoryCourses.length

    return {
      completedCount: completedIds.length,
      completedIds,
      mandatoryCompleted,
      mandatoryRemaining: mandatoryCourses.length - mandatoryCompleted,
      electiveCompleted,
      inProgressCount: inProgress.length,
      inProgressIds: inProgress.map(([id]) => id),
      avgPre,
      avgPost,
      improvement: avgPost - avgPre,
      totalMinutes,
      totalHours: Math.round((totalMinutes / 60) * 10) / 10,
      streak,
      fastLearner,
      competencyProgress,
      competenciesUnlocked,
      competenciesInProgress,
      programmeComplete,
    }
  }, [state.progress, state.activityDates])

  // Badge evaluation — persist newly earned badges with a timestamp.
  useEffect(() => {
    const newlyEarned = badges.filter(b => !state.earnedBadges[b.code] && b.check(summary))
    if (newlyEarned.length > 0) {
      setState(prev => ({
        ...prev,
        earnedBadges: {
          ...prev.earnedBadges,
          ...Object.fromEntries(newlyEarned.map(b => [b.code, new Date().toISOString()])),
        },
      }))
    }
  }, [summary, state.earnedBadges])

  // Personalised motivation messages (concept note, section 9).
  const messages = useMemo(
    () => getMotivationMessages(summary, state.language ?? defaultLanguage),
    [summary, state.language],
  )

  // Suggested next courses: incomplete mandatory first, then electives that
  // advance the learner's most-progressed unfinished competencies.
  const recommendations = useMemo(() => {
    const lang = state.language ?? defaultLanguage
    const done = new Set(summary.completedIds)
    const inProg = new Set(summary.inProgressIds)
    const pendingMandatory = mandatoryCourses.filter(c => !done.has(c.id) && !inProg.has(c.id))
    const nearCompetencies = [...summary.competencyProgress]
      .filter(c => !c.unlocked && c.completedCount > 0)
      .sort((a, b) => b.percent - a.percent)
    const electivePicks = []
    for (const comp of nearCompetencies) {
      for (const course of comp.linkedCourses) {
        if (!done.has(course.id) && !inProg.has(course.id) && !electivePicks.some(p => p.course.id === course.id)) {
          electivePicks.push({
            course,
            reason: formatUIText('reason_advances', lang, {
              name: getTranslated(comp, 'name', lang) || comp.name_en,
              done: comp.completedCount,
              total: comp.totalCount,
            }),
          })
        }
        if (electivePicks.length >= 3) break
      }
      if (electivePicks.length >= 3) break
    }
    const mandatoryPicks = pendingMandatory.slice(0, 3).map(course => ({
      course,
      reason: getUIText('reason_mandatory', lang),
    }))
    return [...mandatoryPicks, ...electivePicks].slice(0, 3)
  }, [summary, state.language])

  const value = {
    profile: state.profile,
    language: state.language ?? defaultLanguage,
    authReady,
    isLoggedIn: isDemoMode || (isSupabaseConfigured ? Boolean(state.profile?.email) : Boolean(getSession()?.email && state.profile?.email)),
    profileComplete: hasCompleteProfile(state.profile),
    isRegistered: Boolean(state.profile?.name?.trim()),
    earnedBadges: state.earnedBadges,
    dark,
    toggleDark: () => setDark(d => !d),
    registerLearner,
    signUp,
    login,
    loginWithGoogle,
    logout,
    setLanguage,
    resetLearner,
    enrollCourse,
    completeModule,
    recordTestResult,
    submitFeedback,
    getCourseProgress,
    courseStatus,
    coursePercent,
    summary,
    messages,
    recommendations,
    allCourses: courses,
  }

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>
}

export function useLearner() {
  const ctx = useContext(LearnerContext)
  if (!ctx) throw new Error('useLearner must be used within LearnerProvider')
  return ctx
}
