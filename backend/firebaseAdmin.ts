import admin from 'firebase-admin';
import { Request } from 'express';

let app: admin.app.App | null = null;

export const initAdmin = (serviceAccount: admin.ServiceAccount, databaseURL?: string) => {
  if (app) return app;
  app = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL,
  });
  return app;
};

export const verifyIdToken = async (token?: string) => {
  if (!token) throw new Error('Missing token');
  if (!app) throw new Error('Admin SDK not initialized');
  return admin.auth().verifyIdToken(token);
};

export const extractBearerToken = (req: Request) => {
  const header = req.headers.authorization;
  if (!header) return undefined;
  const [, token] = header.split(' ');
  return token;
};
