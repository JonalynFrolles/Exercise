import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FormButton from './components/FormButton';

type Props = {
  onLogin: () => void;
  onRegister: () => void;
  onPhone: () => void;
};

const OnboardingScreen: React.FC<Props> = ({ onLogin, onRegister, onPhone }) => (
  <View style={styles.container}>
    <Text style={styles.title}>Welcome to the Firebase Auth demo</Text>
    <Text style={styles.subtitle}>Choose how you'd like to continue</Text>
    <FormButton title="Login with Email" onPress={onLogin} />
    <FormButton title="Create Account" onPress={onRegister} />
    <FormButton title="Use Phone OTP" onPress={onPhone} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f3f6fb' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 20, textAlign: 'center' },
});

export default OnboardingScreen;
