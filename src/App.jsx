import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './views/pages/Home';

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Una sola ruta: la página lee #/animal/<id> para abrir la ficha sin recargarse */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
