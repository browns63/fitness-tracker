import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Field from '../components/Field';
import SearchablePicker from '../components/SearchablePicker';
import { EXERCISE_CATEGORIES, ALL_EXERCISES } from '../utils/exercises';
import { computePRs } from '../utils/calculations';
import { todayISO, uid } from '../utils/helpers';
import type { Workout, ExerciseEntry } from '../utils/types';

export default function WorkoutScreen({
  workout,
  onBack,
  onUpdate,
  fmtDate,
}: {
  workout: Workout;
  onBack: () => void;
  onUpdate: (updater: (w: Workout) => Workout) => void;
  fmtDate: (iso: string) => string;
}) {
  const [exerciseChoice, setExerciseChoice] = useState<string>('');
  const [exerciseName, setExerciseName] = useState('');
  const [note, setNote] = useState(workout.notes || '');
  const [showSearch, setShowSearch] = useState(false);
  const [category, setCategory] = useState<string>(EXERCISE_CATEGORIES[0]?.name ?? '');

  useEffect(() => {
    onUpdate((w) => ({ ...w, notes: note }));
  }, [note]);

  const categoryItems =
    EXERCISE_CATEGORIES.find(c => c.name === category)?.items ?? [];

  const addExercise = () => {
    const name = exerciseChoice || exerciseName.trim();
    if (!name) {
      Alert.alert('Missing name', 'Pick a preset or enter a custom name.');
      return;
    }
    const ex: ExerciseEntry = { id: uid(), name, sets: [] };
    onUpdate((w) => ({ ...w, exercises: [...w.exercises, ex] }));
    setExerciseChoice('');
    setExerciseName('');
  };

  const finishWorkout = () => {
    if (workout.exercises.length === 0) {
      Alert.alert('Nothing logged', 'Add at least one exercise before finishing.');
      return;
    }
    onUpdate((w) => ({ ...w, finishedAt: todayISO() }));
    Alert.alert('Nice work!', 'Workout saved.');
    onBack();
  };

  const removeExercise = (exId: string) => {
    onUpdate((w) => ({ ...w, exercises: w.exercises.filter((e) => e.id !== exId) }));
  };

  const addSet = (exId: string, set: { reps: number; weight: number; note?: string }) => {
    onUpdate((w) => ({
      ...w,
      exercises: w.exercises.map((e) => (e.id === exId ? { ...e, sets: [...e.sets, set] } : e)),
    }));
  };

  const deleteLastSet = (exId: string) => {
    onUpdate((w) => ({
      ...w,
      exercises: w.exercises.map((e) =>
        e.id === exId ? { ...e, sets: e.sets.slice(0, -1) } : e
      ),
    }));
  };

  const prs = useMemo(() => computePRs(workout), [workout]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.caption}>Started: {fmtDate(workout.startedAt)}</Text>
      <Field label="Workout Notes" value={note} onChangeText={setNote} placeholder="Optional notes…" />

      <Card>
        <Text style={styles.sectionTitle}>Add Exercise</Text>

        {/* Category quick-select */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          {EXERCISE_CATEGORIES.map(c => (
            <Pressable
              key={c.name}
              onPress={() => { setCategory(c.name); setExerciseChoice(''); }}
              style={{
                paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10,
                backgroundColor: c.name === category ? '#00b894' : '#333840'
              }}
            >
              <Text style={{ color: '#fff' }}>{c.name}</Text>
            </Pressable>
          ))}
        </View>

        {/* Chips for category items */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          {categoryItems.slice(0, 12).map(name => (
            <Pressable
              key={name}
              onPress={() => setExerciseChoice(name)}
              style={{
                paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10,
                borderWidth: 1, borderColor: exerciseChoice === name ? '#00b894' : '#3a3f47',
                backgroundColor: '#2c3138'
              }}
            >
              <Text style={{ color: '#e7ebf0' }}>{name}</Text>
            </Pressable>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button title="🔎 Search" onPress={() => setShowSearch(true)} variant="outline" />
          <Button title="Clear" onPress={() => { setExerciseChoice(''); setExerciseName(''); }} variant="outline" />
        </View>

        {/* Optional custom input */}
        <Field
          label="Custom name (optional)"
          value={exerciseName}
          onChangeText={setExerciseName}
          placeholder="e.g., Tempo Squat, CGBP..."
        />

        <Button title="Add Exercise" onPress={addExercise} />
      </Card>

      {workout.exercises.map((ex) => (
        <ExerciseCard
          key={ex.id}
          exercise={ex}
          onAddSet={addSet}
          onDeleteLast={() => deleteLastSet(ex.id)}
          onRemove={() => removeExercise(ex.id)}
        />
      ))}

      {Object.keys(prs).length > 0 && (
        <Card>
          <Text style={styles.sectionTitle}>PRs (estimated 1RM)</Text>
          {Object.entries(prs).map(([name, val]) => (
            <Text key={name} style={styles.prLine}>{name}: {val} lb</Text>
          ))}
        </Card>
      )}

      <Button title="Finish Workout" onPress={finishWorkout} />
      <Button title="Back" onPress={onBack} variant="outline" />

      <SearchablePicker
        visible={showSearch}
        onClose={() => setShowSearch(false)}
        options={ALL_EXERCISES}
        onSelect={(v) => setExerciseChoice(v)}
      />
    </ScrollView>
  );
}

function ExerciseCard({
  exercise,
  onAddSet,
  onDeleteLast,
  onRemove,
}: {
  exercise: ExerciseEntry;
  onAddSet: (exId: string, set: { reps: number; weight: number; note?: string }) => void;
  onDeleteLast: () => void;
  onRemove: () => void;
}) {
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');

  const add = () => {
    const r = parseInt(reps, 10);
    const w = parseFloat(weight);
    if (!(r > 0) || !(w >= 0)) {
      Alert.alert('Invalid input', 'Enter positive reps and non-negative weight.');
      return;
    }
    onAddSet(exercise.id, { reps: r, weight: w, note: note.trim() || undefined });
    setReps(''); setWeight(''); setNote('');
  };

  return (
    <Card>
      <View style={styles.exHeader}>
        <Text style={styles.exTitle}>{exercise.name}</Text>
        <Pressable onPress={onRemove}><Text style={styles.remove}>Remove</Text></Pressable>
      </View>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Field label="Reps" value={reps} onChangeText={setReps} keyboardType="numeric" placeholder="e.g., 5" />
        </View>
        <View style={{ flex: 1 }}>
          <Field label="Weight (lb)" value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="e.g., 135" />
        </View>
      </View>

      <Field label="Set note (optional)" value={note} onChangeText={setNote} placeholder="RPE 8, tempo 3-1-3…" />

      <View style={styles.row}>
        <Button title="Add Set" onPress={add} />
        <Button title="Undo Last Set" onPress={onDeleteLast} variant="outline" />
      </View>

      {exercise.sets.length > 0 && (
        <View style={{ marginTop: 8 }}>
          <Text style={styles.setsTitle}>Sets</Text>
          {exercise.sets.map((s, idx) => (
            <View key={idx} style={styles.setRow}>
              <Text style={styles.setText}>#{idx + 1} — {s.reps} reps @ {s.weight} lb</Text>
              {s.note && <Text style={styles.setNote}>{s.note}</Text>}
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  caption: { color: '#b9c1cc' },
  sectionTitle: { fontWeight: '700', marginBottom: 8, color: '#fff' },
  prLine: { marginVertical: 2, color: '#d0d6df' },
  row: { flexDirection: 'row', gap: 12 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exTitle: { fontWeight: '700', fontSize: 16, color: '#fff' },
  remove: { color: '#ff7675' },
  setsTitle: { fontWeight: '600', marginBottom: 6, color: '#fff' },
  setRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  setText: { color: '#fff' },
  setNote: { color: '#b9c1cc' },
});