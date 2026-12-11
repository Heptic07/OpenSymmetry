import type { MuscleGroup, WorkoutSession } from './types'
import { findExercise } from '../data/exercises'

export type MuscleSummary = Record<MuscleGroup, number>
export function calculateMuscleSummary(history: WorkoutSession[]): MuscleSummary { const result: MuscleSummary = { chest: 0, back: 0, legs: 0, shoulders: 0, biceps: 0, triceps: 0, core: 0 }; history.forEach((workout) => workout.exercises.forEach((item) => { const exercise = findExercise(item.exerciseId); if (!exercise) return; const sets = item.sets.filter((set) => set.completed).length; exercise.primaryMuscles.forEach((muscle) => { result[muscle] += sets * 2 }); exercise.secondaryMuscles.forEach((muscle) => { result[muscle] += sets }) })); return result }
export function totalCompletedSets(history: WorkoutSession[]) { return history.reduce((total, workout) => total + workout.exercises.reduce((count, item) => count + item.sets.filter((set) => set.completed).length, 0), 0) }
export function totalVolume(history: WorkoutSession[]) { return history.reduce((total, workout) => total + workout.exercises.reduce((exerciseTotal, item) => exerciseTotal + item.sets.filter((set) => set.completed).reduce((setTotal, set) => setTotal + set.reps * set.load, 0), 0), 0) }
export function highestLoad(history: WorkoutSession[]) { return history.reduce((highest, workout) => Math.max(highest, ...workout.exercises.flatMap((item) => item.sets.filter((set) => set.completed).map((set) => set.load))), 0) }

export function personalRecords(history: WorkoutSession[]) { const records = new Map<string, number>(); history.forEach((workout) => workout.exercises.forEach((item) => item.sets.filter((set) => set.completed).forEach((set) => { records.set(item.exerciseId, Math.max(records.get(item.exerciseId) ?? 0, set.load)) }))); return [...records.entries()].map(([exerciseId, load]) => ({ exerciseId, load })) }

export function volumeByDay(history: WorkoutSession[]) { const days = new Map<string, number>(); history.forEach((workout) => { const day = (workout.completedAt ?? workout.startedAt).slice(0, 10); const volume = workout.exercises.reduce((total, item) => total + item.sets.filter((set) => set.completed).reduce((sets, set) => sets + set.reps * set.load, 0), 0); days.set(day, (days.get(day) ?? 0) + volume) }); return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-7) }
