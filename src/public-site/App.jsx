import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Home';

// PÁGINA PÚBLICA. Una sola ruta: la página lee #/animal/<id> para abrir la ficha sin recargarse.
// (La administración es una app aparte: src/admin-app, publicada en .../admin/)
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
