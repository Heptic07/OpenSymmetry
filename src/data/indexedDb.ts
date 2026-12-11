import type { WorkoutSession } from '../domain/types'
import { isWorkoutSession } from './transfer'

const DB_NAME = 'opensymmetry'
const DB_VERSION = 1
const STORE = 'workouts'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getStoredWorkouts(): Promise<WorkoutSession[]> {
  const db = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAll()
      request.onsuccess = () => resolve(request.result.filter(isWorkoutSession))
      request.onerror = () => reject(request.error)
    })
  } finally { db.close() }
}

export async function putStoredWorkout(workout: WorkoutSession) {
  const db = await openDatabase()
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE, 'readwrite')
      transaction.oncomplete = () => resolve()
      transaction.onabort = () => reject(transaction.error)
      transaction.objectStore(STORE).put(workout)
    })
  } finally { db.close() }
}

export async function deleteStoredWorkout(id: string) {
  const db = await openDatabase()
  return new Promise<void>((resolve, reject) => { const request = db.transaction(STORE, 'readwrite').objectStore(STORE).delete(id); request.onsuccess = () => resolve(); request.onerror = () => reject(request.error) })
}

export async function migrateLocalStorage() {
  const existing = await getStoredWorkouts()
  if (existing.length) return existing
  const active = localStorage.getItem('opensymmetry.active-workout')
  const history = localStorage.getItem('opensymmetry.workout-history')
  const parsed: WorkoutSession[] = []
  try { if (active) parsed.push(JSON.parse(active) as WorkoutSession); if (history) parsed.push(...(JSON.parse(history) as WorkoutSession[])) } catch { return [] }
  const valid = parsed.filter(isWorkoutSession)
  for (const workout of valid) await putStoredWorkout(workout)
  return valid
}
