import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

const FormButton: React.FC<Props> = ({ title, onPress, disabled = false, loading = false }) => (
  <TouchableOpacity
    accessibilityRole="button"
    style={[styles.button, (disabled || loading) && styles.buttonDisabled]}
    onPress={onPress}
    disabled={disabled || loading}
  >
    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.title}>{title}</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0066ff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonDisabled: { backgroundColor: '#9bbcff' },
  title: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default FormButton;
