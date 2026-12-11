import { CalendarDays, ChevronRight, Dumbbell, Trophy } from 'lucide-react'
import type { WorkoutSession } from '../../domain/types'
import { findExercise } from '../../data/exercises'

type Props = { history: WorkoutSession[] }

export default function HistoryView({ history }: Props) {
  return <section className="history-view"><div className="section-heading"><div><span className="eyebrow">TRAINING LOG</span><h2>Workout history</h2></div><span className="history-count">{history.length} completed</span></div>{history.length === 0 ? <div className="empty-state panel"><div className="empty-icon"><CalendarDays /></div><h2>Your history starts here</h2><p>Finish your first workout and it will appear here automatically.</p></div> : <div className="history-list">{history.map((workout) => <article className="history-card" key={workout.id}><div className="history-date"><strong>{new Date(workout.completedAt ?? workout.startedAt).toLocaleDateString(undefined, { day: '2-digit' })}</strong><span>{new Date(workout.completedAt ?? workout.startedAt).toLocaleDateString(undefined, { month: 'short' }).toUpperCase()}</span></div><div className="history-info"><strong>Upper body strength</strong><span>{workout.exercises.length} exercises · {workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0)} sets</span><small>{workout.exercises.slice(0, 3).map((exercise) => findExercise(exercise.exerciseId)?.name).filter(Boolean).join(' · ')}</small></div><div className="history-badge"><Trophy size={15} /><span>Completed</span></div><ChevronRight size={18} className="history-arrow" /></article>)}</div>}</section>
}
