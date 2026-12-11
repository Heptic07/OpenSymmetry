import { useEffect, useState } from 'react'
import { Activity, BarChart3, CalendarDays, Dumbbell, Home, Play, Plus, Settings, Sparkles, TimerReset } from 'lucide-react'
import type { WorkoutSession } from './domain/types'
import { exercises } from './data/exercises'
import { clearActiveWorkout, loadActiveWorkout, loadWorkoutHistory, saveActiveWorkout, saveCompletedWorkout, mergeWorkoutHistory, saveWorkoutHistory } from './data/storage'
import WorkoutView from './features/workouts/WorkoutView'
import HistoryView from './features/history/HistoryView'
import ProgressView from './features/progress/ProgressView'
import SettingsView from './features/settings/SettingsView'
import { migrateLocalStorage, putStoredWorkout } from './data/indexedDb'

type NavItem = { label: string; icon: typeof Home }

const navItems: NavItem[] = [
  { label: 'Today', icon: Home },
  { label: 'History', icon: CalendarDays },
  { label: 'Progress', icon: BarChart3 },
  { label: 'Exercises', icon: Dumbbell },
  { label: 'Settings', icon: Settings },
]

const muscleGroups = [
  { name: 'Chest', value: 78, color: 'lime' },
  { name: 'Back', value: 64, color: 'teal' },
  { name: 'Legs', value: 42, color: 'amber' },
  { name: 'Shoulders', value: 31, color: 'purple' },
]

function App() {
  const [active, setActive] = useState('Today')
  const [workout, setWorkout] = useState<WorkoutSession | null>(() => loadActiveWorkout())
  const [history] = useState(() => loadWorkoutHistory())
  useEffect(() => {
    let cancelled = false
    migrateLocalStorage().then((items) => {
      if (cancelled) return
      const completed = items.filter((item) => item.completedAt)
      setHistoryState((current) => mergeWorkoutHistory(current, completed))
      const saved = items.find((item) => !item.completedAt && !loadWorkoutHistory().some(({ id }) => id === item.id))
      if (saved) setWorkout((current) => current ?? saved)
    }).catch(() => undefined)
    return () => { cancelled = true }
  }, [])
  const [historyState, setHistoryState] = useState(history)
  const [started, setStarted] = useState(Boolean(workout))
  useEffect(() => { if (workout) { saveActiveWorkout(workout); void putStoredWorkout(workout).catch(() => undefined) } }, [workout])
  function startWorkout() { const next = workout ?? { id: crypto.randomUUID(), startedAt: new Date().toISOString(), exercises: [{ exerciseId: exercises[0].id, sets: [{ id: crypto.randomUUID(), reps: 8, load: 0, completed: false }] }] }; setWorkout(next); setStarted(true) }
  function finishWorkout() { if (workout) { const completed = { ...workout, completedAt: new Date().toISOString() }; saveCompletedWorkout(completed); void putStoredWorkout(completed).catch(() => undefined); setHistoryState((items) => [completed, ...items]) } clearActiveWorkout(); setWorkout(null); setStarted(false); setActive('History') }
  if (started && workout) return <WorkoutView workout={workout} exercises={exercises} onChange={setWorkout} onFinish={finishWorkout} onExit={() => setStarted(false)} />
  function importWorkouts(items: WorkoutSession[]) {
    const merged = mergeWorkoutHistory(historyState, items)
    saveWorkoutHistory(merged)
    setHistoryState(merged)
    return merged.length - historyState.length
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Sparkles size={17} /></span><span>OpenSymmetry</span></div>
        <div className="profile-card"><div className="avatar">TS</div><div><strong>Training space</strong><span>Local-first profile</span></div></div>
        <nav aria-label="Primary navigation">
          {navItems.map(({ label, icon: Icon }) => <button key={label} aria-label={label} aria-current={active === label ? 'page' : undefined} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => setActive(label)}><Icon size={18} /><span>{label}</span></button>)}
        </nav>
      </aside>
      <main className="main-content">
        <header className="topbar"><div><span className="eyebrow">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span><h1>{active === 'Today' ? 'Today' : active}</h1></div><button className="icon-button" aria-label="Activity feed"><Activity size={19} /></button></header>
        {active === 'History' ? <HistoryView history={historyState} /> : active === 'Progress' ? <ProgressView history={historyState} /> : active === 'Settings' ? <SettingsView workouts={historyState} onImport={importWorkouts} /> : active === 'Today' ? <>
          <section className="hero-card"><div><span className="eyebrow light">READY WHEN YOU ARE</span><h2>{workout ? 'Your workout is in progress.' : 'Build a stronger rhythm.'}</h2><p>{workout ? 'Log your sets as you go. Your progress stays on this device.' : 'Track every set, see every muscle, and keep your training yours.'}</p><button className="primary-button" onClick={startWorkout}><Play size={16} fill="currentColor" />{workout ? 'Continue workout' : 'Start workout'}</button></div><div className="hero-orbit"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><Dumbbell size={60} strokeWidth={1.2} /></div></section>
          <section className="section-heading"><div><span className="eyebrow">SAMPLE DATA</span><h2>Training snapshot</h2></div><button className="text-button" onClick={() => setActive('Progress')}>View progress <span>→</span></button></section>
          <div className="stat-grid"><article className="stat-card"><span className="stat-label">Sessions</span><strong>3 <small>/ 4</small></strong><div className="mini-bars"><i /><i /><i /><i className="muted" /></div></article><article className="stat-card"><span className="stat-label">Total volume</span><strong>12,480 <small>kg</small></strong><span className="trend positive">↗ 8.4% from last week</span></article><article className="stat-card"><span className="stat-label">Current streak</span><strong>6 <small>days</small></strong><span className="trend">Keep the rhythm going</span></article></div>
          <section className="content-grid"><article className="panel muscle-panel"><div className="panel-heading"><div><span className="eyebrow">MUSCLE BALANCE</span><h2>Sample muscle coverage</h2></div><button className="icon-button small" aria-label="Reset muscle view"><TimerReset size={16} /></button></div><div className="muscle-layout"><div className="body-map" aria-hidden="true"><div className="body-head" /><div className="body-torso" /><div className="body-arm left" /><div className="body-arm right" /><div className="body-leg left" /><div className="body-leg right" /></div><div className="muscle-list">{muscleGroups.map((muscle) => <div className="muscle-row" key={muscle.name}><span className={`dot ${muscle.color}`} /><div><strong>{muscle.name}</strong><span>{muscle.value}% trained</span></div><b>{muscle.value}</b></div>)}</div></div></article><article className="panel next-panel"><div className="panel-heading"><div><span className="eyebrow">UP NEXT</span><h2>Suggested session</h2></div><span className="duration">42 min</span></div><div className="session-art"><div className="session-icon"><Dumbbell size={28} /></div><div><strong>Upper body strength</strong><span>6 exercises · moderate</span></div></div><div className="exercise-preview"><span>01</span><strong>Incline dumbbell press</strong><small>Chest · Shoulders</small></div><div className="exercise-preview"><span>02</span><strong>Single-arm row</strong><small>Back · Biceps</small></div><button className="secondary-button" onClick={startWorkout}><Plus size={16} />Start or resume workout</button></article></section>
        </> : <section className="empty-state panel"><div className="empty-icon"><Dumbbell /></div><h2>{active} is coming next</h2><p>The foundation is ready. This screen will become part of the next development slice.</p></section>}
      </main>
    </div>
  )
}

export default App
