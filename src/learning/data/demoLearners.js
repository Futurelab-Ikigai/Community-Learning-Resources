// Deterministic demo cohort used by the programme dashboard and leaderboards
// until live learner data is connected. Generated from a seeded PRNG so the
// numbers are stable across reloads.

import { courses, mandatoryCourses } from './courses'
import { functionaryProfiles } from './profileData'

function mulberry32(seed) {
  let a = seed
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildLearners() {
  const rand = mulberry32(20260702)
  return functionaryProfiles.map((person, index) => {
    const mandatoryDone = Math.floor(rand() * 15)
    const electiveDone = Math.floor(rand() * 9)
    const completed = mandatoryDone + electiveDone
    const inProgress = completed >= courses.length ? 0 : Math.floor(rand() * 3)
    const prePct = 35 + Math.floor(rand() * 30)
    const postPct = Math.min(prePct + 10 + Math.floor(rand() * 30), 98)
    const active = rand() > 0.18

    return {
      id: person.id || `L${String(index + 1).padStart(4, '0')}`,
      name: person.name,
      role: person.role || 'Panchayat Functionary',
      email: person.email,
      mobile: person.mobile,
      gender: person.gender,
      education: person.education,
      age: person.age,
      state: person.state,
      district: person.district,
      block: person.block,
      panchayat: person.panchayat || 'Not mapped',
      onboardedOnIgot: person.onboardedOnIgot,
      igotId: person.igotId,
      mandatoryCompleted: mandatoryDone,
      electiveCompleted: electiveDone,
      coursesCompleted: completed,
      coursesInProgress: inProgress,
      avgPreScore: prePct,
      avgPostScore: postPct,
      learningHours: Math.round(completed * (2 + rand() * 2) * 10) / 10,
      streak: Math.floor(rand() * 21),
      points: completed * 120 + Math.floor(rand() * 200),
      lastActive: active ? 'this week' : 'over 30 days ago',
      active,
      lastCompletionDate: `2026-0${1 + Math.floor(rand() * 6)}-${String(1 + Math.floor(rand() * 28)).padStart(2, '0')}`,
    }
  })
}

export const demoLearners = buildLearners()

export const programmeStats = (() => {
  const total = demoLearners.length
  const active = demoLearners.filter(l => l.active).length
  const totalCompleted = demoLearners.reduce((s, l) => s + l.coursesCompleted, 0)
  const mandatoryAll = demoLearners.filter(l => l.mandatoryCompleted >= mandatoryCourses.length).length
  const avgPost = Math.round(demoLearners.reduce((s, l) => s + l.avgPostScore, 0) / total)
  const avgPre = Math.round(demoLearners.reduce((s, l) => s + l.avgPreScore, 0) / total)
  return {
    totalLearners: total,
    activeLearners: active,
    completionRate: Math.round((totalCompleted / (total * courses.length)) * 100),
    mandatoryGraduates: mandatoryAll,
    electiveEnrolments: demoLearners.reduce((s, l) => s + l.electiveCompleted, 0),
    avgPreScore: avgPre,
    avgPostScore: avgPost,
  }
})()
