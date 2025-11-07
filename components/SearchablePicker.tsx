import React, { useMemo, useState } from 'react';
import { Modal, View, Text, TextInput, FlatList, Pressable, StyleSheet } from 'react-native';

export default function SearchablePicker({
  visible, onClose, options, onSelect, title = 'Select exercise',
}: {
  visible: boolean;
  onClose: () => void;
  options: string[];
  onSelect: (value: string) => void;
  title?: string;
}) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return options;
    return options.filter(x => x.toLowerCase().includes(s));
  }, [q, options]);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search…"
            placeholderTextColor="#7a8088"
            style={styles.search}
          />
          <FlatList
            data={filtered}
            keyExtractor={(x) => x}
            renderItem={({ item }) => (
              <Pressable style={styles.row} onPress={() => { onSelect(item); onClose(); }}>
                <Text style={styles.rowText}>{item}</Text>
              </Pressable>
            )}
          />
          <Pressable style={styles.close} onPress={onClose}>
            <Text style={{ color: '#fff', fontWeight: '600' }}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#2c3138', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '80%' },
  title: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  search: { backgroundColor: '#333840', color: '#fff', borderRadius: 10, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: '#3a3f47' },
  row: { paddingVertical: 10 },
  rowText: { color: '#e7ebf0', fontSize: 16 },
  close: { backgroundColor: '#00b894', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
});