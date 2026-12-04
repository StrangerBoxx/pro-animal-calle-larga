import { HashRouter, Routes, Route } from 'react-router-dom';
import AdminPage from './pages/AdminPage';

// Rutas de la app de administración:
//   #/             lista de animales
//   #/nuevo        agregar animalito
//   #/editar/<id>  editar un animalito
const AdminApp = () => (
  <HashRouter>
    <Routes>
      <Route path="*" element={<AdminPage />} />
    </Routes>
  </HashRouter>
);

export default AdminApp;
