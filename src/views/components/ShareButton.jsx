import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

// Comparte el enlace actual: usa el menú de compartir del celular, o copia el enlace en computador
const ShareButton = ({ titulo, texto, className = '' }) => {
  const [copiado, setCopiado] = useState(false);

  const compartir = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, text: texto, url });
      } catch {
        // La persona canceló el menú de compartir
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      window.prompt('Copia este enlace:', url);
    }
  };

  return (
    <button
      onClick={compartir}
      className={`flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-bold border-2 border-green-600
                  text-green-700 hover:bg-green-50 transition ${className}`}
    >
      {copiado ? <Check size={20} /> : <Share2 size={20} />}
      {copiado ? '¡Enlace copiado!' : 'Compartir'}
    </button>
  );
};

export default ShareButton;
