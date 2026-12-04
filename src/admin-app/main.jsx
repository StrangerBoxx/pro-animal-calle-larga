// Punto de entrada de la APP DE ADMINISTRACIÓN (Pro Animal Admin).
// Se publica en Firebase Hosting (https://proanimal-callelarga.web.app), separada de la página pública,
// y se instala como app (PWA).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../shared/index.css';
import AdminApp from './AdminApp.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdminApp />
  </StrictMode>,
);

// El service worker hace la app instalable. Solo en la versión publicada:
// en desarrollo interferiría con la recarga automática de Vite.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
