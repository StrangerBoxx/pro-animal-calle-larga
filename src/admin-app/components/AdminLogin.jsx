import Logo from '../../shared/components/Logo';
import { URL_PAGINA } from '../../shared/config/site';
import InstallButton from './InstallButton';

// Logo "G" de Google (colores oficiales del botón de inicio de sesión)
const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const AdminLogin = ({ onEntrar, error, modoPrueba }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 text-center">
      <div className="flex justify-center mb-6">
        <Logo />
      </div>
      <h1 className="text-xl font-bold text-gray-800 mb-2">Pro Animal Admin</h1>
      <p className="text-gray-500 text-sm mb-8">Solo para voluntarios de la agrupación.</p>

      <button
        onClick={onEntrar}
        className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 font-semibold text-gray-700
                   hover:bg-gray-50 hover:shadow-sm transition"
      >
        <GoogleIcon /> Entrar con Google
      </button>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {modoPrueba && (
        <p className="mt-4 text-xs text-amber-700 bg-amber-50 rounded-lg p-2">
          Modo de prueba: entra directo con un usuario de prueba.
        </p>
      )}

      <div className="mt-6">
        <InstallButton />
      </div>

      <a href={URL_PAGINA} className="inline-block mt-6 text-sm text-green-700 hover:underline">
        ← Ir a la página
      </a>
    </div>
  </div>
);

export default AdminLogin;
