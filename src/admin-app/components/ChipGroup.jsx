// Grupo de opciones para tocar (en vez de escribir). Tocar la opción marcada la desmarca,
// salvo que sea obligatoria.
const ChipGroup = ({ opciones, valor, onChange, obligatorio = false, etiqueta }) => (
  <div role="radiogroup" aria-label={etiqueta} className="flex flex-wrap gap-2">
    {opciones.map((opcion) => {
      const marcado = valor === opcion;
      return (
        <button
          key={opcion}
          type="button"
          role="radio"
          aria-checked={marcado}
          onClick={() => onChange(marcado && !obligatorio ? '' : opcion)}
          className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
            marcado
              ? 'bg-green-600 border-green-600 text-white shadow-sm'
              : 'bg-white border-gray-300 text-gray-700 hover:border-green-500'
          }`}
        >
          {opcion}
        </button>
      );
    })}
  </div>
);

export default ChipGroup;
