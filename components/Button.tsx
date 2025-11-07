import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function Button({
  title,
  onPress,
  variant = 'filled',
  disabled,
}: {
  title: string;
  onPress: () => void;
  variant?: 'filled' | 'outline';
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === 'filled' ? styles.filled : styles.outline,
        disabled && styles.disabled,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={[styles.text, variant === 'outline' && { color: '#fff' }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, marginVertical: 6, alignItems: 'center' },
  filled: { backgroundColor: '#00b894' },
  outline: { borderWidth: 1, borderColor: '#6b7280' },
  disabled: { backgroundColor: '#4a4f57' },
  text: { color: '#fff', fontWeight: '600' },
});