// Inicializa Firebase una sola vez (solo si está configurado).
// El login (firebase/auth) se inicializa en authService para que la página pública no lo descargue.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig, FIREBASE_LISTO } from '../config/firebase';

export const app = FIREBASE_LISTO ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
