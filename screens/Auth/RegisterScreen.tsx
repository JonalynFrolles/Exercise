import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { registerWithEmail, linkGoogleAccount, handleAuthError } from '../../auth/firebase';
import { validateEmail, validatePassword } from './validators';
import FormInput from './components/FormInput';
import FormButton from './components/FormButton';
import FormError from './components/FormError';

const RegisterScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    setErrors({ email: emailError || undefined, password: passwordError || undefined });
    return !emailError && !passwordError;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    setSubmitError(null);
    try {
      await registerWithEmail(email, password);
    } catch (err) {
      setSubmitError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLinkGoogle = async () => {
    setLoading(true);
    setSubmitError(null);
    try {
      await linkGoogleAccount();
    } catch (err) {
      setSubmitError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create an account</Text>
      <FormError message={submitError} />
      <FormInput
        label="Email"
        value={email}
        placeholder="name@example.com"
        keyboardType="email-address"
        onChangeText={setEmail}
        error={errors.email}
      />
      <FormInput
        label="Password"
        value={password}
        placeholder="At least 8 characters"
        secureTextEntry
        onChangeText={setPassword}
        error={errors.password}
      />
      <FormButton title="Create Account" onPress={handleRegister} loading={loading} />
      <FormButton title="Link Google Account" onPress={handleLinkGoogle} loading={loading} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f3f6fb' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
});

export default RegisterScreen;
