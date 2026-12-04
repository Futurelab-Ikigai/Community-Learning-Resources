// Instructor-led trainings. With Supabase login on, trainings and seat
// registrations live in the `trainings` and `training_registrations` tables.
// In demo mode they are sample sessions plus anything created in this
// browser, kept in localStorage.

import { isDemoMode } from './demoMode'
import { isSupabaseConfigured, supabase } from './supabaseClient'

export const usesSupabaseTrainings = isSupabaseConfigured && !isDemoMode && Boolean(supabase)

export const trainingModes = ['in_person', 'online', 'hybrid']

const LOCAL_TRAININGS_KEY = 'vp-trainings-v1'
const LOCAL_REGISTRATIONS_KEY = 'vp-training-registrations-v1'

const DAY = 24 * 3600 * 1000

function atIst(daysFromNow, time) {
  const day = new Date(Date.now() + daysFromNow * DAY).toISOString().slice(0, 10)
  return new Date(`${day}T${time}:00+05:30`).toISOString()
}

// Demo sessions, dated relative to today so the schedule always looks current.
function sampleTrainings() {
  return [
    { id: 'sample-vision', courseId: 'F02', state: 'Odisha', scheduledAt: atIst(6, '10:00'), durationMinutes: 90, mode: 'hybrid', venue: 'State Training Centre + Online', facilitator: 'State Resource Team', seats: 40, booked: 31 },
    { id: 'sample-resources', courseId: 'S10', state: 'Gujarat', scheduledAt: atIst(13, '11:30'), durationMinutes: 60, mode: 'online', venue: 'Online session', facilitator: 'Community Finance Faculty', seats: 60, booked: 42 },
    { id: 'sample-listening', courseId: 'F04', state: 'Assam', scheduledAt: atIst(20, '10:00'), durationMinutes: 90, mode: 'in_person', venue: 'District Training Centre', facilitator: 'Leadership Practice Faculty', seats: 30, booked: 18 },
    { id: 'sample-conflict', courseId: 'F05', state: 'Andhra Pradesh', scheduledAt: atIst(-18, '10:00'), durationMinutes: 120, mode: 'online', venue: 'Online session', facilitator: 'Mediation Practice Team', seats: 80, booked: 76 },
  ]
}

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private browsing or blocked storage — changes last for this visit only.
  }
}

export function isTrainingCompleted(training, now = Date.now()) {
  return new Date(training.scheduledAt).getTime() + training.durationMinutes * 60000 < now
}

function fromRow(row, counts, registeredIds, userId) {
  return {
    id: row.id,
    courseId: row.course_code,
    state: row.state ?? '',
    scheduledAt: row.scheduled_at,
    durationMinutes: row.duration_minutes,
    mode: row.mode,
    venue: row.venue,
    facilitator: row.facilitator,
    seats: row.seats,
    booked: counts.get(row.id) ?? 0,
    registered: registeredIds.has(row.id),
    createdByMe: row.created_by === userId,
  }
}

export async function loadTrainings() {
  if (!usesSupabaseTrainings) {
    const registered = new Set(readLocal(LOCAL_REGISTRATIONS_KEY, ['sample-gpdp']))
    return [...sampleTrainings(), ...readLocal(LOCAL_TRAININGS_KEY, [])]
      // Like the Supabase seat count, `booked` includes this learner's own seat.
      .map(training => ({
        ...training,
        booked: (training.booked ?? 0) + (registered.has(training.id) ? 1 : 0),
        registered: registered.has(training.id),
      }))
      .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))
  }

  const [{ data: { user } }, trainingsResult, countsResult, registrationsResult] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('trainings').select('*').order('scheduled_at'),
    supabase.rpc('training_seat_counts'),
    supabase.from('training_registrations').select('training_id'),
  ])
  for (const result of [trainingsResult, countsResult, registrationsResult]) {
    if (result.error) throw result.error
  }
  const counts = new Map(countsResult.data.map(row => [row.training_id, Number(row.booked)]))
  const registeredIds = new Set(registrationsResult.data.map(row => row.training_id))
  return trainingsResult.data.map(row => fromRow(row, counts, registeredIds, user?.id))
}

// `input` holds courseId, state, date (YYYY-MM-DD), time (HH:MM, IST), durationMinutes,
// mode, venue, facilitator and seats.
export async function createTraining(input) {
  const scheduledAt = new Date(`${input.date}T${input.time}:00+05:30`).toISOString()
  const fields = {
    courseId: input.courseId,
    state: input.state,
    scheduledAt,
    durationMinutes: Number(input.durationMinutes),
    mode: input.mode,
    venue: input.venue.trim(),
    facilitator: input.facilitator.trim(),
    seats: Number(input.seats),
  }

  if (!usesSupabaseTrainings) {
    const training = { id: `local-${Date.now()}`, ...fields, booked: 0, createdByMe: true }
    writeLocal(LOCAL_TRAININGS_KEY, [...readLocal(LOCAL_TRAININGS_KEY, []), training])
    return training
  }

  const { error } = await supabase.from('trainings').insert({
    course_code: fields.courseId,
    state: fields.state,
    scheduled_at: fields.scheduledAt,
    duration_minutes: fields.durationMinutes,
    mode: fields.mode,
    venue: fields.venue,
    facilitator: fields.facilitator,
    seats: fields.seats,
  })
  if (error) throw error
}

export async function deleteTraining(id) {
  if (!usesSupabaseTrainings) {
    writeLocal(LOCAL_TRAININGS_KEY, readLocal(LOCAL_TRAININGS_KEY, []).filter(training => training.id !== id))
    return
  }
  const { error } = await supabase.from('trainings').delete().eq('id', id)
  if (error) throw error
}

export async function setRegistration(id, register) {
  if (!usesSupabaseTrainings) {
    const registered = new Set(readLocal(LOCAL_REGISTRATIONS_KEY, ['sample-gpdp']))
    if (register) registered.add(id)
    else registered.delete(id)
    writeLocal(LOCAL_REGISTRATIONS_KEY, [...registered])
    return
  }
  const { error } = register
    ? await supabase.from('training_registrations').insert({ training_id: id })
    : await supabase.from('training_registrations').delete().eq('training_id', id)
  if (error) throw error
}
