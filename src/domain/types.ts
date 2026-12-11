export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'biceps' | 'triceps' | 'core'

export type Exercise = {
  id: string
  name: string
  equipment: string
  primaryMuscles: MuscleGroup[]
  secondaryMuscles: MuscleGroup[]
  instructions: string
}

export type LoggedSet = {
  id: string
  reps: number
  load: number
  completed: boolean
}

export type WorkoutExercise = {
  exerciseId: string
  sets: LoggedSet[]
}

export type WorkoutSession = {
  id: string
  startedAt: string
  completedAt?: string
  exercises: WorkoutExercise[]
}
