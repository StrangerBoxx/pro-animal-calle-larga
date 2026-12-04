// Sesión del panel de administración.
//
// Real (Firebase Auth): "Entrar con Google" y luego revisa que el correo esté autorizado,
// es decir, que exista el documento admins/<correo> en Firestore.
// Prueba (sin Firebase): entra directo con un usuario de prueba.
//
// watchAuth entrega { estado, usuario }:
//   estado: 'cargando' | 'fuera' | 'admin' | 'sin-permiso'

import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { app, db } from '../../shared/services/firebaseApp';
import { FIREBASE_LISTO } from '../../shared/config/firebase';

// ---------- Real ----------
const auth = app ? getAuth(app) : null;

const esAdmin = async (email) => {
  try {
    return (await getDoc(doc(db, 'admins', email.toLowerCase()))).exists();
  } catch {
    return false; // las reglas no le dejan leer: no es admin
  }
};

const real = {
  watchAuth: (callback) =>
    onAuthStateChanged(auth, async (user) => {
      if (!user) return callback({ estado: 'fuera', usuario: null });
      const usuario = { nombre: user.displayName || user.email, email: user.email, foto: user.photoURL };
      callback({ estado: (await esAdmin(user.email)) ? 'admin' : 'sin-permiso', usuario });
    }),
  entrar: async () => {
    const proveedor = new GoogleAuthProvider();
    proveedor.setCustomParameters({ prompt: 'select_account' });
    try {
      await signInWithPopup(auth, proveedor);
    } catch (e) {
      if (e?.code === 'auth/popup-blocked') return signInWithRedirect(auth, proveedor);
      if (e?.code === 'auth/popup-closed-by-user' || e?.code === 'auth/cancelled-popup-request') return;
      throw e;
    }
  },
  salir: () => signOut(auth),
};

// ---------- Prueba ----------
const CLAVE = 'proanimal.demo.user';
const EVENTO = 'proanimal:auth-changed';
const USUARIO_PRUEBA = { nombre: 'Admin de prueba', email: 'admin@prueba.cl' };

const leerSesion = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE));
  } catch {
    return null;
  }
};

const prueba = {
  watchAuth: (callback) => {
    const enviar = () => {
      const usuario = leerSesion();
      callback(usuario ? { estado: 'admin', usuario } : { estado: 'fuera', usuario: null });
    };
    enviar();
    window.addEventListener(EVENTO, enviar);
    return () => window.removeEventListener(EVENTO, enviar);
  },
  entrar: async () => {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(USUARIO_PRUEBA));
    } catch {
      // sin almacenamiento disponible
    }
    window.dispatchEvent(new Event(EVENTO));
  },
  salir: async () => {
    try {
      sessionStorage.removeItem(CLAVE);
    } catch {
      // nada que borrar
    }
    window.dispatchEvent(new Event(EVENTO));
  },
};

const impl = FIREBASE_LISTO ? real : prueba;

export const watchAuth = impl.watchAuth;
export const entrar = impl.entrar;
export const salir = impl.salir;
