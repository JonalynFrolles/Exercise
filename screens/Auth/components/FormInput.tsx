import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';

export type FormInputProps = {
  label: string;
  value: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  onChangeText: (text: string) => void;
  error?: string;
};

const FormInput: React.FC<FormInputProps> = ({ label, value, placeholder, secureTextEntry, keyboardType = 'default', onChangeText, error }) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, !!error && styles.inputError]}
      value={value}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize="none"
      onChangeText={onChangeText}
    />
    {!!error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  inputError: { borderColor: '#d00' },
  error: { color: '#d00', marginTop: 4 },
});

export default FormInput;
