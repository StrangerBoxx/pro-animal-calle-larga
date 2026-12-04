import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimalPhoto } from './AnimalCard';

// Galería de fotos con flechas, puntos y deslizar con el dedo
const PhotoGallery = ({ fotos, alt }) => {
  const [index, setIndex] = useState(0);
  const [touchX, setTouchX] = useState(null);
  const total = fotos.length;

  const ir = (delta) => setIndex((i) => (i + delta + total) % total);

  // Flechas del teclado
  useEffect(() => {
    if (total < 2) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + total) % total);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
    setTouchX(null);
  };

  const flecha = 'absolute top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full text-gray-700 hover:bg-white shadow';

  return (
    <div
      className="relative w-full h-full bg-gray-100"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <AnimalPhoto src={fotos[index]} alt={alt} />

      {total > 1 && (
        <>
          <button onClick={() => ir(-1)} aria-label="Foto anterior" className={`${flecha} left-3`}>
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => ir(1)} aria-label="Foto siguiente" className={`${flecha} right-3`}>
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {fotos.map((foto, i) => (
              <button
                key={foto + i}
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2 bg-white/60'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PhotoGallery;
