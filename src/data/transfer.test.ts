import { describe, expect, it } from 'vitest'
import { createBackup, parseBackup } from './transfer'
import { mergeWorkoutHistory } from './storage'
import type { WorkoutSession } from '../domain/types'

const workout: WorkoutSession = {
  id: 'workout',
  startedAt: '2026-12-10T10:00:00Z',
  completedAt: '2026-12-10T11:00:00Z',
  exercises: [{
    exerciseId: 'goblet-squat',
    sets: [{ id: 'set', reps: 8, load: 12, completed: true }],
  }],
}

describe('workout backup', () => {
  it('round-trips completed workouts through JSON', () => {
    const backup = createBackup([workout])
    expect(parseBackup(JSON.parse(JSON.stringify(backup)))).toEqual(backup)
  })

  it('rejects a malformed set even when the other workout is valid', () => {
    const backup = { ...createBackup([workout]), workouts: [workout, { ...workout, exercises: [{ exerciseId: 'goblet-squat', sets: [null] }] }] }
    expect(() => parseBackup(backup)).toThrow('valid completed workouts')
  })

  it('preserves local records and adds new records once', () => {
    const newWorkout = { ...workout, id: 'new', completedAt: '2026-12-11T11:00:00Z' }
    expect(mergeWorkoutHistory([workout], [{ ...workout, exercises: [] }, newWorkout, newWorkout]))
      .toEqual([newWorkout, workout])
  })
})
