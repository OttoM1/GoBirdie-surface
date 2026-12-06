import React from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

export function ConditionInput({ label, value, onChange, editable = true }: {
  label: string;
  value: string;
  onChange: (text: string) => void;
  editable?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        editable={editable}
        keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'numeric'}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginVertical: 6 },
  label: { color: 'white', marginBottom: 4 },
  input: { color: 'white', borderColor: '#939a97', borderWidth: 1, borderRadius: 8, minHeight: 48, paddingHorizontal: 12 },
});
