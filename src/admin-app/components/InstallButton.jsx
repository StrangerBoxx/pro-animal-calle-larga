import { Download, Smartphone } from 'lucide-react';
import useInstallPrompt from '../controllers/useInstallPrompt';

// Botón "Instalar app". Solo aparece cuando el navegador permite instalar y la app aún no lo está.
// variante 'tarjeta': recuadro con explicación (pantalla de inicio de sesión y lista)
// variante 'compacto': botón chico para la barra superior
const InstallButton = ({ variante = 'tarjeta' }) => {
  const { estado, instalar } = useInstallPrompt();
  if (estado !== 'disponible') return null;

  if (variante === 'compacto') {
    return (
      <button
        onClick={instalar}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-green-700 bg-green-50 hover:bg-green-100"
      >
        <Download size={16} /> <span className="hidden sm:inline">Instalar app</span>
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-3 text-left">
      <Smartphone size={28} className="text-green-700 shrink-0" />
      <p className="flex-1 text-sm text-green-900">
        <strong>Instala la app</strong> en tu celular para entrar con un toque desde la pantalla de inicio.
      </p>
      <button
        onClick={instalar}
        className="flex items-center gap-1.5 shrink-0 px-4 py-2 rounded-lg text-sm font-bold text-white bg-green-600 hover:bg-green-700"
      >
        <Download size={16} /> Instalar
      </button>
    </div>
  );
};

export default InstallButton;
