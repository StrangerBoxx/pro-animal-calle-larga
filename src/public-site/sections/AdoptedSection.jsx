import { Heart } from 'lucide-react';
import { fotosDe } from '../../shared/models/animal';
import { AnimalPhoto } from '../components/AnimalCard';

// "Ya encontraron hogar": se muestra solo si hay animales adoptados
const AdoptedSection = ({ animals, onSelect }) => {
  if (animals.length === 0) return null;

  return (
    <section className="bg-[#f0fdf4] pt-6 md:pt-8 pb-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Ya encontraron hogar</h2>
          <p className="text-gray-500">Gracias a las familias que les abrieron la puerta</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {animals.map((animal) => (
            <button
              key={animal.id}
              onClick={() => onSelect(animal)}
              className="group text-left bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-square overflow-hidden">
                <AnimalPhoto
                  src={fotosDe(animal)[0]}
                  alt={animal.nombre}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <span className="font-semibold text-gray-800 truncate">{animal.nombre}</span>
                <Heart size={16} className="shrink-0 fill-green-600 text-green-600" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdoptedSection;
