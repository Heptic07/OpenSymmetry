import type { WorkoutSession } from '../domain/types'
import { isWorkoutSession } from './transfer'

const ACTIVE_WORKOUT_KEY = 'opensymmetry.active-workout'
const HISTORY_KEY = 'opensymmetry.workout-history'

export function loadActiveWorkout(): WorkoutSession | null {
  const raw = localStorage.getItem(ACTIVE_WORKOUT_KEY)
  if (!raw) return null
  try {
    const value: unknown = JSON.parse(raw)
    return isWorkoutSession(value) && !value.completedAt && !loadWorkoutHistory().some(({ id }) => id === value.id) ? value : null
  } catch { return null }
}

export function saveActiveWorkout(workout: WorkoutSession) {
  localStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(workout))
}

export function clearActiveWorkout() {
  localStorage.removeItem(ACTIVE_WORKOUT_KEY)
}

export function loadWorkoutHistory(): WorkoutSession[] {
  const raw = localStorage.getItem(HISTORY_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isWorkoutSession)
  } catch { return [] }
}

export function saveCompletedWorkout(workout: WorkoutSession) {
  const history = loadWorkoutHistory().filter((item) => item.id !== workout.id)
  localStorage.setItem(HISTORY_KEY, JSON.stringify([{ ...workout, completedAt: workout.completedAt ?? new Date().toISOString() }, ...history]))
}

export function saveWorkoutHistory(history: WorkoutSession[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function mergeWorkoutHistory(current: WorkoutSession[], incoming: WorkoutSession[]) {
  const merged = new Map(current.map((item) => [item.id, item]))
  for (const item of incoming) {
    if (item.completedAt && !merged.has(item.id)) merged.set(item.id, item)
  }
  return [...merged.values()].sort((a, b) => Date.parse(b.completedAt ?? b.startedAt) - Date.parse(a.completedAt ?? a.startedAt))
}
