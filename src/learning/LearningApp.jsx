// Router for the Community Learning Resource.
// Demo visitors start on the dashboard. Login remains available for later use.

import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { LearnerProvider, useLearner } from './context/LearnerContext'
import AppShell from './components/AppShell'
import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import TrainingManagement from './pages/TrainingManagement'
import Competencies from './pages/Competencies'
import Assessments from './pages/Assessments'
import Certificates from './pages/Certificates'
import Leaderboard from './pages/Leaderboard'
import Settings from './pages/Settings'
import CompleteProfile from './pages/CompleteProfile'
import { isDemoMode } from './lib/demoMode'

function RequireAuth({ children }) {
  const { authReady, isLoggedIn, profileComplete } = useLearner()
  const location = useLocation()
  if (!authReady) return null
  if (!isDemoMode && !isLoggedIn) return <Navigate to="/login" replace />
  if (!isDemoMode && !profileComplete && location.pathname !== '/complete-profile') {
    return <Navigate to="/complete-profile" replace />
  }
  return <AppShell>{children}</AppShell>
}

function GuestOnly({ children }) {
  const { authReady, isLoggedIn, profileComplete } = useLearner()
  if (!authReady) return null
  if (isDemoMode || isLoggedIn) return <Navigate to={isDemoMode || profileComplete ? '/dashboard' : '/complete-profile'} replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/signup" element={<GuestOnly><SignUp /></GuestOnly>} />
      <Route path="/forgot-password" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
      {/* Not GuestOnly: the email link signs the learner into a recovery session before they set a new password. */}
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/onboarding" element={<Navigate to={isDemoMode ? '/dashboard' : '/login'} replace />} />
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
      <Route path="/courses" element={<RequireAuth><Courses /></RequireAuth>} />
      <Route path="/courses/:id" element={<RequireAuth><CourseDetail /></RequireAuth>} />
      <Route path="/training-management" element={<RequireAuth><TrainingManagement /></RequireAuth>} />
      <Route path="/complete-profile" element={<RequireAuth><CompleteProfile /></RequireAuth>} />
      <Route path="/competencies" element={<RequireAuth><Competencies /></RequireAuth>} />
      <Route path="/assessments" element={<RequireAuth><Assessments /></RequireAuth>} />
      <Route path="/certificates" element={<RequireAuth><Certificates /></RequireAuth>} />
      <Route path="/leaderboard" element={<RequireAuth><Leaderboard /></RequireAuth>} />
      <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function LearningApp() {
  return (
    <LearnerProvider>
      <AppRoutes />
    </LearnerProvider>
  )
}
