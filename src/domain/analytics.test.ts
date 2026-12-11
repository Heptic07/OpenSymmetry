import { describe, expect, it } from 'vitest'
import { calculateMuscleSummary, highestLoad, personalRecords, totalCompletedSets, totalVolume, volumeByDay } from './analytics'
import type { WorkoutSession } from './types'

const workout: WorkoutSession = { id: 'w1', startedAt: '2026-12-10T10:00:00.000Z', completedAt: '2026-12-10T11:00:00.000Z', exercises: [{ exerciseId: 'incline-dumbbell-press', sets: [{ id: 's1', reps: 10, load: 20, completed: true }, { id: 's2', reps: 8, load: 22, completed: true }] }, { exerciseId: 'single-arm-row', sets: [{ id: 's3', reps: 10, load: 25, completed: false }] }] }

describe('workout analytics', () => {
  it('counts completed sets and volume only', () => { expect(totalCompletedSets([workout])).toBe(2); expect(totalVolume([workout])).toBe(376) })
  it('weights primary muscles more than secondary muscles', () => { const summary = calculateMuscleSummary([workout]); expect(summary.chest).toBe(4); expect(summary.shoulders).toBe(2); expect(summary.triceps).toBe(2) })
  it('finds the heaviest load and personal records', () => { expect(highestLoad([workout])).toBe(22); expect(personalRecords([workout])).toEqual([{ exerciseId: 'incline-dumbbell-press', load: 22 }]) })
  it('groups volume by completed workout day', () => { expect(volumeByDay([workout])).toEqual([['2026-12-10', 376]]) })
})
