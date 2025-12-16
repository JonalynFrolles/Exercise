import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { signInWithEmail, signInWithGoogle, handleAuthError } from '../../auth/firebase';
import { validateEmail, validatePassword } from './validators';
import FormInput from './components/FormInput';
import FormButton from './components/FormButton';
import FormError from './components/FormError';

const LoginScreen: React.FC = () => {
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

  const handleEmailLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    setSubmitError(null);
    try {
      await signInWithEmail(email, password);
    } catch (err) {
      setSubmitError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    setSubmitError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setSubmitError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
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
        placeholder="••••••••"
        secureTextEntry
        onChangeText={setPassword}
        error={errors.password}
      />
      <FormButton title="Sign In" onPress={handleEmailLogin} loading={loading} />
      <FormButton title="Sign In with Google" onPress={handleGoogle} loading={loading} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f3f6fb' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
});

export default LoginScreen;
