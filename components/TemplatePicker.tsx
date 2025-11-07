import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet, FlatList } from 'react-native';
import { TEMPLATES } from '../utils/exercises';

export default function TemplatePicker({
  visible, onClose, onPick,
}: { visible: boolean; onClose: () => void; onPick: (name: string) => void; }) {
  const entries = Object.keys(TEMPLATES);
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Choose Template</Text>
          <FlatList
            data={entries}
            keyExtractor={(x) => x}
            renderItem={({ item }) => (
              <Pressable style={styles.row} onPress={() => { onPick(item); onClose(); }}>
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
  sheet: { backgroundColor: '#2c3138', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '70%' },
  title: { color: '#fff', fontWeight: '700', fontSize: 16, marginBottom: 8 },
  row: { paddingVertical: 12 },
  rowText: { color: '#e7ebf0', fontSize: 16 },
  close: { backgroundColor: '#00b894', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
});