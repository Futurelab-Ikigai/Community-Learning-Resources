// Mock learner progress for stakeholder demos, so the dashboard shows a
// realistic mid-programme learner instead of empty states. Dates are relative
// to today so the streak and "recent" activity always look current.

import { courseById } from './courses'

const DAY = 24 * 3600 * 1000

function daysAgo(n) {
  return new Date(Date.now() - n * DAY).toISOString()
}

function test(percent, n) {
  const total = 10
  return {
    score: Math.round((percent / 100) * total),
    total,
    percent,
    bestPercent: percent,
    attempts: 1,
    lastAt: daysAgo(n),
  }
}

// [courseId, completed daysAgo, pre %, post %, minutes]
const completedCourses = [
  ['M01', 26, 50, 90, 145],
  ['M02', 22, 40, 80, 160],
  ['M14', 18, 50, 90, 130],
  ['E08', 15, 40, 80, 120],
  ['M03', 9, 60, 90, 150],
  ['E14', 6, 50, 100, 110],
  ['E15', 4, 40, 90, 115],
]

// [courseId, started daysAgo, pre % (or null), modules done, minutes]
const inProgressCourses = [
  ['M04', 3, 50, 1, 70],
  ['M05', 1, 40, 0, 25],
  ['E01', 2, null, 1, 45],
]

export function buildDemoProgress() {
  const progress = {}

  for (const [id, n, pre, post, minutes] of completedCourses) {
    const course = courseById[id]
    if (!course) continue
    progress[id] = {
      enrolledAt: daysAgo(n + 2),
      modulesDone: course.modules.map(m => m.id),
      preTest: test(pre, n + 2),
      postTest: test(post, n),
      feedback: { rating: 5, comment: '', at: daysAgo(n) },
      timeMinutes: minutes,
      completedAt: daysAgo(n),
    }
  }

  for (const [id, n, pre, modules, minutes] of inProgressCourses) {
    const course = courseById[id]
    if (!course) continue
    progress[id] = {
      enrolledAt: daysAgo(n),
      modulesDone: course.modules.slice(0, modules).map(m => m.id),
      preTest: pre === null ? null : test(pre, n),
      postTest: null,
      feedback: null,
      timeMinutes: minutes,
      completedAt: null,
    }
  }

  // 10-day current streak plus scattered earlier sessions.
  const activityDays = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 15, 18, 20, 22, 24, 26, 28]
  const activityDates = activityDays.map(n => daysAgo(n).slice(0, 10)).reverse()

  return { progress, activityDates }
}
