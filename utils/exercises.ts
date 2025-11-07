// utils/exercises.ts
export type ExerciseCategory = {
  name: string;
  items: string[];
};

export const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  { name: 'Upper — Push', items: [
    'DB Chest Press', 'DB Shoulder Press', 'DB Arnold Press', 'DB Tricep Kickback',
    'DB Lateral Raise', 'Push-up'
  ]},
  { name: 'Upper — Pull', items: [
    'DB Bicep Curl','DB Bent Over Row', 'DB Hammer Curl', 'DB Shrug', 'DB Renegade Row', 'DB Rear Delt Fly', 'Pull-up'
  ]},
  { name: 'Lower', items: [
    'BB Back Squat', 'BB Deadlift', 'DB Goblet Squat','DB Single-Leg Glute Bridge', 'DB Bulgarian Split Squat','Alternating DB Side Lunge', 'Wall Sit'
  ]},
  { name: 'Core', items: [
    'DB Weighted Deadbug', 'Plank', 'Side Plank', 'Farmer\'s Carry', 'Ab Wheel Rollout'
  ]},
];

export const ALL_EXERCISES = EXERCISE_CATEGORIES.flatMap(c => c.items);

export const TEMPLATES: Record<string, string[]> = {
  'Push Day': ['DB Chest Press', 'DB Shoulder Press', 'DB Arnold Press', 'DB Tricep Kickback', 'DB Lateral Raise', 'Push-up'],
  'Pull Day': ['DB Bent Over Row', 'DB Hammer Curl', 'DB Shrug', 'DB Renegade Row', 'DB Rear Delt Fly', 'Pull-up'],
  'Leg Day':  ['DB Single-Leg Glute Bridge', 'DB Bulgarian Split Squat', 'Alternating DB Side Lunge', 'Wall Sit'],
  'Full Body': ['DB Chest Press', 'DB Bent Over Row', 'DB Bulgarian Split Squat', 'Push-up', 'DB Weighted Deadbug'],
};