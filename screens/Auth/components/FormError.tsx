import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { message?: string | null };

const FormError: React.FC<Props> = ({ message }) => {
  if (!message) return null;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fdecea',
    borderColor: '#f5c6cb',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  text: { color: '#a94442' },
});

export default FormError;
