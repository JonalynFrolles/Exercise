import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const configureFirebase = (config: {
  webClientId: string;
  androidClientId?: string;
  iosClientId?: string;
  disableAppVerificationForTesting?: boolean;
}) => {
  GoogleSignin.configure({
    webClientId: config.webClientId,
    offlineAccess: true,
    iosClientId: config.iosClientId,
    forceCodeForRefreshToken: true,
  });

  if (config.disableAppVerificationForTesting) {
    auth().settings.appVerificationDisabledForTesting = true;
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  const credential = await auth().signInWithEmailAndPassword(email.trim(), password);
  return credential.user;
};

export const registerWithEmail = async (email: string, password: string) => {
  const credential = await auth().createUserWithEmailAndPassword(email.trim(), password);
  return credential.user;
};

export const startPhoneOtp = async (phoneNumber: string, verifier?: FirebaseAuthTypes.ApplicationVerifier) => {
  const confirmation = await auth().signInWithPhoneNumber(phoneNumber, verifier);
  return confirmation;
};

export const confirmPhoneOtp = async (confirmation: FirebaseAuthTypes.ConfirmationResult, code: string) => {
  const credential = await confirmation.confirm(code);
  return credential.user;
};

export const signInWithGoogle = async () => {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const { idToken } = await GoogleSignin.signIn();
  const googleCredential = auth.GoogleAuthProvider.credential(idToken);
  const result = await auth().signInWithCredential(googleCredential);
  return result.user;
};

export const linkGoogleAccount = async () => {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const { idToken } = await GoogleSignin.signIn();
  const googleCredential = auth.GoogleAuthProvider.credential(idToken);
  const user = auth().currentUser;
  if (!user) throw new Error('No authenticated user to link.');
  return user.linkWithCredential(googleCredential);
};

export const linkEmailPassword = async (email: string, password: string) => {
  const user = auth().currentUser;
  if (!user) throw new Error('No authenticated user to link.');
  const credential = auth.EmailAuthProvider.credential(email.trim(), password);
  return user.linkWithCredential(credential);
};

export const logout = async () => {
  await GoogleSignin.signOut().catch(() => undefined);
  await auth().signOut();
};

export const refreshIdToken = async () => {
  const user = auth().currentUser;
  if (!user) return null;
  return user.getIdToken(true);
};

export const onAuthStateChanged = (callback: (user: FirebaseAuthTypes.User | null) => void) => {
  return auth().onAuthStateChanged(callback);
};

export const onIdTokenChanged = (callback: (token: string | null) => void) => {
  return auth().onIdTokenChanged(async (user) => {
    const token = user ? await user.getIdToken() : null;
    callback(token);
  });
};

export const handleAuthError = (error: unknown): string => {
  if (!error || typeof error !== 'object') return 'Unexpected error occurred.';
  const code = (error as { code?: string }).code;
  switch (code) {
    case 'auth/account-exists-with-different-credential':
      return 'An account exists with a different sign-in method. Please link accounts.';
    case 'auth/credential-already-in-use':
      return 'This credential is already linked to another account.';
    case 'auth/invalid-verification-code':
      return 'The verification code is invalid.';
    case 'auth/invalid-phone-number':
      return 'The phone number format is invalid.';
    case 'auth/user-disabled':
      return 'This user has been disabled.';
    default:
      return 'Authentication failed. Please try again.';
  }
};
