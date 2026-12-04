import { useState } from 'react';
import { Plus, Pencil, Link2, Trash2, Heart, Clock, Undo2, PawPrint } from 'lucide-react';
import { animalTags, fotosDe, estaAdoptado, estaReservado, oa } from '../../shared/models/animal';
import ConfirmDialog from './ConfirmDialog';

const ESTILO_ESTADO = {
  Disponible: 'bg-green-100 text-green-700',
  Reservado: 'bg-amber-100 text-amber-700',
  Adoptado: 'bg-gray-200 text-gray-700',
};

const BotonAccion = ({ onClick, children, variante = 'normal' }) => {
  const estilos = {
    normal: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
    verde: 'bg-green-600 text-white hover:bg-green-700',
    ambar: 'bg-amber-50 border border-amber-300 text-amber-800 hover:bg-amber-100',
  };
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${estilos[variante]}`}
    >
      {children}
    </button>
  );
};

const IconoAccion = ({ onClick, etiqueta, children, peligro }) => (
  <button
    onClick={onClick}
    aria-label={etiqueta}
    title={etiqueta}
    className={`p-2 rounded-lg transition ${peligro ? 'text-red-600 hover:bg-red-50' : 'text-gray-600 hover:bg-gray-100'}`}
  >
    {children}
  </button>
);

const AnimalRow = ({ animal, onEditar, onCopiar, onEliminar, onEstado }) => {
  const foto = fotosDe(animal)[0];

  return (
    <li className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 sm:p-4 flex gap-3 sm:gap-4">
      <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-green-50 flex items-center justify-center">
        {foto ? (
          <img src={foto} alt={animal.nombre} className="w-full h-full object-cover" />
        ) : (
          <PawPrint className="text-green-300" size={36} />
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-bold text-gray-800 text-lg truncate">{animal.nombre}</h3>
            <p className="text-sm text-gray-500 truncate">{animalTags(animal).join(' · ')}</p>
          </div>
          <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded-full ${ESTILO_ESTADO[animal.estado] ?? ESTILO_ESTADO.Disponible}`}>
            {animal.estado || 'Disponible'}
          </span>
        </div>

        <div className="mt-auto pt-3 flex flex-wrap items-center gap-2">
          {estaAdoptado(animal) ? (
            <BotonAccion onClick={() => onEstado(animal, 'Disponible')}>
              <Undo2 size={16} /> Volver a publicar
            </BotonAccion>
          ) : (
            <>
              <BotonAccion variante="verde" onClick={() => onEstado(animal, 'Adoptado')}>
                <Heart size={16} /> Adoptado
              </BotonAccion>
              {estaReservado(animal) ? (
                <BotonAccion onClick={() => onEstado(animal, 'Disponible')}>
                  <Undo2 size={16} /> Quitar reserva
                </BotonAccion>
              ) : (
                <BotonAccion variante="ambar" onClick={() => onEstado(animal, 'Reservado')}>
                  <Clock size={16} /> Reservar
                </BotonAccion>
              )}
            </>
          )}

          <div className="flex items-center ml-auto">
            <IconoAccion etiqueta="Editar" onClick={() => onEditar(animal)}>
              <Pencil size={18} />
            </IconoAccion>
            <IconoAccion etiqueta="Copiar enlace" onClick={() => onCopiar(animal)}>
              <Link2 size={18} />
            </IconoAccion>
            <IconoAccion etiqueta="Eliminar" peligro onClick={() => onEliminar(animal)}>
              <Trash2 size={18} />
            </IconoAccion>
          </div>
        </div>
      </div>
    </li>
  );
};

// Lista de animales con pestañas "En adopción" / "Adoptados"
const AdminAnimalList = ({ disponibles, adoptados, status, onAgregar, onEditar, onCopiar, onEliminar, onEstado }) => {
  const [pestaña, setPestaña] = useState('adopcion');
  const [confirmar, setConfirmar] = useState(null);

  const lista = pestaña === 'adopcion' ? disponibles : adoptados;

  // Marcar adoptado y eliminar piden confirmación; reservar y volver a publicar no (se deshacen fácil)
  const pedirEstado = (animal, estado) => {
    if (estado !== 'Adoptado') return onEstado(animal, estado);
    setConfirmar({
      titulo: `¿${animal.nombre} fue adoptad${oa(animal)}?`,
      mensaje: 'Pasará a "Ya encontraron hogar" en la página. Puedes deshacerlo desde la pestaña Adoptados.',
      textoConfirmar: `Sí, fue adoptad${oa(animal)}`,
      accion: () => onEstado(animal, 'Adoptado'),
    });
  };

  const pedirEliminar = (animal) =>
    setConfirmar({
      titulo: `¿Eliminar a ${animal.nombre}?`,
      mensaje: 'Desaparece de la página y no se puede deshacer. Si fue adoptado, mejor márcalo como "Adoptado".',
      textoConfirmar: 'Eliminar',
      peligro: true,
      accion: () => onEliminar(animal),
    });

  const pestañas = [
    { id: 'adopcion', label: 'En adopción', total: disponibles.length },
    { id: 'adoptados', label: 'Adoptados', total: adoptados.length },
  ];

  return (
    <div>
      <button
        onClick={onAgregar}
        className="w-full flex items-center justify-center gap-2 bg-green-600 text-white text-lg font-bold py-4 rounded-2xl
                   shadow-md hover:bg-green-700 transition mb-6"
      >
        <Plus size={24} /> Agregar animalito
      </button>

      <div className="flex gap-2 mb-4" role="tablist">
        {pestañas.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={pestaña === p.id}
            onClick={() => setPestaña(p.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              pestaña === p.id ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {p.label} <span className="opacity-70">{p.total}</span>
          </button>
        ))}
      </div>

      {status === 'cargando' && <p className="text-center text-gray-500 py-10">Cargando…</p>}
      {status === 'error' && <p className="text-center text-red-600 py-10">No se pudieron cargar los animales.</p>}

      {status === 'listo' && lista.length === 0 && (
        <p className="text-center text-gray-500 py-10 bg-white rounded-2xl border border-dashed border-gray-300">
          {pestaña === 'adopcion' ? 'No hay animalitos en adopción. ¡Agrega el primero!' : 'Aún no hay animalitos adoptados.'}
        </p>
      )}

      <ul className="space-y-3">
        {lista.map((animal) => (
          <AnimalRow
            key={animal.id}
            animal={animal}
            onEditar={onEditar}
            onCopiar={onCopiar}
            onEliminar={pedirEliminar}
            onEstado={pedirEstado}
          />
        ))}
      </ul>

      {confirmar && (
        <ConfirmDialog
          {...confirmar}
          onCancelar={() => setConfirmar(null)}
          onConfirmar={() => {
            confirmar.accion();
            setConfirmar(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminAnimalList;
