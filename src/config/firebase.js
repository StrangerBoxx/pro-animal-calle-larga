// Configuración de Firebase (datos y login) y Cloudinary (fotos).
//
// Estos valores NO son secretos: Firebase y Cloudinary están pensados para usarse desde el navegador.
// La seguridad la ponen las reglas de Firestore (ver firestore.rules) y el "upload preset" de Cloudinary.
//
// Si Firebase queda vacío, la página usa el MODO DE PRUEBA (datos en el navegador).

// Firebase → Configuración del proyecto → General → Tus apps → App web
export const firebaseConfig = {
  apiKey: 'AIzaSyCkezFqbJ3BfDBSwdSSxnAJU_ON0I5D1H4',
  authDomain: 'pro-animal-calle-larga.firebaseapp.com',
  projectId: 'pro-animal-calle-larga',
  storageBucket: 'pro-animal-calle-larga.firebasestorage.app',
  messagingSenderId: '280952122535',
  appId: '1:280952122535:web:4217df1393ac0ad42bff82',
};

// Cloudinary → Dashboard ("Cloud name") y Settings → Upload → Upload presets (modo "Unsigned")
export const CLOUDINARY = {
  cloudName: 'kpcs2knc',
  uploadPreset: 'proanimal_fotos',
};

export const FIREBASE_LISTO = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
export const CLOUDINARY_LISTO = Boolean(CLOUDINARY.cloudName && CLOUDINARY.uploadPreset);
