import { useState } from 'react';
import { Instagram } from 'lucide-react';
import { ESPECIES } from '../../shared/models/animal';
import { INSTAGRAM_URL } from '../../shared/config/site';
import AnimalCard from '../components/AnimalCard';

const AnimalsSection = ({ animals, status, onSelect }) => {
  const [filtro, setFiltro] = useState('Todos');

  const visibles = filtro === 'Todos' ? animals : animals.filter((a) => a.especie === filtro);
  // Solo mostrar filtros de especies que tengan al menos un animal
  const filtros = ['Todos', ...ESPECIES.filter((e) => animals.some((a) => a.especie === e))];

  return (
    <section id="animalsgrid" className="pt-8 md:pt-10 pb-12 px-6 container mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Animalitos en adopción</h2>
        <p className="text-gray-500">Toca uno para conocer su historia y escribirnos</p>
      </div>

      {filtros.length > 2 && (
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filtros.map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                filtro === f
                  ? 'bg-green-600 text-white shadow'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {status === 'cargando' && <p className="text-center text-gray-500">Cargando animalitos...</p>}

      {status === 'error' && (
        <p className="text-center text-gray-500">
          No pudimos cargar los animalitos. Intenta recargar la página.
        </p>
      )}

      {status === 'listo' && animals.length === 0 && (
        <div className="text-center text-gray-500 space-y-4">
          <p>Pronto publicaremos aquí a los animalitos que buscan hogar.</p>
          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-700 font-semibold hover:underline"
            >
              <Instagram size={18} /> Mientras tanto, míralos en nuestro Instagram
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibles.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} onClick={() => onSelect(animal)} />
        ))}
      </div>
    </section>
  );
};

export default AnimalsSection;
