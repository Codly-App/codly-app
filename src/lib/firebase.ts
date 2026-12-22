// Configura o Firebase, que o app usa só para o login.
// No celular o login fica guardado no IndexedDB, porque o jeito da web trava dentro do app.
import { Capacitor } from "@capacitor/core";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
    getAuth,
    indexedDBLocalPersistence,
    initializeAuth,
} from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const alreadyStarted = getApps().length > 0;
const app = alreadyStarted ? getApp() : initializeApp(firebaseConfig);

export const auth =
    Capacitor.isNativePlatform() && !alreadyStarted
        ? initializeAuth(app, { persistence: indexedDBLocalPersistence })
        : getAuth(app);
