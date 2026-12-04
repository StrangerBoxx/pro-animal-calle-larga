import { useRef, useState } from 'react';
import { Camera, X, Star, Loader2 } from 'lucide-react';

// Selector de fotos: tomar con la cámara o elegir de la galería, varias a la vez.
// La primera es la principal. Las fotos se comprimen y suben con `subirFoto`.
const PhotoPicker = ({ fotos, onChange, subirFoto, onOcupado }) => {
  const input = useRef(null);
  const [subiendo, setSubiendo] = useState(0);
  const [error, setError] = useState('');

  const agregar = async (archivos) => {
    const lista = [...archivos].filter((f) => f.type.startsWith('image/'));
    if (lista.length === 0) return;
    setError('');
    onOcupado?.(true);
    setSubiendo((n) => n + lista.length);
    const nuevas = [];
    for (const archivo of lista) {
      try {
        nuevas.push(await subirFoto(archivo));
      } catch (e) {
        setError(e.message || 'No se pudo subir una foto');
      } finally {
        setSubiendo((n) => n - 1);
      }
    }
    if (nuevas.length) onChange((actuales) => [...actuales, ...nuevas]);
    onOcupado?.(false);
  };

  const quitar = (i) => onChange((actuales) => actuales.filter((_, j) => j !== i));
  const hacerPrincipal = (i) => onChange((actuales) => [actuales[i], ...actuales.filter((_, j) => j !== i)]);

  return (
    <div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {fotos.map((foto, i) => (
          <div key={foto.slice(-40) + i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group">
            <img src={foto} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
            {i === 0 ? (
              <span className="absolute bottom-1 left-1 bg-green-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                Principal
              </span>
            ) : (
              <button
                type="button"
                onClick={() => hacerPrincipal(i)}
                className="absolute bottom-1 left-1 flex items-center gap-1 bg-white/90 text-gray-700 text-[11px] font-semibold px-2 py-0.5 rounded-full shadow"
              >
                <Star size={12} /> Principal
              </button>
            )}
            <button
              type="button"
              onClick={() => quitar(i)}
              aria-label={`Quitar foto ${i + 1}`}
              className="absolute top-1 right-1 p-1 bg-white/90 rounded-full text-gray-700 shadow hover:bg-white"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        {Array.from({ length: subiendo }).map((_, i) => (
          <div key={`subiendo-${i}`} className="aspect-square rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
            <Loader2 className="animate-spin" />
          </div>
        ))}

        <button
          type="button"
          onClick={() => input.current?.click()}
          className="aspect-square rounded-xl border-2 border-dashed border-green-400 text-green-700 bg-green-50 hover:bg-green-100
                     flex flex-col items-center justify-center gap-1 text-sm font-semibold transition"
        >
          <Camera size={28} />
          {fotos.length ? 'Agregar' : 'Agregar fotos'}
        </button>
      </div>

      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          agregar(e.target.files);
          e.target.value = '';
        }}
      />

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
};

export default PhotoPicker;
