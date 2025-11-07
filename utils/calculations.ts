import type { Workout } from './types';

export const epley1RM = (weight: number, reps: number) =>
  Math.round(weight * (1 + reps / 30));

export function computePRs(workout: Workout) {
  const prs: Record<string, number> = {};
  for (const ex of workout.exercises) {
    let best = 0;
    for (const s of ex.sets) {
      const est = epley1RM(s.weight, s.reps);
      if (est > best) best = est;
    }
    if (best > 0) prs[ex.name] = best;
  }
  return prs;
}