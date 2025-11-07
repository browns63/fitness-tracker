export type SetEntry = { reps: number; weight: number; note?: string };
export type ExerciseEntry = { id: string; name: string; sets: SetEntry[] };

export type Workout = {
  id: string;
  startedAt: string;
  finishedAt?: string;
  notes?: string;
  exercises: ExerciseEntry[];
};