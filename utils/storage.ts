import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Workout } from './types';

const STORAGE_KEY = 'workouts_v1';

export async function loadWorkouts(): Promise<Workout[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveWorkouts(workouts: Workout[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}