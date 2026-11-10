import { useEffect } from 'react';

// Ventana de confirmación: "¿Seguro que…?"
const ConfirmDialog = ({ titulo, mensaje, textoConfirmar = 'Confirmar', peligro = false, onConfirmar, onCancelar }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCancelar();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancelar]);

  return (
    <div onClick={onCancelar} className="fixed inset-0 z-[60] bg-black/50 flex items-end sm:items-center justify-center sm:px-6">
      <div
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-label={titulo}
        className="bg-white w-full sm:max-w-sm rounded-t-2xl sm:rounded-2xl shadow-2xl p-6"
      >
        <h2 className="text-lg font-bold text-gray-800 mb-2">{titulo}</h2>
        {mensaje && <p className="text-gray-600 mb-6">{mensaje}</p>}
        <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
          <button
            onClick={onCancelar}
            className="py-3 px-5 rounded-lg font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            autoFocus
            className={`py-3 px-5 rounded-lg font-bold text-white transition ${
              peligro ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
