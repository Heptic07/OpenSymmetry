import { useMemo, useState } from 'react'
import { ArrowLeft, Check, ChevronDown, Clock3, Dumbbell, Plus, Save, Trash2 } from 'lucide-react'
import type { Exercise, WorkoutSession } from '../../domain/types'
import { findExercise } from '../../data/exercises'
import './workout.css'

type Props = { workout: WorkoutSession; exercises: Exercise[]; onChange: (workout: WorkoutSession) => void; onFinish: () => void; onExit: () => void }

export default function WorkoutView({ workout, exercises, onChange, onFinish, onExit }: Props) {
  const [seconds, setSeconds] = useState(0)
  const [selectedExercise, setSelectedExercise] = useState(workout.exercises[0]?.exerciseId ?? exercises[0].id)
  const active = useMemo(() => workout.exercises.find((item) => item.exerciseId === selectedExercise), [selectedExercise, workout.exercises])
  const activeDefinition = findExercise(selectedExercise)!

  function addExercise(id: string) {
    if (workout.exercises.some((item) => item.exerciseId === id)) { setSelectedExercise(id); return }
    const next = { ...workout, exercises: [...workout.exercises, { exerciseId: id, sets: [{ id: crypto.randomUUID(), reps: 8, load: 0, completed: false }] }] }
    onChange(next); setSelectedExercise(id)
  }

  function updateSet(setId: string, field: 'reps' | 'load', value: number) {
    onChange({ ...workout, exercises: workout.exercises.map((item) => item.exerciseId === selectedExercise ? { ...item, sets: item.sets.map((set) => set.id === setId ? { ...set, [field]: value } : set) } : item) })
  }

  function toggleSet(setId: string) {
    onChange({ ...workout, exercises: workout.exercises.map((item) => item.exerciseId === selectedExercise ? { ...item, sets: item.sets.map((set) => set.id === setId ? { ...set, completed: !set.completed } : set) } : item) })
  }

  function addSet() {
    onChange({ ...workout, exercises: workout.exercises.map((item) => item.exerciseId === selectedExercise ? { ...item, sets: [...item.sets, { id: crypto.randomUUID(), reps: 8, load: 0, completed: false }] } : item) })
  }

  return <main className="workout-screen">
    <header className="workout-header"><button className="icon-button" onClick={onExit} aria-label="Exit workout"><ArrowLeft size={19} /></button><div><span className="eyebrow">ACTIVE WORKOUT</span><h1>Upper body strength</h1></div><button className="finish-button" onClick={onFinish}><Save size={15} />Finish</button></header>
    <div className="workout-meta"><span><Clock3 size={15} /> {Math.floor(seconds / 60).toString().padStart(2, '0')}:{(seconds % 60).toString().padStart(2, '0')}</span><button className="timer-button" onClick={() => setSeconds((value) => value + 30)}>+ 30 sec rest</button></div>
    <div className="workout-layout"><aside className="exercise-queue"><span className="eyebrow">EXERCISES</span>{workout.exercises.map((item, index) => { const exercise = findExercise(item.exerciseId)!; const complete = item.sets.length > 0 && item.sets.every((set) => set.completed); return <button key={item.exerciseId} className={`queue-item ${selectedExercise === item.exerciseId ? 'selected' : ''}`} onClick={() => setSelectedExercise(item.exerciseId)}><span>{complete ? <Check size={14} /> : `0${index + 1}`}</span><strong>{exercise.name}</strong><small>{item.sets.filter((set) => set.completed).length}/{item.sets.length} sets</small></button> })}<label className="add-exercise"><Plus size={15} /><select aria-label="Add exercise" value="" onChange={(event) => event.target.value && addExercise(event.target.value)}><option value="">Add exercise</option>{exercises.map((exercise) => <option key={exercise.id} value={exercise.id}>{exercise.name}</option>)}</select></label></aside>
      <section className="set-panel"><div className="exercise-title"><div className="exercise-badge"><Dumbbell size={24} /></div><div><span className="eyebrow">{activeDefinition.equipment} · {activeDefinition.primaryMuscles.join(' / ')}</span><h2>{activeDefinition.name}</h2><p>{activeDefinition.instructions}</p></div></div><div className="set-table"><div className="set-head"><span>SET</span><span>REPS</span><span>LOAD (KG)</span><span>DONE</span></div>{active?.sets.map((set, index) => <div className={`set-row ${set.completed ? 'completed' : ''}`} key={set.id}><b>{index + 1}</b><input aria-label={`Set ${index + 1} reps`} type="number" min="0" value={set.reps} onChange={(event) => updateSet(set.id, 'reps', Number(event.target.value))} /><input aria-label={`Set ${index + 1} load`} type="number" min="0" value={set.load} onChange={(event) => updateSet(set.id, 'load', Number(event.target.value))} /><button className="complete-set" aria-label={`Complete set ${index + 1}`} aria-pressed={set.completed} onClick={() => toggleSet(set.id)}><Check size={18} /></button></div>)}</div><div className="set-actions"><button className="secondary-button" onClick={addSet}><Plus size={16} />Add set</button></div></section></div>
  </main>
}
