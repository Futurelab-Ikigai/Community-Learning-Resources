// Stakeholder demos: skip login and keep the full course flow unlocked.
// Set VITE_DEMO_MODE=false for production (real auth + sequential course locks).
export const isDemoMode = import.meta.env.VITE_DEMO_MODE !== 'false'

/** When true, pre-test → video → post-test → reading → certificate gates apply. */
export const lockCourseFlow = !isDemoMode

export const demoProfile = {
  name: 'Demo Learner',
  email: 'demo@communitylearning.org',
  role: 'Panchayat Secretary',
  state: 'Odisha',
  district: 'Khordha',
  block: 'Bhubaneswar',
  panchayat: 'Demo Gram Panchayat',
  registeredAt: new Date().toISOString(),
}
