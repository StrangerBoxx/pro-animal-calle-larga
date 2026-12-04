import { useEffect, useRef, useState } from 'react';
import { Link, useMatch, useNavigate } from 'react-router-dom';
import { ExternalLink, LogOut, FlaskConical, Check, Loader2, ShieldAlert } from 'lucide-react';
import useAuth from '../controllers/useAuth';
import { useAdminAnimals } from '../../shared/controllers/useAnimals';
import { enlaceAnimal, copiarTexto, URL_PAGINA } from '../../shared/config/site';
import { oa } from '../../shared/models/animal';
import Logo from '../../shared/components/Logo';
import AdminLogin from '../components/AdminLogin';
import AdminAnimalList from '../components/AdminAnimalList';
import AnimalForm from '../components/AnimalForm';
import ConfirmDialog from '../components/ConfirmDialog';
import InstallButton from '../components/InstallButton';

// Aviso que aparece abajo unos segundos, con una acción opcional (Copiar enlace, Deshacer)
const Toast = ({ toast, onCerrar }) => {
  if (!toast) return null;
  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:left-auto sm:w-96 z-50">
      <div className="bg-gray-900 text-white rounded-xl shadow-2xl px-4 py-3 flex items-center gap-3">
        <Check size={20} className="text-green-400 shrink-0" />
        <p className="flex-1 text-sm">{toast.mensaje}</p>
        {toast.accion && (
          <button
            onClick={() => {
              toast.accion.hacer();
              onCerrar();
            }}
            className="text-sm font-bold text-green-300 hover:text-green-200 shrink-0"
          >
            {toast.accion.texto}
          </button>
        )}
      </div>
    </div>
  );
};

const AdminPage = () => {
  const { estado, usuario, error: errorLogin, entrar, salir } = useAuth();
  const animales = useAdminAnimals();
  const navigate = useNavigate();

  const nuevo = useMatch('/nuevo');
  const editarId = useMatch('/editar/:id')?.params.id;
  const editando = editarId ? animales.todos.find((a) => a.id === editarId) : null;

  const [toast, setToast] = useState(null);
  const [confirmarReset, setConfirmarReset] = useState(false);
  const timer = useRef(null);

  const avisar = (mensaje, accion) => {
    clearTimeout(timer.current);
    setToast({ mensaje, accion });
    timer.current = setTimeout(() => setToast(null), 6000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  // Al cambiar de pantalla dentro del panel, volver arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [nuevo, editarId]);

  if (estado === 'cargando') {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }
  if (estado === 'fuera') return <AdminLogin onEntrar={entrar} error={errorLogin} modoPrueba={animales.modoPrueba} />;
  if (estado === 'sin-permiso') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 text-center">
          <ShieldAlert className="mx-auto text-amber-500 mb-4" size={40} />
          <h1 className="text-xl font-bold text-gray-800 mb-2">No tienes permiso</h1>
          <p className="text-gray-600 text-sm mb-6">
            La cuenta <strong>{usuario?.email}</strong> no está autorizada como administradora. Pídele a un
            administrador que la agregue.
          </p>
          <button onClick={salir} className="w-full py-3 rounded-xl font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700">
            Salir y usar otra cuenta
          </button>
          <a href={URL_PAGINA} className="inline-block mt-4 text-sm text-green-700 hover:underline">
            ← Ir a la página
          </a>
        </div>
      </div>
    );
  }

  const copiarEnlace = async (animal) => {
    await copiarTexto(enlaceAnimal(animal.id));
    avisar(`Enlace de ${animal.nombre} copiado`);
  };

  const guardar = async (datos) => {
    if (editando) {
      await animales.actualizar(editando.id, datos);
      navigate('/');
      avisar('Cambios guardados');
    } else {
      const creado = await animales.crear(datos);
      navigate('/');
      avisar(`¡${creado.nombre} ya está publicado!`, { texto: 'Copiar enlace', hacer: () => copiarEnlace(creado) });
    }
  };

  const cambiarEstado = async (animal, estado) => {
    const anterior = animal.estado || 'Disponible';
    await animales.cambiarEstado(animal, estado);
    const mensajes = {
      Adoptado: `¡${animal.nombre} encontró hogar! 🎉`,
      Reservado: `${animal.nombre} quedó reservad${oa(animal)}`,
      Disponible: `${animal.nombre} está disponible de nuevo`,
    };
    avisar(mensajes[estado], { texto: 'Deshacer', hacer: () => animales.cambiarEstado(animal, anterior) });
  };

  const eliminar = async (animal) => {
    await animales.eliminar(animal.id);
    avisar(`${animal.nombre} fue eliminado`);
  };

  // Enlace a una ficha que no existe (ej. se eliminó)
  const noEncontrado = editarId && animales.status === 'listo' && !editando;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="scale-75 origin-left -my-2" aria-label="Inicio del panel">
            <Logo />
          </Link>
          <div className="flex items-center gap-1">
            <InstallButton variante="compacto" />
            <a
              href={URL_PAGINA}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              <ExternalLink size={16} /> <span className="hidden sm:inline">Ver página</span>
            </a>
            <button
              onClick={salir}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              <LogOut size={16} /> <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {animales.modoPrueba && (
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3 mb-6 text-sm">
          <FlaskConical size={18} className="shrink-0 mt-0.5" />
          <p className="flex-1">
            <strong>Modo de prueba.</strong> Los cambios se guardan solo en este navegador y se ven en la página de
            inicio de este mismo computador.{' '}
            <button onClick={() => setConfirmarReset(true)} className="underline font-semibold">
              Restablecer ejemplos
            </button>
          </p>
        </div>
        )}

        {nuevo || editando ? (
          <AnimalForm
            key={editando?.id ?? 'nuevo'}
            animal={editando}
            subirFoto={animales.subirFoto}
            onGuardar={guardar}
            onCancelar={() => navigate('/')}
          />
        ) : noEncontrado ? (
          <div className="text-center py-16">
            <p className="text-gray-600 mb-4">Ese animal ya no existe.</p>
            <Link to="/" className="text-green-700 font-semibold hover:underline">
              Volver a la lista
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-500 mb-4">
              Hola, <strong className="text-gray-700">{usuario.nombre}</strong>
            </p>
            <div className="mb-6">
              <InstallButton />
            </div>
            <AdminAnimalList
              disponibles={animales.disponibles}
              adoptados={animales.adoptados}
              status={animales.status}
              onAgregar={() => navigate('/nuevo')}
              onEditar={(a) => navigate(`/editar/${a.id}`)}
              onCopiar={copiarEnlace}
              onEliminar={eliminar}
              onEstado={cambiarEstado}
            />
          </>
        )}
      </main>

      <Toast toast={toast} onCerrar={() => setToast(null)} />

      {confirmarReset && (
        <ConfirmDialog
          titulo="¿Restablecer los ejemplos?"
          mensaje="Se borran los cambios del modo de prueba y vuelven los animales de ejemplo."
          textoConfirmar="Restablecer"
          peligro
          onCancelar={() => setConfirmarReset(false)}
          onConfirmar={() => {
            animales.restablecer();
            setConfirmarReset(false);
            navigate('/');
          }}
        />
      )}
    </div>
  );
};

export default AdminPage;
