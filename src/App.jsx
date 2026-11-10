import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './views/pages/Home';
import { FIREBASE_LISTO } from './config/firebase';

// El panel se descarga solo cuando alguien entra a #/admin (la página pública no lo carga)
const AdminPage = lazy(() => import('./views/pages/AdminPage'));

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Panel de administración: en la página publicada solo existe cuando Firebase está configurado */}
        {(import.meta.env.DEV || FIREBASE_LISTO) && (
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
                <AdminPage />
              </Suspense>
            }
          />
        )}
        {/* Una sola ruta: la página lee #/animal/<id> para abrir la ficha sin recargarse */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
