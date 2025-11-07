import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import WorkoutScreen from '../screens/WorkoutScreen';
import { loadWorkouts, saveWorkouts } from '../utils/storage';
import { fmtDate, todayISO, uid } from '../utils/helpers';
import { TEMPLATES } from '../utils/exercises';
import type { Workout } from '../utils/types';

type Screen = { name: 'home' } | { name: 'workout'; id: string };

export default function Index() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  // Load once
  useEffect(() => {
    (async () => setWorkouts(await loadWorkouts()))();
  }, []);

  // Persist on change
  useEffect(() => {
    saveWorkouts(workouts);
  }, [workouts]);

  // Start blank session
  const startWorkout = () => {
    const w: Workout = { id: uid(), startedAt: todayISO(), exercises: [] };
    setWorkouts(prev => [w, ...prev]);
    setScreen({ name: 'workout', id: w.id });
  };

  // Start from template
  const startFromTemplate = (templateName: string) => {
    const names = TEMPLATES[templateName] || [];
    const w: Workout = {
      id: uid(),
      startedAt: todayISO(),
      exercises: names.map(n => ({ id: uid(), name: n, sets: [] })),
    };
    setWorkouts(prev => [w, ...prev]);
    setScreen({ name: 'workout', id: w.id });
  };

  // Helpers
  const currentWorkout =
    screen.name === 'workout'
      ? workouts.find(w => w.id === screen.id) || null
      : null;

  const updateWorkout = (id: string, updater: (w: Workout) => Workout) => {
    setWorkouts(prev => prev.map(w => (w.id === id ? updater(w) : w)));
  };

  const deleteWorkout = (id: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Stella&apos;s Fitness Tracker</Text>
        <Text style={styles.subtitle}>
          {screen.name === 'home' ? 'Workouts' : 'Log Workout'}
        </Text>
      </View>

      {screen.name === 'home' && (
        <HomeScreen
          workouts={workouts}
          onStartWorkout={startWorkout}
          onStartFromTemplate={startFromTemplate}
          onOpenWorkout={(id) => setScreen({ name: 'workout', id })}
          onDeleteWorkout={deleteWorkout}
          fmtDate={fmtDate}
        />
      )}

      {screen.name === 'workout' && currentWorkout && (
        <WorkoutScreen
          workout={currentWorkout}
          onBack={() => setScreen({ name: 'home' })}
          onUpdate={(updater) => updateWorkout(currentWorkout.id, updater)}
          fmtDate={fmtDate}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#25292e' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3a3f47',
    backgroundColor: '#25292e',
  },
  title: { fontSize: 20, fontWeight: '700', color: '#fff', textAlign: 'center' },
  subtitle: { color: '#b9c1cc', textAlign: 'center', marginTop: 4 },
});