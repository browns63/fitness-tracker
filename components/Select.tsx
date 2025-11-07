import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function Select<T extends string>({
  label,
  selectedValue,
  onValueChange,
  items,
}: {
  label: string;
  selectedValue: T;
  onValueChange: (v: T) => void;
  items: { label: string; value: T }[];
}) {
  return (
    <View style={{ marginVertical: 6 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.wrap}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={(v) => onValueChange(v as T)}
          dropdownIconColor="#fff"
          style={styles.picker}
        >
          {items.map((it) => (
            <Picker.Item key={it.value} label={it.label} value={it.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12, color: '#b9c1cc', marginBottom: 4 },
  wrap: {
    borderWidth: 1,
    borderColor: '#3a3f47',
    borderRadius: 10,
    backgroundColor: '#2c3138',
  },
  picker: { color: '#fff' },
});