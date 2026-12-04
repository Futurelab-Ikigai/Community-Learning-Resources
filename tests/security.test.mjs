import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('demo mode bypasses login while preserving the production auth guard', async () => {
  const routes = await read('src/learning/LearningApp.jsx')
  const demoMode = await read('src/learning/lib/demoMode.js')
  assert.match(routes, /if \(!isDemoMode && !isLoggedIn\) return <Navigate to="\/login"/)
  assert.match(routes, /isDemoMode \? '\/dashboard' : '\/login'/)
  assert.match(demoMode, /VITE_DEMO_MODE !== 'false'/)
  assert.match(demoMode, /export const lockCourseFlow = !isDemoMode/)
})

test('course detail gates steps only when lockCourseFlow is enabled', async () => {
  const source = await read('src/learning/pages/CourseDetail.jsx')
  assert.match(source, /import \{ lockCourseFlow \} from '\.\.\/lib\/demoMode'/)
  assert.match(source, /const videoLocked = lockCourseFlow && !preTaken/)
  assert.match(source, /const postLocked = lockCourseFlow && !videoDone/)
  assert.match(source, /const readingLocked = lockCourseFlow && !postPassed/)
})

test('the reserved programme dashboard is not exposed in the learner portal', async () => {
  const routes = await read('src/learning/LearningApp.jsx')
  const shell = await read('src/learning/components/AppShell.jsx')
  const reservedDashboard = await read('src/learning/pages/ProgrammeDashboard.jsx')

  assert.doesNotMatch(routes, /path="\/admin"/)
  assert.doesNotMatch(routes, /ProgrammeDashboard/)
  assert.doesNotMatch(shell, /to:\s*'\/admin'/)
  assert.doesNotMatch(shell, /programme_dashboard/)
  assert.match(reservedDashboard, /export default function ProgrammeDashboard/)
})

test('training management is a standalone learner feature', async () => {
  const routes = await read('src/learning/LearningApp.jsx')
  const shell = await read('src/learning/components/AppShell.jsx')
  const page = await read('src/learning/pages/TrainingManagement.jsx')

  assert.match(routes, /path="\/training-management"/)
  assert.match(routes, /<TrainingManagement \/>/)
  assert.match(shell, /to:\s*'\/training-management'/)
  assert.match(shell, /key:\s*'training_management'/)
  assert.match(page, /export default function TrainingManagement/)
  assert.match(page, /upcoming_trainings/)
  assert.match(page, /completed_trainings/)
  assert.match(page, /toggleRegistration/)
  assert.match(page, /to=\{`\/courses\/\$\{course\.id\}`\}/)
})

test('no paid provider credentials are read by browser code', async () => {
  const files = [
    'src/learning/LearningApp.jsx',
    'src/learning/context/LearnerContext.jsx',
  ]
  for (const file of files) {
    assert.doesNotMatch(await read(file), /VITE_(OPENAI|ANTHROPIC)_API_KEY/)
  }
})

test('no client branding remains in the white-label shell', async () => {
  const files = [
    'index.html',
    'src/index.css',
    'src/learning/lib/branding.js',
    'src/learning/lib/certificateImage.js',
    'src/learning/components/AppShell.jsx',
    'src/learning/components/AuthLayout.jsx',
    'src/learning/pages/Landing.jsx',
    'src/learning/pages/Certificates.jsx',
  ]
  for (const file of files) {
    assert.doesNotMatch(await read(file), /piramal|kaivalya|viksit|capacity building commission|\bCBC\b/i)
  }
})

test('demo cohort carries no real contact details', async () => {
  const data = await read('src/learning/data/profileData.js')
  assert.doesNotMatch(data, /@(gmail|yahoo|hotmail)\./i)
  assert.doesNotMatch(data, /"mobile": "\d/)
})
