import { useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ESPECIES, SEXOS, EDADES, TAMAÑOS, ESTADOS, SALUD, nuevoAnimal, validarAnimal } from '../../shared/models/animal';
import ChipGroup from './ChipGroup';
import PhotoPicker from './PhotoPicker';

const Campo = ({ etiqueta, obligatorio, error, children, ayuda }) => (
  <div className="space-y-2">
    <p className="font-semibold text-gray-800">
      {etiqueta}
      {obligatorio && <span className="text-red-500"> *</span>}
      {ayuda && <span className="font-normal text-gray-400 text-sm"> · {ayuda}</span>}
    </p>
    {children}
    {error && <p className="text-sm text-red-600">{error}</p>}
  </div>
);

// Formulario para agregar o editar un animal
const AnimalForm = ({ animal, onGuardar, onCancelar, subirFoto }) => {
  const editando = Boolean(animal);
  const [form, setForm] = useState(() => ({ ...nuevoAnimal(), ...animal }));
  const [errores, setErrores] = useState({});
  const [fotosOcupado, setFotosOcupado] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState('');

  const set = (campo) => (valor) =>
    setForm((f) => ({ ...f, [campo]: typeof valor === 'function' ? valor(f[campo]) : valor }));

  const guardar = async (e) => {
    e.preventDefault();
    const encontrados = validarAnimal(form);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setGuardando(true);
    setErrorGuardar('');
    try {
      await onGuardar(form);
    } catch (err) {
      setErrorGuardar(err.message || 'No se pudo guardar. Intenta de nuevo.');
      setGuardando(false);
    }
  };

  const input =
    'w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500';

  return (
    <form onSubmit={guardar} className="space-y-7 pb-28">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onCancelar}
          aria-label="Volver"
          className="p-2 -ml-2 rounded-full text-gray-600 hover:bg-gray-100"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          {editando ? `Editar a ${animal.nombre}` : 'Agregar animalito'}
        </h1>
      </div>

      <Campo etiqueta="Fotos" obligatorio error={errores.fotos} ayuda="la primera es la principal">
        <PhotoPicker fotos={form.fotos} onChange={set('fotos')} subirFoto={subirFoto} onOcupado={setFotosOcupado} />
      </Campo>

      <Campo etiqueta="Nombre" obligatorio error={errores.nombre}>
        <input
          className={input}
          value={form.nombre}
          onChange={(e) => set('nombre')(e.target.value)}
          placeholder="Ej: Toby"
          maxLength={40}
        />
      </Campo>

      <Campo etiqueta="Especie">
        <ChipGroup etiqueta="Especie" opciones={ESPECIES} valor={form.especie} onChange={set('especie')} obligatorio />
      </Campo>

      <Campo etiqueta="Sexo">
        <ChipGroup etiqueta="Sexo" opciones={SEXOS} valor={form.sexo} onChange={set('sexo')} />
      </Campo>

      <Campo etiqueta="Edad">
        <ChipGroup etiqueta="Edad" opciones={EDADES} valor={form.edad} onChange={set('edad')} />
        <input
          className={`${input} mt-2`}
          value={form.edadDetalle}
          onChange={(e) => set('edadDetalle')(e.target.value)}
          placeholder="Detalle opcional, ej: 4 meses"
          maxLength={30}
        />
      </Campo>

      <Campo etiqueta="Tamaño">
        <ChipGroup etiqueta="Tamaño" opciones={TAMAÑOS} valor={form.tamaño} onChange={set('tamaño')} />
      </Campo>

      <Campo etiqueta="Salud">
        <div className="grid grid-cols-2 gap-2">
          {SALUD.map(({ campo, label }) => (
            <label
              key={campo}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition ${
                form[campo] ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-white'
              }`}
            >
              <input
                type="checkbox"
                checked={form[campo]}
                onChange={(e) => set(campo)(e.target.checked)}
                className="w-5 h-5 accent-green-600"
              />
              <span className="text-gray-800">{label}</span>
            </label>
          ))}
        </div>
      </Campo>

      <Campo etiqueta="Historia" ayuda="opcional">
        <textarea
          className={`${input} min-h-32`}
          value={form.descripcion}
          onChange={(e) => set('descripcion')(e.target.value)}
          placeholder="Cómo lo encontraron, su carácter, si se lleva bien con niños u otros animales…"
          maxLength={1000}
        />
      </Campo>

      {editando && (
        <Campo etiqueta="Estado">
          <ChipGroup etiqueta="Estado" opciones={ESTADOS} valor={form.estado} onChange={set('estado')} obligatorio />
        </Campo>
      )}

      {/* Barra fija abajo con el botón Guardar (cómodo en el celular) */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-gray-200 p-4 z-40">
        <div className="max-w-2xl mx-auto">
          {errorGuardar && <p className="text-sm text-red-600 mb-2">{errorGuardar}</p>}
          <button
            type="submit"
            disabled={guardando || fotosOcupado}
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-4 rounded-xl shadow-md
                       hover:bg-green-700 disabled:opacity-60 disabled:cursor-wait transition"
          >
            {(guardando || fotosOcupado) && <Loader2 size={20} className="animate-spin" />}
            {fotosOcupado ? 'Subiendo fotos…' : guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Publicar'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AnimalForm;
