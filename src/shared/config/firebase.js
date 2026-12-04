// Configuración de Firebase (datos y login) y Cloudinary (fotos).
//
// Estos valores NO son secretos: Firebase y Cloudinary están pensados para usarse desde el navegador.
// La seguridad la ponen las reglas de Firestore (ver firestore.rules) y el "upload preset" de Cloudinary.
//
// Si Firebase queda vacío, la página usa el MODO DE PRUEBA (datos en el navegador).

// Firebase → Configuración del proyecto → General → Tus apps → App web
// Proyecto "proanimal-callelarga" (cuenta juanvrosales5@gmail.com)
export const firebaseConfig = {
  apiKey: 'AIzaSyCgrCJhF9PuGOqJ6P2IJRHakjvWz5_ed3M',
  authDomain: 'proanimal-callelarga.firebaseapp.com',
  projectId: 'proanimal-callelarga',
  storageBucket: 'proanimal-callelarga.firebasestorage.app',
  messagingSenderId: '1028827478338',
  appId: '1:1028827478338:web:e62708078fda3d232930db',
};

// Cloudinary → Dashboard ("Cloud name") y Settings → Upload → Upload presets (modo "Unsigned")
export const CLOUDINARY = {
  cloudName: 'kpcs2knc',
  uploadPreset: 'proanimal_fotos',
};

export const FIREBASE_LISTO = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
export const CLOUDINARY_LISTO = Boolean(CLOUDINARY.cloudName && CLOUDINARY.uploadPreset);
