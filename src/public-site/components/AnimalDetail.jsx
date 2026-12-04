import { useEffect } from 'react';
import { X, Check, Heart, Clock } from 'lucide-react';
import { animalTags, saludDe, fotosDe, estaDisponible, estaReservado, oa, loLa } from '../../shared/models/animal';
import PhotoGallery from './PhotoGallery';
import WhatsAppButton from './WhatsAppButton';
import ShareButton from './ShareButton';

const AnimalDetail = ({ animal, onClose }) => {
  // Cerrar con Escape y bloquear el scroll de la página de fondo
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflowPrevio;
    };
  }, [onClose]);

  const salud = saludDe(animal);
  const disponible = estaDisponible(animal);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 sm:px-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={animal.nombre}
        className="bg-white w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl"
      >
        <div className="relative h-72 sm:h-96">
          <PhotoGallery fotos={fotosDe(animal)} alt={animal.nombre} />
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-gray-700 hover:bg-white shadow"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">{animal.nombre}</h3>
            <div className="flex flex-wrap gap-2">
              {animalTags(animal).map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {animal.descripcion && (
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{animal.descripcion}</p>
          )}

          {salud.length > 0 && (
            <ul className="grid grid-cols-2 gap-2">
              {salud.map(({ campo, label }) => (
                <li key={campo} className="flex items-center gap-2 text-gray-700">
                  <Check size={18} className="text-green-600" /> {label}
                </li>
              ))}
            </ul>
          )}

          {estaReservado(animal) ? (
            <div className="space-y-3">
              <p className="flex items-start gap-2 bg-amber-50 text-amber-800 rounded-lg p-4">
                <Clock size={20} className="shrink-0 mt-0.5" />
                <span>
                  <strong>{animal.nombre} está reservad{oa(animal)}:</strong> ya hay una familia en proceso de adoptar{loLa(animal)}. ¡Revisa a
                  los demás animalitos que buscan hogar!
                </span>
              </p>
              <ShareButton
                className="w-full"
                titulo={`${animal.nombre} busca hogar`}
                texto={`${animal.nombre} busca un hogar en Calle Larga. ¡Ayúdanos a compartir!`}
              />
            </div>
          ) : disponible ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <WhatsAppButton
                mensaje={`Hola! Vi a ${animal.nombre} en la página y me interesa adoptar${loLa(animal)}. ¿Me pueden dar más información?\n${window.location.href}`}
                className="flex-1"
              >
                Quiero adoptar a {animal.nombre}
              </WhatsAppButton>
              <ShareButton
                titulo={`${animal.nombre} busca hogar`}
                texto={`${animal.nombre} busca un hogar en Calle Larga. ¡Ayúdanos a compartir!`}
              />
            </div>
          ) : (
            <p className="flex items-center justify-center gap-2 bg-green-50 text-green-700 font-bold rounded-lg py-3">
              <Heart size={20} className="fill-green-600" /> ¡{animal.nombre} ya encontró hogar!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimalDetail;
