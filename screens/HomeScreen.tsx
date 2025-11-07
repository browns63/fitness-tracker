import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import TemplatePicker from '../components/TemplatePicker';
import type { Workout } from '../utils/types';

export default function HomeScreen({
  workouts,
  onStartWorkout,
  onStartFromTemplate,
  onOpenWorkout,
  onDeleteWorkout,
  fmtDate,
}: {
  workouts: Workout[];
  onStartWorkout: () => void;
  onStartFromTemplate: (templateName: string) => void;
  onOpenWorkout: (id: string) => void;
  onDeleteWorkout: (id: string) => void;
  fmtDate: (iso: string) => string;
}) {
  const [showTemplates, setShowTemplates] = React.useState(false);

  return (
    <View style={styles.container}>
      <Button title="➕ Start new workout" onPress={onStartWorkout} />
      <Button title="📋 Start from template" onPress={() => setShowTemplates(true)} variant="outline" />

      <TemplatePicker
        visible={showTemplates}
        onClose={() => setShowTemplates(false)}
        onPick={(name) => onStartFromTemplate(name)}
      />

      <FlatList
        data={workouts}
        keyExtractor={(w) => w.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No workouts yet. Start your first one.</Text>
        }
        renderItem={({ item }) => (
          <Card>
            <Pressable onPress={() => onOpenWorkout(item.id)}>
              <Text style={styles.date}>{fmtDate(item.startedAt)}</Text>
              {item.finishedAt && (
                <Text style={styles.finished}>
                  Finished: {fmtDate(item.finishedAt)}
                </Text>
              )}
              <Text style={styles.meta}>{item.exercises.length} exercise(s)</Text>
            </Pressable>

            <View style={styles.row}>
              <Button title="Open" onPress={() => onOpenWorkout(item.id)} variant="outline" />
              <Button title="Delete" onPress={() => onDeleteWorkout(item.id)} variant="outline" />
            </View>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  empty: { color: '#b9c1cc', textAlign: 'center', marginTop: 20 },
  row: { flexDirection: 'row', gap: 12, marginTop: 8 },
  date: { color: '#fff', fontWeight: '700' },
  finished: { color: '#b9c1cc', marginTop: 2 },
  meta: { color: '#d0d6df', marginTop: 6 },
});