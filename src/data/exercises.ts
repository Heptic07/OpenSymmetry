import type { Exercise } from '../domain/types'

export const exercises: Exercise[] = [
  { id: 'incline-dumbbell-press', name: 'Incline dumbbell press', equipment: 'Dumbbells', primaryMuscles: ['chest'], secondaryMuscles: ['shoulders', 'triceps'], instructions: 'Set an incline bench, lower the dumbbells with control, then press evenly.' },
  { id: 'single-arm-row', name: 'Single-arm row', equipment: 'Dumbbell', primaryMuscles: ['back'], secondaryMuscles: ['biceps'], instructions: 'Brace your free hand and pull the dumbbell toward your hip without rotating.' },
  { id: 'goblet-squat', name: 'Goblet squat', equipment: 'Dumbbell', primaryMuscles: ['legs'], secondaryMuscles: ['core'], instructions: 'Keep the weight close to your chest and squat through a stable foot.' },
  { id: 'overhead-press', name: 'Overhead press', equipment: 'Dumbbells', primaryMuscles: ['shoulders'], secondaryMuscles: ['triceps', 'core'], instructions: 'Press from shoulder height while keeping your ribs stacked over your pelvis.' },
]

export const findExercise = (id: string) => exercises.find((exercise) => exercise.id === id)
