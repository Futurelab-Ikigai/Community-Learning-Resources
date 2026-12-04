import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, CalendarDays, CheckCircle, Clock3, MapPin,
  MonitorPlay, Plus, Trash2, Users, X,
} from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courseById, electiveCourses, mandatoryCourses } from '../data/courses'
import { stateNames } from '../data/geography'
import { formatDate, getTranslated, getUIText, translateText } from '../lib/i18n'
import {
  createTraining, deleteTraining, isTrainingCompleted, loadTrainings,
  setRegistration, trainingModes,
} from '../lib/trainings'
import { Badge, KPICard } from '../components/ui'

const emptyForm = {
  courseId: '',
  state: '',
  date: '',
  time: '10:00',
  durationMinutes: '60',
  mode: 'in_person',
  venue: '',
  facilitator: '',
  seats: '30',
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  )
}

const inputClass = 'w-full h-10 px-3 rounded-xl border border-border bg-input-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30'

function CreateTrainingForm({ language, defaultState, onCancel, onCreated }) {
  const [form, setForm] = useState({ ...emptyForm, state: defaultState })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const today = new Date().toISOString().slice(0, 10)

  const update = field => event => setForm(current => ({ ...current, [field]: event.target.value }))

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await createTraining(form)
      onCreated()
    } catch {
      setError(getUIText('training_save_failed', language))
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="bg-card border border-border rounded-2xl shadow-sm p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-foreground">{getUIText('create_training', language)}</h2>
        <button type="button" onClick={onCancel} className="w-8 h-8 rounded-xl hover:bg-muted flex items-center justify-center" aria-label={getUIText('cancel', language)}>
          <X size={16} className="text-muted-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Field label={getUIText('training_module', language)}>
            <select required value={form.courseId} onChange={update('courseId')} className={inputClass}>
              <option value="" disabled>{getUIText('select_module', language)}</option>
              <optgroup label={getUIText('mandatory', language)}>
                {mandatoryCourses.map(course => (
                  <option key={course.id} value={course.id}>{course.code} · {getTranslated(course, 'title', language)}</option>
                ))}
              </optgroup>
              <optgroup label={getUIText('elective', language)}>
                {electiveCourses.map(course => (
                  <option key={course.id} value={course.id}>{course.code} · {getTranslated(course, 'title', language)}</option>
                ))}
              </optgroup>
            </select>
          </Field>
        </div>
        <Field label={getUIText('state', language)}>
          <select required value={form.state} onChange={update('state')} className={inputClass}>
            <option value="" disabled>{getUIText('select_state', language)}</option>
            {stateNames.map(state => <option key={state} value={state}>{translateText(state, language)}</option>)}
          </select>
        </Field>
        <Field label={getUIText('training_date', language)}>
          <input required type="date" min={today} value={form.date} onChange={update('date')} className={inputClass} />
        </Field>
        <Field label={getUIText('training_time', language)}>
          <input required type="time" value={form.time} onChange={update('time')} className={inputClass} />
        </Field>
        <Field label={getUIText('training_duration', language)}>
          <input required type="number" min="15" max="600" step="15" value={form.durationMinutes} onChange={update('durationMinutes')} className={inputClass} />
        </Field>
        <Field label={getUIText('training_mode', language)}>
          <select value={form.mode} onChange={update('mode')} className={inputClass}>
            {trainingModes.map(mode => <option key={mode} value={mode}>{getUIText(mode, language)}</option>)}
          </select>
        </Field>
        <Field label={getUIText('training_venue', language)}>
          <input required type="text" maxLength={160} value={form.venue} onChange={update('venue')} className={inputClass} />
        </Field>
        <Field label={getUIText('training_facilitator', language)}>
          <input required type="text" maxLength={120} value={form.facilitator} onChange={update('facilitator')} className={inputClass} />
        </Field>
        <Field label={getUIText('training_seats', language)}>
          <input required type="number" min="1" max="1000" value={form.seats} onChange={update('seats')} className={inputClass} />
        </Field>
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

      <div className="mt-5 flex items-center gap-2">
        <button type="submit" disabled={saving} className="px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 disabled:opacity-50">
          {getUIText('create_training', language)}
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2.5 rounded-full border border-border text-sm font-semibold text-foreground hover:bg-muted/60">
          {getUIText('cancel', language)}
        </button>
      </div>
    </form>
  )
}

export default function TrainingManagement() {
  const { language, profile } = useLearner()
  // Trainings run state by state: start on the learner's own state when it is a programme state.
  const profileState = stateNames.includes(profile?.state) ? profile.state : ''
  const [stateFilter, setStateFilter] = useState(profileState)
  const [allTrainings, setTrainings] = useState([])
  const [loadFailed, setLoadFailed] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const refresh = useCallback(async () => {
    try {
      setTrainings(await loadTrainings())
      setLoadFailed(false)
    } catch {
      setLoadFailed(true)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const trainings = stateFilter ? allTrainings.filter(training => training.state === stateFilter) : allTrainings

  const upcoming = trainings.filter(training => !isTrainingCompleted(training))
  const completed = trainings.filter(training => isTrainingCompleted(training)).reverse()
  const registeredCount = upcoming.filter(training => training.registered).length
  const completedHours = Math.round(completed.reduce((total, training) => total + training.durationMinutes, 0) / 6) / 10

  async function toggleRegistration(training) {
    try {
      await setRegistration(training.id, !training.registered)
    } finally {
      refresh()
    }
  }

  async function remove(training) {
    try {
      await deleteTraining(training.id)
    } finally {
      refresh()
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">
            {getUIText('training_management', language)}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {getUIText('training_management_subtitle', language)}
          </p>
        </div>
        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-foreground text-background text-sm font-bold shadow-sm hover:opacity-90 shrink-0"
          >
            <Plus size={15} />
            {getUIText('create_training', language)}
          </button>
        )}
      </div>

      {showForm && (
        <CreateTrainingForm
          language={language}
          defaultState={stateFilter || profileState}
          onCancel={() => setShowForm(false)}
          onCreated={() => { setShowForm(false); refresh() }}
        />
      )}

      <div className="flex items-center gap-2">
        <MapPin size={15} className="text-muted-foreground shrink-0" />
        <select
          value={stateFilter}
          onChange={event => setStateFilter(event.target.value)}
          aria-label={getUIText('state', language)}
          className="h-9 px-3 rounded-xl border border-border bg-card text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-[#F0D679]"
        >
          <option value="">{getUIText('all_states', language)}</option>
          {stateNames.map(state => <option key={state} value={state}>{translateText(state, language)}</option>)}
        </select>
      </div>

      {loadFailed && (
        <p className="text-sm text-destructive">{getUIText('trainings_load_failed', language)}</p>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label={getUIText('upcoming_trainings', language)}
          value={String(upcoming.length)}
          sub={getUIText('scheduled_sessions', language)}
          icon={CalendarDays}
          color="blue"
        />
        <KPICard
          label={getUIText('registered_trainings', language)}
          value={String(registeredCount)}
          sub={getUIText('your_confirmed_sessions', language)}
          icon={CheckCircle}
          color="green"
        />
        <KPICard
          label={getUIText('completed_trainings', language)}
          value={String(completed.length)}
          sub={getUIText('sessions_attended', language)}
          icon={Users}
          color="purple"
        />
        <KPICard
          label={getUIText('training_hours', language)}
          value={`${completedHours}h`}
          sub={getUIText('instructor_led_learning', language)}
          icon={Clock3}
          color="yellow"
        />
      </div>

      <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <CalendarDays size={16} className="text-muted-foreground" />
          <h2 className="font-display font-bold text-foreground">
            {getUIText('upcoming_trainings', language)}
          </h2>
        </div>

        {upcoming.length === 0 && (
          <p className="p-6 text-sm text-muted-foreground text-center">{getUIText('no_upcoming_trainings', language)}</p>
        )}

        <div className="divide-y divide-border">
          {upcoming.map(training => {
            const course = courseById[training.courseId]
            const seatsLeft = Math.max(0, training.seats - training.booked)

            return (
              <article key={training.id} className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl fl-accent-blue flex items-center justify-center shrink-0">
                    {training.mode === 'online' ? <MonitorPlay size={22} /> : <CalendarDays size={22} />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge color={training.mode === 'online' ? 'blue' : training.mode === 'hybrid' ? 'purple' : 'green'}>
                        {getUIText(training.mode, language)}
                      </Badge>
                      {training.registered && <Badge color="green">{getUIText('registered', language)}</Badge>}
                      {training.createdByMe && <Badge color="yellow">{getUIText('created_by_you', language)}</Badge>}
                      {training.state && <Badge color="gray">{translateText(training.state, language)}</Badge>}
                    </div>
                    <h3 className="font-display font-bold text-foreground">
                      {course ? getTranslated(course, 'title', language) : training.courseId}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {getUIText('training_session', language)} · {training.facilitator}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {formatDate(training.scheduledAt, language)} · {formatTime(training.scheduledAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} />
                        {training.durationMinutes} {getUIText('minutes_short', language)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} />
                        {training.venue}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={13} />
                        {seatsLeft} {getUIText('seats_left', language)}
                      </span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <button
                      type="button"
                      aria-pressed={training.registered}
                      disabled={!training.registered && seatsLeft === 0}
                      onClick={() => toggleRegistration(training)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-colors disabled:opacity-40 ${
                        training.registered
                          ? 'bg-muted text-foreground hover:bg-muted/70'
                          : 'bg-primary text-primary-foreground hover:opacity-90'
                      }`}
                    >
                      {getUIText(training.registered ? 'cancel_registration' : 'register', language)}
                    </button>
                    {course && (
                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-border text-xs font-bold text-foreground hover:bg-muted/60 transition-colors"
                      >
                        <BookOpen size={13} />
                        {getUIText('view_course', language)}
                      </Link>
                    )}
                    {training.createdByMe && (
                      <button
                        type="button"
                        onClick={() => remove(training)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 size={13} />
                        {getUIText('delete_training', language)}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {completed.length > 0 && (
        <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center gap-2">
            <CheckCircle size={16} className="text-muted-foreground" />
            <h2 className="font-display font-bold text-foreground">
              {getUIText('completed_trainings', language)}
            </h2>
          </div>
          {completed.map(training => {
            const course = courseById[training.courseId]
            return (
              <div key={training.id} className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl fl-accent-green flex items-center justify-center shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {course ? getTranslated(course, 'title', language) : training.courseId}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(training.scheduledAt, language)} · {training.durationMinutes} {getUIText('minutes_short', language)}
                    {training.state && ` · ${translateText(training.state, language)}`}
                  </p>
                </div>
                <Badge color="green">{getUIText('completed', language)}</Badge>
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}
