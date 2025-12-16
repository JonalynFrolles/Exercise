import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import auth from '@react-native-firebase/auth';
import EncryptedStorage from 'react-native-encrypted-storage';
import { onAuthStateChanged, onIdTokenChanged, refreshIdToken, logout } from './firebase';

type SessionContextValue = {
  initializing: boolean;
  user: auth.User | null;
  idToken: string | null;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

const TOKEN_KEY = 'secure_id_token';

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<auth.User | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);

  useEffect(() => {
    const loadCachedToken = async () => {
      try {
        const cached = await EncryptedStorage.getItem(TOKEN_KEY);
        if (cached) {
          setIdToken(cached);
        }
      } catch (err) {
        // Ignore cache read errors and continue initializing
        console.warn('Unable to read cached token', err);
      }
    };

    loadCachedToken();

    const authSub = onAuthStateChanged((nextUser) => {
      setUser(nextUser as auth.User | null);
      setInitializing(false);
    });

    const tokenSub = onIdTokenChanged(async (token) => {
      setIdToken(token);
      if (token) {
        await EncryptedStorage.setItem(TOKEN_KEY, token);
      } else {
        await EncryptedStorage.removeItem(TOKEN_KEY);
      }
    });

    return () => {
      authSub();
      tokenSub();
    };
  }, []);

  const refresh = async () => {
    const token = await refreshIdToken();
    if (token) {
      setIdToken(token);
      await EncryptedStorage.setItem(TOKEN_KEY, token);
    }
  };

  const signOut = async () => {
    await logout();
    setUser(null);
    setIdToken(null);
    await EncryptedStorage.removeItem(TOKEN_KEY);
  };

  const value = useMemo<SessionContextValue>(
    () => ({ initializing, user, idToken, refresh, signOut }),
    [initializing, user, idToken]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSession = () => {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
};
