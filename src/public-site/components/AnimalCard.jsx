import { PawPrint, Images } from 'lucide-react';
import { animalTags, fotosDe, estaReservado } from '../../shared/models/animal';

// Una foto, o un ícono si no hay
export const AnimalPhoto = ({ src, alt, className = '' }) =>
  src ? (
    <img src={src} alt={alt} loading="lazy" className={`w-full h-full object-cover ${className}`} />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-green-50 text-green-300">
      <PawPrint size={64} />
    </div>
  );

const AnimalCard = ({ animal, onClick }) => {
  const fotos = fotosDe(animal);

  return (
    <button
      onClick={onClick}
      className="text-left bg-white rounded-xl shadow-md overflow-hidden
                 hover:shadow-xl transition-all duration-300 ease-in-out
                 transform hover:-translate-y-2 border border-gray-100"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <AnimalPhoto src={fotos[0]} alt={animal.nombre} className="hover:scale-105 transition-transform duration-500" />
        {estaReservado(animal) && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            Reservado
          </span>
        )}
        {fotos.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded-full">
            <Images size={14} /> {fotos.length}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{animal.nombre}</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {animalTags(animal).map((tag) => (
            <span key={tag} className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
              {tag}
            </span>
          ))}
        </div>
        <p className="text-gray-500 text-sm line-clamp-2">{animal.descripcion}</p>
        <p className="text-green-700 font-semibold text-sm mt-4">Conocer más →</p>
      </div>
    </button>
  );
};

export default AnimalCard;
