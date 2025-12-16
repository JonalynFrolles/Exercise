import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import auth from '@react-native-firebase/auth';
import { startPhoneOtp, confirmPhoneOtp, handleAuthError, linkEmailPassword } from '../../auth/firebase';
import { validatePhone, validateOtp, validateEmail, validatePassword } from './validators';
import FormInput from './components/FormInput';
import FormButton from './components/FormButton';
import FormError from './components/FormError';

type Confirmation = auth.ConfirmationResult | null;

const PhoneOTPScreen: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [confirmation, setConfirmation] = useState<Confirmation>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [linkEmail, setLinkEmail] = useState('');
  const [linkPassword, setLinkPassword] = useState('');

  const requestCode = async () => {
    const phoneError = validatePhone(phoneNumber);
    if (phoneError) {
      setError(phoneError);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await startPhoneOtp(phoneNumber);
      setConfirmation(result as Confirmation);
    } catch (err) {
      setError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const confirmCode = async () => {
    const codeError = validateOtp(code);
    if (codeError || !confirmation) {
      setError(codeError || 'Request a verification code first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await confirmPhoneOtp(confirmation, code);
    } catch (err) {
      setError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const linkEmailCreds = async () => {
    const emailError = validateEmail(linkEmail);
    const passwordError = validatePassword(linkPassword);
    if (emailError || passwordError) {
      setError(emailError || passwordError);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await linkEmailPassword(linkEmail, linkPassword);
    } catch (err) {
      setError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phone verification</Text>
      <FormError message={error} />
      <FormInput
        label="Phone number"
        value={phoneNumber}
        placeholder="+15551234567"
        keyboardType="phone-pad"
        onChangeText={setPhoneNumber}
      />
      <FormButton title="Send code" onPress={requestCode} loading={loading} />

      {confirmation && (
        <>
          <FormInput label="Verification code" value={code} onChangeText={setCode} />
          <FormButton title="Confirm" onPress={confirmCode} loading={loading} />

          <Text style={styles.sectionHeader}>Link an email for backup access</Text>
          <FormInput label="Email" value={linkEmail} onChangeText={setLinkEmail} />
          <FormInput
            label="Password"
            value={linkPassword}
            secureTextEntry
            onChangeText={setLinkPassword}
          />
          <FormButton title="Link email/password" onPress={linkEmailCreds} loading={loading} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f3f6fb' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  sectionHeader: { fontSize: 16, fontWeight: '600', marginTop: 16 },
});

export default PhoneOTPScreen;
