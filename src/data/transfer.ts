import type { WorkoutSession } from '../domain/types'

export type BackupFile = { schemaVersion: 1; exportedAt: string; workouts: WorkoutSession[] }

const isDate = (value: unknown): value is string => typeof value === 'string' && Number.isFinite(Date.parse(value))
const isId = (value: unknown) => typeof value === 'string' && value.trim().length > 0
const isNumber = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0

export function isWorkoutSession(value: unknown): value is WorkoutSession {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<WorkoutSession>
  return isId(item.id) && isDate(item.startedAt)
    && (item.completedAt === undefined || isDate(item.completedAt))
    && Array.isArray(item.exercises)
    && item.exercises.every((exercise) => exercise && isId(exercise.exerciseId)
      && Array.isArray(exercise.sets)
      && exercise.sets.every((set: WorkoutSession['exercises'][number]['sets'][number]) =>
        set && isId(set.id) && isNumber(set.reps) && isNumber(set.load) && typeof set.completed === 'boolean'))
}

export function createBackup(workouts: WorkoutSession[]): BackupFile { return { schemaVersion: 1, exportedAt: new Date().toISOString(), workouts } }

export function parseBackup(value: unknown): BackupFile {
  if (!value || typeof value !== 'object') throw new Error('The backup must be a JSON object.')
  const backup = value as Partial<BackupFile>
  if (backup.schemaVersion !== 1 || !Array.isArray(backup.workouts)) throw new Error('Unsupported or invalid backup format.')
  if (!isDate(backup.exportedAt) || backup.workouts.some((workout) => !isWorkoutSession(workout) || !workout.completedAt)) {
    throw new Error('The backup must contain valid completed workouts.')
  }
  return backup as BackupFile
}

export function downloadBackup(workouts: WorkoutSession[]) { const blob = new Blob([JSON.stringify(createBackup(workouts), null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `opensymmetry-backup-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url) }
